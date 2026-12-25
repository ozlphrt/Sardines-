import * as THREE from 'three'

interface JellyfishInstance {
  root: THREE.Group
  bellPivot: THREE.Group
  bellMat: THREE.ShaderMaterial
  pulseUniform: { value: number }
  biolumUniform: { value: number }
  tentacleMat: THREE.ShaderMaterial
  orbitRadius: number
  orbitAngle: number
  orbitSpeed: number
  baseY: number
  bobAmp: number
  pulsePhase: number
  pulseRate: number
  baseScale: number
}

/**
 * Ghostly, peristaltic-pulsing translucent Moon Jellyfish (*Aurelia*) bloom.
 * Uses biological water-close refraction (IOR 1.345), grazing-angle milky Fresnel,
 * procedural 16 radial gastrovascular canals, 4 embedded horseshoe gonads,
 * lacy ruffled oral veils, and 24 hair-thin curling marginal tentacles.
 */
export class JellyfishBloom {
  private group: THREE.Group
  private jellyfish: JellyfishInstance[] = []
  private bellGeometry: THREE.BufferGeometry
  private tentaclesGeometry: THREE.BufferGeometry
  private elapsedTime: number = 0

  constructor(private scene: THREE.Scene) {
    this.group = new THREE.Group()
    this.group.name = 'jellyfishBloomGroup'

    this.bellGeometry = this.createUmbrellaBellGeometry()
    this.tentaclesGeometry = this.createGossamerTentaclesGeometry()

    this.spawnBloom()
    this.scene.add(this.group)
  }

  /**
   * Smooth organic umbrella bell (36×20) with a subtle inward-curved velarium lip.
   */
  private createUmbrellaBellGeometry(): THREE.BufferGeometry {
    const radialSegs = 36
    const heightSegs = 20
    const positions: number[] = []
    const uvs: number[] = []
    const indices: number[] = []

    for (let iy = 0; iy <= heightSegs; iy++) {
      const v = iy / heightSegs // 0 = apex, 1 = curved velarium margin
      // Smooth flattened dome curving softly inward along lower margin
      const phi = v * Math.PI * 0.62
      const domeR = Math.sin(phi) * 2.85
      const lipTuck = Math.pow(Math.max(0, v - 0.72) / 0.28, 2.0) * 0.34
      const r = Math.max(0.0, domeR - lipTuck)
      const y = Math.cos(phi) * 2.05 + 0.45

      for (let ix = 0; ix <= radialSegs; ix++) {
        const u = ix / radialSegs
        const theta = u * Math.PI * 2
        const subtleLobe = Math.sin(theta * 8.0) * 0.045 * Math.pow(v, 3.0)
        positions.push(
          Math.cos(theta) * (r + subtleLobe),
          y - subtleLobe * 0.5,
          Math.sin(theta) * (r + subtleLobe)
        )
        uvs.push(u, v)
      }
    }

    const stride = radialSegs + 1
    for (let iy = 0; iy < heightSegs; iy++) {
      for (let ix = 0; ix < radialSegs; ix++) {
        const a = iy * stride + ix
        indices.push(a, a + stride, a + 1)
        indices.push(a + 1, a + stride, a + stride + 1)
      }
    }

    const geom = new THREE.BufferGeometry()
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
    geom.setIndex(indices)
    geom.computeVertexNormals()
    return geom
  }

