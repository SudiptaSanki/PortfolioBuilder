/* Kurogane Forge — metallurgy: thermal field, ASCII folds, mask, notes, quench carousel */

import './site.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* =========================================================
   1. thermal field
   ========================================================= */

const canvas = $('#heatCanvas');
const ctx = canvas.getContext('2d');
const W = canvas.width;
const H = canvas.height;
const LOW_W = 240;
const LOW_H = 96;
const low = document.createElement('canvas');
low.width = LOW_W;
low.height = LOW_H;
const lowCtx = low.getContext('2d');
const field = lowCtx.createImageData(LOW_W, LOW_H);

const heelX = 66;
const tipX = W - 62;
const spineY = H * 0.25;
const edgeY = H * 0.78;

const bladePath = new Path2D();
bladePath.moveTo(heelX, spineY);
bladePath.bezierCurveTo(W * 0.36, spineY - 6, W * 0.62, spineY + 2, tipX, H * 0.42);
bladePath.bezierCurveTo(W * 0.72, H * 0.70, W * 0.38, edgeY + 6, heelX, edgeY);
bladePath.closePath();

const STOPS = [
  [20, [11, 23, 38]],
  [170, [13, 84, 108]],
  [330, [96, 30, 34]],
  [480, [176, 38, 38]],
  [660, [239, 68, 68]],
  [830, [255, 214, 192]]
];

function heatColor(temp) {
  if (temp <= STOPS[0][0]) return STOPS[0][1];
  for (let i = 1; i < STOPS.length; i++) {
    if (temp <= STOPS[i][0]) {
      const [t0, c0] = STOPS[i - 1];
      const [t1, c1] = STOPS[i];
      const f = (temp - t0) / (t1 - t0);
      return [0, 1, 2].map((k) => Math.round(lerp(c0[k], c1[k], f)));
    }
  }
  return STOPS[STOPS.length - 1][1];
}

function baseTemp(t) {
  if (t < 0.16) return lerp(20, 818, Math.pow(t / 0.16, 0.7));
  if (t < 0.30) return 815 + Math.sin(t * 140) * 5;
  if (t < 0.42) return lerp(815, 62, Math.pow((t - 0.30) / 0.12, 0.55));
  if (t < 0.56) return 62;
  if (t < 0.66) return lerp(62, 205, Math.pow((t - 0.56) / 0.10, 0.8));
  if (t < 0.76) return 205 + Math.sin(t * 120) * 2;
  return lerp(205, 22, Math.pow((t - 0.76) / 0.24, 0.7));
}

function tempAt(u, v, t) {
  let temp = baseTemp(t);
  if (t < 0.30) {
    temp *= 0.88 + 0.12 * v + 0.04 * u;
  } else if (t < 0.42) {
    const q = (t - 0.30) / 0.12;
    const speed = 0.6 + 0.55 * v + 0.18 * u;
    const p = clamp(q * speed, 0, 1);
    const start = 815 * (0.88 + 0.12 * v + 0.04 * u);
    temp = lerp(start, 62, Math.pow(p, 0.6));
  } else if (t < 0.66) {
    temp += v * 7 + u * 4;
  } else if (t >= 0.76) {
    temp += v * 5 + u * 3 * (1 - (t - 0.76) / 0.24);
  }
  return Math.max(18, temp);
}

function stageInfo(t) {
  if (t < 0.16) return { name: 'Heating', note: 'The billet climbs to 820 °C. The tip and edge read hottest — least metal, fastest rise.' };
  if (t < 0.30) return { name: 'Austenitising · 815 °C', note: 'Austenite forms near 800 °C. The field is held flat and even; a cold spot here becomes a soft spot at the edge.' };
  if (t < 0.42) return { name: 'Quench · into 58 °C oil', note: 'The edge crosses 200 °C in under a second while the spine lags behind. That difference is the hamon.' };
  if (t < 0.56) return { name: 'Below Mf · 62 °C', note: 'The blade sits in the oil. The core is martensite now — glass-hard, and one bad move from a crack.' };
  if (t < 0.76) return { name: 'Tempering · 205 °C', note: 'Two cycles at 205 °C pull hardness back to 64 HRC and turn brittle martensite into something a cook can use.' };
  return { name: 'Cooling', note: 'Air-cooled to room temperature. The straw colour above the bevel is the record of every degree it passed.' };
}

