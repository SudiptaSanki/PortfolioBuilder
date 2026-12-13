/* ==========================================================================
   DRAVA HYDRO — cavitation matrix, ASCII hill chart, runout sensors, notes
   ========================================================================== */

import { $, $$, clamp, toast, reduceMotion } from './site.js';

/* ================================================================= matrix */
const ZONES = [
  { key: 'le-tip', label: 'LE tip', tip: 1 },
  { key: 'le-mid', label: 'LE mid', tip: 0.3 },
  { key: 'le-root', label: 'LE root', tip: 0 },
  { key: 'mid-tip', label: 'Mid tip', tip: 0.75 },
  { key: 'mid-root', label: 'Mid root', tip: 0 },
  { key: 'te-tip', label: 'TE tip', tip: 0.85 },
  { key: 'te-mid', label: 'TE mid', tip: 0.25 },
  { key: 'hub-fillet', label: 'Hub fillet', tip: 0 },
  { key: 'shroud-gap', label: 'Shroud gap', tip: 0.6 },
  { key: 'nose-cone', label: 'Nose cone', tip: 0.15 }
];
const GATES = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120];

const heat = $('[data-heat]');
const layerBtns = $$('.layer-btn');
const read = {
  zone: $('[data-read-zone]'),
  gate: $('[data-read-gate]'),
  press: $('[data-read-press]'),
  sigma: $('[data-read-sigma]'),
  note: $('[data-read-note]')
};
const legend = {
  min: $('[data-legend-min]'),
  max: $('[data-legend-max]'),
  name: $('[data-legend-name]')
};
const pinLabel = $('[data-pin]');

const state = { layer: 'pressure', pinned: null, focus: { z: 0, g: 9 } };

function sigmaFor(z, gateIndex) {
  const s = gateIndex / 9; // 0 .. 1.22
  const base = 2.34 - 1.46 * Math.pow(s, 1.12);
  const zone = ZONES[z];
  const penalty = zone.tip * 0.58 + (zone.key === 'hub-fillet' ? 0.2 : 0) + (zone.key === 'shroud-gap' ? 0.12 : 0);
  const wave = Math.sin(z * 1.7 + gateIndex * 0.6) * 0.1;
  return clamp(base - penalty + wave, 0.58, 2.42);
}
function pressureFor(z, gateIndex) {
  const sigma = sigmaFor(z, gateIndex);
  const wave = Math.cos(z * 1.2 + gateIndex * 0.35) * 6;
  return Math.round(22 + sigma * 118 + wave);
}

function mix(a, b, t) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const r = Math.round(((pa >> 16) & 255) + ((((pb >> 16) & 255) - ((pa >> 16) & 255)) * t));
  const g = Math.round(((pa >> 8) & 255) + ((((pb >> 8) & 255) - ((pa >> 8) & 255)) * t));
  const bl = Math.round((pa & 255) + (((pb & 255) - (pa & 255)) * t));
  return `rgb(${r},${g},${bl})`;
}
function scaleColor(t) {
  // 0 = dangerous (rose) · 0.5 = amber · 1 = safe (cyan)
  const x = clamp(t, 0, 1);
  if (x < 0.5) return mix('#fb7185', '#f59e0b', x / 0.5);
  return mix('#f59e0b', '#06b6d4', (x - 0.5) / 0.5);
}

function valueOf(z, g) {
  return state.layer === 'sigma' ? sigmaFor(z, g) : pressureFor(z, g);
}
function normOf(z, g) {
  if (state.layer === 'sigma') return (sigmaFor(z, g) - 0.55) / (2.4 - 0.55);
  return (pressureFor(z, g) - 60) / (320 - 60);
}

