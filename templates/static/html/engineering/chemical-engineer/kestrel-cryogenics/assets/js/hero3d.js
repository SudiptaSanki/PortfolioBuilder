/* ==========================================================================
   KESTREL CRYOGENICS — full-bleed stage
   Three.js r160 · insulated LNG vessel, cryogenic manifold, globe-valve
   battery, frost-vapour plume. Drag to orbit, scroll to dolly through.
   ========================================================================== */

import * as THREE from '../vendor/three.module.min.js';

const stage = document.querySelector('[data-cryo-stage]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;

if (stage) init(stage);

function init(root) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    if (!renderer.getContext()) throw new Error('no context');
  } catch (err) {
    root.dataset.gl = 'off';
    root.classList.add('stage--fallback');
    console.warn('[kestrel] WebGL unavailable', err);
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.55));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  root.appendChild(renderer.domElement);
  root.dataset.gl = 'on';

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x060e1b, 0.0125);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 420);
  const CAM_A = new THREE.Vector3(18.4, 11.4, 22.2);
  const CAM_B = new THREE.Vector3(-11.6, 5.2, 13.2);
  const TGT_A = new THREE.Vector3(-0.2, 3.05, 0.2);
  const TGT_B = new THREE.Vector3(2.2, 3.0, 1.9);
  const camPos = CAM_A.clone();
  const camTgt = TGT_A.clone();
  camera.position.copy(camPos);
  camera.lookAt(camTgt);

  /* ---------------------------------------------------------------- lights */
  scene.add(new THREE.HemisphereLight(0x9fd0ee, 0x06101d, 0.95));

  const key = new THREE.DirectionalLight(0xdcecfb, 2.35);
  key.position.set(19, 24, 17);
  key.castShadow = true;
  key.shadow.mapSize.set(512, 512);
  key.shadow.camera.left = -24;
  key.shadow.camera.right = 24;
  key.shadow.camera.top = 20;
  key.shadow.camera.bottom = -16;
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 70;
  key.shadow.bias = -0.0016;
  scene.add(key);

  const rim = new THREE.DirectionalLight(0x2ad4ea, 1.1);
  rim.position.set(-20, 9, -18);
  scene.add(rim);

  const amberRim = new THREE.DirectionalLight(0xf59e0b, 0.5);
  amberRim.position.set(-8, 5, 20);
  scene.add(amberRim);

  const underGlow = new THREE.PointLight(0x06b6d4, 26, 26, 2.2);
  underGlow.position.set(1.5, 0.7, 3.2);
  scene.add(underGlow);

  const warnLamp = new THREE.PointLight(0xf59e0b, 0, 12, 2);
  warnLamp.position.set(-5.4, 6.3, 0.4);
  scene.add(warnLamp);

  /* ---------------------------------------------------------------- textures */
  function radialTex(hex = '255,255,255', inner = 0.95, size = 128) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, `rgba(${hex},${inner})`);
    grad.addColorStop(0.42, `rgba(${hex},${inner * 0.42})`);
    grad.addColorStop(1, `rgba(${hex},0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  const softTex = radialTex('255,255,255', 0.9);

  // insulated shell: lagging seams + stencil marking
  function shellTex() {
    const c = document.createElement('canvas');
    c.width = 2048;
    c.height = 1024;
    const g = c.getContext('2d');
    g.fillStyle = '#dde7ef';
    g.fillRect(0, 0, 2048, 1024);
    // broad vertical lagging panels
    for (let x = 0; x < 2048; x += 128) {
      const v = 214 + Math.round(Math.random() * 14);
      g.fillStyle = `rgb(${v},${v + 8},${v + 14})`;
      g.fillRect(x, 0, 122, 1024);
      g.strokeStyle = 'rgba(96,120,140,0.34)';
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(x + 123.5, 0); g.lineTo(x + 123.5, 1024); g.stroke();
    }
    // horizontal banding
    g.strokeStyle = 'rgba(120,146,166,0.22)';
    g.lineWidth = 1.4;
    for (let y = 170; y < 1024; y += 170) {
      g.beginPath(); g.moveTo(0, y); g.lineTo(2048, y); g.stroke();
    }
    // frost bloom low on the shell
    const grad = g.createLinearGradient(0, 1024, 0, 620);
    grad.addColorStop(0, 'rgba(255,255,255,0.85)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 620, 2048, 404);
    // stencil
    g.save();
    g.translate(640, 470);
    g.fillStyle = 'rgba(38,70,92,0.72)';
    g.font = '700 58px Arial, sans-serif';
    g.fillText('KESTREL CRYOGENICS', 0, 0);
    g.font = '400 40px monospace';
    g.fillText('V-211  ·  LNG  ·  VAC-INSULATED', 0, 62);
    g.fillText('DESIGN  −196 °C   MAWP 19.6 bar', 0, 118);
    g.restore();
    // hazard stripe
    g.save();
    g.translate(1460, 700);
    for (let i = 0; i < 14; i++) {
      g.fillStyle = i % 2 ? 'rgba(245,158,11,0.86)' : 'rgba(24,34,46,0.8)';
      g.beginPath();
      g.moveTo(i * 44, 0); g.lineTo(i * 44 + 22, 0); g.lineTo(i * 44 + 22 - 96, 96); g.lineTo(i * 44 - 96, 96);
      g.closePath(); g.fill();
    }
    g.restore();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    t.wrapS = THREE.RepeatWrapping;
    return t;
  }

  function gaugeFaceTex(label, unit, max) {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#0B1B2B';
    g.beginPath(); g.arc(128, 128, 126, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#7f9db6';
    g.lineWidth = 3;
    g.beginPath(); g.arc(128, 128, 118, 0, Math.PI * 2); g.stroke();
    // arc ticks from 135° to 405°
    g.save();
    g.translate(128, 128);
    for (let i = 0; i <= 40; i++) {
      const a = (135 + (270 / 40) * i) * Math.PI / 180;
      const major = i % 8 === 0;
      g.strokeStyle = i > 32 ? '#F59E0B' : '#cfe3ef';
      g.lineWidth = major ? 3 : 1.2;
      g.beginPath();
      g.moveTo(Math.cos(a) * (major ? 88 : 98), Math.sin(a) * (major ? 88 : 98));
      g.lineTo(Math.cos(a) * 112, Math.sin(a) * 112);
      g.stroke();
      if (major) {
        g.fillStyle = '#dbe9f3';
        g.font = '600 20px monospace';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        const v = Math.round((i / 40) * max);
        g.fillText(String(v), Math.cos(a) * 68, Math.sin(a) * 68);
      }
    }
    g.restore();
    g.fillStyle = '#8FB0C6';
    g.font = '600 22px monospace';
    g.textAlign = 'center';
    g.fillText(label, 128, 132);
    g.fillStyle = '#06B6D4';
    g.font = '400 18px monospace';
    g.fillText(unit, 128, 160);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  /* ---------------------------------------------------------------- materials */
  const M = {
    steel: new THREE.MeshStandardMaterial({ color: 0x9db4c6, metalness: 0.92, roughness: 0.32 }),
    steelDark: new THREE.MeshStandardMaterial({ color: 0x4d6478, metalness: 0.85, roughness: 0.42 }),
    pipe: new THREE.MeshStandardMaterial({ color: 0xb9c9d6, metalness: 0.95, roughness: 0.26 }),
    lagging: new THREE.MeshStandardMaterial({ color: 0xe4edf4, metalness: 0.18, roughness: 0.68 }),
    laggingDark: new THREE.MeshStandardMaterial({ color: 0x9fb3c4, metalness: 0.35, roughness: 0.55 }),
    cyan: new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x06b6d4, emissiveIntensity: 1.9, metalness: 0.4, roughness: 0.4 }),
    cyanSoft: new THREE.MeshStandardMaterial({ color: 0x0a5f70, emissive: 0x06b6d4, emissiveIntensity: 0.55, metalness: 0.5, roughness: 0.5 }),
    amber: new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 1.5, metalness: 0.3, roughness: 0.5 }),
    black: new THREE.MeshStandardMaterial({ color: 0x0b1622, metalness: 0.6, roughness: 0.55 }),
    concrete: new THREE.MeshStandardMaterial({ color: 0x13212f, metalness: 0.1, roughness: 0.95 }),
    frost: new THREE.MeshStandardMaterial({ color: 0xf2f8fc, metalness: 0.05, roughness: 0.9 }),
  };

  /* ---------------------------------------------------------------- helpers */
  const group = new THREE.Group();
  scene.add(group);

  function mesh(geo, mat, x = 0, y = 0, z = 0) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    return m;
  }
  function pipeBetween(a, b, r, mat = M.pipe, segs = 18) {
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    const geo = new THREE.CylinderGeometry(r, r, len, segs, 1, false);
    const m = new THREE.Mesh(geo, mat);
    m.position.copy(a).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
    return m;
  }
  function elbow(p, r, mat = M.pipe) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(r * 1.14, 14, 10), mat);
    s.position.copy(p);
    s.castShadow = true;
    group.add(s);
    return s;
  }
  function flange(p, r, thick = 0.11, mat = M.steelDark) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, thick, 22), mat);
    c.position.copy(p);
    c.castShadow = true;
    group.add(c);
    return c;
  }
  function boltRing(p, r, count = 8, mat = M.steel) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.14, 6), mat);
      b.position.set(p.x + Math.cos(a) * r, p.y, p.z + Math.sin(a) * r);
      group.add(b);
    }
  }

  /* ---------------------------------------------------------------- platform */
  const deck = mesh(new THREE.CylinderGeometry(17.5, 17.9, 0.34, 72), M.concrete, 0, -0.17, 0);
  deck.castShadow = false;

  const deckRing = new THREE.Mesh(new THREE.TorusGeometry(11.6, 0.035, 6, 120), M.cyanSoft);
  deckRing.rotation.x = Math.PI / 2;
  deckRing.position.y = 0.012;
  group.add(deckRing);

  const deckRing2 = new THREE.Mesh(new THREE.TorusGeometry(15.6, 0.022, 6, 120), M.steelDark);
  deckRing2.rotation.x = Math.PI / 2;
  deckRing2.position.y = 0.012;
  group.add(deckRing2);

  // deck grating lines
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const l = 15.5;
    const g = new THREE.Mesh(new THREE.BoxGeometry(l, 0.006, 0.02), M.steelDark);
    g.position.set(Math.cos(a) * l / 2, 0.006, Math.sin(a) * l / 2);
    g.rotation.y = -a;
    group.add(g);
  }

  /* ---------------------------------------------------------------- saddles */
  [-3.55, 3.55].forEach((x) => {
    const base = mesh(new THREE.BoxGeometry(1.55, 0.22, 3.1), M.steelDark, x, 0.11, 0);
    base.castShadow = true;
    const web = mesh(new THREE.BoxGeometry(0.36, 1.55, 2.3), M.steelDark, x, 0.9, 0);
    web.castShadow = true;
    const saddleTop = mesh(new THREE.CylinderGeometry(1.84, 1.84, 0.5, 28, 1, false, Math.PI * 0.12, Math.PI * 0.76), M.steelDark, x, 2.1, 0);
    saddleTop.rotation.z = Math.PI / 2;
    saddleTop.rotation.y = Math.PI / 2;
    saddleTop.castShadow = true;
  });

  /* ---------------------------------------------------------------- LNG vessel */
  const tankY = 2.95;
  const tankR = 1.82;
  const shellMap = shellTex();
  shellMap.repeat.set(1, 1);
  const shellMat = new THREE.MeshStandardMaterial({ map: shellMap, color: 0xf4f9fd, metalness: 0.16, roughness: 0.55 });

  const body = mesh(new THREE.CylinderGeometry(tankR, tankR, 9.2, 56, 1, true), shellMat, 0, tankY, 0);
  body.rotation.z = Math.PI / 2;
  body.castShadow = true;

  [-4.6, 4.6].forEach((x) => {
    const dome = mesh(new THREE.SphereGeometry(tankR, 36, 22, 0, Math.PI * 2, 0, Math.PI / 2), shellMat, x, tankY, 0);
    dome.rotation.z = x > 0 ? -Math.PI / 2 : Math.PI / 2;
  });

  // vessel shell bands / stiffener rings
  [-4.2, -2.6, -1.0, 0.6, 2.2, 3.8, 4.6].forEach((x) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(tankR + 0.012, 0.045, 6, 56), M.steelDark);
    ring.position.set(x, tankY, 0);
    ring.rotation.y = Math.PI / 2;
    ring.castShadow = true;
    group.add(ring);
  });

  // frost patches at the low side of the shell
  for (let i = 0; i < 7; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex, color: 0xeaf7ff, transparent: true, opacity: 0.5, depthWrite: false }));
    s.scale.set(2.6 + Math.random() * 1.6, 1.1 + Math.random() * 0.6, 1);
    s.position.set(-4.2 + i * 1.35, tankY - 1.35, 1.3);
    group.add(s);
  }

  // top nozzles + manway
  [[-3.0, 0], [1.4, 0.2], [3.1, -0.1]].forEach(([x, z]) => {
    const noz = mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.62, 18), M.laggingDark, x, tankY + tankR + 0.28, z);
    noz.castShadow = true;
    flange(new THREE.Vector3(x, tankY + tankR + 0.6, z), 0.36, 0.08);
  });
  const manway = mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.14, 28), M.steel, 0.1, tankY + tankR + 0.06, 0);
  manway.castShadow = true;

  /* ---------------------------------------------------------------- handwheel */
  function makeHandwheel(pos, radius = 0.42, tube = 0.055) {
    const g = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 8, 30), M.amber);
    g.add(rim);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(tube * 1.5, tube * 1.5, tube * 3.4, 12), M.amber);
    g.add(hub);
    for (let i = 0; i < 4; i++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(radius * 2, tube * 1.15, tube * 0.9), M.amber);
      spoke.rotation.z = (i / 4) * Math.PI;
      g.add(spoke);
    }
    g.position.copy(pos);
    g.rotation.y = 0;
    g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    group.add(g);
    return g;
  }

  const wheelManway = makeHandwheel(new THREE.Vector3(0.1, tankY + tankR + 0.42, 0), 0.3, 0.045);
  wheelManway.rotation.z = 0.3;

  /* ---------------------------------------------------------------- manifold */
  const mfZ = 3.15;      // header forward of the vessel
  const mfY = 2.45;      // header height
  const headerA = new THREE.Vector3(-4.0, mfY, mfZ);
  const headerB = new THREE.Vector3(4.4, mfY, mfZ);
  pipeBetween(headerA, headerB, 0.20);
  flange(new THREE.Vector3(4.4, mfY, mfZ), 0.30, 0.1);
  boltRing(new THREE.Vector3(4.4, mfY, mfZ), 0.24, 8);

  // header pedestal supports
  [-3.4, 0.2, 3.6].forEach((x) => {
    const post = mesh(new THREE.BoxGeometry(0.16, mfY - 0.15, 0.5), M.steelDark, x, (mfY - 0.15) / 2, mfZ);
    post.castShadow = true;
    const foot = mesh(new THREE.BoxGeometry(0.7, 0.08, 1.0), M.steelDark, x, 0.05, mfZ);
    foot.castShadow = true;
    const clamp = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.045, 6, 20), M.steelDark);
    clamp.position.set(x, mfY, mfZ);
    clamp.rotation.y = Math.PI / 2;
    group.add(clamp);
  });

  // ---- valve stations along the header
  const wheelRefs = [];
  const valves = [-2.55, -0.35, 1.75];
  valves.forEach((x, idx) => {
    // body: barrel + bonnet
    const bodyV = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.62, 20), M.steel, x, mfY + 0.05, mfZ);
    bodyV.castShadow = true;
    const bonnet = mesh(new THREE.CylinderGeometry(0.26, 0.34, 0.5, 16), M.steel, x, mfY + 0.5, mfZ);
    const stem = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.72, 10), M.steelDark, x, mfY + 1.0, mfZ);
    stem.castShadow = true;
    // flanges both sides
    [-0.46, 0.46].forEach((dx) => {
      const f = mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.09, 18), M.steelDark, x + dx, mfY + 0.03, mfZ);
      f.rotation.z = Math.PI / 2;
    });
    // cyan annulus shows it's a cryogenic line
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.022, 6, 26), M.cyan);
    ringA.position.set(x, mfY + 0.05, mfZ);
    ringA.rotation.x = Math.PI / 2;
    group.add(ringA);
    // handwheel
    const wheelG = new THREE.Group();
    const rimG = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.05, 8, 30), idx === 2 ? M.cyan : M.amber);
    wheelG.add(rimG);
    wheelG.add(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.17, 12), M.steel));
    for (let i = 0; i < 4; i++) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.05, 0.04), idx === 2 ? M.cyan : M.amber);
      sp.rotation.z = (i / 4) * Math.PI;
      wheelG.add(sp);
    }
    wheelG.position.set(x, mfY + 1.34, mfZ);
    wheelG.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    group.add(wheelG);
    wheelRefs.push(wheelG);
  });

  // vent stack from the last valve, with a bellows
  const ventBase = new THREE.Vector3(1.75, mfY + 1.5, mfZ);
  pipeBetween(ventBase, new THREE.Vector3(1.75, mfY + 2.55, mfZ), 0.085);
  for (let i = 0; i < 9; i++) {
    const b = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.032, 6, 16), M.pipe);
    b.position.set(1.75, mfY + 1.62 + i * 0.062, mfZ);
    b.rotation.x = Math.PI / 2;
    group.add(b);
  }
  pipeBetween(new THREE.Vector3(1.75, mfY + 2.55, mfZ), new THREE.Vector3(1.75, mfY + 3.35, mfZ), 0.12);
  const ventCone = mesh(new THREE.CylinderGeometry(0.26, 0.12, 0.3, 18, 1, true), M.steel, 1.75, mfY + 3.52, mfZ);
  ventCone.castShadow = true;
  const ventLip = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.022, 6, 22), M.cyan);
  ventLip.position.set(1.75, mfY + 3.66, mfZ);
  ventLip.rotation.x = Math.PI / 2;
  group.add(ventLip);

  // horizontal branch to the vessel: header → tank nozzle
  pipeBetween(new THREE.Vector3(-2.55, mfY, mfZ), new THREE.Vector3(-2.55, mfY, 1.15), 0.145);
  elbow(new THREE.Vector3(-2.55, mfY, 1.15), 0.145);
  pipeBetween(new THREE.Vector3(-2.55, mfY, 1.15), new THREE.Vector3(-2.55, tankY + 1.25, 1.15), 0.145);
  pipeBetween(new THREE.Vector3(-2.55, tankY + 1.25, 1.15), new THREE.Vector3(-3.0, tankY + 1.25, 0.2), 0.145);
  elbow(new THREE.Vector3(-3.0, tankY + 1.25, 0.2), 0.145);
  flange(new THREE.Vector3(-3.0, tankY + tankR + 0.28, 0.2), 0.33, 0.1);

  // vapour return: from dome up and over to the header
  const domeTop = new THREE.Vector3(3.1, tankY + tankR + 0.55, -0.1);
  pipeBetween(domeTop, new THREE.Vector3(3.1, tankY + tankR + 2.3, -0.1), 0.11);
  elbow(new THREE.Vector3(3.1, tankY + tankR + 2.3, -0.1), 0.11);
  pipeBetween(new THREE.Vector3(3.1, tankY + tankR + 2.3, -0.1), new THREE.Vector3(3.1, tankY + tankR + 2.3, 2.4), 0.11);
  elbow(new THREE.Vector3(3.1, tankY + tankR + 2.3, 2.4), 0.11);
  pipeBetween(new THREE.Vector3(3.1, tankY + tankR + 2.3, 2.4), new THREE.Vector3(3.1, mfY + 0.9, 2.4), 0.11);
  elbow(new THREE.Vector3(3.1, mfY + 0.9, 2.4), 0.11);
  pipeBetween(new THREE.Vector3(3.1, mfY + 0.9, 2.4), new THREE.Vector3(3.1, mfY, mfZ), 0.11);

  /* ---------------------------------------------------------------- gauges */
  function gauge(pos, label, unit, max, needleAngle) {
    const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.13, 28), M.steelDark);
    bezel.rotation.x = Math.PI / 2;
    bezel.position.copy(pos);
    bezel.castShadow = true;
    group.add(bezel);
    const face = new THREE.Mesh(
      new THREE.CircleGeometry(0.32, 30),
      new THREE.MeshBasicMaterial({ map: gaugeFaceTex(label, unit, max) })
    );
    face.position.copy(pos).add(new THREE.Vector3(0, 0, 0.068));
    group.add(face);
    const pivot = new THREE.Group();
    pivot.position.copy(face.position).add(new THREE.Vector3(0, 0, 0.008));
    const needle = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.016, 0.008), M.amber);
    needle.position.x = 0.085;
    pivot.add(needle);
    pivot.rotation.z = needleAngle;
    group.add(pivot);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.02, 10), M.steel);
    hub.rotation.x = Math.PI / 2;
    hub.position.copy(face.position).add(new THREE.Vector3(0, 0, 0.02));
    group.add(hub);
    return pivot;
  }
  gauge(new THREE.Vector3(-3.96, mfY + 0.62, mfZ + 0.34), 'BAR', '19.6', 20, 1.15);
  gauge(new THREE.Vector3(-3.96, mfY - 0.18, mfZ + 0.34), 'K', '273', 300, 2.5);

  /* ---------------------------------------------------------------- dewar */
  const dewar = new THREE.Group();
  const dBody = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 2.1, 36), M.steel);
  dBody.position.y = 1.05;
  dBody.castShadow = true;
  dewar.add(dBody);
  const dTop = new THREE.Mesh(new THREE.SphereGeometry(0.72, 30, 14, 0, Math.PI * 2, 0, Math.PI / 2), M.steel);
  dTop.position.y = 2.1;
  dewar.add(dTop);
  for (let i = 0; i < 3; i++) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.028, 6, 30), M.cyanSoft);
    band.position.y = 0.42 + i * 0.6;
    band.rotation.x = Math.PI / 2;
    dewar.add(band);
  }
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.34, 16), M.steelDark);
  neck.position.y = 2.55;
  dewar.add(neck);
  const dewarCap = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.08, 16), M.amber);
  dewarCap.position.y = 2.74;
  dewar.add(dewarCap);
  dewar.position.set(-6.4, 0, 2.35);
  group.add(dewar);

  const dewarFeet = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.86, 0.12, 24), M.steelDark);
  dewarFeet.position.set(-6.4, 0.05, 2.35);
  group.add(dewarFeet);

  // warning beacon on a post
  const post = mesh(new THREE.BoxGeometry(0.1, 5.6, 0.1), M.steelDark, -5.7, 2.8, -1.4);
  post.castShadow = true;
  const lampBase = mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.16, 14), M.steelDark, -5.7, 5.65, -1.4);
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 1.2, transparent: true, opacity: 0.9 });
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), lampMat);
  lamp.position.set(-5.7, 5.86, -1.4);
  group.add(lamp);

  /* ---------------------------------------------------------------- deck detail */
  // painted exclusion ring around the manifold
  const paint = new THREE.Mesh(new THREE.RingGeometry(4.6, 4.78, 64, 1, 0, Math.PI * 2), new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.28, side: THREE.DoubleSide }));
  paint.rotation.x = -Math.PI / 2;
  paint.position.set(0.4, 0.014, 3.0);
  group.add(paint);

  // frost pool under the shell
  const pool = new THREE.Mesh(new THREE.CircleGeometry(6.4, 36), new THREE.MeshBasicMaterial({ map: softTex, color: 0xbfe9f5, transparent: true, opacity: 0.24, depthWrite: false }));
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(0, 0.02, 1.4);
  group.add(pool);

  // hose bundle from the dewar to the battery
  [[0.0, 0.1], [0.22, 0.0], [-0.2, 0.18]].forEach(([dx, dz], i) => {
    const a = new THREE.Vector3(-6.1 + dx, 0.12 + i * 0.02, 2.9 + dz);
    const b = new THREE.Vector3(-4.4 + dx, 0.12 + i * 0.02, 3.5 + dz);
    const c = new THREE.Vector3(-2.6 + dx, 0.12 + i * 0.02, 3.3 + dz);
    pipeBetween(a, b, 0.055, M.black, 10);
    pipeBetween(b, c, 0.055, M.black, 10);
    elbow(b, 0.058, M.black);
  });

  // edge bollards
  [0.7, 1.9].forEach((a, i) => {
    const x = Math.cos(a) * 15.4;
    const z = Math.sin(a) * 15.4;
    const b = mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.86, 12), M.steelDark, x, 0.43, z);
    const cap = mesh(new THREE.SphereGeometry(0.17, 12, 8), M.amber, x, 0.9, z);
    b.castShadow = true; cap.castShadow = false;
  });

  // stainless nameplate on the shell front
  function decalTex() {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = 320;
    const g = c.getContext('2d');
    g.fillStyle = '#cfdae4';
    g.fillRect(0, 0, 1024, 320);
    g.strokeStyle = 'rgba(60,88,110,0.55)';
    g.lineWidth = 6;
    g.strokeRect(8, 8, 1008, 304);
    g.fillStyle = 'rgba(24,52,74,0.86)';
    g.font = '700 78px Arial, sans-serif';
    g.fillText('KESTREL CRYOGENICS', 44, 120);
    g.font = '400 44px monospace';
    g.fillStyle = 'rgba(24,52,74,0.72)';
    g.fillText('V-211  ·  LNG  ·  42 m³  ·  19.6 bar', 44, 196);
    g.fillText('DESIGN −196 °C    1998-2026', 44, 258);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  const plateMat = new THREE.MeshStandardMaterial({ map: decalTex(), metalness: 0.45, roughness: 0.42 });
  const plate = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 0.72, 0.05),
    [M.steel, M.steel, M.steel, M.steel, plateMat, M.steel]
  );
  plate.position.set(0.68, tankY + 0.62, tankR + 0.026);
  plate.scale.set(0.78, 0.78, 1);
  plate.castShadow = true;
  group.add(plate);

  /* ---------------------------------------------------------------- vapour */
  const PCOUNT = 720;
  const pGeo = new THREE.BufferGeometry();
  const seeds = new Float32Array(PCOUNT);
  const bases = new Float32Array(PCOUNT * 3);
  const speeds = new Float32Array(PCOUNT);
  const sizes = new Float32Array(PCOUNT);
  const origins = [
    new THREE.Vector3(1.75, mfY + 3.7, mfZ),
    new THREE.Vector3(1.75, mfY + 3.4, mfZ),
    new THREE.Vector3(-6.4, 2.7, 2.35),
    new THREE.Vector3(0.6, 1.05, 1.55),
    new THREE.Vector3(-2.0, 1.0, 1.6),
    new THREE.Vector3(2.9, 1.1, 1.6),
    new THREE.Vector3(-4.0, 1.0, 1.9),
  ];
  const posArr = new Float32Array(PCOUNT * 3);
  for (let i = 0; i < PCOUNT; i++) {
    const o = origins[i % origins.length];
    const spread = 0.34 + Math.random() * 0.9;
    bases[i * 3] = o.x + (Math.random() - 0.5) * spread;
    bases[i * 3 + 1] = o.y + Math.random() * 0.3;
    bases[i * 3 + 2] = o.z + (Math.random() - 0.5) * spread;
    posArr[i * 3] = bases[i * 3];
    posArr[i * 3 + 1] = bases[i * 3 + 1];
    posArr[i * 3 + 2] = bases[i * 3 + 2];
    seeds[i] = Math.random();
    speeds[i] = 0.28 + Math.random() * 0.55;
    sizes[i] = 0.34 + Math.random() * 0.95;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  pGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  pGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

  const pMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    uniforms: {
      uTime: { value: 0 },
      uTex: { value: softTex },
      uOpacity: { value: 0.52 },
      uPixel: { value: 1 },
    },
    vertexShader: /* glsl */`
      attribute float aSeed;
      attribute float aSize;
      uniform float uTime;
      uniform float uPixel;
      varying float vAlpha;
      varying float vSeed;
      void main() {
        vec3 p = position;
        float life = 5.5;
        float t = mod(uTime * (0.32 + aSeed * 0.5) + aSeed * life, life) / life;
        float rise = t * (3.4 + aSeed * 3.0);
        p.y += rise;
        p.x += sin(t * 5.0 + aSeed * 22.0) * (0.4 + t * 1.5);
        p.z += cos(t * 4.0 + aSeed * 17.0) * (0.3 + t * 1.2);
        vAlpha = smoothstep(0.0, 0.16, t) * (1.0 - smoothstep(0.42, 1.0, t));
        vSeed = aSeed;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize * (22.0 + t * 86.0) * uPixel / max(1.0, -mv.z * 0.34);
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uTex;
      uniform float uOpacity;
      varying float vAlpha;
      varying float vSeed;
      void main() {
        vec4 tex = texture2D(uTex, gl_PointCoord);
        float a = tex.a * vAlpha * uOpacity * (0.55 + vSeed * 0.45);
        if (a < 0.004) discard;
        gl_FragColor = vec4(0.90, 0.96, 1.0, a);
      }`,
  });

  const vapour = new THREE.Points(pGeo, pMat);
  vapour.frustumCulled = false;
  group.add(vapour);

  /* ---------------------------------------------------------------- backdrop glow */
  const bgGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTex('30,120,150', 0.5), transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
  bgGlow.scale.set(52, 30, 1);
  bgGlow.position.set(0, 6, -20);
  scene.add(bgGlow);

  /* ---------------------------------------------------------------- camera control */
  let scrollP = 0;
  let yaw = -0.06;
  let pitch = 0.03;
  let dragYaw = 0;
  let dragPitch = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let pointerSmoothX = 0;
  let pointerSmoothY = 0;

  const stageWrap = root.closest('[data-stage-wrap]') || root;

  function readScroll() {
    const rect = stageWrap.getBoundingClientRect();
    const span = Math.max(1, rect.height - window.innerHeight);
    const p = clamp(-rect.top / span, 0, 1);
    scrollP = p;
    root.style.setProperty('--stage-p', p.toFixed(4));
    const railItems = document.querySelectorAll('[data-stage-step]');
    const step = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
    railItems.forEach((el) => el.classList.toggle('is-on', Number(el.dataset.stageStep) === step));
  }

  if (stageWrap !== root) {
    window.addEventListener('scroll', readScroll, { passive: true });
    readScroll();
  }

  root.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    root.classList.add('is-dragging');
    root.setPointerCapture?.(e.pointerId);
  });
  root.addEventListener('pointermove', (e) => {
    const rect = root.getBoundingClientRect();
    pointerSmoothX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerSmoothY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    dragYaw = clamp(dragYaw + dx * 0.0042, -0.85, 0.85);
    dragPitch = clamp(dragPitch - dy * 0.0026, -0.28, 0.30);
  });
  const endDrag = () => { dragging = false; root.classList.remove('is-dragging'); };
  root.addEventListener('pointerup', endDrag);
  root.addEventListener('pointercancel', endDrag);
  root.addEventListener('pointerleave', () => { if (dragging) endDrag(); });

  /* ---------------------------------------------------------------- resize */
  let fitScale = 1;
  function resize() {
    const w = root.clientWidth || 1;
    const h = root.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // portrait phones get a wider pull-back so the vessel is not cropped
    fitScale = camera.aspect < 1.3 ? Math.pow(1.3 / camera.aspect, 0.8) : 1;
    pMat.uniforms.uPixel.value = Math.min(window.devicePixelRatio || 1, 1.55) * (h / 900);
  }
  resize();
  new ResizeObserver(resize).observe(root);

  /* ---------------------------------------------------------------- loop */
  let visible = true;
  new IntersectionObserver((entries) => {
    entries.forEach((en) => { visible = en.isIntersecting; });
  }, { rootMargin: '120px' }).observe(root);

  const clock = new THREE.Clock();
  let frames = 0;
  let warnPhase = 0;

  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.elapsedTime;

    if (!reduceMotion) {
      yaw += dt * 0.028;
      pointerSmoothX *= 0.96;
      pointerSmoothY *= 0.96;
      dragYaw *= 0.996;
    }

    const p = reduceMotion ? 0.18 : scrollP;
    const ep = p * p * (3 - 2 * p);
    const base = CAM_A.clone().lerp(CAM_B, ep * 0.92);
    const tgt = TGT_A.clone().lerp(TGT_B, ep);
    const off0 = base.clone().sub(tgt);
    off0.x *= fitScale;
    off0.z *= fitScale;
    off0.y *= 1 + (fitScale - 1) * 0.32;
    base.copy(tgt).add(off0);
    tgt.y -= (fitScale - 1) * 1.1;

    const yawTotal = yaw + dragYaw + pointerSmoothX * 0.12;
    const pitchTotal = pitch + dragPitch + pointerSmoothY * 0.05;
    const offset = base.clone().sub(tgt);
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), yawTotal);
    offset.applyAxisAngle(new THREE.Vector3(1, 0, 0), pitchTotal);
    camPos.copy(tgt).add(offset);
    camPos.y = Math.max(2.2, camPos.y + ep * 1.2);
    camera.position.lerp(camPos, 0.16);
    camTgt.lerp(tgt, 0.14);
    camera.lookAt(camTgt);

    if (!reduceMotion) {
      pMat.uniforms.uTime.value = t;
      wheelRefs.forEach((w, i) => { w.rotation.z = Math.sin(t * 0.3 + i * 1.7) * 0.05; });
      warnPhase += dt * 2.4;
      const pulse = (Math.sin(warnPhase) + 1) / 2;
      lampMat.emissiveIntensity = 0.5 + pulse * 2.4;
      warnLamp.intensity = 1.5 + pulse * 9;
      underGlow.intensity = 22 + Math.sin(t * 1.4) * 5;
    }

    renderer.render(scene, camera);
    frames++;
    __k.frames = frames;
    __k.p = Number(scrollP.toFixed(3));
  }
  const __k = { gl: 'on', frames: 0, p: 0 };
  window.__kestrel = __k;
  frame();

  /* ---------------------------------------------------------------- vent burst hook */
  window.kestrelVent = () => {
    root.classList.add('is-venting');
    setTimeout(() => root.classList.remove('is-venting'), 1100);
  };

  root.addEventListener('dblclick', () => window.kestrelVent?.());
}