function hrcAt(t) {
  if (t < 0.34) return '—';
  if (t < 0.56) return '65.5';
  if (t < 0.7) return '64.5';
  return '64.0';
}

let hover = null;
let tValue = 0;

function draw() {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#0a1018';
  ctx.fillRect(0, 0, W, H);

  // low-res field
  const d = field.data;
  for (let y = 0; y < LOW_H; y++) {
    const cy = (y / (LOW_H - 1)) * H;
    const v = clamp((cy - spineY) / (edgeY - spineY), 0, 1);
    for (let x = 0; x < LOW_W; x++) {
      const cx = (x / (LOW_W - 1)) * W;
      const u = clamp((cx - heelX) / (tipX - heelX), 0, 1);
      const temp = tempAt(u, v, tValue);
      const col = heatColor(temp);
      const i = (y * LOW_W + x) * 4;
      d[i] = col[0];
      d[i + 1] = col[1];
      d[i + 2] = col[2];
      d[i + 3] = 255;
    }
  }
  lowCtx.putImageData(field, 0, 0);

  ctx.save();
  ctx.clip(bladePath);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(low, 0, 0, W, H);

  // grid cells
  ctx.strokeStyle = 'rgba(226,232,240,0.10)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 24; i++) {
    const x = heelX + ((tipX - heelX) / 24) * i;
    ctx.beginPath();
    ctx.moveTo(x, spineY - 10);
    ctx.lineTo(x, edgeY + 10);
    ctx.stroke();
  }
  for (let i = 1; i < 8; i++) {
    const y = spineY + ((edgeY - spineY) / 8) * i;
    ctx.beginPath();
    ctx.moveTo(heelX - 10, y);
    ctx.lineTo(tipX + 10, y);
    ctx.stroke();
  }

  // lamination shimmer, so the field reads as steel rather than a chart
  ctx.strokeStyle = 'rgba(226,232,240,0.13)';
  for (let i = 1; i <= 7; i++) {
    const y = spineY + ((edgeY - spineY) * i) / 8;
    ctx.beginPath();
    for (let k = 0; k <= 30; k++) {
      const px = heelX + ((tipX - heelX) * k) / 30;
      const py = y + Math.sin((k / 30) * Math.PI * 2.1 + i) * 2.4;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();

  // silhouette
  ctx.strokeStyle = 'rgba(226,232,240,0.5)';
  ctx.lineWidth = 1.6;
  ctx.stroke(bladePath);
  // spine highlight
  ctx.strokeStyle = 'rgba(244,247,251,0.5)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(heelX, spineY);
  ctx.bezierCurveTo(W * 0.36, spineY - 6, W * 0.62, spineY + 2, tipX, H * 0.42);
  ctx.stroke();

  // hover cell
  if (hover) {
    ctx.strokeStyle = 'rgba(34,211,238,0.95)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(hover.cx, hover.cy, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(hover.cx, hover.cy, 2, 0, Math.PI * 2);
    ctx.fillStyle = '#22d3ee';
    ctx.fill();
  }

  // labels
  ctx.font = '500 11px "Commit Mono", monospace';
  ctx.fillStyle = 'rgba(147,160,180,0.85)';
  ctx.fillText('HEEL', heelX, H - 14);
  ctx.textAlign = 'right';
  ctx.fillText('TIP', tipX, H - 14);
  ctx.textAlign = 'left';
  ctx.fillText('SPINE', heelX + 4, spineY - 16);
  ctx.fillText('EDGE', heelX + 4, edgeY + 24);

  canvas.setAttribute('aria-label', `Heat map of a gyuto blade, ${stageInfo(tValue).name}, tip spine ${Math.round(tempAt(0.95, 0.05, tValue))} degrees Celsius`);
}

const stageName = $('[data-stage-name]');
const stageTemp = $('[data-stage-temp]');
const stageHrc = $('[data-stage-hrc]');
const labNote = $('[data-lab-note]');
const cycleInput = $('#cycle');
const cycleVal = $('[data-cycle-val]');
const stageBtns = $$('.lab__stage-btn');
const playBtn = $('[data-play]');

function syncReadout() {
  const info = stageInfo(tValue);
  stageName.textContent = info.name;
  stageTemp.textContent = `${Math.round(tempAt(0.95, 0.05, tValue))} °C`;
  stageHrc.textContent = hrcAt(tValue);
  labNote.textContent = hover
    ? `${hover.pos} — ${Math.round(hover.temp)} °C at cycle ${Math.round(tValue * 100)}%.`
    : info.note;
  cycleVal.textContent = `${Math.round(tValue * 100)}%`;
  cycleInput.value = String(Math.round(tValue * 100));
  stageBtns.forEach((b) => {
    const on = Math.abs(Number(b.dataset.stage) - tValue) < 0.045;
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

function setT(t) {
  tValue = clamp(t, 0, 1);
  if (hover) hover = null;
  draw();
  syncReadout();
}

cycleInput.addEventListener('input', () => {
  stopPlay();
  setT(Number(cycleInput.value) / 100);
});

stageBtns.forEach((b) => {
  b.addEventListener('click', () => {
    stopPlay();
    setT(Number(b.dataset.stage));
  });
});

let playTimer = null;
function stopPlay() {
  if (playTimer) clearInterval(playTimer);
  playTimer = null;
  playBtn.setAttribute('aria-pressed', 'false');
  playBtn.querySelector('span').textContent = 'Play the cycle';
}
playBtn.addEventListener('click', () => {
  if (playTimer) { stopPlay(); return; }
  playBtn.setAttribute('aria-pressed', 'true');
  playBtn.querySelector('span').textContent = 'Pause';
  if (tValue >= 0.995) setT(0);
  playTimer = setInterval(() => {
    setT(tValue + 0.007);
    if (tValue >= 1) stopPlay();
  }, 70);
});

canvas.addEventListener('pointermove', (e) => {
  const r = canvas.getBoundingClientRect();
  const cx = ((e.clientX - r.left) / r.width) * W;
  const cy = ((e.clientY - r.top) / r.height) * H;
  if (!ctx.isPointInPath(bladePath, cx, cy)) {
    if (hover) { hover = null; draw(); syncReadout(); }
    return;
  }
  const u = clamp((cx - heelX) / (tipX - heelX), 0, 1);
  const v = clamp((cy - spineY) / (edgeY - spineY), 0, 1);
  const mm = Math.round(120 + u * 90);
  const zone = v < 0.3 ? 'spine' : v > 0.7 ? 'edge' : 'face';
  hover = {
    cx,
    cy,
    temp: tempAt(u, v, tValue),
    pos: `${zone}, ${mm} mm from the heel`
  };
  draw();
  syncReadout();
});
canvas.addEventListener('pointerleave', () => {
  if (!hover) return;
  hover = null;
  draw();
  syncReadout();
});

setT(0.1);

/* =========================================================
   2. ASCII fold diagram
   ========================================================= */

const ascii = $('[data-ascii]');
const asciiCap = $('[data-ascii-cap]');
const foldLayers = $('[data-fold-layers]');
const foldMm = $('[data-fold-mm]');
const foldBtns = $$('[data-fold]');

let foldCount = 6;

function buildAscii(folds) {
  const layers = Math.pow(2, folds);
  const rows = 26;
  const width = 46;
  const shown = Math.min(rows, layers);
  const per = layers / shown;
  const lines = [];

  lines.push(`<span class="arow"><s>  spine ──────────────────────────────────────────</s></span>`);

  for (let r = 0; r < shown; r++) {
    const idx = layers - Math.floor(r * per);
    const hard = Math.round(idx) % 2 === 1;
    let body = '';
    for (let c = 0; c < width; c++) {
      const wave = Math.round(Math.sin(c * 0.34 + r * 0.55) * 1.4);
      const seam = (c + wave) % 13 === 0;
      if (seam) body += r % 2 ? '/' : '\\';
      else body += hard ? '=' : '-';
    }
    const num = String(Math.round(idx)).padStart(2, '0');
    lines.push(`<span class="arow"><s>${num} │</s> ${body}</span>`);
  }

  lines.push(`<span class="arow"><s> edge ───────────────────────────────────────────</s></span>`);
  void per;
  return lines.join('');
}

function renderAscii(folds, animate = true) {
  const layers = Math.pow(2, folds);
  ascii.innerHTML = buildAscii(folds);
  const rows = Array.from(ascii.querySelectorAll('.arow'));
  asciiCap.textContent = folds === 6 ? '6 folds — 64 layers' : `${folds} ${folds === 1 ? 'fold' : 'folds'} — ${layers} layers`;
  foldLayers.textContent = String(layers);
  foldMm.textContent = (0.4 * (6 / folds)).toFixed(2);
  if (!animate || reduced) {
    rows.forEach((r) => r.classList.add('on'));
    return;
  }
  rows.forEach((r, i) => {
    setTimeout(() => r.classList.add('on'), i * 26);
  });
}

foldBtns.forEach((b) => {
  b.addEventListener('click', () => {
    foldBtns.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    foldCount = Number(b.dataset.fold);
    renderAscii(foldCount);
  });
});

renderAscii(foldCount, false);
const asciiIO = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      renderAscii(foldCount, true);
      asciiIO.disconnect();
    }
  });
}, { threshold: 0.25 });
asciiIO.observe(ascii);

