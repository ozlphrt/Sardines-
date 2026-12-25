import * as THREE from 'three'

export interface SardineSurfaceMaps {
  normalMap: THREE.DataTexture
  roughnessMap: THREE.DataTexture
}

let cachedSardineMaps: SardineSurfaceMaps | null = null
let cachedSeaFloorNormalMap: THREE.DataTexture | null = null

/**
 * Converts a seamless square heightfield in [0, 1] into a tangent-space normal map.
 */
function heightFieldToNormalTexture(
  height: Float32Array,
  size: number,
  strength: number
): THREE.DataTexture {
  const data = new Uint8Array(size * size * 4)

  const sample = (x: number, y: number): number => {
    const wx = ((x % size) + size) % size
    const wy = ((y % size) + size) % size
    return height[wy * size + wx]
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const hL = sample(x - 1, y)
      const hR = sample(x + 1, y)
      const hD = sample(x, y - 1)
      const hU = sample(x, y + 1)

      const dx = (hR - hL) * strength
      const dy = (hU - hD) * strength

      let nx = -dx
      let ny = -dy
      let nz = 1.0
      const invLen = 1.0 / Math.sqrt(nx * nx + ny * ny + nz * nz)
      nx *= invLen
      ny *= invLen
      nz *= invLen

      const offset = (y * size + x) * 4
      data[offset] = Math.min(255, Math.max(0, Math.round((nx * 0.5 + 0.5) * 255)))
      data[offset + 1] = Math.min(255, Math.max(0, Math.round((ny * 0.5 + 0.5) * 255)))
      data[offset + 2] = Math.min(255, Math.max(0, Math.round((nz * 0.5 + 0.5) * 255)))
      data[offset + 3] = 255
    }
  }

  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.generateMipmaps = true
  texture.colorSpace = THREE.NoColorSpace
  texture.needsUpdate = true
  return texture
}

/**
 * Generates and caches seamless 256×256 overlapping fish-scale normal + roughness maps.
 * Roughness values span [0.68, 1.0] so multiplying with material.roughness (0.45)
 * yields crisp glossy scale centers (~0.31) and softer overlapping seams (~0.45).
 */
export function getSardineSurfaceMaps(): SardineSurfaceMaps {
  if (cachedSardineMaps) return cachedSardineMaps

  const size = 256
  const cols = 28
  const rows = 18
  const height = new Float32Array(size * size)
  const roughData = new Uint8Array(size * size * 4)

  for (let y = 0; y < size; y++) {
    const v = y / size
    const rowF = v * rows
    const rowIdx = Math.floor(rowF)
    const lv = rowF - rowIdx

    for (let x = 0; x < size; x++) {
      const u = x / size
      // Evaluate current and staggered neighbor row for overlapping curved scale arcs
      let bestH = 0.0
      let bestEdge = 1.0

      for (let rOff = -1; rOff <= 1; rOff++) {
        const r = rowIdx + rOff
        const stagger = (r & 1) === 0 ? 0.0 : 0.5
        const colF = u * cols + stagger
        const colIdx = Math.floor(colF)
        const lu = colF - colIdx - 0.5
        const dy = rowF - r

        // Curved teardrop/arc scale profile
        const dSq = (lu * lu) / 0.34 + ((dy - 0.15) * (dy - 0.15)) / 0.85
        if (dSq < 1.0) {
          const arc = Math.sqrt(Math.max(0.0, 1.0 - dSq))
          // Overlap priority: later rows sit subtly over earlier rows
          const ridge = arc * (0.78 + 0.22 * THREE.MathUtils.clamp(dy, 0.0, 1.0))
          if (ridge > bestH) {
            bestH = ridge
            bestEdge = 1.0 - dSq
          }
        }
      }

      // Subtle micro-striation along each scale
      const striation = 0.035 * Math.sin(u * Math.PI * 2.0 * cols * 2.0) * (1.0 - bestEdge * 0.4)
      const h = THREE.MathUtils.clamp(bestH + striation + 0.02 * Math.sin(lv * Math.PI), 0.0, 1.0)
      height[y * size + x] = h

      // Smooth center (~0.68) vs rougher seam (~1.0)
      const smoothMask = THREE.MathUtils.smoothstep(bestEdge, 0.08, 0.72)
      const roughVal = THREE.MathUtils.lerp(1.0, 0.68, smoothMask)
      const byte = Math.min(255, Math.max(0, Math.round(roughVal * 255)))
      const offset = (y * size + x) * 4
      roughData[offset] = byte
      roughData[offset + 1] = byte
      roughData[offset + 2] = byte
      roughData[offset + 3] = 255
    }
  }

  const normalMap = heightFieldToNormalTexture(height, size, 1.8)
  normalMap.anisotropy = 4

  const roughnessMap = new THREE.DataTexture(
    roughData,
    size,
    size,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  )
  roughnessMap.wrapS = THREE.RepeatWrapping
  roughnessMap.wrapT = THREE.RepeatWrapping
  roughnessMap.minFilter = THREE.LinearMipmapLinearFilter
  roughnessMap.magFilter = THREE.LinearFilter
  roughnessMap.generateMipmaps = true
  roughnessMap.colorSpace = THREE.NoColorSpace
  roughnessMap.needsUpdate = true

  cachedSardineMaps = { normalMap, roughnessMap }
  return cachedSardineMaps
}

