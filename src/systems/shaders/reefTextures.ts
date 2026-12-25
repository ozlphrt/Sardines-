import * as THREE from 'three'

export interface PBRTextureSet {
  map: THREE.DataTexture
  normalMap: THREE.DataTexture
  roughnessMap: THREE.DataTexture
}

export interface TriplanarBrainCoralMaps {
  albedoMap: THREE.DataTexture
  heightRoughMap: THREE.DataTexture
}

export interface SeagrassTextureSet {
  map: THREE.DataTexture
  normalMap: THREE.DataTexture
}

let cachedKelpMaps: PBRTextureSet | null = null
let cachedSeaFanMaps: PBRTextureSet | null = null
let cachedStaghornMaps: PBRTextureSet | null = null
let cachedBrainCoralMaps: TriplanarBrainCoralMaps | null = null
let cachedSeagrassMaps: SeagrassTextureSet | null = null

function mulberry32(seed: number): () => number {
  let t = seed >>> 0
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

function tileHash(ix: number, iy: number, period: number, seed: number): number {
  const x = ((ix % period) + period) % period
  const y = ((iy % period) + period) % period
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

/**
 * Seamless periodic value noise for tileable textures.
 */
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

function makeDataTexture(
  data: Uint8Array,
  width: number,
  height: number,
  isSRGB: boolean,
  repeat: boolean
): THREE.DataTexture {
  const tex = new THREE.DataTexture(
    data as BufferSource,
    width,
    height,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  )
  tex.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping
  tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping
  tex.minFilter = THREE.LinearMipmapLinearFilter
  tex.magFilter = THREE.LinearFilter
  tex.generateMipmaps = true
  tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace
  tex.anisotropy = 4
  tex.needsUpdate = true
  return tex
}

function heightToNormalMap(
  height: Float32Array,
  width: number,
  heightPx: number,
  strength: number,
  repeat: boolean
): THREE.DataTexture {
  const data = new Uint8Array(width * heightPx * 4)

  const sample = (x: number, y: number): number => {
    let sx = x
    let sy = y
    if (repeat) {
      sx = ((sx % width) + width) % width
      sy = ((sy % heightPx) + heightPx) % heightPx
    } else {
      sx = Math.max(0, Math.min(width - 1, sx))
      sy = Math.max(0, Math.min(heightPx - 1, sy))
    }
    return height[sy * width + sx]
  }

  for (let y = 0; y < heightPx; y++) {
    for (let x = 0; x < width; x++) {
      const dx = (sample(x + 1, y) - sample(x - 1, y)) * strength
      const dy = (sample(x, y + 1) - sample(x, y - 1)) * strength
      let nx = -dx
      let ny = -dy
      let nz = 1.0
      const invLen = 1.0 / Math.sqrt(nx * nx + ny * ny + nz * nz)
      nx *= invLen
      ny *= invLen
      nz *= invLen

      const off = (y * width + x) * 4
      data[off] = Math.min(255, Math.max(0, Math.round((nx * 0.5 + 0.5) * 255)))
      data[off + 1] = Math.min(255, Math.max(0, Math.round((ny * 0.5 + 0.5) * 255)))
      data[off + 2] = Math.min(255, Math.max(0, Math.round((nz * 0.5 + 0.5) * 255)))
      data[off + 3] = 255
    }
  }

  return makeDataTexture(data, width, heightPx, false, repeat)
}

/**
 * Giant kelp blade procedural RGBA alpha-masked map + corrugated bullation normal/roughness maps.
 * NOTE: The central band around u=0.5, v=0.35..0.65 is strictly opaque so the tubular stipe
 * and pneumatocyst bulbs can map cleanly into it without alpha cutouts.
 */
export function getKelpBladeMaps(): PBRTextureSet {
  if (cachedKelpMaps) return cachedKelpMaps

  const w = 256
  const h = 512
  const albedo = new Uint8Array(w * h * 4)
  const rough = new Uint8Array(w * h * 4)
  const height = new Float32Array(w * h)

  for (let py = 0; py < h; py++) {
    const v = py / (h - 1) // 0 = base stem, 1 = leaf tip
    for (let px = 0; px < w; px++) {
      const u = px / (w - 1)
      const cx = (u - 0.5) * 2.0 // -1..1

      // 2-scale serrated ruffled margin noise
      const nBroad = tileValueNoise(u, v, 6, 11)
      const nFine = tileValueNoise(u, v, 20, 29)

      // Slender undulating kelp ribbon centerline (keeps central strip around u=0.5, v=0.45 opaque)
      const centerWave =
        Math.sin(v * 14.0 + nBroad * 2.0) * 0.08 * smoothstep(0.12, 0.35, v) * (1.0 - smoothstep(0.4, 0.5, v) * 0.5)
      const ax = Math.abs(cx - centerWave)

      // Narrow stem -> tiny pear-shaped pneumatocyst bulb -> long slender whip-tapered kelp strap
      const stemW = v < 0.08 ? 0.06 : 0.0
      const bulbProfile = Math.exp(-Math.pow((v - 0.1) / 0.036, 2)) * 0.15
      const strapEnv = smoothstep(0.08, 0.24, v) * Math.pow(Math.max(0.0, 1.0 - (v - 0.18) / 0.82), 0.72)
      const strapBase = strapEnv * 0.42
      // Fine ruffled crinkled teeth along ribbon margins
      const teeth =
        v > 0.14
          ? (Math.sin(v * 76.0 + nBroad * 3.5) * 0.042 + (nFine - 0.5) * 0.055) *
            smoothstep(0.14, 0.26, v) *
            (1.0 - v * 0.55)
          : 0
      const halfWidth = Math.max(stemW, bulbProfile, strapBase + teeth)

      const edgeDist = halfWidth - ax
      const alpha = smoothstep(-0.02, 0.032, edgeDist)

      // Pronounced longitudinal + transverse kelp bullation wrinkles
      const midrib = Math.exp(-Math.pow(ax / 0.045, 2)) * (1.0 - v * 0.72)
      const longRibs = Math.sin(ax * 26.0 + nBroad * 2.2) * 0.22
      const corrugation =
        Math.sin(v * 64.0 + ax * 10.0 + nBroad * 4.0) * 0.45 +
        Math.sin(v * 124.0 - ax * 14.0 + nFine * 3.2) * 0.22 +
        longRibs
      const bladeThick = clamp01(edgeDist * 3.2)
      const hVal = clamp01(
        0.36 +
          midrib * 0.34 +
          corrugation * 0.22 * bladeThick * smoothstep(0.11, 0.22, v) +
          (nBroad - 0.5) * 0.14 +
          (bulbProfile > 0.05 ? Math.sqrt(Math.max(0, 1.0 - Math.pow(ax / bulbProfile, 2))) * 0.32 : 0)
      )
      height[py * w + px] = hVal

      // Sunlit translucent golden-olive marine kelp colors
      const edgeGlow = smoothstep(0.18, 0.0, edgeDist) * (v > 0.15 ? 1 : 0)
      const mottle = 0.84 + 0.22 * nBroad + 0.12 * (nFine - 0.5)
      const rCol = clamp01((0.72 + 0.22 * edgeGlow + 0.06 * midrib) * mottle)
      const gCol = clamp01((0.76 + 0.18 * edgeGlow + 0.04 * corrugation) * mottle)
      const bCol = clamp01((0.34 + 0.10 * edgeGlow) * mottle)

      const off = (py * w + px) * 4
      albedo[off] = Math.round(rCol * 255)
      albedo[off + 1] = Math.round(gCol * 255)
      albedo[off + 2] = Math.round(bCol * 255)
      albedo[off + 3] = Math.round(alpha * 255)

      // Wet glossy blade center (~0.42), matte ridges/veins (~0.82)
      const rVal = clamp01(0.42 + (1.0 - bladeThick) * 0.22 + midrib * 0.25 + nFine * 0.14)
      const rByte = Math.round(rVal * 255)
      rough[off] = rByte
      rough[off + 1] = rByte
      rough[off + 2] = rByte
      rough[off + 3] = 255
    }
  }

  cachedKelpMaps = {
    map: makeDataTexture(albedo, w, h, true, false),
    normalMap: heightToNormalMap(height, w, h, 3.6, false),
    roughnessMap: makeDataTexture(rough, w, h, false, false),
  }
  return cachedKelpMaps
}

/**
 * Rasterizes a smooth anti-aliased capsule stroke into a float height buffer.
 */
function drawCapsule(
  buf: Float32Array,
  w: number,
  h: number,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  r0: number,
  r1: number,
  valueScale: number
): void {
  const maxR = Math.max(r0, r1) + 1.5
  const minX = Math.max(0, Math.floor(Math.min(x0, x1) - maxR))
  const maxX = Math.min(w - 1, Math.ceil(Math.max(x0, x1) + maxR))
  const minY = Math.max(0, Math.floor(Math.min(y0, y1) - maxR))
  const maxY = Math.min(h - 1, Math.ceil(Math.max(y0, y1) + maxR))

  const dx = x1 - x0
  const dy = y1 - y0
  const lenSq = dx * dx + dy * dy + 1e-6

  for (let py = minY; py <= maxY; py++) {
    for (let px = minX; px <= maxX; px++) {
      const t = clamp01(((px - x0) * dx + (py - y0) * dy) / lenSq)
      const cx = x0 + dx * t
      const cy = y0 + dy * t
      const r = r0 + (r1 - r0) * t
      const dist = Math.hypot(px - cx, py - cy)
      if (dist <= r + 1.0) {
        const profile = dist < r ? Math.sqrt(Math.max(0, 1.0 - (dist / r) * (dist / r))) : 0
        const edgeAA = clamp01(r + 0.85 - dist)
        const val = Math.max(profile * valueScale, edgeAA * 0.12 * valueScale)
        const idx = py * w + px
        if (val > buf[idx]) buf[idx] = val
      }
    }
  }
}

/**
 * 6-generation recursive fractal vascular coral lace fan texture (512×512 alpha-masked).
 */
export function getSeaFanMaps(): PBRTextureSet {
  if (cachedSeaFanMaps) return cachedSeaFanMaps

  const w = 512
  const h = 512
  const height = new Float32Array(w * h)
  const rand = mulberry32(0x7c15b3a9)

  // Store branch midpoints per generation for anastomosing lacy cross-veins
  const nodes: { x: number; y: number; gen: number }[] = []

  const growBranch = (
    x: number,
    y: number,
    angle: number,
    len: number,
    radius: number,
    gen: number
  ): void => {
    const curve = (rand() - 0.5) * 0.24
    const midX = x + Math.cos(angle + curve * 0.5) * (len * 0.52)
    const midY = y + Math.sin(angle + curve * 0.5) * (len * 0.52)
    const endX = midX + Math.cos(angle + curve) * (len * 0.52)
    const endY = midY + Math.sin(angle + curve) * (len * 0.52)

    const valScale = clamp01(0.45 + (6 - gen) * 0.095)
    drawCapsule(height, w, h, x, y, midX, midY, radius, radius * 0.84, valScale)
    drawCapsule(height, w, h, midX, midY, endX, endY, radius * 0.84, radius * 0.68, valScale)

    if (gen >= 2) {
      nodes.push({ x: endX, y: endY, gen })
    }

    if (gen <= 0) return

    const childAngleSpread = 0.26 + (6 - gen) * 0.045 + rand() * 0.14
    const lenMul = 0.72 + rand() * 0.13
    growBranch(
      endX,
      endY,
      angle + curve - childAngleSpread,
      len * lenMul,
      Math.max(1.25, radius * 0.66),
      gen - 1
    )
    growBranch(
      endX,
      endY,
      angle + curve + childAngleSpread,
      len * lenMul,
      Math.max(1.25, radius * 0.66),
      gen - 1
    )
    if (gen >= 4 && rand() > 0.45) {
      growBranch(
        midX,
        midY,
        angle + (rand() > 0.5 ? 0.52 : -0.52),
        len * 0.58,
        Math.max(1.25, radius * 0.55),
        gen - 2
      )
    }
  }

  // Main fan trunk anchored at bottom center
  drawCapsule(height, w, h, w * 0.5, 16, w * 0.5, 64, 13.5, 10.5, 1.0)
  growBranch(w * 0.5, 58, Math.PI * 0.5 - 0.56, 86, 8.2, 5)
  growBranch(w * 0.5, 58, Math.PI * 0.5 + 0.04, 96, 9.2, 5)
  growBranch(w * 0.5, 58, Math.PI * 0.5 + 0.58, 84, 8.2, 5)

  // Add fine anastomosing cross-veins connecting nearby fractal branchlets into organic coral lace
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i]
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j]
      const d = Math.hypot(a.x - b.x, a.y - b.y)
      if (d > 8 && d < 32 && rand() < 0.22) {
        drawCapsule(height, w, h, a.x, a.y, b.x, b.y, 1.15, 1.15, 0.48)
      }
    }
  }

  const albedo = new Uint8Array(w * h * 4)
  const rough = new Uint8Array(w * h * 4)

  for (let py = 0; py < h; py++) {
    const v = py / (h - 1)
    for (let px = 0; px < w; px++) {
      const u = px / (w - 1)
      const idx = py * w + px
      const baseH = height[idx]
      const polyp = tileValueNoise(u, v, 56, 73)
      const mottle = tileValueNoise(u, v, 14, 41)

      const alpha = smoothstep(0.08, 0.34, baseH)
      // Raised bumpy polyp nodules along branchlets
      const finalH = clamp01(baseH + (alpha > 0.2 ? (polyp - 0.4) * 0.24 : 0))
      height[idx] = finalH

      const tipBright = smoothstep(0.2, 0.92, v) * 0.22 + (polyp > 0.72 ? 0.16 : 0)
      const tone = 0.72 + mottle * 0.3 + tipBright
      const off = idx * 4
      albedo[off] = Math.min(255, Math.round(clamp01(0.86 * tone) * 255))
      albedo[off + 1] = Math.min(255, Math.round(clamp01(0.76 * tone) * 255))
      albedo[off + 2] = Math.min(255, Math.round(clamp01(0.78 * tone) * 255))
      albedo[off + 3] = Math.round(alpha * 255)

      const rByte = Math.round(clamp01(0.58 + polyp * 0.3) * 255)
      rough[off] = rByte
      rough[off + 1] = rByte
      rough[off + 2] = rByte
      rough[off + 3] = 255
    }
  }

  cachedSeaFanMaps = {
    map: makeDataTexture(albedo, w, h, true, false),
    normalMap: heightToNormalMap(height, w, h, 3.8, false),
    roughnessMap: makeDataTexture(rough, w, h, false, false),
  }
  return cachedSeaFanMaps
}

