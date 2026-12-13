/* Hollyhollow — countdown, advent wreath and bell choir. */

import * as THREE from '../vendor/three.module.min.js';
import { Sound } from './sound.js';
import { makeRenderer, fitRenderer, glowSprite, glowTexture, Snowfall, rand, easeOutCubic } from './scene-kit.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------------- dates ---------------- */

const now = () => new Date();
const seasonYear = () => {
  const d = now();
  return d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear();
};

function nextOn(month, day, hour = 0, minute = 0) {
  const d = now();
  let out = new Date(d.getFullYear(), month, day, hour, minute, 0, 0);
  if (out.getTime() <= d.getTime()) out = new Date(d.getFullYear() + 1, month, day, hour, minute, 0, 0);
  return out;
}

const TARGETS = {
  eve: () => nextOn(11, 24, 23, 0),
  morning: () => nextOn(11, 25, 0, 0),
  newyear: () => nextOn(0, 1, 0, 0)
};
const TARGET_COPY = {
  eve: { place: 'Bell porch', note: 'the one ring' },
  morning: { place: 'Everywhere, quietly', note: 'first light' },
  newyear: { place: 'Mill yard', note: 'with the fast clock' }
};
let active = 'eve';

const fmt = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'
});

const els = {
  days: $('#cdDays'), hours: $('#cdHours'), mins: $('#cdMins'), secs: $('#cdSecs'),
  target: $('#cdTarget'), note: $('#cdNote'), progress: $('#cdProgress')
};

function pad(n) { return String(Math.max(0, n)).padStart(2, '0'); }

function tickCountdown() {
  const target = TARGETS[active]();
  const diff = Math.max(0, target.getTime() - Date.now());
  const day = Math.floor(diff / 86400000);
  const hour = Math.floor((diff % 86400000) / 3600000);
  const min = Math.floor((diff % 3600000) / 60000);
  const sec = Math.floor((diff % 60000) / 1000);
  const pairs = [[els.days, day], [els.hours, hour], [els.mins, min], [els.secs, sec]];
  pairs.forEach(([el, value]) => {
    if (!el) return;
    const text = pad(value);
    if (el.textContent !== text) {
      el.textContent = text;
      el.classList.remove('tick');
      void el.offsetWidth;
      el.classList.add('tick');
      window.setTimeout(() => el.classList.remove('tick'), 520);
    }
  });
  if (els.target) {
    const c = TARGET_COPY[active];
    els.target.textContent = `${fmt.format(target)} · ${c.place}`;
  }
  if (els.note) els.note.textContent = TARGET_COPY[active].note;
}

$$('.count-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    active = btn.dataset.target;
    $$('.count-tab').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
    tickCountdown();
    Sound.click();
  });
});

tickCountdown();
window.setInterval(tickCountdown, 1000);

/* ---------------- advent dates ---------------- */

const y = seasonYear();
const christmas = new Date(y, 11, 25);
const dow = christmas.getDay();
const before = dow === 0 ? 7 : dow;
const fourth = new Date(y, 11, 25 - before);
const advents = [0, 1, 2, 3].map((i) => new Date(fourth.getFullYear(), fourth.getMonth(), fourth.getDate() - (3 - i) * 7));
const milestones = [...advents, new Date(y, 11, 24)];

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
$$('.week').forEach((week, i) => {
  const d = milestones[i];
  week.dataset.iso = d.toISOString().slice(0, 10);
  const time = week.querySelector('time');
  if (time) {
    time.dateTime = week.dataset.iso;
    time.textContent = `${d.getDate()} ${monthNames[d.getMonth()]}`;
  }
});

function endOfToday() {
  const d = now();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59).getTime();
}
const initialLit = milestones.map((d) => d.getTime() <= endOfToday());
let lit = [...initialLit];

/* ---------------- wreath ---------------- */

const stage = document.getElementById('wreathStage');
const canvas = document.getElementById('wreathCanvas');
let scene3d = null;

if (stage && canvas) {
  try {
    scene3d = buildWreath();
  } catch (err) {
    stage.setAttribute('data-gl', 'off');
    scene3d = null;
  }
}

function setWeekUI(index, isLit) {
  const week = $$('.week')[index];
  if (!week) return;
  week.setAttribute('data-lit', isLit ? 'true' : 'false');
  week.setAttribute('aria-pressed', isLit ? 'true' : 'false');
  const s = week.querySelector('[data-state]');
  if (s) s.textContent = isLit ? 'Lit' : 'To come';
}

