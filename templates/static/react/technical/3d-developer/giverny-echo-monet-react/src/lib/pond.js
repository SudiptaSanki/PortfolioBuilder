// Giverny Echo — the live Three.js r170 pond.
// A full-bleed painterly water-lily pond: planar reflection of the sky and
// footbridge, ripple shader with pointer rings, drifting willow shadows,
// procedural lily pads and 3D blossom clusters, and four tweened hours of light.

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TIMES } from '../data/content.js';
import {
  mulberry32,
  makePadTexture,
  makePetalTexture,
  makePetalGeometry,
  makeFoliageTexture,
  makeWillowTexture,
} from './canvasTextures.js';

const WHITE = new THREE.Color(1, 1, 1);
const RAW_COLOR_KEYS = [
  'skyTop', 'skyMid', 'skyHorizon', 'sun', 'sunGlow', 'waterDeep', 'waterMid',
  'waterShallow', 'reflectionTint', 'glint', 'fog',
];
const LIN_COLOR_KEYS = [
  ...RAW_COLOR_KEYS, 'bridge', 'leaf', 'leafLight', 'pad', 'padDark', 'padLight',
  'blossom', 'blossomAlt', 'stamen',
];

function clamp(v, lo = 0, hi = 1) {
  return Math.max(lo, Math.min(hi, v));
}
function lerp(a, b, t) {
  return a + (b - a) * t;
}
function hexUnit(hex) {
  const n = parseInt(hex.slice(1), 16);
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}

