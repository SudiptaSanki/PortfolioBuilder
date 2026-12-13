/* Tactile Synth — acoustics: harmonic heat map, ASCII patcher, watching badge,
   tooltips, popover and the field-recording carousel. */

import { boot, $, $$, clamp, lerp, reduceMotion, prefersFine, scrollProgress, toast } from './site.js';

boot();

/* ---------- audio ---------- */

let ctx = null;
function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    const g = ctx.createGain();
    g.gain.value = 0.5;
    g.connect(ctx.destination);
    ctx.__master = g;
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function ping(freq, { dur = 0.5, type = 'sine', gain = 0.28, detune = 0, delay = 0 } = {}) {
  const c = audio();
  if (!c) return;
  const t = c.currentTime + delay;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  o.detune.value = detune;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.__master);
  o.start(t);
  o.stop(t + dur + 0.05);
}

/* ============================================================
   1. Harmonic heat map
   ============================================================ */

const hash = (a, b) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const HEAT = {
  pad: { f0: 110, label: 'PAD', build: (h, t) => Math.pow(0.82, h - 1) * (0.5 + 0.5 * Math.sin(t * 5.2 + h * 0.9) ** 2) * (0.85 + 0.15 * Math.sin(t * 1.3 + h)) + 0.04 },
  wind: { f0: 82, label: 'WIND', build: (h, t) => Math.pow(0.9, h - 1) * (0.22 + 0.72 * Math.sin(t * 13 + h * 2.3) ** 2) * (0.35 + 0.65 * (1 - t)) + 0.03 },
  pluck: { f0: 146, label: 'PLUCK', build: (h, t) => Math.pow(0.94, h - 1) * Math.exp(-t * (2.2 + h * 0.22)) * (0.78 + 0.22 * Math.cos(h)) + 0.03 },
  kit: { f0: 60, label: 'KIT', build: (h, t) => (Math.pow(0.7, h - 1) * Math.exp(-t * 3.6) + (h % 5 === 0 ? 0.42 * Math.exp(-t * 1.6) : 0)) + 0.03 }
};

const heatCv = $('[data-heat]');
const STOPS = [
  [0, [24, 24, 27]],
  [0.32, [29, 78, 216]],
  [0.55, [59, 130, 246]],
  [0.78, [132, 204, 22]],
  [1, [232, 251, 200]]
];
function heatColor(v) {
  const t = clamp(v);
  for (let i = 1; i < STOPS.length; i++) {
    if (t <= STOPS[i][0]) {
      const [a, ca] = STOPS[i - 1], [b, cb] = STOPS[i];
      const k = (t - a) / (b - a);
      return ca.map((c, j) => Math.round(c + (cb[j] - c) * k));
    }
  }
  return STOPS[STOPS.length - 1][1];
}

const COLS = 54, ROWS = 24;
let preset = 'pad';
let hover = null;
let lastAudition = 0;
const heatData = () => {
  const p = HEAT[preset];
  const grid = [];
  for (let r = 0; r < ROWS; r++) {
    const h = ROWS - r; // harmonic number, high at top
    const row = [];
    for (let c = 0; c < COLS; c++) {
      const t = c / (COLS - 1);
      row.push(clamp(p.build(h, t) + (hash(h, c) - 0.5) * 0.09, 0, 1));
    }
    grid.push(row);
  }
  return grid;
};
let grid = heatData();

function drawHeat() {
  if (!heatCv) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssW = heatCv.clientWidth, cssH = heatCv.clientHeight;
  if (!cssW || !cssH) return;
  heatCv.width = Math.round(cssW * dpr);
  heatCv.height = Math.round(cssH * dpr);
  const g = heatCv.getContext('2d');
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, cssW, cssH);

  const padL = 30, padB = 18, padT = 6, padR = 4;
  const w = cssW - padL - padR, h = cssH - padB - padT;
  const cw = w / COLS, chh = h / ROWS;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const [rr, gg, bb] = heatColor(grid[r][c]);
      g.fillStyle = `rgb(${rr},${gg},${bb})`;
      g.fillRect(padL + c * cw, padT + r * chh, cw + 0.5, chh + 0.5);
    }
  }

  if (hover) {
    g.strokeStyle = '#E9EBEE';
    g.lineWidth = 1.6;
    g.strokeRect(padL + hover.c * cw, padT + hover.r * chh, cw, chh);
  }

  g.fillStyle = 'rgba(233,235,238,.5)';
  g.font = '9.5px "Commit Mono", monospace';
  [24, 18, 12, 6, 1].forEach((n) => {
    const y = padT + (ROWS - n) * chh + chh * 0.7;
    g.fillText('H' + n, 4, y);
  });
  [0, 0.25, 0.5, 0.75, 1].forEach((t) => {
    const x = padL + t * (w - 24);
    g.fillText((t * 2.4).toFixed(1) + ' s', x, cssH - 5);
  });
}