/**
 * Seamless tileable porous calcareous corallite texture for branching staghorn corals.
 */
export function getStaghornCoralMaps(): PBRTextureSet {
  if (cachedStaghornMaps) return cachedStaghornMaps

  const size = 256
  const grid = 14
  const rand = mulberry32(0x31b4e2f1)
  const pxSeed = new Float32Array(grid * grid)
  const pySeed = new Float32Array(grid * grid)
  for (let i = 0; i < grid * grid; i++) {
    pxSeed[i] = 0.15 + rand() * 0.7
    pySeed[i] = 0.15 + rand() * 0.7
  }

  const height = new Float32Array(size * size)
  const albedo = new Uint8Array(size * size * 4)
  const rough = new Uint8Array(size * size * 4)

  for (let py = 0; py < size; py++) {
    const v = py / size
    const fy = v * grid
    const by = Math.floor(fy)
    for (let px = 0; px < size; px++) {
      const u = px / size
      const fx = u * grid
      const bx = Math.floor(fx)

      let minD = 1e9
      for (let oy = -1; oy <= 1; oy++) {
        const ny = by + oy
        const wy = ((ny % grid) + grid) % grid
        for (let ox = -1; ox <= 1; ox++) {
          const nx = bx + ox
          const wx = ((nx % grid) + grid) % grid
          const pIdx = wy * grid + wx
          const d = Math.hypot(nx + pxSeed[pIdx] - fx, ny + pySeed[pIdx] - fy)
          if (d < minD) minD = d
        }
      }

      // Raised tubular corallite cup rim surrounding a dark recessed pore
      const rim = Math.exp(-Math.pow((minD - 0.22) / 0.09, 2))
      const pore = smoothstep(0.05, 0.18, minD)
      const grain = tileValueNoise(u, v, 32, 17)
      const broad = tileValueNoise(u, v, 6, 5)

      const hVal = clamp01(0.32 + rim * 0.48 - (1.0 - pore) * 0.28 + (grain - 0.5) * 0.16)
      height[py * size + px] = hVal

      // Bright calcified corallite rims, slightly darker pores
      const shade = clamp01(0.76 + rim * 0.28 - (1.0 - pore) * 0.22 + (broad - 0.5) * 0.16)
      const off = (py * size + px) * 4
      albedo[off] = Math.round(clamp01(shade * 1.04) * 255)
      albedo[off + 1] = Math.round(clamp01(shade * 0.98) * 255)
      albedo[off + 2] = Math.round(clamp01(shade * 0.94) * 255)
      albedo[off + 3] = 255

      const rByte = Math.round(clamp01(0.70 + (1.0 - rim) * 0.2 + grain * 0.08) * 255)
      rough[off] = rByte
      rough[off + 1] = rByte
      rough[off + 2] = rByte
      rough[off + 3] = 255
    }
  }

  cachedStaghornMaps = {
    map: makeDataTexture(albedo, size, size, true, true),
    normalMap: heightToNormalMap(height, size, size, 3.2, true),
    roughnessMap: makeDataTexture(rough, size, size, false, true),
  }
  return cachedStaghornMaps
}

