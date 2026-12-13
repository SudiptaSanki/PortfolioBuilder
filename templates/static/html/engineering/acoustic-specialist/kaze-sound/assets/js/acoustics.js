/* Kaze Sound Lab — acoustics */
import { $, $$, on, clamp, initShell, fitCanvas, prefersReduced, rafThrottle } from './site.js';

initShell();
const reduced = prefersReduced();

/* ================= 02 / resonance field ================= */
const ROOMS = {
  cedar: {
    name: 'Cedar', area: '42 m²', w: 12, d: 8, decay: '0.21 s',
    title: 'Cedar, 42 m²',
    desc: 'Two walls at 7.1 m set the first mode near 24 Hz. Broadband absorption on the front wall pulls the tail down to 0.21 s without killing the top end. The hot spot by the left speaker is a corner load, not a fault in the monitor.',
    spots: [[3.1, 2.2, 0.74, 62, 1.45], [8.7, 5.3, 0.5, 74, 1.35], [6.0, 6.9, 0.26, 58, 1.2], [10.3, 1.8, 0.2, 96, 0.95]]
  },
  slate: {
    name: 'Slate', area: '27 m²', w: 9, d: 6.5, decay: '0.48 s',
    title: 'Slate, 27 m²',
    desc: 'One rug, one sofa, no treatment on the walls. The tail sits at 0.48 s and the 55 Hz mode is loud enough to feel in the chest. We keep this room untreated on purpose, so you can hear what the work changes.',
    spots: [[2.2, 1.7, 0.76, 48, 1.5], [6.4, 4.2, 0.6, 55, 1.4], [4.4, 3.0, 0.3, 110, 1.1], [7.6, 1.4, 0.18, 68, 0.85]]
  },
  null: {
    name: 'Null', area: '12 m²', w: 5.6, d: 4.2, decay: '0.06 s',
    title: 'Null, 12 m²',
    desc: 'A small anechoic chamber with 1.2 m wedges on every surface. RT60 is 0.06 s, low enough that you hear your own pulse. Used for driver tests, and for checking a mix that refuses to translate anywhere else.',
    spots: [[2.8, 2.1, 0.12, 80, 2.4]]
  }
};

const heat = $('[data-heat]');
let room = ROOMS.cedar;
let heatFit = null;
let heatPeak = { f: 62, lv: 6.4 };

function colorAt(v) {
  const stops = [
    [0.00, [8, 22, 27]],
    [0.20, [8, 50, 59]],
    [0.36, [6, 85, 100]],
    [0.50, [6, 124, 146]],
    [0.60, [6, 169, 198]],
    [0.68, [34, 211, 238]],
    [0.78, [234, 179, 8]],
    [0.88, [255, 247, 204]]
  ];
  for (let i = 1; i < stops.length; i++) {
    if (v <= stops[i][0]) {
      const a = stops[i - 1], b = stops[i];
      const t = (v - a[0]) / (b[0] - a[0] || 1);
      const c = a[1].map((x, k) => Math.round(x + (b[1][k] - x) * t));
      return `rgb(${c[0]},${c[1]},${c[2]})`;
    }
  }
  return 'rgb(255,247,204)';
}

function valueAt(x, y) {
  const r = room;
  let v = 0.035;
  for (const [sx, sy, amp, , rad] of r.spots) {
    const dx = x - sx, dy = y - sy;
    v += amp * Math.exp(-(dx * dx + dy * dy) / (2 * rad * rad));
  }
  const modal = Math.abs(Math.sin((x / r.w) * Math.PI * 3.1) * Math.sin((y / r.d) * Math.PI * 2.4));
  v += 0.075 * modal * (r.name === 'Null' ? 0.3 : 1);
  return clamp(v, 0.02, 1);
}

function fitHeat() {
  if (!heat) return;
  heatFit = fitCanvas(heat, heat.clientHeight || (heat.clientWidth * 2) / 3);
  drawHeat();
}
fitHeat();

