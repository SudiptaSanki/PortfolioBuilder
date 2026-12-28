import * as THREE from 'three';

// Iridescent rainbow diffraction shader for the exposed polycarbonate discs.
// Two coordinate spaces on purpose:
//   - vUv / vR rotates WITH the disc: radial grooves and the hub, so the silver
//     surface visibly spins.
//   - planar world coords (vW - vC) stay fixed in the room: the rainbow wedges,
//     prism sweep and glint read as light diffracted off the surface, so they
//     shimmer and sweep as the disc spins, tilts toward the pointer, or when the
//     sheen energy rises during a layout change.
// uSheen (-1..1) shifts the diffraction bands with pointer movement and layout
// motion; uEnergy (0..1.2) amplifies the rainbow while anything is moving.

const VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec2 vW;
  varying vec2 vC;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vW = wp.xy;
    vC = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xy;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uHue;
  uniform float uSheen;
  uniform float uEnergy;
  varying vec2 vUv;
  varying vec2 vW;
  varying vec2 vC;

  vec3 hsv2rgb(vec3 c) {
    vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
  }
  float hash21(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec2 uv = vUv * 2.0 - 1.0;
    float r = length(uv);
    if (r > 0.988) discard;              // round outer edge
    if (r < 0.060) discard;              // spindle hole
    float a = atan(uv.y, uv.x);

    // world-planar coordinate (does not rotate with the mesh)
    vec2 w = (vW - vC) / 0.60;
    float wr = length(w);
    float wa = atan(w.y, w.x);

    // silver surface with rotating grooves
    float groove = 0.5 + 0.5 * sin(r * 205.0 + sin(a * 3.0) * 0.7 + uTime * 0.55);
    float fine = 0.5 + 0.5 * sin(r * 540.0 - uTime * 1.1 + uSheen * 4.0);
    vec3 silver = vec3(0.80, 0.82, 0.86);
    vec3 col = silver * (0.58 + 0.27 * groove + 0.10 * fine);

    // transparent inner hub ring
    float hub = 1.0 - smoothstep(0.128, 0.170, r);
    vec3 hubCol = mix(vec3(0.34, 0.37, 0.42), silver, 0.30 + 0.34 * groove);
    col = mix(col, hubCol, hub * (1.0 - smoothstep(0.078, 0.105, r)));

    // diffraction window: strong across the data area, quiet at hub and rim
    float diff = smoothstep(0.150, 0.360, r) * (1.0 - smoothstep(0.905, 0.972, r));

    // rainbow wedges, fixed in the room, twisting with radius and sheen
    float phase = wa / 6.2831853 * 2.0 + wr * 1.35 + uHue + uSheen * 0.30
                + sin(uTime * 0.32 + uHue * 6.2831) * 0.05;
    vec3 rainbow = hsv2rgb(vec3(fract(phase), 0.58, 1.0));
    vec3 rainbow2 = hsv2rgb(vec3(fract(phase + 0.33 + wr * 0.5), 0.74, 1.0));

    // prism flash sweeping across the face
    float sweepPos = sin(uTime * 0.42 + uHue * 6.2831) * 0.52 + uSheen * 0.62;
    float sweep = exp(-pow((w.x * 0.70 + w.y * 0.52 - sweepPos) * 2.5, 2.0));

    // concentric spectral banding
    float band = 0.55 + 0.45 * sin(r * 25.0 + uSheen * 3.2 + uTime * 0.3);
    col = mix(col, rainbow, diff * (0.30 + 0.17 * band) * (1.0 + uEnergy * 0.55));
    col += rainbow2 * diff * sweep * (0.40 + 0.38 * uEnergy + 0.12 * uSheen);

    // secondary rainbow spokes (the bright "prism" arcs on a real CD)
    float spokes = pow(max(0.0, sin(wa * 3.0 + wr * 8.0 + uHue * 20.0 + uTime * 0.23 + uSheen * 2.0)), 8.0);
    col += rainbow * diff * spokes * 0.34;

    // outer rim catch light
    float rim = smoothstep(0.900, 0.978, r);
    col += vec3(0.90, 0.94, 1.0) * rim * 0.26;

    // rare sparkle glints
    vec2 cell = floor(w * 88.0);
    float sp = step(0.9925, hash21(cell + floor(uTime * 5.0)));
    col += rainbow * sp * diff * 0.65;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createDiscMaterial(hue = 0.5) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uHue: { value: hue },
      uSheen: { value: 0 },
      uEnergy: { value: 0.35 },
    },
    vertexShader: VERT,
    fragmentShader: FRAG,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
}
