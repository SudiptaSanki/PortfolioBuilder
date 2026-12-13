/* ==========================================================================
   NORDEN POLAR — sea ice
   heat map · ASCII bathymetry · tracking pod · field-guide carousel
   ========================================================================== */

import { toast, $, $$ } from './site.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ heat map */
const COLS = 14;
const ROWS = 8;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* discrete class colours, nudged by value inside the class */
function cellColor(v) {
  const lift = (hex, k) => {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.min(255, ((n >> 16) & 255) + k);
    const g = Math.min(255, ((n >> 8) & 255) + k);
    const b = Math.min(255, (n & 255) + k);
    return `rgb(${r},${g},${b})`;
  };
  if (v < 0.1) return lift('#0a2233', Math.round(v * 40));
  if (v < 0.3) return lift('#0d4f63', Math.round((v - 0.1) * 30));
  if (v < 0.7) return lift('#0e7f74', Math.round((v - 0.3) * 26));
  if (v < 1.2) return lift('#10b981', Math.round((v - 0.7) * 26));
  if (v < 2.0) return lift('#4ba9d6', Math.round((v - 1.2) * 34));
  return lift('#f43f5e', -Math.round((v - 2.0) * 20));
}

function thickness(col, row) {
  const x = col / (COLS - 1);
  const y = row / (ROWS - 1);
  let v = 0.5
    + 0.42 * Math.sin(x * 5.1 + 0.6)
    + 0.3 * Math.cos(y * 4.4 - 1.1)
    + 0.22 * Math.sin((x + y) * 7.4);
  /* a ridge running diagonally across the middle of the field */
  const d = Math.abs(y - (0.62 - x * 0.45));
  v += 1.5 * Math.exp(-(d * d) / 0.016);
  /* open water at the north-east corner */
  v -= 1.0 * Math.exp(-(((x - 0.9) ** 2) / 0.02 + ((y - 0.08) ** 2) / 0.02));
  /* deterministic grain */
  v += 0.09 * Math.sin(col * 12.9898 + row * 78.233);
  return clamp(v, 0.03, 2.38);
}

function classOf(v) {
  if (v < 0.3) return { key: 'y', name: 'Class Y', code: 'Y' };
  if (v < 0.7) return { key: 'm', name: 'Class M', code: 'M' };
  if (v < 2.0) return { key: 's', name: 'Class S', code: 'S' };
  return { key: 'x', name: 'Class X', code: 'X' };
}

const cells = [];
const heatmap = $('[data-heatmap]');

function buildHeatmap() {
  if (!heatmap) return;
  const frag = document.createDocumentFragment();
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const v = thickness(c, r);
      const cls = classOf(v);
      const lat = 79.42 - r * 0.16;
      const lon = 12.4 + c * 0.56;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'heat-cell';
      b.dataset.class = cls.key;
      b.dataset.i = String(cells.length);
      b.style.setProperty('--cell', cellColor(v));
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('tabindex', cells.length === 0 ? '0' : '-1');
      b.setAttribute('aria-label', `Cell ${c + 1},${r + 1}: ${v.toFixed(2)} metres, ${cls.name}, ${lat.toFixed(2)} north ${lon.toFixed(2)} east`);
      cells.push({ el: b, v, cls, lat, lon, c, r, drift: (0.18 + ((c * 7 + r * 11) % 30) / 100).toFixed(2), snow: 6 + ((c * 5 + r * 9) % 22) });
      frag.appendChild(b);
    }
  }
  heatmap.appendChild(frag);
  selectCell(cells[selectDefaultIndex()]);
}

function selectDefaultIndex() {
  let best = 0;
  cells.forEach((c, i) => { if (c.v > cells[best].v) best = i; });
  return best;
}

const card = {
  value: $('[data-cell-value]'),
  cls: $('[data-cell-class]'),
  pos: $('[data-cell-pos]'),
  name: $('[data-cell-name]'),
  drift: $('[data-cell-drift]'),
  snow: $('[data-cell-snow]'),
  bar: $('[data-cell-bar]'),
};
let selected = null;