function updateProgress() {
  if (!els.progress) return;
  const n = lit.slice(0, 4).filter(Boolean).length;
  if (lit[4]) els.progress.textContent = 'The wreath is full. The bell is tonight.';
  else if (n === 0) els.progress.textContent = 'The wreath is dark. Advent has not begun.';
  else els.progress.textContent = `Advent is ${['one', 'two', 'three', 'four'][n - 1]} candle${n > 1 ? 's' : ''} in.`;
}

lit.forEach((v, i) => setWeekUI(i, v));
updateProgress();

$$('.week').forEach((week, i) => {
  week.addEventListener('click', () => {
    lit[i] = !lit[i];
    setWeekUI(i, lit[i]);
    if (scene3d) scene3d.setCandle(i, lit[i], true);
    Sound.bell(lit[i] ? 660 * Math.pow(2, (i * 2) / 12) : 300, 0, lit[i] ? 1.8 : 0.8, lit[i] ? 0.45 : 0.25);
    updateProgress();
  });
});

function buildWreath() {
  const renderer = makeRenderer(canvas, { maxDpr: 1.8, alpha: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.set(0, 4.4, 9.4);
  camera.lookAt(0, 1.7, 0);

  scene.add(new THREE.HemisphereLight(0xbcd8d0, 0x0a1a12, 0.8));
  const key = new THREE.SpotLight(0xffd9ae, 95, 24, 0.85, 0.7, 1.4);
  key.position.set(4.5, 8, 6);
  key.target.position.set(0, 1.6, 0);
  scene.add(key, key.target);
  const rim = new THREE.PointLight(0x7dd3fc, 22, 14, 2);
  rim.position.set(-4, 3, -3.5);
  scene.add(rim);
  const fill = new THREE.PointLight(0x86d3a6, 9, 9, 2);
  fill.position.set(0, 2.6, 3.4);
  scene.add(fill);

  const halo = glowSprite(0xffbd66, 7.5, 0.22);
  halo.position.set(0, 1.9, -2.4);
  scene.add(halo);
  const floorGlow = glowSprite(0xffa94d, 4.5, 0.14);
  floorGlow.position.set(0, 0.1, 0.6);
  scene.add(floorGlow);

  const wreath = new THREE.Group();
  wreath.position.y = 1.5;
  scene.add(wreath);

  const baseMat = new THREE.MeshStandardMaterial({ color: 0x0e2c20, roughness: 0.9 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.3, 14, 64), baseMat);
  ring.rotation.x = Math.PI / 2;
  wreath.add(ring);

  // foliage clumps
  const clumpGeo = new THREE.IcosahedronGeometry(0.3, 0);
  const greenMats = [0x1b5a3e, 0x24704f, 0x144a35, 0x2b7d59].map((c) =>
    new THREE.MeshStandardMaterial({ color: c, roughness: 0.78, flatShading: true })
  );
  const counts = [70, 60, 50, 40];
  let cursor = 0;
  greenMats.forEach((mat, mi) => {
    const n = counts[mi];
    const mesh = new THREE.InstancedMesh(clumpGeo, mat, n);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const rr = 2.12 + rand(-0.3, 0.3);
      const yj = rand(-0.24, 0.3);
      dummy.position.set(Math.cos(a) * rr, yj, Math.sin(a) * rr);
      dummy.rotation.set(rand(0, Math.PI), rand(0, Math.PI), rand(0, Math.PI));
      dummy.scale.set(rand(0.6, 1.35), rand(0.45, 0.9), rand(0.6, 1.35));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      cursor++;
    }
    mesh.instanceMatrix.needsUpdate = true;
    wreath.add(mesh);
  });

  // outward fir sprigs, the texture that makes it read as a wreath
  const sprigGeo = new THREE.ConeGeometry(0.085, 0.6, 4);
  const sprigMat = new THREE.MeshStandardMaterial({ color: 0x1e6146, roughness: 0.8, flatShading: true });
  const sprigs = new THREE.InstancedMesh(sprigGeo, sprigMat, 140);
  const sd = new THREE.Object3D();
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < 140; i++) {
    const a = Math.random() * Math.PI * 2;
    const rr = 2.05 + rand(-0.1, 0.2);
    const dir = new THREE.Vector3(Math.cos(a), rand(-0.15, 0.22), Math.sin(a)).normalize();
    sd.position.set(Math.cos(a) * rr, rand(-0.22, 0.26), Math.sin(a) * rr);
    sd.quaternion.setFromUnitVectors(up, dir);
    sd.scale.set(rand(0.7, 1.2), rand(0.7, 1.3), rand(0.7, 1.2));
    sd.updateMatrix();
    sprigs.setMatrixAt(i, sd.matrix);
  }
  sprigs.instanceMatrix.needsUpdate = true;
  wreath.add(sprigs);

  // snow and berries on the wreath
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xeaf3f0, roughness: 0.85 });
  const berryMat = new THREE.MeshStandardMaterial({ color: 0xd92b3a, roughness: 0.4, metalness: 0.1, emissive: 0x3d070b, emissiveIntensity: 0.5 });
  for (let i = 0; i < 96; i++) {
    const a = Math.random() * Math.PI * 2;
    const rr = 2.12 + rand(-0.24, 0.24);
    const s = new THREE.Mesh(new THREE.SphereGeometry(rand(0.05, 0.1), 7, 5), snowMat);
    s.position.set(Math.cos(a) * rr, rand(0.2, 0.36), Math.sin(a) * rr);
    s.scale.y = 0.5;
    wreath.add(s);
  }
  for (let i = 0; i < 30; i++) {
    const a = Math.random() * Math.PI * 2;
    const rr = 2.12 + rand(-0.3, 0.3);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 6), berryMat);
    b.position.set(Math.cos(a) * rr, rand(-0.05, 0.18), Math.sin(a) * rr);
    wreath.add(b);
  }

  // candles
  const candleAngles = [0.7, 2.5, 4.2, 5.7];
  const candles = [];
  const waxColors = [0x9fd7ef, 0x9fd7ef, 0xd92b3a, 0x9fd7ef];
  const wickMat = new THREE.MeshStandardMaterial({ color: 0x1a1a16, roughness: 0.9 });
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xffcf7a });

  function makeCandle(angle, waxHex, height, radius, scale = 1) {
    const g = new THREE.Group();
    const wax = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.02, height, 20), new THREE.MeshStandardMaterial({
      color: waxHex, roughness: 0.62, metalness: 0.02, clearcoat: 0.4, clearcoatRoughness: 0.35
    }));
    wax.position.y = height / 2;
    g.add(wax);
    const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.1, 5), wickMat);
    wick.position.y = height + 0.04;
    g.add(wick);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.2, 8), flameMat);
    flame.position.y = height + 0.18;
    flame.scale.setScalar(scale);
    flame.visible = false;
    g.add(flame);
    const glow = glowSprite(0xffbf66, 1.3, 0);
    glow.position.y = height + 0.18;
    g.add(glow);
    const light = new THREE.PointLight(0xffb25c, 0, 4.6, 2);
    light.position.y = height + 0.2;
    g.add(light);
    return { group: g, flame, glow, light, lit: false, height, wax, angle };
  }

  candleAngles.forEach((a, i) => {
    const c = makeCandle(a, waxColors[i], 0.62, 0.16);
    c.group.position.set(Math.cos(a) * 2.12, 0.24, Math.sin(a) * 2.12);
    wreath.add(c.group);
    const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.06, 16), new THREE.MeshStandardMaterial({
      color: 0xc9973f, roughness: 0.3, metalness: 0.9
    }));
    holder.position.set(c.group.position.x, 0.2, c.group.position.z);
    wreath.add(holder);
    candles.push(c);
  });

  // the Christ candle in the middle
  const centre = makeCandle(0, 0xf4f7f5, 0.92, 0.19, 1.15);
  centre.group.position.set(0, 0.24, 0.15);
  wreath.add(centre.group);
  const centreHolder = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.06, 18), new THREE.MeshStandardMaterial({
    color: 0xf5b731, roughness: 0.28, metalness: 0.92
  }));
  centreHolder.position.set(0, 0.2, 0.15);
  wreath.add(centreHolder);
  candles.push(centre);

  const snow = new Snowfall({ count: 400, area: 12, height: 9, size: 0.06, opacity: 0.7 });
  snow.points.position.set(0, 1.4, 0);
  scene.add(snow.points);

  // float dust
  const dustGeo = new THREE.BufferGeometry();
  const dc = 90;
  const dp = new Float32Array(dc * 3);
  for (let i = 0; i < dc; i++) {
    dp[i * 3] = rand(-5, 5);
    dp[i * 3 + 1] = rand(0.5, 6);
    dp[i * 3 + 2] = rand(-4, 4);
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    size: 0.04, map: glowTexture(), color: 0xffdca6, transparent: true, opacity: 0.5,
    depthWrite: false, blending: THREE.AdditiveBlending
  }));
  scene.add(dust);

  const resize = () => fitRenderer(renderer, camera, stage);
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize', resize);

  let inView = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => { inView = es[0].isIntersecting; }, { threshold: 0 }).observe(stage);
  }

  const api = {
    setCandle(index, isLit, silent = false) {
      const c = candles[index];
      if (!c) return;
      c.lit = isLit;
      c.flame.visible = isLit;
      c.glow.material.opacity = isLit ? 0.85 : 0;
      c.light.intensity = isLit ? 4.5 : 0;
      if (isLit) {
        c.flame.scale.set(1, 1 + Math.random() * 0.2, 1);
      }
      lit[index] = isLit;
      setWeekUI(index, isLit);
      updateProgress();
    },
    get candles() { return candles; },
    setBlocks(n) {}
  };

  // initial state
  candles.forEach((c, i) => api.setCandle(i, initialLit[i]));

  // pointer picking
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pickTargets = candles.map((c) => c.group);
  function pick(ev) {
    const r = canvas.getBoundingClientRect();
    ndc.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
    ndc.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(pickTargets, true);
    if (!hits.length) return -1;
    let o = hits[0].object;
    while (o && !pickTargets.includes(o)) o = o.parent;
    return pickTargets.indexOf(o);
  }
  canvas.addEventListener('pointermove', (e) => {
    canvas.style.cursor = pick(e) >= 0 ? 'pointer' : 'grab';
  });
  canvas.addEventListener('click', (e) => {
    const i = pick(e);
    if (i < 0) return;
    const next = !candles[i].lit;
    api.setCandle(i, next);
    Sound.bell(next ? 523 * Math.pow(2, (i * 3) / 12) : 260, 0, next ? 2 : 0.8, next ? 0.5 : 0.25);
  });

  const clock = new THREE.Clock();
  let t = 0;
  function frame() {
    requestAnimationFrame(frame);
    if (document.hidden || !inView) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    t += dt;
    candles.forEach((c, i) => {
      if (!c.lit) return;
      const f = 0.86 + Math.sin(t * 9 + i * 1.7) * 0.1 + Math.sin(t * 21 + i) * 0.04;
      c.flame.scale.set(1, f, 1);
      c.flame.position.x = Math.sin(t * 5 + i) * 0.008;
      c.glow.material.opacity = 0.62 + Math.sin(t * 7 + i) * 0.12;
      c.light.intensity = 4 + Math.sin(t * 8 + i * 2) * 0.7;
    });
    snow.update(dt);
    dust.rotation.y = t * 0.03;
    camera.position.x = Math.sin(t * 0.12) * 0.5;
    camera.lookAt(0, 1.8, 0);
    renderer.render(scene, camera);
  }
  frame();

  window.__wreath = { candles, setCandle: api.setCandle, get lit() { return lit; } };
  return api;
}

/* ---------------- bells ---------------- */

const bellMsg = $('#bellMsg');
function say(text) { if (bellMsg) bellMsg.textContent = text; }

$$('.bell').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!Sound.on) Sound.set(true);
    const f = Number(btn.dataset.freq);
    Sound.bell(f, 0, 2.8, 0.55);
    btn.setAttribute('data-ring', 'true');
    window.setTimeout(() => btn.setAttribute('data-ring', 'false'), 950);
    say(`${btn.dataset.note} — the ${btn.dataset.note.replace('5', '').replace('6', '')} bell, a little flat.`);
  });
});

const pealBtn = $('#pealBtn');
if (pealBtn) {
  pealBtn.addEventListener('click', () => {
    if (!Sound.on) Sound.set(true);
    Sound.peal();
    const bells = $$('.bell');
    bells.forEach((b, i) => {
      window.setTimeout(() => {
        b.setAttribute('data-ring', 'true');
        window.setTimeout(() => b.setAttribute('data-ring', 'false'), 900);
      }, i * 420);
    });
    say('A peal: seven up, seven down, and then the long C. Mind your ears.');
  });
}