  private createBellMaterial(
    pulseUniform: { value: number },
    biolumUniform: { value: number },
    gonadDay: THREE.Color,
    gonadNight: THREE.Color
  ): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: true,
      uniforms: THREE.UniformsUtils.merge([
        THREE.UniformsLib.fog,
        {
          uPulsePhase: pulseUniform,
          uBiolumAmount: biolumUniform,
          uGonadDay: { value: gonadDay.clone() },
          uGonadNight: { value: gonadNight.clone() },
          uSunDir: { value: new THREE.Vector3(50, 200, 50).normalize() },
        },
      ]),
      vertexShader: `
        #include <common>
        #include <fog_pars_vertex>
        uniform float uPulsePhase;
        varying vec2 vBellUv;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;

        void main() {
          vBellUv = uv;
          vec3 pos = position;
          // Peristaltic traveling swimming contraction rippling down from dome to rim
          float flex = pow( uv.y, 1.75 );
          float wave = sin( uPulsePhase - uv.y * 2.2 );
          float radialScale = 1.0 - wave * 0.20 * flex;
          pos.x *= radialScale;
          pos.z *= radialScale;
          pos.y += wave * 0.24 * flex;
          float lipCurl = smoothstep( 0.65, 1.0, uv.y ) * max( 0.0, wave ) * 0.22;
          pos.xz *= ( 1.0 - lipCurl );

          vec4 worldPosition = modelMatrix * vec4( pos, 1.0 );
          vWorldPos = worldPosition.xyz;
          vWorldNormal = normalize( mat3( modelMatrix ) * normal );

          vec4 mvPosition = viewMatrix * worldPosition;
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,
      fragmentShader: `
        #include <common>
        #include <fog_pars_fragment>
        uniform float uBiolumAmount;
        uniform vec3 uGonadDay;
        uniform vec3 uGonadNight;
        uniform vec3 uSunDir;
        varying vec2 vBellUv;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;

