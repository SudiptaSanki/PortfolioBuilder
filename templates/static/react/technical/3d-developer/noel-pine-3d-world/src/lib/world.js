// Noël & Pine — the full-bleed Three.js winter snowglobe & pine village.
// One WebGL stage drives three scroll acts:
//   1. hero      — the globe turns on a walnut pedestal over a deep-pine studio
//   2. fly       — camera dives through the glass, past the cabin, up over the pines
//   3. assembly  — the snowglobe separates into dome / snowfall / village / pedestal
// plus a Season Swap (Daylight Alpine <-> Lantern Eve) and a Shake impulse.

import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const damp = (cur, target, rate, dt) => cur + (target - cur) * (1 - Math.exp(-rate * dt));

// ---------- season palettes (day = Daylight Alpine, night = Lantern Eve) ----------
const SEASON = {
  day: {
    top: '#1c5b7c', mid: '#6fa8c2', bot: '#cfe6ef',
    glow: '#fff3d6', glowAmt: 0.95,
    fog: '#b9d7e4', fogDensity: 0.009,
    hemiSky: '#d9eef8', hemiGround: '#6d8994', hemiInt: 1.2,
    sun: '#fff5e2', sunInt: 3.1, sunPos: [5.4, 8.6, 4.4],
    rim: '#bfe6ff', rimInt: 0.95,
    env: 0.5, exposure: 1.05,
    table: '#c9dfe9',
    lamp: 0.45, windowEm: 0.85, lanternEm: 0.7, twinkle: 0.75,
    domeTint: '#e9f6fa', domeRim: '#ffffff', domeAlpha: 0.13, domeFres: 2.4,
    snowColor: '#ffffff', snowOpacity: 0.95,
    stars: 0.0, sunSprite: 0.95,
    glassTint: '#dff3f6'
  },
  night: {
    top: '#04130f', mid: '#082018', bot: '#10362b',
    glow: '#6fa9c9', glowAmt: 0.4,
    fog: '#04140f', fogDensity: 0.012,
    hemiSky: '#2a5d72', hemiGround: '#081a15', hemiInt: 0.44,
    sun: '#b9d4ff', sunInt: 0.66, sunPos: [-4.6, 7.6, 3.2],
    rim: '#4f86a8', rimInt: 0.55,
    env: 0.2, exposure: 0.98,
    table: '#0a2019',
    lamp: 3.0, windowEm: 2.6, lanternEm: 2.1, twinkle: 1.5,
    domeTint: '#a9d8e8', domeRim: '#dff3f6', domeAlpha: 0.15, domeFres: 2.9,
    snowColor: '#ffffff', snowOpacity: 0.88,
    stars: 0.95, sunSprite: 0.0,
    glassTint: '#9fd6ea'
  }
};

function mixColor(out, a, b, t) {
  out.set(a);
  _tmpColor.set(b);
  out.lerp(_tmpColor, t);
  return out;
}
const _tmpColor = new THREE.Color();