function drawHeat(pointer) {
  if (!heatFit) return;
  const { ctx, w, h } = heatFit;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#080A0D';
  ctx.fillRect(0, 0, w, h);

  const cols = 60, rows = 40;
  const cw = w / cols, ch = h / rows;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const x = ((i + 0.5) / cols) * room.w;
      const y = ((j + 0.5) / rows) * room.d;
      const v = valueAt(x, y);
      ctx.fillStyle = colorAt(v);
      ctx.globalAlpha = 0.94;
      ctx.fillRect(i * cw, j * ch, cw + 0.6, ch + 0.6);
    }
  }
  ctx.globalAlpha = 1;

  /* room walls */
  ctx.strokeStyle = 'rgba(249,250,251,.34)';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(9, 9, w - 18, h - 18);
  ctx.strokeStyle = 'rgba(249,250,251,.10)';
  ctx.lineWidth = 1;
  ctx.strokeRect(9 + (w - 18) * 0.18, 9 + (h - 18) * 0.12, (w - 18) * 0.64, (h - 18) * 0.7);

  /* desk, speakers, seat */
  const dx = w * 0.5 - (w * 0.17), dy = h * 0.66, dw = w * 0.34, dh = h * 0.08;
  ctx.strokeStyle = 'rgba(249,250,251,.5)';
  ctx.lineWidth = 1;
  ctx.strokeRect(dx, dy, dw, dh);
  ctx.fillStyle = 'rgba(8,10,13,.6)';
  ctx.fillRect(dx, dy, dw, dh);

  [[0.29, 0.15], [0.71, 0.15]].forEach(([px, py]) => {
    ctx.fillStyle = '#0B0D10';
    ctx.strokeStyle = '#67E8F9';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.rect(w * px - 6, h * py - 8, 12, 16);
    ctx.fill();
    ctx.stroke();
  });

  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.58, 5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(249,250,251,.85)';
  ctx.fill();

  /* measurement positions */
  ctx.strokeStyle = 'rgba(249,250,251,.32)';
  ctx.lineWidth = 1;
  const pts = [[0.18, 0.28], [0.38, 0.22], [0.62, 0.22], [0.82, 0.28], [0.24, 0.78], [0.5, 0.82], [0.76, 0.78], [0.5, 0.45]];
  pts.forEach(([px, py]) => {
    const X = w * px, Y = h * py;
    ctx.beginPath(); ctx.moveTo(X - 3, Y); ctx.lineTo(X + 3, Y); ctx.moveTo(X, Y - 3); ctx.lineTo(X, Y + 3); ctx.stroke();
  });

  /* labels */
  ctx.fillStyle = 'rgba(249,250,251,.34)';
  ctx.font = '9px ' + (getComputedStyle(document.body).getPropertyValue('--f-mono') || 'monospace');
  ctx.fillText('SPL 94 dB REF', w - 96, h - 14);

  if (pointer) {
    const { x, y } = pointer;
    ctx.strokeStyle = 'rgba(255,255,255,.7)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
  }
}

function nearestFreq(x, y) {
  let best = null, bd = Infinity;
  for (const [sx, sy, amp, f] of room.spots) {
    const d = (x - sx) ** 2 + (y - sy) ** 2;
    if (d < bd) { bd = d; best = f; }
  }
  return bd < 30 ? best : null;
}

function setReadout(x, y) {
  const v = valueAt(x, y);
  const lv = (v * 16 - 8);
  const f = nearestFreq(x, y);
  const freqEl = $('[data-heat-freq]');
  const lvEl = $('[data-heat-level]');
  const posEl = $('[data-heat-pos]');
  if (freqEl) freqEl.textContent = f ? f + ' Hz' : 'flat';
  if (lvEl) lvEl.textContent = (lv >= 0 ? '+' : '') + lv.toFixed(1) + ' dB';
  if (posEl) posEl.textContent = x.toFixed(1) + ' / ' + y.toFixed(1) + ' m';
  const cur = $('[data-heat-cursor]');
  if (cur) cur.textContent = 'X ' + x.toFixed(1) + ' m / Y ' + y.toFixed(1) + ' m';
}

function peakOf() {
  let best = { v: -1, x: 0, y: 0 };
  for (let i = 1; i < 40; i++) {
    for (let j = 1; j < 28; j++) {
      const x = (i / 40) * room.w, y = (j / 28) * room.d;
      const v = valueAt(x, y);
      if (v > best.v) best = { v, x, y };
    }
  }
  const f = nearestFreq(best.x, best.y);
  heatPeak = { f: f || 0, lv: best.v * 16 - 8 };
  return best;
}

