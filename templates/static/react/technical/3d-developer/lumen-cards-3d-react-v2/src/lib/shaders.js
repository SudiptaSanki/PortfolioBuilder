// Lumen Atelier — custom GLSL for the seven effects.
//   gradeShader  : ACES filmic tone map + 3-way lift/gamma/gain + vignette +
//                  luminance grain + triangular dither + single sRGB encode
//   foilShader   : thin-film holographic overlay (view-angle driven) with
//                  anisotropic brushing and view-dependent micro-glitter
//   shaftShader  : volumetric light-shaft cone with FBM mist drift
//   dustShader   : ambient dust motes, brighter inside the light cones
//   burstShader  : radial sparkle burst pool for flips & formation changes

export const gradeShader = {
  name: 'LumenGradeShader',
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uEnabled: { value: 1 },
    uExposure: { value: 1.0 },
    uLift: { value: [0, 0, 0] },
    uGamma: { value: [1, 1, 1] },
    uGain: { value: [1, 1, 1] },
    uSat: { value: 1.0 },
    uContrast: { value: 1.0 },
    uVignette: { value: 0.42 },
    uGrain: { value: 0.028 },
    uAspect: { value: 1.6 },
    uRes: { value: [1, 1] },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uEnabled;
    uniform float uExposure;
    uniform vec3 uLift;
    uniform vec3 uGamma;
    uniform vec3 uGain;
    uniform float uSat;
    uniform float uContrast;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uAspect;
    uniform vec2 uRes;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    // Narkowicz ACES filmic approximation (linear in, display linear out)
    vec3 aces(vec3 x) {
      const float a = 2.51;
      const float b = 0.03;
      const float c = 2.43;
      const float d = 0.59;
      const float e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    vec3 linearToSRGB(vec3 c) {
      vec3 lo = c * 12.92;
      vec3 hi = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
      return mix(lo, hi, step(vec3(0.0031308), c));
    }

    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      if (uEnabled > 0.5) {
        // 1. exposure + ACES filmic tone map
        c = aces(max(c, vec3(0.0)) * uExposure);

        // 2. contrast around 0.42 pivot, then 3-way lift / gamma / gain
        c = (c - 0.42) * uContrast + 0.42;
        c = max(c, vec3(0.0));
        c = c * uGain + uLift * (1.0 - c);
        c = pow(max(c, vec3(0.0)), vec3(1.0) / uGamma);

        // 3. saturation
        float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = mix(vec3(luma), c, uSat);

        // 4. lens vignette (elliptical, aspect aware)
        vec2 q = vUv - 0.5;
        q.x *= mix(1.0, uAspect, 0.42);
        float v = smoothstep(0.86, 0.26, length(q));
        c *= mix(1.0, v, uVignette);

        c = clamp(c, 0.0, 1.0);
      } else {
        // grading bypassed: straight clamp, no tone map, no grade
        c = clamp(c, 0.0, 1.0);
      }

      // 5. single clean linear -> sRGB encode (never tone-mapped twice)
      c = linearToSRGB(c);

      if (uEnabled > 0.5) {
        // 6. luminance-weighted film grain in display space
        vec2 px = vUv * uRes;
        float t = floor(uTime * 24.0);
        float n = hash12(px + vec2(t * 37.0, t * 17.0)) - 0.5;
        float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
        float amt = uGrain * (0.4 + 1.6 * (lum * (1.0 - lum) * 2.0) + 0.35 * (1.0 - lum));
        c += n * amt;
      }

      // 7. triangular dither kills banding in the dark fog gradients
      float d1 = hash12(gl_FragCoord.xy + fract(uTime) * 91.7);
      float d2 = hash12(gl_FragCoord.yx * 1.37 + fract(uTime) * 53.3);
      c += (d1 - d2) * (1.0 / 255.0);

      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }
  `,
};

export const foilShader = {
  name: 'LumenFoilOverlay',
  uniforms: {
    tMask: { value: null },
    uTime: { value: 0 },
    uTilt: { value: [0, 0] },
    uSeed: { value: 0 },
    uColA: { value: [1, 0.85, 0.6] },
    uColB: { value: [0.55, 0.78, 1.0] },
    uKeyDir: { value: [0.3, 0.7, 0.55] },
    uIntensity: { value: 1.0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    varying vec3 vN;
    varying vec3 vW;
    void main() {
      vUv = uv;
      vN = normalize(mat3(modelMatrix) * normal);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vW = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform sampler2D tMask;
    uniform float uTime;
    uniform vec2 uTilt;
    uniform float uSeed;
    uniform vec3 uColA;
    uniform vec3 uColB;
    uniform vec3 uKeyDir;
    uniform float uIntensity;
    varying vec2 vUv;
    varying vec3 vN;
    varying vec3 vW;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    // cosine thin-film spectrum
    vec3 spectrum(float t) {
      return 0.5 + 0.5 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
    }

    // slow 2D value noise for soft foil mottling
    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    void main() {
      // metalness lives in the blue channel of the ORM texture
      float m = texture2D(tMask, vUv).b;
      m = smoothstep(0.12, 0.72, m);
      if (m < 0.004) discard;

      vec3 N = normalize(vN);
      vec3 V = normalize(cameraPosition - vW);
      float ndv = clamp(dot(N, V), 0.0, 1.0);
      float fres = pow(1.0 - ndv, 2.0);

      // tangent frame
      vec3 up = abs(N.y) > 0.95 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
      vec3 T = normalize(cross(up, N));
      vec3 B = cross(N, T);

      // diffraction phase: real view angle + foil position + pointer tilt
      float phase = (1.0 - ndv) * 2.35 + (vUv.x * 0.62 - vUv.y * 0.48) + uSeed * 1.7
                  + dot(uTilt, vec2(0.52, -0.34));
      float mott = vnoise(vUv * vec2(9.0, 12.0) + uSeed * 20.0);
      vec3 film = spectrum(phase * 1.35 + mott * 0.22);
      // let each edition bias the film toward its foil pair
      vec3 duo = mix(uColA, uColB, 0.5 + 0.5 * sin(phase * 3.1 + mott * 1.4));
      film = mix(film, duo, 0.52);

      // anisotropic brushed streaks (long along local X, fine across Y)
      float brush = 0.5 + 0.5 * sin(vUv.y * 840.0 + sin(vUv.x * 44.0) * 3.2 + uSeed * 14.0);
      float streak = 0.5 + 0.5 * sin(vUv.y * 213.0 + uSeed * 31.0);

      // specular response of the foil to the key light
      vec3 Lk = normalize(uKeyDir);
      vec3 H = normalize(Lk + V);
      float spec = pow(max(dot(N, H), 0.0), 42.0);
      float wide = pow(max(dot(N, H), 0.0), 6.0);

      // micro-glitter flecks: per-cell random micro-normal, only flashes when aligned
      vec2 gUv = vUv * vec2(190.0, 268.0);
      vec2 cell = floor(gUv);
      vec2 f = fract(gUv) - 0.5;
      float r1 = hash21(cell + uSeed * 19.0);
      float r2 = hash21(cell * 1.73 + 4.2 + uSeed * 7.0);
      vec3 gn = normalize(N + (T * (r1 - 0.5) + B * (r2 - 0.5)) * 1.05);
      float gspec = pow(max(dot(gn, normalize(Lk + V)), 0.0), 120.0);
      float twinkle = 0.55 + 0.45 * sin(uTime * 2.2 + r1 * 43.0 + r2 * 17.0);
      float flake = smoothstep(0.36, 0.02, length(f)) * gspec * twinkle * step(0.78, r1);

      // combine
      vec3 col = film * (0.16 + 0.5 * wide + 1.5 * spec) * (0.72 + 0.4 * brush);
      col += film * fres * 0.55;
      col += mix(uColA, vec3(1.0, 0.97, 0.9), 0.55) * streak * 0.08 * (0.4 + wide);
      col += vec3(1.0, 0.95, 0.86) * flake * 6.5;

      float edge = smoothstep(0.0, 0.22, ndv);
      gl_FragColor = vec4(col * m * uIntensity * edge, m * edge);
    }
  `,
};

