import * as THREE from 'three'

export interface SubsurfaceScatteringOptions {
  color: THREE.Color | number
  intensity: number
  power?: number
  sunDir?: THREE.Vector3
  fadeStart?: number
  fadeEnd?: number
}

const DEFAULT_SUN_DIR = new THREE.Vector3(50, 200, 50).normalize()

/**
 * Injects lightweight view-dependent backlit subsurface scattering into thin
 * underwater flora (kelp blades, seagrass, gorgonian sea fans) via `onBeforeCompile`.
 * Chains cleanly after existing `onBeforeCompile` hooks and supports `InstancedMesh`.
 */
export function injectSubsurfaceScattering(
  material: THREE.Material,
  options: SubsurfaceScatteringOptions
): void {
  const prevOnBeforeCompile = material.onBeforeCompile
  const prevCacheKey = material.customProgramCacheKey
  const sssColor =
    options.color instanceof THREE.Color
      ? options.color.clone()
      : new THREE.Color(options.color)
  const intensity = options.intensity
  const power = options.power ?? 3.2
  const sunDir = (options.sunDir ?? DEFAULT_SUN_DIR).clone().normalize()
  const fadeStart = options.fadeStart ?? 120.0
  const fadeEnd = options.fadeEnd ?? 340.0

  material.customProgramCacheKey = () => {
    const baseKey = prevCacheKey ? prevCacheKey.call(material) : ''
    return `${baseKey}|sss`
  }

  material.onBeforeCompile = (shader, renderer) => {
    if (prevOnBeforeCompile) {
      prevOnBeforeCompile.call(material, shader, renderer)
    }

    shader.uniforms.uSssColor = { value: sssColor }
    shader.uniforms.uSssIntensity = { value: intensity }
    shader.uniforms.uSssPower = { value: power }
    shader.uniforms.uSssSunDir = { value: sunDir }
    shader.uniforms.uSssFadeStart = { value: fadeStart }
    shader.uniforms.uSssFadeEnd = { value: fadeEnd }

    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `
      #include <common>
      varying vec3 vSssWorldPos;
      varying vec3 vSssWorldNormal;
      `
    )

    shader.vertexShader = shader.vertexShader.replace(
      '#include <worldpos_vertex>',
      `
      #include <worldpos_vertex>
      vec4 sssWP = vec4( transformed, 1.0 );
      vec3 sssWN = objectNormal;
      #ifdef USE_INSTANCING
        sssWP = instanceMatrix * sssWP;
        sssWN = mat3( instanceMatrix ) * sssWN;
      #endif
      vSssWorldPos = ( modelMatrix * sssWP ).xyz;
      vSssWorldNormal = normalize( mat3( modelMatrix ) * sssWN );
      `
    )

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `
      #include <common>
      uniform vec3 uSssColor;
      uniform float uSssIntensity;
      uniform float uSssPower;
      uniform vec3 uSssSunDir;
      uniform float uSssFadeStart;
      uniform float uSssFadeEnd;
      varying vec3 vSssWorldPos;
      varying vec3 vSssWorldNormal;
      `
    )

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <lights_fragment_end>',
      `
      #include <lights_fragment_end>
      {
        vec3 sssN = normalize( vSssWorldNormal );
        vec3 sssV = normalize( cameraPosition - vSssWorldPos );
        // Flip normal toward viewer on double-sided leaves so backfaces transmit naturally
        if ( !gl_FrontFacing ) sssN = -sssN;

        vec3 sssH = normalize( uSssSunDir + sssN * 0.45 );
        float sssBack = pow( clamp( dot( sssV, -sssH ), 0.0, 1.0 ), uSssPower );
        float sssWrap = clamp( ( dot( sssN, uSssSunDir ) + 0.5 ) / 1.5, 0.0, 1.0 ) * 0.25;
        float sssCamDist = length( cameraPosition - vSssWorldPos );
        float sssFade = 1.0 - smoothstep( uSssFadeStart, uSssFadeEnd, sssCamDist );

        vec3 sssLight = uSssColor * ( ( sssBack + sssWrap ) * uSssIntensity * sssFade );
        reflectedLight.directDiffuse += sssLight * ( diffuseColor.rgb * 0.85 + vec3( 0.15 ) );
      }
      `
    )
  }

  material.needsUpdate = true
}