function paintHeat() {
  heat.innerHTML = '';
  const corner = document.createElement('span');
  corner.className = 'heat__corner';
  corner.textContent = 'Blade zone';
  heat.appendChild(corner);
  GATES.forEach((g) => {
    const c = document.createElement('span');
    c.className = 'heat__col';
    c.textContent = `${g}`;
    heat.appendChild(c);
  });

  ZONES.forEach((zone, z) => {
    const label = document.createElement('span');
    label.className = 'heat__row';
    label.textContent = zone.label;
    heat.appendChild(label);
    GATES.forEach((gate, g) => {
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'hcell';
      cell.dataset.zone = String(z);
      cell.dataset.gate = String(g);
      cell.style.background = scaleColor(normOf(z, g));
      const sigma = sigmaFor(z, g);
      cell.setAttribute('aria-label',
        `${zone.label}, gate ${gate} per cent: ${pressureFor(z, g)} kilopascal, sigma ${sigma.toFixed(2)}`);
      cell.dataset.sigma = sigma.toFixed(2);
      if (state.pinned && state.pinned.z === z && state.pinned.g === g) cell.classList.add('is-pinned');
      cell.addEventListener('pointerenter', () => setRead(z, g));
      cell.addEventListener('focus', () => setRead(z, g));
      cell.addEventListener('click', () => pin(z, g));
      heat.appendChild(cell);
    });
  });

  if (state.layer === 'sigma') {
    legend.min.textContent = '0.55 σ';
    legend.max.textContent = '2.40 σ';
    legend.name.textContent = 'cavitation margin';
  } else {
    legend.min.textContent = '60 kPa';
    legend.max.textContent = '320 kPa';
    legend.name.textContent = 'pressure';
  }
  setRead(state.focus.z, state.focus.g);
}

function setRead(z, g) {
  state.focus = { z, g };
  const zone = ZONES[z];
  const sigma = sigmaFor(z, g);
  if (read.zone) read.zone.textContent = zone.label;
  if (read.gate) read.gate.textContent = `${GATES[g]}%`;
  if (read.press) read.press.textContent = `${pressureFor(z, g)} kPa`;
  if (read.sigma) read.sigma.textContent = sigma.toFixed(2);
  if (read.note) {
    read.note.textContent = sigma < 1
      ? 'Below the σ = 1.0 line: vapour pockets form on the suction side and collapse downstream. Trim the gate or raise the tailwater.'
      : `Margin holds here. At ${GATES[g]} per cent gate the station reads ${sigma.toFixed(2)} σ, clear of the vapour threshold.`;
  }
}

function pin(z, g) {
  if (state.pinned && state.pinned.z === z && state.pinned.g === g) {
    state.pinned = null;
    if (pinLabel) pinLabel.textContent = 'none';
    toast({ label: 'Matrix', msg: 'Station released. Hover to read again.', tone: 'amber', life: 2600 });
    paintHeat();
    return;
  }
  state.pinned = { z, g };
  if (pinLabel) pinLabel.textContent = `${ZONES[z].label} · ${GATES[g]}%`;
  paintHeat();
  const cell = heat.querySelector(`.hcell[data-zone="${z}"][data-gate="${g}"]`);
  if (cell) cell.focus({ preventScroll: true });
}

layerBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (state.layer === btn.dataset.layer) return;
    state.layer = btn.dataset.layer;
    layerBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    paintHeat();
  });
});

if (heat) {
  heat.addEventListener('keydown', (e) => {
    const map = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] };
    if (!map[e.key]) return;
    e.preventDefault();
    const [dz, dg] = map[e.key];
    const z = clamp(state.focus.z + dz, 0, ZONES.length - 1);
    const g = clamp(state.focus.g + dg, 0, GATES.length - 1);
    const cell = heat.querySelector(`.hcell[data-zone="${z}"][data-gate="${g}"]`);
    if (cell) cell.focus();
  });
}

paintHeat();

/* ==================================================================== hill */
const asciiHost = $('[data-ascii]');
const asciiState = $('[data-ascii-state]');
const replay = $('[data-replay]');
const W = 60;
const H = 19;