// --------------------------------------------------------------- shaders
const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uSkyTop;
  uniform vec3 uSkyMid;
  uniform vec3 uSkyHorizon;
  uniform vec3 uSunColor;
  uniform vec3 uSunGlow;
  uniform vec3 uSunDir;
  uniform float uAmbient;
  uniform float uMist;
  varying vec3 vDir;

  float hash21(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm2(vec2 p) {
    return vnoise(p) * 0.62 + vnoise(p * 2.07 + 13.1) * 0.38;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    float az = atan(d.x, -d.z);

    vec3 col = mix(uSkyHorizon, uSkyMid, smoothstep(-0.01, 0.17, h));
    col = mix(col, uSkyTop, smoothstep(0.1, 0.56, h));

    // broad, horizontal impressionist cloud bands
    vec2 suv = vec2(az * 2.7 + uAmbient * 0.004, h * 8.2);
    float n1 = fbm2(suv + 3.7);
    float n2 = fbm2(suv * vec2(1.8, 1.3) + 12.4);
    float stroke = smoothstep(0.5, 0.74, n1);
    vec3 cloudLight = mix(uSkyMid, uSkyHorizon, 0.55 + 0.35 * sin(az * 3.0 + 0.6)) + uSunGlow * 0.06;
    float cloudBand = smoothstep(0.015, 0.2, h) * (1.0 - smoothstep(0.32, 0.62, h));
    col = mix(col, cloudLight, stroke * cloudBand * 0.3);
    col = mix(col, uSkyTop * 1.08 + uSkyMid * 0.1, smoothstep(0.56, 0.78, n2) * smoothstep(0.28, 0.62, h) * 0.17);

    // warm pearl along the horizon, heavier in mist
    col = mix(col, uSkyHorizon, exp(-max(h, 0.0) * 15.0) * 0.52 + uMist * 0.25);

    // low sun or moon: painted disc, halo and diffuse glow
    float ca = dot(d, normalize(uSunDir));
    float ang = acos(clamp(ca, -1.0, 1.0));
    float glow = exp(-ang * 6.2);
    float halo = exp(-ang * 20.0);
    col += uSunGlow * glow * 0.26 + uSunColor * halo * 0.22;
    float disc = smoothstep(0.064, 0.05, ang);
    col = mix(col, uSunColor * 1.04 + vec3(0.015), disc * 0.86);

    // fine paint streaks
    float streak = smoothstep(0.62, 0.84, fbm2(vec2(az * 6.5, h * 19.0 + uAmbient * 0.01)));
    col += (uSkyHorizon - uSkyMid) * streak * 0.08 * (1.0 - smoothstep(0.25, 0.6, h));

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

const WATER_VERT = /* glsl */ `
  uniform mat4 uTexMatrix;
  varying vec3 vWorld;
  varying vec4 vReflUv;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vReflUv = uTexMatrix * wp;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const WATER_FRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D tReflection;
  uniform float uTime;      // ripple clock
  uniform float uAmbient;   // wave / shadow clock (can be held still for quiet checks)
  uniform vec3 uSkyHorizon;
  uniform vec3 uWaterDeep;
  uniform vec3 uWaterMid;
  uniform vec3 uWaterShallow;
  uniform vec3 uReflectionTint;
  uniform vec3 uGlint;
  uniform vec3 uFogColor;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform float uFogDensity;
  uniform float uMist;
  uniform vec4 uRipples[8];
  varying vec3 vWorld;
  varying vec4 vReflUv;

  float hash21(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm2(vec2 p) {
    return vnoise(p) * 0.62 + vnoise(p * 2.07 + 13.1) * 0.38;
  }
  float waveH(vec2 q) {
    float a = fbm2(q * vec2(0.34, 0.72) + vec2(uAmbient * 0.04, -uAmbient * 0.025));
    float b = fbm2(q * vec2(1.0, 2.2) + vec2(-uAmbient * 0.07, uAmbient * 0.04) + 11.3);
    float c = sin(q.x * 0.7 + q.y * 0.9 + uAmbient * 0.5) * 0.5
            + sin(q.x * 1.8 - q.y * 0.65 - uAmbient * 0.66) * 0.24;
    return a * 0.55 + b * 0.32 + c * 0.16;
  }

  void main() {
    vec2 p = vWorld.xz;
    vec3 toCam = cameraPosition - vWorld;
    float distCam = length(toCam);
    vec3 V = normalize(toCam);

    // small-hand wave slope from two octaves of elongated noise
    vec2 e = vec2(0.12, 0.12);
    vec2 grad = vec2(
      waveH(p + vec2(e.x, 0.0)) - waveH(p - vec2(e.x, 0.0)),
      waveH(p + vec2(0.0, e.y)) - waveH(p - vec2(0.0, e.y))
    ) / (2.0 * e.x);
    grad *= mix(1.0, 0.34, smoothstep(7.0, 40.0, distCam));
    vec2 slope = grad * 0.62;

    // pointer ripples and slow ambient rings
    float rippleGlow = 0.0;
    for (int i = 0; i < 8; i++) {
      vec4 r = uRipples[i];
      if (r.w > 0.001) {
        float age = uTime - r.z;
        if (age >= 0.0 && age < 7.0) {
          vec2 dv = p - r.xy;
          float d = length(dv) + 0.0001;
          float front = age * 1.35 + 0.22;
          float env = exp(-d * 0.56) * exp(-age * 0.44) * smoothstep(0.0, 0.16, age);
          env *= smoothstep(8.5, 2.0, d);
          float phase = (d - front) * 12.5;
          float ring = sin(phase) * env * r.w;
          slope += normalize(dv) * cos(phase) * env * r.w * 0.52;
          rippleGlow += max(ring, 0.0) * 0.62 * r.w;
        }
      }
    }

    vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));

    // planar reflection, distorted by the live ripples
    vec2 ruv = vReflUv.xy / max(vReflUv.w, 0.0001);
    ruv += slope * (0.085 + 0.07 * smoothstep(3.0, 26.0, distCam));
    ruv = clamp(ruv, vec2(0.002), vec2(0.998));
    vec3 refl = texture2D(tReflection, ruv).rgb;

    // water body: deep indigo with broad horizontal brush marks
    float strokeN = fbm2(vec2(p.x * 0.5 + uAmbient * 0.022, p.y * 2.3));
    float strokeMask = smoothstep(0.5, 0.78, strokeN);
    vec3 waterCol = mix(uWaterDeep, uWaterMid, 0.42 + 0.24 * strokeN);
    waterCol = mix(waterCol, uWaterShallow * 0.92 + uWaterMid * 0.2, strokeMask * 0.3);
    waterCol = mix(waterCol, uWaterShallow * 0.78 + uReflectionTint * 0.22, smoothstep(0.76, 0.92, strokeN) * 0.2);

    // break the reflected sky into painterly dabs
    float dabN = fbm2(vec2(p.x * 0.86 + uAmbient * 0.02, p.y * 3.5));
    refl = mix(refl, refl * (0.86 + 0.30 * dabN) + uReflectionTint * 0.055, 0.55);
    refl = mix(refl, uReflectionTint * 0.92, 0.09 + uMist * 0.2);

    float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.15);
    float reflMix = clamp(mix(0.34, 0.93, fres) + 0.04, 0.0, 1.0);
    vec3 col = mix(waterCol, refl, reflMix);

    // horizontal streaks: broken reflection / wind ripples
    float streak = smoothstep(0.6, 0.82, fbm2(vec2(p.x * 0.68, p.y * 4.8) + vec2(uAmbient * 0.028, 0.0)));
    col = mix(col, uReflectionTint * 1.02 + uGlint * 0.12, streak * 0.13 * smoothstep(1.5, 10.0, distCam));

    // sun glitter, broken into grains
    vec3 R = reflect(-V, N);
    float sd = max(dot(R, normalize(uSunDir)), 0.0);
    float spec = pow(sd, 110.0) * 1.3 + pow(sd, 14.0) * 0.13;
    float sparkleN = smoothstep(0.58, 0.83, fbm2(vec2(p.x * 2.2 + uAmbient * 0.13, p.y * 4.9)));
    spec *= 0.5 + sparkleN * 0.75;
    col += uSunColor * spec;

    // slow willow shadows drifting over the surface
    float shadeN = fbm2(p * vec2(0.2, 0.36) + vec2(uAmbient * 0.04, 0.0) + 3.1);
    float shade = smoothstep(0.5, 0.74, shadeN);
    col = mix(col, col * vec3(0.84, 0.92, 0.9), shade * 0.44);

    // cooler corners under the near trees
    float leftShade = smoothstep(7.5, 2.0, length(p - vec2(-6.8, 3.6))) * 0.2;
    float rightShade = smoothstep(8.0, 2.4, length(p - vec2(7.2, 1.4))) * 0.17;
    col *= 1.0 - leftShade - rightShade;

    // warm highlight on the ripple crests
    col += (uGlint * 0.82 + uSkyHorizon * 0.2) * rippleGlow;
    col = mix(col, uGlint, clamp(rippleGlow * 0.55, 0.0, 0.38));

    // mist and distance fade into the horizon
    float fogF = 1.0 - exp(-pow(distCam * uFogDensity, 2.0));
    vec3 fogCol = mix(uFogColor, uSkyHorizon, 0.34 + uMist * 0.25);
    col = mix(col, fogCol, clamp(fogF, 0.0, 1.0) * (0.86 + uMist * 0.35));
    col = mix(col, uFogColor, uMist * 0.08);

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

const POLLEN_VERT = /* glsl */ `
  attribute float aPhase;
  uniform float uAmbient;
  uniform float uSize;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.x += sin(uAmbient * 0.13 + aPhase * 6.283) * 0.65;
    p.y += sin(uAmbient * 0.17 + aPhase * 11.3) * 0.22;
    p.z += cos(uAmbient * 0.11 + aPhase * 8.7) * 0.5;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.55 + 0.45 * sin(uAmbient * 0.6 + aPhase * 34.0);
    vAlpha = 0.28 + 0.5 * twinkle;
    gl_PointSize = uSize * (0.55 + fract(aPhase * 17.0) * 1.5) * (8.0 / max(-mv.z, 1.0));
  }
`;
const POLLEN_FRAG = /* glsl */ `
  precision highp float;
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float a = smoothstep(0.5, 0.08, length(uv));
    gl_FragColor = vec4(uColor, a * vAlpha);
  }
