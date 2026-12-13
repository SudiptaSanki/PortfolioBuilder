/* Hollyhollow — the ornament bench.
   A little three.js turntable with a live, rebuildable ornament. */

import * as THREE from '../vendor/three.module.min.js';
import { Sound } from './sound.js';
import { makeRenderer, fitRenderer, glowSprite, glowTexture, addSky, rand, clamp, easeOutCubic } from './scene-kit.js';

const canvas = document.getElementById('ornamentCanvas');
const stage = document.getElementById('benchStage');

const OBJECTS = { bauble: 'Bauble', bell: 'Bell', star: 'Star', gift: 'Gift' };
const BODY = {
  cranberry: { hex: 0xd92b3a, label: 'Cranberry' },
  pine: { hex: 0x14513c, label: 'Pine' },
  snow: { hex: 0xf4f7f5, label: 'Snow' },
  gold: { hex: 0xf5b731, label: 'Fairy gold' },
  ice: { hex: 0x7dd3fc, label: 'Ice sky' },
  ink: { hex: 0x22332b, label: 'Ink' }
};
const TRIM = {
  gold: { hex: 0xf5b731, label: 'Fairy gold' },
  ice: { hex: 0x7dd3fc, label: 'Ice sky' },
  snow: { hex: 0xf4f7f5, label: 'Snow' },
  cranberry: { hex: 0xd92b3a, label: 'Cranberry' },
  ink: { hex: 0x1a2a22, label: 'Ink' }
};
const FINISH = {
  gloss: { label: 'Gloss', roughness: 0.07, clearcoat: 1, clearcoatRoughness: 0.04, metalness: 0.12 },
  satin: { label: 'Satin', roughness: 0.34, clearcoat: 0.5, clearcoatRoughness: 0.22, metalness: 0.08 },
  velvet: { label: 'Velvet', roughness: 0.86, clearcoat: 0, clearcoatRoughness: 0.4, metalness: 0.02 }
};
const CHARM = { none: 'None', holly: 'Holly', bell: 'Bell', star: 'Star' };
const MAX_SHELF = 6;

const DEFAULT = { object: 'bauble', body: 'cranberry', trim: 'gold', finish: 'gloss', charm: 'holly', size: 70 };
let state = { ...DEFAULT };

