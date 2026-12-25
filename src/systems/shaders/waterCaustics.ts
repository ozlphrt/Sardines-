import * as THREE from 'three'
import { getOrCreateFlowMap, sharedFlowUniforms } from './flowMap.js'

export interface WaterCausticsOptions {
  intensity: number
  scale?: number
  /**
   * Set to true when a previous onBeforeCompile shader (e.g. GPUFlockManager)
   * already transforms `transformed` and `objectNormal` directly into world space.
   */
  isWorldSpaceTransformed?: boolean
  /**
   * Set to true on seabed and reef flora so patrolling sharks and sardine schools
   * cast PCSS-style distance-softened sunlight shadows across caustics & sand.
   */
  receiveHeroShadows?: boolean
}

const CAUSTIC_TEX_SIZE = 256
const VORONOI_GRID_SIZE = 6

export const sharedCausticUniforms = {
  uCausticsMap: { value: null as THREE.DataTexture | null },
  uCausticTime: { value: 0 },
  uCausticGlobalMult: { value: 1.0 },
}

export const sharedHeroShadowUniforms = {
  uHeroShadowsEnabled: { value: 1.0 },
  uSharkShadowPos: {
    value: [
      new THREE.Vector3(0, -999, 0),
      new THREE.Vector3(0, -999, 0),
      new THREE.Vector3(0, -999, 0),
    ],
  },
  uSharkShadowDir: {
    value: [
      new THREE.Vector3(0, 0, 1),
      new THREE.Vector3(0, 0, 1),
      new THREE.Vector3(0, 0, 1),
    ],
  },
  uSharkShadowCount: { value: 0 },
  uSharkShadowScale: { value: 8.5 },
  uSchoolShadowCenters: {
    value: [
      new THREE.Vector3(0, 20, 0),
      new THREE.Vector3(0, 20, 0),
      new THREE.Vector3(0, 20, 0),
    ],
  },
  uSchoolShadowCount: { value: 0 },
}

let cachedCausticsTexture: THREE.DataTexture | null = null

function mulberry32(seed: number): () => number {
  let t = seed >>> 0
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

function getOrCreateCausticsTexture(): THREE.DataTexture {
  if (cachedCausticsTexture) {
    sharedCausticUniforms.uCausticsMap.value = cachedCausticsTexture
    return cachedCausticsTexture
  }

  const rand = mulberry32(0x5a2d19e3)
  const pointsX = new Float32Array(VORONOI_GRID_SIZE * VORONOI_GRID_SIZE)
  const pointsY = new Float32Array(VORONOI_GRID_SIZE * VORONOI_GRID_SIZE)

  for (let gy = 0; gy < VORONOI_GRID_SIZE; gy++) {
    for (let gx = 0; gx < VORONOI_GRID_SIZE; gx++) {
      const idx = gy * VORONOI_GRID_SIZE + gx
      pointsX[idx] = 0.12 + rand() * 0.76
      pointsY[idx] = 0.12 + rand() * 0.76
    }
  }

  const data = new Uint8Array(CAUSTIC_TEX_SIZE * CAUSTIC_TEX_SIZE * 4)

  for (let py = 0; py < CAUSTIC_TEX_SIZE; py++) {
    const v = (py + 0.5) / CAUSTIC_TEX_SIZE
    const fy = v * VORONOI_GRID_SIZE
    const baseGy = Math.floor(fy)

    for (let px = 0; px < CAUSTIC_TEX_SIZE; px++) {
      const u = (px + 0.5) / CAUSTIC_TEX_SIZE
      const fx = u * VORONOI_GRID_SIZE
      const baseGx = Math.floor(fx)

      let d1 = 1e9
      let d2 = 1e9

      for (let oy = -1; oy <= 1; oy++) {
        const ny = baseGy + oy
        const wy = ((ny % VORONOI_GRID_SIZE) + VORONOI_GRID_SIZE) % VORONOI_GRID_SIZE

        for (let ox = -1; ox <= 1; ox++) {
          const nx = baseGx + ox
          const wx = ((nx % VORONOI_GRID_SIZE) + VORONOI_GRID_SIZE) % VORONOI_GRID_SIZE

          const pIdx = wy * VORONOI_GRID_SIZE + wx
          const cellPx = nx + pointsX[pIdx]
          const cellPy = ny + pointsY[pIdx]

          const dx = cellPx - fx
          const dy = cellPy - fy
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < d1) {
            d2 = d1
            d1 = dist
          } else if (dist < d2) {
            d2 = dist
          }
        }
      }

      const edge = d2 - d1
      const ridge =
        Math.pow(Math.max(0, 1.0 - edge / 0.42), 2.8) +
        0.18 * Math.pow(Math.max(0, 1.0 - edge / 0.85), 1.5)
      const byte = Math.min(255, Math.max(0, Math.round(ridge * 255)))

      const offset = (py * CAUSTIC_TEX_SIZE + px) * 4
      data[offset] = byte
      data[offset + 1] = byte
      data[offset + 2] = byte
      data[offset + 3] = 255
    }
  }

  const texture = new THREE.DataTexture(
    data as BufferSource,
    CAUSTIC_TEX_SIZE,
    CAUSTIC_TEX_SIZE,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  )
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.generateMipmaps = true
  texture.colorSpace = THREE.NoColorSpace
  texture.needsUpdate = true

  cachedCausticsTexture = texture
  sharedCausticUniforms.uCausticsMap.value = texture
  return texture
}