function resetReadout() {
  const b = peakOf();
  const fEl = $('[data-heat-freq]'), lvEl = $('[data-heat-level]'), posEl = $('[data-heat-pos]');
  if (fEl) fEl.textContent = heatPeak.f ? heatPeak.f + ' Hz' : 'flat';
  if (lvEl) lvEl.textContent = (heatPeak.lv >= 0 ? '+' : '') + heatPeak.lv.toFixed(1) + ' dB';
  if (posEl) posEl.textContent = b.x.toFixed(1) + ' / ' + b.y.toFixed(1) + ' m';
  const cur = $('[data-heat-cursor]');
  if (cur) cur.textContent = 'X ' + b.x.toFixed(1) + ' m / Y ' + b.y.toFixed(1) + ' m';
}

if (heat) {
  const move = rafThrottle((e) => {
    const r = heat.getBoundingClientRect();
    const px = clamp(e.clientX - r.left, 0, r.width);
    const py = clamp(e.clientY - r.top, 0, r.height);
    drawHeat({ x: (px / r.width) * heatFit.w, y: (py / r.height) * heatFit.h });
    setReadout((px / r.width) * room.w, (py / r.height) * room.d);
  });
  on(heat, 'pointermove', move);
  on(heat, 'pointerleave', () => { drawHeat(); resetReadout(); });

  $$('[data-room]').forEach((b) => on(b, 'click', () => {
    const key = b.dataset.room;
    if (!ROOMS[key]) return;
    room = ROOMS[key];
    $$('[data-room]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    $('[data-room-title]').textContent = room.title;
    $('[data-room-desc]').textContent = room.desc;
    $('[data-heat-decay]').textContent = room.decay;
    $('[data-heat-legend-room]').textContent = room.name + ' / ' + room.w.toFixed(1) + ' × ' + room.d.toFixed(1) + ' m';
    resetReadout();
    drawHeat();
  }));
}

addEventListener('resize', rafThrottle(() => { fitHeat(); }));
resetReadout();

/* ================= 03 / ASCII spectrum ================= */
const COLS = 64, ROWS = 16;
const CHARS = ' .:-=+*#%@';
const asciiEl = $('[data-ascii]');
const asciiWrap = $('[data-ascii-wrap]');
let asciiStart = performance.now();
let asciiFrozen = false;
let asciiSeen = false;
let asciiTime = 0;

function levelAt(u, t) {
  const f = 32 * Math.pow(190, u);
  const peaks = [[60, 0.62], [120, 0.58], [240, 0.55], [480, 0.52], [900, 0.48], [1600, 0.44], [2600, 0.40], [3800, 0.36], [5200, 0.32]];
  let v = 0.15 + 0.04 * (1 - u);
  peaks.forEach(([pf, a]) => {
    const d = Math.log2(f / pf) / 0.34;
    v += a * Math.exp(-d * d);
  });
  v *= 0.9 + 0.1 * Math.sin(t * 1.1 + u * 7.3);
  v += 0.025 * Math.sin(u * 63 + t * 0.7) * Math.sin(u * 17);
  return clamp(v, 0.03, 1);
}

function buildAscii(t, reveal) {
  const lines = [];
  for (let r = 0; r < ROWS; r++) {
    let line = '';
    for (let c = 0; c < COLS; c++) {
      if (c / COLS > reveal) { line += ' '; continue; }
      const v = levelAt(c / (COLS - 1), t);
      const bar = v * ROWS;
      const pos = ROWS - r;
      if (pos <= bar) {
        const d = Math.min(9, 2 + Math.floor(v * 8));
        line += CHARS[d];
      } else if (pos - bar < 0.6) {
        line += '.';
      } else {
        line += ' ';
      }
    }
    lines.push(line);
  }
  return lines.join('\n');
}

function sizeAscii() {
  if (!asciiEl || !asciiWrap) return;
  const w = asciiWrap.clientWidth || 400;
  const fs = clamp(w / (COLS * 0.62), 5.4, 15);
  asciiEl.style.fontSize = fs.toFixed(2) + 'px';
}
sizeAscii();

let asciiLast = 0;
function asciiLoop(now) {
  if (asciiEl) {
    const elapsed = (now - asciiStart) / 1000;
    const reveal = reduced ? 1 : clamp(elapsed / 1.35, 0, 1);
    if (now - asciiLast > 92) {
      asciiLast = now;
      if (!asciiFrozen) asciiTime = reduced ? 0.4 : now / 1000 * 0.5;
      asciiEl.textContent = buildAscii(asciiTime, reveal);
    }
  }
  requestAnimationFrame(asciiLoop);
}

if (asciiEl) {
  asciiEl.textContent = buildAscii(0, 0);
  requestAnimationFrame(asciiLoop);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting && !asciiSeen) {
        asciiSeen = true;
        asciiStart = performance.now();
      }
    });
  }, { threshold: 0.25 });
  io.observe($('.ascii-panel'));

  const move = rafThrottle((e) => {
    const r = asciiEl.getBoundingClientRect();
    const u = clamp((e.clientX - r.left) / r.width, 0, 1);
    const f = 32 * Math.pow(190, u);
    const v = levelAt(u, asciiTime);
    const db = v * 48 - 60;
    $('[data-ascii-freq]').textContent = (f >= 1000 ? (f / 1000).toFixed(2) + ' kHz' : Math.round(f) + ' Hz');
    $('[data-ascii-level]').textContent = db.toFixed(1) + ' dB';
  });
  on(asciiWrap, 'pointermove', move);
  on(asciiWrap, 'pointerleave', () => {
    $('[data-ascii-freq]').textContent = '1.00 kHz';
    $('[data-ascii-level]').textContent = '-12.4 dB';
  });

  const freeze = $('[data-ascii-freeze]');
  on(freeze, 'click', () => {
    asciiFrozen = !asciiFrozen;
    freeze.setAttribute('aria-pressed', asciiFrozen ? 'true' : 'false');
    freeze.textContent = asciiFrozen ? 'Running' : 'Freeze';
  });
  on($('[data-ascii-rerun]'), 'click', () => { asciiStart = performance.now(); asciiSeen = true; });
}

