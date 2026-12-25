import * as THREE from 'three'
import { injectWaterCaustics } from './shaders/waterCaustics.js'
import { injectSubsurfaceScattering } from './shaders/subsurfaceScattering.js'
import {
  getKelpBladeMaps,
  getSeaFanMaps,
  getStaghornCoralMaps,
  getBrainCoralTriplanarMaps,
  getSeagrassBladeMaps,
  disposeReefTextures,
} from './shaders/reefTextures.js'

interface FloraPlacement {
  x: number
  z: number
  sinkY: number
  rx: number
  ry: number
  rz: number
  sx: number
  sy: number
  sz: number
}

interface FloraLayer {
  mesh: THREE.InstancedMesh
  geometry: THREE.BufferGeometry
  material: THREE.MeshStandardMaterial
  placements: FloraPlacement[]
}

const GIANT_KELP_PER_VARIANT = 42 // 2 variants = 84 airy stalks total
const GIANT_KELP_CLUSTERS = 14
const STAGHORN_PER_VARIANT = 36 // 3 fractal archetypes = 108 colonies
const SEA_FAN_PER_VARIANT = 55 // 2 cupped lace variants = 110 fans
const BRAIN_CORAL_PER_VARIANT = 65 // 2 displaced variants = 130 boulders
const SEAGRASS_COUNT = 450
const SEAGRASS_PATCHES = 24

const DEFAULT_FLOOR_Y = -41
const TERRAIN_GRID_SIZE = 32
const TERRAIN_EXTENT = 260

function mulberry32(seed: number): () => number {
  let t = seed >>> 0
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Simple seeded 3D value noise for organic radial displacement of coral boulders.
 */
function hash3(ix: number, iy: number, iz: number, seed: number): number {
  let h = (ix * 374761393 + iy * 668265263 + iz * 2147483647 + seed * 1442695041) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

function noise3D(x: number, y: number, z: number, seed: number): number {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const iz = Math.floor(z)
  const fx = x - ix
  const fy = y - iy
  const fz = z - iz
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)
  const uz = fz * fz * (3 - 2 * fz)

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t
  const n000 = hash3(ix, iy, iz, seed)
  const n100 = hash3(ix + 1, iy, iz, seed)
  const n010 = hash3(ix, iy + 1, iz, seed)
  const n110 = hash3(ix + 1, iy + 1, iz, seed)
  const n001 = hash3(ix, iy, iz + 1, seed)
  const n101 = hash3(ix + 1, iy, iz + 1, seed)
  const n011 = hash3(ix, iy + 1, iz + 1, seed)
  const n111 = hash3(ix + 1, iy + 1, iz + 1, seed)

  return lerp(
    lerp(lerp(n000, n100, ux), lerp(n010, n110, ux), uy),
    lerp(lerp(n001, n101, ux), lerp(n011, n111, ux), uy),
    uz
  )
}

/**
 * Helper to merge organic tubes, bulbs, and subdivided patches into one BufferGeometry.
 */
class GeometryBuilder {
  public positions: number[] = []
  public uvs: number[] = []
  public colors: number[] = []
  public indices: number[] = []

  public get vertexCount(): number {
    return this.positions.length / 3
  }

  public addVertex(
    x: number,
    y: number,
    z: number,
    u: number,
    v: number,
    r: number,
    g: number,
    b: number
  ): number {
    const idx = this.vertexCount
    this.positions.push(x, y, z)
    this.uvs.push(u, v)
    this.colors.push(r, g, b)
    return idx
  }

  public addQuad(a: number, b: number, c: number, d: number): void {
    this.indices.push(a, b, c)
    this.indices.push(b, d, c)
  }

  /**
   * Appends a multi-segment curved tapered tube along a list of spine points.
   */
  public addCurvedTube(
    points: THREE.Vector3[],
    radii: number[],
    sides: number,
    colorStart: THREE.Color,
    colorEnd: THREE.Color,
    uvMode: 'tile' | 'opaqueCenter',
    capEnd: boolean
  ): void {
    const ringIndices: number[][] = []
    const upRef = new THREE.Vector3(0, 1, 0)
    const altRef = new THREE.Vector3(1, 0, 0)
    const tangent = new THREE.Vector3()
    const right = new THREE.Vector3()
    const forward = new THREE.Vector3()
    const col = new THREE.Color()

    let accumLen = 0

    for (let s = 0; s < points.length; s++) {
      const p = points[s]
      if (s > 0) accumLen += p.distanceTo(points[s - 1])

      if (s === 0) {
        tangent.subVectors(points[1], points[0]).normalize()
      } else if (s === points.length - 1) {
        tangent.subVectors(points[s], points[s - 1]).normalize()
      } else {
        tangent.subVectors(points[s + 1], points[s - 1]).normalize()
      }

      const ref = Math.abs(tangent.y) > 0.92 ? altRef : upRef
      right.crossVectors(tangent, ref).normalize()
      forward.crossVectors(right, tangent).normalize()

      const t = s / Math.max(1, points.length - 1)
      col.copy(colorStart).lerp(colorEnd, t)
      const r = radii[s]
      const ring: number[] = []

      for (let i = 0; i <= sides; i++) {
        const uFrac = i / sides
        const a = uFrac * Math.PI * 2
        const ca = Math.cos(a)
        const sa = Math.sin(a)
        const ox = right.x * ca + forward.x * sa
        const oy = right.y * ca + forward.y * sa
        const oz = right.z * ca + forward.z * sa

        // Opaque central midrib band for shared alpha-masked kelp blade material
        const uCoord = uvMode === 'opaqueCenter' ? 0.5 : uFrac
        const vCoord = uvMode === 'opaqueCenter' ? 0.45 : accumLen * 0.28

        ring.push(
          this.addVertex(
            p.x + ox * r,
            p.y + oy * r,
            p.z + oz * r,
            uCoord,
            vCoord,
            col.r,
            col.g,
            col.b
          )
        )
      }
      ringIndices.push(ring)
    }

    for (let s = 0; s < ringIndices.length - 1; s++) {
      const r0 = ringIndices[s]
      const r1 = ringIndices[s + 1]
      for (let i = 0; i < sides; i++) {
        this.addQuad(r0[i], r0[i + 1], r1[i], r1[i + 1])
      }
    }

    if (capEnd && points.length >= 2) {
      const lastP = points[points.length - 1]
      const lastR = radii[radii.length - 1]
      const tipCol = colorEnd.clone().multiplyScalar(1.08)
      const tipIdx = this.addVertex(
        lastP.x + tangent.x * lastR * 0.85,
        lastP.y + tangent.y * lastR * 0.85,
        lastP.z + tangent.z * lastR * 0.85,
        uvMode === 'opaqueCenter' ? 0.5 : 0.5,
        uvMode === 'opaqueCenter' ? 0.45 : accumLen * 0.28 + 0.1,
        Math.min(1.25, tipCol.r),
        Math.min(1.25, tipCol.g),
        Math.min(1.25, tipCol.b)
      )
      const topRing = ringIndices[ringIndices.length - 1]
      for (let i = 0; i < sides; i++) {
        this.indices.push(topRing[i], topRing[i + 1], tipIdx)
      }
    }
  }

  /**
   * Appends a small organic ellipsoid (e.g. kelp pneumatocyst gas bladder) mapped
   * cleanly into the opaque center of the kelp texture.
   */
  public addBulb(center: THREE.Vector3, radius: number, color: THREE.Color): void {
    const segU = 6
    const segV = 4
    const rings: number[][] = []
    for (let iv = 0; iv <= segV; iv++) {
      const phi = (iv / segV) * Math.PI
      const sp = Math.sin(phi)
      const cp = Math.cos(phi)
      const ring: number[] = []
      for (let iu = 0; iu <= segU; iu++) {
        const theta = (iu / segU) * Math.PI * 2
        const x = center.x + Math.cos(theta) * sp * radius
        const y = center.y + cp * radius * 1.2
        const z = center.z + Math.sin(theta) * sp * radius
        ring.push(this.addVertex(x, y, z, 0.5, 0.1, color.r, color.g, color.b))
      }
      rings.push(ring)
    }
    for (let iv = 0; iv < segV; iv++) {
      for (let iu = 0; iu < segU; iu++) {
        this.addQuad(rings[iv][iu], rings[iv][iu + 1], rings[iv + 1][iu], rings[iv + 1][iu + 1])
      }
    }
  }

  public build(): THREE.BufferGeometry {
    const geom = new THREE.BufferGeometry()
    geom.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3))
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(this.uvs, 2))
    geom.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3))
    geom.setIndex(this.indices)
    geom.computeVertexNormals()
    return geom
  }
}