/* =========================================================
   3. the mask's eyes follow the pointer
   ========================================================= */

const badge = $('[data-mask]');
const pupils = $$('.mask__pupil');
let eyeRaf = 0;
let eyeTarget = { x: 0, y: 0 };

function moveEyes() {
  eyeRaf = 0;
  pupils.forEach((p) => {
    p.style.transform = `translate(${eyeTarget.x.toFixed(2)}px, ${eyeTarget.y.toFixed(2)}px)`;
  });
}

function aimEyes(clientX, clientY) {
  if (!badge) return;
  const r = badge.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height * 0.46;
  const dx = (clientX - cx) / (r.width * 0.5);
  const dy = (clientY - cy) / (r.height * 0.5);
  const len = Math.hypot(dx, dy) || 1;
  const reach = Math.min(1, len);
  eyeTarget = { x: (dx / len) * 3.4 * reach, y: (dy / len) * 2.6 * reach };
  if (!eyeRaf) eyeRaf = requestAnimationFrame(moveEyes);
}

addEventListener('pointermove', (e) => aimEyes(e.clientX, e.clientY), { passive: true });
addEventListener('touchmove', (e) => {
  const t = e.touches[0];
  if (t) aimEyes(t.clientX, t.clientY);
}, { passive: true });
addEventListener('pointerleave', () => { eyeTarget = { x: 0, y: 0 }; if (!eyeRaf) eyeRaf = requestAnimationFrame(moveEyes); });