/**
 * Generates and caches a seamless 512×512 wave-current sand-ripple normal map
 * tailored for 1×1 UVs so it shares UV space cleanly with the seafloor baseColor texture.
 */
export function getSeaFloorNormalMap(): THREE.DataTexture {
  if (cachedSeaFloorNormalMap) return cachedSeaFloorNormalMap

  const size = 512
  const height = new Float32Array(size * size)
  const TWO_PI = Math.PI * 2.0

  // Deterministic hash for fine sand grain
  const sandHash = (x: number, y: number): number => {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123
    return s - Math.floor(s)
  }

  for (let y = 0; y < size; y++) {
    const v = y / size
    for (let x = 0; x < size; x++) {
      const u = x / size

      // Seamless periodic domain warp for organic branching sand ripples
      const warpA =
        0.55 * Math.sin(TWO_PI * (u * 3.0 + v * 2.0)) +
        0.35 * Math.cos(TWO_PI * (u * 2.0 - v * 4.0))
      const warpB = 0.25 * Math.sin(TWO_PI * (u * 7.0 + v * 5.0))

      // Primary ~30 wave-current sand ripples with gentle asymmetry
      const phase = TWO_PI * (u * 28.0 + v * 12.0) + warpA * 2.1 + warpB * 0.9
      const primaryRipple = Math.sin(phase) + 0.22 * Math.sin(phase * 2.0 - 0.6)

      // Subtle cross-current secondary ripples
      const crossPhase = TWO_PI * (u * 9.0 - v * 22.0) + warpA * 1.4
      const secondaryRipple = 0.24 * Math.sin(crossPhase)

      // Fine granular sand texture
      const grain = (sandHash(x, y) - 0.5) * 0.14

      height[y * size + x] = 0.5 + 0.24 * primaryRipple + 0.12 * secondaryRipple + grain
    }
  }

  const normalMap = heightFieldToNormalTexture(height, size, 2.2)
  normalMap.anisotropy = 4
  cachedSeaFloorNormalMap = normalMap
  return normalMap
}

export function disposeProceduralSurfaceMaps(): void {
  if (cachedSardineMaps) {
    cachedSardineMaps.normalMap.dispose()
    cachedSardineMaps.roughnessMap.dispose()
    cachedSardineMaps = null
  }
  if (cachedSeaFloorNormalMap) {
    cachedSeaFloorNormalMap.dispose()
    cachedSeaFloorNormalMap = null
  }
}