function start() {
  let renderer;
  try {
    renderer = makeRenderer(canvas, { maxDpr: 1.8, alpha: true });
  } catch (err) {
    stage.setAttribute('data-gl', 'off');
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  camera.position.set(0, 3.6, 9.2);
  camera.lookAt(0, 2.5, 0);

  /* lights */
  scene.add(new THREE.HemisphereLight(0xcfe2df, 0x0a1c14, 0.75));
  const key = new THREE.SpotLight(0xffd9b0, 80, 22, 0.62, 0.7, 1.6);
  key.position.set(3.4, 8.2, 4.6);
  key.target.position.set(0, 1.8, 0);
  scene.add(key, key.target);
  const rim = new THREE.PointLight(0x7dd3fc, 22, 14, 2);
  rim.position.set(-3.4, 3.4, -3.2);
  scene.add(rim);
  const warm = new THREE.PointLight(0xffb46a, 14, 10, 2);
  warm.position.set(0.4, 1.2, 3.6);
  scene.add(warm);

  /* backdrop glow + pendant */
  const pendantGlow = glowSprite(0xffc06a, 3.4, 0.5);
  pendantGlow.position.set(0.6, 4.7, -1.4);
  scene.add(pendantGlow);
  const shade = new THREE.Mesh(
    new THREE.ConeGeometry(0.62, 0.5, 20, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x1b2a23, roughness: 0.6, metalness: 0.4, side: THREE.DoubleSide })
  );
  shade.position.set(0.6, 7.1, -1.4);
  scene.add(shade);
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.1, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffe3b0 })
  );
  bulb.position.set(0.6, 6.88, -1.4);
  scene.add(bulb);

  /* bench top + pedestal */
  const wood = new THREE.MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.82, metalness: 0.05 });
  const benchTop = new THREE.Mesh(new THREE.CylinderGeometry(3.9, 3.9, 0.22, 56), wood);
  benchTop.position.y = -0.32;
  scene.add(benchTop);

  const brass = new THREE.MeshStandardMaterial({ color: 0xc9973f, roughness: 0.28, metalness: 0.9 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.62, 0.16, 48), wood);
  base.position.y = -0.18;
  scene.add(base);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.022, 8, 64), brass);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -0.14;
  scene.add(ring);
  const platter = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.12, 0.06, 48), new THREE.MeshStandardMaterial({
    color: 0x1c2a24, roughness: 0.35, metalness: 0.55
  }));
  platter.position.y = -0.07;
  scene.add(platter);
  const hairline = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.008, 6, 64), brass);
  hairline.rotation.x = Math.PI / 2;
  hairline.position.y = -0.035;
  scene.add(hairline);

  /* fake contact shadow */
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = shadowCanvas.height = 128;
  const sx = shadowCanvas.getContext('2d');
  const grd = sx.createRadialGradient(64, 64, 2, 64, 64, 62);
  grd.addColorStop(0, 'rgba(0,0,0,0.55)');
  grd.addColorStop(0.6, 'rgba(0,0,0,0.18)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  sx.fillStyle = grd;
  sx.fillRect(0, 0, 128, 128);
  const shadowTex = new THREE.CanvasTexture(shadowCanvas);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.8, 2.8),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.02;
  scene.add(shadow);

  /* dust */
  const dustCount = 110;
  const dpos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dpos[i * 3] = rand(-4, 4);
    dpos[i * 3 + 1] = rand(0.2, 6);
    dpos[i * 3 + 2] = rand(-2.5, 2.5);
  }
  const dgeo = new THREE.BufferGeometry();
  dgeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
  const dust = new THREE.Points(dgeo, new THREE.PointsMaterial({
    size: 0.035, map: glowTexture(), color: 0xffe0b0, transparent: true, opacity: 0.55,
    depthWrite: false, blending: THREE.AdditiveBlending
  }));
  scene.add(dust);

  /* the object */
  const turntable = new THREE.Group();
  turntable.position.y = 2.05;
  scene.add(turntable);
  let current = null;

  function makeMaterial(hex, finishKey, extra = {}) {
    const f = FINISH[finishKey];
    const mat = new THREE.MeshPhysicalMaterial({
      color: hex,
      roughness: f.roughness,
      metalness: f.metalness,
      clearcoat: f.clearcoat,
      clearcoatRoughness: f.clearcoatRoughness,
      ...extra
    });
    return mat;
  }

  function trimMaterial() {
    const t = TRIM[state.trim];
    return new THREE.MeshPhysicalMaterial({
      color: t.hex,
      metalness: state.trim === 'ink' ? 0.5 : 0.92,
      roughness: state.trim === 'snow' ? 0.4 : 0.2,
      clearcoat: 0.6,
      clearcoatRoughness: 0.15
    });
  }

  function charmObject() {
    if (state.charm === 'none') return null;
    const g = new THREE.Group();
    const tm = trimMaterial();
    if (state.charm === 'holly') {
      const leafM = new THREE.MeshStandardMaterial({ color: 0x1f6b45, roughness: 0.65 });
      for (let i = 0; i < 3; i++) {
        const l = new THREE.Mesh(new THREE.SphereGeometry(0.115, 8, 6), leafM);
        l.scale.set(1.7, 0.38, 0.7);
        l.position.set((i - 1) * 0.09, (i % 2) * 0.05, 0);
        l.rotation.z = (i - 1) * 0.5;
        g.add(l);
      }
      [-0.04, 0.05].forEach((x, i) => {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 6), new THREE.MeshStandardMaterial({ color: 0xd92b3a, roughness: 0.4, emissive: 0x4a090e, emissiveIntensity: 0.4 }));
        b.position.set(x, -0.07 + i * 0.06, 0.03);
        g.add(b);
      });
    } else if (state.charm === 'bell') {
      const body = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.24, 14, 1, true), tm);
      body.position.y = -0.04;
      g.add(body);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 6, 16), tm);
      lip.rotation.x = Math.PI / 2;
      lip.position.y = -0.13;
      g.add(lip);
      const clap = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), tm);
      clap.position.y = -0.16;
      g.add(clap);
    } else {
      const s = new THREE.Mesh(new THREE.ExtrudeGeometry(starShape(0.17, 0.075), {
        depth: 0.04, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1
      }), tm);
      s.geometry.center();
      g.add(s);
    }
    return g;
  }

  function build() {
    if (current) {
      turntable.remove(current);
      current.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
      });
    }
    const bodyMat = makeMaterial(BODY[state.body].hex, state.finish);
    const tmat = trimMaterial();
    const g = new THREE.Group();

    if (state.object === 'bauble') {
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), bodyMat);
      g.add(sphere);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.18, 24), tmat);
      collar.position.y = 1.02;
      g.add(collar);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.16, 20), tmat);
      cap.position.y = 1.17;
      g.add(cap);
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.026, 8, 20), tmat);
      loop.position.y = 1.32;
      g.add(loop);
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.985, 0.02, 6, 64), tmat);
      band.rotation.x = Math.PI / 2;
      band.position.y = -0.28;
      g.add(band);
      const c = charmObject();
      if (c) {
        c.scale.setScalar(1.35);
        c.position.set(0.3, 1.02, 0.28);
        g.add(c);
      }
    } else if (state.object === 'bell') {
      const pts = [
        [0.03, 0], [0.98, 0.02], [0.96, 0.1], [0.82, 0.2], [0.72, 0.5],
        [0.58, 0.95], [0.4, 1.4], [0.3, 1.6], [0.32, 1.68], [0.17, 1.74], [0.12, 1.8], [0.02, 1.8]
      ].map(([x, y]) => new THREE.Vector2(x, y));
      const bell = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), new THREE.MeshPhysicalMaterial({
        color: BODY[state.body].hex, roughness: FINISH[state.finish].roughness,
        metalness: FINISH[state.finish].metalness, clearcoat: FINISH[state.finish].clearcoat,
        clearcoatRoughness: FINISH[state.finish].clearcoatRoughness, side: THREE.DoubleSide
      }));
      g.add(bell);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.035, 8, 48), tmat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.03;
      g.add(rim);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 8, 24), tmat);
      handle.position.y = 1.96;
      g.add(handle);
      const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), tmat);
      clapper.position.y = 0.28;
      g.add(clapper);
      const c = charmObject();
      if (c) {
        c.scale.setScalar(1.25);
        c.position.set(0.32, 1.82, 0.22);
        g.add(c);
      }
    } else if (state.object === 'star') {
      const geo = new THREE.ExtrudeGeometry(starShape(1, 0.42), {
        depth: 0.24, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3
      });
      geo.center();
      const star = new THREE.Mesh(geo, bodyMat);
      g.add(star);
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.026, 8, 20), tmat);
      loop.position.y = 1.16;
      g.add(loop);
      const c = charmObject();
      if (c) {
        c.scale.setScalar(1.3);
        c.position.set(0.26, 0.98, 0.16);
        g.add(c);
      }
    } else {
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.4, 1.6), bodyMat);
      box.position.y = 0.7;
      g.add(box);
      const ribbonM = new THREE.MeshPhysicalMaterial({
        color: TRIM[state.trim].hex, roughness: 0.28, metalness: 0.55, clearcoat: 0.7, clearcoatRoughness: 0.1
      });
      [0, 1].forEach((i) => {
        const r = new THREE.Mesh(new THREE.BoxGeometry(i ? 1.62 : 0.24, 1.43, i ? 0.24 : 1.62), ribbonM);
        r.position.y = 0.7;
        g.add(r);
      });
      const lid = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.33, 1.68), bodyMat);
      lid.position.y = 1.5;
      g.add(lid);
      const ln = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.35, 1.7), ribbonM);
      ln.position.y = 1.5;
      g.add(ln);
      const lw = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.35, 0.26), ribbonM);
      lw.position.y = 1.5;
      g.add(lw);
      const bowL = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.1, 10, 20), ribbonM);
      bowL.position.set(-0.24, 1.78, 0);
      bowL.rotation.y = 0.25;
      g.add(bowL);
      const bowR = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.1, 10, 20), ribbonM);
      bowR.position.set(0.24, 1.78, 0);
      bowR.rotation.y = -0.25;
      g.add(bowR);
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), ribbonM);
      knot.position.set(0, 1.8, 0);
      g.add(knot);
      const c = charmObject();
      if (c) { c.position.set(0, 1.98, 0.55); g.add(c); }
    }

    const scale = state.size / 78;
    g.scale.setScalar(scale);
    g.position.y = -0.4;
    g.rotation.y = 0.4;
    current = g;
    turntable.add(g);
    turntable.scale.setScalar(0.88);
    turntable.position.y = 2.5;
    pop = 1;
  }

  let pop = 1;

  /* UI */
  function objectName() { return OBJECTS[state.object]; }

  function displayName() {
    return `${BODY[state.body].label} ${OBJECTS[state.object].toLowerCase()}, ${TRIM[state.trim].label.toLowerCase()} trim`;
  }

  function paint() {
    document.querySelectorAll('[data-body]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.body === state.body ? 'true' : 'false'));
    document.querySelectorAll('[data-trim]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.trim === state.trim ? 'true' : 'false'));
    document.querySelectorAll('[data-finish]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.finish === state.finish ? 'true' : 'false'));
    document.querySelectorAll('[data-charm]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.charm === state.charm ? 'true' : 'false'));
    document.querySelectorAll('[data-object]').forEach((b) => b.setAttribute('aria-selected', b.dataset.object === state.object ? 'true' : 'false'));
    const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    set('glassOut', BODY[state.body].label);
    set('trimOut', TRIM[state.trim].label);
    set('sizeOut', `${state.size} mm`);
    set('benchName', displayName());
    set('specLeft', `${objectName()} · ${state.object === 'bauble' ? 'Ø ' : ''}${state.size} mm`);
    set('specRight', `${FINISH[state.finish].label} · ${CHARM[state.charm].toLowerCase()} charm`);
    const range = document.getElementById('sizeRange');
    if (range) {
      range.value = String(state.size);
      range.style.setProperty('--fill', `${((state.size - 60) / 60) * 100}%`);
    }
  }

  function set(key, value) {
    state[key] = value;
    paint();
    build();
  }

  document.querySelectorAll('[data-object]').forEach((b) => b.addEventListener('click', () => { set('object', b.dataset.object); Sound.click(); }));
  document.querySelectorAll('[data-body]').forEach((b) => b.addEventListener('click', () => { set('body', b.dataset.body); Sound.bell(720, 0, 0.8, 0.18); }));
  document.querySelectorAll('[data-trim]').forEach((b) => b.addEventListener('click', () => { set('trim', b.dataset.trim); Sound.bell(980, 0, 0.7, 0.16); }));
  document.querySelectorAll('[data-finish]').forEach((b) => b.addEventListener('click', () => { set('finish', b.dataset.finish); Sound.click(); }));
  document.querySelectorAll('[data-charm]').forEach((b) => b.addEventListener('click', () => { set('charm', b.dataset.charm); Sound.chime([0, 7], 880, 0.08, 0.3); }));
  const range = document.getElementById('sizeRange');
  if (range) {
    range.addEventListener('input', () => {
      state.size = Number(range.value);
      paint();
      if (current) {
        const s = state.size / 78;
        current.scale.setScalar(s);
      }
    });
    range.addEventListener('change', () => Sound.click());
  }

  const msg = document.getElementById('benchMsg');
  function say(text, isError = false) {
    if (!msg) return;
    msg.textContent = text;
    msg.setAttribute('data-error', isError ? 'true' : 'false');
    msg.style.color = isError ? 'var(--cranberry-soft)' : 'var(--gold)';
  }

  document.getElementById('benchShuffle')?.addEventListener('click', () => {
    const keys = Object.keys(OBJECTS);
    const bodies = Object.keys(BODY);
    const trims = Object.keys(TRIM);
    const finishes = Object.keys(FINISH);
    const charms = Object.keys(CHARM);
    state = {
      object: keys[Math.floor(Math.random() * keys.length)],
      body: bodies[Math.floor(Math.random() * bodies.length)],
      trim: trims[Math.floor(Math.random() * trims.length)],
      finish: finishes[Math.floor(Math.random() * finishes.length)],
      charm: charms[Math.floor(Math.random() * charms.length)],
      size: 60 + Math.round(Math.random() * 30) * 2
    };
    paint();
    build();
    Sound.chime([0, 4, 7, 12], 660, 0.07, 0.4);
    say('A lucky dip. If it is wrong, it is at least interesting.');
  });

  document.getElementById('benchReset')?.addEventListener('click', () => {
    state = { ...DEFAULT };
    paint();
    build();
    say('Bench cleared. Start again with a clean glass.');
  });

  /* shelf */
  const KEY = 'hh.bench.shelf';
  let shelf = [];
  try { shelf = JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch { shelf = []; }
  const listEl = document.getElementById('shelfList');
  const countEl = document.getElementById('shelfCount');

  function save() { try { localStorage.setItem(KEY, JSON.stringify(shelf)); } catch {} }

  function renderShelf() {
    if (!listEl) return;
    listEl.innerHTML = '';
    if (!shelf.length) {
      const p = document.createElement('p');
      p.className = 'shelf__empty';
      p.textContent = 'Nothing yet. The bench is warm and waiting.';
      listEl.appendChild(p);
    }
    shelf.forEach((item, index) => {
      const el = document.createElement('div');
      el.className = 'shelf-item';
      el.innerHTML = `
        <span class="shelf-item__dot" style="--dot:${BODY[item.body]?.hex ? '#' + BODY[item.body].hex.toString(16).padStart(6, '0') : '#d92b3a'}"></span>
        <span class="shelf-item__body">
          <b>${item.name}</b>
          <span>${item.spec}</span>
        </span>
        <button type="button" aria-label="Remove ${item.name}">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="12" height="12"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        </button>`;
      el.querySelector('button').addEventListener('click', () => {
        shelf.splice(index, 1);
        save();
        renderShelf();
        Sound.click();
        say('Taken down. The hook is free again.');
      });
      listEl.appendChild(el);
    });
    if (countEl) countEl.textContent = `${shelf.length} of ${MAX_SHELF}`;
  }

  document.getElementById('benchHang')?.addEventListener('click', () => {
    if (shelf.length >= MAX_SHELF) {
      say('The bench is full. Take one down before hanging another.', true);
      Sound.bell(320, 0, 0.9, 0.3);
      return;
    }
    shelf.push({
      name: displayName(),
      spec: `${OBJECTS[state.object]} · ${state.size} mm · ${FINISH[state.finish].label}`,
      body: state.body,
      trim: state.trim,
      object: state.object,
      finish: state.finish,
      charm: state.charm,
      size: state.size
    });
    save();
    renderShelf();
    Sound.chime([0, 4, 7, 12], 523, 0.09, 0.5);
    say('Hung and logged. Collect it after five, or leave it for the fir.');
  });

  paint();
  build();
  renderShelf();

  /* rendering */
  const resize = () => fitRenderer(renderer, camera, stage);
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize', resize);

  let inView = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => { inView = es[0].isIntersecting; }, { threshold: 0 }).observe(stage);
  }

  /* gentle pointer parallax */
  let px = 0, py = 0, tx = 0, ty = 0;
  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 0.5;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 0.25;
  });
  stage.addEventListener('pointerleave', () => { tx = 0; ty = 0; });

  const clock = new THREE.Clock();
  let t = 0;
  function frame() {
    requestAnimationFrame(frame);
    if (document.hidden || !inView) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    t += dt;
    if (current) turntable.rotation.y += dt * 0.42;
    if (pop > 0) {
      pop = Math.max(0, pop - dt * 3.4);
      const k = 1 - easeOutCubic(1 - pop);
      turntable.scale.setScalar(0.86 + 0.14 * k + Math.sin(pop * Math.PI) * 0.05);
    }
    turntable.position.y = 2.5 + Math.sin(t * 0.9) * 0.035;
    px += (tx - px) * 0.05;
    py += (ty - py) * 0.05;
    camera.position.x = px * 1.6;
    camera.position.y = 3.6 - py * 1.2;
    camera.lookAt(0, 2.5, 0);
    dust.rotation.y = t * 0.02;
    renderer.render(scene, camera);
  }
  frame();

  window.__bench = {
    get state() { return { ...state }; },
    get shelf() { return shelf.length; },
    set: (k, v) => { set(k, v); }
  };
  console.log('%cHollyhollow bench%c  · ' + displayName(), 'color:#F5B731;font-weight:600', 'color:#9DB3A7');
}

function starShape(outer, inner) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? inner : outer;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  s.closePath();
  return s;
}

if (canvas && stage) start();