/* =========================================================
   4. alloy popovers
   ========================================================= */

const NOTES = {
  super: {
    title: 'Aogami Super',
    jp: '青紙スーパー · Hitachi Metals, Yasuki',
    body: 'The most alloyed of the blue papers: carbon at 1.40 % with chromium, molybdenum, tungsten and a little vanadium. It resists wear at the edge better than anything else in the shop — and it fights the hammer while you weld it.',
    rows: [['Carbon', '1.40 %'], ['Temper drawn at', '205 °C'], ['Working hardness', '64–66 HRC'], ['Quench', 'Warm oil, 58 °C']]
  },
  aogami2: {
    title: 'Aogami #2',
    jp: '青紙二号 · Hitachi Metals, Yasuki',
    body: 'Blue paper #2 is the compromise the forge reaches for most days: enough tungsten and chromium to hold an edge through a service, soft enough under the hammer to weld without a fight, and predictable on a 1,000-grit stone.',
    rows: [['Carbon', '1.10 %'], ['Temper drawn at', '200 °C'], ['Working hardness', '63–65 HRC'], ['Quench', 'Warm oil, 58 °C']]
  },
  shiro: {
    title: 'Shirogami #1',
    jp: '白紙一号 · Hitachi Metals, Yasuki',
    body: 'Almost pure high-carbon steel with no chromium to speak of. It takes the cleanest edge of the four and patinas within a week of use. Every yanagiba in the shop is white paper, and every one of them arrives with a rust lecture.',
    rows: [['Carbon', '1.30 %'], ['Temper drawn at', '195 °C'], ['Working hardness', '63–65 HRC'], ['Quench', 'Water, then oil']]
  },
  ginsan: {
    title: 'Ginsan',
    jp: '銀三 · Stainless',
    body: 'A 13.5 % chromium stainless that behaves like carbon steel on the stones. It gives up a point of hardness to the blue papers and takes care of itself in a home kitchen — the steel we put on every petty under 150 mm.',
    rows: [['Carbon', '0.95 %'], ['Chromium', '13.5 %'], ['Working hardness', '60–62 HRC'], ['Quench', 'Air, then cryo']]
  }
};

