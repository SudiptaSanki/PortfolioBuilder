/* Arden Maglev — full-bleed 3D stage.
   A superconducting maglev bogie held 15 mm above a cryogenic guideway:
   glowing flux rails, stator teeth, guidance walls, passing station pylons.
   three.js r160, modelled in code, no external assets. */

import * as THREE from '../vendor/three.module.min.js';
import { reduceMotion } from './site.js';

const CYAN = 0x06b6d4;
const CYAN_LIGHT = 0x67e8f9;
const LIME = 0x84cc16;
const GRAPHITE = 0x090e14;

function glowTexture(inner = 'rgba(103,232,249,0.85)', mid = 'rgba(103,232,249,0.35)', outer = 'rgba(6,182,212,0)') {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 2, 64, 64, 63);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.4, mid);
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function railGlowTexture() {
  const c = document.createElement('canvas');
  c.width = 8;
  c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, 'rgba(6,182,212,0)');
  grad.addColorStop(0.42, 'rgba(103,232,249,0.35)');
  grad.addColorStop(0.5, 'rgba(224,255,255,0.9)');
  grad.addColorStop(0.58, 'rgba(103,232,249,0.35)');
  grad.addColorStop(1, 'rgba(6,182,212,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 8, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function badgeTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#0d1822';
  g.fillRect(0, 0, 512, 128);
  g.strokeStyle = 'rgba(6,182,212,0.65)';
  g.lineWidth = 4;
  g.strokeRect(3, 3, 506, 122);
  g.fillStyle = '#e8f0f6';
  g.font = '600 50px Helvetica, Arial, sans-serif';
  g.fillText('ARDEN', 24, 58);
  g.fillStyle = '#67e8f9';
  g.font = '600 40px Helvetica, Arial, sans-serif';
  g.fillText('SC-04', 24, 104);
  g.fillStyle = '#84cc16';
  g.fillRect(320, 28, 8, 72);
  g.fillStyle = '#8ca1b3';
  g.font = '400 22px monospace';
  g.fillText('4.21 K', 344, 58);
  g.fillText('15 mm', 344, 92);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function contactTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(128, 128, 4, 128, 128, 126);
  grad.addColorStop(0, 'rgba(0,0,0,0.85)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.32)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function backdropTexture() {
  const c = document.createElement('canvas');
  c.width = 8;
  c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#13293c');
  grad.addColorStop(0.5, '#0c1a26');
  grad.addColorStop(1, '#080d12');
  g.fillStyle = grad;
  g.fillRect(0, 0, 8, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function initHero() {
  const canvas = document.querySelector('#bogie-canvas');
  const host = document.querySelector('.hero__stage');
  if (!canvas || !host) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    document.body.classList.add('no-webgl');
    return;
  }
  if (!renderer.getContext()) {
    document.body.classList.add('no-webgl');
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.setClearColor(GRAPHITE, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(GRAPHITE, 15, 60);

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 150);
  let camBase = { pos: new THREE.Vector3(2.2, 2.4, 10.0), look: new THREE.Vector3(0, 1.9, -0.4) };
  camera.position.copy(camBase.pos);
  camera.lookAt(camBase.look);

  /* ---------------- backdrop ---------------- */
  const backdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(70, 34),
    new THREE.MeshBasicMaterial({ map: backdropTexture(), depthWrite: false })
  );
  backdrop.position.set(0, 6, -22);
  scene.add(backdrop);

  /* ---------------- lights ---------------- */
  scene.add(new THREE.AmbientLight(0x4a6a80, 0.55));
  const hemi = new THREE.HemisphereLight(0x8fd6ff, 0x050a0f, 0.7);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xd9f2ff, 3.4);
  key.position.set(4.5, 6.5, 6);
  scene.add(key);

  const fill = new THREE.DirectionalLight(CYAN, 0.75);
  fill.position.set(-6, 2.4, 4);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xb7e88a, 0.9);
  rim.position.set(4, 1.8, -7);
  scene.add(rim);

  const front = new THREE.DirectionalLight(0xe6f4ff, 2.2);
  front.position.set(1.6, 2.2, 9);
  scene.add(front);

  /* ---------------- guideway ---------------- */
  const guideway = new THREE.Group();
  scene.add(guideway);

  const concrete = new THREE.MeshStandardMaterial({ color: 0x22323f, metalness: 0.25, roughness: 0.85 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x33475a, metalness: 0.85, roughness: 0.38 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x1b2a36, metalness: 0.8, roughness: 0.5 });

  const deck = new THREE.Mesh(new THREE.BoxGeometry(40, 0.8, 3.1), concrete);
  deck.position.set(0, -0.4, 0);
  guideway.add(deck);

  const deckLip = new THREE.Mesh(new THREE.BoxGeometry(40, 0.05, 3.24), new THREE.MeshStandardMaterial({ color: 0x2b3f4e, metalness: 0.4, roughness: 0.75 }));
  deckLip.position.set(0, 0.01, 0);
  guideway.add(deckLip);

  // cryogenic side walls with a lit edge
  [-1, 1].forEach((s) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(40, 0.3, 0.14), darkSteel);
    wall.position.set(0, 0.15, s * 1.5);
    guideway.add(wall);
    const line = new THREE.Mesh(
      new THREE.BoxGeometry(40, 0.02, 0.03),
      new THREE.MeshBasicMaterial({ color: CYAN, transparent: true, opacity: 0.5 })
    );
    line.position.set(0, 0.305, s * 1.5);
    guideway.add(line);
  });

  // flux rails
  const railMats = [];
  const glowTex = railGlowTexture();
  [-0.84, 0.84].forEach((z) => {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(40, 0.11, 0.24),
      new THREE.MeshStandardMaterial({
        color: 0x0a2630, emissive: CYAN, emissiveIntensity: 3.2, metalness: 0.7, roughness: 0.3,
      })
    );
    rail.position.set(0, 0.07, z);
    guideway.add(rail);
    railMats.push(rail.material);

    const edge = new THREE.Mesh(new THREE.BoxGeometry(40, 0.016, 0.05), new THREE.MeshBasicMaterial({ color: 0xd6fdff }));
    edge.position.set(0, 0.128, z);
    guideway.add(edge);

    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 0.62),
      new THREE.MeshBasicMaterial({
        map: glowTex, color: CYAN_LIGHT, transparent: true, opacity: 0.32,
        blending: THREE.AdditiveBlending, depthWrite: false,
      })
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.set(0, 0.13, z);
    guideway.add(glow);
  });

  const m = new THREE.Matrix4();

  // edge ticks
  // speed dashes racing along the rails
  const dashes = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.5, 0.012, 0.06),
    new THREE.MeshBasicMaterial({ color: CYAN_LIGHT, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }),
    26
  );
  guideway.add(dashes);
  const dashState = Array.from({ length: 26 }, (_, i) => ({
    x: -20 + (i / 26) * 40,
    z: i % 2 ? 0.84 : -0.84,
  }));

  /* ---------------- bogie ---------------- */
  const bogie = new THREE.Group();
  bogie.position.set(0, 0.17, 0);
  bogie.scale.set(1.32, 1.12, 1.1);
  scene.add(bogie);

  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x3e5b74, metalness: 0.75, roughness: 0.38 });
  const shellMat = new THREE.MeshStandardMaterial({ color: 0x6d8ba4, metalness: 0.85, roughness: 0.28 });
  const bellyMat = new THREE.MeshStandardMaterial({ color: 0x24394a, metalness: 0.8, roughness: 0.45 });
  const coilMat = new THREE.MeshStandardMaterial({ color: 0x102b33, emissive: CYAN, emissiveIntensity: 0.32, metalness: 0.7, roughness: 0.4 });
  const liftMat = new THREE.MeshStandardMaterial({ color: 0x1d3008, emissive: LIME, emissiveIntensity: 0.75, metalness: 0.5, roughness: 0.45 });
  const seamCyan = new THREE.MeshBasicMaterial({ color: CYAN_LIGHT, transparent: true, opacity: 0.9 });
  const seamLime = new THREE.MeshBasicMaterial({ color: 0xbef264, transparent: true, opacity: 0.85 });

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.36, 1.3), bodyMat);
  chassis.position.y = 0.36;
  bogie.add(chassis);

  const belly = new THREE.Mesh(new THREE.BoxGeometry(3.24, 0.14, 1.14), bellyMat);
  belly.position.y = 0.13;
  bogie.add(belly);

  const topDeck = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 1.1), shellMat);
  topDeck.position.y = 0.58;
  bogie.add(topDeck);

  // side skirts: dark panel, thin cyan seam, narrow cooling slots
  const ventMat = new THREE.MeshBasicMaterial({ color: 0x08121a });
  [-1, 1].forEach((side) => {
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(3.42, 0.3, 0.05), bodyMat);
    skirt.position.set(0, 0.33, side * 0.67);
    bogie.add(skirt);
    const seam = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.012, 0.008), seamCyan);
    seam.position.set(0, 0.2, side * 0.7);
    bogie.add(seam);
    const lip = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.012, 0.008), seamLime);
    lip.position.set(0, 0.175, side * 0.7);
    bogie.add(lip);
    for (let i = 0; i < 7; i += 1) {
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.09, 0.006), ventMat);
      vent.position.set(-1.2 + i * 0.4, 0.33, side * 0.698);
      bogie.add(vent);
    }
  });

  // cryostats
  [-0.32, 0.32].forEach((z) => {
    const dewar = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 2.45, 24, 1), shellMat);
    dewar.rotation.z = Math.PI / 2;
    dewar.position.set(0, 0.72, z);
    bogie.add(dewar);

    [-1.22, 1.22].forEach((x) => {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.19, 18, 12), shellMat);
      cap.position.set(x, 0.72, z);
      cap.scale.set(0.5, 1, 1);
      bogie.add(cap);
    });

    for (let i = -2; i <= 2; i += 1) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.198, 0.01, 8, 24), steel);
      band.rotation.y = Math.PI / 2;
      band.position.set(i * 0.5, 0.72, z);
      bogie.add(band);
    }
  });

  // cryocooler heads + transfer line
  [-0.32, 0.32].forEach((z) => {
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.18, 16), steel);
    head.position.set(-0.8, 0.94, z);
    bogie.add(head);
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.2, 10), darkSteel);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(-0.15, 0.96, z);
    bogie.add(pipe);
  });

  // coil packs and lift pads
  [-1.2, -0.42, 0.42, 1.2].forEach((x) => {
    [-0.44, 0.44].forEach((z) => {
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.12, 0.28), coilMat);
      pack.position.set(x, 0.07, z);
      bogie.add(pack);
      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.03, 0.4), liftMat);
      pad.position.set(x, -0.005, z);
      bogie.add(pad);
      const flash = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.006, 0.34), seamLime);
      flash.position.set(x, -0.024, z);
      bogie.add(flash);
    });
  });

  // linear-motor stator
  const stator = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 0.44), liftMat);
  stator.position.set(0, 0.035, 0);
  bogie.add(stator);
  const fins = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.03, 0.045, 0.42),
    new THREE.MeshStandardMaterial({ color: 0x3d5566, metalness: 0.9, roughness: 0.35 }),
    20
  );
  for (let i = 0; i < 20; i += 1) {
    m.makeTranslation(-0.98 + i * 0.103, 0.075, 0);
    fins.setMatrixAt(i, m);
  }
  bogie.add(fins);

  // guidance magnets: four separate cold blocks per flank
  [-1, 1].forEach((side) => {
    [-1.18, -0.4, 0.4, 1.18].forEach((x) => {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.15, 0.045), bodyMat);
      fin.position.set(x, 0.24, side * 0.72);
      bogie.add(fin);
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, 0.008), seamCyan);
      seam.position.set(x, 0.24, side * 0.745);
      bogie.add(seam);
    });
  });

  // nose fairings
  [-1, 1].forEach((s) => {
    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 1.06), bodyMat);
    nose.position.set(s * 1.86, 0.34, 0);
    nose.rotation.z = s * 0.18;
    bogie.add(nose);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.05, 0.9), s > 0 ? seamCyan : new THREE.MeshBasicMaterial({ color: 0xff6b6b }));
    lamp.position.set(s * 2.08, 0.34, 0);
    bogie.add(lamp);
  });

  // bolt rows
  const bolts = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.02, 0.02, 0.028, 8),
    new THREE.MeshStandardMaterial({ color: 0x6b8598, metalness: 1, roughness: 0.25 }),
    32
  );
  let bi = 0;
  [-0.61, 0.61].forEach((z) => {
    for (let i = 0; i < 16; i += 1) {
      m.makeTranslation(-1.55 + i * 0.2, 0.55, z);
      bolts.setMatrixAt(bi, m);
      bi += 1;
    }
  });
  bogie.add(bolts);

  // badge
  const badge = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.14),
    new THREE.MeshBasicMaterial({ map: badgeTexture() })
  );
  badge.position.set(1.05, 0.36, 0.676);
  bogie.add(badge);

  // contact shadow + soft under pool
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 1.9),
    new THREE.MeshBasicMaterial({ map: contactTexture(), transparent: true, opacity: 0.7, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, 0.1, 0);
  scene.add(shadow);

  const underGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 1.7),
    new THREE.MeshBasicMaterial({
      map: glowTexture('rgba(34,211,238,0.55)', 'rgba(34,211,238,0.18)', 'rgba(6,182,212,0)'),
      color: CYAN_LIGHT, transparent: true, opacity: 0.5,
      blending: THREE.AdditiveBlending, depthWrite: false,
    })
  );
  underGlow.rotation.x = -Math.PI / 2;
  underGlow.position.set(0, 0.115, 0);
  scene.add(underGlow);

  /* flux ribbons rising from each rail to the pads */
  const ribbons = new THREE.Group();
  scene.add(ribbons);
  const ribbonMat = new THREE.LineBasicMaterial({ color: CYAN_LIGHT, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending });
  [-1.2, -0.42, 0.42, 1.2].forEach((x) => {
    [-0.44, 0.44].forEach((z) => {
      const start = new THREE.Vector3(x, 0.12, z > 0 ? 0.84 : -0.84);
      const end = new THREE.Vector3(x, 0.04, z);
      const mid = new THREE.Vector3(x, 0.32, (start.z + end.z) / 2);
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(14));
      const line = new THREE.Line(geo, ribbonMat);
      ribbons.add(line);
    });
  });

  /* ---------------- station pylons ---------------- */
  const pylonGroup = new THREE.Group();
  scene.add(pylonGroup);
  const pylons = [];
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x4a657c, metalness: 0.55, roughness: 0.6 });

  function makePylon() {
    const g = new THREE.Group();
    [-1, 1].forEach((s) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.4, 0.1), frameMat);
      post.position.set(0, 1.5, s * 2.7);
      g.add(post);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.1, 0.3), frameMat);
      foot.position.set(0, -0.02, s * 2.7);
      g.add(foot);
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 5.6), frameMat);
    beam.position.set(0, 3.16, 0);
    g.add(beam);

    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 2.6), seamCyan);
    bar.position.set(0.05, 2.78, 0);
    g.add(bar);

    const sign = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.36, 0.9), new THREE.MeshStandardMaterial({ color: 0x152430, metalness: 0.5, roughness: 0.6 }));
    sign.position.set(0.09, 2.42, -0.55);
    g.add(sign);
    const signBar = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.03, 0.6), seamCyan);
    signBar.position.set(0.11, 2.34, -0.55);
    g.add(signBar);

    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture('rgba(103,232,249,0.5)', 'rgba(103,232,249,0.12)', 'rgba(6,182,212,0)'),
      color: CYAN_LIGHT, transparent: true, opacity: 0.5,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    glow.scale.set(1.4, 0.7, 1);
    glow.position.set(0.08, 2.78, 0);
    g.add(glow);
    return g;
  }

  const SPACING = 7.5;
  for (let i = 0; i < 7; i += 1) {
    const p = makePylon();
    p.position.set(-SPACING * 3 + i * SPACING, 0, -3.4 - (i % 2) * 1.2);
    pylonGroup.add(p);
    pylons.push(p);
  }

  /* ---------------- pointer parallax ---------------- */
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', (e) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  /* ---------------- resize ---------------- */
  function frameFor(aspect, height) {
    if (height < 520) {
      return { pos: new THREE.Vector3(1.5, 4.6, 16.0), look: new THREE.Vector3(0, 3.9, -0.4), fov: 30 };
    }
    if (aspect < 0.85) {
      return { pos: new THREE.Vector3(0.9, 5.4, 13.4), look: new THREE.Vector3(0, 4.73, -0.4), fov: 42 };
    }
    if (aspect < 1.4) {
      return { pos: new THREE.Vector3(2.2, 3.3, 12.4), look: new THREE.Vector3(0, 2.55, -0.4), fov: 28 };
    }
    return { pos: new THREE.Vector3(2.6, 3.75, 14.6), look: new THREE.Vector3(0, 2.82, -0.4), fov: 26 };
  }

  function resize() {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const f = frameFor(w / h, h);
    camBase = f;
    camera.fov = f.fov;
    camera.position.copy(f.pos);
    camera.lookAt(f.look);
    camera.updateProjectionMatrix();
  }
  document.body.dataset.cam = camera.position.toArray().join(',') + '|' + camera.fov;
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  /* ---------------- animation ---------------- */
  let visible = true;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { visible = en.isIntersecting; });
  }, { threshold: 0 });
  io.observe(host);

  let raf = 0;
  let last = 0;

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    const t = now / 1000;
    if (t - last < 1 / 45) return;
    const dt = Math.min(0.05, t - last || 0.016);
    last = t;

    bogie.position.y = 0.17 + Math.sin(t * 1.1) * 0.006;
    bogie.rotation.z = Math.sin(t * 0.7) * 0.0035;
    bogie.rotation.x = Math.cos(t * 0.5) * 0.002;

    railMats.forEach((mat, i) => {
      mat.emissiveIntensity = 2.8 + Math.sin(t * 2.2 + i * 1.7) * 0.6;
    });
    ribbonMat.opacity = 0.3 + Math.sin(t * 3.4) * 0.1;

    dashState.forEach((d, i) => {
      d.x += dt * 26;
      if (d.x > 20) d.x -= 40;
      m.makeTranslation(d.x, 0.14, d.z);
      dashes.setMatrixAt(i, m);
    });
    dashes.instanceMatrix.needsUpdate = true;

    pylons.forEach((p) => {
      p.position.x += dt * 1.4;
      if (p.position.x > SPACING * 3.2) p.position.x -= SPACING * 6.4;
    });

    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;
    camera.position.x = camBase.pos.x + pointer.x * 0.5;
    camera.position.y = camBase.pos.y - pointer.y * 0.22;
    camera.position.z = camBase.pos.z;
    camera.lookAt(camBase.look);

    renderer.render(scene, camera);
  }

  window.__arden = { THREE, scene, camera, renderer, camBase, guideway, pylonGroup, bogie };
  if (reduceMotion) {
    renderer.render(scene, camera);
  } else {
    raf = requestAnimationFrame(frame);
  }

  window.addEventListener('pagehide', () => cancelAnimationFrame(raf));
  window.addEventListener('resize', resize);
}