/**
 * Seamless 512×512 meandroid brain-coral labyrinth textures for object-space triplanar mapping.
 * `heightRoughMap`: R = labyrinth height, G = roughness, B = crevice AO.
 */
export function getBrainCoralTriplanarMaps(): TriplanarBrainCoralMaps {
  if (cachedBrainCoralMaps) return cachedBrainCoralMaps

  const size = 512
  const TWO_PI = Math.PI * 2
  const albedo = new Uint8Array(size * size * 4)
  const hr = new Uint8Array(size * size * 4)

  for (let py = 0; py < size; py++) {
    const v = py / size
    for (let px = 0; px < size; px++) {
      const u = px / size

      // 2-scale domain-warped seamless coordinates producing winding brain-coral grooves
      const wx = tileValueNoise(u, v, 4, 19) * 2.0 - 1.0
      const wy = tileValueNoise(u, v, 4, 37) * 2.0 - 1.0
      const wx2 = tileValueNoise(u, v, 9, 53) * 2.0 - 1.0
      const wy2 = tileValueNoise(u, v, 9, 61) * 2.0 - 1.0

      const warpU = u + wx * 0.16 + wx2 * 0.045
      const warpV = v + wy * 0.16 + wy2 * 0.045

      const band = Math.sin(TWO_PI * (warpU * 7.0 + warpV * 5.0))
      const ridge = 1.0 - Math.abs(band) // Sharp meandering ridge walls
      const ridgeShaped = Math.pow(clamp01(ridge), 0.72)

      // Fine perpendicular septa striations along coral ridge walls
      const septa = Math.sin(TWO_PI * ((warpU * 5.0 - warpV * 7.0) * 8.0)) * 0.5 + 0.5
      const grain = tileValueNoise(u, v, 36, 97)

      const hVal = clamp01(ridgeShaped * 0.8 + septa * 0.12 * ridgeShaped + grain * 0.08)
      const ao = smoothstep(0.08, 0.78, ridgeShaped)
      const roughVal = clamp01(0.94 - ridgeShaped * 0.28 + grain * 0.08)

      // Dark crevices vs warm striated skeletal crests
      const rCol = clamp01(0.46 + ao * 0.56 + (septa - 0.5) * 0.1 * ao)
      const gCol = clamp01(0.44 + ao * 0.54 + (septa - 0.5) * 0.09 * ao)
      const bCol = clamp01(0.40 + ao * 0.44)

      const off = (py * size + px) * 4
      albedo[off] = Math.round(rCol * 255)
      albedo[off + 1] = Math.round(gCol * 255)
      albedo[off + 2] = Math.round(bCol * 255)
      albedo[off + 3] = 255

      hr[off] = Math.round(hVal * 255)
      hr[off + 1] = Math.round(roughVal * 255)
      hr[off + 2] = Math.round(ao * 255)
      hr[off + 3] = 255
    }
  }

  cachedBrainCoralMaps = {
    albedoMap: makeDataTexture(albedo, size, size, true, true),
    heightRoughMap: makeDataTexture(hr, size, size, false, true),
  }
  return cachedBrainCoralMaps
}

