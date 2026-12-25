import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { injectWaterCaustics } from './shaders/waterCaustics.js'
import { getSeaFloorNormalMap } from './shaders/proceduralSurfaceMaps.js'

export interface SeaFloorConfig {
  enabled: boolean
  scale: number
  position: THREE.Vector3
  rotation: THREE.Euler
  receiveShadows: boolean
  castShadows: boolean
}

export class SeaFloorModel {
  private scene: THREE.Scene
  private config: SeaFloorConfig
  private model: THREE.Object3D | null = null
  private loader: GLTFLoader
  private isLoading: boolean = false
  private isDisposed: boolean = false
  private loadError: string | null = null

  constructor(scene: THREE.Scene, config: SeaFloorConfig) {
    this.scene = scene
    this.config = config
    this.loader = new GLTFLoader()
  }

  public async loadModel(): Promise<void> {
    if (!this.config.enabled || this.isLoading || this.model) {
      return
    }

    this.isLoading = true
    this.loadError = null

    try {
      console.log('🌊 Loading external sea floor GLTF model...')

      // Try to load the GLTF model first
      try {
        const basePath = (import.meta as any).env.BASE_URL || '/'
        const modelPath = `${basePath}models/underwater_terrain/scene.gltf`
        const gltf = await this.loader.loadAsync(modelPath)
        if (this.isDisposed) {
          gltf.scene.traverse((child) => {
            if (child instanceof THREE.Mesh) {
              child.geometry.dispose()
              const mats = Array.isArray(child.material) ? child.material : [child.material]
              mats.forEach(mat => mat.dispose())
            }
          })
          return
        }
        this.model = gltf.scene
        console.log('✅ GLTF sea floor model loaded successfully!')
      } catch (gltfError) {
        console.warn('⚠️ GLTF model failed to load, creating fallback plane:', gltfError)

        // Create a fallback plane geometry (large enough for the whole area)
        const geometry = new THREE.PlaneGeometry(2000, 2000, 2, 2)
        const material = new THREE.MeshLambertMaterial({
          color: 0x8B4513, // Sandy brown color
          side: THREE.DoubleSide
        })
        this.model = new THREE.Mesh(geometry, material)
        console.log('✅ Fallback sea floor plane created (2000x2000)!')
      }

      // Apply configuration
      if (this.model) {
        this.model.scale.setScalar(this.config.scale)
        this.model.position.copy(this.config.position)
        this.model.rotation.copy(this.config.rotation)

        // Upgrade unlit/lambert materials to lit PBR MeshStandardMaterial and inject animated water caustics
        this.model.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.receiveShadow = this.config.receiveShadows
            child.castShadow = this.config.castShadows

            const upgradeMaterial = (mat: THREE.Material): THREE.Material => {
              let targetMat = mat
              if (mat instanceof THREE.MeshBasicMaterial || mat instanceof THREE.MeshLambertMaterial) {
                const litMat = new THREE.MeshStandardMaterial({
                  map: mat.map ?? null,
                  color: mat.color.clone(),
                  side: mat.side,
                  transparent: mat.transparent,
                  opacity: mat.opacity,
                  roughness: 0.92,
                  metalness: 0.0,
                  envMapIntensity: 0.35,
                  fog: true
                })
                if (litMat.map) {
                  litMat.map.anisotropy = 4
                }
                // Dispose replaced material without disposing the shared map texture
                mat.dispose()
                targetMat = litMat
              } else if (mat instanceof THREE.MeshStandardMaterial) {
                mat.fog = true
                if (mat.map) mat.map.anisotropy = 4
              }

              if (targetMat instanceof THREE.MeshStandardMaterial) {
                if (!targetMat.normalMap) {
                  targetMat.normalMap = getSeaFloorNormalMap()
                  targetMat.normalScale = new THREE.Vector2(0.55, 0.55)
                }
                injectWaterCaustics(targetMat, { intensity: 1.35, scale: 0.014, receiveHeroShadows: true })
              }
              return targetMat
            }

            if (Array.isArray(child.material)) {
              child.material = child.material.map(upgradeMaterial)
            } else if (child.material) {
              child.material = upgradeMaterial(child.material)
            }
          }
        })

        // Add to scene
        this.scene.add(this.model)

        console.log('✅ Sea floor model loaded successfully!')
        console.log('📊 Model info:', {
          children: this.model.children.length,
          scale: this.config.scale,
          position: this.config.position,
          rotation: this.config.rotation
        })
      }
      console.log('🌊 Sea floor scaled to:', this.config.scale, 'x (ocean bottom coverage)')

    } catch (error) {
      this.loadError = error instanceof Error ? error.message : 'Unknown error'
      console.error('❌ Failed to load sea floor model:', this.loadError)
    } finally {
      this.isLoading = false
    }
  }

  public updateConfig(newConfig: Partial<SeaFloorConfig>): void {
    this.config = { ...this.config, ...newConfig }

    if (this.model) {
      if (newConfig.scale !== undefined) this.model.scale.setScalar(this.config.scale)
      if (newConfig.position !== undefined) this.model.position.copy(this.config.position)
      if (newConfig.rotation !== undefined) this.model.rotation.copy(this.config.rotation)

      this.model.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.receiveShadow = this.config.receiveShadows
          child.castShadow = this.config.castShadows
        }
      })
    }
  }

  public getModel(): THREE.Object3D | null {
    return this.model
  }

  public getIsLoading(): boolean {
    return this.isLoading
  }

  public getLoadError(): string | null {
    return this.loadError
  }

  public isEnabled(): boolean {
    return this.config.enabled
  }

  public dispose(): void {
    this.isDisposed = true
    if (this.model) {
      // Remove from scene
      this.scene.remove(this.model)

      // Dispose of geometries and materials
      this.model.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose()
          if (Array.isArray(child.material)) {
            child.material.forEach(mat => mat.dispose())
          } else {
            child.material.dispose()
          }
        }
      })

      this.model = null
    }

    this.isLoading = false
    this.loadError = null
  }
}
