import * as THREE from 'three'
import { useSimulationStore } from '../stores/simulationStore'
import { getOrCreateFlowMap, sharedFlowUniforms } from './shaders/flowMap.js'

export interface UnderwaterConfig {
  rayCount?: number
  rayRadius?: number
  rayHeight?: number
  rayColor?: number
  rayOpacity?: number
}

export interface VortexEmitterStatus {
  active: boolean
  factor: number
  center?: THREE.Vector3
}

const BUBBLE_POOL_SIZE = 450
const SEABED_VENTS = [
  new THREE.Vector3(-55, -38, 40),
  new THREE.Vector3(65, -38, -35),
  new THREE.Vector3(-20, -38, -75),
]

export class UnderwaterEnvironment {
  private raysGroup: THREE.Group
  private rayMaterial: THREE.ShaderMaterial
  private particleGroup: THREE.Points | null = null
  private particleMaterial: THREE.ShaderMaterial | null = null
  private surfaceMesh: THREE.Mesh | null = null
  private surfaceMaterial: THREE.ShaderMaterial | null = null
  private mistGroup: THREE.Group = new THREE.Group()
  private mistMaterial: THREE.ShaderMaterial | null = null
  private bubblePoints: THREE.Points | null = null
  private bubbleMaterial: THREE.ShaderMaterial | null = null
  private bubblePositions!: Float32Array
  private bubbleSizes!: Float32Array
  private bubbleAlphas!: Float32Array
  private bubbleVelocities!: Float32Array
  private bubbleAges!: Float32Array
  private bubbleLifetimes!: Float32Array
  private bubbleWriteCursor: number = 0
  private bubbleEmitAccumShark: number = 0
  private bubbleEmitAccumVortex: number = 0
  private bubbleEmitAccumVent: number = 0
  private bubbleTime: number = 0
  private bubblesEnabled: boolean = true
  private config: Required<UnderwaterConfig>

  constructor(private scene: THREE.Scene, config: UnderwaterConfig = {}) {
    this.config = {
      rayCount: config.rayCount ?? 15,
      rayRadius: config.rayRadius ?? 15,
      rayHeight: config.rayHeight ?? 250,
      rayColor: config.rayColor ?? 0x87CEEB,
      rayOpacity: config.rayOpacity ?? 0.15
    }

    this.raysGroup = new THREE.Group()
    this.rayMaterial = this.createRayMaterial()
    this.createRays()
    this.scene.add(this.raysGroup)

    this.createOceanSurface()
    this.createSeabedMist()
    this.createBubbleSystem()

    const rendering = useSimulationStore.getState().parameters.rendering
    this.createMarineSnow(rendering.particleCount, rendering.particleOpacity)
  }