export function updateWaterCausticsTime(deltaTime: number): void {
  sharedCausticUniforms.uCausticTime.value += deltaTime
}

export function setWaterCausticsMultiplier(mult: number): void {
  sharedCausticUniforms.uCausticGlobalMult.value = Math.max(0, mult)
}

export function setHeroShadowsEnabled(enabled: boolean): void {
  sharedHeroShadowUniforms.uHeroShadowsEnabled.value = enabled ? 1.0 : 0.0
}

export function updateHeroShadows(
  sharkPositions: THREE.Vector3[],
  sharkHeadings: THREE.Vector3[],
  sharkScale: number,
  schoolCenters: THREE.Vector3[]
): void {
  const sCount = Math.min(3, sharkPositions.length)
  sharedHeroShadowUniforms.uSharkShadowCount.value = sCount
  sharedHeroShadowUniforms.uSharkShadowScale.value = sharkScale

  for (let i = 0; i < 3; i++) {
    if (i < sCount) {
      sharedHeroShadowUniforms.uSharkShadowPos.value[i].copy(sharkPositions[i])
      if (i < sharkHeadings.length) {
        sharedHeroShadowUniforms.uSharkShadowDir.value[i].copy(sharkHeadings[i])
      }
    } else {
      sharedHeroShadowUniforms.uSharkShadowPos.value[i].set(0, -999, 0)
    }
  }

  const scCount = Math.min(3, schoolCenters.length)
  sharedHeroShadowUniforms.uSchoolShadowCount.value = scCount
  for (let i = 0; i < 3; i++) {
    if (i < scCount) {
      sharedHeroShadowUniforms.uSchoolShadowCenters.value[i].copy(schoolCenters[i])
    }
  }
}

export function disposeWaterCaustics(): void {
  if (cachedCausticsTexture) {
    cachedCausticsTexture.dispose()
    cachedCausticsTexture = null
  }
  sharedCausticUniforms.uCausticsMap.value = null
  sharedCausticUniforms.uCausticTime.value = 0
  sharedCausticUniforms.uCausticGlobalMult.value = 1.0
}

/**
 * Injects 2-cycle flow-mapped animated water caustics (swirling with ocean currents
 * and the active whirlpool) and optional PCSS-style distance-softened hero shadows
 * projected from the 3 sharks and 3 sardine schools.
 */
