import * as THREE from 'three'

export interface FresnelRimOptions {
  color: THREE.Color | number
  intensity: number
  power?: number
  bottomBias?: number
  fadeStart?: number
  fadeEnd?: number
  /**
   * Set to true when a previous onBeforeCompile shader (e.g. GPUFlockManager)
   * already transforms `transformed` and `objectNormal` directly into world space.
   */
  isWorldSpaceTransformed?: boolean
}

export const sharedFresnelUniforms = {
  uFresnelGlobalMult: { value: 1.0 },
}

export function setFresnelRimMultiplier(mult: number): void {
  sharedFresnelUniforms.uFresnelGlobalMult.value = Math.max(0, mult)
}

/**
 * Injects subtle grazing-angle Fresnel rim lighting into a lit Three.js material
 * via `onBeforeCompile`, chaining cleanly after any existing `onBeforeCompile` hook.
 */
export function injectFresnelRim(
  material: THREE.Material,
  options: FresnelRimOptions
): void {
  const prevOnBeforeCompile = material.onBeforeCompile
  const prevCacheKey = material.customProgramCacheKey
  const isWorldSpaceTransformed = options.isWorldSpaceTransformed === true
  const rimColor =
    options.color instanceof THREE.Color
      ? options.color.clone()
      : new THREE.Color(options.color)
  const intensity = options.intensity
  const power = options.power ?? 3.2
  const bottomBias = options.bottomBias ?? 0.3
  const fadeStart = options.fadeStart ?? 120.0
  const fadeEnd = options.fadeEnd ?? 340.0

  material.customProgramCacheKey = () => {
    const baseKey = prevCacheKey ? prevCacheKey.call(material) : ''
    return `${baseKey}|fresnelRim:${isWorldSpaceTransformed ? 'ws' : 'ms'}`
  }

  material.onBeforeCompile = (shader, renderer) => {
    if (prevOnBeforeCompile) {
      prevOnBeforeCompile.call(material, shader, renderer)
    }

    shader.uniforms.uFresnelColor = { value: rimColor }
    shader.uniforms.uFresnelIntensity = { value: intensity }
    shader.uniforms.uFresnelGlobalMult = sharedFresnelUniforms.uFresnelGlobalMult
    shader.uniforms.uFresnelPower = { value: power }
    shader.uniforms.uFresnelBottomBias = { value: bottomBias }
    shader.uniforms.uFresnelFadeStart = { value: fadeStart }
    shader.uniforms.uFresnelFadeEnd = { value: fadeEnd }

    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `
      #include <common>
      varying vec3 vFresnelWorldPos;
      varying vec3 vFresnelWorldNormal;
      `
    )

    const worldPosSnippet = isWorldSpaceTransformed
      ? `
      #include <worldpos_vertex>
      vFresnelWorldPos = transformed;
      vFresnelWorldNormal = normalize( objectNormal );
      `
      : `
      #include <worldpos_vertex>
      vFresnelWorldPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
      vFresnelWorldNormal = normalize( mat3( modelMatrix ) * objectNormal );
      `

    shader.vertexShader = shader.vertexShader.replace(
      '#include <worldpos_vertex>',
      worldPosSnippet
    )

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `
      #include <common>
      uniform vec3 uFresnelColor;
      uniform float uFresnelIntensity;
      uniform float uFresnelGlobalMult;
      uniform float uFresnelPower;
      uniform float uFresnelBottomBias;
      uniform float uFresnelFadeStart;
      uniform float uFresnelFadeEnd;
      varying vec3 vFresnelWorldPos;
      varying vec3 vFresnelWorldNormal;
      `
    )

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <lights_fragment_end>',
      `
      #include <lights_fragment_end>
      {
        vec3 fN = normalize( normal );
        vec3 fV = normalize( vViewPosition );
        float ndotv = clamp( abs( dot( fN, fV ) ), 0.0, 1.0 );
        float rim = pow( 1.0 - ndotv, uFresnelPower );

        float skyBias = mix( uFresnelBottomBias, 1.0, smoothstep( -0.4, 0.75, normalize( vFresnelWorldNormal ).y ) );
        float fCamDist = length( cameraPosition - vFresnelWorldPos );
        float fDistFade = 1.0 - smoothstep( uFresnelFadeStart, uFresnelFadeEnd, fCamDist );

        vec3 rimRadiance = uFresnelColor * ( rim * ( uFresnelIntensity * uFresnelGlobalMult ) * skyBias * fDistFade );
        reflectedLight.indirectSpecular += rimRadiance;
      }
      `
    )
  }

  material.needsUpdate = true
}
