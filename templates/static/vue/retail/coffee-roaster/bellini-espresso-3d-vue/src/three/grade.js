// Bellini Brass — custom colour-grade ShaderPass (the 7th effect).
// Runs on the linear HalfFloat composer buffer after UnrealBloomPass:
//   exposure + white balance → tone map (ACES Filmic Hill fit ↔ AgX, blended by uTone)
//   → lift / gamma / gain 3-way balance → contrast + saturation → manual linear→sRGB
//   encode → lens vignette → film grain → 2-LSB triangular dither against banding.
// No double tone-mapping: while this pass is enabled the renderer writes scene passes to
// an HDR render target (tone mapping is only applied in OutputPass / this shader).
// AgX is adapted from three.js's AgXToneMapping (MIT), after Troy Sobotka's AgX.
export const GradeShader = {
  name: 'BelliniGrade',
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uExposure: { value: 1.0 },
    uTone: { value: 0.35 }, // 0 = ACES Filmic, 1 = AgX
    uTemp: { value: [1.0, 1.0, 1.0] },
    uLift: { value: [0.0, 0.0, 0.0] },
    uGamma: { value: [1.0, 1.0, 1.0] },
    uGain: { value: [1.0, 1.0, 1.0] },
    uSat: { value: 1.0 },
    uContrast: { value: 1.0 },
    uVignette: { value: 0.32 },
    uGrain: { value: 0.028 },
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
    uniform float uTime, uExposure, uTone, uSat, uContrast, uVignette, uGrain;
    uniform vec3 uTemp, uLift, uGamma, uGain;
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

    // --- AgX (three.js AgXToneMapping fit; helpers renamed to avoid clashing with
    //     the tonemapping_pars_fragment chunk three injects into every ShaderMaterial) ---
    const mat3 BB_REC2020_TO_SRGB = mat3(
      vec3( 1.6605, -0.1246, -0.0182 ),
      vec3( -0.5876, 1.1329, -0.1006 ),
      vec3( -0.0728, -0.0083, 1.1187 )
    );
    const mat3 BB_SRGB_TO_REC2020 = mat3(
      vec3( 0.6274, 0.0691, 0.0164 ),
      vec3( 0.3293, 0.9195, 0.0880 ),
      vec3( 0.0433, 0.0113, 0.8956 )
    );
    vec3 bbAgxContrast( vec3 x ) {
      vec3 x2 = x * x;
      vec3 x4 = x2 * x2;
      return + 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4
             - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
    }
    vec3 agxTone(vec3 color) {
      const mat3 AgXInsetMatrix = mat3(
        vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
        vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
        vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
      );
      const mat3 AgXOutsetMatrix = mat3(
        vec3( 1.1271005818144368, -0.1413297634984383, -0.14132976349843826 ),
        vec3( -0.11060664309660323, 1.157823702216272, -0.11060664309660294 ),
        vec3( -0.016493938717834573, -0.016493938717834257, 1.2519364065950405 )
      );
      const float AgxMinEv = -12.47393;
      const float AgxMaxEv = 4.026069;
      color = BB_SRGB_TO_REC2020 * color;
      color = AgXInsetMatrix * color;
      color = max( color, 1e-10 );
      color = log2( color );
      color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
      color = clamp( color, 0.0, 1.0 );
      color = bbAgxContrast( color );
      color = AgXOutsetMatrix * color;
      color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
      color = BB_REC2020_TO_SRGB * color;
      return clamp( color, 0.0, 1.0 );
    }

    float hash12(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec3 c = max(texture2D(tDiffuse, vUv).rgb, 0.0);
      c *= uExposure * uTemp;

      // Tone map: AgX keeps highlights softly desaturated, ACES adds punch.
      // AgX is normalised to the same 0.6 input gain as the ACES fit (three.js convention).
      vec3 aces = acesFilmic(c);
      vec3 agx = agxTone(c * (1.0 / 0.6));
      vec3 mapped = mix(aces, agx, uTone);

      // Lift / gamma / gain 3-way grade (display-linear)
      mapped = clamp(mapped * uGain + uLift, 0.0, 1.0);
      mapped = pow(mapped, vec3(1.0) / uGamma);

      // Contrast around a 0.42 pivot, then saturation
      mapped = (mapped - 0.42) * uContrast + 0.42;
      float luma = dot(mapped, vec3(0.2126, 0.7152, 0.0722));
      mapped = mix(vec3(luma), mapped, uSat);
      mapped = clamp(mapped, 0.0, 1.0);

      // Linear → sRGB transfer (manual: this pass writes to screen)
      mapped = mix(mapped * 12.92, 1.055 * pow(max(mapped, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), mapped));

      // Lens vignette (aspect corrected)
      vec2 q = vUv - 0.5;
      q.x *= uResolution.x / max(1.0, uResolution.y) * 0.82;
      float vig = smoothstep(0.88, 0.22, length(q));
      mapped *= mix(1.0 - uVignette, 1.0, vig);

      // Micro film grain, strongest in midtones
      float g = hash12(vUv * uResolution * 0.6 + fract(uTime) * 97.0) - 0.5;
      float lum = dot(mapped, vec3(0.3333));
      mapped += g * uGrain * (1.0 - 0.55 * lum) * (0.35 + 0.65 * smoothstep(0.0, 0.35, lum));

      // Triangular (TPDF) dither, ±1 LSB
      float n1 = hash12(vUv * uResolution + fract(uTime * 0.37) * 41.0);
      float n2 = hash12(vUv * uResolution + 17.31 + fract(uTime * 0.31) * 19.0);
      mapped += (n1 - n2) / 255.0;

      gl_FragColor = vec4(clamp(mapped, 0.0, 1.0), 1.0);
    }`,
}