function buildHill() {
  const grid = Array.from({ length: H }, () => Array(W).fill(' '));
  const etaFor = (q) => {
    let e = 92.6 - 34 * Math.pow((q - 0.86) / 0.62, 2) - 6 * Math.max(0, q - 1.12) * 4;
    e = clamp(e, 52, 92.6);
    return e;
  };
  const yOf = (e) => Math.round((1 - (e - 52) / (92.6 - 52)) * (H - 1));
  const xOf = (q) => Math.round(((q - 0.02) / (1.34 - 0.02)) * (W - 1));

  // sparse dot field
  for (let y = 1; y < H - 1; y += 4) {
    for (let x = 2; x < W; x += 6) grid[y][x] = '·';
  }
  // axes
  for (let y = 0; y < H; y += 1) grid[y][0] = '|';
  for (let x = 0; x < W; x += 1) grid[H - 1][x] = x === 0 ? '+' : '-';
  // curve
  let bep = { x: 0, y: 0, e: 0, q: 0 };
  for (let x = 1; x < W; x += 1) {
    const q = 0.02 + (x / (W - 1)) * 1.32;
    const y = yOf(etaFor(q));
    if (y >= 0 && y < H - 1) {
      grid[y][x] = '█';
      if (etaFor(q) > bep.e) bep = { x, y, e: etaFor(q), q };
    }
  }
  grid[bep.y][bep.x] = 'O';
  // sigma limit: where margin falls under 1.0 (~78% gate)
  const limitX = xOf(0.9);
  for (let y = 1; y < H - 1; y += 1) if (grid[y][limitX] === ' ' || grid[y][limitX] === '·') grid[y][limitX] = '¦';
  grid[0][limitX] = '!';

  // labels
  const yLabels = ['η 96', '    ', ' 88 ', '    ', ' 80 ', '    ', ' 72 ', '    ', ' 64 ', '    ', ' 56 '];
  const rows = grid.map((row, i) => {
    const label = i % 2 === 0 ? String(Math.round(92.6 - (i / (H - 1)) * (92.6 - 52))).padStart(3, ' ') : '   ';
    return `${label} |${row.join('')}`;
  });
  const scale = '     +-----+----+----+----+----+----+----+----+----+----+----+';
  const axis = '      0.1       0.4       0.7       1.0       1.3   Q/Qd';
  const head = ` HILL · K-1000 · H 12.0 m · n11 78 · ηmax 92.4 % at Q/Qd 0.85        `;
  return `${head}\n${rows.join('\n')}\n${scale}\n${axis}\n O best efficiency point   █ measured curve   ¦ σ = 1.0 limit`;
}

const hillText = buildHill();
let hillTimer = 0;
let hillShown = false;

function writeHill(instant = false) {
  if (!asciiHost) return;
  clearInterval(hillTimer);
  if (instant || reduceMotion) {
    asciiHost.textContent = hillText;
    if (asciiState) asciiState.textContent = 'complete';
    return;
  }
  let i = 0;
  if (asciiState) asciiState.textContent = 'writing';
  asciiHost.textContent = '';
  hillTimer = setInterval(() => {
    i += 26;
    asciiHost.textContent = hillText.slice(0, i);
    if (i >= hillText.length) {
      clearInterval(hillTimer);
      asciiHost.textContent = hillText;
      if (asciiState) asciiState.textContent = 'complete';
    }
  }, 18);
}

if (asciiHost) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || hillShown) return;
      hillShown = true;
      writeHill(false);
    });
  }, { threshold: 0.2 });
  io.observe(asciiHost);
  writeHill(true);
  hillShown = false;
}
if (replay) {
  replay.addEventListener('click', () => {
    const rect = asciiHost.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight) {
      asciiHost.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => writeHill(false), 420);
    } else {
      writeHill(false);
    }
    hillShown = true;
  });
}

/* ================================================================= sensors */
const eyes = $$('[data-eye]');
let pointerX = 0;
let pointerY = 0;
let hasPointer = false;
let baseline = 0;