export function createWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    alpha: false
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x04140f, 0.012);
  const camera = new THREE.PerspectiveCamera(36, 1, 0.02, 140);

  // environment reflections so brass, glass and wood read as real materials
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(renderer), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.3;
    pmrem.dispose();
  } catch (e) {
    // env is a nicety; the scene still lights itself
  }

  // =====================================================================
  //  BACKDROP — gradient dome + glow + stars + sun disc
  // =====================================================================
  const backUniforms = {
    uTop: { value: new THREE.Color(SEASON.night.top) },
    uMid: { value: new THREE.Color(SEASON.night.mid) },
    uBot: { value: new THREE.Color(SEASON.night.bot) },
    uGlowColor: { value: new THREE.Color(SEASON.night.glow) },
    uGlowDir: { value: new THREE.Vector3(5.4, 8.6, 4.4).normalize() },
    uGlowAmt: { value: SEASON.night.glowAmt }
  };
  const backdrop = new THREE.Mesh(
    new THREE.SphereGeometry(70, 40, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
      uniforms: backUniforms,
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uBot;
        uniform vec3 uGlowColor; uniform vec3 uGlowDir; uniform float uGlowAmt;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
          vec3 col = mix(uBot, uMid, smoothstep(0.34, 0.54, h));
          col = mix(col, uTop, smoothstep(0.52, 0.98, h));
          float g = pow(max(dot(d, normalize(uGlowDir)), 0.0), 14.0);
          float halo = pow(max(dot(d, normalize(uGlowDir)), 0.0), 3.0) * 0.18;
          col += uGlowColor * (g * 0.85 + halo) * uGlowAmt;
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `
    })
  );
  backdrop.renderOrder = -20;
  backdrop.frustumCulled = false;
  scene.add(backdrop);

  // stars (visible in Lantern Eve)
  const starCount = 520;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const u = Math.random();
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(lerp(0.08, 1, u));
    const r = 34 + Math.random() * 18;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi) + 2;
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xe8f4ff, size: 0.16, sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false, fog: false
  });
  const stars = new THREE.Points(starGeo, starMat);
  stars.renderOrder = -15;
  scene.add(stars);

  // soft radial sprite texture (snowflakes, glints, sun, smoke)
  function radialTexture(size, inner, mid, outer) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, inner);
    grad.addColorStop(mid[0], mid[1]);
    grad.addColorStop(1, outer);
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  const flakeTex = radialTexture(64, 'rgba(255,255,255,1)', [0.45, 'rgba(255,255,255,0.85)'], 'rgba(255,255,255,0)');
  const glowTex = radialTexture(256, 'rgba(255,255,255,1)', [0.35, 'rgba(255,255,255,0.45)'], 'rgba(255,255,255,0)');

  // sun / moon disc sprite
  const sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTex, color: 0xfff2d0, transparent: true, opacity: 0.9, depthWrite: false, depthTest: false, fog: false, blending: THREE.AdditiveBlending
  }));
  sunSprite.position.set(19, 22, 16);
  sunSprite.scale.set(16, 16, 1);
  sunSprite.renderOrder = -12;
  scene.add(sunSprite);

  // =====================================================================
  //  LIGHTS
  // =====================================================================
  const hemi = new THREE.HemisphereLight(0x2a5d72, 0x081a15, 0.52);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xb9d4ff, 0.85);
  sun.position.set(-4.6, 7.6, 3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 26;
  sun.shadow.camera.left = -4.4;
  sun.shadow.camera.right = 4.4;
  sun.shadow.camera.top = 5.4;
  sun.shadow.camera.bottom = -2.2;
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.02;
  sun.target.position.set(0, 1.6, 0);
  scene.add(sun);
  scene.add(sun.target);

  const rim = new THREE.DirectionalLight(0x4f86a8, 0.55);
  rim.position.set(-5, 3.5, -6);
  scene.add(rim);

  // =====================================================================
  //  SHARED MATERIALS
  // =====================================================================
  const MAT = {
    snow: new THREE.MeshStandardMaterial({ color: 0xeef3f7, roughness: 0.96, metalness: 0 }),
    snowFlat: new THREE.MeshStandardMaterial({ color: 0xedf3fb, roughness: 0.94, metalness: 0, flatShading: true }),
    pineA: new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.86, metalness: 0.01, flatShading: true }),
    pineB: new THREE.MeshStandardMaterial({ color: 0x0f4029, roughness: 0.86, metalness: 0.01, flatShading: true }),
    pineC: new THREE.MeshStandardMaterial({ color: 0x1b5e3a, roughness: 0.86, metalness: 0.01, flatShading: true }),
    trunk: new THREE.MeshStandardMaterial({ color: 0x4a2c1a, roughness: 0.9 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x7d4c2a, roughness: 0.74, flatShading: true }),
    woodDark: new THREE.MeshStandardMaterial({ color: 0x4b2a17, roughness: 0.8 }),
    woodLight: new THREE.MeshStandardMaterial({ color: 0xb07a48, roughness: 0.7 }),
    roof: new THREE.MeshStandardMaterial({ color: 0x2b1710, roughness: 0.82 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xe3a536, roughness: 0.28, metalness: 0.95 }),
    brassDark: new THREE.MeshStandardMaterial({ color: 0x9c6a1c, roughness: 0.36, metalness: 0.9 }),
    cranberry: new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.58, metalness: 0.03 }),
    cranberryDeep: new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.62 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.42, metalness: 0.55 }),
    felt: new THREE.MeshStandardMaterial({ color: 0xf6f8fa, roughness: 1 }),
    coal: new THREE.MeshStandardMaterial({ color: 0x15110f, roughness: 0.6 }),
    carrot: new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.62 }),
    stone: new THREE.MeshStandardMaterial({ color: 0x7c8b96, roughness: 0.94 }),
    smoke: new THREE.MeshBasicMaterial({ color: 0xdfe9ee, transparent: true, opacity: 0.32, depthWrite: false }),
    glassDark: new THREE.MeshStandardMaterial({ color: 0x1c2b33, roughness: 0.25, metalness: 0.4 })
  };

  const windowMats = [];
  const lanternMats = [];
  const twinkles = [];
  const smokePuffs = [];
  const pointLamps = [];

  const mesh = (geo, mat, opts = {}) => {
    const m = new THREE.Mesh(geo, mat);
    if (opts.cast !== false) m.castShadow = true;
    if (opts.receive) m.receiveShadow = true;
    return m;
  };

  // =====================================================================
  //  TABLE SURFACE
  // =====================================================================
  const tableMat = new THREE.MeshStandardMaterial({ color: 0x0a2019, roughness: 0.92, metalness: 0 });
  const table = new THREE.Mesh(new THREE.CircleGeometry(5.4, 64), tableMat);
  table.rotation.x = -Math.PI / 2;
  table.position.y = 0;
  table.receiveShadow = true;
  scene.add(table);
  // faint engraved ring on the table beneath the pedestal
  const ringMat = new THREE.MeshStandardMaterial({ color: 0x143a2d, roughness: 0.8, metalness: 0.2 });
  const tableRing = new THREE.Mesh(new THREE.RingGeometry(2.32, 2.37, 96), ringMat);
  tableRing.rotation.x = -Math.PI / 2;
  tableRing.position.y = 0.004;
  scene.add(tableRing);

  // =====================================================================
  //  ROOT GROUPS
  // =====================================================================
  const globeGroup = new THREE.Group(); // spins
  scene.add(globeGroup);
  const pedestalGroup = new THREE.Group(); // does not move on explode
  const villageGroup = new THREE.Group();
  const snowGroup = new THREE.Group(); // particles layer
  const domeGroup = new THREE.Group();
  globeGroup.add(pedestalGroup, villageGroup, snowGroup, domeGroup);

  const DOME_CENTER_Y = 1.85;
  const DOME_R = 2.06;

  // ---------- PEDESTAL (turned walnut + brass) ----------
  const pedestalProfile = [
    [0.0, 0.0], [1.5, 0.0], [1.82, 0.035], [1.93, 0.14], [1.92, 0.27], [1.82, 0.4],
    [1.86, 0.5], [1.78, 0.6], [1.7, 0.67], [1.3, 0.7], [0.0, 0.7]
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const pedestalMat = new THREE.MeshStandardMaterial({ color: 0x2c1710, roughness: 0.52, metalness: 0.12 });
  const pedestal = mesh(new THREE.LatheGeometry(pedestalProfile, 72), pedestalMat, { receive: true });
  pedestalGroup.add(pedestal);

  const collarBrass = mesh(new THREE.TorusGeometry(1.7, 0.05, 20, 96), MAT.brass, { receive: false });
  collarBrass.rotation.x = Math.PI / 2;
  collarBrass.position.y = 0.7;
  pedestalGroup.add(collarBrass);

  const midBrass = mesh(new THREE.TorusGeometry(1.87, 0.036, 16, 96), MAT.brassDark);
  midBrass.rotation.x = Math.PI / 2;
  midBrass.position.y = 0.46;
  pedestalGroup.add(midBrass);

  // brass plaque, curved around the front of the pedestal
  const plaqueCanvas = document.createElement('canvas');
  plaqueCanvas.width = 1024;
  plaqueCanvas.height = 160;
  {
    const g = plaqueCanvas.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 160);
    grad.addColorStop(0, '#e7b552');
    grad.addColorStop(0.5, '#c9922f');
    grad.addColorStop(1, '#a87422');
    g.fillStyle = grad;
    g.fillRect(0, 0, 1024, 160);
    g.strokeStyle = 'rgba(58,32,10,0.75)';
    g.lineWidth = 4;
    g.strokeRect(12, 12, 1000, 136);
    g.fillStyle = '#2c1707';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '700 62px Georgia, "Times New Roman", serif';
    g.fillText('N O Ë L   &   P I N E', 512, 68);
    g.font = '600 30px Georgia, "Times New Roman", serif';
    g.fillText('S A I N T E - F L O C O N   ·   1 9 8 7', 512, 118);
    // small star marks
    g.font = '700 40px Georgia, serif';
    g.fillText('✦', 96, 80);
    g.fillText('✦', 928, 80);
  }
  const plaqueTex = new THREE.CanvasTexture(plaqueCanvas);
  plaqueTex.colorSpace = THREE.SRGBColorSpace;
  plaqueTex.anisotropy = 4;
  const plaqueMat = new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.34, metalness: 0.72 });
  const plaqueGeo = new THREE.CylinderGeometry(1.905, 1.915, 0.25, 48, 1, true, -0.62, 1.24);
  const plaque = mesh(plaqueGeo, plaqueMat, { cast: false });
  plaque.position.y = 0.27;
  pedestalGroup.add(plaque);

  // ring of snow resting around the foot of the dome
  const snowRing = mesh(new THREE.TorusGeometry(1.665, 0.085, 14, 88), MAT.snow, { cast: false });
  snowRing.rotation.x = Math.PI / 2;
  snowRing.position.y = 0.735;
  snowRing.scale.y = 0.7;
  pedestalGroup.add(snowRing);

  // ---------- VILLAGE — snow bowl ----------
  const SNOW_R = 1.72;
  const SNOW_CY = 0.5;
  const SNOW_YS = 0.36;
  const groundY = (x, z) => SNOW_CY + SNOW_YS * Math.sqrt(Math.max(0, SNOW_R * SNOW_R - x * x - z * z));

  {
    const geo = new THREE.SphereGeometry(SNOW_R, 64, 30, 0, Math.PI * 2, 0, Math.PI * 0.56);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const n = 1 + 0.012 * Math.sin(x * 5.3 + z * 3.1) + 0.01 * Math.cos(z * 6.4 - x * 2.2);
      pos.setXYZ(i, x * n, y * (1 + (n - 1) * 2), z * n);
    }
    geo.computeVertexNormals();
    const snowBowl = mesh(geo, MAT.snow, { receive: true });
    snowBowl.scale.y = SNOW_YS;
    snowBowl.position.y = SNOW_CY;
    villageGroup.add(snowBowl);
  }
  // subtle blue-white drift ridges (low flattened spheres)
  const drifts = [[0.95, -0.85, 0.5, 0.18], [-1.1, -0.55, 0.45, 0.16], [0.1, 1.2, 0.5, 0.15], [-0.9, 0.35, 0.4, 0.13]];
  drifts.forEach(([x, z, rr, hh]) => {
    const d = mesh(new THREE.SphereGeometry(rr, 20, 12), MAT.snow, { cast: false, receive: true });
    d.scale.set(1, hh / rr, 1);
    d.position.set(x, groundY(x, z) - hh * 0.55, z);
    villageGroup.add(d);
  });

  // ---------- VILLAGE — toy workshop cabin ----------
  const cabin = new THREE.Group();
  {
    const bodyW = 0.98, bodyH = 0.6, bodyD = 0.78;
    const body = mesh(new THREE.BoxGeometry(bodyW, bodyH, bodyD), MAT.wood, { receive: true });
    body.position.y = bodyH / 2;
    cabin.add(body);
    // timber base band
    const band = mesh(new THREE.BoxGeometry(bodyW + 0.03, 0.09, bodyD + 0.03), MAT.woodDark);
    band.position.y = 0.045;
    cabin.add(band);
    // roof: gable prism (shape in XY extruded along Z)
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-0.68, 0); roofShape.lineTo(0.68, 0); roofShape.lineTo(0, 0.46); roofShape.closePath();
    const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 0.94, bevelEnabled: false });
    roofGeo.translate(0, 0, -0.47);
    const roof = mesh(roofGeo, MAT.roof);
    roof.position.y = bodyH;
    cabin.add(roof);
    // snow blanket over the roof
    const snowShape = new THREE.Shape();
    snowShape.moveTo(-0.64, 0); snowShape.lineTo(0.64, 0); snowShape.lineTo(0, 0.4); snowShape.closePath();
    const snowRoofGeo = new THREE.ExtrudeGeometry(snowShape, { depth: 0.99, bevelEnabled: false });
    snowRoofGeo.translate(0, 0, -0.495);
    const snowRoof = mesh(snowRoofGeo, MAT.snowFlat);
    snowRoof.position.set(0, bodyH + 0.075, 0);
    cabin.add(snowRoof);
    // eave trim
    const eave = mesh(new THREE.BoxGeometry(1.38, 0.035, 0.06), MAT.woodDark);
    eave.position.set(0, bodyH + 0.01, 0.47);
    cabin.add(eave);

    // front door
    const door = mesh(new THREE.BoxGeometry(0.17, 0.33, 0.03), MAT.cranberryDeep);
    door.position.set(0, 0.17, bodyD / 2 + 0.012);
    cabin.add(door);
    const knob = mesh(new THREE.SphereGeometry(0.018, 10, 8), MAT.brass);
    knob.position.set(0.055, 0.18, bodyD / 2 + 0.035);
    cabin.add(knob);
    const wreath = mesh(new THREE.TorusGeometry(0.055, 0.02, 10, 22), MAT.pineC);
    wreath.position.set(0, 0.25, bodyD / 2 + 0.03);
    cabin.add(wreath);
    const berry = mesh(new THREE.SphereGeometry(0.018, 8, 8), MAT.cranberry);
    berry.position.set(0, 0.25, bodyD / 2 + 0.055);
    cabin.add(berry);
    const step = mesh(new THREE.BoxGeometry(0.26, 0.045, 0.12), MAT.snowFlat);
    step.position.set(0, 0.02, bodyD / 2 + 0.09);
    cabin.add(step);

    // windows (front x2 + side x1) with glowing panes
    const winMat = new THREE.MeshStandardMaterial({
      color: 0x4a2c12, emissive: 0xffb347, emissiveIntensity: 1.2, roughness: 0.4
    });
    windowMats.push(winMat);
    const addWindow = (x, y, z, w, h, rotY) => {
      const g = new THREE.Group();
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), winMat);
      g.add(pane);
      // mullions
      const mv = new THREE.Mesh(new THREE.BoxGeometry(0.012, h, 0.012), MAT.woodDark);
      const mh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.012, 0.012), MAT.woodDark);
      mv.position.z = 0.008; mh.position.z = 0.008;
      g.add(mv, mh);
      // shutters
      const sh1 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.28, h * 1.06, 0.02), MAT.cranberry);
      sh1.position.set(-w * 0.68, 0, 0.004);
      const sh2 = sh1.clone(); sh2.position.x = w * 0.68;
      g.add(sh1, sh2);
      // sill (snow-dusted)
      const sill = new THREE.Mesh(new THREE.BoxGeometry(w * 1.25, 0.028, 0.05), MAT.snowFlat);
      sill.position.set(0, -h * 0.56, 0.02);
      g.add(sill);
      g.position.set(x, y, z);
      g.rotation.y = rotY;
      cabin.add(g);
      return g;
    };
    addWindow(-0.29, 0.37, bodyD / 2 + 0.006, 0.15, 0.18, 0);
    addWindow(0.29, 0.37, bodyD / 2 + 0.006, 0.15, 0.18, 0);
    addWindow(bodyW / 2 + 0.006, 0.37, 0.0, 0.17, 0.18, Math.PI / 2);

    // chimney + snow cap + smoke puffs
    const chimney = mesh(new THREE.BoxGeometry(0.15, 0.5, 0.15), MAT.woodDark);
    chimney.position.set(0.3, bodyH + 0.3, -0.16);
    cabin.add(chimney);
    const chimSnow = mesh(new THREE.BoxGeometry(0.19, 0.055, 0.19), MAT.snowFlat);
    chimSnow.position.set(0.3, bodyH + 0.57, -0.16);
    cabin.add(chimSnow);
    for (let i = 0; i < 6; i++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), MAT.smoke);
      puff.position.set(0.3, bodyH + 0.62 + i * 0.11, -0.16);
      puff.userData = { phase: i / 6, baseX: 0.3, baseZ: -0.16, baseY: bodyH + 0.6 };
      cabin.add(puff);
      smokePuffs.push(puff);
    }

    // string of eaves lights along the front
    const eaveColors = [0xdc2626, 0xf59e0b, 0xf8fafc, 0xf59e0b, 0xdc2626, 0xf8fafc, 0xf59e0b];
    const twinkleMats = eaveColors.map((c, i) => {
      const m = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1.5, roughness: 0.5 });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), m);
      bulb.position.set(-0.54 + i * 0.18, bodyH - 0.02 - Math.abs(i - 3) * 0.012, 0.44);
      cabin.add(bulb);
      twinkles.push({ mat: m, phase: i * 0.9 });
      return m;
    });
    cabin.userData.twinkleMats = twinkleMats;
  }
  cabin.position.set(-0.36, groundY(-0.36, -0.2) - 0.02, -0.2);
  cabin.rotation.y = 0.34;
  villageGroup.add(cabin);
  cabin.updateMatrixWorld(true);

  // warm light spilling from the cabin windows
  {
    const wp = new THREE.Vector3(0, 0.45, 0.75).applyMatrix4(cabin.matrix);
    wp.y = groundY(wp.x, wp.z) + 0.42;
    const wl = new THREE.PointLight(0xffb04a, 1.6, 3.4, 2);
    wl.position.copy(wp);
    villageGroup.add(wl);
    pointLamps.push({ light: wl, day: 0.35, night: 1.75 });
  }

  // ---------- VILLAGE — flocked pines ----------
  function makePine(scale, variant, ornaments) {
    const g = new THREE.Group();
    const trunk = mesh(new THREE.CylinderGeometry(0.04 * scale, 0.05 * scale, 0.24 * scale, 8), MAT.trunk);
    trunk.position.y = 0.12 * scale;
    g.add(trunk);
    const mats = [MAT.pineB, MAT.pineA, MAT.pineC];
    const layers = 4;
    for (let i = 0; i < layers; i++) {
      const r = (0.27 - i * 0.055) * scale;
      const h = 0.36 * scale;
      const cy = (0.27 + i * 0.205) * scale;
      const cone = mesh(new THREE.ConeGeometry(r, h, 9, 1), mats[(i + variant) % 3]);
      cone.position.y = cy;
      cone.rotation.y = (i * 0.37 + variant * 0.5) % (Math.PI * 2);
      g.add(cone);
      const snowCone = mesh(new THREE.ConeGeometry(r * 0.97, h * 0.55, 9, 1), MAT.snowFlat);
      snowCone.position.y = cy + h * 0.225;
      snowCone.rotation.y = cone.rotation.y;
      g.add(snowCone);
    }
    const tip = mesh(new THREE.SphereGeometry(0.035 * scale, 8, 8), variant % 3 === 0 ? MAT.gold : MAT.snowFlat);
    tip.position.y = (0.27 + (layers - 1) * 0.205 + 0.19) * scale;
    g.add(tip);
    if (ornaments) {
      const ornMats = [MAT.cranberry, MAT.gold, MAT.snowFlat];
      ornaments.forEach(([ang, y, matI, r]) => {
        const o = mesh(new THREE.SphereGeometry(0.035 * scale, 10, 8), ornMats[matI % 3], { cast: false });
        o.position.set(Math.sin(ang) * r * scale, y * scale, Math.cos(ang) * r * scale);
        g.add(o);
      });
    }
    return g;
  }

  const pineSpots = [
    [-1.16, -0.28, 0.98, 0, [[0.4, 0.55, 0, 0.17], [2.6, 0.72, 1, 0.13]]],
    [-0.92, -0.98, 0.82, 1, [[1.1, 0.6, 0, 0.15]]],
    [-0.2, -1.22, 0.92, 2, [[3.3, 0.66, 1, 0.14], [0.8, 0.5, 2, 0.16]]],
    [0.62, -1.06, 1.06, 0, [[0.9, 0.62, 1, 0.16], [2.2, 0.78, 0, 0.12]]],
    [1.14, -0.62, 0.86, 1, [[4.0, 0.52, 0, 0.15]]],
    [1.28, 0.3, 1.04, 2, [[1.7, 0.68, 1, 0.15], [3.6, 0.84, 0, 0.11]]],
    [0.86, 0.94, 0.8, 1, [[2.9, 0.56, 0, 0.15]]],
    [-0.26, 1.12, 0.86, 0, [[0.5, 0.58, 1, 0.15]]],
    [-1.14, 0.8, 0.78, 2, [[1.9, 0.54, 0, 0.15]]]
  ];
  pineSpots.forEach(([x, z, s, variant, orns]) => {
    const p = makePine(s, variant, orns);
    p.position.set(x, groundY(x, z) - 0.04, z);
    p.rotation.y = (x * 3.1 + z * 1.7) % (Math.PI * 2);
    villageGroup.add(p);
  });

  // ---------- VILLAGE — wool snowman ----------
  const snowman = new THREE.Group();
  {
    const b1 = mesh(new THREE.SphereGeometry(0.21, 24, 18), MAT.felt, { receive: true }); b1.position.y = 0.17; snowman.add(b1);
    const b2 = mesh(new THREE.SphereGeometry(0.155, 22, 16), MAT.felt); b2.position.y = 0.44; snowman.add(b2);
    const b3 = mesh(new THREE.SphereGeometry(0.11, 20, 16), MAT.felt); b3.position.y = 0.65; snowman.add(b3);
    // scarf
    const scarf = mesh(new THREE.TorusGeometry(0.105, 0.032, 10, 26), MAT.cranberry);
    scarf.rotation.x = Math.PI / 2; scarf.position.y = 0.555; snowman.add(scarf);
    const tail = mesh(new THREE.BoxGeometry(0.06, 0.18, 0.03), MAT.cranberry);
    tail.position.set(0.1, 0.47, 0.09); tail.rotation.z = -0.25; snowman.add(tail);
    // top hat
    const hat = mesh(new THREE.CylinderGeometry(0.082, 0.086, 0.15, 16), MAT.coal); hat.position.y = 0.79; snowman.add(hat);
    const brim = mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.022, 18), MAT.coal); brim.position.y = 0.715; snowman.add(brim);
    const hatBand = mesh(new THREE.TorusGeometry(0.085, 0.014, 8, 22), MAT.cranberry);
    hatBand.rotation.x = Math.PI / 2; hatBand.position.y = 0.745; snowman.add(hatBand);
    // face
    [-0.038, 0.038].forEach((ex) => {
      const eye = mesh(new THREE.SphereGeometry(0.015, 8, 8), MAT.coal); eye.position.set(ex, 0.675, 0.098); snowman.add(eye);
    });
    for (let i = 0; i < 4; i++) {
      const btn = mesh(new THREE.SphereGeometry(0.017, 8, 8), MAT.coal);
      btn.position.set(0.03 * Math.sin(i * 1.3), 0.3 + i * 0.065, 0.2 - i * 0.012);
      snowman.add(btn);
    }
    const nose = mesh(new THREE.ConeGeometry(0.026, 0.12, 10), MAT.carrot);
    nose.rotation.x = Math.PI / 2; nose.position.set(0, 0.645, 0.16); snowman.add(nose);
    // twig arms
    const armGeo = new THREE.CylinderGeometry(0.01, 0.013, 0.3, 6);
    const armL = mesh(armGeo, MAT.trunk); armL.position.set(-0.23, 0.47, 0); armL.rotation.z = 1.05; snowman.add(armL);
    const armR = mesh(armGeo, MAT.trunk); armR.position.set(0.23, 0.47, 0); armR.rotation.z = -1.05; snowman.add(armR);
  }
  snowman.position.set(0.5, groundY(0.5, 0.5) - 0.03, 0.5);
  snowman.rotation.y = 0.25;
  snowman.scale.setScalar(1.02);
  villageGroup.add(snowman);

  // ---------- VILLAGE — lantern posts (warm point lights) ----------
  function makeLantern() {
    const g = new THREE.Group();
    const base = mesh(new THREE.CylinderGeometry(0.06, 0.075, 0.04, 10), MAT.woodDark); base.position.y = 0.02; g.add(base);
    const post = mesh(new THREE.CylinderGeometry(0.02, 0.026, 0.56, 8), MAT.coal); post.position.y = 0.3; g.add(post);
    const arm = mesh(new THREE.BoxGeometry(0.16, 0.025, 0.025), MAT.coal); arm.position.set(0.06, 0.56, 0); g.add(arm);
    const lampMat = new THREE.MeshStandardMaterial({
      color: 0xffd28a, emissive: 0xffb347, emissiveIntensity: 2.2, roughness: 0.3, transparent: true, opacity: 0.95
    });
    lanternMats.push(lampMat);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.13, 0.095), lampMat);
    glass.position.set(0.12, 0.47, 0); g.add(glass);
    const cap = mesh(new THREE.ConeGeometry(0.085, 0.06, 4), MAT.coal); cap.rotation.y = Math.PI / 4; cap.position.set(0.12, 0.565, 0); g.add(cap);
    const foot = mesh(new THREE.BoxGeometry(0.11, 0.02, 0.11), MAT.coal); foot.position.set(0.12, 0.4, 0); g.add(foot);
    g.userData.lampPos = new THREE.Vector3(0.12, 0.47, 0);
    return g;
  }
  const lanternSpots = [[0.06, 0.86, 2.5, 2.75], [-0.92, 0.48, -1.0, 2.6], [1.0, -0.12, 2.1, 2.6]];
  lanternSpots.forEach(([x, z, ry, dist]) => {
    const l = makeLantern();
    const gy = groundY(x, z) - 0.02;
    l.position.set(x, gy, z);
    l.rotation.y = ry;
    villageGroup.add(l);
    const lp = new THREE.PointLight(0xffb347, 2.2, dist, 2);
    lp.position.set(x + Math.sin(ry) * 0.12, gy + 0.5, z + Math.cos(ry) * 0.12);
    villageGroup.add(lp);
    pointLamps.push({ light: lp, day: 0.35, night: 2.6 });
  });

  // ---------- VILLAGE — gifts, path, fence, sleigh ----------
  {
    function wrapGift(w, h, d, colorMat, ribbonMat) {
      const g = new THREE.Group();
      const box = mesh(new THREE.BoxGeometry(w, h, d), colorMat); box.position.y = h / 2; g.add(box);
      const r1 = mesh(new THREE.BoxGeometry(w * 1.02, h * 1.02, 0.024), ribbonMat, { cast: false }); r1.position.y = h / 2; g.add(r1);
      const r2 = mesh(new THREE.BoxGeometry(0.024, h * 1.02, d * 1.02), ribbonMat, { cast: false }); r2.position.y = h / 2; g.add(r2);
      const bow = mesh(new THREE.SphereGeometry(Math.min(w, d) * 0.2, 10, 8), ribbonMat); bow.position.y = h + 0.004; bow.scale.y = 0.55; g.add(bow);
      return g;
    }
    const giftSpots = [
      [-0.02, 0.34, 0.19, 0.13, 0.16, MAT.cranberry, MAT.gold, 0.4],
      [-0.66, 0.52, 0.15, 0.12, 0.14, MAT.gold, MAT.cranberryDeep, -0.3],
      [0.38, 0.16, 0.16, 0.11, 0.15, MAT.pineC, MAT.cranberry, 0.8],
      [0.74, 0.68, 0.17, 0.12, 0.14, MAT.snowFlat, MAT.cranberry, 0.1],
      [0.84, 0.5, 0.11, 0.08, 0.1, MAT.cranberry, MAT.snowFlat, 0.6]
    ];
    giftSpots.forEach(([x, z, w, h, d, m1, m2, ry]) => {
      const gift = wrapGift(w, h, d, m1, m2);
      gift.position.set(x, groundY(x, z) - 0.015, z);
      gift.rotation.y = ry;
      villageGroup.add(gift);
    });

    // stepping-stone path from the cabin door toward the snowman
    const pathStart = new THREE.Vector3(-0.2, 0, 0.2);
    const pathEnd = new THREE.Vector3(0.32, 0, 0.74);
    for (let i = 0; i < 5; i++) {
      const t = i / 4;
      const px = lerp(pathStart.x, pathEnd.x, t) + Math.sin(i * 2.1) * 0.025;
      const pz = lerp(pathStart.z, pathEnd.z, t) + Math.cos(i * 1.7) * 0.025;
      const st = mesh(new THREE.CylinderGeometry(0.062 - i * 0.004, 0.066, 0.02, 10), MAT.stone, { cast: false, receive: true });
      st.position.set(px, groundY(px, pz) + 0.004, pz);
      st.rotation.y = i * 0.8;
      villageGroup.add(st);
    }

    // low wooden fence along the front rim
    const fencePosts = [];
    for (let i = 0; i < 7; i++) {
      const a = 0.5 + i * 0.115;
      const r = 1.56;
      const fx = Math.sin(a) * r, fz = Math.cos(a) * r;
      const gy = groundY(fx, fz);
      const post = mesh(new THREE.BoxGeometry(0.035, 0.16, 0.035), MAT.woodDark);
      post.position.set(fx, gy + 0.06, fz);
      post.rotation.y = a;
      villageGroup.add(post);
      fencePosts.push(new THREE.Vector3(fx, gy + 0.1, fz));
    }
    for (let i = 0; i < fencePosts.length - 1; i++) {
      const a = fencePosts[i], b = fencePosts[i + 1];
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const len = a.distanceTo(b) + 0.02;
      const rail = mesh(new THREE.BoxGeometry(len, 0.022, 0.022), MAT.woodDark, { cast: false });
      rail.position.copy(mid);
      rail.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x);
      villageGroup.add(rail);
    }

    // a tiny wooden sleigh near the pines
    const sleigh = new THREE.Group();
    const seat = mesh(new THREE.BoxGeometry(0.2, 0.06, 0.11), MAT.cranberry); seat.position.y = 0.085; sleigh.add(seat);
    const back = mesh(new THREE.BoxGeometry(0.2, 0.11, 0.025), MAT.cranberry); back.position.set(0, 0.14, -0.05); sleigh.add(back);
    [-0.075, 0.075].forEach((rz) => {
      const runner = mesh(new THREE.BoxGeometry(0.27, 0.022, 0.022), MAT.brassDark); runner.position.set(0, 0.022, rz); sleigh.add(runner);
      const curl = mesh(new THREE.TorusGeometry(0.032, 0.011, 8, 14, Math.PI * 1.2), MAT.brassDark);
      curl.position.set(0.14, 0.045, rz); curl.rotation.z = -0.6; sleigh.add(curl);
    });
    const parcel = mesh(new THREE.BoxGeometry(0.09, 0.08, 0.08), MAT.gold); parcel.position.set(-0.02, 0.155, 0); sleigh.add(parcel);
    sleigh.position.set(0.86, groundY(0.86, 0.22) - 0.01, 0.22);
    sleigh.rotation.y = -0.75;
    villageGroup.add(sleigh);
  }

  // ---------- SNOWFALL LAYER (points inside the dome) ----------
  const FLAKES = 900;
  const snowBase = new Float32Array(FLAKES * 3);
  const snowPos = new Float32Array(FLAKES * 3);
  const snowMeta = new Float32Array(FLAKES * 3); // phase, speed, swirlFactor
  for (let i = 0; i < FLAKES; i++) {
    // random point inside sphere of radius 1.86 around (0, 1.85, 0)
    let x, y, z, d2;
    do {
      x = (Math.random() * 2 - 1) * 1.86;
      y = (Math.random() * 2 - 1) * 1.86;
      z = (Math.random() * 2 - 1) * 1.86;
      d2 = x * x + y * y + z * z;
    } while (d2 > 1.86 * 1.86);
    // keep flakes above the snow bowl rim so none hang under the pedestal
    const worldY = 1.85 + y;
    if (worldY < 0.72) { y = 0.72 - 1.85 + Math.random() * 0.2; }
    snowBase[i * 3] = x; snowBase[i * 3 + 1] = y; snowBase[i * 3 + 2] = z;
    snowPos[i * 3] = x; snowPos[i * 3 + 1] = y; snowPos[i * 3 + 2] = z;
    snowMeta[i * 3] = Math.random() * Math.PI * 2;
    snowMeta[i * 3 + 1] = 0.55 + Math.random() * 0.9;
    snowMeta[i * 3 + 2] = 0.6 + Math.random() * 0.8;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowMat = new THREE.PointsMaterial({
    map: flakeTex, color: 0xffffff, size: 0.062, sizeAttenuation: true, transparent: true,
    opacity: 0.9, depthWrite: false, alphaTest: 0.02
  });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  snowPoints.frustumCulled = false;
  snowGroup.add(snowPoints);
  snowGroup.position.set(0, DOME_CENTER_Y, 0);

  // ---------- GLASS DOME (custom fresnel shader) ----------
  const domeUniforms = {
    uTint: { value: new THREE.Color(SEASON.night.domeTint) },
    uRim: { value: new THREE.Color(SEASON.night.domeRim) },
    uAlpha: { value: SEASON.night.domeAlpha },
    uFres: { value: SEASON.night.domeFres },
    uOpacity: { value: 1.0 }
  };
  const domeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    uniforms: domeUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vN;
      varying vec3 vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uTint; uniform vec3 uRim;
      uniform float uAlpha; uniform float uFres; uniform float uOpacity;
      varying vec3 vN; varying vec3 vV;
      void main() {
        vec3 n = normalize(vN);
        vec3 v = normalize(vV);
        float f = 1.0 - abs(dot(n, v));
        float fres = pow(clamp(f, 0.0, 1.0), uFres);
        vec3 L1 = normalize(vec3(-0.5, 0.85, 0.55));
        vec3 H1 = normalize(L1 + v);
        float spec = pow(max(dot(n, H1), 0.0), 110.0);
        vec3 L2 = normalize(vec3(0.7, 0.35, 0.65));
        vec3 H2 = normalize(L2 + v);
        float spec2 = pow(max(dot(n, H2), 0.0), 26.0) * 0.22;
        vec3 col = mix(uTint, uRim, clamp(fres * 0.72 + spec, 0.0, 1.0));
        col += vec3(spec * 1.5 + spec2);
        float a = uAlpha + fres * 0.34 + spec * 0.95 + spec2 * 0.42;
        gl_FragColor = vec4(col, clamp(a, 0.0, 0.94) * uOpacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
  const domeMesh = new THREE.Mesh(new THREE.SphereGeometry(DOME_R, 72, 52), domeMat);
  domeMesh.position.y = DOME_CENTER_Y;
  domeMesh.renderOrder = 20;
  domeGroup.add(domeMesh);

  // inner thin shell for a second, softer rim
  const domeInnerMat = domeMat.clone();
  domeInnerMat.uniforms = {
    uTint: domeUniforms.uTint, uRim: domeUniforms.uRim, uAlpha: domeUniforms.uAlpha, uFres: domeUniforms.uFres, uOpacity: domeUniforms.uOpacity
  };
  domeInnerMat.side = THREE.BackSide;
  domeInnerMat.depthWrite = false;
  const domeInner = new THREE.Mesh(new THREE.SphereGeometry(DOME_R * 0.985, 48, 36), domeInnerMat);
  domeInner.position.y = DOME_CENTER_Y;
  domeInner.renderOrder = 19;
  domeGroup.add(domeInner);

  // glints on the shoulder of the glass (sprites)
  const glintMat = new THREE.SpriteMaterial({ map: glowTex, color: 0xffffff, transparent: true, opacity: 0.4, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending });
  const glint1 = new THREE.Sprite(glintMat);
  glint1.position.set(-1.32, 2.9, 1.28); glint1.scale.set(1.05, 1.9, 1); glint1.material.rotation = -0.5; glint1.renderOrder = 21;
  domeGroup.add(glint1);
  const glint2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xbfe6ff, transparent: true, opacity: 0.35, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
  glint2.position.set(1.35, 2.1, 1.25); glint2.scale.set(0.7, 1.1, 1); glint2.renderOrder = 21;
  domeGroup.add(glint2);

  // brass finial knob
  {
    const knob = mesh(new THREE.SphereGeometry(0.13, 20, 16), MAT.brass); knob.position.y = DOME_CENTER_Y + DOME_R + 0.06; domeGroup.add(knob);
    const neck = mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.09, 16), MAT.brassDark); neck.position.y = DOME_CENTER_Y + DOME_R - 0.005; domeGroup.add(neck);
    const ring = mesh(new THREE.TorusGeometry(0.17, 0.022, 10, 30), MAT.brassDark); ring.position.y = DOME_CENTER_Y + DOME_R + 0.19; ring.rotation.x = 0.4; domeGroup.add(ring);
  }

  // =====================================================================
  //  STATE + POINTER + SCROLL TRACKS
  // =====================================================================
  const state = {
    season: 'night',
    seasonTarget: 1, // 0 day, 1 night
    seasonNow: 1,
    reduced: false,
    pointerX: 0,
    pointerY: 0,
    smoothPtrX: 0,
    smoothPtrY: 0,
    shake: 0,
    swirlAngle: 0,
    heroP: 0,
    flyP: 0,
    asmP: 0,
    act: 'hero',
    exploded: 0,
    visible: true,
    width: 1,
    height: 1,
    aspect: 1.6
  };

  const camPos = new THREE.Vector3(0, 2.15, 9.7);
  const camLook = new THREE.Vector3(0, 1.55, 0);
  const tPos = new THREE.Vector3();
  const tLook = new THREE.Vector3();
  let curFov = 36;
  let curSpin = 0.55;
  let curDomeOpacity = 1;

  const flyPosCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 2.15, 9.7),
    new THREE.Vector3(1.1, 2.5, 6.5),
    new THREE.Vector3(0.35, 2.0, 3.6),
    new THREE.Vector3(0.35, 1.55, 1.72),
    new THREE.Vector3(0.98, 1.3, 1.08),
    new THREE.Vector3(0.05, 1.62, 1.36),
    new THREE.Vector3(0.55, 2.5, 2.42),
    new THREE.Vector3(1.35, 2.92, 4.6),
    new THREE.Vector3(2.5, 3.05, 7.8)
  ], false, 'centripetal', 0.5);
  const flyLookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 1.5, 0.0),
    new THREE.Vector3(0.0, 1.6, 0.0),
    new THREE.Vector3(0.0, 1.42, 0.0),
    new THREE.Vector3(-0.12, 1.32, 0.0),
    new THREE.Vector3(-0.28, 1.32, -0.12),
    new THREE.Vector3(-0.35, 1.34, -0.12),
    new THREE.Vector3(0.05, 1.5, 0.0),
    new THREE.Vector3(0.0, 1.68, 0.0),
    new THREE.Vector3(0.0, 1.85, 0.0)
  ], false, 'centripetal', 0.5);

  function onPointerMove(e) {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    state.pointerX = clamp((e.clientX / w) * 2 - 1, -1, 1);
    state.pointerY = clamp((e.clientY / h) * 2 - 1, -1, 1);
  }
  function onPointerLeave() {
    state.pointerX = 0;
    state.pointerY = 0;
  }
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerleave', onPointerLeave, { passive: true });

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    state.width = w; state.height = h; state.aspect = w / h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // re-read scroll tracks immediately
    readScroll();
  }
  window.addEventListener('resize', resize, { passive: true });

  function readScroll() {
    const vh = window.innerHeight;
    const y = window.scrollY || window.pageYOffset || 0;
    const flyEl = document.getElementById('fly');
    const asmEl = document.getElementById('assembly');
    const flyTop = flyEl ? flyEl.offsetTop : vh;
    const flyRange = flyEl ? Math.max(1, flyEl.offsetHeight - vh) : 1;
    const asmTop = asmEl ? asmEl.offsetTop : flyTop + flyRange + vh;
    const asmRange = asmEl ? Math.max(1, asmEl.offsetHeight - vh) : 1;
    state.heroP = clamp(y / Math.max(1, vh), 0, 1);
    state.flyP = clamp((y - flyTop) / flyRange, 0, 1);
    state.asmP = clamp((y - asmTop) / asmRange, 0, 1);
    if (y < flyTop) state.act = 'hero';
    else if (y < asmTop) state.act = 'fly';
    else if (y < asmTop + asmRange + vh * 0.35) state.act = 'assembly';
    else state.act = 'past';
    state.visible = state.act !== 'past';
  }
  window.addEventListener('scroll', readScroll, { passive: true });

  // ---------- season ----------
  const SEASON_KEYS_COLOR = ['top', 'mid', 'bot', 'glow', 'fog', 'hemiSky', 'hemiGround', 'sun', 'rim', 'table', 'domeTint', 'domeRim', 'snowColor'];
  const SEASON_KEYS_NUM = ['glowAmt', 'fogDensity', 'hemiInt', 'sunInt', 'rimInt', 'env', 'exposure', 'lamp', 'windowEm', 'lanternEm', 'twinkle', 'domeAlpha', 'domeFres', 'snowOpacity', 'stars', 'sunSprite'];

  function applySeason(mix) {
    const d = SEASON.day, n = SEASON.night;
    const C = (key) => mixColor(new THREE.Color(), d[key], n[key], mix);
    backUniforms.uTop.value.copy(C('top'));
    backUniforms.uMid.value.copy(C('mid'));
    backUniforms.uBot.value.copy(C('bot'));
    backUniforms.uGlowColor.value.copy(C('glow'));
    backUniforms.uGlowAmt.value = lerp(d.glowAmt, n.glowAmt, mix);
    // glow direction follows the sun/moon
    const sx = lerp(d.sunPos[0], n.sunPos[0], mix), sy = lerp(d.sunPos[1], n.sunPos[1], mix), sz = lerp(d.sunPos[2], n.sunPos[2], mix);
    backUniforms.uGlowDir.value.set(sx, sy, sz).normalize();
    sunSprite.position.set(sx * 3.1, sy * 2.9, sz * 3.1).normalize().multiplyScalar(46);
    sunSprite.material.color.copy(C('sun'));
    sunSprite.material.opacity = lerp(d.sunSprite, n.sunSprite, mix);

    scene.fog.color.copy(C('fog'));
    scene.fog.density = lerp(d.fogDensity, n.fogDensity, mix);

    hemi.color.copy(C('hemiSky'));
    hemi.groundColor.copy(C('hemiGround'));
    hemi.intensity = lerp(d.hemiInt, n.hemiInt, mix);

    sun.color.copy(C('sun'));
    sun.intensity = lerp(d.sunInt, n.sunInt, mix);
    sun.position.set(sx, sy, sz);

    rim.color.copy(C('rim'));
    rim.intensity = lerp(d.rimInt, n.rimInt, mix);

    scene.environmentIntensity = lerp(d.env, n.env, mix);
    renderer.toneMappingExposure = lerp(d.exposure, n.exposure, mix);

    tableMat.color.copy(C('table'));
    ringMat.color.copy(C('table')).multiplyScalar(0.75).lerp(new THREE.Color('#f59e0b'), 0.12);

    domeUniforms.uTint.value.copy(C('domeTint'));
    domeUniforms.uRim.value.copy(C('domeRim'));
    domeUniforms.uAlpha.value = lerp(d.domeAlpha, n.domeAlpha, mix);
    domeUniforms.uFres.value = lerp(d.domeFres, n.domeFres, mix);
    domeUniforms.uOpacity.value = curDomeOpacity;

    snowMat.color.copy(C('snowColor'));
    snowMat.opacity = lerp(d.snowOpacity, n.snowOpacity, mix);
    starMat.opacity = lerp(d.stars, n.stars, mix);

    const lampI = lerp(d.lamp, n.lamp, mix);
    const winE = lerp(d.windowEm, n.windowEm, mix);
    const lanE = lerp(d.lanternEm, n.lanternEm, mix);
    const tw = lerp(d.twinkle, n.twinkle, mix);
    windowMats.forEach((m) => { m.emissiveIntensity = winE; });
    lanternMats.forEach((m) => { m.emissiveIntensity = lanE; });
    twinkles.forEach((t) => { t.base = tw; });
    pointLamps.forEach((pl) => { pl.light.intensity = lerp(pl.day, pl.night, mix) * (1 + 0.0); });
  }

  const api = {
    setSeason(name) {
      state.season = name;
      state.seasonTarget = name === 'day' ? 0 : 1;
      if (state.reduced) {
        state.seasonNow = state.seasonTarget;
        applySeason(state.seasonNow);
      }
    },
    setReducedMotion(v) {
      state.reduced = !!v;
      state.smoothed = false;
    },
    shake() {
      if (state.reduced) {
        state.swirlAngle += 0.5;
        return;
      }
      state.shake = 1;
    },
    resize,
    getState() {
      return {
        act: state.act,
        heroP: state.heroP,
        flyP: state.flyP,
        asmP: state.asmP,
        exploded: state.exploded,
        season: state.season,
        seasonMix: state.seasonNow
      };
    },
    dispose() {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', readScroll);
      cancelAnimationFrame(rafId);
      renderer.dispose();
    }
  };

  // =====================================================================
  //  FRAME LOOP
  // =====================================================================
  let last = performance.now();
  let time = 0;
  let rafId = 0;
  let firstFrame = true;

  function poseCamera(dt) {
    const aspect = state.aspect;
    const p = state.smoothPtrX, q = state.smoothPtrY;
    let fovTarget = 36;
    let spinTarget = 0;
    let domeOpTarget = 1;
    let explodeTarget = 0;

    if (state.act === 'hero') {
      let dist = Math.max(10.3, 4.75 / (0.6495 * aspect));
      let lookY = 1.36;
      if (aspect < 0.95) lookY = 1.36 - (0.95 - aspect) * 1.9;
      else if (aspect > 1.85) {
        dist = 11.2;
        lookY = 1.1;
      }
      const hp = smoothstep(0, 1, state.heroP);
      tPos.set(p * 0.5, 2.2 + hp * 0.55 + q * 0.2, dist - hp * 1.3);
      tLook.set(0, lookY - hp * 0.3 - q * 0.1, 0);
      spinTarget = 0.62 + state.heroP * 0.35 + time * 0.085 + p * 0.28;
      fovTarget = 36;
    } else if (state.act === 'fly') {
      const t = clamp(state.flyP, 0, 1);
      flyPosCurve.getPoint(t, tPos);
      flyLookCurve.getPoint(t, tLook);
      // slight pointer drift inside the dome
      tPos.x += p * 0.06; tPos.y -= q * 0.05;
      // widen the lens on narrow screens so the interior reads
      const wantTan = 0.36; // horizontal half-tan target
      let vTan = wantTan / Math.max(aspect, 0.3);
      vTan = clamp(vTan, 0.34, 0.98);
      fovTarget = THREE.MathUtils.radToDeg(2 * Math.atan(vTan));
      spinTarget = 0;
      domeOpTarget = lerp(1, 0.5, smoothstep(0.04, 0.28, t));
      fovTarget = lerp(36, fovTarget, smoothstep(0, 0.18, t));
    } else {
      // assembly
      const a = state.asmP;
      explodeTarget = easeInOutCubic(clamp(a / 0.58, 0, 1));
      let distA = Math.max(15.4, 5.6 / (0.6495 * aspect));
      let lookY = 3.42;
      if (aspect < 0.95) lookY = 2.8;
      if (aspect > 1.85) {
        distA = Math.max(15.4, 5.6 / (0.6495 * aspect));
        lookY = 4.3;
      }
      // gentle orbit as assembly completes; an exact 3/4 view at rest
      const orb = smoothstep(0.45, 1, a);
      tPos.set(lerp(4.6, 3.1, orb) + p * 0.35, lerp(3.6, 3.15, orb) - q * 0.25, distA);
      tLook.set(-0.05, lookY, 0);
      spinTarget = 0;
      fovTarget = 36;
      domeOpTarget = lerp(0.5, 1, smoothstep(0.0, 0.12, a));
    }

    // smooth toward the target pose (instant in reduced-motion)
    const k = state.reduced ? 1 : 1 - Math.exp(-7.5 * dt);
    camPos.lerp(tPos, k);
    camLook.lerp(tLook, k);
    curFov = state.reduced ? fovTarget : curFov + (fovTarget - curFov) * k;
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    if (Math.abs(camera.fov - curFov) > 0.01) {
      camera.fov = curFov;
      camera.updateProjectionMatrix();
    }
    curDomeOpacity = state.reduced ? domeOpTarget : curDomeOpacity + (domeOpTarget - curDomeOpacity) * k;
    domeUniforms.uOpacity.value = curDomeOpacity;
    domeMesh.visible = curDomeOpacity > 0.02;
    domeInner.visible = curDomeOpacity > 0.02;

    // globe spin
    if (state.reduced) curSpin = spinTarget;
    else {
      // shortest-path damping for the spin
      let diff = spinTarget - curSpin;
      curSpin += diff * (1 - Math.exp(-4.5 * dt));
    }
    globeGroup.rotation.y = curSpin;

    // explode offsets
    state.exploded = state.reduced ? explodeTarget : state.exploded + (explodeTarget - state.exploded) * (1 - Math.exp(-7 * dt));
    const e = state.exploded * (aspect < 0.95 ? 0.84 : 1);
    villageGroup.position.y = e * 1.18;
    snowGroup.position.y = DOME_CENTER_Y + e * 2.24;
    domeGroup.position.y = e * 3.32;
    domeGroup.rotation.y = e * 0.22;
    snowGroup.rotation.y = -e * 0.15 + state.swirlAngle;
    villageGroup.rotation.y = e * 0.06;
    pedestalGroup.rotation.y = 0;
  }

  function animateSnow(t) {
    const arr = snowGeo.attributes.position.array;
    for (let i = 0; i < FLAKES; i++) {
      const bx = snowBase[i * 3], by = snowBase[i * 3 + 1], bz = snowBase[i * 3 + 2];
      const ph = snowMeta[i * 3], sp = snowMeta[i * 3 + 1], sw = snowMeta[i * 3 + 2];
      const fall = (t * 0.055 * sp + ph * 0.37) % 1; // 0..1 loop
      arr[i * 3] = bx + Math.sin(t * 0.42 * sp + ph) * 0.11;
      arr[i * 3 + 1] = by + 0.25 - fall * 0.6 + Math.sin(t * 0.3 * sp + ph * 1.7) * 0.05;
      arr[i * 3 + 2] = bz + Math.cos(t * 0.36 * sp + ph * 0.8) * 0.11;
    }
    snowGeo.attributes.position.needsUpdate = true;
  }

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    const dt = Math.min(0.2, (now - last) / 1000 || 0.016);
    last = now;
    if (document.hidden) return;

    readScroll();
    if (!state.visible) {
      if (firstFrame) { /* keep first paint */ }
      return;
    }
    firstFrame = false;

    const t = state.reduced ? 0 : (time += dt);

    // pointer + season smoothing
    if (state.reduced) {
      state.smoothPtrX = 0; state.smoothPtrY = 0;
      state.seasonNow = state.seasonTarget;
    } else {
      state.smoothPtrX = damp(state.smoothPtrX, state.pointerX, 3.2, dt);
      state.smoothPtrY = damp(state.smoothPtrY, state.pointerY, 3.2, dt);
      state.seasonNow = damp(state.seasonNow, state.seasonTarget, 3.0, dt);
      if (Math.abs(state.seasonNow - state.seasonTarget) < 0.001) state.seasonNow = state.seasonTarget;
    }
    applySeason(state.seasonNow);

    // shake impulse + wobble
    if (!state.reduced) {
      state.shake = Math.max(0, state.shake - dt * 1.45);
    }
    const sh = state.shake;
    if (sh > 0.001) {
      state.swirlAngle += dt * (0.7 + sh * 7.5);
      globeGroup.rotation.z = Math.sin(t * 26) * 0.022 * sh;
      globeGroup.rotation.x = Math.cos(t * 21) * 0.014 * sh;
    } else {
      globeGroup.rotation.z = 0;
      globeGroup.rotation.x = 0;
    }

    poseCamera(dt);

    // ambient animation
    if (!state.reduced) {
      animateSnow(t);
      snowGroup.rotation.z = Math.sin(t * 0.4) * 0.03;
      twinkles.forEach((tw) => {
        tw.mat.emissiveIntensity = (tw.base || 1.6) * (0.72 + 0.28 * Math.sin(t * 2.6 + tw.phase));
      });
      smokePuffs.forEach((puff) => {
        const f = ((t * 0.16 + puff.userData.phase) % 1);
        puff.position.y = puff.userData.baseY + 0.1 + f * 0.75;
        puff.position.x = puff.userData.baseX + Math.sin(f * 5 + puff.userData.phase * 9) * 0.07 + f * 0.12;
        const s = 0.55 + f * 2.1;
        puff.scale.setScalar(s);
        puff.material.opacity = 0.34 * (1 - f) * (1 - f);
      });
      const glintFade = 1 - Math.min(1, state.exploded * 1.5);
      glint1.material.opacity = (0.42 + 0.14 * Math.sin(t * 0.8)) * glintFade;
      glint2.material.opacity = (0.22 + 0.08 * Math.sin(t * 1.1 + 1.4)) * glintFade;
      // pulse warm lights very slightly
      const flick = 1 + Math.sin(t * 3.1) * 0.045 + Math.sin(t * 7.3) * 0.025;
      pointLamps.forEach((pl, i) => {
        const base = lerp(pl.day, pl.night, state.seasonNow);
        pl.light.intensity = base * (i === 0 ? 1 : flick);
      });
    } else {
      // static, gentle state for reduced motion
      twinkles.forEach((tw) => { tw.mat.emissiveIntensity = tw.base || 1.6; });
      smokePuffs.forEach((puff) => {
        const f = puff.userData.phase;
        puff.position.y = puff.userData.baseY + 0.1 + f * 0.6;
        puff.scale.setScalar(0.6 + f * 1.4);
        puff.material.opacity = 0.25 * (1 - f);
      });
      const glintFadeR = 1 - Math.min(1, state.exploded * 1.5);
      glint1.material.opacity = 0.45 * glintFadeR;
      glint2.material.opacity = 0.24 * glintFadeR;
    }

    renderer.render(scene, camera);
    if (typeof window !== 'undefined') window.__noelDbg = { renderer, scene, camera, state, THREE };
  }

  // initial placement
  resize();
  readScroll();
  applySeason(state.seasonNow);
  state.seasonNow = state.seasonTarget;
  // put the camera in place before the first paint
  poseCamera(1);
  camPos.copy(tPos); camLook.copy(tLook);
  camera.position.copy(camPos); camera.lookAt(camLook);
  renderer.render(scene, camera);
  rafId = requestAnimationFrame(tick);

  return api;
}
