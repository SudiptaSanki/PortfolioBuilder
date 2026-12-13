/* Borealis Railworks — full-bleed 3D stage.
   An alpine electric locomotive on snow-dusted catenary rails: raked body,
   articulated pantograph, two bogies, masts and wire, a ridge line behind.
   three.js r160, modelled in code, no external assets. */

import * as THREE from '../vendor/three.module.min.js';
import { reduceMotion } from './site.js';

const SLATE = 0x070d19;
const CYAN = 0x06b6d4;
const CYAN_LIGHT = 0x67e8f9;
const SIGNAL = 0xef4444;
const ICE = 0xe8f2fa;

function skyTexture() {
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#05090f');
  grad.addColorStop(0.34, '#0a1726');
  grad.addColorStop(0.58, '#123247');
  grad.addColorStop(0.7, '#1d5066');
  grad.addColorStop(0.78, '#2a6a7c');
  grad.addColorStop(0.86, '#0d1c2a');
  grad.addColorStop(1, '#070d19');
  g.fillStyle = grad;
  g.fillRect(0, 0, 16, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function glowTexture(inner = 'rgba(103,232,249,0.9)', mid = 'rgba(103,232,249,0.32)', outer = 'rgba(6,182,212,0)') {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 1, 64, 64, 63);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.42, mid);
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function snowTexture() {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 32;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(16, 16, 0, 16, 16, 15);
  grad.addColorStop(0, 'rgba(255,255,255,0.95)');
  grad.addColorStop(0.55, 'rgba(226,240,252,0.55)');
  grad.addColorStop(1, 'rgba(226,240,252,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 32, 32);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function groundTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#13212b';
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i += 1) {
    const v = 18 + Math.random() * 26;
    g.fillStyle = `rgba(${v + 10},${v + 22},${v + 32},${0.25 + Math.random() * 0.4})`;
    g.fillRect(Math.random() * 512, Math.random() * 512, 1 + Math.random() * 3, 1 + Math.random() * 3);
  }
  /* wind-packed drift lines */
  g.strokeStyle = 'rgba(150,180,200,0.06)';
  g.lineWidth = 2;
  for (let i = 0; i < 26; i += 1) {
    g.beginPath();
    const y = Math.random() * 512;
    g.moveTo(0, y);
    g.bezierCurveTo(160, y + 18, 340, y - 20, 512, y + 6);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function ballastTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#0c141b';
  g.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 5200; i += 1) {
    const v = 26 + Math.random() * 54;
    g.fillStyle = `rgba(${v},${v + 6},${v + 12},${0.5 + Math.random() * 0.5})`;
    const w = 2 + Math.random() * 4;
    g.fillRect(Math.random() * 512, Math.random() * 128, w, w * 0.7);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(26, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function initHero() {
  const canvas = document.querySelector('#loco-canvas');
  const host = document.querySelector('.hero__stage');
  if (!canvas || !host) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch (err) {
    document.body.classList.add('no-webgl');
    return;
  }
  if (!renderer.getContext()) {
    document.body.classList.add('no-webgl');
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.setClearColor(SLATE, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.58;
  renderer.shadowMap.enabled = false;

  const scene = new THREE.Scene();
  scene.background = skyTexture();
  scene.fog = new THREE.Fog(0x0a1622, 30, 104);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 320);
  const target = new THREE.Vector3(0.2, 2.72, 0);

  /* ---------------- lights ---------------- */
  scene.add(new THREE.HemisphereLight(0x86b0cc, 0x03060a, 0.42));
  scene.add(new THREE.AmbientLight(0x23384a, 0.24));

  const key = new THREE.DirectionalLight(0xd8eeff, 2.7);
  key.position.set(16, 15, 13);
  scene.add(key);

  const rim = new THREE.DirectionalLight(CYAN, 3.2);
  rim.position.set(-14, 7, -16);
  scene.add(rim);

  const low = new THREE.DirectionalLight(0x8db8d8, 1.35);
  low.position.set(9, 4.5, 22);
  scene.add(low);

  const signal = new THREE.PointLight(SIGNAL, 4.2, 9, 2);
  signal.position.set(-9.9, 1.9, 1.1);
  scene.add(signal);

  /* ---------------- ground, ballast, rails ---------------- */
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x3c5666, map: groundTexture(), roughness: 1, metalness: 0.02 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 140, 1, 1), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -0.52, -26);
  scene.add(ground);

  const ballastMat = new THREE.MeshStandardMaterial({ color: 0x5f6f7c, map: ballastTexture(), roughness: 1, metalness: 0.04 });
  const ballast = new THREE.Mesh(new THREE.BoxGeometry(220, 0.42, 5.2), ballastMat);
  ballast.position.set(0, -0.33, 0);
  scene.add(ballast);

  const snowCapMat = new THREE.MeshStandardMaterial({ color: 0x2a3d4c, roughness: 0.95, metalness: 0 });
  const ballastSnow = new THREE.Mesh(new THREE.BoxGeometry(220, 0.06, 5.3), snowCapMat);
  ballastSnow.position.set(0, -0.11, 0);
  scene.add(ballastSnow);

  const sleeperMat = new THREE.MeshStandardMaterial({ color: 0x3a4653, roughness: 0.95 });
  const sleepers = new THREE.InstancedMesh(new THREE.BoxGeometry(0.28, 0.14, 2.62), sleeperMat, 150);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < 150; i += 1) {
    m4.makeTranslation(-52 + i * 0.7, -0.16, 0);
    sleepers.setMatrixAt(i, m4);
  }
  scene.add(sleepers);

  const sleeperSnow = new THREE.InstancedMesh(new THREE.BoxGeometry(0.19, 0.025, 2.66), new THREE.MeshStandardMaterial({ color: 0x2c3d4a, roughness: 0.98 }), 150);
  for (let i = 0; i < 150; i += 1) {
    m4.makeTranslation(-52 + i * 0.7, -0.085, 0);
    sleeperSnow.setMatrixAt(i, m4);
  }
  scene.add(sleeperSnow);


  const railSteel = new THREE.MeshStandardMaterial({ color: 0x8ea0ae, metalness: 0.95, roughness: 0.3 });
  const railSnow = new THREE.MeshStandardMaterial({ color: 0xaec2d0, metalness: 0.3, roughness: 0.7 });
  const railGlow = new THREE.MeshBasicMaterial({ color: CYAN_LIGHT, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });
  const railMats = [];
  [-0.7175, 0.7175].forEach((z) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(220, 0.16, 0.09), railSteel);
    rail.position.set(0, -0.02, z);
    scene.add(rail);
    railMats.push(rail.material);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(220, 0.026, 0.075), railSnow);
    cap.position.set(0, 0.07, z);
    scene.add(cap);
    const glint = new THREE.Mesh(new THREE.PlaneGeometry(220, 0.34), new THREE.MeshBasicMaterial({
      map: glowTexture('rgba(103,232,249,0.5)', 'rgba(103,232,249,0.14)', 'rgba(6,182,212,0)'),
      color: CYAN_LIGHT, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    glint.rotation.x = -Math.PI / 2;
    glint.position.set(0, 0.08, z);
    scene.add(glint);
  });

  /* snow banks either side of the formation */
  const bankMat = new THREE.MeshStandardMaterial({ color: 0x263946, roughness: 1, metalness: 0 });
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 9; i += 1) {
      const bank = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), bankMat);
      bank.scale.set(3.6 + Math.random() * 2, 0.16 + Math.random() * 0.1, 1.3 + Math.random() * 0.7);
      bank.position.set(-30 + i * 7.4 + Math.random() * 2, -0.22, side * (3.6 + Math.random() * 1.6));
      scene.add(bank);
    }
  });

  /* ---------------- locomotive ---------------- */
  const loco = new THREE.Group();
  scene.add(loco);

  /* one painted flank, drawn once and mirrored on the other side — panel
     seams, louvres, doors, the works wordmark and the two-tone livery */
  function flankTexture(mirror = false) {
    const c = document.createElement('canvas');
    c.width = 2048;
    c.height = 260;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 260);
    grad.addColorStop(0, '#6f8ea3');
    grad.addColorStop(0.2, '#54748a');
    grad.addColorStop(0.62, '#38566b');
    grad.addColorStop(1, '#22384a');
    g.fillStyle = grad;
    g.fillRect(0, 0, 2048, 260);

    /* brushed streaks */
    for (let i = 0; i < 260; i += 1) {
      g.fillStyle = `rgba(255,255,255,${0.012 + Math.random() * 0.02})`;
      g.fillRect(Math.random() * 2048, 0, 1 + Math.random() * 2, 260);
    }

    /* vertical panel seams */
    g.strokeStyle = 'rgba(12,24,34,0.5)';
    g.lineWidth = 2;
    for (let x = 60; x < 2048; x += 148) {
      g.beginPath(); g.moveTo(x, 18); g.lineTo(x, 244); g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.09)';
      g.fillRect(x + 2, 18, 1, 226);
    }

    /* louvre blocks */
    const louvre = (x, w) => {
      g.fillStyle = '#16232e';
      g.fillRect(x, 74, w, 74);
      g.strokeStyle = 'rgba(160,185,200,0.35)';
      g.lineWidth = 1;
      for (let y = 80; y < 146; y += 8) {
        g.beginPath(); g.moveTo(x + 6, y); g.lineTo(x + w - 6, y - 5); g.stroke();
      }
      g.strokeStyle = 'rgba(9,16,22,0.9)';
      g.lineWidth = 3;
      g.strokeRect(x, 74, w, 74);
    };
    louvre(560, 230);
    louvre(1080, 230);

    /* doors */
    [420, 900, 1380].forEach((x) => {
      g.strokeStyle = 'rgba(10,20,30,0.65)';
      g.lineWidth = 3;
      g.strokeRect(x, 52, 96, 176);
      g.fillStyle = 'rgba(10,20,30,0.35)';
      g.fillRect(x + 74, 132, 6, 26);
    });

    /* livery: volt cyan band, signal red pinstripe */
    g.fillStyle = '#06b6d4';
    g.fillRect(0, 168, 2048, 9);
    g.fillStyle = '#ef4444';
    g.fillRect(0, 181, 2048, 4);

    /* works wordmark + class */
    g.fillStyle = '#eef7fd';
    g.font = '600 44px Helvetica, Arial, sans-serif';
    g.fillText('BOREALIS', 640, 62);
    g.fillStyle = '#67e8f9';
    g.font = '500 30px monospace';
    g.fillText('RAILWORKS', 900, 60);
    g.fillStyle = '#eff7fd';
    g.font = '600 34px monospace';
    g.fillText('BR-12', 1660, 60);
    g.fillStyle = 'rgba(240,248,253,0.55)';
    g.font = '400 18px monospace';
    g.fillText('15 kV · 16.7 Hz', 1596, 92);
    g.fillText('SKARVDAL · 88 t', 1596, 114);

    /* weather streaks at the skirt */
    for (let i = 0; i < 60; i += 1) {
      const x = Math.random() * 2048;
      g.fillStyle = `rgba(14,26,36,${0.04 + Math.random() * 0.1})`;
      g.fillRect(x, 196 + Math.random() * 30, 2 + Math.random() * 5, 30 + Math.random() * 30);
    }

    /* cab side glazing at both ends */
    const win = (x) => {
      g.fillStyle = '#0a1722';
      g.fillRect(x, 34, 128, 54);
      g.fillStyle = 'rgba(103,232,249,0.16)';
      g.fillRect(x + 6, 38, 50, 16);
      g.strokeStyle = 'rgba(6,182,212,0.5)';
      g.lineWidth = 2;
      g.strokeRect(x, 34, 128, 54);
    };
    if (mirror) {
      g.save(); g.translate(2048, 0); g.scale(-1, 1);
      win(40); g.restore();
      win(1880);
    } else {
      win(40);
      g.save(); g.translate(2048, 0); g.scale(-1, 1); win(40); g.restore();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  function noseTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, '#8ea9bb');
    grad.addColorStop(0.55, '#5c7a8e');
    grad.addColorStop(1, '#33495a');
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 512);
    g.strokeStyle = 'rgba(10,20,30,0.55)';
    g.lineWidth = 4;
    g.strokeRect(30, 30, 452, 452);
    /* two big windscreens */
    g.fillStyle = '#08131c';
    g.fillRect(58, 74, 178, 128);
    g.fillRect(276, 74, 178, 128);
    g.fillStyle = 'rgba(120,220,245,0.14)';
    g.beginPath(); g.moveTo(58, 74); g.lineTo(140, 74); g.lineTo(58, 150); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(103,232,249,0.45)';
    g.lineWidth = 3;
    g.strokeRect(58, 74, 178, 128);
    g.strokeRect(276, 74, 178, 128);
    /* livery band across the face */
    g.fillStyle = '#06b6d4';
    g.fillRect(30, 330, 452, 12);
    g.fillStyle = '#ef4444';
    g.fillRect(30, 348, 452, 6);
    /* number */
    g.fillStyle = '#eef7fd';
    g.font = '600 64px Helvetica, Arial, sans-serif';
    g.fillText('BR-12', 168, 440);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x5f7c90, metalness: 0.45, roughness: 0.46 });
  const underMat = new THREE.MeshStandardMaterial({ color: 0x131f29, metalness: 0.6, roughness: 0.6 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x2a3846, metalness: 0.9, roughness: 0.36 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x07131d, metalness: 0.9, roughness: 0.12 });
  const headlight = new THREE.MeshBasicMaterial({ color: 0xeaf8ff });
  const tailLight = new THREE.MeshBasicMaterial({ color: 0xff5a5a });

  /* side profile: flat ends, a small roof crown, the frame line at 1.3 m */
  const shape = new THREE.Shape();
  shape.moveTo(-9.7, 1.3);
  shape.lineTo(-9.7, 2.86);
  shape.lineTo(-9.34, 3.44);
  shape.lineTo(-8.86, 3.66);
  shape.lineTo(8.86, 3.66);
  shape.lineTo(9.34, 3.44);
  shape.lineTo(9.7, 2.86);
  shape.lineTo(9.7, 1.3);
  shape.closePath();
  const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: 2.9, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 1, curveSegments: 1 });
  bodyGeo.translate(0, 0, -1.45);
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  loco.add(body);

  /* painted flanks over the shell */
  [-1, 1].forEach((side) => {
    const flank = new THREE.Mesh(
      new THREE.PlaneGeometry(18.9, 2.34),
      new THREE.MeshBasicMaterial({ map: flankTexture(side < 0) })
    );
    flank.position.set(0, 2.5, side * 1.492);
    if (side < 0) flank.rotation.y = Math.PI;
    loco.add(flank);
  });

  /* cab faces with windscreens and number */
  [-1, 1].forEach((side) => {
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(2.9, 2.4),
      new THREE.MeshBasicMaterial({ map: noseTexture() })
    );
    face.position.set(side * 9.716, 2.52, 0);
    face.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
    loco.add(face);

    /* lamps on the nose corners */
    [-0.78, 0.78].forEach((lz) => {
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.34), darkSteel);
      housing.position.set(side * 9.76, 1.58, lz);
      loco.add(housing);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.08, 14), side > 0 ? headlight : tailLight);
      lens.position.set(side * 9.835, 1.58, lz);
      lens.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
      loco.add(lens);
      const bloom = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTexture(side > 0 ? 'rgba(234,248,255,0.95)' : 'rgba(255,110,110,0.9)', side > 0 ? 'rgba(180,230,255,0.3)' : 'rgba(239,68,68,0.28)', 'rgba(0,0,0,0)'),
        color: side > 0 ? 0xeaf8ff : 0xff6b6b, transparent: true, opacity: 0.8,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      bloom.scale.set(0.8, 0.8, 1);
      bloom.position.set(side * 9.86, 1.58, lz);
      loco.add(bloom);
    });

    /* buffer beam, coupler, snowplough lip */
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.42, 2.86), underMat);
    beam.position.set(side * 9.78, 1.02, 0);
    loco.add(beam);
    const coupler = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.24, 0.26), darkSteel);
    coupler.position.set(side * 10.05, 0.92, 0);
    loco.add(coupler);
    const lip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 2.4), new THREE.MeshStandardMaterial({ color: 0x405563, metalness: 0.8, roughness: 0.4 }));
    lip.position.set(side * 9.86, 0.74, 0);
    loco.add(lip);
  });

  /* roof: crown, fans, walkway, horns */
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x93aec0, metalness: 0.5, roughness: 0.5 });
  const roof = new THREE.Mesh(new THREE.BoxGeometry(17.6, 0.1, 3.0), roofMat);
  roof.position.set(0, 3.7, 0);
  loco.add(roof);
  const roofSnow = new THREE.Mesh(new THREE.BoxGeometry(17.2, 0.04, 2.7), new THREE.MeshStandardMaterial({ color: 0x9fb7c7, roughness: 0.95 }));
  roofSnow.position.set(0, 3.76, 0);
  loco.add(roofSnow);

  [-5.6, -3.0, 3.0, 5.6].forEach((x) => {
    const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.14, 22), new THREE.MeshStandardMaterial({ color: 0x1c2a35, metalness: 0.7, roughness: 0.5 }));
    fan.position.set(x, 3.8, 0);
    loco.add(fan);
    const grill = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.04, 18), new THREE.MeshStandardMaterial({ color: 0x51697a, metalness: 0.85, roughness: 0.35 }));
    grill.position.set(x, 3.88, 0);
    loco.add(grill);
  });

  /* horn cluster at each cab roof */
  [-1, 1].forEach((side) => {
    const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.34, 12), new THREE.MeshStandardMaterial({ color: 0xc2d2dd, metalness: 0.85, roughness: 0.3 }));
    horn.position.set(side * 8.4, 3.86, 0.6);
    horn.rotation.z = Math.PI / 2;
    loco.add(horn);
  });

  /* ---------------- pantograph ---------------- */
  const strut = (mat, a, b, w = 0.06, d = 0.06) => {
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, w, d), mat);
    mesh.position.copy(a).addScaledVector(dir, 0.5);
    mesh.rotation.z = Math.atan2(dir.y, dir.x);
    return mesh;
  };

  const armMat = new THREE.MeshStandardMaterial({ color: 0xc2d4e2, metalness: 0.9, roughness: 0.24 });
  const panto = new THREE.Group();
  loco.add(panto);

  const PX = -0.6;
  const pBaseY = 3.78;
  const pFrame = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 1.8), darkSteel);
  pFrame.position.set(PX, pBaseY + 0.32, 0);
  panto.add(pFrame);

  const porcelain = new THREE.MeshStandardMaterial({ color: 0x6b4237, roughness: 0.6 });
  [-1.0, 1.0].forEach((dx) => {
    [-0.7, 0.7].forEach((dz) => {
      const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.3, 12), porcelain);
      ins.position.set(PX + dx, pBaseY + 0.15, dz);
      panto.add(ins);
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.03, 12), porcelain);
      ring.position.set(PX + dx, pBaseY + 0.27, dz);
      panto.add(ring);
    });
  });

  const HEAD = new THREE.Vector3(PX - 0.55, 6.86, 0);
  const headGroup = new THREE.Group();
  [-0.38, 0.38].forEach((dz) => {
    const knee = new THREE.Vector3(PX + 0.92, 5.72, dz * 1.4);
    panto.add(strut(armMat, new THREE.Vector3(PX - 0.86, pBaseY + 0.38, dz), knee, 0.09, 0.09));
    panto.add(strut(armMat, knee, new THREE.Vector3(HEAD.x + 0.1, HEAD.y, dz * 1.2), 0.075, 0.075));
    panto.add(strut(armMat, new THREE.Vector3(PX + 0.5, pBaseY + 0.4, dz * 0.6), new THREE.Vector3(PX + 0.86, 5.2, dz * 0.9), 0.035, 0.035));
  });
  panto.add(strut(armMat, new THREE.Vector3(PX + 1.05, pBaseY + 0.38, 0), new THREE.Vector3(PX + 0.95, 5.36, 0), 0.05, 0.05));

  headGroup.position.copy(HEAD);
  headGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.09, 2.16), new THREE.MeshStandardMaterial({ color: 0xd3e2ec, metalness: 0.9, roughness: 0.26 })));
  const strip = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 1.94), new THREE.MeshBasicMaterial({ color: 0xe8fdff }));
  strip.position.y = 0.055;
  headGroup.add(strip);
  [-1, 1].forEach((s2) => {
    const horn = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.05, 0.6), armMat);
    horn.position.set(0, -0.08, s2 * 1.14);
    horn.rotation.x = s2 * 0.3;
    headGroup.add(horn);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.08), darkSteel);
    cap.position.set(0, -0.12, s2 * 1.42);
    headGroup.add(cap);
  });
  const arcGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture('rgba(223,249,255,0.9)', 'rgba(103,232,249,0.36)', 'rgba(6,182,212,0)'),
    color: CYAN_LIGHT, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  arcGlow.scale.set(1.9, 0.85, 1);
  arcGlow.position.set(0, 0.12, 0);
  headGroup.add(arcGlow);
  panto.add(headGroup);

  /* ---------------- underframe, bogies, wheelsets ---------------- */
  const frameBeam = new THREE.Mesh(new THREE.BoxGeometry(17.8, 0.26, 2.5), underMat);
  frameBeam.position.set(0, 1.22, 0);
  loco.add(frameBeam);

  const belly = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.5, 2.2), underMat);
  belly.position.set(0, 0.98, 0);
  loco.add(belly);

  /* air tanks along the frame */
  [-2.9, 2.9].forEach((x) => {
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 2.4, 16), new THREE.MeshStandardMaterial({ color: 0x40535f, metalness: 0.8, roughness: 0.4 }));
    tank.rotation.z = Math.PI / 2;
    tank.position.set(x, 0.86, 0);
    loco.add(tank);
  });

  const wheelGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.16, 30);
  wheelGeo.rotateX(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x2c3944, metalness: 0.9, roughness: 0.34 });
  const tyreMat = new THREE.MeshStandardMaterial({ color: 0xa9bccb, metalness: 0.98, roughness: 0.2 });
  const wheelSpin = [];

  [-5.9, 5.9].forEach((bx) => {
    const bogie = new THREE.Group();
    bogie.position.set(bx, 0.6, 0);
    loco.add(bogie);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.3, 2.0), new THREE.MeshStandardMaterial({ color: 0x37485a, metalness: 0.75, roughness: 0.42 }));
    frame.position.set(0, 0.42, 0);
    bogie.add(frame);

    [-1, 1].forEach((z) => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.52, 0.16), new THREE.MeshStandardMaterial({ color: 0x43566a, metalness: 0.8, roughness: 0.4 }));
      side.position.set(0, 0.44, z * 1.0);
      bogie.add(side);
      const spring = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.3, 12), new THREE.MeshStandardMaterial({ color: 0x71828f, metalness: 0.9, roughness: 0.35 }));
      spring.position.set(-1.2, 0.7, z * 0.98);
      bogie.add(spring);
      const damper = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 10), darkSteel);
      damper.position.set(1.3, 0.55, z * 1.04);
      damper.rotation.z = 0.3;
      bogie.add(damper);
      const sander = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.3, 0.18), new THREE.MeshStandardMaterial({ color: 0x1e2a34, roughness: 0.9 }));
      sander.position.set(1.75, 0.02, z * 0.72);
      bogie.add(sander);
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.5, 6), darkSteel);
      pipe.position.set(1.78, -0.2, z * 0.76);
      bogie.add(pipe);
    });

    [-1.3, 1.3].forEach((ax) => {
      const wheelset = new THREE.Group();
      wheelset.position.set(ax, 0, 0);
      bogie.add(wheelset);
      [-1, 1].forEach((s2) => {
        const wheel = new THREE.Mesh(wheelGeo, wheelMat);
        wheel.position.set(0, 0, s2 * 0.7175);
        wheelset.add(wheel);
        const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.035, 8, 28), tyreMat);
        tyre.position.set(0, 0, s2 * 0.8);
        wheelset.add(tyre);
        const box = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.3, 0.22), new THREE.MeshStandardMaterial({ color: 0x53687c, metalness: 0.85, roughness: 0.4 }));
        box.position.set(0, 0.06, s2 * 1.0);
        wheelset.add(box);
      });
      const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.46, 12), darkSteel);
      axle.rotation.x = Math.PI / 2;
      wheelset.add(axle);
      const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.7, 18), new THREE.MeshStandardMaterial({ color: 0x3c4f61, metalness: 0.8, roughness: 0.45 }));
      motor.rotation.x = Math.PI / 2;
      motor.position.set(-0.36, 0.12, 0.16);
      wheelset.add(motor);
      wheelSpin.push(wheelset);
    });
  });

  /* contact shadow and a cold pool of light under the frame */
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 7.4),
    new THREE.MeshBasicMaterial({
      map: glowTexture('rgba(0,0,0,0.8)', 'rgba(0,0,0,0.35)', 'rgba(0,0,0,0)'),
      transparent: true, opacity: 0.8, depthWrite: false,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, 0.03, 0);
  scene.add(shadow);

  /* ---------------- catenary masts and wire ---------------- */
  const mastMat = new THREE.MeshStandardMaterial({ color: 0x374b5c, metalness: 0.72, roughness: 0.5 });
  const masts = [];
  const MAST_GAP = 14;
  for (let i = 0; i < 11; i += 1) {
    const g = new THREE.Group();
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 7.8, 0.18), mastMat);
    post.position.y = 3.9;
    g.add(post);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.5), mastMat);
    foot.position.y = 0.02;
    g.add(foot);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 3.6), mastMat);
    arm.position.set(0, 7.28, 1.6);
    g.add(arm);
    const stay = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 2.4), mastMat);
    stay.position.set(0, 7.66, 1.05);
    stay.rotation.x = -0.36;
    g.add(stay);
    const insulator = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.3, 10), new THREE.MeshStandardMaterial({ color: 0x7d4a35, roughness: 0.6 }));
    insulator.position.set(0, 7.12, 2.95);
    g.add(insulator);
    g.position.set(-70 + i * MAST_GAP, -0.1, -3.3);
    scene.add(g);
    masts.push(g);
  }

  /* contact wire + messenger with sag, and droppers */
  const wireMat = new THREE.MeshStandardMaterial({ color: 0x8fa6b8, metalness: 0.9, roughness: 0.35 });
  const contact = new THREE.Mesh(new THREE.BoxGeometry(220, 0.035, 0.035), wireMat);
  contact.position.set(0, 6.86, 0);
  scene.add(contact);
  const messenger = new THREE.Mesh(new THREE.BoxGeometry(220, 0.028, 0.028), wireMat);
  messenger.position.set(0, 7.74, 0);
  scene.add(messenger);
  const dropperMat = new THREE.MeshBasicMaterial({ color: 0x6f8a9e, transparent: true, opacity: 0.55 });
  for (let i = 0; i < 62; i += 1) {
    const sag = 0.28 * Math.sin(((i * 3.5) % MAST_GAP) / MAST_GAP * Math.PI);
    const d = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.88 - sag, 0.012), dropperMat);
    d.position.set(-70 + i * 3.5, 7.3 - sag / 2, 0);
    scene.add(d);
  }
  const cGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture('rgba(103,232,249,0.55)', 'rgba(103,232,249,0.16)', 'rgba(6,182,212,0)'),
    color: CYAN_LIGHT, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  cGlow.scale.set(9, 1.6, 1);
  cGlow.position.set(0, 6.94, 0);
  scene.add(cGlow);

  /* signal gantry, red, at the far end */
  const gantry = new THREE.Group();
  const gPost = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.2, 0.18), mastMat);
  gPost.position.y = 2.1;
  gantry.add(gPost);
  const gBeam = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 4.6), mastMat);
  gBeam.position.set(0, 4.1, 2.0);
  gantry.add(gBeam);
  const gHead = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.9, 0.4), new THREE.MeshStandardMaterial({ color: 0x131e28, roughness: 0.7 }));
  gHead.position.set(0, 3.6, 3.5);
  gantry.add(gHead);
  const gLamp = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), tailLight);
  gLamp.position.set(0.1, 3.6, 3.5);
  gantry.add(gLamp);
  gantry.position.set(19, -0.1, -3.4);
  scene.add(gantry);
  const gGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture('rgba(255,90,90,0.9)', 'rgba(239,68,68,0.35)', 'rgba(239,68,68,0)'),
    color: 0xff6b6b, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  gGlow.scale.set(1.5, 1.5, 1);
  gGlow.position.set(19.1, 3.6, -3.4 + 3.5);
  scene.add(gGlow);

  /* ---------------- ridge line ---------------- */
  /* a cold moon low over the ridge, and haze along the horizon */
  const moonGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture('rgba(214,240,255,0.55)', 'rgba(150,205,235,0.16)', 'rgba(6,182,212,0)'),
    color: 0xbfe4ff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  moonGlow.scale.set(46, 26, 1);
  moonGlow.position.set(34, 26, -120);
  scene.add(moonGlow);

  const haze = new THREE.Mesh(
    new THREE.PlaneGeometry(300, 26),
    new THREE.MeshBasicMaterial({
      map: glowTexture('rgba(72,124,152,0.5)', 'rgba(40,80,104,0.25)', 'rgba(10,20,30,0)'),
      transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending,
    })
  );
  haze.position.set(0, 8, -110);
  scene.add(haze);

  function ridge(points, z, color, baseY = -1.2) {
    const geom = new THREE.BufferGeometry();
    const verts = [];
    const ys = [];
    for (let i = 0; i < points.length; i += 1) {
      const [x, y] = points[i];
      ys.push([x, y]);
      verts.push(x, y, 0);
      verts.push(x, baseY, 0);
    }
    const idx = [];
    for (let i = 0; i < ys.length - 1; i += 1) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
    }
    geom.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geom.setIndex(idx);
    geom.computeVertexNormals();
    const mesh = new THREE.Mesh(geom, new THREE.MeshBasicMaterial({ color, fog: true }));
    mesh.position.z = z;
    scene.add(mesh);
    return mesh;
  }

  const rand = (() => {
    let s = 981623;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  })();

  function makeRidge(width, baseHeight, variance, step, snowLine) {
    const pts = [];
    for (let x = -width / 2; x <= width / 2; x += step) {
      const h = baseHeight + rand() * variance + Math.sin(x * 0.045) * variance * 0.36;
      pts.push([x, h]);
    }
    return pts;
  }

  ridge(makeRidge(300, 10, 34, 12), -96, 0x1b3040, -2);
  ridge(makeRidge(260, 7, 24, 9), -74, 0x16283a, -2);
  ridge(makeRidge(230, 4.5, 14, 7), -56, 0x11202e, -2);

  function crestLine(points, z, color, offset = 0.06) {
    const pts = points.map(([x, y]) => new THREE.Vector3(x, y + offset, z));
    const g = new THREE.BufferGeometry().setFromPoints(pts);
    scene.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.7 })));
  }
  crestLine(makeRidge(260, 7, 24, 9), -73.9, 0x5d8299);
  crestLine(makeRidge(230, 4.5, 14, 7), -55.9, 0x7ba4bd);

  /* snow on the nearest ridge, as a second thin mesh along its crest */
  const nearRidge = makeRidge(230, 2.5, 9, 7);
  const snowPts = [];
  for (let i = 0; i < nearRidge.length; i += 1) {
    const [x, y] = nearRidge[i];
    snowPts.push(new THREE.Vector3(x, y + 0.1, -47.9));
  }

  /* ---------------- snowfall ---------------- */
  const FLAKES = 900;
  const flakePos = new Float32Array(FLAKES * 3);
  const flakeSeed = [];
  for (let i = 0; i < FLAKES; i += 1) {
    flakePos[i * 3] = -26 + rand() * 56;
    flakePos[i * 3 + 1] = 0.5 + rand() * 11;
    flakePos[i * 3 + 2] = -16 + rand() * 24;
    flakeSeed.push({ speed: 0.5 + rand() * 1.3, sway: rand() * Math.PI * 2 });
  }
  const flakeGeo = new THREE.BufferGeometry();
  flakeGeo.setAttribute('position', new THREE.BufferAttribute(flakePos, 3));
  const flakes = new THREE.Points(flakeGeo, new THREE.PointsMaterial({
    size: 0.09, map: snowTexture(), transparent: true, opacity: 0.72,
    depthWrite: false, sizeAttenuation: true, color: 0xffffff, blending: THREE.NormalBlending,
  }));
  scene.add(flakes);

  /* ---------------- camera framing ---------------- */
  let base = { az: 0.72, el: 0.05, dist: 20 };
  let orbit = { ...base };
  let drag = null;
  let scrollP = 0;

  function applyCamera() {
    const az = orbit.az;
    const el = orbit.el + scrollP * -0.02;
    const dist = orbit.dist * (1 - scrollP * 0.1);
    const tx = 0.2 - scrollP * 0.8;
    const ty = 2.72 + scrollP * 0.1;
    target.set(tx, ty, 0);
    camera.position.set(
      target.x + Math.sin(az) * Math.cos(el) * dist,
      target.y + Math.sin(el) * dist,
      target.z + Math.cos(az) * Math.cos(el) * dist
    );
    camera.lookAt(target);
  }

  function frameFor(aspect, height) {
    /* fit the machine's height to the band, then make sure its length fits */
    const fill = height < 240 ? 0.72 : aspect > 3.2 ? 0.6 : aspect > 2 ? 0.58 : 0.55;
    const dH = 7.1 / (2 * Math.tan((30 * Math.PI) / 360) * fill);
    const dW = 22.5 / (2 * Math.tan((30 * Math.PI) / 360) * aspect);
    const dist = Math.max(dH, dW);
    return { az: aspect < 1.15 ? 0.6 : 0.72, el: height < 240 ? 0.035 : 0.05, dist };
  }

  function resize() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.85 ? 32 : 30;
    camera.updateProjectionMatrix();
    base = frameFor(w / h, h);
    orbit = { ...base };
    applyCamera();
    document.body.dataset.cam = camera.position.toArray().map((v) => v.toFixed(2)).join(',') + '|' + camera.fov;
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  /* ---------------- interaction: drag to orbit, scroll to approach ---------------- */
  canvas.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, y: e.clientY, az: orbit.az, el: orbit.el };
    canvas.setPointerCapture?.(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = (e.clientX - drag.x) / window.innerWidth;
    const dy = (e.clientY - drag.y) / window.innerHeight;
    orbit.az = drag.az - dx * 2.4;
    orbit.el = Math.max(-0.06, Math.min(0.62, drag.el + dy * 1.4));
    applyCamera();
  });
  const endDrag = () => { drag = null; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', endDrag);

  window.addEventListener('wheel', () => {}, { passive: true });

  function onScroll() {
    const h = host.getBoundingClientRect().height || 1;
    const p = Math.min(1, Math.max(0, -host.getBoundingClientRect().top / h));
    scrollP = p;
    applyCamera();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------- animation ---------------- */
  let visible = true;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { visible = en.isIntersecting; });
  }, { threshold: 0 });
  io.observe(host);

  let raf = 0;
  let last = 0;
  let idle = 0;

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    const t = now / 1000;
    if (t - last < 1 / 40) return;
    const dt = Math.min(0.05, t - last || 0.016);
    last = t;
    idle += dt;

    /* the machine breathes on its springs, the wire stays put */
    loco.position.y = Math.sin(t * 1.15) * 0.012;
    loco.rotation.z = Math.sin(t * 0.62) * 0.0022;
    panto.rotation.z = Math.sin(t * 0.9) * 0.006;

    headGroup.position.y = HEAD.y + Math.sin(t * 1.6) * 0.01;
    arcGlow.material.opacity = 0.46 + Math.sin(t * 7.3) * 0.16;

    signal.intensity = 3.9 + Math.sin(t * 3.1) * 0.5;
    railMats.forEach((mat) => { mat.roughness = 0.26 + Math.sin(t * 1.7) * 0.02; });

    /* snowfall */
    const pos = flakes.geometry.attributes.position;
    for (let i = 0; i < FLAKES; i += 1) {
      const s = flakeSeed[i];
      let y = pos.getY(i) - s.speed * dt;
      if (y < 0.05) y = 11.5;
      pos.setY(i, y);
      pos.setX(i, pos.getX(i) + Math.sin(t * 0.5 + s.sway) * dt * 0.22);
    }
    pos.needsUpdate = true;

    /* a slow camera idle when the pointer has not touched it */
    if (!drag && idle > 4) {
      orbit.az = base.az + Math.sin(idle * 0.06) * 0.035;
      applyCamera();
    }

    renderer.render(scene, camera);
  }

  window.__borealis = { THREE, scene, camera, renderer, loco, panto, headGroup, flakes, masts, applyCamera };
  if (reduceMotion) {
    applyCamera();
    renderer.render(scene, camera);
  } else {
    raf = requestAnimationFrame(frame);
  }

  window.addEventListener('pagehide', () => cancelAnimationFrame(raf));
}