function selectCell(cell) {
  if (!cell) return;
  selected = cell;
  cells.forEach((c) => c.el.setAttribute('aria-pressed', String(c === cell)));
  card.value.textContent = cell.v.toFixed(2);
  card.cls.dataset.state = cell.cls.key === 'x' ? 'refit' : cell.cls.key === 'y' ? 'charter' : 'go';
  card.cls.querySelector('span').textContent = cell.cls.name;
  card.pos.textContent = `${cell.lat.toFixed(2)}°N ${cell.lon.toFixed(2)}°E`;
  card.name.textContent = `${cell.cls.name} · ${cell.cls.code}`;
  card.drift.textContent = `${cell.drift} kn NE`;
  card.snow.textContent = `${cell.snow} cm`;
  card.bar.style.width = `${(cell.v / 2.4) * 100}%`;
  card.bar.style.background = cell.cls.key === 'x'
    ? 'linear-gradient(90deg, #7dd3fc, #f43f5e)'
    : 'linear-gradient(90deg, #7dd3fc, #10b981)';
}

buildHeatmap();

/* tooltip + interaction */
const tip = $('[data-cell-tip]');
function showTip(cell, x, y) {
  if (!tip) return;
  tip.innerHTML = `<b>${cell.v.toFixed(2)} m</b> · ${cell.cls.name}`;
  tip.style.left = `${x}px`;
  tip.style.top = `${y}px`;
  tip.hidden = false;
}
function hideTip() { if (tip) tip.hidden = true; }

if (heatmap) {
  heatmap.addEventListener('pointerover', (e) => {
    const el = e.target.closest('.heat-cell');
    if (!el) return;
    const cell = cells[Number(el.dataset.i)];
    if (cell) showTip(cell, e.clientX, e.clientY);
  });
  heatmap.addEventListener('pointermove', (e) => {
    const el = e.target.closest('.heat-cell');
    if (!el || !tip) return;
    tip.style.left = `${e.clientX}px`;
    tip.style.top = `${e.clientY}px`;
  });
  heatmap.addEventListener('pointerout', (e) => {
    if (!e.relatedTarget || !e.relatedTarget.closest?.('.heat-cell')) hideTip();
  });
  heatmap.addEventListener('focusin', (e) => {
    const el = e.target.closest('.heat-cell');
    if (!el) return;
    const cell = cells[Number(el.dataset.i)];
    const r = el.getBoundingClientRect();
    if (cell) showTip(cell, r.left + r.width / 2, r.top);
  });
  heatmap.addEventListener('focusout', hideTip);

  heatmap.addEventListener('click', (e) => {
    const el = e.target.closest('.heat-cell');
    if (!el) return;
    const cell = cells[Number(el.dataset.i)];
    if (!cell) return;
    selectCell(cell);
    hideTip();
    if (window.innerWidth > 1000) {
      el.setAttribute('tabindex', '0');
      cells.forEach((c) => { if (c !== cell) c.el.setAttribute('tabindex', '-1'); });
    }
  });

  heatmap.addEventListener('keydown', (e) => {
    const el = e.target.closest('.heat-cell');
    if (!el) return;
    const cell = cells[Number(el.dataset.i)];
    if (!cell) return;
    let target = null;
    if (e.key === 'ArrowRight') target = cell.c < COLS - 1 ? cells[cell.r * COLS + cell.c + 1] : null;
    if (e.key === 'ArrowLeft') target = cell.c > 0 ? cells[cell.r * COLS + cell.c - 1] : null;
    if (e.key === 'ArrowDown') target = cell.r < ROWS - 1 ? cells[(cell.r + 1) * COLS + cell.c] : null;
    if (e.key === 'ArrowUp') target = cell.r > 0 ? cells[(cell.r - 1) * COLS + cell.c] : null;
    if (e.key === 'Home') target = cells[cell.r * COLS];
    if (e.key === 'End') target = cells[cell.r * COLS + COLS - 1];
    if (!target) return;
    e.preventDefault();
    cells.forEach((c) => c.el.setAttribute('tabindex', '-1'));
    target.el.setAttribute('tabindex', '0');
    target.el.focus();
    selectCell(target);
  });
}

