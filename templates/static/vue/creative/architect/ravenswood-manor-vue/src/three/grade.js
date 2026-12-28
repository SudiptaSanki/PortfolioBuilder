// Ravenswood Estate — colour-grade ShaderPass.
// Runs on the linear HalfFloat composer buffer after UnrealBloomPass:
// white-balance tint → exposure → ACES Filmic (Hill fit) → lift / gamma / gain
// → contrast + saturation → linear → sRGB encode → lens vignette → midtone-weighted
// film grain → triangular (TPDF) dither against dark-fog banding.
export const GradeShader = {
  name: 'RavenswoodGrade',
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uExposure: { value: 1.05 },
    uTint: { value: [1.03, 1.0, 0.96] },
    uLift: { value: [0.0, 0.0, 0.0] },
    uGamma: { value: [1.0, 1.0, 1.0] },
    uGain: { value: [1.0, 1.0, 1.0] },
    uSat: { value: 1.04 },
    uContrast: { value: 1.05 },
    uVignette: { value: 0.34 },
    uGrain: { value: 0.03 },
    uResolution: { value: [1440, 900] },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float uTime, uExposure, uSat, uContrast, uVignette, uGrain;
    uniform vec3 uTint, uLift, uGamma, uGain;
    uniform vec2 uResolution;
    varying vec2 vUv;

    vec3 acesFilmic(vec3 x) {
      const mat3 ACESInput = mat3(
        0.59719, 0.07600, 0.02840,
        0.35458, 0.90834, 0.13383,
        0.04823, 0.01566, 0.83777
      );
      const mat3 ACESOutput = mat3(
        1.60475, -0.10208, -0.00327,
        -0.53108, 1.10813, -0.07276,
        -0.07367, -0.00605, 1.07602
      );
      x = ACESInput * x;
      vec3 a = x * (x + 0.0245786) - 0.000090537;
      vec3 b = x * (0.983729 * x + 0.4329510) + 0.238081;
      x = a / b;
      return clamp(ACESOutput * x, 0.0, 1.0);
    }

    float hash12(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec3 c = max(texture2D(tDiffuse, vUv).rgb, 0.0);
      c *= uExposure * uTint;
      c = acesFilmic(c);
      c = clamp(c * uGain + uLift, 0.0, 1.0);
      c = pow(c, vec3(1.0) / uGamma);
      c = (c - 0.42) * uContrast + 0.42;
      float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(luma), c, uSat);
      c = clamp(c, 0.0, 1.0);
      // linear → sRGB (this pass writes to screen)
      c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
      // lens vignette (aspect corrected)
      vec2 q = vUv - 0.5;
      q.x *= uResolution.x / max(1.0, uResolution.y) * 0.82;
      float vig = smoothstep(0.92, 0.24, length(q));
      c *= mix(1.0 - uVignette, 1.0, vig);
      // film grain, strongest in the midtones
      float g = hash12(vUv * uResolution * 0.6 + fract(uTime) * 97.0) - 0.5;
      float lum = dot(c, vec3(0.3333));
      c += g * uGrain * (1.0 - 0.55 * lum) * (0.35 + 0.65 * smoothstep(0.0, 0.35, lum));
      // triangular dither ±1 LSB
      float n1 = hash12(vUv * uResolution + fract(uTime * 0.37) * 41.0);
      float n2 = hash12(vUv * uResolution + 17.31 + fract(uTime * 0.31) * 19.0);
      c += (n1 - n2) / 255.0;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`,
}