const pop = $('[data-pop-host]');
const popBtns = $$('[data-pop]');
let popOwner = null;

function closePop() {
  if (!pop || pop.hidden) return;
  pop.dataset.in = 'false';
  popBtns.forEach((b) => b.setAttribute('aria-expanded', 'false'));
  popOwner = null;
  setTimeout(() => { if (!popOwner) pop.hidden = true; }, 180);
}

function openPop(btn) {
  const data = NOTES[btn.dataset.pop];
  if (!data) return;
  pop.innerHTML = `
    <button class="pop__x" type="button" aria-label="Close note">
      <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" stroke-width="1.4" fill="none"/></svg>
    </button>
    <h4>${data.title}</h4>
    <p style="font-size:11px;letter-spacing:0.14em;color:#667489;margin-bottom:10px">${data.jp}</p>
    <p>${data.body}</p>
    <div style="margin-top:12px">
      ${data.rows.map(([k, v]) => `<div class="pop__row"><span>${k}</span><b>${v}</b></div>`).join('')}
    </div>`;
  pop.hidden = false;
  pop.dataset.in = 'false';
  popOwner = btn;
  popBtns.forEach((b) => b.setAttribute('aria-expanded', b === btn ? 'true' : 'false'));

  const r = btn.getBoundingClientRect();
  const pw = pop.offsetWidth;
  const ph = pop.offsetHeight;
  let left = clamp(r.left + r.width / 2 - pw / 2, 12, innerWidth - pw - 12);
  let top = r.bottom + 10;
  if (top + ph > innerHeight - 12) top = Math.max(12, r.top - ph - 10);
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
  pop.style.transformOrigin = `${clamp(r.left + r.width / 2 - left, 8, pw - 8)}px ${clamp(r.top + r.height / 2 - top, 8, ph - 8)}px`;
  requestAnimationFrame(() => { pop.dataset.in = 'true'; });

  pop.querySelector('.pop__x').addEventListener('click', closePop);
}

popBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (popOwner === btn) { closePop(); return; }
    openPop(btn);
  });
});

document.addEventListener('click', (e) => {
  if (!popOwner) return;
  if (e.target.closest('#alloy-pop') || e.target.closest('[data-pop]')) return;
  closePop();
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && popOwner) {
    const btn = popOwner;
    closePop();
    btn.focus({ preventScroll: true });
  }
});
addEventListener('scroll', () => {
  if (!popOwner) return;
  const r = popOwner.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) closePop();
}, { passive: true });

/* =========================================================
   5. quench carousel
   ========================================================= */

const SWATCH = {
  water: { hamon: 'sharp', lift: 16, alpha: 0.95, note: 'fast' },
  brine: { hamon: 'needle', lift: 20, alpha: 1, note: 'violent' },
  oil: { hamon: 'soft', lift: 13, alpha: 0.8, note: 'house' },
  interrupted: { hamon: 'broad', lift: 10, alpha: 0.62, note: 'hazy' },
  air: { hamon: 'faint', lift: 6, alpha: 0.4, note: 'soft' }
};

function wavePath(y, amp, freq, phase, x0 = 16, x1 = 284) {
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const x = x0 + (x1 - x0) * t;
    const yy = y + Math.sin(t * Math.PI * 2 * freq + phase) * amp + Math.sin(t * Math.PI * 4.7 + phase * 2) * amp * 0.35;
    pts.push(`${i ? 'L' : 'M'} ${x.toFixed(1)} ${yy.toFixed(1)}`);
  }
  return pts.join(' ');
}