        void main() {
          vec3 jN = normalize( vWorldNormal );
          if ( !gl_FrontFacing ) jN = -jN;
          vec3 jV = normalize( cameraPosition - vWorldPos );
          float ndotv = clamp( abs( dot( jN, jV ) ), 0.0, 1.0 );
          float fresnel = pow( 1.0 - ndotv, 2.1 );

          // 16 delicate radial gastrovascular canals radiating from apex to rim
          float canals = pow( abs( cos( vBellUv.x * 3.14159265 * 16.0 ) ), 14.0 ) *
                         smoothstep( 0.14, 0.28, vBellUv.y ) *
                         ( 1.0 - smoothstep( 0.88, 1.0, vBellUv.y ) );

          // 4 translucent horseshoe gonad clover rings embedded inside upper dome
          float angle = vBellUv.x * 6.2831853;
          float cloverWave = cos( angle * 4.0 );
          float radialRing = exp( -pow( ( vBellUv.y - 0.33 ) / 0.082, 2.0 ) );
          float gonadShape = radialRing * smoothstep( -0.15, 0.55, cloverWave );
          float gonadEdge = abs( vBellUv.y - 0.33 - cloverWave * 0.035 );
          float horseshoe = exp( -pow( ( gonadEdge - 0.042 ) / 0.022, 2.0 ) ) *
                            smoothstep( -0.05, 0.45, cloverWave ) * 0.85;
          float gonadMask = clamp( max( gonadShape * 0.45, horseshoe ), 0.0, 1.0 );

          // Subtle soft wet gelatinous specular glint from overhead sun
          vec3 halfV = normalize( uSunDir + jV );
          float spec = pow( max( dot( jN, halfV ), 0.0 ), 24.0 ) * 0.38;

          vec3 bodyTint = mix( vec3( 0.68, 0.86, 0.94 ), vec3( 0.14, 0.48, 0.72 ), uBiolumAmount );
          vec3 rimCol = mix( vec3( 0.78, 0.92, 0.98 ), vec3( 0.28, 0.92, 1.0 ), uBiolumAmount );
          vec3 gonadCol = mix( uGonadDay, uGonadNight, uBiolumAmount );

          vec3 col = bodyTint * 0.55 + rimCol * ( fresnel * 0.95 + canals * 0.38 ) +
                     gonadCol * ( gonadMask * mix( 0.65, 1.55, uBiolumAmount ) ) +
                     vec3( 0.85, 0.96, 1.0 ) * spec * mix( 1.0, 0.25, uBiolumAmount );

          // Ghostly translucent center (~0.06) transitioning smoothly to milky rim, canals & gonads
          float baseAlpha = 0.06 + fresnel * 0.52 + canals * 0.18 + gonadMask * 0.38 + spec * 0.22;
          float rimLip = smoothstep( 0.9, 1.0, vBellUv.y ) * 0.16;
          float alpha = clamp( ( baseAlpha + rimLip ) * mix( 0.92, 1.15, uBiolumAmount ), 0.0, 0.88 );

          gl_FragColor = vec4( col, alpha );
          #include <fog_fragment>
        }
      `,
    })
  }

  /**
   * 4 deeply ruffled oral-arm veils + 24 hair-thin curling marginal tentacles.
   */
  private createGossamerTentaclesGeometry(): THREE.BufferGeometry {
    const positions: number[] = []
    const uvs: number[] = []
    const attrsType: number[] = [] // 0 = oral veil, 1 = marginal hair filament
    const indices: number[] = []

    const addStrand = (
      ox: number,
      oz: number,
      angle: number,
      len: number,
      maxW: number,
      ruffleAmp: number,
      segs: number,
      isFilament: number
    ): void => {
      const baseVertex = positions.length / 3
      const px = -Math.sin(angle)
      const pz = Math.cos(angle)
      const dx = Math.cos(angle)
      const dz = Math.sin(angle)

      for (let s = 0; s <= segs; s++) {
        const v = s / segs // 0 = attachment, 1 = gossamer tip
        const y = -v * len
        const taper =
          isFilament > 0.5
            ? 1.0 - Math.pow(v, 1.6) * 0.72
            : 1.0 - Math.pow(v, 1.15) * 0.82
        const halfW = maxW * 0.5 * taper
        const ruffle =
          Math.sin(v * Math.PI * (isFilament > 0.5 ? 3.5 : 7.0) + angle * 2.3) *
          ruffleAmp *
          Math.pow(v, 0.7)
        const cx = ox + dx * ruffle
        const cz = oz + dz * ruffle

        positions.push(cx - px * halfW, y, cz - pz * halfW)
        uvs.push(0.0, v)
        attrsType.push(isFilament)

        positions.push(cx + px * halfW, y, cz + pz * halfW)
        uvs.push(1.0, v)
        attrsType.push(isFilament)
      }

      for (let s = 0; s < segs; s++) {
        const a = baseVertex + s * 2
        indices.push(a, a + 1, a + 2)
        indices.push(a + 1, a + 3, a + 2)
      }
    }

    // 4 gossamer ruffled oral-arm veils hanging from the inner dome
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.35
      addStrand(Math.cos(a) * 0.38, Math.sin(a) * 0.38, a, 10.2, 1.15, 0.48, 18, 0.0)
    }

    // 24 hair-thin marginal filaments hanging softly around the rim
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2
      const len = 13.0 + (i % 5) * 2.0
      const width = 0.045 + (i % 3) * 0.015
      addStrand(Math.cos(a) * 2.32, Math.sin(a) * 2.32, a, len, width, 0.32, 18, 1.0)
    }

    const geom = new THREE.BufferGeometry()
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
    geom.setAttribute('aStrandType', new THREE.Float32BufferAttribute(attrsType, 1))
    geom.setIndex(indices)
    geom.computeVertexNormals()
    return geom
  }

  private createTentacleMaterial(
    pulseUniform: { value: number },
    biolumUniform: { value: number },
    nightTint: THREE.Color
  ): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: true,
      uniforms: THREE.UniformsUtils.merge([
        THREE.UniformsLib.fog,
        {
          uPulsePhase: pulseUniform,
          uBiolumAmount: biolumUniform,
          uDayTint: { value: new THREE.Color(0xc8e4ee) },
          uNightTint: { value: nightTint.clone() },
        },
      ]),
      vertexShader: `
        #include <common>
        #include <fog_pars_vertex>
        attribute float aStrandType;
        uniform float uPulsePhase;
        varying vec2 vUv;
        varying float vStrandType;