addEventListener('resize', rafThrottle(sizeAscii));

/* ================= 04 / monitors ================= */
const stage = $('[data-mon-stage]');
if (stage) {
  const azEl = $('[data-mon-az]');
  const elEl = $('[data-mon-el]');
  let raf = 0, last = { nx: 0, ny: 0 };
  const apply = () => {
    raf = 0;
    const { nx, ny } = last;
    stage.style.setProperty('--ex', nx.toFixed(3));
    stage.style.setProperty('--ey', ny.toFixed(3));
    if (azEl) azEl.textContent = String(Math.round(((nx + 1) / 2) * 359)).padStart(3, '0') + '°';
    if (elEl) elEl.textContent = (ny < 0 ? '-' : '') + String(Math.round(Math.abs(ny) * 45)).padStart(2, '0') + '°';
  };
  const move = (e) => {
    const r = stage.getBoundingClientRect();
    last = {
      nx: clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1),
      ny: clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1)
    };
    if (!raf) raf = requestAnimationFrame(apply);
  };
  on(stage, 'pointermove', move);
  on(stage, 'pointerleave', () => { last = { nx: 0, ny: 0 }; apply(); });
}

/* ================= 05 / notes: popover + tooltip ================= */
const NOTES = [
  { t: 'Schroeder frequency', b: 'The line where a room stops behaving like a pile of echoes and starts behaving like a diffuse field. Below it, individual modes are audible and you can find them with a sweep. In Cedar it sits at 186 Hz.', f: 'f_s = 2000 √(RT60 / V) = 186 Hz' },
  { t: 'RT60', b: 'The time a room takes to fall 60 dB after the source stops. We measure it with a swept sine and eight omnis, then average the results. A living room is usually 0.4 to 0.6 s. A control room should sit under 0.25 s.', f: 'RT60 = 0.161 V / (S · α)' },
  { t: 'Comb filtering', b: 'Two copies of the same signal a few milliseconds apart. Some frequencies add, some cancel, and the result sounds hollow on voices. Move the microphone 30 cm and every notch moves with it.', f: 'f_null = c / (4d) · (2n + 1)' },
  { t: 'Modal ring', b: 'Low notes bouncing between parallel walls. A 7.1 m pair rings near 24 Hz and its multiples, and the seat between them can sit in a null. Corners are where the pressure collects, which is why bass traps go there.', f: 'f = n · c / (2L)' },
  { t: 'Haas limit', b: 'A reflection that arrives within about 30 ms of the direct sound is heard as part of it, just louder. Later than that it becomes a separate event and pulls the image toward the wall.', f: 'Δt < 30 ms' }
];