  private createRayMaterial(): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(this.config.rayColor) },
        uOpacity: { value: this.config.rayOpacity }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        uniform float uTime;

        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          
          // Add some sway to the rays
          vec3 pos = position;
          float sway = sin(uTime * 0.4 + position.x * 0.05) * 4.0;
          pos.x += sway;
          pos.z += sin(uTime * 0.25 + position.y * 0.05) * 3.0;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uTime;

        // Simple Hash Noise
        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        // Value Noise
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i + vec2(0.0,0.0)), hash(i + vec2(1.0,0.0)), u.x),
                     mix(hash(i + vec2(0.0,1.0)), hash(i + vec2(1.0,1.0)), u.x), u.y);
        }

        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDir = normalize(vViewPosition);

          // View-dependent edge fading (silhouette fade)
          // 1.0 when looking directly at the surface, 0.0 at the edges
          float viewDot = abs(dot(normal, viewDir));
          float edgeFade = pow(viewDot, 4.0); // Higher power means softer, more blurred edges
          
          // Smoother vertical fade (fade out at the very top and bottom)
          float vFade = smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.8, vUv.y);
          
          // Lower frequency noise for smoother, less sharp wisps
          float n1 = noise(vec2(vUv.x * 6.0 + uTime * 0.15, vUv.y * 1.5 - uTime * 0.08));
          float n2 = noise(vec2(vUv.x * 4.0 - uTime * 0.1, vUv.y * 2.5 + uTime * 0.04));
          float wisps = mix(n1, n2, 0.5);
          
          // Softer highlights and more blurred "smoke"
          // We apply edgeFade heavily to highlights to ensure they don't break the silhouette
          float highlights = pow(wisps, 3.0) * 1.5;
          float smoke = wisps * 0.5 + 0.5;
          
          // Smoother pulsing effect
          float flicker = 0.92 + 0.08 * sin(uTime * 1.2 + vUv.x * 12.0);
          
          // Combine factors for a blurred, volumetric look dependent on view angle
          float alpha = edgeFade * vFade * smoke * flicker + (highlights * edgeFade * vFade * 0.3);
          
          // Boost opacity slightly since edgeFade reduces overall brightness
          gl_FragColor = vec4(uColor, alpha * uOpacity * 1.5);
        }
      `
    })
  }

  private createRays(): void {
    const geometry = new THREE.CylinderGeometry(
      this.config.rayRadius * 0.5,
      this.config.rayRadius,
      this.config.rayHeight,
      16, 1, true
    )

    for (let i = 0; i < this.config.rayCount; i++) {
      // Clone material to allow for per-ray random offsets
      const individualMaterial = this.rayMaterial.clone()
      const randomOffset = Math.random() * 10.0
      individualMaterial.uniforms.uTime = { value: randomOffset }

      const mesh = new THREE.Mesh(geometry, individualMaterial)

      mesh.position.set(
        (Math.random() - 0.5) * 500, // Wider spread
        this.config.rayHeight / 2 - 50,
        (Math.random() - 0.5) * 500
      )

      mesh.rotation.x = (Math.random() - 0.5) * 0.4 // More varied tilt
      mesh.rotation.z = (Math.random() - 0.5) * 0.4

      const scaleX = 0.4 + Math.random() * 1.2
      const scaleY = 0.8 + Math.random() * 0.4 // Vary height slightly
      const scaleZ = scaleX // Keep it circular
      mesh.scale.set(scaleX, scaleY, scaleZ)

      this.raysGroup.add(mesh)
    }
  }

  private createMarineSnow(count: number, opacity: number): void {
    const particleCount = count
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const phases = new Float32Array(particleCount)
    const sizes = new Float32Array(particleCount)

    for (let i = 0; i < particleCount; i++) {
      // Spread particles throughout the swimmable volume
      positions[i * 3] = (Math.random() - 0.5) * 600
      positions[i * 3 + 1] = Math.random() * 250 - 50
      positions[i * 3 + 2] = (Math.random() - 0.5) * 600

      phases[i] = Math.random() * Math.PI * 2.0
      sizes[i] = 0.5 + Math.random() * 2.0
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('phase', new THREE.BufferAttribute(phases, 1))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    this.particleMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: THREE.UniformsUtils.merge([
        THREE.UniformsLib.fog,
        {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color(0x87CEEB) },
          uOpacity: { value: opacity },
          uBiolumAmount: { value: 0.0 }
        }
      ]),
      fog: true,
      vertexShader: `
        #include <common>
        #include <fog_pars_vertex>
        attribute float phase;
        attribute float size;
        varying float vOpacity;
        varying float vPhase;
        uniform float uTime;

        void main() {
          vec3 pos = position;
          vPhase = phase;
          
          // Subtle drifting motion
          pos.x += sin(uTime * 0.2 + phase) * 2.0;
          pos.y += cos(uTime * 0.15 + phase) * 3.0;
          pos.z += sin(uTime * 0.25 + phase) * 2.0;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          
          // Fade based on depth
          vOpacity = smoothstep(500.0, 100.0, -mvPosition.z);
          
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,
      fragmentShader: `
        #include <fog_pars_fragment>
        varying float vOpacity;
        varying float vPhase;
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uTime;
        uniform float uBiolumAmount;

        void main() {
          // Soft circular particle with smooth alpha falloff (no discard to preserve GPU Early-Z)
          float d = distance(gl_PointCoord, vec2(0.5));
          float strength = clamp(1.0 - d * 2.0, 0.0, 1.0);
          strength = strength * strength;
          
          vec3 finalCol = uColor;
          float finalOpacity = uOpacity;
          if (uBiolumAmount > 0.01) {
            float pulse = 0.45 + 0.55 * sin(uTime * 1.9 + vPhase * 3.0);
            vec3 bioCol = mix(vec3(0.15, 0.95, 1.0), vec3(0.35, 0.58, 1.0), fract(vPhase)) * (1.25 + 0.55 * pulse);
            finalCol = mix(uColor, bioCol, uBiolumAmount);
            finalOpacity = mix(uOpacity, min(1.0, uOpacity * 1.25) * (0.55 + 0.65 * pulse), uBiolumAmount);
          }

          gl_FragColor = vec4(finalCol, strength * finalOpacity * vOpacity);
          #include <fog_fragment>
        }
      `
    })

    this.particleGroup = new THREE.Points(geometry, this.particleMaterial)
    this.scene.add(this.particleGroup)
  }

  public updateParticleOpacity(opacity: number): void {
    if (this.particleMaterial) {
      this.particleMaterial.uniforms.uOpacity.value = opacity
    }
  }

  public updateParticleCount(count: number, opacity: number): void {
    // Recreate particle system if count changed
    if (this.particleGroup) {
      if (this.particleGroup.geometry) this.particleGroup.geometry.dispose()
      if (this.particleMaterial) this.particleMaterial.dispose()
      this.scene.remove(this.particleGroup)
    }
    this.createMarineSnow(count, opacity)
  }

  private createOceanSurface(): void {
    getOrCreateFlowMap()
    const geometry = new THREE.PlaneGeometry(1800, 1800, 1, 1)
    geometry.rotateX(Math.PI / 2)

    this.surfaceMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: true,
      uniforms: THREE.UniformsUtils.merge([
        THREE.UniformsLib.fog,
        {
          uTime: { value: 0 },
          uSunDir: { value: new THREE.Vector3(50, 200, 50).normalize() },
          uOpacity: { value: 0.92 },
          uNightAmount: { value: 0.0 },
          uFlowMap: sharedFlowUniforms.uFlowMap,
          uFlowTime: sharedFlowUniforms.uFlowTime,
          uVortexCenter: sharedFlowUniforms.uVortexCenter,
          uVortexFactor: sharedFlowUniforms.uVortexFactor,
        },
      ]),
      vertexShader: `
        #include <common>
        #include <fog_pars_vertex>
        varying vec3 vWorldPos;

        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPos = worldPosition.xyz;
          vec4 mvPosition = viewMatrix * worldPosition;
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,
      fragmentShader: `
        #include <common>
        #include <fog_pars_fragment>
        varying vec3 vWorldPos;
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform float uOpacity;
        uniform float uNightAmount;
        uniform sampler2D uFlowMap;
        uniform float uFlowTime;
        uniform vec3 uVortexCenter;
        uniform float uVortexFactor;

        float sHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float sNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(sHash(i + vec2(0.0, 0.0)), sHash(i + vec2(1.0, 0.0)), u.x),
            mix(sHash(i + vec2(0.0, 1.0)), sHash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        // Flow-advected dual-phase wave gradient so ripples swirl with eddies & whirlpool
        vec2 waveGradient(vec2 p, float t) {
          vec2 flowSample = texture2D(uFlowMap, p * 0.0022 + vec2(uFlowTime * 0.003, 0.0)).rg;
          vec2 flowDir = (flowSample * 2.0 - 1.0) * 14.0;

          if (uVortexFactor > 0.01) {
            vec2 toV = p - uVortexCenter.xz;
            float vDist = length(toV);
            if (vDist > 1.0 && vDist < 220.0) {
              float vMask = (1.0 - smoothstep(0.0, 220.0, vDist)) * uVortexFactor;
              vec2 tang = vec2(-toV.y, toV.x) / vDist;
              flowDir += tang * (vMask * 48.0);
            }
          }

          float rate = uFlowTime * 0.12;
          float p0 = fract(rate);
          float p1 = fract(rate + 0.5);
          float w = abs(2.0 * p0 - 1.0);

          vec2 q0 = p - flowDir * p0;
          vec2 q1 = p - flowDir * p1;

          vec2 g0 = vec2(cos(q0.x * 0.045 + t * 0.55), sin(q0.y * 0.038 - t * 0.48)) * 0.16;
          g0 += vec2(sin(q0.x * 0.095 - q0.y * 0.06 + t * 0.85), cos(q0.x * 0.06 + q0.y * 0.088 - t * 0.72)) * 0.12;
          float n0a = sNoise(q0 * 0.032 + vec2(t * 0.14, -t * 0.1));
          float n0x = sNoise(q0 * 0.032 + vec2(0.18 + t * 0.14, -t * 0.1));
          float n0z = sNoise(q0 * 0.032 + vec2(t * 0.14, 0.18 - t * 0.1));
          g0 += vec2(n0x - n0a, n0z - n0a) * 1.15;

          vec2 g1 = vec2(cos(q1.x * 0.045 + t * 0.55), sin(q1.y * 0.038 - t * 0.48)) * 0.16;
          g1 += vec2(sin(q1.x * 0.095 - q1.y * 0.06 + t * 0.85), cos(q1.x * 0.06 + q1.y * 0.088 - t * 0.72)) * 0.12;
          float n1a = sNoise(q1 * 0.032 + vec2(t * 0.14, -t * 0.1));
          float n1x = sNoise(q1 * 0.032 + vec2(0.18 + t * 0.14, -t * 0.1));
          float n1z = sNoise(q1 * 0.032 + vec2(t * 0.14, 0.18 - t * 0.1));
          g1 += vec2(n1x - n1a, n1z - n1a) * 1.15;

          return mix(g0, g1, w);
        }

        void main() {
          vec2 relXZ = vWorldPos.xz - cameraPosition.xz;
          float horizDist = length(relXZ);
          float detailAtten = 1.0 - smoothstep(180.0, 620.0, horizDist);

          vec2 grad = waveGradient(vWorldPos.xz, uTime) * mix(0.25, 1.0, detailAtten);
          vec3 surfN = normalize(vec3(grad.x, -1.0, grad.y));
          vec3 viewDir = normalize(cameraPosition - vWorldPos);

          // Snell's Window around critical angle (~48.6° for water->air)
          float cosTheta = clamp(dot(surfN, viewDir), 0.0, 1.0);
          float snell = smoothstep(0.54, 0.78, cosTheta);

          // Day sunlit sky vs Night-dive moonlit sky inside Snell's window
          vec3 refractedDir = normalize(-viewDir + vec3(grad.x * 0.65, 0.0, grad.y * 0.65));
          float sunAlign = max(dot(refractedDir, uSunDir), 0.0);
          vec3 daySky = mix(vec3(0.42, 0.86, 1.0), vec3(0.95, 0.99, 1.0), pow(sunAlign, 3.0));
          vec3 nightSky = mix(vec3(0.03, 0.09, 0.22), vec3(0.32, 0.56, 0.88), pow(sunAlign, 5.0));
          vec3 skyColor = mix(daySky, nightSky, uNightAmount);

          float glitterPow = pow(max(dot(reflect(-viewDir, surfN), -uSunDir), 0.0), 28.0);
          vec3 dayGlitter = vec3(1.0, 0.98, 0.94) * glitterPow * 1.35;
          vec3 nightGlitter = vec3(0.55, 0.82, 1.0) * glitterPow * 0.85;
          vec3 sunGlitter = mix(dayGlitter, nightGlitter, uNightAmount);

          float waveCrest = smoothstep(-0.15, 0.25, grad.x + grad.y);
          vec3 dayTir = mix(vec3(0.03, 0.14, 0.23), vec3(0.09, 0.30, 0.44), waveCrest);
          vec3 nightTir = mix(vec3(0.008, 0.025, 0.055), vec3(0.02, 0.065, 0.12), waveCrest);
          vec3 tirColor = mix(dayTir, nightTir, uNightAmount);

          vec3 surfaceCol = mix(tirColor, skyColor, snell) + sunGlitter * (0.35 + 0.65 * snell);

          float edgeFade = 1.0 - smoothstep(520.0, 880.0, horizDist);
          float alpha = uOpacity * edgeFade * mix(0.65, 0.98, snell);

          gl_FragColor = vec4(surfaceCol, alpha);
          #include <fog_fragment>
        }
      `,
    })

    this.surfaceMesh = new THREE.Mesh(geometry, this.surfaceMaterial)
    this.surfaceMesh.name = 'oceanSurfaceSnellsWindow'
    this.surfaceMesh.position.set(0, 185, 0)
    this.surfaceMesh.frustumCulled = false
    this.scene.add(this.surfaceMesh)
  }

  private createSeabedMist(): void {
    this.mistGroup = new THREE.Group()
    this.mistGroup.name = 'localizedSeabedMist'

    this.mistMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
      fog: true,
      uniforms: THREE.UniformsUtils.merge([
        THREE.UniformsLib.fog,
        {
          uTime: { value: 0 },
          uNightAmount: { value: 0.0 },
        },
      ]),
      vertexShader: `
        #include <common>
        #include <fog_pars_vertex>
        varying vec2 vUv;
        varying vec3 vWorldPos;

        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vec4 mvPosition = viewMatrix * wp;
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,
      fragmentShader: `
        #include <common>
        #include <fog_pars_fragment>
        varying vec2 vUv;
        varying vec3 vWorldPos;
        uniform float uTime;
        uniform float uNightAmount;

        float mHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float mNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mHash(i + vec2(0.0, 0.0)), mHash(i + vec2(1.0, 0.0)), u.x),
            mix(mHash(i + vec2(0.0, 1.0)), mHash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        void main() {
          float radial = smoothstep(0.5, 0.14, length(vUv - vec2(0.5)));
          vec2 wp = vWorldPos.xz * 0.018;
          float n1 = mNoise(wp + vec2(uTime * 0.045, uTime * 0.025));
          float n2 = mNoise(wp * 2.1 - vec2(uTime * 0.03, -uTime * 0.04));
          float wisps = smoothstep(0.28, 0.85, n1 * 0.6 + n2 * 0.4);

          // Fade smoothly when camera approaches to prevent flat sheet clipping
          float camFade = smoothstep(18.0, 58.0, length(cameraPosition - vWorldPos));

          vec3 dayMist = vec3(0.11, 0.27, 0.36);
          vec3 nightMist = vec3(0.02, 0.07, 0.14);
          vec3 mistColor = mix(dayMist, nightMist, uNightAmount);

          float alpha = radial * wisps * camFade * 0.13;
          gl_FragColor = vec4(mistColor, alpha);
          #include <fog_fragment>
        }
      `,
    })

    const sharedPlane = new THREE.PlaneGeometry(220, 220, 1, 1)
    sharedPlane.rotateX(-Math.PI / 2)

    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + (Math.random() - 0.5) * 0.35
      const r = i < 2 ? Math.random() * 45 : 60 + Math.random() * 145
      const mesh = new THREE.Mesh(sharedPlane, this.mistMaterial)
      mesh.position.set(
        Math.cos(angle) * r,
        -36 + Math.random() * 17,
        Math.sin(angle) * r
      )
      const s = 0.85 + Math.random() * 0.6
      mesh.scale.set(s, 1, s)
      mesh.rotation.y = Math.random() * Math.PI * 2
      this.mistGroup.add(mesh)
    }

    this.scene.add(this.mistGroup)
  }

  private createBubbleSystem(): void {
    this.bubblePositions = new Float32Array(BUBBLE_POOL_SIZE * 3)
    this.bubbleSizes = new Float32Array(BUBBLE_POOL_SIZE)
    this.bubbleAlphas = new Float32Array(BUBBLE_POOL_SIZE)
    this.bubbleVelocities = new Float32Array(BUBBLE_POOL_SIZE * 3)
    this.bubbleAges = new Float32Array(BUBBLE_POOL_SIZE)
    this.bubbleLifetimes = new Float32Array(BUBBLE_POOL_SIZE)

    for (let i = 0; i < BUBBLE_POOL_SIZE; i++) {
      this.bubbleAges[i] = 999
      this.bubbleLifetimes[i] = 1
      this.bubbleAlphas[i] = 0
      this.bubblePositions[i * 3 + 1] = -9999
    }

    const geometry = new THREE.BufferGeometry()
    const posAttr = new THREE.BufferAttribute(this.bubblePositions, 3)
    posAttr.setUsage(THREE.DynamicDrawUsage)
    const sizeAttr = new THREE.BufferAttribute(this.bubbleSizes, 1)
    sizeAttr.setUsage(THREE.DynamicDrawUsage)
    const alphaAttr = new THREE.BufferAttribute(this.bubbleAlphas, 1)
    alphaAttr.setUsage(THREE.DynamicDrawUsage)

    geometry.setAttribute('position', posAttr)
    geometry.setAttribute('aSize', sizeAttr)
    geometry.setAttribute('aAlpha', alphaAttr)

    this.bubbleMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      fog: true,
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {}]),
      vertexShader: `
        #include <common>
        #include <fog_pars_vertex>
        attribute float aSize;
        attribute float aAlpha;
        varying float vAlpha;

        void main() {
          vAlpha = aAlpha;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(aSize * (280.0 / max(-mvPosition.z, 1.0)), 1.0, 28.0);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,
      fragmentShader: `
        #include <common>
        #include <fog_pars_fragment>
        varying float vAlpha;

        void main() {
          vec2 p = gl_PointCoord - vec2(0.5);
          float d = length(p) * 2.0;
          float outerMask = 1.0 - smoothstep(0.82, 1.0, d);
          float rim = smoothstep(0.52, 0.88, d) * outerMask;
          float body = (1.0 - smoothstep(0.0, 0.88, d)) * 0.16;

          float specDist = length(p - vec2(0.16, 0.18));
          float spec = (1.0 - smoothstep(0.0, 0.18, specDist)) * outerMask;

          vec3 col = mix(vec3(0.55, 0.88, 1.0), vec3(1.0, 1.0, 1.0), clamp(spec + rim * 0.45, 0.0, 1.0));
          float alpha = (rim * 0.72 + body + spec * 0.9) * vAlpha;

          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
          #include <fog_fragment>
        }
      `,
    })

    this.bubblePoints = new THREE.Points(geometry, this.bubbleMaterial)
    this.bubblePoints.name = 'eventBubbleStreams'
    this.bubblePoints.frustumCulled = false
    this.scene.add(this.bubblePoints)
  }

  private spawnBubble(
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    size: number,
    lifetime: number
  ): void {
    const i = this.bubbleWriteCursor
    this.bubbleWriteCursor = (this.bubbleWriteCursor + 1) % BUBBLE_POOL_SIZE

    this.bubblePositions[i * 3] = x
    this.bubblePositions[i * 3 + 1] = y
    this.bubblePositions[i * 3 + 2] = z

    this.bubbleVelocities[i * 3] = vx
    this.bubbleVelocities[i * 3 + 1] = vy
    this.bubbleVelocities[i * 3 + 2] = vz

    this.bubbleSizes[i] = size
    this.bubbleAges[i] = 0
    this.bubbleLifetimes[i] = lifetime
    this.bubbleAlphas[i] = 0.01
  }

  public setSurfaceVisible(visible: boolean): void {
    if (this.surfaceMesh) {
      this.surfaceMesh.visible = visible
    }
  }

  public setMistVisible(visible: boolean): void {
    this.mistGroup.visible = visible
  }

  public setRaysOpacityScale(scale: number): void {
    const visible = scale > 0.001
    this.raysGroup.visible = visible
    if (!visible) return
    const targetOpacity = this.config.rayOpacity * scale
    this.raysGroup.children.forEach((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.ShaderMaterial) {
        child.material.uniforms.uOpacity.value = targetOpacity
      }
    })
  }

  public setBioluminescence(enabled: boolean): void {
    const val = enabled ? 1.0 : 0.0
    if (this.surfaceMaterial) {
      this.surfaceMaterial.uniforms.uNightAmount.value = val
    }
    if (this.mistMaterial) {
      this.mistMaterial.uniforms.uNightAmount.value = val
    }
    if (this.particleMaterial && this.particleMaterial.uniforms.uBiolumAmount) {
      this.particleMaterial.uniforms.uBiolumAmount.value = val
    }
  }

  public setBubblesVisible(visible: boolean): void {
    this.bubblesEnabled = visible
    if (this.mistGroup) {
      const firstChild = this.mistGroup.children[0]
      if (firstChild instanceof THREE.Mesh && firstChild.geometry) {
        firstChild.geometry.dispose()
      }
      if (this.mistMaterial) this.mistMaterial.dispose()
      this.scene.remove(this.mistGroup)
      this.mistMaterial = null
    }

    if (this.bubblePoints) {
      this.bubblePoints.visible = visible
    }
  }

  public updateBubbles(
    deltaTime: number,
    sharkPositions: THREE.Vector3[],
    vortexStatus: VortexEmitterStatus
  ): void {
    if (!this.bubblePoints || !this.bubblesEnabled) return

    this.bubbleTime += deltaTime

    // 1. Trailing micro-bubbles behind active sharks (~2.5/s per shark)
    if (sharkPositions.length > 0) {
      this.bubbleEmitAccumShark += deltaTime * 2.5 * sharkPositions.length
      while (this.bubbleEmitAccumShark >= 1.0) {
        this.bubbleEmitAccumShark -= 1.0
        const shark = sharkPositions[Math.floor(Math.random() * sharkPositions.length)]
        this.spawnBubble(
          shark.x + (Math.random() - 0.5) * 4.5,
          shark.y + (Math.random() - 0.5) * 2.5,
          shark.z + (Math.random() - 0.5) * 4.5,
          (Math.random() - 0.5) * 1.2,
          2.6 + Math.random() * 2.2,
          (Math.random() - 0.5) * 1.2,
          0.45 + Math.random() * 0.65,
          3.2 + Math.random() * 2.4
        )
      }
    }

    // 2. Spiraling bubble bursts around active whirlpool cyclone
    if (vortexStatus.active && vortexStatus.center) {
      this.bubbleEmitAccumVortex += deltaTime * 34.0 * Math.max(0.25, vortexStatus.factor)
      while (this.bubbleEmitAccumVortex >= 1.0) {
        this.bubbleEmitAccumVortex -= 1.0
        const angle = Math.random() * Math.PI * 2
        const r = 6.0 + Math.random() * 34.0
        const c = vortexStatus.center
        this.spawnBubble(
          c.x + Math.cos(angle) * r,
          c.y + (Math.random() - 0.5) * 28.0,
          c.z + Math.sin(angle) * r,
          -Math.sin(angle) * 4.5,
          4.2 + Math.random() * 3.8,
          Math.cos(angle) * 4.5,
          0.55 + Math.random() * 1.15,
          4.0 + Math.random() * 3.0
        )
      }
    }

    // 3. Sparse ambient rising bubbles from 3 seabed vents
    this.bubbleEmitAccumVent += deltaTime * 4.5
    while (this.bubbleEmitAccumVent >= 1.0) {
      this.bubbleEmitAccumVent -= 1.0
      const vent = SEABED_VENTS[Math.floor(Math.random() * SEABED_VENTS.length)]
      this.spawnBubble(
        vent.x + (Math.random() - 0.5) * 5.0,
        vent.y,
        vent.z + (Math.random() - 0.5) * 5.0,
        (Math.random() - 0.5) * 0.6,
        3.2 + Math.random() * 2.5,
        (Math.random() - 0.5) * 0.6,
        0.5 + Math.random() * 0.9,
        9.0 + Math.random() * 5.0
      )
    }

    // Advance active bubbles upward with gentle sinusoidal wobble
    for (let i = 0; i < BUBBLE_POOL_SIZE; i++) {
      if (this.bubbleAges[i] >= this.bubbleLifetimes[i]) continue

      this.bubbleAges[i] += deltaTime
      const lifeRatio = this.bubbleAges[i] / this.bubbleLifetimes[i]
      if (lifeRatio >= 1.0 || this.bubblePositions[i * 3 + 1] > 184.0) {
        this.bubbleAlphas[i] = 0
        this.bubblePositions[i * 3 + 1] = -9999
        this.bubbleAges[i] = this.bubbleLifetimes[i]
        continue
      }

      const wobbleX = Math.sin(this.bubbleTime * 2.4 + i * 0.73) * 0.85
      const wobbleZ = Math.cos(this.bubbleTime * 2.0 + i * 1.19) * 0.85

      this.bubblePositions[i * 3] += (this.bubbleVelocities[i * 3] + wobbleX) * deltaTime
      this.bubblePositions[i * 3 + 1] += this.bubbleVelocities[i * 3 + 1] * deltaTime
      this.bubblePositions[i * 3 + 2] += (this.bubbleVelocities[i * 3 + 2] + wobbleZ) * deltaTime

      const fadeIn = Math.min(1.0, lifeRatio * 8.0)
      const fadeOut = 1.0 - Math.max(0.0, (lifeRatio - 0.72) / 0.28)
      this.bubbleAlphas[i] = fadeIn * fadeOut * 0.82
    }

    const posAttr = this.bubblePoints.geometry.getAttribute('position') as THREE.BufferAttribute
    const sizeAttr = this.bubblePoints.geometry.getAttribute('aSize') as THREE.BufferAttribute
    const alphaAttr = this.bubblePoints.geometry.getAttribute('aAlpha') as THREE.BufferAttribute
    posAttr.needsUpdate = true
    sizeAttr.needsUpdate = true
    alphaAttr.needsUpdate = true
  }

  public update(deltaTime: number): void {
    const timeStep = deltaTime

    // Update each ray's individual material
    this.raysGroup.children.forEach((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.ShaderMaterial) {
        child.material.uniforms.uTime.value += timeStep
      }
    })

    if (this.particleMaterial) {
      this.particleMaterial.uniforms.uTime.value += timeStep
    }

    if (this.surfaceMaterial) {
      this.surfaceMaterial.uniforms.uTime.value += timeStep
    }

    if (this.mistMaterial) {
      this.mistMaterial.uniforms.uTime.value += timeStep
    }
  }

  public dispose(): void {
    this.raysGroup.children.forEach((child: THREE.Object3D) => {
      if (child instanceof THREE.Mesh) {
        if (child.geometry) child.geometry.dispose()
      }
    })
    this.rayMaterial.dispose()
    this.scene.remove(this.raysGroup)

    if (this.particleGroup) {
      if (this.particleGroup.geometry) this.particleGroup.geometry.dispose()
      if (this.particleMaterial) this.particleMaterial.dispose()
      this.scene.remove(this.particleGroup)
    }

    if (this.surfaceMesh) {
      if (this.surfaceMesh.geometry) this.surfaceMesh.geometry.dispose()
      if (this.surfaceMaterial) this.surfaceMaterial.dispose()
      this.scene.remove(this.surfaceMesh)
      this.surfaceMesh = null
      this.surfaceMaterial = null
    }

    if (this.mistGroup) {
      const firstChild = this.mistGroup.children[0]
      if (firstChild instanceof THREE.Mesh && firstChild.geometry) {
        firstChild.geometry.dispose()
      }
      if (this.mistMaterial) this.mistMaterial.dispose()
      this.scene.remove(this.mistGroup)
      this.mistMaterial = null
    }

    if (this.bubblePoints) {
      if (this.bubblePoints.geometry) this.bubblePoints.geometry.dispose()
      if (this.bubbleMaterial) this.bubbleMaterial.dispose()
      this.scene.remove(this.bubblePoints)
      this.bubblePoints = null
      this.bubbleMaterial = null
    }
  }
}
