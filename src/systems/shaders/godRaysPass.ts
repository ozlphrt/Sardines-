import * as THREE from 'three'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'

const GodRaysShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uSunScreenPos: { value: new THREE.Vector2(0.5, 0.85) },
    uGodRayIntensity: { value: 0.0 },
    uRayColor: { value: new THREE.Color(0x88dcff) },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec2 uSunScreenPos;
    uniform float uGodRayIntensity;
    uniform vec3 uRayColor;
    varying vec2 vUv;

    const int NUM_SAMPLES = 14;
    const float DENSITY = 0.78;
    const float DECAY = 0.94;
    const float WEIGHT = 0.092;

    float interleavedGradientNoise(vec2 p) {
      return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
    }

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);

      if (uGodRayIntensity <= 0.001) {
        gl_FragColor = base;
        return;
      }

      vec2 deltaUv = (vUv - uSunScreenPos) * (DENSITY / float(NUM_SAMPLES));
      float jitter = interleavedGradientNoise(gl_FragCoord.xy);
      vec2 sampleUv = vUv - deltaUv * jitter;

      float illuminationDecay = 1.0;
      float accum = 0.0;

      for (int i = 0; i < NUM_SAMPLES; i++) {
        sampleUv -= deltaUv;
        vec2 clampedUv = clamp(sampleUv, vec2(0.001), vec2(0.999));
        vec3 sampleCol = texture2D(tDiffuse, clampedUv).rgb;

        float luma = dot(sampleCol, vec3(0.2126, 0.7152, 0.0722));
        float mask = smoothstep(0.14, 0.75, luma);
        float radialFade = 1.0 - smoothstep(0.0, 1.15, length(sampleUv - uSunScreenPos));
        float inBounds = step(0.0, sampleUv.x) * step(sampleUv.x, 1.0) *
                         step(0.0, sampleUv.y) * step(sampleUv.y, 1.0);

        accum += mask * radialFade * inBounds * illuminationDecay * WEIGHT;
        illuminationDecay *= DECAY;
      }

      vec3 rays = uRayColor * (accum * uGodRayIntensity);
      gl_FragColor = vec4(base.rgb + rays, base.a);
    }
  `,
}

// Reusable scratch vectors to avoid per-frame allocations
const _camForward = new THREE.Vector3()
const _sunWorldPos = new THREE.Vector3()

/**
 * Creates a linear-HDR screen-space radial god rays ShaderPass.
 * Place before UnrealBloomPass and OutputPass in EffectComposer.
 */
export function createGodRaysPass(): ShaderPass {
  return new ShaderPass(GodRaysShader)
}

/**
 * Projects the overhead sun direction into screen UV space and fades
 * ray intensity smoothly as the sun approaches the frustum edge or moves behind the camera.
 */
export function updateGodRaysUniforms(
  pass: ShaderPass,
  camera: THREE.PerspectiveCamera,
  sunDir: THREE.Vector3
): void {
  const intensityUniform = pass.uniforms.uGodRayIntensity
  const posUniform = pass.uniforms.uSunScreenPos

  _camForward.set(0, 0, -1).applyQuaternion(camera.quaternion).normalize()
  const facing = _camForward.dot(sunDir)

  if (facing <= 0.05) {
    intensityUniform.value = 0.0
    return
  }

  _sunWorldPos.copy(camera.position).addScaledVector(sunDir, 500.0)
  _sunWorldPos.project(camera)

  const sunU = THREE.MathUtils.clamp(_sunWorldPos.x * 0.5 + 0.5, -0.8, 1.8)
  const sunV = THREE.MathUtils.clamp(_sunWorldPos.y * 0.5 + 0.5, -0.8, 1.8)
  const offscreenDist = Math.hypot(sunU - 0.5, sunV - 0.5)

  const facingFade = THREE.MathUtils.smoothstep(facing, 0.05, 0.42)
  const edgeFade = 1.0 - THREE.MathUtils.smoothstep(offscreenDist, 0.55, 1.65)

  posUniform.value.set(sunU, sunV)
  intensityUniform.value = 0.28 * facingFade * edgeFade
}