const pop = $('[data-pop]');
const popTitle = $('[data-pop-title]');
const popBody = $('[data-pop-body]');
const popFormula = $('[data-pop-formula]');
let popTrigger = null;
let popOpened = 0;

function openNote(btn) {
  const i = Number(btn.dataset.note);
  const n = NOTES[i];
  if (!n || !pop) return;
  if (popTrigger === btn) { closeNote(); return; }
  closeNote();
  popTrigger = btn;
  popOpened = Date.now();
  $('[data-pop-num]').textContent = String(i + 1).padStart(2, '0');
  popTitle.textContent = n.t;
  popBody.textContent = n.b;
  popFormula.textContent = n.f;
  pop.hidden = false;
  btn.setAttribute('aria-expanded', 'true');
  placePop(btn);
}

function placePop(btn) {
  const r = btn.getBoundingClientRect();
  const w = pop.offsetWidth, h = pop.offsetHeight;
  const left = clamp(r.left + r.width / 2 - 34, 12, Math.max(12, window.innerWidth - w - 12));
  let top = r.bottom + 10;
  let side = 'below';
  if (top + h > window.innerHeight - 10) { top = Math.max(10, r.top - h - 10); side = 'above'; }
  pop.style.left = left + 'px';
  pop.style.top = top + 'px';
  pop.dataset.side = side;
  const arrow = clamp(r.left + r.width / 2 - left, 14, w - 14);
  pop.style.setProperty('--pop-arrow', arrow + 'px');
}

function closeNote() {
  if (!pop) return;
  pop.hidden = true;
  if (popTrigger) { popTrigger.setAttribute('aria-expanded', 'false'); popTrigger.focus({ preventScroll: true }); }
  popTrigger = null;
}

$$('[data-note]').forEach((b) => on(b, 'click', () => openNote(b)));
on($('[data-pop-close]'), 'click', closeNote);
document.addEventListener('click', (e) => {
  if (!popTrigger) return;
  if (pop.contains(e.target) || e.target.closest('[data-note]')) return;
  pop.hidden = true;
  popTrigger.setAttribute('aria-expanded', 'false');
  popTrigger = null;
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && popTrigger) closeNote(); });
addEventListener('scroll', () => {
  if (!popTrigger || Date.now() - popOpened < 500) return;
  pop.hidden = true; popTrigger.setAttribute('aria-expanded', 'false'); popTrigger = null;
}, { passive: true });

/* tooltip */
const tip = document.createElement('div');
tip.className = 'tip-box';
tip.setAttribute('role', 'tooltip');
tip.hidden = true;
document.body.appendChild(tip);
let tipOwner = null;
let tipOpened = 0;

function showTip(term) {
  tipOwner = term;
  tipOpened = Date.now();
  tip.textContent = term.dataset.tip;
  tip.hidden = false;
  const r = term.getBoundingClientRect();
  const w = tip.offsetWidth, h = tip.offsetHeight;
  const left = clamp(r.left + r.width / 2 - w / 2, 8, window.innerWidth - w - 8);
  let top = r.top - h - 8;
  let side = 'above';
  if (top < 8) { top = r.bottom + 8; side = 'below'; }
  tip.style.left = left + 'px';
  tip.style.top = top + 'px';
  tip.dataset.side = side;
  tip.style.setProperty('--tip-arrow', clamp(r.left + r.width / 2 - left, 12, w - 12) + 'px');
}
function hideTip() { tip.hidden = true; tipOwner = null; }

document.addEventListener('pointerover', (e) => { const t = e.target.closest && e.target.closest('[data-tip]'); if (t) showTip(t); });
document.addEventListener('pointerout', (e) => { const t = e.target.closest && e.target.closest('[data-tip]'); if (t && tipOwner === t) hideTip(); });
document.addEventListener('focusin', (e) => { const t = e.target.closest && e.target.closest('[data-tip]'); if (t) showTip(t); });
document.addEventListener('focusout', () => hideTip());
addEventListener('scroll', () => { if (Date.now() - tipOpened > 500) hideTip(); }, { passive: true });