function setPreset(name) {
  preset = name;
  $$('[data-preset]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.preset === name)));
  const from = grid;
  const to = heatData();
  if (reduceMotion()) { grid = to; drawHeat(); return; }
  const t0 = performance.now();
  const step = (now) => {
    const k = clamp((now - t0) / 380);
    const e = 1 - Math.pow(1 - k, 3);
    grid = from.map((row, r) => row.map((v, c) => lerp(v, to[r][c], e)));
    drawHeat();
    if (k < 1) requestAnimationFrame(step); else grid = to;
  };
  requestAnimationFrame(step);
  const read = $('[data-heat-preset]');
  if (read) read.textContent = HEAT[name].label;
}

function cellFromEvent(e) {
  const r = heatCv.getBoundingClientRect();
  const padL = 30, padB = 18, padT = 6, padR = 4;
  const w = r.width - padL - padR, h = r.height - padB - padT;
  const x = e.clientX - r.left - padL;
  const y = e.clientY - r.top - padT;
  if (x < 0 || y < 0 || x > w || y > h) return null;
  return { c: Math.floor((x / w) * COLS), r: Math.floor((y / h) * ROWS) };
}

if (heatCv) {
  heatCv.addEventListener('pointermove', (e) => {
    const cell = cellFromEvent(e);
    hover = cell;
    drawHeat();
    const out = $('[data-heat-readout]');
    if (!out || performance.now() - lastAudition < 1400) return;
    if (!cell) { out.textContent = 'Hover a cell to read a partial'; return; }
    const harm = ROWS - cell.r;
    const v = grid[cell.r][cell.c];
    const hz = Math.round(HEAT[preset].f0 * harm);
    const db = Math.round(-48 + v * 48);
    out.innerHTML = `<b>H${harm}</b> · ${hz} Hz · <b>${db} dB</b> · t ${(cell.c / COLS * 2.4).toFixed(2)} s`;
  });
  heatCv.addEventListener('pointerleave', () => {
    hover = null; drawHeat();
  });
  heatCv.addEventListener('click', (e) => {
    const cell = cellFromEvent(e);
    if (!cell) return;
    const harm = ROWS - cell.r;
    const hz = HEAT[preset].f0 * harm;
    ping(hz, { dur: 0.42, type: 'sine', gain: 0.22 });
    lastAudition = performance.now();
    const out = $('[data-heat-readout]');
    if (out) out.innerHTML = `<b>Playing H${harm}</b> · ${Math.round(hz)} Hz · ${Math.round(-48 + grid[cell.r][cell.c] * 48)} dB`;
  });
  $$('[data-preset]').forEach((b) => b.addEventListener('click', () => setPreset(b.dataset.preset)));
  drawHeat();
  window.addEventListener('resize', () => { clearTimeout(window.__hT); window.__hT = setTimeout(drawHeat, 160); });
}

/* ============================================================
   2. ASCII waveform patcher
   ============================================================ */

const SHAPES = {
  sine: (p) => Math.sin(p),
  saw: (p) => 2 * ((p / (Math.PI * 2)) % 1) - 1,
  square: (p) => (Math.sin(p) >= 0 ? 1 : -1),
  tri: (p) => (2 / Math.PI) * Math.asin(Math.sin(p))
};
const ASCII_COLS = 92, ASCII_ROWS = 13;
const RAMP = ' .:-=+*#%@';
let asciiShape = 'sine';
let asciiDest = 'vcf';

function buildAscii() {
  const rows = Array.from({ length: ASCII_ROWS }, () => new Array(ASCII_COLS).fill(' '));
  for (let c = 0; c < ASCII_COLS; c++) {
    const p = (c / ASCII_COLS) * Math.PI * 5;
    let v = SHAPES[asciiShape](p);
    if (asciiShape === 'saw') v = clamp(v, -1, 1);
    const centre = (ASCII_ROWS - 1) / 2;
    const row = centre - v * (centre - 0.6);
    for (let r = 0; r < ASCII_ROWS; r++) {
      const d = Math.abs(r - row);
      if (d < 1.9) rows[r][c] = RAMP[Math.max(0, Math.round(RAMP.length - 1 - d * 4.4))];
    }
  }
  return rows.map((r) => r.join('')).join('\n');
}

const asciiEl = $('[data-ascii]');
const asciiBand = $('[data-ascii-band]');
let asciiReset = 0;

function drawAscii() {
  if (!asciiEl) return;
  asciiEl.textContent = buildAscii();
  asciiReset = performance.now();
  const route = $('[data-route]');
  if (route) {
    const dest = { vcf: 'VCF-4 · ladder', amp: 'VCA-2 · amp', pan: 'PAM · pan' }[asciiDest];
    route.innerHTML = `<b>${asciiShape.toUpperCase()}</b> <span>→</span> ${dest}`;
  }
}

function revealAscii() {
  if (!asciiEl || !asciiBand) return;
  const r = asciiBand.getBoundingClientRect();
  const vh = window.innerHeight;
  let p = clamp((vh * 0.86 - r.top) / (r.height * 0.72));
  const since = performance.now() - asciiReset;
  if (since < 720) p = Math.min(p, since / 720);
  const cut = reduceMotion() ? 0 : (1 - p) * 100;
  asciiEl.style.clipPath = `inset(0 ${cut.toFixed(2)}% 0 0)`;
  const pct = $('[data-ascii-pct]');
  if (pct) pct.textContent = Math.round(p * 100) + '% drawn';
  requestAnimationFrame(revealAscii);
}

if (asciiEl) {
  drawAscii();
  $$('[data-shape]').forEach((b) => b.addEventListener('click', () => {
    asciiShape = b.dataset.shape;
    $$('[data-shape]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    drawAscii();
  }));
  $$('[data-dest]').forEach((b) => b.addEventListener('click', () => {
    asciiDest = b.dataset.dest;
    $$('[data-dest]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    drawAscii();
  }));
  requestAnimationFrame(revealAscii);
}

/* ============================================================
   3. Watching badge — oscilloscope, eyes, VU needle
   ============================================================ */

const badge = $('[data-badge]');
if (badge) {
  const scope = $('[data-scope]');
  const eyes = $$('.eye', badge);
  const needle = $('.needle', badge);
  let px = 0, py = 0, t0 = performance.now();

  const drawScope = () => {
    requestAnimationFrame(drawScope);
    if (!scope) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = scope.clientWidth, h = scope.clientHeight;
    if (!w || !h) return;
    if (scope.width !== Math.round(w * dpr)) { scope.width = Math.round(w * dpr); scope.height = Math.round(h * dpr); }
    const g = scope.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    const t = reduceMotion() ? 0.6 : (performance.now() - t0) / 1000;
    g.strokeStyle = 'rgba(132,204,22,.16)';
    g.lineWidth = 1;
    for (let i = 1; i < 4; i++) {
      g.beginPath(); g.moveTo(0, (h / 4) * i); g.lineTo(w, (h / 4) * i); g.stroke();
    }
    g.beginPath();
    g.lineWidth = 1.7;
    g.strokeStyle = '#A3E635';
    for (let x = 0; x <= w; x += 1.5) {
      const f = x / w;
      const y = h / 2 + Math.sin(f * Math.PI * 7 + t * 2.2) * (h * 0.16) * (0.6 + 0.4 * Math.sin(t * 0.9))
        + Math.sin(f * Math.PI * 19 + t * 3.4) * (h * 0.035);
      if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.stroke();
  };
  requestAnimationFrame(drawScope);

  const move = (e) => {
    const r = badge.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = e.clientX - cx, dy = e.clientY - cy;
    const d = Math.hypot(dx, dy) || 1;
    px = (dx / d) * Math.min(7, d / 26);
    py = (dy / d) * Math.min(7, d / 26);
    const tilt = clamp(d / (r.width * 1.4), 0, 1);
    if (needle) needle.style.transform = `rotate(${(-52 + tilt * 104).toFixed(1)}deg)`;
    eyes.forEach((eye) => {
      const iris = eye.querySelector('i');
      if (iris) iris.style.transform = `translate(${px.toFixed(2)}px, ${py.toFixed(2)}px)`;
    });
  };
  if (!reduceMotion()) {
    window.addEventListener('pointermove', move, { passive: true });
    const blink = () => {
      eyes.forEach((eye) => { eye.style.transform = 'scaleY(.12)'; });
      setTimeout(() => eyes.forEach((eye) => { eye.style.transform = ''; }), 130);
      setTimeout(blink, 3600 + Math.random() * 4200);
    };
    setTimeout(blink, 2800);
  }
}

/* ============================================================
   4. Tooltips + popover
   ============================================================ */

const tip = $('[data-tip-el]');
function showTip(el) {
  if (!tip) return;
  tip.textContent = el.dataset.tip;
  tip.dataset.show = 'true';
  const r = el.getBoundingClientRect();
  const tw = Math.min(260, tip.offsetWidth || 240);
  let x = r.left + r.width / 2 - tw / 2;
  x = clamp(x, 12, window.innerWidth - tw - 12);
  let y = r.top - 12 - (tip.offsetHeight || 60);
  if (y < 60) y = r.bottom + 12;
  tip.style.left = x + 'px';
  tip.style.top = y + 'px';
}
function hideTip() { if (tip) tip.dataset.show = 'false'; }
if (tip) {
  $$('[data-tip]').forEach((el) => {
    el.addEventListener('pointerenter', () => showTip(el));
    el.addEventListener('pointerleave', hideTip);
    el.addEventListener('focus', () => showTip(el));
    el.addEventListener('blur', hideTip);
  });
}

const pop = $('[data-pop]');
const popBtn = $('[data-pop-btn]');
function setPop(open) {
  if (!pop || !popBtn) return;
  pop.dataset.show = open ? 'true' : 'false';
  popBtn.setAttribute('aria-expanded', String(open));
  if (open) pop.focus?.();
}
popBtn?.addEventListener('click', (e) => { e.stopPropagation(); setPop(pop.dataset.show !== 'true'); });
$('[data-pop-close]')?.addEventListener('click', () => setPop(false));
document.addEventListener('click', (e) => {
  if (pop && pop.dataset.show === 'true' && !e.target.closest('[data-pop]') && !e.target.closest('[data-pop-btn]')) setPop(false);
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setPop(false); });

/* ============================================================
   5. Field recordings carousel
   ============================================================ */

const TRACKS = [
  { n: '01', title: 'Pad, held for two minutes', place: 'Room 4 · Hal 4, Rotterdam', note: 'Two VCOs, ladder at noon, spring tank at a third.', len: '0:42', notes: [110, 164.8, 220, 329.6] },
  { n: '02', title: 'Wind across the grille', place: 'Maasvlakte, force 6', note: 'Recorded with the case open, cell out, mic at the perforations.', len: '1:06', notes: [82, 123, 196, 246] },
  { n: '03', title: 'Kit at low volume', place: 'Studio B · 06:40', note: 'Four drum voices, one bar, no processing.', len: '0:38', notes: [60, 90, 120, 150] },
  { n: '04', title: 'Spring, struck', place: 'Attic · unit 004', note: 'The tank hit with a thumbnail; you can hear the case.', len: '0:51', notes: [146, 220, 293, 440] },
  { n: '05', title: 'Room tone, night', place: 'Burgwal 12', note: 'Everything off, battery in, lights out.', len: '0:29', notes: [55, 82.5, 110] }
];

const trackEl = $('[data-car-track]');
const dotsEl = $('[data-car-dots]');
let carIdx = 0, playing = null;

if (trackEl) {
  trackEl.innerHTML = TRACKS.map((t, i) => `
    <div class="car-slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${TRACKS.length}">
      <div class="slide-in">
        <span class="slide-num" aria-hidden="true">${t.n}</span>
        <div class="slide-main">
          <h3>${t.title}</h3>
          <div class="s-place">${t.place}</div>
          <p class="s-note">${t.note}</p>
        </div>
        <div class="slide-wave">
          <canvas data-wave-strip="${i}" aria-hidden="true"></canvas>
          <div class="slide-foot">
            <button class="play-btn" type="button" data-play="${i}" aria-label="Play ${t.title}">
              <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor"/></svg>
              <span>Play</span>
            </button>
            <span>${t.len}</span>
            <span>${t.place.split('·')[0]}</span>
          </div>
        </div>
      </div>
    </div>`).join('');

  if (dotsEl) {
    dotsEl.innerHTML = TRACKS.map((t, i) => `<button type="button" data-dot="${i}" aria-label="Go to track ${i + 1}" aria-current="${i === 0}"></button>`).join('');
  }

  const strips = $$('[data-wave-strip]');
  const drawStrips = () => {
    strips.forEach((cv, i) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = cv.clientWidth, h = cv.clientHeight;
      if (!w || !h) return;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      const g = cv.getContext('2d');
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      let seed = 7 + i * 31;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      g.strokeStyle = i === carIdx ? '#84CC16' : 'rgba(24,24,27,.55)';
      g.lineWidth = 1.4;
      g.beginPath();
      const mid = h / 2;
      for (let x = 0; x <= w; x += 2) {
        const env = Math.sin((x / w) * Math.PI) ** 0.7;
        const v = (rnd() - 0.5) * 2 * env * (h * 0.42) + Math.sin(x * 0.14 + i) * 2;
        const y = mid + v;
        if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
      g.strokeStyle = 'rgba(24,24,27,.16)';
      g.beginPath(); g.moveTo(0, mid); g.lineTo(w, mid); g.stroke();
    });
  };
  drawStrips();

  function go(i, focus = false) {
    carIdx = (i + TRACKS.length) % TRACKS.length;
    trackEl.style.transform = `translateX(${-carIdx * 100}%)`;
    $$('[data-dot]', dotsEl).forEach((d, j) => d.setAttribute('aria-current', String(j === carIdx)));
    stopPlay();
    drawStrips();
    if (focus) $$('[data-play]')[carIdx]?.focus({ preventScroll: true });
  }
  function stopPlay() {
    if (!playing) return;
    clearTimeout(playing.timer);
    playing.btn.dataset.playing = 'false';
    playing.btn.querySelector('span').textContent = 'Play';
    playing = null;
  }
  function play(i) {
    const btn = $(`[data-play="${i}"]`);
    if (!btn) return;
    if (playing && playing.i === i) { stopPlay(); return; }
    stopPlay();
    const notes = TRACKS[i].notes;
    notes.forEach((f, k) => {
      ping(f, { dur: 1.1, type: k === 0 ? 'triangle' : 'sine', gain: 0.16, delay: k * 0.32 });
      ping(f * 2, { dur: 0.5, type: 'sine', gain: 0.05, delay: k * 0.32 + 0.02 });
    });
    btn.dataset.playing = 'true';
    btn.querySelector('span').textContent = 'Playing';
    playing = { i, btn, timer: setTimeout(() => stopPlay(), 2600) };
  }

  $$('[data-play]').forEach((b) => b.addEventListener('click', () => play(Number(b.dataset.play))));
  $$('[data-dot]', dotsEl).forEach((d) => d.addEventListener('click', () => go(Number(d.dataset.dot))));
  $('[data-car-prev]')?.addEventListener('click', () => go(carIdx - 1));
  $('[data-car-next]')?.addEventListener('click', () => go(carIdx + 1));
  $('[data-carousel]')?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(carIdx + 1, true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(carIdx - 1, true); }
  });
  window.addEventListener('resize', () => { clearTimeout(window.__wT); window.__wT = setTimeout(drawStrips, 180); });
}