export const shaftShader = {
  name: 'LumenLightShaft',
  uniforms: {
    uColor: { value: [1, 0.85, 0.65] },
    uTime: { value: 0 },
    uIntensity: { value: 0.16 },
    uSeed: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    varying vec3 vN;
    varying vec3 vW;
    void main() {
      vUv = uv;
      vN = normalize(mat3(modelMatrix) * normal);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vW = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform vec3 uColor;
    uniform float uTime;
    uniform float uIntensity;
    uniform float uSeed;
    varying vec2 vUv;
    varying vec3 vN;
    varying vec3 vW;

    float hash(vec3 p) {
      p = fract(p * 0.3183099 + 0.1);
      p *= 17.0;
      return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
    }
    float noise(vec3 x) {
      vec3 i = floor(x);
      vec3 f = fract(x);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(mix(hash(i + vec3(0.0, 0.0, 0.0)), hash(i + vec3(1.0, 0.0, 0.0)), f.x),
            mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
        mix(mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x),
            mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
        f.z);
    }
    float fbm(vec3 p) {
      float a = 0.5;
      float s = 0.0;
      for (int i = 0; i < 4; i++) {
        s += a * noise(p);
        p = p * 2.03 + vec3(1.7, 9.2, 3.1);
        a *= 0.5;
      }
      return s;
    }

    void main() {
      vec3 N = normalize(vN);
      vec3 V = normalize(cameraPosition - vW);
      // silhouette falloff: bright when surface faces camera, soft at the edge
      float edge = pow(abs(dot(N, V)), 1.7);

      float h = vUv.y;                                // 1 at the light source, 0 at the floor
      float body = 0.16 + 0.84 * pow(h, 1.55);        // fades down the beam
      float topFade = 1.0 - smoothstep(0.93, 1.0, h); // soften where it leaves the lamp
      float bottom = smoothstep(0.0, 0.3, h);         // dissolve at the floor

      float n = fbm(vec3(vW.x * 0.6 + uSeed, vW.y * 0.42 - uTime * 0.085, vW.z * 0.6 + uSeed * 2.0));
      float rays = 0.62 + 0.38 * sin(vUv.x * 6.28318 * 6.0 + n * 5.2 + uTime * 0.14);

      float a = edge * body * topFade * bottom * (0.4 + 0.85 * n) * (0.62 + 0.38 * rays);
      // subtle warm core toward the centre
      a *= 0.75 + 0.25 * smoothstep(0.0, 0.3, n);
      gl_FragColor = vec4(uColor * a * uIntensity, 1.0);
    }
  `,
};

export const dustShader = {
  name: 'LumenDustMotes',
  uniforms: {
    uTime: { value: 0 },
    uMotion: { value: 1 },
    uPixelRatio: { value: 1 },
    uColor: { value: [1, 0.92, 0.8] },
    uIntensity: { value: 1 },
    uOpacity: { value: 1 },
    uCones: { value: [[0, 0, 0, 1], [0, 0, 0, 1], [0, 0, 0, 1], [0, 0, 0, 1]] },
  },
  vertexShader: /* glsl */ `
    attribute float aSeed;
    attribute float aSize;
    uniform float uTime;
    uniform float uMotion;
    uniform float uPixelRatio;
    uniform vec4 uCones[4];
    varying float vGlow;
    varying float vFade;
    varying float vSeed;

    void main() {
      vec3 p = position;
      float t = uTime * uMotion;
      // curl-like trig turbulence (two octaves of slow drift)
      p.x += sin(t * 0.21 + aSeed * 31.0) * 0.36 + sin(t * 0.11 + position.y * 2.1) * 0.16;
      p.y += sin(t * 0.17 + aSeed * 57.0) * 0.26 + sin(t * 0.09 + position.x * 1.7 + aSeed * 9.0) * 0.14;
      p.z += cos(t * 0.19 + aSeed * 43.0) * 0.30 + cos(t * 0.07 + position.y * 1.3) * 0.10;

      float glow = 0.0;
      for (int i = 0; i < 4; i++) {
        vec2 dxz = p.xz - uCones[i].xz;
        float radial = 1.0 - smoothstep(0.0, uCones[i].w, length(dxz));
        float vert = smoothstep(0.15, 1.2, p.y) * (1.0 - smoothstep(3.6, 6.6, p.y));
        glow = max(glow, radial * vert);
      }
      vGlow = glow;
      vSeed = aSeed;
      vFade = smoothstep(8.2, 4.4, length(p.xz)) * smoothstep(0.05, 0.7, p.y) * (1.0 - smoothstep(6.4, 8.4, p.y));

      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * mv;
      float tw = 0.66 + 0.34 * sin(t * 0.85 + aSeed * 40.0);
      gl_PointSize = clamp(aSize * uPixelRatio * (1.0 + glow * 0.9) * (11.5 / max(1.0, -mv.z)) * tw, 0.8, 10.0);
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform vec3 uColor;
    uniform float uIntensity;
    uniform float uOpacity;
    varying float vGlow;
    varying float vFade;
    varying float vSeed;

    void main() {
      vec2 q = gl_PointCoord - 0.5;
      float d = length(q);
      float a = smoothstep(0.5, 0.04, d);
      a *= a;
      vec3 col = mix(uColor * 0.72, vec3(1.0, 0.97, 0.9), clamp(vGlow * 0.55 + 0.15, 0.0, 1.0));
      float lum = (0.12 + 1.05 * vGlow) * a * vFade * uIntensity * uOpacity;
      gl_FragColor = vec4(col * lum, lum);
    }
  `,
};

export const burstShader = {
  name: 'LumenSparkBurst',
  uniforms: {
    uTime: { value: 0 },
    uStart: { value: -100 },
    uOrigin: { value: [0, 1.6, 0.4] },
    uPixelRatio: { value: 1 },
    uOpacity: { value: 1 },
  },
  vertexShader: /* glsl */ `
    attribute vec3 aVel;
    attribute float aSeed;
    attribute float aSize;
    uniform float uTime;
    uniform float uStart;
    uniform vec3 uOrigin;
    uniform float uPixelRatio;
    varying float vLife;
    varying float vSeed;

    void main() {
      float t = uTime - uStart;
      float life = 0.55 + 0.55 * fract(aSeed * 7.31);
      float k = clamp(t / life, 0.0, 1.0);
      vec3 p = uOrigin + aVel * t * (1.0 - 0.32 * k) + vec3(0.0, -0.62 * t * t, 0.0);
      p.x += sin(t * 9.0 + aSeed * 20.0) * 0.035;
      p.y += cos(t * 7.0 + aSeed * 13.0) * 0.035;
      vLife = (t < 0.0 || k >= 1.0) ? 0.0 : (1.0 - k) * (1.0 - k);
      vSeed = aSeed;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * mv;
      gl_PointSize = clamp(aSize * uPixelRatio * (0.45 + 0.85 * vLife) * (62.0 / max(1.0, -mv.z)), 2.0, 18.0);
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform float uOpacity;
    varying float vLife;
    varying float vSeed;
    void main() {
      if (vLife <= 0.001) discard;
      vec2 q = gl_PointCoord - 0.5;
      float d = length(q);
      float star = pow(smoothstep(0.5, 0.0, d), 2.4);
      float core = smoothstep(0.13, 0.0, d);
      float ax = smoothstep(0.5, 0.0, abs(q.x) * 9.0) * smoothstep(0.5, 0.0, abs(q.y) * 2.1);
      float ay = smoothstep(0.5, 0.0, abs(q.y) * 9.0) * smoothstep(0.5, 0.0, abs(q.x) * 2.1);
      float a = (star * 0.8 + core * 1.15 + (ax + ay) * 0.75) * vLife * uOpacity;
      vec3 tint = 0.5 + 0.5 * cos(6.28318 * (vSeed + vec3(0.0, 0.28, 0.56)));
      vec3 col = mix(vec3(1.0, 0.9, 0.72), tint, 0.5) * 2.4;
      gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
    }
  `,
};