        void main() {
          vUv = uv;
          vStrandType = aStrandType;
          vec3 pos = position;
          float drag = pow( uv.y, 1.45 );
          float lag = uPulsePhase - uv.y * 4.4;
          // Multi-harmonic curling wave trailing gracefully from bell margin
          float waveA = sin( lag + position.z * 0.85 ) * 0.95;
          float waveB = sin( lag * 1.7 + position.x * 1.15 ) * 0.35;
          pos.x += ( waveA + waveB ) * drag;
          pos.z += ( cos( lag * 0.92 + position.x * 0.78 ) * 0.85 + cos( lag * 1.5 ) * 0.25 ) * drag;

          vec4 mvPosition = modelViewMatrix * vec4( pos, 1.0 );
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,
      fragmentShader: `
        #include <common>
        #include <fog_pars_fragment>
        uniform float uPulsePhase;
        uniform float uBiolumAmount;
        uniform vec3 uDayTint;
        uniform vec3 uNightTint;
        varying vec2 vUv;
        varying float vStrandType;

        float tHash( vec2 p ) {
          return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 );
        }

        float tNoise( vec2 p ) {
          vec2 i = floor( p );
          vec2 f = fract( p );
          vec2 u = f * f * ( 3.0 - 2.0 * f );
          return mix(
            mix( tHash( i ), tHash( i + vec2( 1.0, 0.0 ) ), u.x ),
            mix( tHash( i + vec2( 0.0, 1.0 ) ), tHash( i + vec2( 1.0, 1.0 ) ), u.x ),
            u.y
          );
        }

        void main() {
          float edgeSoft = sin( vUv.x * 3.14159265 );
          float lengthFade = 1.0 - smoothstep( 0.14, 1.0, vUv.y );

          // Lacy ragged gossamer breakup on oral veils
          float lace = 1.0;
          if ( vStrandType < 0.5 ) {
            float n1 = tNoise( vec2( vUv.x * 7.0, vUv.y * 18.0 ) );
            float n2 = tNoise( vec2( vUv.x * 16.0 + 3.1, vUv.y * 36.0 ) );
            float fringe = ( n1 * 0.65 + n2 * 0.35 );
            lace = smoothstep( 0.28, 0.78, fringe + edgeSoft * 0.38 );
          }

          float pulseGlow = 0.72 + 0.28 * sin( uPulsePhase - vUv.y * 5.0 );
          vec3 col = mix( uDayTint, uNightTint * ( 1.05 + 0.55 * pulseGlow ), uBiolumAmount );

          float dayAlpha = vStrandType > 0.5 ? 0.30 : 0.34;
          float nightAlpha = vStrandType > 0.5 ? 0.58 : 0.62;
          float alpha = edgeSoft * lengthFade * lace * mix( dayAlpha, nightAlpha, uBiolumAmount );

          gl_FragColor = vec4( col, clamp( alpha, 0.0, 0.85 ) );
          #include <fog_fragment>
        }
      `,
    })
  }

  private spawnBloom(): void {
    const palettes = [
      { gonadDay: 0xb6a4ab, gonadNight: 0x35e8ff, tentNight: 0x35e8ff },
      { gonadDay: 0xa8a6b8, gonadNight: 0xc270ff, tentNight: 0x9b70ff },
      { gonadDay: 0x9eb8b8, gonadNight: 0x45f2c8, tentNight: 0x42e8c8 },
    ]

    const configs = [
      { r: 44, a: 0.4, y: 36, s: 0.86, spd: 0.024 },
      { r: 58, a: 1.8, y: 50, s: 0.72, spd: -0.02 },
      { r: 72, a: 3.1, y: 28, s: 0.92, spd: 0.018 },
      { r: 48, a: 4.5, y: 62, s: 0.62, spd: 0.028 },
      { r: 90, a: 0.9, y: 42, s: 0.80, spd: -0.015 },
      { r: 106, a: 2.5, y: 58, s: 0.66, spd: 0.019 },
      { r: 66, a: 5.4, y: 25, s: 0.56, spd: -0.024 },
      { r: 114, a: 4.0, y: 66, s: 0.88, spd: 0.014 },
    ]

    for (let i = 0; i < configs.length; i++) {
      const cfg = configs[i]
      const pal = palettes[i % palettes.length]
      const pulseUniform = { value: i * 1.35 }
      const biolumUniform = { value: 0.0 }

      const root = new THREE.Group()
      const bellPivot = new THREE.Group()
      root.add(bellPivot)

      const bellMat = this.createBellMaterial(
        pulseUniform,
        biolumUniform,
        new THREE.Color(pal.gonadDay),
        new THREE.Color(pal.gonadNight)
      )
      const bellMesh = new THREE.Mesh(this.bellGeometry, bellMat)
      bellPivot.add(bellMesh)

      const tentacleMat = this.createTentacleMaterial(
        pulseUniform,
        biolumUniform,
        new THREE.Color(pal.tentNight)
      )
      const tentaclesMesh = new THREE.Mesh(this.tentaclesGeometry, tentacleMat)
      tentaclesMesh.position.y = 0.65
      bellPivot.add(tentaclesMesh)

      root.scale.setScalar(cfg.s)
      root.position.set(Math.cos(cfg.a) * cfg.r, cfg.y, Math.sin(cfg.a) * cfg.r)
      this.group.add(root)

      this.jellyfish.push({
        root,
        bellPivot,
        bellMat,
        pulseUniform,
        biolumUniform,
        tentacleMat,
        orbitRadius: cfg.r,
        orbitAngle: cfg.a,
        orbitSpeed: cfg.spd,
        baseY: cfg.y,
        bobAmp: 3.8 + (i % 3) * 1.6,
        pulsePhase: i * 1.35,
        pulseRate: 0.58 + (i % 4) * 0.08,
        baseScale: cfg.s,
      })
    }
  }

  public setVisible(visible: boolean): void {
    this.group.visible = visible
  }

  public setBioluminescence(enabled: boolean): void {
    const val = enabled ? 1.0 : 0.0
    for (const j of this.jellyfish) {
      j.biolumUniform.value = val
    }
  }

  public update(deltaTime: number): void {
    if (!this.group.visible) return
    this.elapsedTime += deltaTime

    for (const j of this.jellyfish) {
      j.orbitAngle += j.orbitSpeed * deltaTime
      const x = Math.cos(j.orbitAngle) * j.orbitRadius
      const z = Math.sin(j.orbitAngle) * j.orbitRadius

      const phase = this.elapsedTime * j.pulseRate + j.pulsePhase
      j.pulseUniform.value = phase

      const stroke = Math.pow(Math.sin(phase) * 0.5 + 0.5, 2.0)
      const y = j.baseY + Math.sin(phase * 0.45) * j.bobAmp + stroke * 0.85
      j.root.position.set(x, y, z)
      j.root.scale.setScalar(j.baseScale)

      const tiltDir = j.orbitSpeed >= 0 ? 1 : -1
      j.bellPivot.rotation.set(
        Math.sin(phase * 0.3) * 0.14,
        j.orbitAngle,
        tiltDir * (0.16 + Math.cos(phase * 0.22) * 0.07)
      )
    }
  }

  public dispose(): void {
    this.scene.remove(this.group)
    this.bellGeometry.dispose()
    this.tentaclesGeometry.dispose()
    for (const j of this.jellyfish) {
      j.bellMat.dispose()
      j.tentacleMat.dispose()
    }
    this.jellyfish = []
  }
}