/**
 * Tapered alpha-masked seagrass blade with longitudinal veins (128×256).
 */
export function getSeagrassBladeMaps(): SeagrassTextureSet {
  if (cachedSeagrassMaps) return cachedSeagrassMaps

  const w = 128
  const h = 256
  const albedo = new Uint8Array(w * h * 4)
  const height = new Float32Array(w * h)

  for (let py = 0; py < h; py++) {
    const v = py / (h - 1)
    for (let px = 0; px < w; px++) {
      const u = px / (w - 1)
      const ax = Math.abs((u - 0.5) * 2.0)

      const edgeNoise = (tileValueNoise(u, v, 8, 83) - 0.5) * 0.06
      const halfW = Math.max(0.0, (1.0 - Math.pow(v, 1.8)) * 0.56 + edgeNoise)
      const alpha = smoothstep(-0.03, 0.05, halfW - ax)

      const veins = Math.sin(u * Math.PI * 12.0) * 0.5 + 0.5
      const centerRidge = Math.exp(-Math.pow(ax / 0.1, 2))
      height[py * w + px] = clamp01(0.35 + centerRidge * 0.35 + veins * 0.22)

      // Deeper submerged marine olive-teal eelgrass tone
      const shade = 0.48 + v * 0.54 + centerRidge * 0.1
      const off = (py * w + px) * 4
      albedo[off] = Math.round(clamp01(0.42 * shade) * 255)
      albedo[off + 1] = Math.round(clamp01(0.68 * shade) * 255)
      albedo[off + 2] = Math.round(clamp01(0.52 * shade) * 255)
      albedo[off + 3] = Math.round(alpha * 255)
    }
  }

  cachedSeagrassMaps = {
    map: makeDataTexture(albedo, w, h, true, false),
    normalMap: heightToNormalMap(height, w, h, 2.4, false),
  }
  return cachedSeagrassMaps
}

export function disposeReefTextures(): void {
  if (cachedKelpMaps) {
    cachedKelpMaps.map.dispose()
    cachedKelpMaps.normalMap.dispose()
    cachedKelpMaps.roughnessMap.dispose()
    cachedKelpMaps = null
  }
  if (cachedSeaFanMaps) {
    cachedSeaFanMaps.map.dispose()
    cachedSeaFanMaps.normalMap.dispose()
    cachedSeaFanMaps.roughnessMap.dispose()
    cachedSeaFanMaps = null
  }
  if (cachedStaghornMaps) {
    cachedStaghornMaps.map.dispose()
    cachedStaghornMaps.normalMap.dispose()
    cachedStaghornMaps.roughnessMap.dispose()
    cachedStaghornMaps = null
  }
  if (cachedBrainCoralMaps) {
    cachedBrainCoralMaps.albedoMap.dispose()
    cachedBrainCoralMaps.heightRoughMap.dispose()
    cachedBrainCoralMaps = null
  }
  if (cachedSeagrassMaps) {
    cachedSeagrassMaps.map.dispose()
    cachedSeagrassMaps.normalMap.dispose()
    cachedSeagrassMaps = null
  }
}
