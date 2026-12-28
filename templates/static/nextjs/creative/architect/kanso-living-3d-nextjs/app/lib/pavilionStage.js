/* Kanso Living — the Komaba glass-and-timber pavilion, built entirely in code.
   One Three.js scene powers the hero:
     • drag to orbit / wheel to zoom (inertial, reduced-motion aware)
     • live sun path 06:00 → 22:00 — sky dome, shadow-casting key light, warm interiors
     • Exterior ↔ Cutaway Floorplan — roof lifts away, shell cuts down, rooms labelled
   Everything is procedural: geometry, canvas textures, sky shader, stars. No asset files. */

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { sunState, sunEnv } from './sunPath.js';
import { textureCanvas } from './textures.js';

const DEG = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;

function makeTex(kind, rx = 1, ry = 1) {
  const tex = new THREE.CanvasTexture(textureCanvas(kind));
  tex.colorSpace = kind === 'water' ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uGround;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform float uGlow;
  uniform float uNight;
  varying vec3 vDir;
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 col = mix(uHorizon, uTop, smoothstep(0.0, 0.62, h));
    col = mix(col, uGround, smoothstep(0.0, -0.22, h));
    float sd = max(dot(d, normalize(uSunDir)), 0.0);
    float halo = pow(sd, 4.0) * 0.42 + pow(sd, 48.0) * 1.1;
    col += uSunColor * halo * uGlow * (1.0 - uNight * 0.72);
    float band = exp(-abs(h) * 10.0) * pow(sd, 2.0) * 0.5 * uGlow;
    col += uSunColor * band;
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

export function createPavilionStage(opts) {
  const { canvas, labels = {}, telemetryEl = null, onReady = null } = opts;
  let reduced = !!opts.reducedMotion;
  let time = opts.initialTime ?? 18.5;
  let cutTarget = opts.initialCutaway ? 1 : 0;
  let cutAnim = cutTarget;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // Shadows only change when the sun moves or the roof lifts — not while orbiting.
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x23303b, 34, 100);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 480);

  // Soft studio environment for glass, brass and water reflections.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();
  const envTex = pmrem.fromScene(envScene, 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.45;
  envScene.dispose?.();
  pmrem.dispose();

  /* ------------------------------------------------------------ textures/materials */
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xb4dcec, roughness: 0.05, metalness: 0.0, transparent: true, opacity: 0.22,
    envMapIntensity: 1.5, side: THREE.DoubleSide, depthWrite: false,
    emissive: 0xff9d4d, emissiveIntensity: 0.0,
  });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x101318, roughness: 0.5, metalness: 0.55 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x343c46, roughness: 0.46, metalness: 0.26 });
  const seamMat = new THREE.MeshStandardMaterial({ color: 0x55616f, roughness: 0.38, metalness: 0.6 });
  const pvMat = new THREE.MeshStandardMaterial({ color: 0x1f3a55, roughness: 0.22, metalness: 0.6, envMapIntensity: 1.1 });
  const pvFrameMat = new THREE.MeshStandardMaterial({ color: 0x0d1116, roughness: 0.5, metalness: 0.5 });
  const roofDark = new THREE.MeshStandardMaterial({ color: 0x0c0e11, roughness: 0.7, metalness: 0.2 });
  const brassMat = new THREE.MeshStandardMaterial({
    map: makeTex('brass', 2, 1), roughnessMap: makeTex('brass', 2, 1),
    color: 0xffffff, roughness: 0.34, metalness: 1.0, envMapIntensity: 1.25,
  });
  const stoneMat = new THREE.MeshStandardMaterial({ map: makeTex('travertine', 3, 2), roughness: 0.74, metalness: 0.02, envMapIntensity: 0.6 });
  const stoneMatSmall = new THREE.MeshStandardMaterial({ map: makeTex('travertine', 1, 1), roughness: 0.74, metalness: 0.02, envMapIntensity: 0.6 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x1a1e23, roughness: 0.92, metalness: 0.02 });
  const padMat = new THREE.MeshStandardMaterial({ color: 0x12151a, roughness: 0.95, metalness: 0.0 });
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x0a0d10, roughness: 1.0, metalness: 0.0 });
  const gravelMat = new THREE.MeshStandardMaterial({ map: makeTex('gravel', 5, 1.8), roughness: 1.0, metalness: 0.0 });
  const cedarMat = new THREE.MeshStandardMaterial({ map: makeTex('cedar', 1.5, 1.5), bumpMap: makeTex('cedar', 1.5, 1.5), bumpScale: 0.55, roughness: 0.82, metalness: 0.04, envMapIntensity: 0.5 });
  const cedarMatLong = new THREE.MeshStandardMaterial({ map: makeTex('cedar', 3, 1), bumpMap: makeTex('cedar', 3, 1), bumpScale: 0.55, roughness: 0.82, metalness: 0.04, envMapIntensity: 0.5 });
  const oakMat = new THREE.MeshStandardMaterial({ map: makeTex('oak', 1, 1), roughness: 0.62, metalness: 0.0, envMapIntensity: 0.55 });
  const oakMatLong = new THREE.MeshStandardMaterial({ map: makeTex('oak', 2, 1), roughness: 0.62, metalness: 0.0, envMapIntensity: 0.55 });
  const floorMat = new THREE.MeshStandardMaterial({ map: makeTex('oak', 4, 3), roughness: 0.58, metalness: 0.0, envMapIntensity: 0.6 });
  const ceilingMat = new THREE.MeshStandardMaterial({ map: makeTex('oak', 4, 3), color: 0xbfa382, roughness: 0.8, metalness: 0.0 });
  const walnutMat = new THREE.MeshStandardMaterial({ color: 0x3a2a1c, roughness: 0.7, metalness: 0.02 });
  const tatamiMat = new THREE.MeshStandardMaterial({ map: makeTex('tatami', 1, 2), roughness: 0.92, metalness: 0.0 });
  const fabricMat = new THREE.MeshStandardMaterial({ color: 0xd6cdbd, roughness: 0.96, metalness: 0.0 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x38424e, roughness: 0.95, metalness: 0.0 });
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x1b1f24, roughness: 0.94, metalness: 0.02, flatShading: true });
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x2a211b, roughness: 0.92, metalness: 0.0 });
  const leafMats = [
    new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.86, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.86, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x8a3d18, roughness: 0.86, flatShading: true }),
  ];
  const waterTex = makeTex('water', 2.2, 1.2);
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x0c1e29, roughness: 0.07, metalness: 0.5, bumpMap: waterTex, bumpScale: 0.09,
    envMapIntensity: 1.0, clearcoat: 0.7, clearcoatRoughness: 0.08,
  });

  const emitters = []; // { mat, base, flicker? }
  const emitter = (color, base, extra = {}) => {
    const mat = new THREE.MeshStandardMaterial({ color: 0x241a12, emissive: color, emissiveIntensity: 0, roughness: 0.5, ...extra });
    emitters.push({ mat, base });
    return mat;
  };
  const warmPendantMat = emitter(0xffb066, 2.6);
  const fireMat = emitter(0xff7a2a, 3.4);
  const poolGlowMat = emitter(0xf59e0b, 1.15);
  const stripMat = emitter(0xf59e0b, 1.3);
  const shojiMat = new THREE.MeshStandardMaterial({ color: 0xe7d8bd, roughness: 0.9, emissive: 0xffb066, emissiveIntensity: 0, transparent: true, opacity: 0.96 });
  emitters.push({ mat: shojiMat, base: 0.42 });
  const candleMat = emitter(0xffb066, 2.0);
  const bollardMat = emitter(0xffb066, 1.6);

  /* ------------------------------------------------------------ helpers */
  const root = new THREE.Group();
  scene.add(root);

  function box(parent, w, h, d, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (o.rx) m.rotation.x = o.rx;
    if (o.ry) m.rotation.y = o.ry;
    if (o.rz) m.rotation.z = o.rz;
    m.castShadow = o.cast !== false;
    m.receiveShadow = o.receive !== false;
    parent.add(m);
    return m;
  }
  function cyl(parent, rt, rb, h, seg, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
    m.position.set(x, y, z);
    if (o.rx) m.rotation.x = o.rx;
    if (o.ry) m.rotation.y = o.ry;
    if (o.rz) m.rotation.z = o.rz;
    m.castShadow = o.cast !== false;
    m.receiveShadow = o.receive !== false;
    parent.add(m);
    return m;
  }
  function plane(parent, w, d, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
    m.rotation.x = -Math.PI / 2;
    if (o.ry) m.rotation.z = o.ry;
    m.position.set(x, y, z);
    m.receiveShadow = o.receive !== false;
    m.castShadow = false;
    parent.add(m);
    return m;
  }

  const site = new THREE.Group();
  const plinth = new THREE.Group();
  const shell = new THREE.Group(); // compresses vertically in cutaway
  const roof = new THREE.Group(); // lifts away in cutaway
  const pendants = new THREE.Group();
  const interior = new THREE.Group();
  const plan = new THREE.Group();
  root.add(site, plinth, shell, roof, pendants, interior, plan);

  /* ------------------------------------------------------------ site & garden */
  plane(site, 170, 170, groundMat, 0, 0.0, 0);
  plane(site, 36, 28, padMat, 0, 0.008, 1.4);
  plane(site, 15.4, 5.1, gravelMat, 0, 0.022, 8.45);
  box(plinth, 14.8, 0.34, 10.8, stoneMat, 0, 0.17, 0);
  box(plinth, 12.4, 0.1, 8.4, floorMat, 0, 0.39, 0);

  // Engawa deck — 20 oak boards, level with the interior floor (top y = 0.44).
  {
    const n = 20;
    const gap = 0.03;
    const pw = (12.4 - gap * (n - 1)) / n;
    const geo = new THREE.BoxGeometry(pw, 0.08, 1.62);
    const inst = new THREE.InstancedMesh(geo, oakMat, n);
    inst.castShadow = true;
    inst.receiveShadow = true;
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < n; i += 1) {
      const x = -6.2 + pw / 2 + i * (pw + gap);
      m4.makeTranslation(x, 0.4, 5.14);
      inst.setMatrixAt(i, m4);
    }
    inst.instanceMatrix.needsUpdate = true;
    plinth.add(inst);
    box(plinth, 12.44, 0.13, 0.06, walnutMat, 0, 0.375, 5.96);
    box(plinth, 12.44, 0.1, 0.06, walnutMat, 0, 0.36, 4.32);
  }
  // Entry step and stepping stones (travertine).
  box(plinth, 3.4, 0.24, 0.64, stoneMatSmall, 0, 0.12, 6.26);
  const stones = [
    [-1.85, 6.62, 0.56], [-2.9, 7.12, 0.46], [-3.9, 6.78, 0.52],
    [-4.82, 7.38, 0.44], [-5.6, 8.04, 0.54], [-4.5, 8.34, 0.42],
  ];
  stones.forEach(([x, z, r], i) => {
    const m = cyl(site, r, r * 1.04, 0.14, 9, stoneMatSmall, x, 0.075, z, { ry: i * 0.7 });
    m.scale.z = 0.8;
  });

  // Reflecting pool — x −2.0…5.4, z 7.1…10.1
  box(site, 7.94, 0.26, 0.26, stoneMatSmall, 1.7, 0.13, 6.97);
  box(site, 7.94, 0.26, 0.26, stoneMatSmall, 1.7, 0.13, 10.23);
  box(site, 0.26, 0.26, 3.26, stoneMatSmall, -2.13, 0.13, 8.6);
  box(site, 0.26, 0.26, 3.26, stoneMatSmall, 5.53, 0.13, 8.6);
  const water = plane(site, 7.4, 3.0, waterMat, 1.7, 0.175, 8.6);
  water.receiveShadow = true;
  // Pool edge light lines (glow warm at night).
  box(site, 7.3, 0.022, 0.03, poolGlowMat, 1.7, 0.272, 7.115, { cast: false, receive: false });
  box(site, 7.3, 0.022, 0.03, poolGlowMat, 1.7, 0.272, 10.085, { cast: false, receive: false });
  // Deck-edge strip light under the engawa lip.
  box(plinth, 12.2, 0.02, 0.025, stripMat, 0, 0.34, 5.99, { cast: false, receive: false });

  // Garden rocks.
  const rockGeo = new THREE.DodecahedronGeometry(1, 0);
  [
    [-7.0, 0.34, 9.9, 1.15, 0.62, 0.95, 0.4], [-6.05, 0.2, 10.45, 0.7, 0.42, 0.62, 1.2],
    [6.75, 0.42, 9.65, 1.35, 0.72, 1.0, 0.2], [7.3, 0.2, 8.35, 0.62, 0.36, 0.52, 2.1],
    [-1.55, 0.17, 10.5, 0.52, 0.32, 0.44, 1.4],
  ].forEach(([x, y, z, sx, sy, sz, ry]) => {
    const m = new THREE.Mesh(rockGeo, rockMat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.rotation.y = ry;
    m.castShadow = true;
    m.receiveShadow = true;
    site.add(m);
  });

  // Autumn maples — faceted clusters in the three amber tones.
  function maple(x, z, scale, seed) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const trunk = cyl(g, 0.09 * scale, 0.2 * scale, 2.5 * scale, 7, trunkMat, 0, 1.25 * scale, 0, { rz: 0.08 });
    trunk.receiveShadow = true;
    const branches = [
      [0.55, 2.65, 0.2, 0.5, 0.9, 0.2], [-0.5, 2.7, -0.25, -0.55, 0.95, -0.3],
      [0.1, 2.8, 0.55, 0.1, 1.05, 0.6], [0.05, 2.75, -0.5, 0.0, 1.0, -0.55],
    ];
    branches.forEach(([bx, by, bz, rx, len, rz]) => {
      const b = cyl(g, 0.035 * scale, 0.075 * scale, len * scale, 5, trunkMat, bx * scale, by * scale + len * scale * 0.28, bz * scale, { rx, rz });
      b.castShadow = true;
    });
    const blobs = [
      [0.0, 3.75, 0.1, 1.35, 0.82, 1.2], [1.05, 3.45, 0.55, 0.98, 0.66, 0.92], [-1.0, 3.5, 0.35, 0.95, 0.64, 0.9],
      [0.35, 3.35, -0.95, 0.9, 0.62, 0.86], [-0.45, 4.35, -0.3, 0.86, 0.6, 0.8], [0.85, 4.15, -0.55, 0.72, 0.5, 0.7],
      [-0.75, 4.2, 0.75, 0.68, 0.48, 0.66], [0.15, 3.0, 1.05, 0.62, 0.44, 0.6],
    ];
    const ico = new THREE.IcosahedronGeometry(1, 1);
    blobs.forEach(([bx, by, bz, sx, sy, sz], i) => {
      const m = new THREE.Mesh(ico, leafMats[(i + seed) % 3]);
      m.position.set(bx * scale, by * scale, bz * scale);
      m.scale.set(sx * scale, sy * scale, sz * scale);
      m.rotation.set(seed + i, i * 1.3, i * 0.6);
      m.castShadow = true;
      m.receiveShadow = true;
      g.add(m);
    });
    site.add(g);
    return g;
  }
  maple(-7.15, 6.75, 1.08, 0);
  maple(8.7, 5.55, 0.8, 1);

  // Board-formed boundary walls, set back so the sky keeps the horizon.
  box(site, 44, 2.1, 0.36, concreteMat, 0, 1.05, -12.2);
  box(site, 0.36, 1.35, 22, concreteMat, -17.5, 0.68, -2.5);
  box(site, 0.36, 1.35, 22, concreteMat, 17.5, 0.68, -2.5);
  for (let i = 0; i < 4; i += 1) {
    box(site, 43.9, 0.035, 0.02, roofDark, 0, 0.38 + i * 0.44, -12.0, { cast: false });
  }

  // Entry lantern + path bollards.
  box(site, 0.13, 1.55, 0.13, cedarMatLong, -6.7, 0.775, 9.0);
  box(site, 0.28, 0.36, 0.28, bollardMat, -6.7, 1.66, 9.0, { cast: false });
  box(site, 0.4, 0.05, 0.4, roofDark, -6.7, 1.87, 9.0);
  [[-3.35, 8.15], [-5.15, 8.9], [3.0, 10.72]].forEach(([x, z]) => {
    cyl(site, 0.035, 0.045, 0.48, 8, frameMat, x, 0.24, z);
    cyl(site, 0.05, 0.05, 0.05, 8, bollardMat, x, 0.5, z, { cast: false });
  });

  /* ------------------------------------------------------------ pavilion shell (cutaway-compressible) */
  const colXs = [-6.08, -2.06, 2.06, 6.08];
  colXs.forEach((x) => {
    box(shell, 0.22, 3.0, 0.22, cedarMatLong, x, 1.94, 4.08);
    box(shell, 0.22, 3.0, 0.22, cedarMatLong, x, 1.94, -4.08);
  });
  // Back wall (charred cedar) + solid side returns.
  box(shell, 12.4, 3.0, 0.22, cedarMatLong, 0, 1.94, -4.09);
  box(shell, 0.22, 3.0, 4.6, cedarMatLong, -6.09, 1.94, -1.9);
  box(shell, 0.22, 3.0, 4.0, cedarMatLong, 6.09, 1.94, -2.2);
  // Front glass wall (z = 4.08) with bronze mullions and brass pull.
  box(shell, 12.2, 0.07, 0.12, frameMat, 0, 0.485, 4.08);
  box(shell, 12.2, 0.15, 0.14, frameMat, 0, 3.06, 4.08);
  [-4.66, -3.1, -1.55, 0, 1.55, 3.1, 4.66].forEach((x) => {
    box(shell, 0.065, 2.6, 0.1, frameMat, x, 1.78, 4.08);
  });
  const frontGlass = box(shell, 12.05, 2.56, 0.03, glassMat, 0, 1.78, 4.08, { cast: false, receive: false });
  frontGlass.renderOrder = 3;
  box(shell, 0.035, 0.62, 0.05, brassMat, 0.12, 1.5, 4.15, { cast: false });
  box(shell, 0.035, 0.62, 0.05, brassMat, -0.12, 1.5, 4.15, { cast: false });

  // West glass return (z 0.4 … 4.08).
  box(shell, 0.1, 0.07, 3.68, frameMat, -6.09, 0.485, 2.24);
  box(shell, 0.12, 0.15, 3.68, frameMat, -6.09, 3.06, 2.24);
  [-0.65, 0.85, 2.35, 3.4].forEach((z) => box(shell, 0.09, 2.6, 0.06, frameMat, -6.09, 1.78, z));
  const westGlass = box(shell, 0.03, 2.56, 3.6, glassMat, -6.09, 1.78, 2.24, { cast: false, receive: false });
  westGlass.renderOrder = 3;

  // East glass return (z −0.2 … 4.08).
  box(shell, 0.1, 0.07, 4.28, frameMat, 6.09, 0.485, 1.94);
  box(shell, 0.12, 0.15, 4.28, frameMat, 6.09, 3.06, 1.94);
  [-0.05, 1.3, 2.65, 3.9].forEach((z) => box(shell, 0.09, 2.6, 0.06, frameMat, 6.09, 1.78, z));
  const eastGlass = box(shell, 0.03, 2.56, 4.2, glassMat, 6.09, 1.78, 1.94, { cast: false, receive: false });
  eastGlass.renderOrder = 3;

  /* ------------------------------------------------------------ roof (lifts away in cutaway) */
  box(roof, 16.6, 0.3, 11.8, roofMat, 0, 3.44, 0.15);
  box(roof, 16.7, 0.1, 0.16, roofDark, 0, 3.64, 5.97);
  box(roof, 16.7, 0.1, 0.16, roofDark, 0, 3.64, -5.67);
  box(roof, 0.16, 0.1, 11.8, roofDark, -8.22, 3.64, 0.15);
  box(roof, 0.16, 0.1, 11.8, roofDark, 8.22, 3.64, 0.15);
  box(roof, 12.5, 0.06, 8.5, ceilingMat, 0, 3.26, 0, { cast: false });
  // Brass fascia reveal around the eave edge.
  box(roof, 16.64, 0.045, 0.05, brassMat, 0, 3.3, 6.07, { cast: false });
  box(roof, 16.64, 0.045, 0.05, brassMat, 0, 3.3, -5.77, { cast: false });
  box(roof, 0.05, 0.045, 11.84, brassMat, -8.32, 3.3, 0.15, { cast: false });
  box(roof, 0.05, 0.045, 11.84, brassMat, 8.32, 3.3, 0.15, { cast: false });
  // Standing-seam ribs on the north roof field.
  [-7.2, -5.4, -3.6, -1.8, 0, 1.8, 3.6, 5.4, 7.2].forEach((x) => {
    box(roof, 0.07, 0.06, 5.2, seamMat, x, 3.61, -2.9, { cast: false });
  });
  // Rooftop photovoltaic array — five columns × three rows facing the southern sun.
  [-6.0, -3.0, 0, 3.0, 6.0].forEach((x) => {
    [0.85, 2.35, 3.85].forEach((z) => {
      box(roof, 1.92, 0.05, 1.26, pvFrameMat, x, 3.63, z, { rx: 0.24 });
      box(roof, 1.8, 0.04, 1.14, pvMat, x, 3.675, z + 0.015, { rx: 0.24, cast: false });
    });
  });
  // Cedar soffit slats across the front eave.
  {
    const n = 44;
    const slatGeo = new THREE.BoxGeometry(0.075, 0.14, 1.92);
    const slats = new THREE.InstancedMesh(slatGeo, cedarMatLong, n);
    slats.castShadow = true;
    slats.receiveShadow = true;
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < n; i += 1) {
      const x = -8.0 + (i * 16.0) / (n - 1);
      m4.makeTranslation(x, 3.215, 5.1);
      slats.setMatrixAt(i, m4);
    }
    slats.instanceMatrix.needsUpdate = true;
    roof.add(slats);
  }

  /* ------------------------------------------------------------ pendants */
  const pointLights = [];
  function pendant(x, z, drop = 0.86, intensity = 16) {
    cyl(pendants, 0.008, 0.008, drop, 6, frameMat, x, 3.24 - drop / 2, z, { cast: false });
    cyl(pendants, 0.055, 0.075, 0.1, 12, brassMat, x, 3.24 - drop - 0.02, z, { cast: false });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 12), warmPendantMat);
    bulb.position.set(x, 3.24 - drop - 0.16, z);
    pendants.add(bulb);
    const pl = new THREE.PointLight(0xffb066, 0, 13, 1.8);
    pl.position.set(x, 3.24 - drop - 0.24, z);
    pl.userData.base = intensity;
    scene.add(pl);
    pointLights.push(pl);
  }
  pendant(0.15, 1.05, 0.8, 18);
  pendant(-4.1, 1.2, 0.86, 14);
  pendant(4.1, -1.95, 0.72, 14);

  /* ------------------------------------------------------------ interior */
  // Tatami mats (2 + dark borders).
  box(interior, 0.88, 0.045, 1.78, tatamiMat, -2.0, 0.465, 1.8, { cast: false });
  box(interior, 0.88, 0.045, 1.78, tatamiMat, -1.1, 0.465, 1.8, { cast: false });
  box(interior, 1.84, 0.05, 0.045, walnutMat, -1.55, 0.466, 0.89, { cast: false });
  box(interior, 1.84, 0.05, 0.045, walnutMat, -1.55, 0.466, 2.71, { cast: false });
  // Low table + tea set + cushions.
  box(interior, 0.92, 0.06, 0.6, walnutMat, -1.55, 0.69, 1.8);
  [[-1.94, 1.56], [-1.16, 1.56], [-1.94, 2.04], [-1.16, 2.04]].forEach(([x, z]) => {
    box(interior, 0.05, 0.2, 0.05, walnutMat, x, 0.57, z);
  });
  cyl(interior, 0.055, 0.045, 0.11, 12, stoneMatSmall, -1.68, 0.775, 1.72);
  cyl(interior, 0.032, 0.03, 0.05, 10, stoneMatSmall, -1.42, 0.745, 1.88);
  const c1 = box(interior, 0.52, 0.1, 0.52, fabricMat, -2.25, 0.54, 1.2, { ry: 0.2 });
  const c2 = box(interior, 0.52, 0.1, 0.52, fabricMat, -0.7, 0.54, 2.42, { ry: -0.24 });
  c1.castShadow = c2.castShadow = true;

  // Garden-facing lounge bench.
  box(interior, 1.9, 0.34, 0.6, oakMatLong, -0.7, 0.61, 3.5);
  box(interior, 1.7, 0.09, 0.52, fabricMat, -0.7, 0.825, 3.5);

  // Kitchen — travertine island, back counter, faucet, stools.
  box(interior, 0.98, 0.88, 2.6, stoneMat, -4.4, 0.88, -2.25);
  box(interior, 1.06, 0.055, 2.7, oakMatLong, -4.4, 1.345, -2.25);
  box(interior, 0.56, 0.88, 3.5, stoneMat, -5.74, 0.88, -1.9);
  box(interior, 0.64, 0.055, 3.6, oakMatLong, -5.74, 1.345, -1.9);
  box(interior, 0.3, 0.045, 3.2, oakMatLong, -5.88, 2.05, -1.9);
  cyl(interior, 0.016, 0.016, 0.34, 8, brassMat, -5.68, 1.53, -2.75);
  box(interior, 0.22, 0.026, 0.026, brassMat, -5.58, 1.7, -2.75);
  [-3.25, -2.25, -1.25].forEach((z) => {
    cyl(interior, 0.17, 0.17, 0.06, 14, walnutMat, -3.55, 1.14, z);
    cyl(interior, 0.03, 0.05, 0.68, 8, frameMat, -3.55, 0.78, z);
  });
  // Kitchen ware — a few ceramic volumes on the island.
  cyl(interior, 0.11, 0.14, 0.16, 14, stoneMatSmall, -4.35, 1.45, -2.9);
  cyl(interior, 0.07, 0.09, 0.26, 12, slateMat, -4.42, 1.5, -1.7);
  // Dining table + four chairs.
  box(interior, 1.9, 0.06, 0.95, oakMatLong, -4.0, 1.17, 1.2);
  [[-4.82, 0.82], [-3.18, 0.82], [-4.82, 1.58], [-3.18, 1.58]].forEach(([x, z]) => {
    box(interior, 0.06, 0.7, 0.06, walnutMat, x, 0.8, z);
  });
  [[-4.48, 0.62, 0], [-3.52, 0.62, 0], [-4.48, 1.78, Math.PI], [-3.52, 1.78, Math.PI]].forEach(([x, z, ry]) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    box(g, 0.44, 0.05, 0.44, walnutMat, 0, 0.91, 0);
    box(g, 0.44, 0.36, 0.045, walnutMat, 0, 1.1, 0.2);
    box(g, 0.04, 0.45, 0.04, walnutMat, -0.19, 0.68, -0.18);
    box(g, 0.04, 0.45, 0.04, walnutMat, 0.19, 0.68, -0.18);
    box(g, 0.04, 0.45, 0.04, walnutMat, -0.19, 0.68, 0.18);
    box(g, 0.04, 0.45, 0.04, walnutMat, 0.19, 0.68, 0.18);
    interior.add(g);
  });

  // Hearth — travertine monolith with a glowing slot and fire light.
  box(interior, 2.6, 1.85, 0.5, stoneMatSmall, 0.65, 1.365, -3.82);
  box(interior, 3.0, 0.14, 0.92, stoneMatSmall, 0.65, 0.51, -3.32);
  box(interior, 1.5, 0.34, 0.05, fireMat, 0.65, 1.02, -3.55, { cast: false, receive: false });
  const fireLight = new THREE.PointLight(0xff8a3c, 0, 9, 1.9);
  fireLight.position.set(0.65, 1.15, -3.1);
  fireLight.userData.base = 9;
  scene.add(fireLight);
  pointLights.push(fireLight);

  // Shoji screen partition between living and sleeping suite.
  {
    const g = new THREE.Group();
    g.position.set(2.25, 0, -1.35);
    box(g, 1.74, 0.08, 0.07, walnutMat, 0, 2.68, 0);
    box(g, 1.74, 0.06, 0.07, walnutMat, 0, 0.48, 0);
    [-0.84, -0.28, 0.28, 0.84].forEach((x) => box(g, 0.045, 2.24, 0.06, walnutMat, x, 1.58, 0));
    box(g, 1.66, 2.16, 0.03, shojiMat, 0, 1.58, 0, { cast: false });
    [0.98, 1.5, 2.02, 2.5].forEach((y) => box(g, 1.66, 0.028, 0.05, walnutMat, 0, y, 0));
    interior.add(g);
  }

  // Sleeping suite.
  box(interior, 2.1, 0.24, 2.34, walnutMat, 4.15, 0.56, -2.3);
  box(interior, 1.92, 0.22, 2.16, fabricMat, 4.15, 0.78, -2.3);
  box(interior, 1.94, 0.09, 1.3, slateMat, 4.15, 0.92, -1.98);
  box(interior, 0.62, 0.13, 0.38, fabricMat, 3.68, 0.95, -3.02, { ry: 0.04 });
  box(interior, 0.62, 0.13, 0.38, fabricMat, 4.62, 0.95, -3.02, { ry: -0.04 });
  box(interior, 2.14, 0.8, 0.09, walnutMat, 4.15, 0.84, -3.49);
  box(interior, 1.2, 0.36, 0.42, oakMatLong, 4.15, 0.62, -0.82);
  cyl(interior, 0.05, 0.07, 0.22, 10, stoneMatSmall, 4.55, 0.91, -0.82);
  cyl(interior, 0.085, 0.11, 0.14, 12, candleMat, 4.55, 1.09, -0.82, { cast: false });
  box(interior, 0.42, 2.6, 2.2, cedarMat, 5.84, 1.74, -2.3);

  // Sideboard, vase, reading chair, indoor maple.
  box(interior, 1.6, 0.56, 0.4, oakMatLong, -1.5, 0.72, -3.86);
  cyl(interior, 0.09, 0.14, 0.34, 14, stoneMatSmall, -1.9, 1.17, -3.84);
  cyl(interior, 0.04, 0.05, 0.22, 10, brassMat, -1.15, 1.11, -3.84);
  // Potted maple by the east glass.
  {
    const g = new THREE.Group();
    g.position.set(2.95, 0.44, 3.3);
    cyl(g, 0.2, 0.15, 0.34, 12, stoneMatSmall, 0, 0.17, 0);
    cyl(g, 0.035, 0.05, 0.9, 6, trunkMat, 0, 0.75, 0);
    const ico = new THREE.IcosahedronGeometry(1, 1);
    [[0, 1.55, 0, 0.5, 0.42, 0.48, 0], [0.36, 1.34, 0.16, 0.36, 0.3, 0.34, 1], [-0.32, 1.4, -0.1, 0.34, 0.28, 0.32, 2]].forEach(([x, y, z, sx, sy, sz, m]) => {
      const leaf = new THREE.Mesh(ico, leafMats[m]);
      leaf.position.set(x, y, z);
      leaf.scale.set(sx, sy, sz);
      leaf.castShadow = true;
      g.add(leaf);
    });
    interior.add(g);
  }

  /* ------------------------------------------------------------ cutaway floorplan overlay */
  const planMats = [];
  const addPlanMat = (mat, base) => {
    mat.transparent = true;
    mat.opacity = 0;
    mat.depthWrite = false;
    planMats.push({ mat, base });
    return mat;
  };
  const zones = [
    { x0: -6.05, x1: -2.65, z0: -4.0, z1: 4.02, color: 0xd97706, opacity: 0.15 },
    { x0: -2.65, x1: 2.45, z0: -4.0, z1: 4.02, color: 0xf59e0b, opacity: 0.2 },
    { x0: 2.45, x1: 6.05, z0: -4.0, z1: 0.42, color: 0x94a3b8, opacity: 0.17 },
    { x0: -6.05, x1: 6.05, z0: 4.34, z1: 5.92, color: 0xd97706, opacity: 0.22 },
  ];
  zones.forEach((z) => {
    const mat = addPlanMat(new THREE.MeshBasicMaterial({ color: z.color, side: THREE.DoubleSide }), z.opacity);
    mat.toneMapped = false;
    const m = plane(plan, z.x1 - z.x0, z.z1 - z.z0, mat, (z.x0 + z.x1) / 2, 0.458, (z.z0 + z.z1) / 2, { receive: false });
    m.renderOrder = 1;
    const outlineMat = addPlanMat(new THREE.LineBasicMaterial({ color: 0xfbbf24 }), 1.0);
    outlineMat.toneMapped = false;
    const pts = [
      new THREE.Vector3(z.x0, 0.535, z.z0), new THREE.Vector3(z.x1, 0.535, z.z0),
      new THREE.Vector3(z.x1, 0.535, z.z1), new THREE.Vector3(z.x0, 0.535, z.z1),
    ];
    const loop = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), outlineMat);
    loop.renderOrder = 2;
    plan.add(loop);
  });
  // Footprint outline + 1 m drafting grid.
  {
    const outerMat = addPlanMat(new THREE.LineBasicMaterial({ color: 0xf8fafc }), 0.65);
    outerMat.toneMapped = false;
    const pts = [
      new THREE.Vector3(-6.3, 0.55, -4.25), new THREE.Vector3(6.3, 0.55, -4.25),
      new THREE.Vector3(6.3, 0.55, 5.95), new THREE.Vector3(-6.3, 0.55, 5.95),
    ];
    plan.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), outerMat));
    const gridPts = [];
    for (let x = -6; x <= 6; x += 1) {
      gridPts.push(new THREE.Vector3(x, 0.525, -4.2), new THREE.Vector3(x, 0.525, 4.1));
    }
    for (let z = -4; z <= 4; z += 1) {
      gridPts.push(new THREE.Vector3(-6.2, 0.525, z), new THREE.Vector3(6.2, 0.525, z));
    }
    const gridMat = addPlanMat(new THREE.LineBasicMaterial({ color: 0x94a3b8 }), 0.32);
    plan.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(gridPts), gridMat));
    // North arrow on the plan (north = −z), set to the north-west corner.
    const arrowMat = addPlanMat(new THREE.MeshBasicMaterial({ color: 0xfbbf24 }), 1.0);
    arrowMat.toneMapped = false;
    const shaft = box(plan, 0.07, 0.02, 1.1, arrowMat, -8.0, 0.5, -5.2, { cast: false, receive: false });
    shaft.renderOrder = 2;
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.48, 4), arrowMat);
    head.rotation.x = -Math.PI / 2;
    head.rotation.y = Math.PI / 4;
    head.position.set(-8.0, 0.5, -5.98);
    head.renderOrder = 2;
    plan.add(head);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.75, 0.8, 40), arrowMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(-8.0, 0.49, -5.2);
    ring.renderOrder = 2;
    plan.add(ring);
  }
  plan.visible = false;

  /* ------------------------------------------------------------ sky, stars, sun & moon */
  const skyUniforms = {
    uTop: { value: new THREE.Color(0x0d2134) },
    uHorizon: { value: new THREE.Color(0xa8bece) },
    uGround: { value: new THREE.Color(0x15171a) },
    uSunColor: { value: new THREE.Color(0xfff4e4) },
    uSunDir: { value: new THREE.Vector3(0.4, 0.7, 0.5) },
    uGlow: { value: 0.3 },
    uNight: { value: 0 },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(210, 32, 20),
    new THREE.ShaderMaterial({ uniforms: skyUniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false, fog: false })
  );
  sky.renderOrder = -10;
  scene.add(sky);

  const starGeo = new THREE.BufferGeometry();
  {
    const arr = [];
    let seed = 9;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < 620; i += 1) {
      const th = rnd() * Math.PI * 2;
      const y = 0.06 + rnd() * 0.94;
      const r = Math.sqrt(1 - y * y);
      arr.push(Math.cos(th) * r * 175, y * 175, Math.sin(th) * r * 175);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
  }
  const starMat = new THREE.PointsMaterial({ color: 0xdbe7f5, size: 0.6, sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false, fog: false });
  const stars = new THREE.Points(starGeo, starMat);
  stars.renderOrder = -8;
  scene.add(stars);

  const sunDiscMat = new THREE.MeshBasicMaterial({ color: 0xfff1dc, transparent: true, opacity: 1, fog: false, depthWrite: false });
  sunDiscMat.toneMapped = false;
  const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(3.4, 36), sunDiscMat);
  sunDisc.renderOrder = -6;
  scene.add(sunDisc);
  const moonDiscMat = new THREE.MeshBasicMaterial({ color: 0xdbe7f5, transparent: true, opacity: 0, fog: false, depthWrite: false });
  moonDiscMat.toneMapped = false;
  const moonDisc = new THREE.Mesh(new THREE.CircleGeometry(2.0, 28), moonDiscMat);
  moonDisc.renderOrder = -6;
  scene.add(moonDisc);

  /* ------------------------------------------------------------ lights */
  const hemi = new THREE.HemisphereLight(0xa7c0d6, 0x2a2824, 1.1);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(0xfff4e4, 3.7);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.left = -18;
  keyLight.shadow.camera.right = 18;
  keyLight.shadow.camera.top = 18;
  keyLight.shadow.camera.bottom = -18;
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 140;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.045;
  keyLight.target.position.set(0, 0.8, 0.8);
  scene.add(keyLight, keyLight.target);

  /* ------------------------------------------------------------ state & camera */
  const EXT_TARGET = new THREE.Vector3(-2.0, 1.15, 2.0);
  const CUT_TARGET = new THREE.Vector3(0.2, 0.4, 1.45);
  const target = EXT_TARGET.clone();
  const dest = { theta: 0.5, phi: 1.38, radius: 35.5 };
  const cur = { theta: dest.theta, phi: dest.phi, radius: dest.radius };
  const destTarget = EXT_TARGET.clone();
  let savedExt = { theta: dest.theta, phi: dest.phi, radius: dest.radius };
  let lastCutShadow = -1;
  let radiusFactor = 1;
  let lastInteract = 0;
  let dragging = false;
  let pointerId = null;
  let lastX = 0;
  let lastY = 0;
  let velTheta = 0;
  let velPhi = 0;
  let sun = sunState(time);
  let env = sunEnv(time);

  function frame() {
    const w = Math.max(1, canvas.clientWidth);
    const h = Math.max(1, canvas.clientHeight);
    const aspect = w / h;
    camera.aspect = aspect;
    camera.fov = aspect < 0.8 ? 42 : aspect < 1.2 ? 38 : 34;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    const halfFov = (camera.fov * DEG) / 2;
    const hHalf = Math.atan(Math.tan(halfFov) * aspect);
    const wantHalf = aspect < 0.85 ? 9.6 : aspect < 1.2 ? 11.2 : 12.6;
    radiusFactor = clamp(wantHalf / Math.tan(hHalf) / 35.5, 1, 2.3);
    if (scene.fog) {
      scene.fog.near = 34 * radiusFactor;
      scene.fog.far = 104 * radiusFactor;
    }
    renderer.shadowMap.needsUpdate = true;
    requestRender();
  }

  function applySun(t) {
    sun = sunState(t);
    env = sunEnv(t);
    const u = skyUniforms;
    u.uTop.value.setHex(env.skyTop);
    u.uHorizon.value.setHex(env.skyHorizon);
    u.uGround.value.setHex(env.skyGround);
    u.uSunColor.value.setHex(env.sunColor);
    u.uGlow.value = env.glow;
    u.uNight.value = env.night;
    u.uSunDir.value.set(sun.sunDir[0], Math.max(sun.sunDir[1], -0.08), sun.sunDir[2]);

    hemi.color.setHex(env.hemiSky);
    hemi.groundColor.setHex(env.hemiGround);
    hemi.intensity = env.hemiInt * 1.15;

    // Key light walks from sun to moon as the evening cools.
    const nb = sun.nightBlend;
    const lx = lerp(sun.sunLightDir[0], sun.moonDir[0], nb);
    const ly = lerp(sun.sunLightDir[1], sun.moonDir[1], nb);
    const lz = lerp(sun.sunLightDir[2], sun.moonDir[2], nb);
    const ll = Math.hypot(lx, ly, lz) || 1;
    keyLight.position.set((lx / ll) * 48, Math.max((ly / ll) * 48, 3.2), (lz / ll) * 48);
    keyLight.color.setHex(env.sunColor);
    keyLight.intensity = env.sunInt * 1.05;

    scene.fog.color.setHex(env.fog);
    scene.environmentIntensity = env.env;
    renderer.toneMappingExposure = env.exposure;

    sunDisc.position.set(sun.sunDir[0] * 150, sun.sunDir[1] * 150, sun.sunDir[2] * 150);
    sunDisc.lookAt(0, 0, 0);
    sunDiscMat.color.setHex(env.sunColor);
    sunDiscMat.opacity = clamp((sun.elevDeg + 2) / 5, 0, 1) * (1 - nb);
    sunDisc.visible = sunDiscMat.opacity > 0.01;

    moonDisc.position.set(sun.moonDir[0] * 150, sun.moonDir[1] * 150, sun.moonDir[2] * 150);
    moonDisc.lookAt(0, 0, 0);
    moonDiscMat.opacity = clamp((sun.night - 0.12) * 1.2, 0, 0.95);
    moonDisc.visible = moonDiscMat.opacity > 0.01;

    starMat.opacity = Math.pow(env.night, 1.4) * 0.9;
    stars.visible = starMat.opacity > 0.01;

    // Emissives and interior lights follow the interior factor.
    const inside = env.interior;
    emitters.forEach(({ mat, base }) => {
      mat.emissiveIntensity = base * inside;
    });
    glassMat.emissiveIntensity = 0.2 * inside;
    waterMat.envMapIntensity = 0.5 + 0.8 * (1 - env.night);
    waterMat.color.setHex(env.night > 0.6 ? 0x08131b : 0x0d2331);
    waterMat.emissive.setHex(env.skyHorizon);
    waterMat.emissiveIntensity = 0.03 + 0.09 * env.glow * (1 - env.night * 0.7);
    pointLights.forEach((pl) => {
      if (pl === fireLight) return;
      pl.intensity = pl.userData.base * inside;
    });
    renderer.shadowMap.needsUpdate = true;
    if (telemetryEl) telemetryEl.dataset.sun = String(sun.elevDeg.toFixed(1));
  }

  let frames = 0;
  let rendered = 0;

  function renderOnce(now) {
    const w = Math.max(1, canvas.clientWidth);
    const h = Math.max(1, canvas.clientHeight);
    // Cutaway animation
    if (reduced) cutAnim = cutTarget;
    // Camera easing
    if (reduced) {
      cur.theta = dest.theta; cur.phi = dest.phi; cur.radius = dest.radius;
      target.copy(destTarget);
    }
    const rEff = cur.radius * radiusFactor;
    const sp = Math.sin(cur.phi) * rEff;
    camera.position.set(
      target.x + sp * Math.sin(cur.theta),
      target.y + Math.cos(cur.phi) * rEff,
      target.z + sp * Math.cos(cur.theta)
    );
    camera.lookAt(target);

    roof.position.y = cutAnim * 9.5;
    roof.visible = cutAnim < 0.985;
    pendants.visible = cutAnim < 0.42;
    shell.scale.y = 1 - 0.74 * cutAnim;
    shell.position.y = 0;
    if (Math.abs(cutAnim - lastCutShadow) > 0.004) {
      lastCutShadow = cutAnim;
      renderer.shadowMap.needsUpdate = true;
    }
    plan.visible = cutAnim > 0.015;
    planMats.forEach(({ mat, base }) => {
      mat.opacity = base * clamp(cutAnim * 1.15 - 0.05, 0, 1);
    });

    // Fire flicker + water drift
    const tt = now * 0.001;
    const fk = 0.82 + 0.12 * Math.sin(tt * 9.3) + 0.08 * Math.sin(tt * 21.7 + 1.3);
    fireMat.emissiveIntensity = 3.4 * env.interior * fk;
    fireLight.intensity = fireLight.userData.base * env.interior * fk;
    waterTex.offset.x = (tt * 0.012) % 1;
    waterTex.offset.y = (tt * 0.018) % 1;

    // Projected room labels for cutaway
    const keyList = Object.keys(labels);
    if (keyList.length) {
      const anchors = {
        kitchen: [-4.35, 0.9, -0.4], living: [-0.9, 0.9, 1.4], sleep: [4.15, 0.9, -1.9], engawa: [0, 0.7, 5.12],
      };
      const v = new THREE.Vector3();
      keyList.forEach((k) => {
        const el = labels[k];
        if (!el) return;
        const a = anchors[k] || [0, 0.8, 0];
        v.set(a[0], a[1], a[2]).project(camera);
        const sx = (v.x * 0.5 + 0.5) * w;
        const sy = (-v.y * 0.5 + 0.5) * h;
        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
        el.style.opacity = cutAnim > 0.55 ? String(clamp((cutAnim - 0.55) / 0.3, 0, 1)) : '0';
        el.dataset.visible = cutAnim > 0.55 ? '1' : '0';
      });
    }

    renderer.render(scene, camera);
    rendered += 1;
    if (telemetryEl) {
      telemetryEl.dataset.az = String((((cur.theta / DEG) % 360 + 360) % 360).toFixed(1));
      telemetryEl.dataset.el = String((90 - cur.phi / DEG).toFixed(1));
      telemetryEl.dataset.r = String(rEff.toFixed(1));
      telemetryEl.dataset.cutaway = cutAnim > 0.5 ? 'true' : 'false';
      telemetryEl.dataset.cut = cutAnim.toFixed(2);
      telemetryEl.dataset.frames = String(frames);
      telemetryEl.dataset.rendered = String(rendered);
      telemetryEl.dataset.ready = '1';
    }
  }

  let rafId = 0;
  let running = false;
  let visible = true;
  let last = 0;

  function tick(now) {
    rafId = 0;
    if (!visible) {
      running = false;
      return;
    }
    const dt = Math.min(0.3, last ? (now - last) / 1000 : 0.016);
    last = now;
    frames += 1;

    if (!reduced) {
      // gentle auto-drift when idle in exterior view
      if (!dragging && cutTarget < 0.5 && cutAnim < 0.2 && now - lastInteract > 2600) {
        dest.theta += 0.00028;
      }
      if (!dragging) {
        dest.theta += velTheta;
        dest.phi = clamp(dest.phi + velPhi, 0.2, 1.42);
        velTheta *= 0.9;
        velPhi *= 0.9;
      }
      const k = 1 - Math.exp(-dt * 7.5);
      cur.theta = lerp(cur.theta, dest.theta, k);
      cur.phi = lerp(cur.phi, dest.phi, k);
      cur.radius = lerp(cur.radius, dest.radius, k);
      target.lerp(destTarget, k);
      cutAnim = lerp(cutAnim, cutTarget, 1 - Math.exp(-dt * 4.2));
      if (Math.abs(cutAnim - cutTarget) < 0.002) cutAnim = cutTarget;
    }
    renderOnce(now);

    if (!reduced) {
      rafId = requestAnimationFrame(tick);
    } else {
      running = false;
    }
  }

  function requestRender() {
    if (running) return;
    if (reduced) {
      // one frame, synchronous
      renderOnce(performance.now());
      return;
    }
    running = true;
    last = 0;
    rafId = requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------ pointer orbit */
  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    dragging = true;
    pointerId = e.pointerId;
    lastX = e.clientX;
    lastY = e.clientY;
    velTheta = 0;
    velPhi = 0;
    lastInteract = performance.now();
    try { canvas.setPointerCapture(e.pointerId); } catch { /* noop */ }
    canvas.classList.add('is-dragging');
  }
  function onPointerMove(e) {
    if (!dragging || e.pointerId !== pointerId) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    const dTheta = -dx * 0.0056;
    const dPhi = -dy * 0.0042;
    dest.theta += dTheta;
    dest.phi = clamp(dest.phi + dPhi, cutTarget > 0.5 ? 0.2 : 0.42, cutTarget > 0.5 ? 0.98 : 1.45);
    velTheta = dTheta * 0.65;
    velPhi = dPhi * 0.65;
    lastInteract = performance.now();
    if (reduced) {
      cur.theta = dest.theta;
      cur.phi = dest.phi;
      renderOnce(performance.now());
    }
  }
  function onPointerUp(e) {
    if (e.pointerId !== pointerId) return;
    dragging = false;
    pointerId = null;
    canvas.classList.remove('is-dragging');
    lastInteract = performance.now();
    if (reduced) requestRender();
  }
  function onWheel(e) {
    e.preventDefault();
    const f = 1 + clamp(e.deltaY, -120, 120) * 0.0009;
    dest.radius = clamp(dest.radius * f, 16, 55);
    lastInteract = performance.now();
    if (reduced) {
      cur.radius = dest.radius;
      renderOnce(performance.now());
    }
  }
  function onKey(e) {
    const step = 0.16;
    let used = true;
    if (e.key === 'ArrowLeft') dest.theta -= step;
    else if (e.key === 'ArrowRight') dest.theta += step;
    else if (e.key === 'ArrowUp') dest.phi = clamp(dest.phi - step * 0.7, 0.2, 1.42);
    else if (e.key === 'ArrowDown') dest.phi = clamp(dest.phi + step * 0.7, 0.2, 1.42);
    else if (e.key === '=' || e.key === '+') dest.radius = clamp(dest.radius * 0.92, 16, 55);
    else if (e.key === '-' || e.key === '_') dest.radius = clamp(dest.radius * 1.08, 16, 55);
    else used = false;
    if (used) {
      e.preventDefault();
      lastInteract = performance.now();
      if (reduced) {
        cur.theta = dest.theta;
        cur.phi = dest.phi;
        cur.radius = dest.radius;
        renderOnce(performance.now());
      }
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('keydown', onKey);

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(frame) : null;
  if (ro) ro.observe(canvas);
  window.addEventListener('resize', frame);

  const io = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver((entries) => {
      entries.forEach((en) => { visible = en.isIntersecting; });
      if (visible) requestRender();
    }, { threshold: 0.02 })
    : null;
  if (io) io.observe(canvas);

  /* ------------------------------------------------------------ public API */
  applySun(time);
  frame();
  // first frame synchronously so there is never an empty hero
  renderOnce(performance.now());
  if (onReady) onReady();
  requestRender();

  return {
    setTime(t) {
      time = clamp(t, 6, 22);
      applySun(time);
      if (reduced) renderOnce(performance.now());
    },
    setCutaway(on) {
      const next = on ? 1 : 0;
      if (next === cutTarget) return;
      cutTarget = next;
      if (next === 1) {
        savedExt = { theta: dest.theta, phi: dest.phi, radius: dest.radius };
        dest.theta = 0.05;
        dest.phi = 0.36;
        dest.radius = 27.5;
        destTarget.copy(CUT_TARGET);
      } else {
        dest.theta = savedExt.theta;
        dest.phi = savedExt.phi;
        dest.radius = savedExt.radius;
        destTarget.copy(EXT_TARGET);
      }
      velTheta = 0;
      velPhi = 0;
      lastInteract = performance.now();
      if (reduced) {
        cutAnim = cutTarget;
        cur.theta = dest.theta; cur.phi = dest.phi; cur.radius = dest.radius;
        target.copy(destTarget);
        renderOnce(performance.now());
      }
    },
    setReducedMotion(on) {
      reduced = !!on;
      if (reduced) {
        cur.theta = dest.theta; cur.phi = dest.phi; cur.radius = dest.radius;
        target.copy(destTarget);
        cutAnim = cutTarget;
        renderOnce(performance.now());
      } else {
        requestRender();
      }
    },
    resetView() {
      if (cutTarget > 0.5) {
        dest.theta = 0.05; dest.phi = 0.36; dest.radius = 27.5;
      } else {
        dest.theta = 0.5; dest.phi = 1.38; dest.radius = 35.5;
      }
      lastInteract = performance.now();
      if (reduced) {
        cur.theta = dest.theta; cur.phi = dest.phi; cur.radius = dest.radius;
        renderOnce(performance.now());
      }
    },
    dispose() {
      if (rafId) cancelAnimationFrame(rafId);
      ro?.disconnect();
      io?.disconnect();
      window.removeEventListener('resize', frame);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('keydown', onKey);
      envTex.dispose();
      scene.traverse((o) => {
        if (o.isMesh || o.isPoints || o.isLine) {
          o.geometry?.dispose?.();
          const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
          mats.forEach((m) => {
            Object.values(m).forEach((v) => { if (v && v.isTexture) v.dispose(); });
            m.dispose?.();
          });
        }
      });
      renderer.dispose();
    },
  };
}