function swatch(kind) {
  const s = SWATCH[kind] || SWATCH.oil;
  const hamonY = 84 - s.lift;
  const lam = [1, 2, 3, 4, 5].map((i) => `<path d="${wavePath(40 + i * 8, 1.6, 1.4, i)}" fill="none" stroke="rgba(11,15,26,0.22)" stroke-width="0.8"/>`).join('');
  return `
  <svg viewBox="0 0 300 132" aria-hidden="true">
    <defs>
      <linearGradient id="plate-${kind}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#E3EAF2"/>
        <stop offset="0.5" stop-color="#B7C3D3"/>
        <stop offset="1" stop-color="#8FA0B6"/>
      </linearGradient>
      <clipPath id="clip-${kind}"><rect x="16" y="30" width="268" height="74" rx="2"/></clipPath>
      <filter id="blur-${kind}"><feGaussianBlur stdDeviation="${kind === 'air' ? 2.4 : kind === 'interrupted' ? 1.8 : 0.6}"/></filter>
    </defs>
    <rect width="300" height="132" fill="#0b111c"/>
    <g clip-path="url(#clip-${kind})">
      <rect x="16" y="30" width="268" height="74" fill="url(#plate-${kind})"/>
      ${lam}
      <path d="${wavePath(hamonY, s.hamon === 'needle' ? 5.5 : s.hamon === 'broad' ? 4 : 2.6, 2.1, 0.6)}" fill="none" stroke="rgba(255,255,255,${s.alpha})" stroke-width="${kind === 'air' ? 2.6 : 1.5}" filter="url(#blur-${kind})"/>
      <path d="${wavePath(hamonY + 3.2, 1.8, 2.4, 1.1)}" fill="none" stroke="rgba(11,15,26,0.35)" stroke-width="0.9"/>
      <path d="${wavePath(38, 1.2, 1.6, 2)}" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="1"/>
    </g>
    <rect x="16" y="30" width="268" height="74" rx="2" fill="none" stroke="rgba(11,15,26,0.45)"/>
    <text x="16" y="120" font-family="Commit Mono, monospace" font-size="9" fill="#66758c">${s.note.toUpperCase()}</text>
  </svg>`;
}

$$('[data-swatch]').forEach((el) => { el.innerHTML = swatch(el.dataset.swatch); });

const track = $('[data-track]');
const dotHost = $('[data-qdots]');
const cards = $$('.qcard', track);

cards.forEach((card, i) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('aria-current', i === 0 ? 'true' : 'false');
  btn.setAttribute('aria-label', `Show ${$('h3', card).textContent}`);
  btn.addEventListener('click', () => goTo(i));
  dotHost.appendChild(btn);
});
const dots = Array.from(dotHost.children);

function currentIndex() {
  const x = track.scrollLeft;
  let best = 0;
  let bestD = Infinity;
  cards.forEach((c, i) => {
    const d = Math.abs(c.offsetLeft - track.offsetLeft - x - (i === 0 ? 0 : 0));
    if (d < bestD) { bestD = d; best = i; }
  });
  return best;
}

function goTo(i) {
  const idx = clamp(i, 0, cards.length - 1);
  track.scrollTo({ left: cards[idx].offsetLeft - track.offsetLeft, behavior: reduced ? 'auto' : 'smooth' });
  dots.forEach((d, k) => d.setAttribute('aria-current', k === idx ? 'true' : 'false'));
}

track.addEventListener('scroll', () => {
  const idx = currentIndex();
  dots.forEach((d, k) => d.setAttribute('aria-current', k === idx ? 'true' : 'false'));
}, { passive: true });

$('[data-qprev]').addEventListener('click', () => goTo(currentIndex() - 1));
$('[data-qnext]').addEventListener('click', () => goTo(currentIndex() + 1));

track.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { e.preventDefault(); goTo(currentIndex() + 1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(currentIndex() - 1); }
});

/* sanitise hash so the page lands at the top on load */
if (location.hash === '#') history.replaceState(null, '', location.pathname);
