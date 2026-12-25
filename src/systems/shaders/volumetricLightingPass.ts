import * as THREE from 'three'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'
import { sharedCausticUniforms, sharedHeroShadowUniforms } from './waterCaustics.js'
import { sharedFlowUniforms } from './flowMap.js'

const VolumetricUnderwaterShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uCameraPos: { value: new THREE.Vector3() },
    uInvProjectionMatrix: { value: new THREE.Matrix4() },
    uCameraMatrixWorld: { value: new THREE.Matrix4() },
    uSunDir: { value: new THREE.Vector3(50, 200, 50).normalize() },
    uVolumetricIntensity: { value: 0.24 },
    uNightAmount: { value: 0.0 },
    uCausticsMap: sharedCausticUniforms.uCausticsMap,
    uFlowTime: sharedFlowUniforms.uFlowTime,
    uSharkShadowPos: sharedHeroShadowUniforms.uSharkShadowPos,
    uSharkShadowDir: sharedHeroShadowUniforms.uSharkShadowDir,
    uSharkShadowCount: sharedHeroShadowUniforms.uSharkShadowCount,
    uSharkShadowScale: sharedHeroShadowUniforms.uSharkShadowScale,
    uSchoolShadowCenters: sharedHeroShadowUniforms.uSchoolShadowCenters,
    uSchoolShadowCount: sharedHeroShadowUniforms.uSchoolShadowCount,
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
    uniform sampler2D uCausticsMap;
    uniform vec3 uCameraPos;
    uniform mat4 uInvProjectionMatrix;
    uniform mat4 uCameraMatrixWorld;
    uniform vec3 uSunDir;
    uniform float uVolumetricIntensity;
    uniform float uNightAmount;
    uniform float uFlowTime;

    uniform vec3 uSharkShadowPos[3];
    uniform vec3 uSharkShadowDir[3];
    uniform float uSharkShadowCount;
    uniform float uSharkShadowScale;
    uniform vec3 uSchoolShadowCenters[3];
    uniform float uSchoolShadowCount;

    varying vec2 vUv;

    const int STEPS = 7;
    const float T_START = 12.0;
    const float T_END = 220.0;

    float ign(vec2 p) {
      return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
    }

    // Fast 3D shadow occlusion along uSunDir so sharks and schools carve dark tunnels in the haze
    float volumeOcclusion(vec3 p) {
      float occ = 1.0;
      vec2 sunRatio = uSunDir.xz / max(uSunDir.y, 0.25);

      float sharkR = max(2.2, uSharkShadowScale * 0.42);
      float sharkLen = max(6.0, uSharkShadowScale * 1.1);
      for (int i = 0; i < 3; i++) {
        if (float(i) >= uSharkShadowCount) break;
        float gap = uSharkShadowPos[i].y - p.y;
        if (gap > 0.5 && gap < 110.0) {
          vec2 projXZ = uSharkShadowPos[i].xz - gap * sunRatio;
          vec2 rel = p.xz - projXZ;
          vec2 fwd = uSharkShadowDir[i].xz;
          float fLen = length(fwd);
          fwd = fLen > 0.001 ? fwd / fLen : vec2(0.0, 1.0);
          vec2 rgt = vec2(-fwd.y, fwd.x);
          float lx = dot(rel, rgt);
          float lz = dot(rel, fwd);
          float spread = 1.5 + gap * 0.09;
          float d = length(vec2(lx / (sharkR + spread), lz / (sharkLen + spread)));
          float atten = 1.0 - smoothstep(10.0, 105.0, gap);
          occ *= 1.0 - (1.0 - smoothstep(0.3, 1.05, d)) * atten * 0.72;
        }
      }

      for (int j = 0; j < 3; j++) {
        if (float(j) >= uSchoolShadowCount) break;
        float gap = uSchoolShadowCenters[j].y - p.y;
        if (gap > 2.0 && gap < 120.0) {
          vec2 projXZ = uSchoolShadowCenters[j].xz - gap * sunRatio;
          float baseR = j == 0 ? 28.0 : (j == 1 ? 19.0 : 12.0);
          float d = length(p.xz - projXZ);
          float pen = baseR + gap * 0.16;
          float atten = (1.0 - smoothstep(16.0, 115.0, gap)) * (j == 0 ? 0.56 : 0.34);
          occ *= 1.0 - (1.0 - smoothstep(baseR * 0.35, pen, d)) * atten;
        }
      }
      return occ;
    }

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      if (uVolumetricIntensity <= 0.001) {
        gl_FragColor = base;
        return;
      }

      // Reconstruct world-space view ray
      vec4 clip = vec4(vUv * 2.0 - 1.0, -1.0, 1.0);
      vec4 viewPos = uInvProjectionMatrix * clip;
      vec3 viewDir = normalize(viewPos.xyz / max(viewPos.w, 0.0001));
      vec3 rayDir = normalize((uCameraMatrixWorld * vec4(viewDir, 0.0)).xyz);

      // Henyey-Greenstein anisotropic forward scattering phase
      float cosTheta = dot(rayDir, uSunDir);
      float g = 0.52;
      float hg = (1.0 - g * g) / (4.0 * 3.14159265 * pow(max(1.0 + g * g - 2.0 * g * cosTheta, 0.08), 1.5));
      float phase = clamp(0.45 + hg * 1.15, 0.38, 1.85);

      float stepLen = (T_END - T_START) / float(STEPS);
      float jitter = ign(gl_FragCoord.xy);
      vec2 sunProjRatio = uSunDir.xz / max(uSunDir.y, 0.25);

      float scatter = 0.0;
      for (int i = 0; i < STEPS; i++) {
        float t = T_START + (float(i) + jitter) * stepLen;
        vec3 p = uCameraPos + rayDir * t;

        if (p.y < -44.0 || p.y > 185.0) continue;

        float depthBelowSurface = max(0.0, 185.0 - p.y);
        // Project upward along sun vector to ocean surface to form true 3D light columns
        vec2 surfXZ = p.xz + depthBelowSurface * sunProjRatio;
        float c1 = texture2D(uCausticsMap, surfXZ * 0.0078 + vec2(uFlowTime * 0.018, uFlowTime * 0.011)).r;
        float beam = 0.24 + c1 * 1.45;

        float beerDepth = exp(-depthBelowSurface * 0.011);
        float nearFade = smoothstep(T_START, 56.0, t);
        float farFade = 1.0 - smoothstep(145.0, T_END, t);
        float occ = p.y < 65.0 ? volumeOcclusion(p) : 1.0;

        scatter += beam * beerDepth * nearFade * farFade * occ;
      }

      scatter = (scatter / float(STEPS)) * phase * uVolumetricIntensity;

      vec3 dayCol = vec3(0.45, 0.86, 1.0);
      vec3 nightCol = vec3(0.16, 0.34, 0.62) * 0.42;
      vec3 volColor = mix(dayCol, nightCol, uNightAmount);

      gl_FragColor = vec4(base.rgb + volColor * scatter, base.a);
    }
  `,
}

/**
 * Creates a linear-HDR 3D raymarched volumetric underwater light scattering pass.
 * Place right after RenderPass (and before GodRaysPass, BloomPass, OutputPass).
 */
export function createVolumetricLightingPass(): ShaderPass {
  const pass = new ShaderPass(VolumetricUnderwaterShader)
  // Re-bind shared object references (ShaderPass clones uniforms internally via UniformsUtils.clone)
  pass.uniforms.uCausticsMap = sharedCausticUniforms.uCausticsMap
  pass.uniforms.uFlowTime = sharedFlowUniforms.uFlowTime
  pass.uniforms.uSharkShadowPos = sharedHeroShadowUniforms.uSharkShadowPos
  pass.uniforms.uSharkShadowDir = sharedHeroShadowUniforms.uSharkShadowDir
  pass.uniforms.uSharkShadowCount = sharedHeroShadowUniforms.uSharkShadowCount
  pass.uniforms.uSharkShadowScale = sharedHeroShadowUniforms.uSharkShadowScale
  pass.uniforms.uSchoolShadowCenters = sharedHeroShadowUniforms.uSchoolShadowCenters
  pass.uniforms.uSchoolShadowCount = sharedHeroShadowUniforms.uSchoolShadowCount
  return pass
}

/**
 * Updates per-frame camera matrices and night factor with zero allocations.
 */
export function updateVolumetricLightingUniforms(
  pass: ShaderPass,
  camera: THREE.PerspectiveCamera,
  sunDir: THREE.Vector3,
  nightAmount: number
): void {
  camera.updateMatrixWorld()
  pass.uniforms.uCameraPos.value.copy(camera.position)
  pass.uniforms.uInvProjectionMatrix.value.copy(camera.projectionMatrixInverse)
  pass.uniforms.uCameraMatrixWorld.value.copy(camera.matrixWorld)
  pass.uniforms.uSunDir.value.copy(sunDir)
  pass.uniforms.uNightAmount.value = nightAmount
}