const coreBtn = $('[data-core]');
if (coreBtn) {
  coreBtn.addEventListener('click', () => {
    if (!selected) return;
    toast({
      label: 'Ice core logged',
      msg: `${selected.lat.toFixed(2)}°N ${selected.lon.toFixed(2)}°E · ${selected.v.toFixed(2)} m · ${selected.snow} cm snow. Queued for the 12:20 flight.`,
      tone: selected.cls.key === 'x' ? 'coral' : 'mint',
    });
  });
}

/* popover */
const popTrigger = $('[data-pop-trigger]');
const pop = $('[data-pop]');
if (popTrigger && pop) {
  const closePop = (restore = true) => {
    pop.hidden = true;
    popTrigger.setAttribute('aria-expanded', 'false');
    if (restore) popTrigger.focus({ preventScroll: true });
  };
  popTrigger.addEventListener('click', () => {
    const open = pop.hidden;
    pop.hidden = !open;
    popTrigger.setAttribute('aria-expanded', String(open));
    if (open) $('[data-pop-close]', pop).focus({ preventScroll: true });
  });
  $('[data-pop-close]', pop).addEventListener('click', () => closePop());
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pop.hidden) closePop(); });
  document.addEventListener('click', (e) => {
    if (pop.hidden) return;
    if (pop.contains(e.target) || popTrigger.contains(e.target)) return;
    closePop(false);
  });
}

/* ------------------------------------------------------------------ bathymetry */
const pre = $('[data-bathy]');
const readout = $('[data-bathy-readout]');
const idxOut = $('[data-bathy-idx]');
const frame = $('[data-bathy-frame]');
const replay = $('[data-bathy-replay]');
const bathyTip = $('[data-bathy-tip]');

const RAMP = [' ', ' ', '.', ':', '-', '=', '+', '*', '#', '%'];

function seabedAt(x) {
  const shelf = 52 + 16 * Math.sin(x * 5.4 + 0.2) + 8 * Math.sin(x * 15.1);
  const crest = -58 * Math.exp(-(((x - 0.24) ** 2)) / 0.0035);
  const edge = 205 * (1 / (1 + Math.exp(-(x - 0.46) * 30)));
  const canyon = 42 * Math.exp(-(((x - 0.66) ** 2)) / 0.0012);
  const bank = -62 * Math.exp(-(((x - 0.79) ** 2)) / 0.0032);
  const trench = 38 * Math.exp(-(((x - 0.94) ** 2)) / 0.0011);
  return clamp(shelf + crest + edge + canyon + bank + trench, 12, 330);
}

let bathySpans = [];
let revealTimer = null;

function buildBathy() {
  if (!pre) return;
  const width = pre.clientWidth || 720;
  let fs = 9.5;
  let cols = Math.round((width - 8) / (fs * 0.6));
  if (cols < 40) { fs = 8; cols = Math.round((width - 8) / (fs * 0.6)); }
  cols = clamp(cols, 32, 190);
  pre.style.fontSize = `${fs}px`;
  const rows = 24;
  const step = 330 / (rows - 1);
  const frag = document.createDocumentFragment();
  bathySpans = [];

  for (let r = 0; r < rows; r++) {
    const line = document.createElement('div');
    for (let c = 0; c < cols; c++) {
      const x = c / (cols - 1);
      const d = seabedAt(x);
      const rowDepth = r * step;
      let ch = ' ';
      let cls = 'empty';
      let depthLabel = Math.round(rowDepth);

      if (r === 0) {
        ch = '~';
        cls = 'mid';
      } else if (rowDepth < d - step * 0.55) {
        ch = ' ';
        cls = 'empty';
      } else if (rowDepth <= d + step * 0.55) {
        ch = d < 100 ? '@' : d < 190 ? '#' : '=';
        cls = d < 100 ? 'ridge' : d < 190 ? 'shallow' : 'mid';
        depthLabel = Math.round(d);
      } else {
        const k = clamp((rowDepth - d) / (330 - d), 0, 1);
        const idx = clamp(3 + Math.floor(k * (RAMP.length - 3)), 0, RAMP.length - 1);
        ch = RAMP[idx] || '.';
        cls = rowDepth < 200 ? 'shallow' : 'deep';
      }

      const span = document.createElement('span');
      span.className = 'c ' + cls;
      span.textContent = ch;
      span.style.transitionDelay = `${Math.round(c * 4 + r * 9)}ms`;
      if (ch !== ' ') span.dataset.d = String(depthLabel);
      if (ch !== ' ') span.dataset.x = x.toFixed(3);
      line.appendChild(span);
      bathySpans.push(span);
    }
    frag.appendChild(line);
  }
  pre.innerHTML = '';
  pre.appendChild(frag);
  if (readout) readout.textContent = `0 / ${bathySpans.length} samples`;
}