/**
 * 10-draw-call procedural underwater reef ecosystem:
 * - Giant kelp forests (2 seeded variants × 110 stalks, ~52–95u tall) with curving tubular stipes,
 *   pneumatocyst bulbs, alpha-masked corrugated blades, 2-scale GPU sway, SSS & caustics.
 * - Recursive depth-4 fractal staghorn/Acropora corals (3 archetypes × 60 colonies) with porous corallite PBR maps.
 * - Lacy fractal gorgonian sea fans (2 organically cupped variants × 90 fans) with alpha-masked cutouts, SSS & sway.
 * - Physically displaced, seamless triplanar brain & boulder corals (2 variants × 95 mounds).
 * - Backlit alpha-masked seagrass meadows (1 layer, 800 5-blade tufts).
 */
export class KelpForest {
  private group: THREE.Group
  private layers: FloraLayer[] = []
  private uFloraTime = { value: 0 }
  private uBiolumAmount = { value: 0 }
  private contactAoMesh: THREE.InstancedMesh | null = null
  private contactAoTexture: THREE.DataTexture | null = null
  private contactAoPlacements: { x: number; z: number; radius: number }[] = []

  constructor(private scene: THREE.Scene) {
    this.group = new THREE.Group()
    this.group.name = 'reefFloraGroup'

    const rand = mulberry32(0x1f3d7b91)

    const reefAnchors: { x: number; z: number }[] = []
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2 + (rand() - 0.5) * 0.25
      const r = 34 + rand() * 165
      reefAnchors.push({ x: Math.cos(angle) * r, z: Math.sin(angle) * r })
    }

    this.layers.push(...this.createGiantKelpLayers(rand))
    this.layers.push(...this.createStaghornCoralLayers(rand, reefAnchors))
    this.layers.push(...this.createSeaFanLayers(rand, reefAnchors))
    this.layers.push(...this.createBrainCoralLayers(rand, reefAnchors))
    this.layers.push(this.createSeagrassLayer(rand))