`;

// -------------------------------------------------------------- palette prep
function prepPalette(def) {
  const raw = {};
  const lin = {};
  for (const key of RAW_COLOR_KEYS) raw[key] = hexUnit(def[key]);
  for (const key of LIN_COLOR_KEYS) lin[key] = new THREE.Color(def[key]);

  lin.leafMix = lin.leaf.clone().lerp(lin.leafLight, 0.42);
  lin.willow = lin.leaf.clone().lerp(lin.leafLight, 0.52);
  lin.skyLeaf = lin.leafLight.clone().lerp(lin.skyHorizon, 0.32);
  lin.deepLeaf = lin.leaf.clone().lerp(lin.waterDeep, 0.35);

  // pad and petal textures are painted light neutral stock; material colour
  // multiplies them, so keep these tints fairly pale.
  const padMix = [0.2, 0.5, 0.82, 0.05, 0.68];
  const padWhite = [0.68, 0.74, 0.8, 0.6, 0.76];
  const padTints = padMix.map((t, i) => lin.pad.clone().lerp(lin.padLight, t).lerp(WHITE, padWhite[i]));
  const blossomTints = [
    lin.blossom.clone().lerp(WHITE, 0.66),
    lin.blossomAlt.clone().lerp(WHITE, 0.72),
    lin.blossom.clone().lerp(lin.glint, 0.3).lerp(WHITE, 0.68),
  ];

  return {
    def,
    raw,
    lin,
    sunDir: new THREE.Vector3(...def.sunDir).normalize(),
    fogDensity: def.fogDensity,
    mist: def.mist,
    key: def.key,
    padTints,
    blossomTints,
    keyI: def.key === 'noon' ? 2.15 : def.key === 'mist' ? 1.2 : def.key === 'dusk' ? 1.35 : 1.65,
    hemiI: def.key === 'noon' ? 1.6 : def.key === 'mist' ? 1.55 : 1.35,
    fillI: def.key === 'dusk' ? 0.38 : 0.5,
  };
}

// ---------------------------------------------------------------- lifecycle
export function createPondStage({ mount, initialTime = 'dawn', onReady, onContextLost, onContextRestored }) {
  const initialDef = TIMES[initialTime] || TIMES.dawn;
  const canvas = document.createElement('canvas');
  canvas.className = 'pond-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  mount.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
    stencil: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setClearColor(0x101b29, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xb2a7c0, initialDef.fogDensity);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 420);

  const reducedMotion =
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 1;
  let height = 1;
  let dpr = 1;
  let disposed = false;
  let contextLost = false;
  let quiet = false;
  let scrollShift = 0;
  let ready = false;
  let frames = 0;
  let raf = 0;
  let inView = true;
  let lastNow = 0;
  let clock = 0; // ripple clock (seconds)
  let ambient = 0; // wave / sky / willow clock
  let nextAutoRipple = 1.6;

  let fromP = prepPalette(initialDef);
  let toP = fromP;
  let transT = 1;
  let currentTimeKey = initialDef.key;

  // ------------------------------------------------------------ sky
  const skyUniforms = {
    uSkyTop: { value: fromP.raw.skyTop.clone() },
    uSkyMid: { value: fromP.raw.skyMid.clone() },
    uSkyHorizon: { value: fromP.raw.skyHorizon.clone() },
    uSunColor: { value: fromP.raw.sun.clone() },
    uSunGlow: { value: fromP.raw.sunGlow.clone() },
    uSunDir: { value: fromP.sunDir.clone() },
    uAmbient: { value: 0 },
    uMist: { value: fromP.mist },
  };
  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(160, 48, 28), skyMat);
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);

  // ------------------------------------------------------- planar reflection
  const reflectTarget = new THREE.WebGLRenderTarget(512, 512, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: true,
    stencilBuffer: false,
    generateMipmaps: false,
  });
  reflectTarget.texture.colorSpace = THREE.NoColorSpace;
  const texMatrix = new THREE.Matrix4();
  const mirrorCam = new THREE.PerspectiveCamera();
  const _camPos = new THREE.Vector3();
  const _rotMat = new THREE.Matrix4();
  const _lookAt = new THREE.Vector3();

  const rippleVecs = Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, -999, 0));
  let rippleCursor = 0;
  let rippleSerial = 0;

  // ------------------------------------------------------------ water
  const waterUniforms = {
    tReflection: { value: reflectTarget.texture },
    uTexMatrix: { value: texMatrix },
    uTime: { value: 0 },
    uAmbient: { value: 0 },
    uSkyHorizon: { value: fromP.raw.skyHorizon.clone() },
    uWaterDeep: { value: fromP.raw.waterDeep.clone() },
    uWaterMid: { value: fromP.raw.waterMid.clone() },
    uWaterShallow: { value: fromP.raw.waterShallow.clone() },
    uReflectionTint: { value: fromP.raw.reflectionTint.clone() },
    uGlint: { value: fromP.raw.glint.clone() },
    uFogColor: { value: fromP.raw.fog.clone() },
    uSunColor: { value: fromP.raw.sun.clone() },
    uSunDir: { value: fromP.sunDir.clone() },
    uFogDensity: { value: fromP.fogDensity },
    uMist: { value: fromP.mist },
    uRipples: { value: rippleVecs },
  };
  const waterMat = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    vertexShader: WATER_VERT,
    fragmentShader: WATER_FRAG,
  });
  const waterGeo = new THREE.PlaneGeometry(360, 360);
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, 0, -80);
  water.frustumCulled = false;
  scene.add(water);

  // --------------------------------------------------------------- lights
  const hemi = new THREE.HemisphereLight(0xffffff, 0x223344, 1.4);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
  keyLight.target.position.set(0, 0, -2);
  scene.add(keyLight, keyLight.target);
  const fillLight = new THREE.DirectionalLight(0x9fb4d8, 0.5);
  fillLight.position.set(-4, 6, 7);
  scene.add(fillLight);

  // --------------------------------------------------------------- bridge
  const bridgeMat = new THREE.MeshBasicMaterial({ color: 0x213b45, fog: true });
  const bridgeGroup = new THREE.Group();
  {
    const deckCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-3.6, 0.08, 0),
      new THREE.Vector3(0, 2.55, 0),
      new THREE.Vector3(3.6, 0.08, 0)
    );
    const railCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-3.42, 0.8, 0),
      new THREE.Vector3(0, 3.16, 0),
      new THREE.Vector3(3.42, 0.8, 0)
    );
    const deck = new THREE.Mesh(new THREE.TubeGeometry(deckCurve, 40, 0.16, 6, false), bridgeMat);
    const rail = new THREE.Mesh(new THREE.TubeGeometry(railCurve, 36, 0.065, 5, false), bridgeMat);
    bridgeGroup.add(deck, rail);
    const up = new THREE.Vector3(0, 1, 0);
    const postGeo = new THREE.CylinderGeometry(0.058, 0.068, 1, 5, 1);
    for (let i = 0; i < 10; i++) {
      const t = 0.07 + (i / 9) * 0.86;
      const a = deckCurve.getPoint(t);
      const b = railCurve.getPoint(t);
      const dir = new THREE.Vector3().subVectors(b, a);
      const len = dir.length();
      const post = new THREE.Mesh(postGeo, bridgeMat);
      post.position.copy(a).add(b).multiplyScalar(0.5);
      post.scale.y = len;
      post.quaternion.setFromUnitVectors(up, dir.normalize());
      bridgeGroup.add(post);
    }
    bridgeGroup.position.set(-6.4, 0, -14.2);
    scene.add(bridgeGroup);
  }

  // --------------------------------------------------------- distant bank
  const foliageTexA = makeFoliageTexture(7);
  const foliageTexB = makeFoliageTexture(19);
  const bankGroup = new THREE.Group();
  const bankMaterials = [];
  {
    const layout = [
      { p: [-12.2, 3.8, -19], s: [10.5, 5.8], role: 'leaf', tex: 0, o: 0.96 },
      { p: [-7.4, 2.35, -16.8], s: [6.8, 3.5], role: 'leafMix', tex: 1, o: 0.92 },
      { p: [-2.9, 3.0, -19], s: [8.6, 4.8], role: 'leaf', tex: 0, o: 0.95 },
      { p: [2.3, 1.75, -22], s: [9.4, 3.6], role: 'deepLeaf', tex: 1, o: 0.86 },
      { p: [8.3, 3.2, -20.5], s: [9.2, 4.9], role: 'leaf', tex: 0, o: 0.94 },
      { p: [13.4, 2.6, -24], s: [8.4, 4.1], role: 'leafMix', tex: 1, o: 0.9 },
      { p: [5.2, 1.55, -24], s: [6.0, 2.8], role: 'skyLeaf', tex: 0, o: 0.8 },
      { p: [-12.6, 1.7, -25], s: [7.2, 3.2], role: 'deepLeaf', tex: 1, o: 0.85 },
    ];
    layout.forEach((it, i) => {
      const mat = new THREE.SpriteMaterial({
        map: it.tex ? foliageTexB : foliageTexA,
        transparent: true,
        depthWrite: false,
        fog: true,
        opacity: it.o,
      });
      mat.userData.role = it.role;
      bankMaterials.push(mat);
      const sp = new THREE.Sprite(mat);
      sp.position.set(...it.p);
      sp.scale.set(it.s[0], it.s[1], 1);
      sp.renderOrder = 2 + (i % 3);
      bankGroup.add(sp);
    });
    scene.add(bankGroup);
  }

  // ------------------------------------------------------ floating lilies
  const padTextures = [1, 2, 3, 4, 5].map((s) => makePadTexture(s * 37 + 11));
  const padMats = padTextures.map(
    (tex) =>
      new THREE.MeshStandardMaterial({
        map: tex,
        transparent: true,
        alphaTest: 0.3,
        side: THREE.DoubleSide,
        roughness: 0.82,
        metalness: 0,
        color: 0xffffff,
      })
  );
  const petalTexture = makePetalTexture();
  const petalMats = [0, 1, 2].map(
    () =>
      new THREE.MeshStandardMaterial({
        map: petalTexture,
        side: THREE.DoubleSide,
        roughness: 0.78,
        metalness: 0,
        color: 0xffffff,
        emissive: new THREE.Color(0x6d4952),
        emissiveIntensity: 0.06,
      })
  );
  const stamenMat = new THREE.MeshStandardMaterial({
    color: 0xf0c66a,
    roughness: 0.72,
    metalness: 0,
    emissive: 0x7a5a22,
    emissiveIntensity: 0.25,
  });

  const padGeo = new THREE.PlaneGeometry(1.12, 1.12);
  const petalGeo = makePetalGeometry();
  const centerGeo = new THREE.SphereGeometry(0.11, 12, 8);
  const floatingGroup = new THREE.Group();
  const floatingItems = [];
  const padMeshes = [];
  const blossomGroups = [];
  {
    const R = mulberry32(4173);
    const clusters = [
      { x: 3.0, z: 2.6, n: 5, rx: 1.7, rz: 1.15, s: [0.82, 1.22] },
      { x: -2.7, z: 0.9, n: 4, rx: 1.6, rz: 1.0, s: [0.7, 1.08] },
      { x: 3.4, z: -2.3, n: 4, rx: 1.7, rz: 1.1, s: [0.6, 0.96] },
      { x: -4.8, z: 3.15, n: 3, rx: 1.35, rz: 0.9, s: [0.9, 1.22] },
      { x: 0.3, z: -6.2, n: 4, rx: 1.9, rz: 1.1, s: [0.48, 0.76] },
      { x: -1.5, z: -3.5, n: 3, rx: 1.4, rz: 0.9, s: [0.52, 0.82] },
      { x: 5.6, z: -7.4, n: 3, rx: 1.6, rz: 1.0, s: [0.42, 0.66] },
      { x: 0.9, z: 4.15, n: 3, rx: 1.3, rz: 0.75, s: [0.76, 1.04] },
      { x: -2.6, z: 4.3, n: 2, rx: 1.1, rz: 0.7, s: [0.8, 1.08] },
      { x: 6.2, z: 0.2, n: 3, rx: 1.3, rz: 0.9, s: [0.62, 0.9] },
    ];

    let padIdx = 0;
    let blossomCount = 0;

    const makeBlossom = (px, pz, scale, yBase) => {
      const geos = [];
      const outer = 7;
      const inner = 5;
      const addRing = (n, layer, baseR, scl, cupBase) => {
        for (let i = 0; i < n; i++) {
          const angle = (i / n) * Math.PI * 2 + (layer ? 0.38 : 0) + R() * 0.28;
          const cup = cupBase + R() * 0.18;
          const mat4 = new THREE.Matrix4();
          const quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2 + cup, angle, (R() - 0.5) * 0.22, 'YXZ'));
          const sc = new THREE.Vector3(scl, scl * (0.9 + R() * 0.2), scl);
          const offset = new THREE.Vector3(Math.cos(angle) * baseR, layer ? 0.04 : 0.015, -Math.sin(angle) * baseR);
          mat4.compose(offset, quat, sc);
          geos.push(petalGeo.clone().applyMatrix4(mat4));
        }
      };
      addRing(outer, 0, 0.07, 1.0, 0.16);
      addRing(inner, 1, 0.025, 0.64, 0.52);
      const merged = mergeGeometries(geos, false);
      geos.forEach((g) => g.dispose());
      const matIdx = blossomCount % 3;
      const petals = new THREE.Mesh(merged, petalMats[matIdx]);
      petals.frustumCulled = false;
      const center = new THREE.Mesh(centerGeo, stamenMat);
      center.scale.set(1, 0.55, 1);
      center.position.y = 0.075;
      const group = new THREE.Group();
      group.add(petals, center);
      group.position.set(px, yBase, pz);
      group.scale.setScalar(scale);
      group.rotation.y = R() * Math.PI * 2;
      floatingGroup.add(group);
      const item = {
        obj: group,
        kind: 'blossom',
        baseX: px,
        baseZ: pz,
        baseY: yBase,
        baseScale: scale,
        mobX: px * 0.43 + 0.22,
        mobZ: pz * 0.84 - 0.2,
        mobScale: scale * 0.78,
        phase: R() * Math.PI * 2,
        rotY: group.rotation.y,
      };
      group.userData.item = item;
      floatingItems.push(item);
      blossomGroups.push(group);
      blossomCount++;
    };

    clusters.forEach((cl) => {
      for (let i = 0; i < cl.n; i++) {
        const x = THREE.MathUtils.clamp(cl.x + (R() - 0.5) * cl.rx * 2, -6.6, 6.9);
        const z = THREE.MathUtils.clamp(cl.z + (R() - 0.5) * cl.rz * 2, -9.2, 4.8);
        const scale = lerp(cl.s[0], cl.s[1], R());
        const y = 0.028 + padIdx * 0.0005;
        const mat = padMats[padIdx % padMats.length];
        const pad = new THREE.Mesh(padGeo, mat);
        pad.rotation.order = 'YXZ';
        pad.position.set(x, y, z);
        pad.scale.set(scale * (0.92 + R() * 0.16), scale, scale);
        pad.rotation.x = -Math.PI / 2;
        pad.rotation.z = R() * Math.PI * 2;
        pad.frustumCulled = false;
        floatingGroup.add(pad);
        const item = {
          obj: pad,
          kind: 'pad',
          baseX: x,
          baseZ: z,
          baseY: y,
          baseScale: scale,
          mobX: x * 0.43 + 0.22,
          mobZ: z * 0.84 - 0.2,
          mobScale: scale * 0.76,
          phase: R() * Math.PI * 2,
          yaw0: pad.rotation.z,
        };
        pad.userData.item = item;
        floatingItems.push(item);
        padMeshes.push(pad);
        padIdx++;

        if (R() < 0.36 && blossomCount < 17) {
          const bx = x + (R() - 0.45) * 0.5 * scale;
          const bz = z - (0.08 + R() * 0.25) * scale;
          const bScale = scale * (0.33 + R() * 0.09);
          makeBlossom(bx, bz, bScale, 0.076);
        }
      }
    });
    // guarantee a few blossoms on the right foreground cluster
    if (blossomCount < 14) makeBlossom(3.25, 2.25, 0.42, 0.076);
    scene.add(floatingGroup);
  }

  // ---------------------------------------------------------------- willows
  const willowTexA = makeWillowTexture(21, 0);
  const willowTexB = makeWillowTexture(53, 1);
  const willowGroup = new THREE.Group();
  const willowMats = [];
  const willowMeshes = [];
  {
    const geo = new THREE.PlaneGeometry(5.0, 6.2);
    [
      { pos: [-4.7, 1.85, 5.6], rot: 0.07, tex: 0, phase: 0.4, side: -1 },
      { pos: [4.8, 1.75, 5.2], rot: -0.085, tex: 1, phase: 2.1, side: 1 },
    ].forEach((w) => {
      const mat = new THREE.MeshBasicMaterial({
        map: w.tex ? willowTexB : willowTexA,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        opacity: 0.94,
        toneMapped: false,
        fog: false,
      });
      willowMats.push(mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...w.pos);
      mesh.rotation.z = w.rot;
      mesh.renderOrder = 5;
      mesh.userData = {
        baseX: w.pos[0],
        baseY: w.pos[1],
        baseZ: w.pos[2],
        baseRot: w.rot,
        phase: w.phase,
        side: w.side,
        mobX: w.side * 2.55,
        mobY: 2.7,
        mobZ: w.side < 0 ? 4.3 : 4.0,
        mobScale: 0.86,
      };
      willowGroup.add(mesh);
      willowMeshes.push(mesh);
    });
    scene.add(willowGroup);
  }

  // -------------------------------------------------------------- particles
  let pollen;
  const pollenUniforms = {
    uAmbient: { value: 0 },
    uSize: { value: 15 },
    uColor: { value: new THREE.Color(1, 1, 1) },
  };
  {
    const R = mulberry32(8801);
    const N = 150;
    const positions = new Float32Array(N * 3);
    const phases = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      positions[i * 3] = (R() - 0.5) * 19;
      positions[i * 3 + 1] = 0.35 + R() * 4.6;
      positions[i * 3 + 2] = -11 + R() * 18.5;
      phases[i] = R();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: pollenUniforms,
      vertexShader: POLLEN_VERT,
      fragmentShader: POLLEN_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    pollen = new THREE.Points(geo, mat);
    pollen.frustumCulled = false;
    pollen.renderOrder = 7;
    scene.add(pollen);
  }

  // ------------------------------------------------------------- palette
  const _whiteVec = new THREE.Vector3(1, 1, 1);
  function applyFromTo(A, B, e) {
    const mixRaw = (a, b) => a.lerpVectors(A.raw[b], B.raw[b], e);
    skyUniforms.uSkyTop.value.lerpVectors(A.raw.skyTop, B.raw.skyTop, e);
    skyUniforms.uSkyMid.value.lerpVectors(A.raw.skyMid, B.raw.skyMid, e);
    skyUniforms.uSkyHorizon.value.lerpVectors(A.raw.skyHorizon, B.raw.skyHorizon, e);
    skyUniforms.uSunColor.value.lerpVectors(A.raw.sun, B.raw.sun, e);
    skyUniforms.uSunGlow.value.lerpVectors(A.raw.sunGlow, B.raw.sunGlow, e);
    skyUniforms.uSunDir.value.lerpVectors(A.sunDir, B.sunDir, e).normalize();
    skyUniforms.uMist.value = lerp(A.mist, B.mist, e);

    waterUniforms.uSkyHorizon.value.lerpVectors(A.raw.skyHorizon, B.raw.skyHorizon, e);
    waterUniforms.uWaterDeep.value.lerpVectors(A.raw.waterDeep, B.raw.waterDeep, e);
    waterUniforms.uWaterMid.value.lerpVectors(A.raw.waterMid, B.raw.waterMid, e);
    waterUniforms.uWaterShallow.value.lerpVectors(A.raw.waterShallow, B.raw.waterShallow, e);
    waterUniforms.uReflectionTint.value.lerpVectors(A.raw.reflectionTint, B.raw.reflectionTint, e);
    waterUniforms.uGlint.value.lerpVectors(A.raw.glint, B.raw.glint, e);
    waterUniforms.uFogColor.value.lerpVectors(A.raw.fog, B.raw.fog, e);
    waterUniforms.uSunColor.value.lerpVectors(A.raw.sun, B.raw.sun, e);
    waterUniforms.uSunDir.value.copy(skyUniforms.uSunDir.value);
    waterUniforms.uFogDensity.value = lerp(A.fogDensity, B.fogDensity, e);
    waterUniforms.uMist.value = lerp(A.mist, B.mist, e);

    hemi.color.lerpColors(A.lin.skyHorizon, B.lin.skyHorizon, e);
    hemi.groundColor.lerpColors(A.lin.waterDeep, B.lin.waterDeep, e);
    hemi.intensity = lerp(A.hemiI, B.hemiI, e);
    keyLight.color.lerpColors(A.lin.sun, B.lin.sun, e);
    keyLight.intensity = lerp(A.keyI, B.keyI, e);
    keyLight.position.copy(skyUniforms.uSunDir.value).multiplyScalar(42).add(keyLight.target.position);
    fillLight.color.lerpColors(A.lin.skyMid, B.lin.skyMid, e);
    fillLight.intensity = lerp(A.fillI, B.fillI, e);

    scene.fog.color.lerpColors(A.lin.fog, B.lin.fog, e);
    scene.fog.density = lerp(A.fogDensity, B.fogDensity, e) * 1.05;
    bridgeMat.color.lerpColors(A.lin.bridge, B.lin.bridge, e);
    bankMaterials.forEach((m) => {
      const role = m.userData.role;
      m.color.lerpColors(A.lin[role], B.lin[role], e);
    });
    padMats.forEach((m, i) => {
      m.color.lerpColors(A.padTints[i], B.padTints[i], e);
      m.emissive.lerpColors(A.lin.pad, B.lin.pad, e);
      m.emissiveIntensity = lerp(0.06, 0.1, e);
    });
    petalMats.forEach((m, i) => {
      m.color.lerpColors(A.blossomTints[i], B.blossomTints[i], e);
      m.emissive.lerpColors(A.lin.blossom, B.lin.blossom, e);
      m.emissiveIntensity = lerp(0.06, 0.1, e);
    });
    stamenMat.color.lerpColors(A.lin.stamen, B.lin.stamen, e);
    willowMats.forEach((m) => m.color.lerpColors(A.lin.willow, B.lin.willow, e));
    const pa = A.raw.glint;
    const pb = B.raw.glint;
    pollenUniforms.uColor.value.setRGB(
      lerp(lerp(pa.x, pb.x, e), 1, 0.25),
      lerp(lerp(pa.y, pb.y, e), 1, 0.25),
      lerp(lerp(pa.z, pb.z, e), 1, 0.25)
    );
    renderer.setClearColor(scene.fog.color, 1);
  }

  // ------------------------------------------------------------- reflection
  const hideInReflection = [water, floatingGroup, willowGroup];
  if (pollen) hideInReflection.push(pollen);

  function renderReflection() {
    camera.updateMatrixWorld();
    // main camera world position and a point straight ahead
    _camPos.setFromMatrixPosition(camera.matrixWorld);
    _rotMat.extractRotation(camera.matrixWorld);
    const forward = _lookAt.set(0, 0, -1).applyMatrix4(_rotMat).add(_camPos);

    mirrorCam.position.set(_camPos.x, -_camPos.y, _camPos.z);
    mirrorCam.up.set(0, -1, 0);
    mirrorCam.lookAt(forward.x, -forward.y, forward.z);
    mirrorCam.fov = camera.fov;
    mirrorCam.aspect = camera.aspect;
    mirrorCam.near = camera.near;
    mirrorCam.far = camera.far;
    mirrorCam.updateProjectionMatrix();
    mirrorCam.updateMatrixWorld();

    texMatrix.set(
      0.5, 0.0, 0.0, 0.5,
      0.0, 0.5, 0.0, 0.5,
      0.0, 0.0, 0.5, 0.5,
      0.0, 0.0, 0.0, 1.0
    );
    texMatrix.multiply(mirrorCam.projectionMatrix).multiply(mirrorCam.matrixWorldInverse);

    const vis = hideInReflection.map((o) => o.visible);
    hideInReflection.forEach((o) => {
      o.visible = false;
    });
    renderer.setRenderTarget(reflectTarget);
    renderer.clear();
    renderer.render(scene, mirrorCam);
    renderer.setRenderTarget(null);
    hideInReflection.forEach((o, i) => {
      o.visible = vis[i];
    });
  }

  // ----------------------------------------------------------- camera layout
  const layoutState = { mode: 'desktop', baseY: 3.1, lookY: 0.18, lookZ: -4.2 };

  function layoutCamera() {
    const aspect = width / height;
    camera.aspect = aspect;
    let mode = 'desktop';
    if (aspect < 0.8) {
      mode = 'portrait';
      camera.fov = 49;
      camera.position.set(0, 3.5, 12.0);
      camera.lookAt(0, 0.25, -4.4);
    } else if (height < 520) {
      mode = 'landscape';
      camera.fov = 46;
      camera.position.set(0, 3.3, 11.8);
      camera.lookAt(0, 0.68, -4.4);
    } else if (aspect < 1.2) {
      mode = 'tablet';
      camera.fov = 47;
      camera.position.set(0, 3.35, 11.6);
      camera.lookAt(0, 0.28, -4.3);
    } else {
      mode = 'desktop';
      camera.fov = 42;
      camera.position.set(0, 3.1, 11.0);
      camera.lookAt(0, 0.18, -4.2);
    }
    camera.updateProjectionMatrix();
    layoutState.mode = mode;
    layoutState.baseY = camera.position.y;
    layoutState.lookY = mode === 'portrait' ? 0.25 : mode === 'landscape' ? 0.68 : mode === 'tablet' ? 0.28 : 0.18;
    layoutState.lookZ = mode === 'portrait' ? -4.4 : mode === 'landscape' ? -4.4 : mode === 'tablet' ? -4.3 : -4.2;

    // responsive composition
    if (mode === 'portrait') {
      bridgeGroup.position.set(1.9, 0, -14.4);
      bridgeGroup.scale.setScalar(0.8);
      floatingItems.forEach((it) => {
        it.obj.position.x = it.mobX;
        it.obj.position.z = it.mobZ;
        it.obj.scale.setScalar(it.mobScale);
      });
      willowMeshes.forEach((mesh) => {
        const d = mesh.userData;
        mesh.position.set(d.mobX, d.mobY, d.mobZ);
        mesh.scale.setScalar(d.mobScale);
      });
      pollenUniforms.uSize.value = 16 * dpr;
    } else {
      bridgeGroup.position.set(mode === 'landscape' ? -5.2 : -6.4, 0, -14.2);
      bridgeGroup.scale.setScalar(mode === 'landscape' ? 0.9 : 1.0);
      floatingItems.forEach((it) => {
        it.obj.position.x = it.baseX;
        it.obj.position.z = it.baseZ;
        it.obj.scale.setScalar(it.baseScale);
      });
      willowMeshes.forEach((mesh) => {
        const d = mesh.userData;
        mesh.position.set(d.baseX, d.baseY, d.baseZ);
        mesh.scale.setScalar(1);
      });
      pollenUniforms.uSize.value = (mode === 'landscape' ? 13 : 15) * dpr;
    }
  }

  function resize() {
    const w = Math.max(1, Math.round(mount.clientWidth || window.innerWidth));
    const h = Math.max(1, Math.round(mount.clientHeight || window.innerHeight));
    width = w;
    height = h;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    const rw = Math.max(64, Math.round(w * dpr * 0.52));
    const rh = Math.max(64, Math.round(h * dpr * 0.52));
    if (reflectTarget.width !== rw || reflectTarget.height !== rh) reflectTarget.setSize(rw, rh);
    layoutCamera();
    renderNow();
  }

  // ---------------------------------------------------------------- ripples
  const raycaster = new THREE.Raycaster();
  const _ndc = new THREE.Vector2();
  function pushRipple(x, z, strength = 1) {
    const slot = rippleCursor % 8;
    rippleCursor++;
    rippleVecs[slot].set(x, z, clock, strength);
    rippleSerial++;
  }

  function addRippleAt(clientX, clientY, strength = 1) {
    if (reducedMotion || contextLost || disposed) return false;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    _ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    camera.updateMatrixWorld();
    raycaster.setFromCamera(_ndc, camera);
    const o = raycaster.ray.origin;
    const d = raycaster.ray.direction;
    if (Math.abs(d.y) < 1e-5) return false;
    const t = -o.y / d.y;
    if (t <= 0 || t > 120) return false;
    const x = o.x + d.x * t;
    const z = o.z + d.z * t;
    if (Math.abs(x) > 40 || z > 40 || z < -90) return false;
    pushRipple(x, z, strength);
    return true;
  }

  // pointer interaction
  let lastPointerT = -999;
  let lastPointerX = -999;
  let lastPointerY = -999;
  let lastPointerType = 'mouse';
  function onPointerMove(ev) {
    if (ev.pointerType === 'touch') return;
    const now = performance.now();
    const dist = Math.hypot(ev.clientX - lastPointerX, ev.clientY - lastPointerY);
    if (now - lastPointerT < 105 || dist < 24) return;
    lastPointerT = now;
    lastPointerX = ev.clientX;
    lastPointerY = ev.clientY;
    lastPointerType = ev.pointerType || 'mouse';
    addRippleAt(ev.clientX, ev.clientY, 0.78);
  }
  function onPointerDown(ev) {
    lastPointerT = performance.now();
    lastPointerX = ev.clientX;
    lastPointerY = ev.clientY;
    addRippleAt(ev.clientX, ev.clientY, 1.15);
  }
  mount.addEventListener('pointermove', onPointerMove, { passive: true });
  mount.addEventListener('pointerdown', onPointerDown, { passive: true });

  // ---------------------------------------------------------------- frame loop
  const _timers = [];
  function updateFloating(t) {
    const quietT = quiet ? 0 : t;
    floatingItems.forEach((it) => {
      if (it.kind === 'pad') {
        const bob = Math.sin(quietT * 0.62 + it.phase) * 0.012 + Math.sin(quietT * 0.33 + it.phase * 1.7) * 0.008;
        it.obj.position.y = it.baseY + bob;
        it.obj.rotation.x = -Math.PI / 2 + Math.sin(quietT * 0.45 + it.phase) * 0.026;
        it.obj.rotation.z = it.yaw0 + Math.sin(quietT * 0.2 + it.phase) * 0.035;
      } else {
        const bob = Math.sin(quietT * 0.7 + it.phase) * 0.012;
        it.obj.position.y = it.baseY + bob;
        it.obj.rotation.y = it.rotY + Math.sin(quietT * 0.18 + it.phase) * 0.06;
      }
    });
    willowMeshes.forEach((mesh) => {
      const d = mesh.userData;
      mesh.position.x = (layoutState.mode === 'portrait' ? d.mobX : d.baseX) + Math.sin(quietT * 0.23 + d.phase) * 0.11;
      mesh.rotation.z = d.baseRot + Math.sin(quietT * 0.19 + d.phase) * 0.022;
    });
  }

  function renderNow() {
    if (!ready || disposed || contextLost) return;
    waterUniforms.uTime.value = clock;
    waterUniforms.uAmbient.value = ambient;
    skyUniforms.uAmbient.value = ambient;
    pollenUniforms.uAmbient.value = ambient;
    updateFloating(ambient);

    renderReflection();
    renderer.render(scene, camera);
    frames += 1;
  }

  function nowSeconds() {
    return (typeof performance !== 'undefined' ? performance.now() : Date.now()) / 1000;
  }

  function tick() {
    if (disposed) return;
    raf = requestAnimationFrame(tick);
    if (contextLost) return;
    const now = nowSeconds();
    const dt = clamp(now - lastNow, 0, 0.12);
    lastNow = now;

    // hour transitions keep progressing even while the hero is out of view
    if (transT < 1) {
      transT = Math.min(1, transT + dt / 1.15);
      const e = transT * transT * (3 - 2 * transT);
      applyFromTo(fromP, toP, e);
      if (transT >= 1) {
        fromP = toP;
      }
    }

    // do no GPU work while the pond is scrolled away
    if (!inView) return;

    if (!quiet) ambient += dt;
    clock += dt;

    if (!quiet) {
      if (clock > nextAutoRipple) {
        nextAutoRipple = clock + 2.9 + Math.sin(ambient * 0.7) * 0.6;
        const x = Math.sin(clock * 0.43) * 3.4 + 0.6;
        const z = -1.2 + Math.cos(clock * 0.31) * 2.6;
        pushRipple(x, z, 0.33);
      }
    }

    // gentle scroll parallax on the camera target
    camera.position.y += (layoutState.baseY + scrollShift * 0.6 - camera.position.y) * 0.12;
    camera.lookAt(0, layoutState.lookY - scrollShift * 0.45, layoutState.lookZ);

    renderNow();
  }

  // --------------------------------------------------------------- events
  function handleContextLost(ev) {
    ev.preventDefault();
    contextLost = true;
    if (window.__GE_STAGE__) window.__GE_STAGE__.contextLost = true;
    if (onContextLost) onContextLost();
  }
  function handleContextRestored() {
    contextLost = false;
    if (window.__GE_STAGE__) window.__GE_STAGE__.contextLost = false;
    fromP = toP;
    transT = 1;
    applyFromTo(toP, toP, 0);
    if (onContextRestored) onContextRestored();
    renderNow();
  }
  canvas.addEventListener('webglcontextlost', handleContextLost, false);
  canvas.addEventListener('webglcontextrestored', handleContextRestored, false);

  const onVisibility = () => {
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    } else if (!raf && !reducedMotion && !disposed) {
      lastNow = nowSeconds();
      raf = requestAnimationFrame(tick);
    }
  };
  document.addEventListener('visibilitychange', onVisibility);

  const ro = new ResizeObserver(() => resize());
  ro.observe(mount);

  // pause the expensive shader while the hero is scrolled out of view
  let viewObserver = null;
  if (typeof IntersectionObserver !== 'undefined') {
    viewObserver = new IntersectionObserver(
      (entries) => {
        const vis = entries.some((entry) => entry.isIntersecting);
        if (vis === inView) return;
        inView = vis;
        if (inView) {
          lastNow = nowSeconds();
          renderNow();
        }
      },
      { threshold: 0.01 }
    );
    viewObserver.observe(mount);
  }

  // --------------------------------------------------------------- control
  function setTime(name, opts = {}) {
    const def = TIMES[name];
    if (!def) return false;
    const next = prepPalette(def);
    currentTimeKey = def.key;
    const instant = opts.instant || reducedMotion;
    if (instant) {
      fromP = next;
      toP = next;
      transT = 1;
      applyFromTo(next, next, 0);
      renderNow();
    } else {
      fromP = toP;
      toP = next;
      transT = 0;
      applyFromTo(fromP, toP, 0);
      if (reducedMotion) renderNow();
    }
    return true;
  }

  function setQuiet(v) {
    quiet = !!v;
    if (!quiet) lastNow = nowSeconds();
    else renderNow();
  }

  function setScroll(p) {
    const next = clamp(p, 0, 1);
    if (Math.abs(next - scrollShift) < 0.0002) return;
    scrollShift = next;
    if (reducedMotion) renderNow();
  }

  function getState() {
    return {
      mode: 'live',
      ready,
      time: currentTimeKey,
      transition: transT,
      frames,
      contextLost,
      reduced: reducedMotion,
      quiet,
      ripples: rippleSerial,
      scale: dpr,
      viewport: { width, height },
      layout: layoutState.mode,
      palette: {
        skyHorizon: toP.def.skyHorizon,
        waterDeep: toP.def.waterDeep,
        fog: toP.def.fog,
        fogDensity: toP.fogDensity,
        sunDir: toP.def.sunDir,
        ui: toP.def.ui,
      },
      sunDir: skyUniforms.uSunDir.value.toArray(),
      camera: camera.position.toArray(),
    };
  }

  let loseCtxExt = null;
  function loseContext() {
    const gl = renderer.getContext();
    const ext = gl && gl.getExtension('WEBGL_lose_context');
    if (ext) {
      loseCtxExt = ext;
      ext.loseContext();
    }
  }
  function restoreContext() {
    if (loseCtxExt && loseCtxExt.restoreContext) {
      loseCtxExt.restoreContext();
      return;
    }
    const gl = renderer.getContext();
    const ext = gl && gl.getExtension('WEBGL_lose_context');
    if (ext) ext.restoreContext();
  }

  // initial palette + size
  applyFromTo(fromP, toP, 0);
  resize();

  // start rendering: paint one frame immediately, then animate unless reduced
  ready = true;
  renderNow();
  lastNow = nowSeconds();
  if (!reducedMotion) {
    raf = requestAnimationFrame(tick);
  }

  // test / inspection hook (harmless in production)
  const hook = {
    mode: 'live',
    ready: true,
    frames: 0,
    contextLost: false,
    setTime,
    addRippleAt,
    setQuiet,
    setScroll,
    loseContext,
    restoreContext,
    getState,
  };
  window.__GE_STAGE__ = hook;
  const syncHook = setInterval(() => {
    hook.frames = frames;
    hook.ready = ready;
    hook.contextLost = contextLost;
  }, 120);
  _timers.push(syncHook);
  if (onReady) onReady();

  function dispose() {
    disposed = true;
    if (raf) cancelAnimationFrame(raf);
    _timers.forEach((id) => clearInterval(id));
    ro.disconnect();
    if (viewObserver) viewObserver.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    mount.removeEventListener('pointermove', onPointerMove);
    mount.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('webglcontextlost', handleContextLost);
    canvas.removeEventListener('webglcontextrestored', handleContextRestored);
    if (window.__GE_STAGE__ === hook) window.__GE_STAGE__ = null;
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => {
          if (m.map) m.map.dispose();
          m.dispose();
        });
      }
    });
    reflectTarget.dispose();
    renderer.dispose();
    if (canvas.parentNode === mount) mount.removeChild(canvas);
  }

  return {
    setTime,
    setQuiet,
    setScroll,
    addRippleAt,
    resize,
    getState,
    loseContext,
    restoreContext,
    dispose,
  };
}