function revealBathy() {
  if (!bathySpans.length) return;
  clearTimeout(revealTimer);
  let i = 0;
  const total = bathySpans.length;
  bathySpans.forEach((s) => s.classList.remove('on'));
  if (frame) {
    frame.classList.remove('is-scanning');
    void frame.offsetWidth;
    frame.classList.add('is-scanning');
  }
  if (reduceMotion) {
    bathySpans.forEach((s) => s.classList.add('on'));
    if (readout) readout.textContent = `${total} / ${total} samples`;
    return;
  }
  const started = performance.now();
  const perMs = total / 1900;
  const stepFn = () => {
    const n = Math.min(total, Math.floor((performance.now() - started) * perMs));
    while (i < n) { bathySpans[i].classList.add('on'); i++; }
    if (readout) readout.textContent = `${i} / ${total} samples`;
    if (i < total) revealTimer = setTimeout(stepFn, 30);
    else if (frame) frame.classList.remove('is-scanning');
  };
  stepFn();
}

if (pre) {
  buildBathy();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { revealBathy(); io.disconnect(); } });
  }, { threshold: 0.2 });
  io.observe(pre);

  replay?.addEventListener('click', () => {
    revealBathy();
    replay.classList.add('is-spinning');
    setTimeout(() => replay.classList.remove('is-spinning'), 900);
    const best = bathySpans.length;
    toast({ label: 'Sweep running', msg: `12 kHz profile A–B, ${best} samples across 18 nm.`, life: 3600 });
  });

  pre.addEventListener('pointermove', (e) => {
    const span = e.target.closest('.c');
    if (!span || !bathyTip) { if (bathyTip) bathyTip.hidden = true; return; }
    const rect = frame.getBoundingClientRect();
    bathyTip.innerHTML = `depth <b>${span.dataset.d} m</b> · ${(Number(span.dataset.x) * 18).toFixed(1)} nm`;
    bathyTip.style.left = `${e.clientX - rect.left}px`;
    bathyTip.style.top = `${e.clientY - rect.top}px`;
    bathyTip.hidden = false;
  });
  pre.addEventListener('pointerleave', () => { if (bathyTip) bathyTip.hidden = true; });

  let lastCols = pre.clientWidth;
  let rTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(rTimer);
    rTimer = setTimeout(() => {
      if (Math.abs(pre.clientWidth - lastCols) < 40) return;
      lastCols = pre.clientWidth;
      buildBathy();
      revealBathy();
    }, 250);
  });
}

/* ------------------------------------------------------------------ pod */
const pod = $('[data-pod]');
const pupils = { l: $$('[data-pupil="l"]'), r: $$('[data-pupil="r"]') };
const azOut = $('[data-az]');
const elOut = $('[data-el]');
const rangeOut = $('[data-range-read]');
const podState = $('[data-pod-state]');
const sweep = $('[data-pod-sweep]');
const beam = $('[data-pod-beam]');

