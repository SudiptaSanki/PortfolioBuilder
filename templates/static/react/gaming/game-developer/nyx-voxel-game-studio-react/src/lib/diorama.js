import * as THREE from 'three';

/* ------------------------------------------------------------------------------------------------
   Nyx & Voxel — Three.js isometric voxel diorama engine
   ------------------------------------------------------------------------------------------------
   A hand-built floating archipelago rendered with instanced voxels:
     - stepped floating islands (grass top, layered rock cliff, hanging crystals)
     - live GLSL water plane with rain ripples + waterfall sheet
     - a glowing beacon tower with twin orbiting rings + additive light beam
     - voxel pines, lantern path, observatory cabin, ruin arch and crystal groves
     - three lighting modes (Daylight / Dusk / Neon Night) smoothly lerped live
     - three weather modes (Clear / Fireflies / Rain) with GPU particle systems
     - drag-to-orbit camera with inertia + gentle idle drift
   ------------------------------------------------------------------------------------------------ */

const S = 0.74; // voxel grid pitch
const TOP_Y = 0.355; // top surfaces after cube size 0.71

function hash2(x, z) {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function makeGlowTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,0.72)');
  g.addColorStop(0.2, 'rgba(255,255,255,0.55)');
  g.addColorStop(0.48, 'rgba(255,255,255,0.2)');
  g.addColorStop(0.78, 'rgba(255,255,255,0.05)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* Palettes — every colour/numeric in the scene interpolates between these live. */
function makePalettes() {
  const C = (hex) => new THREE.Color(hex);
  const base = {
    sky: C(0x0b1a2e),
    fogNear: 24,
    fogFar: 58,
    hemiSky: C(0xbfe9ff),
    hemiGround: C(0x1f594d),
    hemiInt: 0.46,
    sunColor: C(0xfff1d0),
    sunInt: 1.18,
    sunPos: [8, 15, 9],
    fillColor: C(0x7dd3fc),
    fillInt: 0.26,
    fillPos: [-9, 7, -7],
    ambientColor: C(0x93c5fd),
    ambientInt: 0.15,
    beacon: C(0x34d399),
    beaconEmissive: 0.62,
    beaconLight: 4.2,
    crystalMint: C(0x34d399),
    crystalCoral: C(0xfb7185),
    crystalEmissive: 0.56,
    lanternEmit: 0.92,
    lanternWarm: C(0xfbbf24),
    lanternCoral: C(0xfb7185),
    pondColor: C(0x0a4845),
    pondEmissive: C(0x14b8a6),
    pondEmissiveInt: 0.25,
    waterA: C(0x0b6e6a),
    waterB: C(0x38bdf8),
    waterFoam: C(0xd5fbf3),
    waterfallA: C(0x38bdf8),
    waterfallB: C(0xe0f7ff),
    starsOpacity: 0.0,
    glowOpacity: 0.34,
    cloudColor: C(0xf8fafc),
    cloudEmissive: C(0x93c5fd),
    cloudEmissiveInt: 0.3,
    fireflyA: C(0x34d399),
    fireflyB: C(0xfde68a),
    rainColor: C(0xa5f3fc),
    ringOpacity: 0.24,
    beamOpacity: 0.055,
    pondLight: 1.8
  };
  return {
    daylight: base,
    dusk: {
      ...base,
      sky: C(0x1a0c2e),
      fogNear: 21,
      fogFar: 52,
      hemiSky: C(0xffa07a),
      hemiGround: C(0x3a2066),
      hemiInt: 0.4,
      sunColor: C(0xff8a5c),
      sunInt: 1.02,
      sunPos: [-8, 7.5, 9],
      fillColor: C(0xa78bfa),
      fillInt: 0.34,
      fillPos: [8, 8, -8],
      ambientColor: C(0xc4b5fd),
      ambientInt: 0.14,
      beacon: C(0xfb7185),
      beaconEmissive: 0.8,
      beaconLight: 5.6,
      crystalMint: C(0x5eead4),
      crystalCoral: C(0xfb7185),
      crystalEmissive: 0.78,
      lanternEmit: 1.15,
      lanternWarm: C(0xfdba74),
      lanternCoral: C(0xfb7185),
      pondColor: C(0x27105a),
      pondEmissive: C(0x8b5cf6),
      pondEmissiveInt: 0.34,
      waterA: C(0x3b1a6e),
      waterB: C(0xfb7185),
      waterFoam: C(0xfecdd3),
      waterfallA: C(0xa78bfa),
      waterfallB: C(0xfda4af),
      starsOpacity: 0.45,
      glowOpacity: 0.48,
      cloudColor: C(0xd8c7e8),
      cloudEmissive: C(0xfb7185),
      cloudEmissiveInt: 0.32,
      fireflyA: C(0xfde68a),
      fireflyB: C(0xfb7185),
      rainColor: C(0xfbcfe8),
      ringOpacity: 0.3,
      beamOpacity: 0.08,
      pondLight: 2.6
    },
    neon: {
      ...base,
      sky: C(0x050410),
      fogNear: 16,
      fogFar: 42,
      hemiSky: C(0x34d399),
      hemiGround: C(0x1e1b4b),
      hemiInt: 0.3,
      sunColor: C(0x22d3ee),
      sunInt: 0.72,
      sunPos: [7, 12, 6],
      fillColor: C(0xfb7185),
      fillInt: 0.48,
      fillPos: [-8, 5, -7],
      ambientColor: C(0x4c1d95),
      ambientInt: 0.12,
      beacon: C(0x34d399),
      beaconEmissive: 1.18,
      beaconLight: 7.2,
      crystalMint: C(0x34d399),
      crystalCoral: C(0xfb7185),
      crystalEmissive: 1.18,
      lanternEmit: 1.45,
      lanternWarm: C(0xfb7185),
      lanternCoral: C(0x34d399),
      pondColor: C(0x052725),
      pondEmissive: C(0x34d399),
      pondEmissiveInt: 0.5,
      waterA: C(0x032523),
      waterB: C(0x34d399),
      waterFoam: C(0xbaf7d4),
      waterfallA: C(0x22d3ee),
      waterfallB: C(0x34d399),
      starsOpacity: 0.95,
      glowOpacity: 0.62,
      cloudColor: C(0xcbd5e1),
      cloudEmissive: C(0x34d399),
      cloudEmissiveInt: 0.28,
      fireflyA: C(0x34d399),
      fireflyB: C(0xfb7185),
      rainColor: C(0x6ee7b7),
      ringOpacity: 0.4,
      beamOpacity: 0.115,
      pondLight: 3.6
    }
  };
}

function clonePalette(p) {
  const out = {};
  for (const k of Object.keys(p)) {
    const v = p[k];
    if (v instanceof THREE.Color) out[k] = v.clone();
    else if (Array.isArray(v)) out[k] = [...v];
    else out[k] = v;
  }
  return out;
}

export function createDiorama(canvas, opts = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    return null;
  }
  if (!renderer || !renderer.getContext()) return null;

  const gl = renderer.getContext();
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const rendererStr = String(
    (dbg && gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) || gl.getParameter(gl.RENDERER) || ''
  );
  const software = /swiftshader|llvmpipe|software|basic render/i.test(rendererStr);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, software ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = software ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1a2e);
  scene.fog = new THREE.Fog(0x0b1a2e, 24, 58);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 140);
  const camTarget = new THREE.Vector3(0, 0.15, 0);
  const cam = {
    theta: 0.78,
    phi: 1.02,
    radius: 23,
    defaultTheta: 0.78,
    defaultPhi: 1.02,
    velTheta: 0,
    velPhi: 0,
    parX: 0,
    parY: 0,
    targetParX: 0,
    targetParY: 0,
    dragging: false,
    idle: 0
  };

  const palettes = makePalettes();
  let modeKey = 'daylight';
  let weatherKey = 'clear';
  let reduced = !!opts.reduced;
  let active = true;
  let raf = 0;
  let lastNow = performance.now();
  let elapsed = 0;
  let frameCount = 0;
  let fpsAccum = 0;
  let fpsFrames = 0;
  const cur = clonePalette(palettes.daylight);
  const target = clonePalette(palettes.daylight);
  let lightsDirty = true;

  /* ----------------------------------------------------------------- lights */
  const hemi = new THREE.HemisphereLight(0xbfe9ff, 0x1f594d, 1.2);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight(0x93c5fd, 0.42);
  scene.add(ambient);
  const sun = new THREE.DirectionalLight(0xfff1d0, 2.7);
  sun.position.set(8, 15, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 46;
  sun.shadow.camera.left = -10;
  sun.shadow.camera.right = 10;
  sun.shadow.camera.top = 10;
  sun.shadow.camera.bottom = -10;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.025;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0x7dd3fc, 0.85);
  fill.position.set(-9, 7, -7);
  scene.add(fill);
  const beaconLight = new THREE.PointLight(0x34d399, 16, 17, 1.8);
  beaconLight.position.set(-0.6, 2.9, -1.2);
  scene.add(beaconLight);
  const mintLight = new THREE.PointLight(0x34d399, 11, 11, 1.9);
  mintLight.position.set(3.0, 1.7, 1.4);
  scene.add(mintLight);
  const coralLight = new THREE.PointLight(0xfb7185, 10, 10, 1.9);
  coralLight.position.set(4.6, 3.1, -2.3);
  scene.add(coralLight);
  const pondLight = new THREE.PointLight(0x2dd4bf, 1.8, 6, 1.9);
  pondLight.position.set(-2.4, 0.9, 1.7);
  scene.add(pondLight);

  /* ----------------------------------------------------------------- textures/materials */
  const glowTex = makeGlowTexture();
  const glowSprites = [];
  function addGlow(x, y, z, kind, scale, opacity = 1) {
    const mat = new THREE.SpriteMaterial({
      map: glowTex,
      color: 0x34d399,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(x, y, z);
    sprite.scale.set(scale, scale, 1);
    scene.add(sprite);
    glowSprites.push({ sprite, mat, kind, scale, opacity });
    return sprite;
  }

  const voxelMat = new THREE.MeshStandardMaterial({ roughness: 0.84, metalness: 0.06, flatShading: true });
  const pondMat = new THREE.MeshStandardMaterial({
    color: 0x093f3d,
    emissive: 0x14b8a6,
    emissiveIntensity: 0.26,
    roughness: 0.36,
    metalness: 0.08
  });
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 1,
    transparent: true,
    opacity: 0.3,
    emissive: 0x93c5fd,
    emissiveIntensity: 0.3,
    flatShading: true
  });
  const crystalMintMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x34d399,
    emissiveIntensity: 1.45,
    roughness: 0.2,
    metalness: 0.18,
    flatShading: true
  });
  const crystalCoralMat = new THREE.MeshStandardMaterial({
    color: 0xfb7185,
    emissive: 0xfb7185,
    emissiveIntensity: 1.45,
    roughness: 0.2,
    metalness: 0.18,
    flatShading: true
  });
  const lanternWarmMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    emissive: 0xfbbf24,
    emissiveIntensity: 1.9,
    roughness: 0.3,
    flatShading: true
  });
  const lanternCoralMat = new THREE.MeshStandardMaterial({
    color: 0xfda4af,
    emissive: 0xfb7185,
    emissiveIntensity: 1.9,
    roughness: 0.3,
    flatShading: true
  });
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x34d399,
    emissiveIntensity: 2.1,
    roughness: 0.16,
    metalness: 0.22,
    flatShading: true
  });
  const ringMatMint = new THREE.MeshBasicMaterial({
    color: 0x34d399,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const ringMatCoral = new THREE.MeshBasicMaterial({
    color: 0xfb7185,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0x34d399,
    transparent: true,
    opacity: 0.075,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x57537a, roughness: 0.85, metalness: 0.05, flatShading: true });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b2f57, roughness: 0.88, metalness: 0.03, flatShading: true });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x7c2d4a, roughness: 0.8, metalness: 0.04, flatShading: true });
  const roofTopMat = new THREE.MeshStandardMaterial({ color: 0x9f1239, roughness: 0.8, metalness: 0.04, flatShading: true });

  /* ----------------------------------------------------------------- instanced voxels */
  const voxels = []; // { x, y, z, color, sy? }
  const pondVoxels = [];
  const cloudVoxels = [];

  const GRASS = ['#2bbf86', '#34d399', '#10b981', '#22c55e', '#16a34a', '#34d399'];
  const PATH = ['#57537a', '#6a6592', '#4a466d', '#7c77a8'];
  const ROCK = ['#2b2850', '#211f3c', '#37326b', '#1b1935', '#423a7a', '#312b5e'];
  const LEAF = ['#0f766e', '#10b981', '#059669', '#34d399', '#047857'];
  const TRUNK = ['#4c3b6e', '#3b2f57'];

  function pathDist(x, z) {
    // Winding path from the front shore to the beacon.
    const pts = [
      [0.0, 4.6],
      [0.35, 3.4],
      [-0.35, 2.25],
      [0.25, 1.05],
      [-0.35, -0.1],
      [-0.6, -1.2]
    ];
    let best = 99;
    for (let i = 0; i < pts.length - 1; i++) {
      const ax = pts[i][0];
      const az = pts[i][1];
      const bx = pts[i + 1][0];
      const bz = pts[i + 1][1];
      const vx = bx - ax;
      const vz = bz - az;
      const len2 = vx * vx + vz * vz;
      let t = ((x - ax) * vx + (z - az) * vz) / len2;
      t = Math.max(0, Math.min(1, t));
      const dx = x - (ax + vx * t);
      const dz = z - (az + vz * t);
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d < best) best = d;
    }
    return best;
  }

  function buildIsland(cx, cy, cz, layers, topRadio = 1, seed = 0, opts = {}) {
    for (const layer of layers) {
      for (let gx = -Math.ceil(layer.r) - 1; gx <= Math.ceil(layer.r) + 1; gx++) {
        for (let gz = -Math.ceil(layer.r) - 1; gz <= Math.ceil(layer.r) + 1; gz++) {
          const wx = gx * S;
          const wz = gz * S;
          const n = (hash2(gx + seed * 7.3, gz - seed * 3.1) - 0.5) * 0.9;
          const d = Math.hypot(wx, wz) + n * 0.55;
          if (d > layer.r * S) continue;
          const px = cx + wx;
          const py = cy + layer.dy;
          const pz = cz + wz;
          if (layer.top) {
            // Pond carve-out on the main island
            if (opts.pond && Math.hypot(wx - opts.pond.x, wz - opts.pond.z) < opts.pond.r) {
              continue;
            }
            // Path stones
            if (opts.path && pathDist(wx, wz) < 0.68) {
              const c = PATH[Math.floor(hash2(gx * 2.1, gz * 1.7) * PATH.length)];
              voxels.push({ x: px, y: py, z: pz, color: c });
              continue;
            }
            const edge = d > (layer.r - 0.85) * S;
            const hi = hash2(gx * 1.7 + seed, gz * 2.3 + seed);
            const c = GRASS[Math.min(GRASS.length - 1, Math.floor(hi * (edge ? 4 : GRASS.length)))];
            voxels.push({ x: px, y: py, z: pz, color: c });
          } else {
            const hi = hash2(gx * 1.3 + seed, gz * 1.9 - seed);
            // occasional glowing ore seams on cliffs
            if (hi > 0.955) voxels.push({ x: px, y: py, z: pz, color: hi > 0.98 ? '#fb7185' : '#34d399' });
            else voxels.push({ x: px, y: py, z: pz, color: ROCK[Math.floor(hi * ROCK.length)] });
          }
        }
      }
    }
  }

  // Main floating island
  buildIsland(0, 0, 0, [
    { dy: 0, r: 5.2, top: true },
    { dy: -S, r: 4.7 },
    { dy: -S * 2, r: 4.0 },
    { dy: -S * 3, r: 3.05 },
    { dy: -S * 4, r: 2.05 },
    { dy: -S * 5, r: 0.95 }
  ], 1, 1, { path: true, pond: { x: -2.35, z: 1.7, r: 1.42 } });

  // Waterfall island (back-left, elevated)
  buildIsland(-5.05, 1.72, -2.3, [
    { dy: 0, r: 2.35, top: true },
    { dy: -S, r: 1.85 },
    { dy: -S * 2, r: 1.25 },
    { dy: -S * 3, r: 0.5 }
  ], 0.9, 2, { pond: { x: -0.15, z: 0.15, r: 0.95 } });

  // Crystal-ruin islet (back-right, elevated)
  buildIsland(5.05, 1.45, -2.55, [
    { dy: 0, r: 1.95, top: true },
    { dy: -S, r: 1.5 },
    { dy: -S * 2, r: 0.9 },
    { dy: -S * 3, r: 0.35 }
  ], 0.9, 3);

  // Stepping stones (front-left & front-right)
  buildIsland(-4.5, -0.7, 2.8, [
    { dy: 0, r: 1.05, top: true },
    { dy: -S, r: 0.65 },
    { dy: -S * 2, r: 0.25 }
  ], 1, 4);
  buildIsland(4.55, -0.45, 2.95, [
    { dy: 0, r: 0.95, top: true },
    { dy: -S, r: 0.55 }
  ], 1, 5);

  /* Trees on main island & satellites (voxel clusters, added to main instanced mesh) */
  const TREE_SPOTS = [
    [-3.35, 0.1], [-3.85, -1.35], [-2.55, -2.95], [2.9, -3.0], [3.95, -0.85],
    [3.55, 2.25], [-0.85, 3.35], [-4.05, 1.85], [1.55, -3.55], [-1.9, -3.2], [1.05, 2.85]
  ];
  for (let t = 0; t < TREE_SPOTS.length; t++) {
    const [tx, tz] = TREE_SPOTS[t];
    const th = 2 + (t % 2); // 2 or 3 canopy tiers
    voxels.push({ x: tx, y: TOP_Y + 0.24, z: tz, color: TRUNK[t % 2], sy: 0.68, sx: 0.24, sz: 0.24 });
    for (let k = 0; k < th; k++) {
      const y = TOP_Y + 0.64 + k * 0.5;
      const rad = k === 0 ? 0.42 : k === 1 ? 0.33 : 0.22;
      const col = LEAF[(t + k) % LEAF.length];
      voxels.push({ x: tx + (k % 2 ? 0.08 : -0.06), y, z: tz + (k === 1 ? 0.06 : 0), color: col, sx: rad * 2, sy: 0.48, sz: rad * 2 });
      if (k < 2) {
        voxels.push({ x: tx + (k ? -0.3 : 0.28), y: y - 0.05, z: tz + (k ? 0.24 : -0.2), color: LEAF[(t + k + 2) % LEAF.length], sx: 0.5, sy: 0.42, sz: 0.5 });
      }
    }
    voxels.push({ x: tx, y: TOP_Y + 0.64 + th * 0.5 + 0.02, z: tz, color: '#6ee7b7', sx: 0.32, sy: 0.28, sz: 0.32 });
  }

  // Small trees on satellites
  for (const [tx, ty, tz] of [[-5.75, 1.72, -2.65], [4.25, 1.45, -2.0], [4.6, 1.45, -3.1]]) {
    voxels.push({ x: tx, y: ty + TOP_Y + 0.22, z: tz, color: TRUNK[0], sx: 0.22, sy: 0.62, sz: 0.22 });
    voxels.push({ x: tx, y: ty + TOP_Y + 0.62, z: tz, color: '#10b981', sx: 0.72, sy: 0.46, sz: 0.72 });
    voxels.push({ x: tx, y: ty + TOP_Y + 1.06, z: tz, color: '#34d399', sx: 0.46, sy: 0.4, sz: 0.46 });
  }

  /* Floating cloud clusters */
  const cloudSeeds = [
    [-9.6, 7.1, -5.4, 4], [9.4, 7.5, -5.8, 4], [-9.2, 7.9, 1.0, 3],
    [9.2, 8.2, 1.4, 3], [-1.6, 8.6, -8.8, 4], [2.4, 8.3, -8.2, 3]
  ];
  for (const [cx0, cy0, cz0, n] of cloudSeeds) {
    for (let i = 0; i < n; i++) {
      const ox = (hash2(cx0 + i, cz0) - 0.5) * 0.9;
      const oz = (hash2(cz0 + i, cx0) - 0.5) * 0.6;
      const oy = (hash2(cx0 + i * 3, cy0) - 0.5) * 0.24;
      const sz = 0.2 + hash2(i + cx0, i * 2 + cz0) * 0.26;
      cloudVoxels.push({ x: cx0 + ox, y: cy0 + oy, z: cz0 + oz, sx: sz, sy: sz * 0.55, sz: sz });
    }
  }

  const dummy = new THREE.Object3D();
  const colorTmp = new THREE.Color();
  function makeInstanced(list, material, castShadow = true, receiveShadow = true) {
    const geo = new THREE.BoxGeometry(0.71, 0.71, 0.71);
    const mesh = new THREE.InstancedMesh(geo, material, list.length);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = receiveShadow;
    list.forEach((v, i) => {
      dummy.position.set(v.x, v.y, v.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(v.sx || 1, v.sy || 1, v.sz || 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      colorTmp.set(v.color || '#ffffff');
      mesh.setColorAt(i, colorTmp);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    scene.add(mesh);
    return mesh;
  }
  makeInstanced(voxels, voxelMat);
  const cloudMesh = makeInstanced(cloudVoxels, cloudMat, false, false);

  /* pond water slabs sitting just below the grass rim */
  const pondSlabs = [];
  const pondSpecs = [
    [-2.35, 0.265, 1.7, 1.16],
    [-5.18, 1.72 + 0.265, -2.16, 0.68]
  ];
  for (const [px, py, pz, pr] of pondSpecs) {
    const slab = new THREE.Mesh(new THREE.CylinderGeometry(pr, pr * 0.94, 0.08, 28), pondMat);
    slab.position.set(px, py, pz);
    slab.receiveShadow = true;
    scene.add(slab);
    pondSlabs.push(slab);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(pr + 0.03, 0.022, 6, 40), ringMatMint.clone());
    rim.rotation.x = Math.PI / 2;
    rim.position.set(px, py + 0.055, pz);
    rim.material.opacity = 0.4;
    scene.add(rim);
    pondSlabs.push(rim);
  }
  cloudMesh.frustumCulled = false;

  /* ----------------------------------------------------------------- beacon tower */
  const beaconGroup = new THREE.Group();
  beaconGroup.position.set(-0.6, TOP_Y, -1.2);
  scene.add(beaconGroup);
  const ped1 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.34, 1.6), stoneMat);
  ped1.position.y = 0.17;
  ped1.castShadow = true;
  ped1.receiveShadow = true;
  beaconGroup.add(ped1);
  const ped2 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.28, 1.1), stoneMat);
  ped2.position.y = 0.48;
  ped2.castShadow = true;
  ped2.receiveShadow = true;
  beaconGroup.add(ped2);
  for (let i = 0; i < 3; i++) {
    const core = new THREE.Mesh(new THREE.BoxGeometry(0.5 - i * 0.04, 0.46, 0.5 - i * 0.04), beaconMat);
    core.position.y = 0.86 + i * 0.5;
    core.rotation.y = i * 0.45;
    core.castShadow = true;
    beaconGroup.add(core);
  }
  const beaconOrb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 0), beaconMat);
  beaconOrb.position.y = 2.42;
  beaconGroup.add(beaconOrb);

  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.038, 8, 48), ringMatMint);
  ring1.position.y = 2.42;
  ring1.rotation.x = Math.PI / 2;
  beaconGroup.add(ring1);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.32, 0.032, 8, 48), ringMatCoral);
  ring2.position.y = 2.42;
  ring2.rotation.x = Math.PI / 2.4;
  ring2.rotation.y = 0.5;
  beaconGroup.add(ring2);
  const ring3 = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.026, 8, 32), ringMatMint);
  ring3.position.y = 2.42;
  ring3.rotation.x = Math.PI / 2;
  ring3.rotation.z = 0.6;
  beaconGroup.add(ring3);

  const beam = new THREE.Mesh(new THREE.ConeGeometry(0.95, 7.6, 20, 1, true), beamMat);
  beam.position.y = 2.42 + 3.8;
  beaconGroup.add(beam);
  const beamCore = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.24, 7.2, 8, 1, true), beamMat);
  beamCore.position.y = 2.42 + 3.6;
  beaconGroup.add(beamCore);
  addGlow(-0.6, TOP_Y + 2.42, -1.2, 'beacon', 2.2, 0.9);
  addGlow(-0.6, TOP_Y + 0.88, -1.2, 'beacon', 1.5, 0.55);

  /* ----------------------------------------------------------------- cabin / observatory */
  const cabin = new THREE.Group();
  cabin.position.set(2.35, TOP_Y, -1.95);
  cabin.rotation.y = -0.18;
  scene.add(cabin);
  const cbBase = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.82, 1.22), woodMat);
  cbBase.position.y = 0.44;
  cbBase.castShadow = true;
  cbBase.receiveShadow = true;
  cabin.add(cbBase);
  const cbRoof1 = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.2, 1.56), roofMat);
  cbRoof1.position.y = 0.95;
  cbRoof1.castShadow = true;
  cabin.add(cbRoof1);
  const cbRoof2 = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.2, 1.08), roofTopMat);
  cbRoof2.position.y = 1.15;
  cbRoof2.castShadow = true;
  cabin.add(cbRoof2);
  const cbChimney = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.58, 0.22), stoneMat);
  cbChimney.position.set(0.52, 1.48, -0.34);
  cbChimney.castShadow = true;
  cabin.add(cbChimney);
  const winMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
  const win1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.06), winMat);
  win1.position.set(-0.34, 0.5, 0.62);
  cabin.add(win1);
  const win2 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.06), winMat);
  win2.position.set(0.24, 0.5, 0.62);
  cabin.add(win2);
  addGlow(2.0, TOP_Y + 0.55, -1.2, 'warm', 1.5, 0.8);

  /* ----------------------------------------------------------------- path lanterns */
  const LANTERNS = [
    [0.95, 3.75, 'warm'], [-1.05, 2.55, 'coral'], [0.95, 1.25, 'warm'],
    [-1.15, 0.0, 'coral'], [0.6, -1.35, 'warm'], [0.9, 4.7, 'coral'], [-1.7, 3.2, 'warm']
  ];
  for (const [lx, lz, kind] of LANTERNS) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.52, 0.075), stoneMat);
    post.position.set(lx, TOP_Y + 0.26, lz);
    post.castShadow = true;
    scene.add(post);
    const lamp = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.2, 0.2),
      kind === 'warm' ? lanternWarmMat : lanternCoralMat
    );
    lamp.position.set(lx, TOP_Y + 0.63, lz);
    lamp.rotation.y = 0.5;
    scene.add(lamp);
    addGlow(lx, TOP_Y + 0.63, lz, kind, 1.05, 0.78);
  }

  /* ----------------------------------------------------------------- crystal groves */
  function addCrystal(x, y, z, h, r, mat, tiltX = 0, tiltZ = 0, seg = 4) {
    const geo = new THREE.ConeGeometry(r, h, seg);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y + h / 2, z);
    m.rotation.set(tiltX, 0, tiltZ);
    m.castShadow = true;
    scene.add(m);
    return m;
  }
  // Right grove on main island
  addCrystal(2.9, TOP_Y, 1.35, 1.55, 0.2, crystalMintMat, 0.08, 0.16);
  addCrystal(3.32, TOP_Y, 1.05, 1.05, 0.16, crystalMintMat, -0.18, 0.22);
  addCrystal(2.62, TOP_Y, 1.72, 0.86, 0.14, crystalCoralMat, 0.24, -0.14);
  addCrystal(3.18, TOP_Y, 1.72, 0.72, 0.12, crystalMintMat, 0.14, -0.28);
  addCrystal(2.55, TOP_Y, 1.05, 0.62, 0.11, crystalCoralMat, -0.22, -0.2);
  addGlow(2.95, TOP_Y + 0.95, 1.38, 'mint', 1.9, 0.8);

  // Island-2 (waterfall island) crystals & rune stones
  addCrystal(-6.2, 1.72 + TOP_Y, -1.75, 0.95, 0.15, crystalMintMat, 0.1, 0.3);
  addCrystal(-5.95, 1.72 + TOP_Y, -1.55, 0.62, 0.12, crystalCoralMat, -0.2, 0.28);
  addGlow(-6.1, 1.72 + TOP_Y + 0.6, -1.65, 'mint', 1.8, 0.75);

  // Island-3 (crystal ruin islet) — ruin arch + crystals
  const ruX = 5.05;
  const ruY = 1.45 + TOP_Y;
  const ruZ = -2.55;
  for (const side of [-0.78, 0.78]) {
    for (let k = 0; k < 3; k++) {
      const block = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.36, 0.34),
        k === 1 ? stoneMat : stoneMat
      );
      block.position.set(ruX + side, ruY + 0.18 + k * 0.4, ruZ);
      block.rotation.y = k * 0.06 * (side > 0 ? 1 : -1);
      block.castShadow = true;
      scene.add(block);
    }
  }
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.26, 0.42), stoneMat);
  lintel.position.set(ruX, ruY + 1.36, ruZ);
  lintel.castShadow = true;
  scene.add(lintel);
  const rune = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), beaconMat);
  rune.position.set(ruX, ruY + 1.02, ruZ);
  scene.add(rune);
  addCrystal(ruX + 0.15, ruY, ruZ + 0.68, 1.18, 0.17, crystalCoralMat, 0.1, -0.2);
  addCrystal(ruX - 0.32, ruY, ruZ + 0.58, 0.78, 0.13, crystalMintMat, -0.16, 0.2);
  addGlow(ruX, ruY + 1.02, ruZ + 0.2, 'coral', 1.65, 0.85);
  addGlow(ruX + 0.15, ruY + 0.65, ruZ + 0.68, 'coral', 1.6, 0.7);

  // Underside hanging crystals beneath main island & satellites
  const hangSpots = [
    [-1.3, -3.75, -0.9, 0.9, 0.14, crystalMintMat],
    [0.6, -4.1, -0.4, 1.15, 0.17, crystalMintMat],
    [1.4, -3.5, 0.9, 0.78, 0.13, crystalCoralMat],
    [-0.6, -3.9, 1.1, 0.7, 0.12, crystalMintMat],
    [-5.05, 1.72 - 2.5, -2.3, 0.85, 0.14, crystalMintMat],
    [5.05, 1.45 - 2.55, -2.55, 0.8, 0.13, crystalCoralMat],
    [-4.5, -2.55, 2.8, 0.55, 0.1, crystalMintMat]
  ];
  for (const [hx, hy, hz, hh, hr, hm] of hangSpots) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(hr, hh, 4), hm);
    c.position.set(hx, hy - hh / 2, hz);
    c.rotation.x = Math.PI; // point down
    scene.add(c);
  }

  /* ----------------------------------------------------------------- water plane + rings */
  const waterUniforms = {
    uTime: { value: 0 },
    uRain: { value: 0 },
    uColorA: { value: cur.waterA.clone() },
    uColorB: { value: cur.waterB.clone() },
    uFoam: { value: cur.waterFoam.clone() },
    uFog: { value: cur.sky.clone() }
  };
  const waterMat = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    transparent: true,
    depthWrite: true,
    vertexShader: `
      uniform float uTime;
      uniform float uRain;
      varying vec3 vWorld;
      varying float vH;
      void main() {
        vec3 p = position;
        float t = uTime;
        float w1 = sin(p.x * 0.55 + t * 1.05) * 0.11;
        float w2 = cos(p.y * 0.62 + t * 0.85) * 0.09;
        float w3 = sin((p.x + p.y) * 0.92 + t * 1.9) * 0.055;
        float h = (w1 + w2 + w3) * (0.85 + uRain * 0.95);
        p.z += h;
        vH = h;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform vec3 uFoam;
      uniform vec3 uFog;
      uniform float uTime;
      uniform float uRain;
      varying vec3 vWorld;
      varying float vH;
      void main() {
        float d = length(vWorld.xz);
        float fall = smoothstep(27.0, 5.0, d);
        float bands = sin(d * 1.65 - uTime * 1.35 + vH * 9.0) * 0.5 + 0.5;
        float grid = smoothstep(0.93, 1.0, max(sin(vWorld.x * 2.1) * 0.5 + 0.5, sin(vWorld.z * 2.1) * 0.5 + 0.5)) * 0.22;
        float ripples = uRain * (sin(d * 4.2 - uTime * 6.5 + sin(vWorld.x * 3.1 + vWorld.z * 2.7) * 2.0) * 0.5 + 0.5) * 0.42;
        vec3 col = mix(uColorA, uColorB, clamp(fall * 0.55 + bands * 0.34 + vH * 1.5, 0.0, 1.0));
        col = mix(col, uFoam, clamp((bands * 0.28 + grid * 0.55 + ripples) * (0.32 + fall * 0.42), 0.0, 0.85));
        col = mix(uFog, col, smoothstep(28.0, 9.0, d));
        gl_FragColor = vec4(col, 0.94);
      }
    `
  });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(46, 46, 92, 92), waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.y = -3.45;
  scene.add(water);

  // Concentric glow ripple rings around the main island's base
  const rippleRings = [];
  for (const [r, tube, mat] of [
    [5.6, 0.028, ringMatMint],
    [7.3, 0.022, ringMatMint],
    [9.1, 0.018, ringMatCoral]
  ]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 6, 72), mat.clone());
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -3.28;
    ring.material.opacity = 0.28;
    scene.add(ring);
    rippleRings.push(ring);
  }

  /* ----------------------------------------------------------------- waterfall sheet */
  const wfUniforms = {
    uTime: { value: 0 },
    uColorA: { value: cur.waterfallA.clone() },
    uColorB: { value: cur.waterfallB.clone() }
  };
  const waterfallMat = new THREE.ShaderMaterial({
    uniforms: wfUniforms,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec2 vUv;
      void main() {
        float streak = sin(vUv.x * 15.0 + sin(vUv.y * 8.0) * 1.5) * 0.5 + 0.5;
        float flow = smoothstep(0.18, 0.92, fract(vUv.y * 2.6 - uTime * 1.35 + vUv.x * 1.2));
        float edgeFade = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
        float vFade = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
        float alpha = (0.32 + streak * 0.45) * flow * edgeFade * vFade;
        gl_FragColor = vec4(mix(uColorA, uColorB, streak), alpha * 0.95);
      }
    `
  });
  const waterfall = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 2.6, 1, 14), waterfallMat);
  waterfall.position.set(-3.95, 1.72 + TOP_Y - 0.95, -2.48);
  waterfall.rotation.y = 0.62;
  scene.add(waterfall);
  addGlow(-3.92, 1.72 + TOP_Y - 2.3, -2.35, 'mint', 1.9, 0.55);

  /* ----------------------------------------------------------------- stars */
  const starCount = 520;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const r = 34 + hash2(i * 1.7, i * 0.9) * 24;
    const a = hash2(i * 2.3, i * 4.1) * Math.PI * 2;
    const y = (hash2(i * 3.1, i * 1.3) - 0.15) * 46;
    starPos[i * 3] = Math.cos(a) * r;
    starPos[i * 3 + 1] = y;
    starPos[i * 3 + 2] = Math.sin(a) * r;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starsMat = new THREE.PointsMaterial({
    color: 0xdff7ff,
    size: 0.2,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  const stars = new THREE.Points(starGeo, starsMat);
  scene.add(stars);

  /* ----------------------------------------------------------------- dust motes */
  const dustCount = 95;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (hash2(i * 1.9, i * 3.3) - 0.5) * 22;
    dustPos[i * 3 + 1] = -1 + hash2(i * 2.7, i * 0.7) * 9;
    dustPos[i * 3 + 2] = (hash2(i * 5.1, i * 1.7) - 0.5) * 18;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xbaf7d4,
    size: 0.085,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  /* ----------------------------------------------------------------- fireflies (GLSL points) */
  const ffCount = 160;
  const ffPos = new Float32Array(ffCount * 3);
  const ffPhase = new Float32Array(ffCount);
  for (let i = 0; i < ffCount; i++) {
    const a = hash2(i * 1.13, i * 2.41) * Math.PI * 2;
    const rad = 1.6 + hash2(i * 3.3, i * 0.7) * 8.2;
    ffPos[i * 3] = Math.cos(a) * rad;
    ffPos[i * 3 + 1] = -1.4 + hash2(i * 1.9, i * 4.7) * 7.8;
    ffPos[i * 3 + 2] = Math.sin(a) * rad * 0.82;
    ffPhase[i] = hash2(i * 5.3, i * 2.9) * 6.2831;
  }
  const ffGeo = new THREE.BufferGeometry();
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
  ffGeo.setAttribute('aPhase', new THREE.BufferAttribute(ffPhase, 1));
  const ffUniforms = {
    uTime: { value: 0 },
    uVisibility: { value: 0 },
    uColorA: { value: cur.fireflyA.clone() },
    uColorB: { value: cur.fireflyB.clone() },
    uSize: { value: 1.0 }
  };
  const ffMat = new THREE.ShaderMaterial({
    uniforms: ffUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aPhase;
      uniform float uTime;
      uniform float uVisibility;
      uniform float uSize;
      varying float vAlpha;
      varying float vHue;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.52 + aPhase) * 0.85;
        p.y += sin(uTime * 0.74 + aPhase * 1.7) * 0.55;
        p.z += cos(uTime * 0.43 + aPhase * 1.3) * 0.85;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float flicker = 0.55 + 0.45 * sin(uTime * 2.8 + aPhase * 5.0);
        gl_PointSize = uSize * (26.0 + 16.0 * flicker) * (18.0 / max(7.0, -mv.z));
        vAlpha = uVisibility * flicker;
        vHue = fract(aPhase * 0.37);
      }
    `,
    fragmentShader: `
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying float vAlpha;
      varying float vHue;
      void main() {
        float d = distance(gl_PointCoord, vec2(0.5));
        float core = smoothstep(0.5, 0.0, d);
        float glow = pow(core, 2.2);
        vec3 col = mix(uColorA, uColorB, smoothstep(0.35, 0.75, vHue));
        col += core * 0.45;
        gl_FragColor = vec4(col, glow * vAlpha);
      }
    `
  });
  const fireflies = new THREE.Points(ffGeo, ffMat);
  fireflies.frustumCulled = false;
  scene.add(fireflies);

  /* ----------------------------------------------------------------- rain (GLSL line segments) */
  const rainCount = 460;
  const rainPos = new Float32Array(rainCount * 2 * 3);
  const rainEnd = new Float32Array(rainCount * 2);
  const rainBase = new Float32Array(rainCount * 2 * 3);
  const rainSpeed = new Float32Array(rainCount * 2);
  const rainPhase = new Float32Array(rainCount * 2);
  for (let i = 0; i < rainCount; i++) {
    const x = (hash2(i * 1.9, i * 3.1) - 0.5) * 23;
    const z = (hash2(i * 4.3, i * 2.1) - 0.5) * 19;
    const y = hash2(i * 2.7, i * 5.9) * 15;
    const speed = 8.5 + hash2(i * 1.1, i * 6.3) * 4.5;
    const phase = hash2(i * 7.1, i * 0.9) * 14;
    for (let k = 0; k < 2; k++) {
      const idx = i * 2 + k;
      rainPos[idx * 3] = x;
      rainPos[idx * 3 + 1] = y;
      rainPos[idx * 3 + 2] = z;
      rainBase[idx * 3] = x;
      rainBase[idx * 3 + 1] = y;
      rainBase[idx * 3 + 2] = z;
      rainEnd[idx] = k;
      rainSpeed[idx] = speed;
      rainPhase[idx] = phase;
    }
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainBase, 3));
  rainGeo.setAttribute('aEnd', new THREE.BufferAttribute(rainEnd, 1));
  rainGeo.setAttribute('aSpeed', new THREE.BufferAttribute(rainSpeed, 1));
  rainGeo.setAttribute('aPhase', new THREE.BufferAttribute(rainPhase, 1));
  const rainUniforms = {
    uTime: { value: 0 },
    uVisibility: { value: 0 },
    uColor: { value: cur.rainColor.clone() }
  };
  const rainMat = new THREE.ShaderMaterial({
    uniforms: rainUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aEnd;
      attribute float aSpeed;
      attribute float aPhase;
      uniform float uTime;
      uniform float uVisibility;
      varying float vVis;
      void main() {
        vec3 p = position;
        float fall = mod(p.y - uTime * aSpeed + aPhase, 15.0) - 3.8;
        p.y = fall - aEnd * 0.62;
        p.x += sin(uTime * 0.4 + aPhase) * 0.22 + aEnd * 0.07;
        p.z += cos(uTime * 0.3 + aPhase * 1.4) * 0.12;
        vVis = uVisibility;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      varying float vVis;
      void main() {
        gl_FragColor = vec4(uColor, vVis * 0.52);
      }
    `
  });
  const rain = new THREE.LineSegments(rainGeo, rainMat);
  rain.frustumCulled = false;
  scene.add(rain);

  /* ----------------------------------------------------------------- apply palette */
  function applyPalette() {
    scene.background.copy(cur.sky);
    scene.fog.color.copy(cur.sky);
    scene.fog.near = cur.fogNear;
    scene.fog.far = cur.fogFar;

    hemi.color.copy(cur.hemiSky);
    hemi.groundColor.copy(cur.hemiGround);
    hemi.intensity = cur.hemiInt;
    ambient.color.copy(cur.ambientColor);
    ambient.intensity = cur.ambientInt;
    sun.color.copy(cur.sunColor);
    sun.intensity = cur.sunInt;
    sun.position.set(cur.sunPos[0], cur.sunPos[1], cur.sunPos[2]);
    fill.color.copy(cur.fillColor);
    fill.intensity = cur.fillInt;
    fill.position.set(cur.fillPos[0], cur.fillPos[1], cur.fillPos[2]);

    beaconLight.color.copy(cur.beacon);
    beaconLight.intensity = cur.beaconLight;
    mintLight.color.copy(cur.crystalMint);
    mintLight.intensity = cur.crystalEmissive * 3.0;
    coralLight.color.copy(cur.crystalCoral);
    coralLight.intensity = cur.crystalEmissive * 2.6;
    pondLight.color.copy(cur.pondColor);
    pondLight.intensity = cur.pondLight;

    beaconMat.color.copy(cur.beacon);
    beaconMat.emissive.copy(cur.beacon);
    beaconMat.emissiveIntensity = cur.beaconEmissive;
    ringMatMint.color.copy(cur.beacon);
    ringMatCoral.color.copy(cur.crystalCoral);
    ringMatCoral.opacity = 0.45 + cur.ringOpacity * 0.8;
    ringMatMint.opacity = 0.4 + cur.ringOpacity * 0.9;
    beamMat.color.copy(cur.beacon);
    beamMat.opacity = cur.beamOpacity;
    winMat.color.copy(cur.lanternWarm);

    crystalMintMat.color.copy(cur.crystalMint);
    crystalMintMat.emissive.copy(cur.crystalMint);
    crystalMintMat.emissiveIntensity = cur.crystalEmissive;
    crystalCoralMat.color.copy(cur.crystalCoral);
    crystalCoralMat.emissive.copy(cur.crystalCoral);
    crystalCoralMat.emissiveIntensity = cur.crystalEmissive;

    lanternWarmMat.color.copy(cur.lanternWarm);
    lanternWarmMat.emissive.copy(cur.lanternWarm);
    lanternWarmMat.emissiveIntensity = cur.lanternEmit;
    lanternCoralMat.color.copy(cur.lanternCoral);
    lanternCoralMat.emissive.copy(cur.lanternCoral);
    lanternCoralMat.emissiveIntensity = cur.lanternEmit;

    pondMat.color.copy(cur.pondColor);
    pondMat.emissive.copy(cur.pondEmissive);
    pondMat.emissiveIntensity = cur.pondEmissiveInt;

    cloudMat.color.copy(cur.cloudColor);
    cloudMat.emissive.copy(cur.cloudEmissive);
    cloudMat.emissiveIntensity = cur.cloudEmissiveInt * 0.25;

    waterUniforms.uColorA.value.copy(cur.waterA);
    waterUniforms.uColorB.value.copy(cur.waterB);
    waterUniforms.uFoam.value.copy(cur.waterFoam);
    waterUniforms.uFog.value.copy(cur.sky);
    wfUniforms.uColorA.value.copy(cur.waterfallA);
    wfUniforms.uColorB.value.copy(cur.waterfallB);
    starsMat.opacity = cur.starsOpacity;
    dustMat.opacity = 0.16 + (1 - cur.starsOpacity) * 0.2;
    ffUniforms.uColorA.value.copy(cur.fireflyA);
    ffUniforms.uColorB.value.copy(cur.fireflyB);
    rainUniforms.uColor.value.copy(cur.rainColor);

    for (const r of rippleRings) {
      r.material.color.copy(r === rippleRings[2] ? cur.crystalCoral : cur.beacon);
      r.material.opacity = cur.ringOpacity;
    }
    for (const ps of pondSlabs) {
      if (ps.geometry.type === 'TorusGeometry') {
        ps.material.color.copy(cur.pondEmissive);
        ps.material.opacity = 0.32 + cur.pondEmissiveInt * 0.4;
      }
    }
    for (const g of glowSprites) {
      const col =
        g.kind === 'beacon'
          ? cur.beacon
          : g.kind === 'mint'
            ? cur.crystalMint
            : g.kind === 'coral'
              ? cur.crystalCoral
              : cur.lanternWarm;
      g.mat.color.copy(col);
      g.mat.opacity = cur.glowOpacity * g.opacity;
    }
  }

  function snapPalette() {
    for (const k of Object.keys(cur)) {
      if (cur[k] instanceof THREE.Color) cur[k].copy(target[k]);
      else if (Array.isArray(cur[k])) cur[k] = [...target[k]];
      else cur[k] = target[k];
    }
    lightsDirty = true;
  }

  function lerpPalette(k) {
    let changed = false;
    for (const key of Object.keys(cur)) {
      const a = cur[key];
      const b = target[key];
      if (a instanceof THREE.Color) {
        a.lerp(b, k);
        if (a.getHex() !== b.getHex()) changed = true;
      } else if (Array.isArray(a)) {
        for (let i = 0; i < a.length; i++) a[i] += (b[i] - a[i]) * k;
      } else if (typeof a === 'number') {
        const next = a + (b - a) * k;
        cur[key] = Math.abs(next - b) < 0.001 ? b : next;
        if (cur[key] !== b) changed = true;
      }
    }
    // numeric keys that can differ but colors dominate; check a few key numerics
    if (!changed) {
      if (
        Math.abs(cur.hemiInt - target.hemiInt) > 0.002 ||
        Math.abs(cur.sunInt - target.sunInt) > 0.002 ||
        Math.abs(cur.starsOpacity - target.starsOpacity) > 0.002 ||
        Math.abs(cur.beamOpacity - target.beamOpacity) > 0.001
      ) {
        changed = true;
      }
    }
    if (changed) lightsDirty = true;
  }

  /* ----------------------------------------------------------------- interactivity */
  let weatherTargets = { fireflies: 0, rain: 0 };
  let weatherCur = { fireflies: 0, rain: 0 };

  let orbitCb = opts.onOrbit || null;
  let frameCb = opts.onFrame || null;
  let orbitLastDeg = -1;
  function emitOrbit() {
    const deg = Math.round((((THREE.MathUtils.radToDeg(cam.theta) % 360) + 360) % 360));
    canvas.dataset.azimuth = String(deg);
    if (deg !== orbitLastDeg) {
      orbitLastDeg = deg;
      if (orbitCb) orbitCb(deg);
    }
  }

  let downX = 0;
  let downY = 0;
  let lastX = 0;
  let lastY = 0;
  let dragMoved = false;
  let activePointer = null;

  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    cam.dragging = true;
    dragMoved = false;
    activePointer = e.pointerId;
    downX = lastX = e.clientX;
    downY = lastY = e.clientY;
    cam.velTheta = 0;
    cam.velPhi = 0;
    cam.idle = 0;
    canvas.classList.add('is-dragging');
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (err) {
      /* noop */
    }
  };
  const onPointerMove = (e) => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    if (!cam.dragging) {
      // gentle parallax for pointer position
      cam.targetParX = ((e.clientX - w / 2) / (w / 2)) * 0.55;
      cam.targetParY = -((e.clientY - h / 2) / (h / 2)) * 0.32;
      return;
    }
    if (activePointer !== null && e.pointerId !== activePointer) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    if (Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY) > 4) dragMoved = true;
    cam.theta -= dx * 0.0078;
    cam.phi = Math.max(0.62, Math.min(1.42, cam.phi - dy * 0.0052));
    cam.velTheta = -dx * 0.0078 * 34;
    cam.velPhi = -dy * 0.0052 * 22;
    cam.idle = 0;
    emitOrbit();
    if (reduced) renderStatic();
  };
  const endDrag = (e) => {
    if (activePointer !== null && e && e.pointerId !== activePointer) return;
    cam.dragging = false;
    activePointer = null;
    canvas.classList.remove('is-dragging');
    if (e && e.pointerId !== undefined) {
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (err) {
        /* noop */
      }
    }
  };
  const onPointerLeave = () => {
    cam.targetParX = 0;
    cam.targetParY = 0;
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('lostpointercapture', endDrag);

  /* ----------------------------------------------------------------- camera + resize */
  function updateCamera() {
    cam.parX += (cam.targetParX - cam.parX) * 0.06;
    cam.parY += (cam.targetParY - cam.parY) * 0.06;
    const sinPhi = Math.sin(cam.phi);
    const px = camTarget.x + cam.radius * sinPhi * Math.sin(cam.theta);
    const py = camTarget.y + cam.radius * Math.cos(cam.phi);
    const pz = camTarget.z + cam.radius * sinPhi * Math.cos(cam.theta);
    camera.position.set(px, py, pz);
    camera.lookAt(camTarget.x + cam.parX, camTarget.y + cam.parY, camTarget.z);
  }

  let viewW = 1;
  let viewH = 1;
  function resize() {
    const parent = canvas.parentElement;
    const w = Math.max(1, Math.round((parent && parent.clientWidth) || canvas.clientWidth || window.innerWidth));
    const h = Math.max(1, Math.round((parent && parent.clientHeight) || canvas.clientHeight || window.innerHeight));
    viewW = w;
    viewH = h;
    const aspect = w / h;
    camera.aspect = aspect;
    camera.fov = aspect < 0.78 ? 38 : aspect > 1.9 ? 30 : 32;
    // Fit width needed for the archipelago, with distance clamped for sane framing
    let fitW;
    if (aspect > 1.85) fitW = 22;
    else if (aspect > 1.15) fitW = 17.5;
    else fitW = 14.2;
    const vFov = (camera.fov * Math.PI) / 180;
    let r = fitW / (2 * Math.tan(vFov / 2) * aspect);
    r = Math.max(15, Math.min(46, r));
    cam.radius = r;

    // Composition nudge: on wide screens shift the diorama right (leaves room for title),
    // on portrait shift it slightly up so controls have breathing room.
    let sx = 0;
    let sy = 0;
    if (aspect > 1.25) {
      sx = -0.085;
      sy = 0.025;
    } else if (aspect < 0.8) {
      sx = 0.0;
      sy = -0.115;
    } else {
      sx = -0.03;
      sy = 0.02;
    }
    camera.setViewOffset(w, h, w * sx, h * sy, w, h);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    if (reduced) renderStatic();
  }
  resize();

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => resize()) : null;
  if (ro && canvas.parentElement) ro.observe(canvas.parentElement);
  window.addEventListener('resize', resize);

  /* ----------------------------------------------------------------- animation loop */
  function updateWorld(dt, t) {
    // palette interpolation
    if (!reduced) {
      if (lightsDirty) {
        lerpPalette(1 - Math.exp(-dt * 4.8));
        applyPalette();
      }
      // weather visibility fade
      const fk = 1 - Math.exp(-dt * 3.8);
      weatherCur.fireflies += (weatherTargets.fireflies - weatherCur.fireflies) * fk;
      weatherCur.rain += (weatherTargets.rain - weatherCur.rain) * fk;
    } else {
      weatherCur.fireflies = weatherTargets.fireflies;
      weatherCur.rain = weatherTargets.rain;
      if (lightsDirty) {
        applyPalette();
        lightsDirty = false;
      }
    }
    ffUniforms.uVisibility.value = weatherCur.fireflies;
    rainUniforms.uVisibility.value = weatherCur.rain;
    waterUniforms.uRain.value = weatherCur.rain;

    // camera orbit inertia + gentle idle rotation
    if (!reduced) {
      if (!cam.dragging) {
        cam.theta += cam.velTheta * dt;
        cam.phi = Math.max(0.62, Math.min(1.42, cam.phi + cam.velPhi * dt));
        const damp = Math.pow(0.02, dt);
        cam.velTheta *= damp;
        cam.velPhi *= damp;
        cam.idle += dt;
        if (cam.idle > 2.2) cam.theta += dt * 0.045;
      }
      updateCamera();
      if (cam.dragging || Math.abs(cam.velTheta) > 0.001) emitOrbit();
    } else {
      updateCamera();
    }

    // time-driven world motion
    const wt = reduced ? 1.2 : t;
    waterUniforms.uTime.value = wt;
    wfUniforms.uTime.value = wt;
    ffUniforms.uTime.value = wt;
    rainUniforms.uTime.value = wt;

    // beacon rings & pulsing glow
    const pulse = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(t * 2.1);
    ring1.rotation.z = wt * 0.75;
    ring2.rotation.z = -wt * 0.52;
    ring2.rotation.x = Math.PI / 2.4 + Math.sin(wt * 0.7) * 0.14;
    ring3.rotation.z = wt * 1.15;
    beaconOrb.rotation.y = wt * 0.8;
    rune.rotation.y = wt * 0.9;
    beaconMat.emissiveIntensity = cur.beaconEmissive * (0.86 + pulse * 0.32);
    beaconLight.intensity = cur.beaconLight * (0.84 + pulse * 0.34);
    crystalMintMat.emissiveIntensity = cur.crystalEmissive * (0.9 + 0.18 * Math.sin(t * 1.6 + 1.0));
    crystalCoralMat.emissiveIntensity = cur.crystalEmissive * (0.9 + 0.18 * Math.sin(t * 1.9));
    const bGlow = glowSprites[0];
    if (bGlow) {
      const s = bGlow.scale * (0.94 + pulse * 0.14);
      bGlow.sprite.scale.set(s, s, 1);
    }

    // cloud drift & bob
    cloudMesh.position.x = reduced ? 0 : Math.sin(t * 0.06) * 0.85;
    cloudMesh.position.y = reduced ? 0 : Math.sin(t * 0.32) * 0.16;

    // ripple rings breathe
    rippleRings.forEach((r, i) => {
      const s = 1 + (reduced ? 0 : Math.sin(t * 0.7 + i * 1.2) * 0.016);
      r.scale.set(s, s, 1);
    });

    // stars & dust slow rotation
    stars.rotation.y = reduced ? 0 : t * 0.008;
    dust.rotation.y = reduced ? 0 : t * 0.02;
  }

  function renderStatic() {
    if (reduced) {
      snapPalette();
      weatherCur.fireflies = weatherTargets.fireflies;
      weatherCur.rain = weatherTargets.rain;
      applyPalette();
      lightsDirty = false;
      updateCamera();
      ffUniforms.uVisibility.value = weatherCur.fireflies;
      rainUniforms.uVisibility.value = weatherCur.rain;
      waterUniforms.uRain.value = weatherCur.rain;
      waterUniforms.uTime.value = 1.2;
      wfUniforms.uTime.value = 1.2;
      ffUniforms.uTime.value = 1.2;
      rainUniforms.uTime.value = 1.2;
      ring1.rotation.z = 1.2 * 0.75;
      ring2.rotation.z = -1.2 * 0.52;
      ring3.rotation.z = 1.2 * 1.15;
      beaconOrb.rotation.y = 1.2 * 0.8;
      renderer.render(scene, camera);
      frameCount++;
      canvas.dataset.frames = String(frameCount);
    }
  }

  function frame(now) {
    if (!active || reduced) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.06, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    elapsed += dt;
    updateWorld(dt, elapsed);
    renderer.render(scene, camera);
    frameCount++;
    fpsAccum += dt;
    fpsFrames++;
    canvas.dataset.frames = String(frameCount);
    if (fpsAccum >= 0.6) {
      const fps = Math.round(fpsFrames / fpsAccum);
      canvas.dataset.fps = String(fps);
      if (frameCb) frameCb({ fps, frames: frameCount, azimuth: canvas.dataset.azimuth || '45' });
      fpsAccum = 0;
      fpsFrames = 0;
    }
  }

  function start() {
    if (reduced || !active) {
      renderStatic();
      return;
    }
    cancelAnimationFrame(raf);
    lastNow = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    cancelAnimationFrame(raf);
  }

  const onVisibility = () => {
    active = !document.hidden && canvas.dataset.inview !== '0';
    if (active) start();
    else stop();
  };
  document.addEventListener('visibilitychange', onVisibility);

  let inViewObserver = null;
  if (typeof IntersectionObserver !== 'undefined') {
    inViewObserver = new IntersectionObserver(
      (entries) => {
        const vis = entries[0] && entries[0].isIntersecting;
        canvas.dataset.inview = vis ? '1' : '0';
        if (!vis) stop();
        else if (active && !reduced) start();
      },
      { threshold: 0.01 }
    );
    inViewObserver.observe(canvas);
  }

  // initial state
  snapPalette();
  applyPalette();
  lightsDirty = false;
  updateCamera();
  start();
  emitOrbit();

  /* ----------------------------------------------------------------- public API */
  return {
    setLighting(key) {
      if (!palettes[key] || key === modeKey) return;
      modeKey = key;
      const p = palettes[key];
      for (const k of Object.keys(target)) {
        if (target[k] instanceof THREE.Color) target[k].copy(p[k]);
        else if (Array.isArray(target[k])) target[k] = [...p[k]];
        else target[k] = p[k];
      }
      if (reduced) renderStatic();
    },
    setWeather(key) {
      if (key === weatherKey) return;
      weatherKey = key;
      weatherTargets.fireflies = key === 'fireflies' ? 1 : 0;
      weatherTargets.rain = key === 'rain' ? 1 : 0;
      if (reduced) renderStatic();
    },
    setReduced(flag) {
      reduced = !!flag;
      if (reduced) {
        stop();
        // snap camera velocities so still frame is clean
        cam.velTheta = 0;
        cam.velPhi = 0;
        cam.dragging = false;
        renderStatic();
      } else {
        lightsDirty = true;
        active = canvas.dataset.inview !== '0' && !document.hidden;
        start();
      }
    },
    resetView() {
      cam.theta = cam.defaultTheta;
      cam.phi = cam.defaultPhi;
      cam.velTheta = 0;
      cam.velPhi = 0;
      cam.idle = 0;
      emitOrbit();
      if (reduced) renderStatic();
    },
    resize,
    getState() {
      return {
        mode: modeKey,
        weather: weatherKey,
        azimuth: Number(canvas.dataset.azimuth || 45),
        frames: frameCount,
        software,
        radius: cam.radius
      };
    },
    dispose() {
      active = false;
      stop();
      ro && ro.disconnect();
      inViewObserver && inViewObserver.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', endDrag);
      canvas.removeEventListener('pointercancel', endDrag);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('lostpointercapture', endDrag);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      glowTex.dispose();
      renderer.dispose();
    }
  };
}