window.addEventListener('pointermove', (e) => {
  pointerX = e.clientX;
  pointerY = e.clientY;
  hasPointer = true;
  eyes.forEach((eye) => {
    const rect = eye.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.45;
    const dx = clamp((pointerX - cx) / 90, -1, 1) * 7;
    const dy = clamp((pointerY - cy) / 90, -1, 1) * 6;
    const pupil = eye.querySelector('[data-pupil]');
    if (pupil) pupil.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)`;
  });
});

// a slow live runout on the needles and the phase counters
const runA = $('[data-runout-a]');
const runB = $('[data-runout-b]');
const phaseA = $('[data-phase-a]');
const phaseB = $('[data-phase-b]');
let beat = 0;

function needles() {
  if (reduceMotion) return;
  beat += 0.016;
  const a = 0.024 + Math.sin(beat * 2.2) * 0.0035 + Math.sin(beat * 5.7) * 0.0012 + baseline;
  const b = 0.011 + Math.cos(beat * 1.7) * 0.0021 + Math.cos(beat * 4.3) * 0.0009 + baseline * 0.7;
  if (runA) runA.textContent = a.toFixed(3);
  if (runB) runB.textContent = b.toFixed(3);
  if (phaseA) phaseA.textContent = String(Math.round(37 + Math.sin(beat * 0.7) * 6)).padStart(3, '0');
  if (phaseB) phaseB.textContent = String(Math.round(212 + Math.cos(beat * 0.6) * 8)).padStart(3, '0');
  eyes.forEach((eye) => {
    const needle = eye.querySelector('[data-needle]');
    if (!needle) return;
    const base = eye.dataset.sensor === 'A' ? 37 : 212;
    const ang = (base + Math.sin(beat * 1.4 + (base === 37 ? 0 : 1.4)) * 9) * (Math.PI / 180);
    needle.setAttribute('x2', (130 + Math.cos(ang) * 56).toFixed(1));
    needle.setAttribute('y2', (96 + Math.sin(ang) * 56).toFixed(1));
  });
  requestAnimationFrame(needles);
}
if (eyes.length && !reduceMotion) requestAnimationFrame(needles);
else if (runA) {
  runA.textContent = '0.024';
  runB.textContent = '0.011';
}

const calibrate = $('[data-calibrate]');
if (calibrate) {
  calibrate.addEventListener('click', () => {
    baseline = -baseline || -0.022;
    const zero = baseline < -0.01;
    if (runA) runA.textContent = zero ? '0.002' : '0.024';
    if (runB) runB.textContent = zero ? '0.001' : '0.011';
    toast({
      label: 'Optical sensors',
      msg: zero ? 'Both pickups zeroed against the collar. Residual 2 µm.' : 'Zero released; runout restored to the running values.',
      tone: zero ? 'cyan' : 'amber'
    });
  });
}

/* ================================================================ popover */
const popBtn = $('[data-pop]');
const popPanel = $('[data-pop-panel]');
const popClose = $('[data-pop-close]');

function setPop(open) {
  if (!popPanel || !popBtn) return;
  popPanel.hidden = !open;
  popBtn.setAttribute('aria-expanded', String(open));
  if (open) {
    const first = popClose || popPanel.querySelector('button');
    if (first) first.focus({ preventScroll: true });
  }
}
if (popBtn) {
  popBtn.addEventListener('click', () => setPop(popPanel.hidden));
  popClose?.addEventListener('click', () => { setPop(false); popBtn.focus(); });
  document.addEventListener('click', (e) => {
    if (popPanel.hidden) return;
    if (popPanel.contains(e.target) || popBtn.contains(e.target)) return;
    setPop(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !popPanel.hidden) { e.preventDefault(); setPop(false); popBtn.focus(); }
  });
}

/* ================================================================= carousel */
const track = $('[data-note-track]');
const noteAt = $('[data-note-at]');
const dots = $$('[data-note-dot]');
const next = $('[data-note-next]');
const prev = $('[data-note-prev]');
const viewport = $('.notes__viewport');
let slide = 0;
const SLIDES = 4;

function goTo(index) {
  slide = (index + SLIDES) % SLIDES;
  if (track) track.style.transform = `translateX(-${slide * 100}%)`;
  if (noteAt) noteAt.textContent = `${String(slide + 1).padStart(2, '0')} / 0${SLIDES}`;
  dots.forEach((d, i) => d.setAttribute('aria-current', String(i === slide)));
}

next?.addEventListener('click', () => goTo(slide + 1));
prev?.addEventListener('click', () => goTo(slide - 1));
dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));

if (viewport) {
  viewport.tabIndex = 0;
  viewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(slide + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(slide - 1); }
  });
  let startX = null;
  viewport.addEventListener('pointerdown', (e) => { startX = e.clientX; });
  viewport.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 44) goTo(slide + (dx < 0 ? 1 : -1));
  });
  viewport.addEventListener('pointercancel', () => { startX = null; });
}
goTo(0);