let podCenter = { x: 0, y: 0 };
function measurePod() {
  if (!pod) return;
  const r = pod.getBoundingClientRect();
  podCenter = { x: r.left + r.width * 0.5, y: r.top + r.height * 0.48, w: r.width, h: r.height };
}
if (pod) {
  measurePod();
  window.addEventListener('resize', measurePod);
  window.addEventListener('scroll', measurePod, { passive: true });

  let idleTimer = null;
  const track = (cx, cy) => {
    measurePod();
    const dx = cx - podCenter.x;
    const dy = cy - podCenter.y;
    const dist = Math.hypot(dx, dy) || 1;
    const max = 7;
    const px = (dx / dist) * Math.min(max, dist / 8);
    const py = (dy / dist) * Math.min(max, dist / 8);

    Object.values(pupils).flat().forEach((p, i) => {
      const isInner = p.getAttribute('r') === '5';
      const tx = isInner ? px * 1.1 : px * 0.7;
      const ty = isInner ? py * 1.1 : py * 0.7;
      p.style.transform = `translate(${tx}px, ${ty}px)`;
    });

    const angle = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
    const elev = clamp(-dy / 6, -40, 40);
    if (azOut) azOut.textContent = `${String(Math.round(angle)).padStart(3, '0')}°`;
    if (elOut) elOut.textContent = `${elev < 0 ? '−' : '+'}${String(Math.abs(Math.round(elev))).padStart(2, '0')}°`;
    if (rangeOut) rangeOut.textContent = `${(0.6 + (1 - clamp(dist / (podCenter.w || 400), 0, 1)) * 2.4).toFixed(1)} nm`;
    if (sweep) sweep.style.transform = `rotate(${angle}deg)`;
    if (beam) beam.style.transform = `rotate(${clamp(dx / 6, -34, 34)}deg)`;
    if (podState) podState.textContent = 'TRACKING';
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { if (podState) podState.textContent = 'HOLDING'; }, 1400);
  };

  window.addEventListener('pointermove', (e) => track(e.clientX, e.clientY), { passive: true });
  pod.addEventListener('pointerdown', (e) => track(e.clientX, e.clientY));

  if (!reduceMotion) {
    const blink = () => {
      pod.classList.add('is-blinking');
      setTimeout(() => pod.classList.remove('is-blinking'), 150);
      setTimeout(blink, 4200 + Math.random() * 3800);
    };
    setTimeout(blink, 2600);
  }
}

const pingBtn = $('[data-ping]');
function ping() {
  if (sweep) {
    sweep.style.transition = 'transform 1.1s cubic-bezier(.22,1,.36,1)';
    sweep.style.transform = 'rotate(360deg)';
    setTimeout(() => { sweep.style.transition = ''; }, 1200);
  }
  toast({
    label: 'Ranging ping',
    msg: `POD 02 · 1.4 nm · no contact on the ice. Bearing ${azOut ? azOut.textContent : '042°'}.`,
    life: 4200,
  });
}
pingBtn?.addEventListener('click', ping);
pod?.addEventListener('click', (e) => { if (e.detail === 0) return; ping(); });

/* ------------------------------------------------------------------ carousel */
const slides = $$('[data-slide]');
const dots = $$('[data-dot]');
const countOut = $('[data-slide-count]');
const track = $('[data-track]');
let slideIndex = 0;

function showSlide(i, focusIt = false) {
  if (!slides.length) return;
  slideIndex = (i + slides.length) % slides.length;
  slides.forEach((s, idx) => { s.hidden = idx !== slideIndex; });
  dots.forEach((d, idx) => d.setAttribute('aria-selected', String(idx === slideIndex)));
  if (countOut) countOut.textContent = `${String(slideIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  if (focusIt) slides[slideIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

$('[data-slide-prev]')?.addEventListener('click', () => showSlide(slideIndex - 1));
$('[data-slide-next]')?.addEventListener('click', () => showSlide(slideIndex + 1));
dots.forEach((d, i) => d.addEventListener('click', () => showSlide(i)));

document.addEventListener('keydown', (e) => {
  const focusInCarousel = track && track.contains(document.activeElement);
  if (!focusInCarousel && !document.activeElement?.closest('.ice-types')) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); showSlide(slideIndex + 1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); showSlide(slideIndex - 1); }
});

if (track) {
  let startX = null;
  track.addEventListener('pointerdown', (e) => { startX = e.clientX; });
  track.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 48) showSlide(slideIndex + (dx < 0 ? 1 : -1));
  });
}

showSlide(0);