export function injectWaterCaustics(
  material: THREE.Material,
  options: WaterCausticsOptions
): void {
  getOrCreateCausticsTexture()
  getOrCreateFlowMap()

  const prevOnBeforeCompile = material.onBeforeCompile
  const prevCacheKey = material.customProgramCacheKey
  const isWorldSpaceTransformed = options.isWorldSpaceTransformed === true
  const receiveHeroShadows = options.receiveHeroShadows === true
  const scale = options.scale ?? 0.014
  const intensity = options.intensity

  material.customProgramCacheKey = () => {
    const baseKey = prevCacheKey ? prevCacheKey.call(material) : ''
    return `${baseKey}|waterCaustics:${isWorldSpaceTransformed ? 'ws' : 'ms'}${receiveHeroShadows ? ':sh' : ''}`
  }

  material.onBeforeCompile = (shader, renderer) => {
    if (prevOnBeforeCompile) {
      prevOnBeforeCompile.call(material, shader, renderer)
    }

    shader.uniforms.uCausticsMap = sharedCausticUniforms.uCausticsMap
    shader.uniforms.uCausticTime = sharedCausticUniforms.uCausticTime
    shader.uniforms.uCausticGlobalMult = sharedCausticUniforms.uCausticGlobalMult
    shader.uniforms.uCausticIntensity = { value: intensity }
    shader.uniforms.uCausticScale = { value: scale }

    shader.uniforms.uFlowMap = sharedFlowUniforms.uFlowMap
    shader.uniforms.uFlowTime = sharedFlowUniforms.uFlowTime
    shader.uniforms.uVortexCenter = sharedFlowUniforms.uVortexCenter
    shader.uniforms.uVortexFactor = sharedFlowUniforms.uVortexFactor

    if (receiveHeroShadows) {
      shader.uniforms.uHeroShadowsEnabled = sharedHeroShadowUniforms.uHeroShadowsEnabled
      shader.uniforms.uSharkShadowPos = sharedHeroShadowUniforms.uSharkShadowPos
      shader.uniforms.uSharkShadowDir = sharedHeroShadowUniforms.uSharkShadowDir
      shader.uniforms.uSharkShadowCount = sharedHeroShadowUniforms.uSharkShadowCount
      shader.uniforms.uSharkShadowScale = sharedHeroShadowUniforms.uSharkShadowScale
      shader.uniforms.uSchoolShadowCenters = sharedHeroShadowUniforms.uSchoolShadowCenters
      shader.uniforms.uSchoolShadowCount = sharedHeroShadowUniforms.uSchoolShadowCount
    }

    shader.vertexShader = shader.vertexShader.replace(
      '#include <common>',
      `
      #include <common>
      varying vec3 vCausticWorldPos;
      varying vec3 vCausticWorldNormal;
      `
    )

    const worldPosSnippet = isWorldSpaceTransformed
      ? `
      #include <worldpos_vertex>
      vCausticWorldPos = transformed;
      vCausticWorldNormal = normalize( objectNormal );
      `
      : `
      #include <worldpos_vertex>
      vec4 causticWP = vec4( transformed, 1.0 );
      vec3 causticWN = objectNormal;
      #ifdef USE_INSTANCING
        causticWP = instanceMatrix * causticWP;
        causticWN = mat3( instanceMatrix ) * causticWN;
      #endif
      vCausticWorldPos = ( modelMatrix * causticWP ).xyz;
      vCausticWorldNormal = normalize( mat3( modelMatrix ) * causticWN );
      `

    shader.vertexShader = shader.vertexShader.replace(
      '#include <worldpos_vertex>',
      worldPosSnippet
    )

    const heroUniformDecls = receiveHeroShadows
      ? `
      uniform float uHeroShadowsEnabled;
      uniform vec3 uSharkShadowPos[3];
      uniform vec3 uSharkShadowDir[3];
      uniform float uSharkShadowCount;
      uniform float uSharkShadowScale;
      uniform vec3 uSchoolShadowCenters[3];
      uniform float uSchoolShadowCount;
      `
      : ''

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `
      #include <common>
      uniform sampler2D uCausticsMap;
      uniform float uCausticTime;
      uniform float uCausticGlobalMult;
      uniform float uCausticIntensity;
      uniform float uCausticScale;
      uniform sampler2D uFlowMap;
      uniform float uFlowTime;
      uniform vec3 uVortexCenter;
      uniform float uVortexFactor;
      varying vec3 vCausticWorldPos;
      varying vec3 vCausticWorldNormal;
      ${heroUniformDecls}
      `
    )

    const heroShadowBlock = receiveHeroShadows
      ? `
        float heroShadow = 1.0;
        if ( uHeroShadowsEnabled > 0.5 ) {
          // Project occluders down along mainLight sun vector (50, 200, 50)
          vec2 sunRatio = vec2( 0.25, 0.25 );
          float bodyLen = max( 6.0, uSharkShadowScale * 1.15 );
          float bodyWid = max( 1.9, uSharkShadowScale * 0.34 );

          for ( int i = 0; i < 3; i++ ) {
            if ( float( i ) >= uSharkShadowCount ) break;
            float gap = uSharkShadowPos[i].y - vCausticWorldPos.y;
            if ( gap > 0.5 && gap < 140.0 ) {
              vec2 projXZ = uSharkShadowPos[i].xz - gap * sunRatio;
              vec2 rel = vCausticWorldPos.xz - projXZ;
              vec2 fwd = uSharkShadowDir[i].xz;
              float fLen = length( fwd );
              fwd = fLen > 0.001 ? fwd / fLen : vec2( 0.0, 1.0 );
              vec2 rgt = vec2( -fwd.y, fwd.x );
              float lx = dot( rel, rgt );
              float lz = dot( rel, fwd );

              // Distance-softened penumbra: sharp near seabed, diffused higher in water
              float penumbra = 1.1 + gap * 0.16;
              float bodyD = length( vec2( lx / ( bodyWid + penumbra * 0.45 ), lz / ( bodyLen + penumbra * 0.5 ) ) );
              float bodyS = 1.0 - smoothstep( 0.45, 1.08, bodyD );

              // Pectoral fin wings near shark forward shoulder
              float finD = length( vec2( lx / ( bodyWid * 2.55 + penumbra * 0.65 ), ( lz - bodyLen * 0.16 ) / ( bodyWid * 0.78 + penumbra * 0.45 ) ) );
              float finS = ( 1.0 - smoothstep( 0.4, 1.0, finD ) ) * 0.72;

              float heightAtten = 1.0 - smoothstep( 12.0, 125.0, gap );
              float sh = max( bodyS, finS ) * heightAtten * 0.78;
              heroShadow *= ( 1.0 - sh );
            }
          }

          for ( int j = 0; j < 3; j++ ) {
            if ( float( j ) >= uSchoolShadowCount ) break;
            float gap = uSchoolShadowCenters[j].y - vCausticWorldPos.y;
            if ( gap > 1.0 && gap < 160.0 ) {
              vec2 projXZ = uSchoolShadowCenters[j].xz - gap * sunRatio;
              float d = length( vCausticWorldPos.xz - projXZ );
              float baseR = j == 0 ? 30.0 : ( j == 1 ? 21.0 : 14.0 );
              float penumbra = 8.0 + gap * 0.24;
              float schoolAtten = ( 1.0 - smoothstep( 18.0, 150.0, gap ) ) * ( j == 0 ? 0.52 : 0.36 );
              float sh = ( 1.0 - smoothstep( baseR * 0.42, baseR + penumbra, d ) ) * schoolAtten;
              heroShadow *= ( 1.0 - sh );
            }
          }
        }
        causticLight *= mix( 0.14, 1.0, heroShadow );
        reflectedLight.directDiffuse *= mix( 0.42, 1.0, heroShadow );
      `
      : ''

    if (receiveHeroShadows) {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
        #include <map_fragment>
        {
          float subDepth = clamp((20.0 - vCausticWorldPos.y) / 90.0, 0.0, 1.0);
          float subDist = clamp(length(cameraPosition - vCausticWorldPos) / 140.0, 0.0, 1.0);
          float wash = clamp(0.38 + subDepth * 0.26 + subDist * 0.34, 0.0, 0.86);
          float luma = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          vec3 submergedCol = vec3(luma * 0.70, luma * 0.95, luma * 1.06);
          diffuseColor.rgb = mix(diffuseColor.rgb, submergedCol, wash);
        }
        `
      )
    }

    const causticSampleBlock = receiveHeroShadows
      ? `
        // Full 2-cycle curl-noise flow map advection + whirlpool swirl on seabed & corals
        vec2 flowSample = texture2D(uFlowMap, causticUV * 0.0028 + vec2(uFlowTime * 0.004, 0.0)).rg;
        vec2 flowDir = (flowSample * 2.0 - 1.0) * 1.35;

        if (uVortexFactor > 0.01) {
          vec2 toV = vCausticWorldPos.xz - uVortexCenter.xz;
          float vDist = length(toV);
          if (vDist > 0.5 && vDist < 155.0) {
            float vMask = (1.0 - smoothstep(0.0, 155.0, vDist)) * uVortexFactor;
            vec2 tang = vec2(-toV.y, toV.x) / vDist;
            flowDir += tang * (vMask * 2.6);
          }
        }

        float flowRate = uFlowTime * 0.14;
        float p0 = fract(flowRate);
        float p1 = fract(flowRate + 0.5);
        float blendW = abs(2.0 * p0 - 1.0);

        vec2 uvBase1 = causticUV * uCausticScale + vec2(uCausticTime * 0.012, uCausticTime * 0.008);
        float c1a = texture2D(uCausticsMap, uvBase1 - flowDir * p0 * 0.32).r;
        float c1b = texture2D(uCausticsMap, uvBase1 - flowDir * p1 * 0.32).r;
        float causticPattern = mix(c1a, c1b, blendW) * 1.65;
      `
      : `
        // Fast single-lookup caustic shimmer on 10,000 moving sardines & sharks
        float c1 = texture2D(uCausticsMap, causticUV * uCausticScale + vec2(uCausticTime * 0.025, uCausticTime * 0.016)).r;
        float causticPattern = c1 * 1.45;
      `

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <lights_fragment_end>',
      `
      #include <lights_fragment_end>
      {
        vec2 causticUV = vCausticWorldPos.xz - vCausticWorldPos.y * vec2(0.25, 0.25);
        ${causticSampleBlock}
        float upMask = smoothstep(-0.05, 0.65, normalize(vCausticWorldNormal).y);
        float depthFade = mix(0.35, 1.0, smoothstep(-90.0, 45.0, vCausticWorldPos.y));
        float camDist = length(cameraPosition - vCausticWorldPos);
        float distFade = 1.0 - smoothstep(140.0, 420.0, camDist);

        vec3 causticLight = vec3(0.55, 0.92, 1.0) * causticPattern * (uCausticIntensity * uCausticGlobalMult) * upMask * depthFade * distFade;
        ${heroShadowBlock}
        reflectedLight.directDiffuse += causticLight * (diffuseColor.rgb + vec3(0.18));
      }
      `
    )
  }

  material.needsUpdate = true
}
