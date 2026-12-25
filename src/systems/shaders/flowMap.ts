import * as THREE from 'three'

const FLOW_TEX_SIZE = 256

export const sharedFlowUniforms = {
  uFlowMap: { value: null as THREE.DataTexture | null },
  uFlowTime: { value: 0 },
  uVortexCenter: { value: new THREE.Vector3(0, 20, 0) },
  uVortexFactor: { value: 0 },
}

let cachedFlowMap: THREE.DataTexture | null = null

function tileHash(ix: number, iy: number, period: number, seed: number): number {
  const x = ((ix % period) + period) % period
  const y = ((iy % period) + period) % period
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

function tileValueNoise(u: number, v: number, period: number, seed: number): number {
  const x = u * period
  const y = v * period
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const sx = fx * fx * (3 - 2 * fx)
  const sy = fy * fy * (3 - 2 * fy)

  const n00 = tileHash(ix, iy, period, seed)
  const n10 = tileHash(ix + 1, iy, period, seed)
  const n01 = tileHash(ix, iy + 1, period, seed)
  const n11 = tileHash(ix + 1, iy + 1, period, seed)

  const nx0 = n00 + (n10 - n00) * sx
  const nx1 = n01 + (n11 - n01) * sx
  return nx0 + (nx1 - nx0) * sy
}

function streamPotential(u: number, v: number): number {
  return (
    tileValueNoise(u, v, 4, 101) * 0.65 +
    tileValueNoise(u, v, 8, 211) * 0.35
  )
}

/**
 * Generates and caches a seamless 256×256 divergence-free curl-noise flow map.
 * Encoding: R = 0.5 + 0.5 * vx, G = 0.5 + 0.5 * vy, B = speedMag, A = 255.
 */
export function getOrCreateFlowMap(): THREE.DataTexture {
  if (cachedFlowMap) {
    sharedFlowUniforms.uFlowMap.value = cachedFlowMap
    return cachedFlowMap
  }

  const rawVx = new Float32Array(FLOW_TEX_SIZE * FLOW_TEX_SIZE)
  const rawVy = new Float32Array(FLOW_TEX_SIZE * FLOW_TEX_SIZE)
  const eps = 1.0 / FLOW_TEX_SIZE
  let maxMag = 1e-6

  for (let py = 0; py < FLOW_TEX_SIZE; py++) {
    const v = py / FLOW_TEX_SIZE
    for (let px = 0; px < FLOW_TEX_SIZE; px++) {
      const u = px / FLOW_TEX_SIZE

      // Curl of 2-scale scalar stream potential: (dPsi/dv, -dPsi/du)
      const dPsiDu = (streamPotential(u + eps, v) - streamPotential(u - eps, v)) / (2 * eps)
      const dPsiDv = (streamPotential(u, v + eps) - streamPotential(u, v - eps)) / (2 * eps)

      const vx = dPsiDv
      const vy = -dPsiDu
      const idx = py * FLOW_TEX_SIZE + px
      rawVx[idx] = vx
      rawVy[idx] = vy

      const mag = Math.hypot(vx, vy)
      if (mag > maxMag) maxMag = mag
    }
  }

  const data = new Uint8Array(FLOW_TEX_SIZE * FLOW_TEX_SIZE * 4)
  for (let i = 0; i < FLOW_TEX_SIZE * FLOW_TEX_SIZE; i++) {
    // Normalize softly and add a slight coherent drift bias so eddies keep moving
    const nvx = (rawVx[i] / maxMag) * 0.85 + 0.14
    const nvy = (rawVy[i] / maxMag) * 0.85 + 0.08
    const clampedX = Math.max(-1, Math.min(1, nvx))
    const clampedY = Math.max(-1, Math.min(1, nvy))
    const speedMag = Math.min(1, Math.hypot(clampedX, clampedY))

    const off = i * 4
    data[off] = Math.round((clampedX * 0.5 + 0.5) * 255)
    data[off + 1] = Math.round((clampedY * 0.5 + 0.5) * 255)
    data[off + 2] = Math.round(speedMag * 255)
    data[off + 3] = 255
  }

  const texture = new THREE.DataTexture(
    data as BufferSource,
    FLOW_TEX_SIZE,
    FLOW_TEX_SIZE,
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

  cachedFlowMap = texture
  sharedFlowUniforms.uFlowMap.value = texture
  return texture
}

export function updateFlowMapUniforms(
  deltaTime: number,
  vortexStatus?: { active: boolean; factor: number; center?: THREE.Vector3 }
): void {
  sharedFlowUniforms.uFlowTime.value += deltaTime
  if (vortexStatus && vortexStatus.active && vortexStatus.center) {
    sharedFlowUniforms.uVortexFactor.value = vortexStatus.factor
    sharedFlowUniforms.uVortexCenter.value.copy(vortexStatus.center)
  } else {
    sharedFlowUniforms.uVortexFactor.value = 0
  }
}

export function disposeFlowMap(): void {
  if (cachedFlowMap) {
    cachedFlowMap.dispose()
    cachedFlowMap = null
  }
  sharedFlowUniforms.uFlowMap.value = null
  sharedFlowUniforms.uFlowTime.value = 0
  sharedFlowUniforms.uVortexFactor.value = 0
}