    for (const layer of this.layers) {
      this.group.add(layer.mesh)
    }
    this.createContactAoLayer()
    this.scene.add(this.group)
  }

  private createContactAoLayer(): void {
    // Collect contact discs for giant kelp holdfasts, staghorns, sea fans & brain coral boulders
    for (const layer of this.layers) {
      const nm = layer.mesh.name
      if (nm === 'seagrassMeadowLayer') continue
      const baseR =
        nm.startsWith('brainCoral') ? 8.8 : nm.startsWith('staghorn') ? 6.8 : nm.startsWith('gorgonian') ? 5.6 : 4.2
      for (const p of layer.placements) {
        this.contactAoPlacements.push({
          x: p.x,
          z: p.z,
          radius: baseR * Math.max(p.sx, p.sz),
        })
      }
    }

    if (this.contactAoPlacements.length === 0) return

    // Bake soft 128×128 Gaussian radial contact-shadow texture
    const size = 128
    const data = new Uint8Array(size * size * 4)
    for (let y = 0; y < size; y++) {
      const ny = (y / (size - 1)) * 2.0 - 1.0
      for (let x = 0; x < size; x++) {
        const nx = (x / (size - 1)) * 2.0 - 1.0
        const r = Math.hypot(nx, ny)
        const falloff = r < 1.0 ? Math.exp(-r * r * 3.8) * (1.0 - r * r) : 0.0
        const off = (y * size + x) * 4
        data[off] = 6
        data[off + 1] = 10
        data[off + 2] = 12
        data[off + 3] = Math.round(falloff * 210)
      }
    }
    const tex = new THREE.DataTexture(
      data as BufferSource,
      size,
      size,
      THREE.RGBAFormat,
      THREE.UnsignedByteType
    )
    tex.colorSpace = THREE.NoColorSpace
    tex.minFilter = THREE.LinearFilter
    tex.magFilter = THREE.LinearFilter
    tex.needsUpdate = true
    this.contactAoTexture = tex

    const geom = new THREE.PlaneGeometry(1, 1, 1, 1)
    geom.rotateX(-Math.PI / 2)
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      opacity: 0.56,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      fog: true,
    })

    this.contactAoMesh = new THREE.InstancedMesh(geom, mat, this.contactAoPlacements.length)
    this.contactAoMesh.name = 'reefContactAoLayer'
    this.contactAoMesh.frustumCulled = false

    const dummy = new THREE.Object3D()
    for (let i = 0; i < this.contactAoPlacements.length; i++) {
      const p = this.contactAoPlacements[i]
      dummy.position.set(p.x, DEFAULT_FLOOR_Y + 0.16, p.z)
      dummy.rotation.set(0, 0, 0)
      dummy.scale.set(p.radius, 1, p.radius)
      dummy.updateMatrix()
      this.contactAoMesh.setMatrixAt(i, dummy.matrix)
    }
    this.contactAoMesh.instanceMatrix.needsUpdate = true
    this.group.add(this.contactAoMesh)
  }

  private applyLayerSway(
    material: THREE.MeshStandardMaterial,
    cacheKey: string,
    swaySnippet: string
  ): void {
    const timeUniform = this.uFloraTime
    material.customProgramCacheKey = () => cacheKey
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uFloraTime = timeUniform
      shader.vertexShader = shader.vertexShader.replace(
        '#include <common>',
        `
        #include <common>
        uniform float uFloraTime;
        `
      )
      shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', swaySnippet)
    }
  }

  private buildInstancedLayer(
    name: string,
    geometry: THREE.BufferGeometry,
    material: THREE.MeshStandardMaterial,
    placements: FloraPlacement[],
    palette: THREE.Color[],
    rand: () => number,
    shadeMin: number,
    shadeSpan: number
  ): FloraLayer {
    const mesh = new THREE.InstancedMesh(geometry, material, placements.length)
    mesh.name = name
    mesh.frustumCulled = false
    mesh.castShadow = false
    mesh.receiveShadow = false

    const dummy = new THREE.Object3D()
    const color = new THREE.Color()

    for (let i = 0; i < placements.length; i++) {
      const p = placements[i]
      dummy.position.set(p.x, DEFAULT_FLOOR_Y - p.sinkY, p.z)
      dummy.rotation.set(p.rx, p.ry, p.rz)
      dummy.scale.set(p.sx, p.sy, p.sz)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)

      const base = palette[Math.floor(rand() * palette.length)]
      const shade = shadeMin + rand() * shadeSpan
      color.copy(base).multiplyScalar(shade)
      mesh.setColorAt(i, color)
    }

    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true

    return { mesh, geometry, material, placements }
  }

  // ---------------------------------------------------------------------------
  // 1. Giant Kelp Forests (2 vertical buoyant variants × 110 stalks, ~62–112u tall)
  //    Zero horizontal leaves — continuous upward-rising ribbons & vertical plumes.
  // ---------------------------------------------------------------------------

  /**
   * Variant A: Laminaria / Nereocystis-style bundle of 7 tall vertical crinkled ribbons
   * rising continuously from a narrow holdfast toward the sunlit surface.
   */
  private buildVerticalRibbonKelpGeometry(seed: number): THREE.BufferGeometry {
    const rand = mulberry32(seed)
    const builder = new GeometryBuilder()
    const baseFlowYaw = 0.35
    const flowX = Math.cos(baseFlowYaw)
    const flowZ = Math.sin(baseFlowYaw)

    // 2 slender twisted center stipe cords weaving gently upward
    const stipeH = 80.0
    const stipeSteps = 22
    for (let cord = 0; cord < 2; cord++) {
      const pts: THREE.Vector3[] = []
      const rads: number[] = []
      const phaseOffset = cord * Math.PI
      for (let i = 0; i <= stipeSteps; i++) {
        const v = i / stipeSteps
        const y = v * stipeH
        const lean = v * v * 12.0
        const twistR = (0.42 + 0.16 * Math.sin(v * Math.PI)) * (1.0 - v * 0.65)
        const angle = v * Math.PI * 4.5 + phaseOffset
        pts.push(
          new THREE.Vector3(
            lean * flowX + Math.cos(angle) * twistR,
            y,
            lean * flowZ + Math.sin(angle) * twistR
          )
        )
        rads.push(THREE.MathUtils.lerp(0.22, 0.08, Math.pow(v, 0.85)))
      }
      builder.addCurvedTube(
        pts,
        rads,
        5,
        new THREE.Color(0.55, 0.52, 0.3),
        new THREE.Color(1.05, 0.98, 0.64),
        'opaqueCenter',
        true
      )
    }

    // 4 airy vertical crinkled kelp ribbons (~30:1 to 40:1 ribbon ratio)
    const ribbonCount = 4
    const segU = 2
    const segV = 22
    for (let r = 0; r < ribbonCount; r++) {
      const rootAngle = (r / ribbonCount) * Math.PI * 2 + (rand() - 0.5) * 0.4
      const rootRadius = 0.3 + rand() * 1.0
      const rx0 = Math.cos(rootAngle) * rootRadius
      const rz0 = Math.sin(rootAngle) * rootRadius

      const rHeight = 55.0 + rand() * 29.0
      const quadW = 3.8 + rand() * 1.4 // Sleek airy ruffled ribbon width
      const leanDist = rHeight * (0.17 + rand() * 0.11) // ~10–16° gentle vertical lean
      const leanYaw = baseFlowYaw + (rand() - 0.5) * 0.45
      const lX = Math.cos(leanYaw)
      const lZ = Math.sin(leanYaw)

      const twistTurns = (0.8 + rand() * 0.8) * Math.PI * 2 * (r % 2 === 0 ? 1 : -1)
      const baseYaw = rand() * Math.PI * 2
      const sCurvePhaseA = rand() * Math.PI * 2
      const sCurvePhaseB = rand() * Math.PI * 2
      const sCurveAmp = 1.4 + rand() * 1.4

      const baseVertex = builder.vertexCount
      for (let iv = 0; iv <= segV; iv++) {
        const v = iv / segV
        const y = v * rHeight
        const env = Math.pow(v, 0.9)
        const wanderX =
          (Math.sin(v * Math.PI * 2.5 + sCurvePhaseA) * sCurveAmp +
            Math.sin(v * Math.PI * 5.2 + sCurvePhaseB) * 0.45) *
          env
        const wanderZ =
          (Math.cos(v * Math.PI * 2.2 + sCurvePhaseB) * sCurveAmp * 0.85 +
            Math.cos(v * Math.PI * 4.8 + sCurvePhaseA) * 0.4) *
          env

        const cx = rx0 + lX * (v * v * leanDist) + wanderX
        const cz = rz0 + lZ * (v * v * leanDist) + wanderZ

        const yaw = baseYaw + v * twistTurns
        const sideX = Math.cos(yaw)
        const sideZ = Math.sin(yaw)
        const c = THREE.MathUtils.lerp(0.68, 1.25, v)

        for (let iu = 0; iu <= segU; iu++) {
          const u = iu / segU
          const across = (u - 0.5) * quadW
          const cup = Math.abs(u - 0.5) * 0.36
          builder.addVertex(cx + sideX * across, y + cup, cz + sideZ * across, u, v, c, c, c)
        }
      }

      const stride = segU + 1
      for (let iv = 0; iv < segV; iv++) {
        for (let iu = 0; iu < segU; iu++) {
          const a = baseVertex + iv * stride + iu
          builder.addQuad(a, a + 1, a + stride, a + stride + 1)
        }
      }
    }

    return builder.build()
  }

  /**
   * Variant B: Sleek vertical Macrocystis plume — 2 intertwined dark stipe cords
   * hugged by 14 steeply upward-rising fronds (~75–85% vertical rise, zero horizontal shelves).
   */
  private buildVerticalColumnKelpGeometry(seed: number): THREE.BufferGeometry {
    const rand = mulberry32(seed)
    const builder = new GeometryBuilder()
    const height = 86.0
    const stipeSteps = 26
    const centerSpine: THREE.Vector3[] = []

    const driftA = rand() * Math.PI * 2
    const driftB = rand() * Math.PI * 2
    const baseFlowYaw = 0.35
    const flowX = Math.cos(baseFlowYaw)
    const flowZ = Math.sin(baseFlowYaw)

    for (let i = 0; i <= stipeSteps; i++) {
      const v = i / stipeSteps
      const y = v * height
      const swayEnv = Math.pow(v, 1.0)
      const lean = v * v * 15.0 // ~12° overall current lean
      centerSpine.push(
        new THREE.Vector3(
          lean * flowX + (Math.sin(v * 3.0 + driftA) * 2.1 + Math.sin(v * 6.8 + driftB) * 0.5) * swayEnv,
          y,
          lean * flowZ + (Math.cos(v * 2.5 + driftB) * 1.9 + Math.cos(v * 6.2 + driftA) * 0.45) * swayEnv
        )
      )
    }

    for (let cord = 0; cord < 2; cord++) {
      const pts: THREE.Vector3[] = []
      const rads: number[] = []
      const phaseOffset = cord * Math.PI
      for (let i = 0; i <= stipeSteps; i++) {
        const v = i / stipeSteps
        const base = centerSpine[i]
        const twistR = (0.34 + 0.14 * Math.sin(v * Math.PI)) * (1.0 - v * 0.6)
        const angle = v * Math.PI * 5.0 + phaseOffset
        pts.push(
          new THREE.Vector3(
            base.x + Math.cos(angle) * twistR,
            base.y,
            base.z + Math.sin(angle) * twistR
          )
        )
        rads.push(THREE.MathUtils.lerp(0.24, 0.08, Math.pow(v, 0.85)))
      }
      builder.addCurvedTube(
        pts,
        rads,
        5,
        new THREE.Color(0.55, 0.52, 0.3),
        new THREE.Color(1.05, 0.98, 0.64),
        'opaqueCenter',
        true
      )
    }

    // 8 steeply-vertical streaming fronds hugging the stipe column
    const frondCount = 8
    const bulbColor = new THREE.Color(0.82, 0.76, 0.42)
    const segU = 2
    const segV = 10

    for (let f = 0; f < frondCount; f++) {
      const vNode = 0.06 + (f / Math.max(1, frondCount - 1)) * 0.66
      const fIdx = vNode * stipeSteps
      const i0 = Math.min(stipeSteps - 1, Math.floor(fIdx))
      const frac = fIdx - i0
      const attach = new THREE.Vector3().lerpVectors(centerSpine[i0], centerSpine[i0 + 1], frac)

      const yaw = f * 2.39996 + (rand() - 0.5) * 0.4
      const outX = Math.cos(yaw)
      const outZ = Math.sin(yaw)

      // Tiny pneumatocyst bulb tucked tightly against the stipe
      builder.addBulb(
        new THREE.Vector3(attach.x + outX * 0.3, attach.y + 0.1, attach.z + outZ * 0.3),
        0.16 + rand() * 0.06,
        bulbColor
      )

      const frondLen = 22.0 + rand() * 10.0
      const riseY = frondLen * (0.76 + rand() * 0.1) // 76–86% vertical +Y rise!
      const horizDrift = 2.5 + rand() * 2.5 // Hugs tightly around column
      const quadW = 2.8 + rand() * 1.0
      const twistRate = (rand() - 0.5) * Math.PI * 1.8
      const baseAngle = rand() * Math.PI * 2
      const wavePhase = rand() * Math.PI * 2
      const shade = THREE.MathUtils.lerp(0.68, 1.25, vNode)

      const baseVertex = builder.vertexCount
      for (let iv = 0; iv <= segV; iv++) {
        const v = iv / segV
        const archOut = Math.sin(v * Math.PI * 0.62) * horizDrift
        const flutter = Math.sin(v * Math.PI * 2.4 + wavePhase) * 0.9 * v
        const cx = attach.x + outX * archOut + flowX * (v * v * 2.2) - outZ * flutter
        const cz = attach.z + outZ * archOut + flowZ * (v * v * 2.2) + outX * flutter
        const cy = attach.y + v * riseY

        const wAngle = baseAngle + v * twistRate
        const sideX = Math.cos(wAngle)
        const sideZ = Math.sin(wAngle)
        const c = THREE.MathUtils.clamp(shade + v * 0.16, 0.4, 1.24)

        for (let iu = 0; iu <= segU; iu++) {
          const u = iu / segU
          const across = (u - 0.5) * quadW
          const cup = Math.abs(u - 0.5) * 0.25
          builder.addVertex(cx + sideX * across, cy + cup, cz + sideZ * across, u, v, c, c, c)
        }
      }

      const stride = segU + 1
      for (let iv = 0; iv < segV; iv++) {
        for (let iu = 0; iu < segU; iu++) {
          const a = baseVertex + iv * stride + iu
          builder.addQuad(a, a + 1, a + stride, a + stride + 1)
        }
      }
    }

    return builder.build()
  }

  private createGiantKelpLayers(rand: () => number): FloraLayer[] {
    const maps = getKelpBladeMaps()
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: maps.map,
      normalMap: maps.normalMap,
      normalScale: new THREE.Vector2(0.95, 0.95),
      roughnessMap: maps.roughnessMap,
      roughness: 0.68,
      metalness: 0.04,
      envMapIntensity: 0.85,
      emissive: new THREE.Color(0x1f2b14),
      emissiveIntensity: 0.28,
      alphaTest: 0.42,
      transparent: false,
      vertexColors: true,
      side: THREE.DoubleSide,
      fog: true,
    })

    this.applyLayerSway(
      material,
      'giantKelpSway',
      `
      #include <begin_vertex>
      {
        vec2 kelpOrigin = vec2(0.0);
        #ifdef USE_INSTANCING
          kelpOrigin = instanceMatrix[3].xz;
        #endif
        float hNorm = clamp(position.y / 86.0, 0.0, 1.0);
        float stalkMask = pow(hNorm, 1.25);
        float phase = kelpOrigin.x * 0.04 + kelpOrigin.y * 0.036;
        // Upward-traveling buoyant wave rolling smoothly from holdfast to canopy
        float waveMain = sin(uFloraTime * 0.72 - hNorm * 4.2 + phase);
        float waveCross = cos(uFloraTime * 0.56 - hNorm * 3.4 + phase * 1.3);
        float ripple = sin(uFloraTime * 1.5 - hNorm * 8.0 + phase * 1.9 + uv.x * 1.4) * 0.85;
        transformed.x += (waveMain * 4.8 + ripple * 0.7) * stalkMask;
        transformed.z += (waveCross * 3.6 + ripple * 0.9) * stalkMask;
      }
      `
    )
    injectSubsurfaceScattering(material, { color: 0x8eb88a, intensity: 0.95, power: 2.6 })
    injectWaterCaustics(material, { intensity: 1.05, scale: 0.014, receiveHeroShadows: true })

    const groves: { x: number; z: number }[] = []
    for (let g = 0; g < GIANT_KELP_CLUSTERS; g++) {
      const angle = (g / GIANT_KELP_CLUSTERS) * Math.PI * 2 + (rand() - 0.5) * 0.22
      const r = 82 + rand() * 155
      groves.push({ x: Math.cos(angle) * r, z: Math.sin(angle) * r })
    }

    const palette = [
      new THREE.Color(0x7f8864), // Washed olive-slate giant kelp
      new THREE.Color(0x6d856f), // Muted sage-teal kelp
      new THREE.Color(0x878766), // Pale submerged kelp
      new THREE.Color(0x5e7f76), // Deep ocean kelp slate
    ]

    const configs = [
      {
        name: 'giantKelpVerticalRibbons',
        geom: this.buildVerticalRibbonKelpGeometry(0x4b12d83),
      },
      {
        name: 'giantKelpVerticalPlume',
        geom: this.buildVerticalColumnKelpGeometry(0x8e31a75),
      },
    ]

    const sharedCurrentYaw = 0.25
    return configs.map((cfg, vIdx) => {
      const mat = vIdx === 0 ? material : material.clone()
      const placements: FloraPlacement[] = []
      for (let i = 0; i < GIANT_KELP_PER_VARIANT; i++) {
        const grove = groves[(i + vIdx * 5) % GIANT_KELP_CLUSTERS]
        const angle = rand() * Math.PI * 2
        const spread = Math.sqrt(rand()) * 28.0
        const sy = 0.74 + rand() * 0.58 // ~62u to ~112u tall
        const sw = 0.85 + rand() * 0.42
        placements.push({
          x: grove.x + Math.cos(angle) * spread,
          z: grove.z + Math.sin(angle) * spread,
          sinkY: 1.5,
          rx: (rand() - 0.5) * 0.08,
          ry: sharedCurrentYaw + (rand() - 0.5) * 1.1,
          rz: (rand() - 0.5) * 0.08,
          sx: sw,
          sy,
          sz: sw,
        })
      }
      return this.buildInstancedLayer(cfg.name, cfg.geom, mat, placements, palette, rand, 0.88, 0.28)
    })
  }

  // ---------------------------------------------------------------------------
  // 2. Recursive Fractal Staghorn / Acropora Corals (3 variants × 60 colonies)
  // ---------------------------------------------------------------------------
  private buildFractalCoralGeometry(
    seed: number,
    archetype: 'table' | 'bushy' | 'finger'
  ): THREE.BufferGeometry {
    const rand = mulberry32(seed)
    const builder = new GeometryBuilder()
    const baseCol = new THREE.Color(0.46, 0.42, 0.40)
    const tipCol = new THREE.Color(1.22, 1.18, 1.12)

    const maxDepth = archetype === 'finger' ? 3 : 4

    const grow = (
      origin: THREE.Vector3,
      dir: THREE.Vector3,
      len: number,
      radius: number,
      depth: number
    ): void => {
      const segs = 3
      const pts: THREE.Vector3[] = [origin.clone()]
      const rads: number[] = [radius]
      const cur = origin.clone()
      const curDir = dir.clone().normalize()

      const phototropism = archetype === 'table' ? 0.16 : 0.34
      for (let s = 1; s <= segs; s++) {
        const f = s / segs
        // Organic gnarly bend + phototropic pull toward sunlight (+Y)
        curDir.x += (rand() - 0.5) * 0.28
        curDir.z += (rand() - 0.5) * 0.28
        curDir.y += phototropism * (depth === 1 ? 1.4 : 0.8)
        curDir.normalize()
        cur.addScaledVector(curDir, len / segs)
        pts.push(cur.clone())
        rads.push(THREE.MathUtils.lerp(radius, radius * (depth === maxDepth ? 0.52 : 0.72), f))
      }

      const d0 = (depth - 1) / maxDepth
      const d1 = depth / maxDepth
      const c0 = baseCol.clone().lerp(tipCol, d0)
      const c1 = baseCol.clone().lerp(tipCol, d1)
      const sides = depth >= 3 ? 5 : 6
      builder.addCurvedTube(pts, rads, sides, c0, c1, 'tile', depth === maxDepth)

      if (depth >= maxDepth) return

      const branchCount =
        archetype === 'table' ? (depth === 1 ? 4 : 2) : archetype === 'bushy' ? 2 : 3
      const spreadAngle =
        archetype === 'table' ? 0.92 : archetype === 'bushy' ? 0.62 : 0.42
      const refUp = Math.abs(curDir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)
      const axisA = new THREE.Vector3().crossVectors(curDir, refUp).normalize()
      const axisB = new THREE.Vector3().crossVectors(curDir, axisA).normalize()
      const baseYaw = rand() * Math.PI * 2

      for (let b = 0; b < branchCount; b++) {
        const yaw = baseYaw + (b / branchCount) * Math.PI * 2 + (rand() - 0.5) * 0.4
        const tilt = spreadAngle * (0.75 + rand() * 0.45)
        const childDir = curDir
          .clone()
          .multiplyScalar(Math.cos(tilt))
          .addScaledVector(axisA, Math.cos(yaw) * Math.sin(tilt))
          .addScaledVector(axisB, Math.sin(yaw) * Math.sin(tilt))
          .normalize()

        const nextLen = len * (archetype === 'table' ? 0.74 : 0.78) * (0.85 + rand() * 0.3)
        const nextRad = Math.max(0.14, rads[rads.length - 1] * 0.86)
        grow(cur, childDir, nextLen, nextRad, depth + 1)
      }
    }

    const trunkH = archetype === 'table' ? 2.4 : archetype === 'bushy' ? 3.2 : 2.1
    const trunkR = archetype === 'table' ? 0.95 : archetype === 'bushy' ? 0.82 : 0.9
    grow(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0), trunkH, trunkR, 1)

    return builder.build()
  }

  private createStaghornCoralLayers(
    rand: () => number,
    reefAnchors: { x: number; z: number }[]
  ): FloraLayer[] {
    const maps = getStaghornCoralMaps()
    const baseMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: maps.map,
      normalMap: maps.normalMap,
      normalScale: new THREE.Vector2(0.9, 0.9),
      roughnessMap: maps.roughnessMap,
      roughness: 0.86,
      metalness: 0.02,
      envMapIntensity: 0.42,
      vertexColors: true,
      fog: true,
    })
    baseMaterial.customProgramCacheKey = () => 'staghornBiolum'
    const bioUniform = this.uBiolumAmount
    const timeUniform = this.uFloraTime
    baseMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uBiolumAmount = bioUniform
      shader.uniforms.uFloraTime = timeUniform
      shader.vertexShader = shader.vertexShader.replace(
        '#include <common>',
        `
        #include <common>
        varying float vCoralTip;
        `
      )
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        vCoralTip = clamp( position.y / 6.5, 0.0, 1.0 );
        `
      )
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <common>',
        `
        #include <common>
        uniform float uBiolumAmount;
        uniform float uFloraTime;
        varying float vCoralTip;
        `
      )
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
        #include <emissivemap_fragment>
        if ( uBiolumAmount > 0.01 ) {
          float tipMask = smoothstep( 0.42, 0.98, vCoralTip );
          float pulse = 0.78 + 0.22 * sin( uFloraTime * 1.4 + vCoralTip * 3.0 );
          totalEmissiveRadiance += vec3( 0.16, 0.95, 0.92 ) * ( tipMask * pulse * uBiolumAmount * 1.35 );
        }
        `
      )
    }
    injectWaterCaustics(baseMaterial, { intensity: 1.05, scale: 0.014, receiveHeroShadows: true })

    const palette = [
      new THREE.Color(0x6b7c82), // Washed benthic slate-blue
      new THREE.Color(0x7c7a76), // Muted pale reef limestone
      new THREE.Color(0x5e767b), // Deep seafoam-grey
      new THREE.Color(0x756f75), // Red-absorbed dusty mauve-grey
      new THREE.Color(0x687975), // Weathered teal-olive coral
    ]

    const archetypes: { name: string; seed: number; kind: 'table' | 'bushy' | 'finger' }[] = [
      { name: 'staghornTableCoral', seed: 0x2289f1b, kind: 'table' },
      { name: 'staghornBushyCoral', seed: 0x573ab41, kind: 'bushy' },
      { name: 'staghornFingerCoral', seed: 0x91e4c2d, kind: 'finger' },
    ]

    return archetypes.map((arch, idx) => {
      const geom = this.buildFractalCoralGeometry(arch.seed, arch.kind)
      const mat = idx === 0 ? baseMaterial : baseMaterial.clone()
      const placements: FloraPlacement[] = []
      for (let i = 0; i < STAGHORN_PER_VARIANT; i++) {
        const anchor = reefAnchors[(i + idx * 6) % reefAnchors.length]
        const angle = rand() * Math.PI * 2
        const spread = 3 + Math.sqrt(rand()) * 24
        const s = 0.78 + rand() * 1.15
        placements.push({
          x: anchor.x + Math.cos(angle) * spread,
          z: anchor.z + Math.sin(angle) * spread,
          sinkY: 0.85 * s,
          rx: (rand() - 0.5) * 0.16,
          ry: rand() * Math.PI * 2,
          rz: (rand() - 0.5) * 0.16,
          sx: s * (0.9 + rand() * 0.25),
          sy: s * (0.85 + rand() * 0.35),
          sz: s * (0.9 + rand() * 0.25),
        })
      }
      return this.buildInstancedLayer(arch.name, geom, mat, placements, palette, rand, 0.78, 0.26)
    })
  }

  // ---------------------------------------------------------------------------
  // 3. Lacy Fractal Gorgonian Sea Fans (2 cupped variants × 90 fans)
  // ---------------------------------------------------------------------------
  private buildCuppedSeaFanGeometry(seed: number): THREE.BufferGeometry {
    const rand = mulberry32(seed)
    const segs = 5
    const width = 13.5 + rand() * 2.5
    const height = 12.5 + rand() * 2.5
    const cupDepth = 1.6 + rand() * 1.2
    const rufflePhase = rand() * Math.PI * 2

    const builder = new GeometryBuilder()
    for (let iy = 0; iy <= segs; iy++) {
      const v = iy / segs
      for (let ix = 0; ix <= segs; ix++) {
        const u = ix / segs
        const t = (u - 0.5) * 2.0
        const x = t * width * 0.5
        const y = v * height
        const z =
          -t * t * cupDepth * Math.sin(v * Math.PI * 0.8) +
          Math.sin(t * 3.5 + rufflePhase) * 0.55 * v
        const c = THREE.MathUtils.lerp(0.62, 1.16, v)
        builder.addVertex(x, y, z, u, v, c, c, c)
      }
    }

    const stride = segs + 1
    for (let iy = 0; iy < segs; iy++) {
      for (let ix = 0; ix < segs; ix++) {
        const a = iy * stride + ix
        builder.addQuad(a, a + 1, a + stride, a + stride + 1)
      }
    }
    return builder.build()
  }

  private createSeaFanLayers(
    rand: () => number,
    reefAnchors: { x: number; z: number }[]
  ): FloraLayer[] {
    const maps = getSeaFanMaps()
    const baseMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: maps.map,
      normalMap: maps.normalMap,
      normalScale: new THREE.Vector2(1.0, 1.0),
      roughnessMap: maps.roughnessMap,
      roughness: 0.78,
      metalness: 0.04,
      envMapIntensity: 0.45,
      alphaTest: 0.42,
      transparent: false,
      vertexColors: true,
      side: THREE.DoubleSide,
      fog: true,
    })

    this.applyLayerSway(
      baseMaterial,
      'seaFanSway',
      `
      #include <begin_vertex>
      {
        vec2 fanOrigin = vec2(0.0);
        #ifdef USE_INSTANCING
          fanOrigin = instanceMatrix[3].xz;
        #endif
        float hNorm = clamp(uv.y, 0.0, 1.0);
        float flex = hNorm * hNorm;
        float phase = fanOrigin.x * 0.065 + fanOrigin.y * 0.085;
        transformed.z += sin(uFloraTime * 0.92 + phase) * 1.1 * flex;
        transformed.x += cos(uFloraTime * 0.72 + phase * 1.2) * 0.42 * flex;
      }
      `
    )
    {
      const prevCompile = baseMaterial.onBeforeCompile
      const prevKey = baseMaterial.customProgramCacheKey
      const bioUniform = this.uBiolumAmount
      const timeUniform = this.uFloraTime
      baseMaterial.customProgramCacheKey = () => `${prevKey ? prevKey.call(baseMaterial) : ''}|fanBiolum`
      baseMaterial.onBeforeCompile = (shader, renderer) => {
        if (prevCompile) prevCompile.call(baseMaterial, shader, renderer)
        shader.uniforms.uBiolumAmount = bioUniform
        shader.uniforms.uFloraTime = timeUniform
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <common>',
          `
          #include <common>
          uniform float uBiolumAmount;
          `
        )
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <emissivemap_fragment>',
          `
          #include <emissivemap_fragment>
          if ( uBiolumAmount > 0.01 ) {
            float rimGlow = smoothstep( 0.25, 0.96, vMapUv.y );
            vec3 bioFan = mix( vec3( 0.95, 0.25, 0.62 ), vec3( 0.25, 0.85, 1.0 ), vMapUv.x );
            totalEmissiveRadiance += bioFan * ( rimGlow * uBiolumAmount * 0.85 );
          }
          `
        )
      }
    }
    injectSubsurfaceScattering(baseMaterial, { color: 0x6ca8b8, intensity: 0.42, power: 2.8 })
    injectWaterCaustics(baseMaterial, { intensity: 0.85, scale: 0.014, receiveHeroShadows: true })

    const palette = [
      new THREE.Color(0x5a6e7c), // Muted abyssal slate fan
      new THREE.Color(0x6e6a73), // Red-absorbed dusty violet-grey
      new THREE.Color(0x687470), // Pale benthic sage-grey
      new THREE.Color(0x54707a), // Deep blue-grey sea fan
    ]

    const seeds = [0x3d2a91, 0x8a51cf]
    return seeds.map((seed, idx) => {
      const geom = this.buildCuppedSeaFanGeometry(seed)
      const mat = idx === 0 ? baseMaterial : baseMaterial.clone()
      const placements: FloraPlacement[] = []
      for (let i = 0; i < SEA_FAN_PER_VARIANT; i++) {
        const anchor = reefAnchors[(i + 7 + idx * 4) % reefAnchors.length]
        const angle = rand() * Math.PI * 2
        const spread = 3 + Math.sqrt(rand()) * 21
        const s = 0.72 + rand() * 0.92
        placements.push({
          x: anchor.x + Math.cos(angle) * spread,
          z: anchor.z + Math.sin(angle) * spread,
          sinkY: 0.75 * s,
          rx: (rand() - 0.5) * 0.16,
          ry: rand() * Math.PI * 2,
          rz: (rand() - 0.5) * 0.16,
          sx: s,
          sy: s * (0.9 + rand() * 0.25),
          sz: s,
        })
      }
      return this.buildInstancedLayer(
        `gorgonianSeaFanVariant${idx}`,
        geom,
        mat,
        placements,
        palette,
        rand,
        0.82,
        0.32
      )
    })
  }

  // ---------------------------------------------------------------------------
  // 4. Displaced Triplanar Brain & Reef Coral Boulders (2 variants × 95 mounds)
  // ---------------------------------------------------------------------------
  private buildDisplacedBoulderGeometry(seed: number): THREE.BufferGeometry {
    const geom = new THREE.IcosahedronGeometry(3.4, 2)
    const posAttr = geom.getAttribute('position') as THREE.BufferAttribute
    const colors = new Float32Array(posAttr.count * 3)

    for (let i = 0; i < posAttr.count; i++) {
      const ox = posAttr.getX(i)
      const oy = posAttr.getY(i)
      const oz = posAttr.getZ(i)
      const len = Math.sqrt(ox * ox + oy * oy + oz * oz) || 1
      const nx = ox / len
      const ny = oy / len
      const nz = oz / len

      // 2-scale organic 3D noise displacement altering the actual boulder silhouette
      const nBroad = noise3D(nx * 1.45 + 3.1, ny * 1.45 + 1.7, nz * 1.45 + 5.3, seed) - 0.5
      const nFine = noise3D(nx * 3.8 + 7.2, ny * 3.8 + 2.4, nz * 3.8 + 9.1, seed + 17) - 0.5
      const disp = 1.0 + nBroad * 0.42 + nFine * 0.16

      let x = ox * disp
      let y = oy * disp
      let z = oz * disp

      // Undercut flattened bottom so mounds seat solidly into sand
      if (y < 0) {
        y *= 0.42
        const undercut = 1.0 + y * 0.08
        x *= undercut
        z *= undercut
      }

      posAttr.setXYZ(i, x, y + 0.9, z)

      const shade = THREE.MathUtils.clamp(
        0.58 + THREE.MathUtils.clamp((ny + 1.0) * 0.5, 0, 1) * 0.52 + nBroad * 0.18,
        0.42,
        1.16
      )
      colors[i * 3] = shade
      colors[i * 3 + 1] = shade
      colors[i * 3 + 2] = shade
    }

    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geom.computeVertexNormals()
    return geom
  }

  private createBrainCoralLayers(
    rand: () => number,
    reefAnchors: { x: number; z: number }[]
  ): FloraLayer[] {
    const maps = getBrainCoralTriplanarMaps()
    const baseMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.88,
      metalness: 0.0,
      envMapIntensity: 0.36,
      fog: true,
    })

    baseMaterial.customProgramCacheKey = () => 'triplanarCoral'
    const bioUniform = this.uBiolumAmount
    const timeUniform = this.uFloraTime
    baseMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uTriAlbedoMap = { value: maps.albedoMap }
      shader.uniforms.uTriHeightRoughMap = { value: maps.heightRoughMap }
      shader.uniforms.uTriScale = { value: 0.24 }
      shader.uniforms.uTriBumpScale = { value: 0.18 }
      shader.uniforms.uBiolumAmount = bioUniform
      shader.uniforms.uFloraTime = timeUniform

      shader.vertexShader = shader.vertexShader.replace(
        '#include <common>',
        `
        #include <common>
        varying vec3 vTriPos;
        varying vec3 vTriNorm;
        `
      )
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        vTriPos = position;
        vTriNorm = normalize( normal );
        `
      )

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <common>',
        `
        #include <common>
        uniform sampler2D uTriAlbedoMap;
        uniform sampler2D uTriHeightRoughMap;
        uniform float uTriScale;
        uniform float uTriBumpScale;
        uniform float uBiolumAmount;
        uniform float uFloraTime;
        varying vec3 vTriPos;
        varying vec3 vTriNorm;

        vec3 triPerturbNormal( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
          vec3 vSigmaX = dFdx( surf_pos );
          vec3 vSigmaY = dFdy( surf_pos );
          vec3 R1 = cross( vSigmaY, surf_norm );
          vec3 R2 = cross( surf_norm, vSigmaX );
          float fDet = dot( vSigmaX, R1 ) * faceDirection;
          if ( abs( fDet ) < 1e-8 ) return surf_norm;
          vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
          return normalize( abs( fDet ) * surf_norm - vGrad );
        }
        `
      )

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
        #include <map_fragment>
        vec3 triW = pow( abs( normalize( vTriNorm ) ), vec3( 4.0 ) );
        triW /= max( dot( triW, vec3( 1.0 ) ), 0.0001 );
        vec3 triP = vTriPos * uTriScale;
        vec3 triAlb =
          texture2D( uTriAlbedoMap, triP.zy ).rgb * triW.x +
          texture2D( uTriAlbedoMap, triP.xz ).rgb * triW.y +
          texture2D( uTriAlbedoMap, triP.xy ).rgb * triW.z;
        vec3 triHR =
          texture2D( uTriHeightRoughMap, triP.zy ).rgb * triW.x +
          texture2D( uTriHeightRoughMap, triP.xz ).rgb * triW.y +
          texture2D( uTriHeightRoughMap, triP.xy ).rgb * triW.z;
        diffuseColor.rgb *= triAlb * mix( 0.62, 1.08, triHR.b );
        `
      )

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        `
        #include <roughnessmap_fragment>
        roughnessFactor *= clamp( triHR.g, 0.55, 1.0 );
        `
      )

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <normal_fragment_maps>',
        `
        #include <normal_fragment_maps>
        {
          float triH = triHR.r * uTriBumpScale;
          vec2 triDeriv = vec2( dFdx( triH ), dFdy( triH ) );
          normal = triPerturbNormal( -vViewPosition, normal, triDeriv, faceDirection );
        }
        `
      )

      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `
        #include <emissivemap_fragment>
        if ( uBiolumAmount > 0.01 ) {
          float valleyGlow = pow( 1.0 - clamp( triHR.b, 0.0, 1.0 ), 1.6 );
          float pulse = 0.72 + 0.28 * sin( uFloraTime * 1.15 + vTriPos.x * 0.6 );
          totalEmissiveRadiance += vec3( 0.08, 0.92, 0.78 ) * ( valleyGlow * pulse * uBiolumAmount * 1.15 );
        }
        `
      )
    }

    injectWaterCaustics(baseMaterial, { intensity: 1.1, scale: 0.014, receiveHeroShadows: true })

    const palette = [
      new THREE.Color(0x647378), // Submerged reef slate-grey
      new THREE.Color(0x727874), // Pale weathered limestone
      new THREE.Color(0x5a6c75), // Deep benthic blue-slate
      new THREE.Color(0x6c7278), // Muted cool reef boulder
    ]

    const seeds = [0x61c31f, 0x9b72e4]
    return seeds.map((seed, idx) => {
      const geom = this.buildDisplacedBoulderGeometry(seed)
      const mat = idx === 0 ? baseMaterial : baseMaterial.clone()
      const placements: FloraPlacement[] = []
      for (let i = 0; i < BRAIN_CORAL_PER_VARIANT; i++) {
        const anchor = reefAnchors[(i + 3 + idx * 5) % reefAnchors.length]
        const angle = rand() * Math.PI * 2
        const spread = Math.sqrt(rand()) * 32
        let x = anchor.x + Math.cos(angle) * spread
        let z = anchor.z + Math.sin(angle) * spread
        const r = Math.hypot(x, z)
        if (r < 24) {
          const sr = 24 / Math.max(r, 0.001)
          x *= sr
          z *= sr
        }
        const isWide = rand() > 0.62
        const sx = isWide ? 1.35 + rand() * 1.4 : 0.72 + rand() * 1.18
        const sy = isWide ? 0.52 + rand() * 0.42 : 0.68 + rand() * 1.12
        const sz = isWide ? 1.25 + rand() * 1.35 : 0.72 + rand() * 1.18
        placements.push({
          x,
          z,
          sinkY: 0.9 * sy,
          rx: (rand() - 0.5) * 0.14,
          ry: rand() * Math.PI * 2,
          rz: (rand() - 0.5) * 0.14,
          sx,
          sy,
          sz,
        })
      }
      return this.buildInstancedLayer(
        `brainCoralVariant${idx}`,
        geom,
        mat,
        placements,
        palette,
        rand,
        0.78,
        0.34
      )
    })
  }

  // ---------------------------------------------------------------------------
  // 5. Backlit Alpha-Masked Seagrass Meadows (800 7-blade eelgrass tufts)
  // ---------------------------------------------------------------------------
  private createSeagrassLayer(rand: () => number): FloraLayer {
    const maps = getSeagrassBladeMaps()
    const builder = new GeometryBuilder()
    const bladeRand = mulberry32(0x18e2b5c)
    const bladesPerTuft = 5
    const segsY = 4

    for (let b = 0; b < bladesPerTuft; b++) {
      const yaw = 0.3 + (bladeRand() - 0.5) * 1.4
      const dx = Math.cos(yaw)
      const dz = Math.sin(yaw)
      const px = -dz
      const pz = dx
      const bladeH = 8.5 + bladeRand() * 6.5
      const bladeW = 0.45 + bladeRand() * 0.23
      const lean = 2.4 + bladeRand() * 2.8
      const rootOx = (bladeRand() - 0.5) * 1.4
      const rootOz = (bladeRand() - 0.5) * 1.4
      const baseVertex = builder.vertexCount

      for (let iy = 0; iy <= segsY; iy++) {
        const v = iy / segsY
        const y = v * bladeH
        const offset = v * v * lean
        const c = THREE.MathUtils.lerp(0.42, 1.12, v)
        const cx = rootOx + dx * offset
        const cz = rootOz + dz * offset
        builder.addVertex(cx - px * bladeW * 0.5, y, cz - pz * bladeW * 0.5, 0, v, c, c, c)
        builder.addVertex(cx + px * bladeW * 0.5, y, cz + pz * bladeW * 0.5, 1, v, c, c, c)
      }

      for (let iy = 0; iy < segsY; iy++) {
        const a = baseVertex + iy * 2
        builder.addQuad(a, a + 1, a + 2, a + 3)
      }
    }

    const geometry = builder.build()
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: maps.map,
      normalMap: maps.normalMap,
      normalScale: new THREE.Vector2(0.75, 0.75),
      roughness: 0.76,
      metalness: 0.02,
      envMapIntensity: 0.4,
      alphaTest: 0.42,
      transparent: false,
      vertexColors: true,
      side: THREE.DoubleSide,
      fog: true,
    })

    this.applyLayerSway(
      material,
      'seagrassSway',
      `
      #include <begin_vertex>
      {
        vec2 grassOrigin = vec2(0.0);
        #ifdef USE_INSTANCING
          grassOrigin = instanceMatrix[3].xz;
        #endif
        float hNorm = clamp(uv.y, 0.0, 1.0);
        float bend = hNorm * hNorm;
        float surgePhase = grassOrigin.x * 0.075 + grassOrigin.y * 0.06;
        transformed.x += (sin(uFloraTime * 1.25 + surgePhase) * 1.55 +
                          sin(uFloraTime * 2.4 + surgePhase * 1.9) * 0.35) * bend;
        transformed.z += (cos(uFloraTime * 1.02 + surgePhase * 1.2) * 1.2 +
                          cos(uFloraTime * 2.1 + surgePhase * 1.5) * 0.25) * bend;
      }
      `
    )
    injectSubsurfaceScattering(material, { color: 0x528f94, intensity: 0.35, power: 3.0 })
    injectWaterCaustics(material, { intensity: 0.8, scale: 0.014, receiveHeroShadows: true })

    const patches: { x: number; z: number }[] = []
    for (let p = 0; p < SEAGRASS_PATCHES; p++) {
      const angle = (p / SEAGRASS_PATCHES) * Math.PI * 2 + (rand() - 0.5) * 0.3
      const r = 28 + rand() * 185
      patches.push({ x: Math.cos(angle) * r, z: Math.sin(angle) * r })
    }

    const placements: FloraPlacement[] = []
    for (let i = 0; i < SEAGRASS_COUNT; i++) {
      const patch = patches[i % SEAGRASS_PATCHES]
      const angle = rand() * Math.PI * 2
      const spread = Math.sqrt(rand()) * 24.0
      let x = patch.x + Math.cos(angle) * spread
      let z = patch.z + Math.sin(angle) * spread
      const r = Math.hypot(x, z)
      if (r < 26) {
        const scaleR = 26 / Math.max(r, 0.001)
        x *= scaleR
        z *= scaleR
      }
      const s = 0.65 + rand() * 0.82
      placements.push({
        x,
        z,
        sinkY: 0.75,
        rx: (rand() - 0.5) * 0.14,
        ry: rand() * Math.PI * 2,
        rz: (rand() - 0.5) * 0.14,
        sx: s,
        sy: s * (0.82 + rand() * 0.52),
        sz: s,
      })
    }

    const palette = [
      new THREE.Color(0x385758),
      new THREE.Color(0x3f5e5a),
      new THREE.Color(0x344f54),
      new THREE.Color(0x46615a),
    ]

    return this.buildInstancedLayer(
      'seagrassMeadowLayer',
      geometry,
      material,
      placements,
      palette,
      rand,
      0.74,
      0.42
    )
  }

  /**
   * Samples world-transformed vertices from the loaded GLTF seabed into a 32×32 height grid,
   * smooths gaps with neighbor-average passes, and snaps all 10 flora layers onto the terrain.
   */
  public alignToTerrain(terrain: THREE.Object3D): void {
    terrain.updateMatrixWorld(true)

    const gridMax = new Float32Array(TERRAIN_GRID_SIZE * TERRAIN_GRID_SIZE)
    const gridCount = new Uint16Array(TERRAIN_GRID_SIZE * TERRAIN_GRID_SIZE)
    gridMax.fill(-1e9)

    const meshes: THREE.Mesh[] = []
    let totalVertices = 0
    terrain.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const pos = child.geometry.getAttribute('position')
        if (pos) {
          meshes.push(child)
          totalVertices += pos.count
        }
      }
    })

    if (meshes.length === 0 || totalVertices === 0) return

    const sampleStride = Math.max(1, Math.floor(totalVertices / 4500))
    const vWorld = new THREE.Vector3()
    const span = TERRAIN_EXTENT * 2

    for (const mesh of meshes) {
      const pos = mesh.geometry.getAttribute('position') as THREE.BufferAttribute
      const matWorld = mesh.matrixWorld
      for (let i = 0; i < pos.count; i += sampleStride) {
        vWorld.fromBufferAttribute(pos, i).applyMatrix4(matWorld)
        const gx = Math.floor(((vWorld.x + TERRAIN_EXTENT) / span) * TERRAIN_GRID_SIZE)
        const gz = Math.floor(((vWorld.z + TERRAIN_EXTENT) / span) * TERRAIN_GRID_SIZE)
        if (gx < 0 || gx >= TERRAIN_GRID_SIZE || gz < 0 || gz >= TERRAIN_GRID_SIZE) continue
        const idx = gz * TERRAIN_GRID_SIZE + gx
        if (vWorld.y > gridMax[idx]) gridMax[idx] = vWorld.y
        gridCount[idx]++
      }
    }

    const heights = new Float32Array(TERRAIN_GRID_SIZE * TERRAIN_GRID_SIZE)
    const filled = new Uint8Array(TERRAIN_GRID_SIZE * TERRAIN_GRID_SIZE)
    for (let i = 0; i < heights.length; i++) {
      if (gridCount[i] > 0) {
        heights[i] = gridMax[i]
        filled[i] = 1
      } else {
        heights[i] = DEFAULT_FLOOR_Y
      }
    }

    const nextHeights = new Float32Array(heights.length)
    const nextFilled = new Uint8Array(filled.length)
    for (let pass = 0; pass < 4; pass++) {
      nextHeights.set(heights)
      nextFilled.set(filled)
      for (let gz = 0; gz < TERRAIN_GRID_SIZE; gz++) {
        for (let gx = 0; gx < TERRAIN_GRID_SIZE; gx++) {
          const idx = gz * TERRAIN_GRID_SIZE + gx
          if (filled[idx]) continue
          let sum = 0
          let cnt = 0
          for (let oz = -1; oz <= 1; oz++) {
            const nz = gz + oz
            if (nz < 0 || nz >= TERRAIN_GRID_SIZE) continue
            for (let ox = -1; ox <= 1; ox++) {
              const nx = gx + ox
              if (nx < 0 || nx >= TERRAIN_GRID_SIZE) continue
              const nIdx = nz * TERRAIN_GRID_SIZE + nx
              if (filled[nIdx]) {
                sum += heights[nIdx]
                cnt++
              }
            }
          }
          if (cnt > 0) {
            nextHeights[idx] = sum / cnt
            nextFilled[idx] = 1
          }
        }
      }
      heights.set(nextHeights)
      filled.set(nextFilled)
    }

    const sampleHeight = (wx: number, wz: number): number => {
      const fx = ((wx + TERRAIN_EXTENT) / span) * (TERRAIN_GRID_SIZE - 1)
      const fz = ((wz + TERRAIN_EXTENT) / span) * (TERRAIN_GRID_SIZE - 1)
      if (fx < 0 || fx > TERRAIN_GRID_SIZE - 1 || fz < 0 || fz > TERRAIN_GRID_SIZE - 1) {
        return DEFAULT_FLOOR_Y
      }
      const x0 = Math.floor(fx)
      const z0 = Math.floor(fz)
      const x1 = Math.min(x0 + 1, TERRAIN_GRID_SIZE - 1)
      const z1 = Math.min(z0 + 1, TERRAIN_GRID_SIZE - 1)
      const tx = fx - x0
      const tz = fz - z0

      const h00 = heights[z0 * TERRAIN_GRID_SIZE + x0]
      const h10 = heights[z0 * TERRAIN_GRID_SIZE + x1]
      const h01 = heights[z1 * TERRAIN_GRID_SIZE + x0]
      const h11 = heights[z1 * TERRAIN_GRID_SIZE + x1]

      const hx0 = h00 + (h10 - h00) * tx
      const hx1 = h01 + (h11 - h01) * tx
      return hx0 + (hx1 - hx0) * tz
    }

    const dummy = new THREE.Object3D()
    for (const layer of this.layers) {
      const { mesh, placements } = layer
      for (let i = 0; i < placements.length; i++) {
        const p = placements[i]
        const groundY = sampleHeight(p.x, p.z)
        dummy.position.set(p.x, groundY - p.sinkY, p.z)
        dummy.rotation.set(p.rx, p.ry, p.rz)
        dummy.scale.set(p.sx, p.sy, p.sz)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
      }
      mesh.instanceMatrix.needsUpdate = true
    }

    if (this.contactAoMesh) {
      for (let i = 0; i < this.contactAoPlacements.length; i++) {
        const p = this.contactAoPlacements[i]
        const groundY = sampleHeight(p.x, p.z)
        dummy.position.set(p.x, groundY + 0.16, p.z)
        dummy.rotation.set(0, 0, 0)
        dummy.scale.set(p.radius, 1, p.radius)
        dummy.updateMatrix()
        this.contactAoMesh.setMatrixAt(i, dummy.matrix)
      }
      this.contactAoMesh.instanceMatrix.needsUpdate = true
    }
  }

  public setContactAoVisible(visible: boolean): void {
    if (this.contactAoMesh) {
      this.contactAoMesh.visible = visible
    }
  }

  public setBioluminescence(enabled: boolean): void {
    this.uBiolumAmount.value = enabled ? 1.0 : 0.0
  }

  public update(deltaTime: number): void {
    this.uFloraTime.value += deltaTime
  }

  public setVisible(visible: boolean): void {
    this.group.visible = visible
  }

  public dispose(): void {
    this.scene.remove(this.group)
    for (const layer of this.layers) {
      layer.geometry.dispose()
      layer.material.dispose()
    }
    this.layers = []
    if (this.contactAoMesh) {
      this.contactAoMesh.geometry.dispose()
      if (this.contactAoMesh.material instanceof THREE.Material) {
        this.contactAoMesh.material.dispose()
      }
      this.contactAoMesh = null
    }
    if (this.contactAoTexture) {
      this.contactAoTexture.dispose()
      this.contactAoTexture = null
    }
    disposeReefTextures()
  }
}
