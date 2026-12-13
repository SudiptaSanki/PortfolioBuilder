/* Vireo Botanicals — climate: the 288-cell canopy matrix, the ASCII spore
   plume, the felt warden and the field-note carousel. */

import { bootSite, toast, sound, reduceMotion } from './site.js';
import { specimenSVG } from './art.js';
import { BIOMES, SPOTLIGHTS } from './data.js';

bootSite();

/* ================================================================ heat map == */
const heat = document.querySelector('[data-heat]');
const HOURS = 24;

const TEMP_STOPS = [
  [18, [214, 238, 227]],
  [21, [163, 214, 186]],
  [24, [124, 196, 140]],
  [26, [217, 255, 51]],
  [28.5, [255, 176, 58]],
  [31, [255, 77, 46]],
];
const RH_STOPS = [
  [24, [255, 77, 46]],
  [40, [255, 176, 58]],
  [58, [217, 255, 51]],
  [72, [124, 196, 140]],
  [86, [44, 132, 85]],
  [95, [14, 59, 44]],
];

const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgb = (c) => `rgb(${c[0]},${c[1]},${c[2]})`;
function scale(stops, value) {
  if (value <= stops[0][0]) return rgb(stops[0][1]);
  for (let i = 1; i < stops.length; i++) {
    if (value <= stops[i][0]) {
      const [v0, c0] = stops[i - 1];
      const [v1, c1] = stops[i];
      return rgb(mix(c0, c1, (value - v0) / (v1 - v0)));
    }
  }
  return rgb(stops[stops.length - 1][1]);
}

/* deterministic pseudo-noise so every load is the same day */
const seeded = (x, y) => {
  const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return s - Math.floor(s);
};

function tempAt(biome, hour) {
  const h = hour + 0.5;
  const base = biome.base + biome.swing * Math.sin(((h - 9) / 24) * Math.PI * 2);
  return base + (seeded(biome.code.charCodeAt(0), hour) - 0.5) * 0.9;
}
function rhAt(biome, hour, temp) {
  const rh = biome.rh - (temp - biome.base) * 3.6 + (seeded(hour, biome.code.length) - 0.5) * 3;
  return Math.max(18, Math.min(98, rh));
}

let metric = 'temp';
let cells = [];

function buildHeat() {
  heat.innerHTML = '';
  cells = [];
  const corner = document.createElement('div');
  corner.className = 'hh';
  corner.textContent = 'BENCH';
  corner.style.textAlign = 'left';
  heat.appendChild(corner);
  for (let h = 0; h < HOURS; h++) {
    const d = document.createElement('div');
    d.className = 'hh';
    d.textContent = h % 3 === 0 ? String(h).padStart(2, '0') : '';
    heat.appendChild(d);
  }
  BIOMES.forEach((biome) => {
    const label = document.createElement('div');
    label.className = 'hl';
    label.innerHTML = `<b>${biome.code}</b>${biome.name}`;
    heat.appendChild(label);
    for (let h = 0; h < HOURS; h++) {
      const t = tempAt(biome, h);
      const rh = rhAt(biome, h, t);
      const cell = document.createElement('div');
      cell.className = 'hc';
      cell.tabIndex = 0;
      cell.setAttribute('role', 'gridcell');
      cell.dataset.t = t.toFixed(1);
      cell.dataset.rh = Math.round(rh);
      cell.dataset.bench = biome.name;
      cell.dataset.hour = String(h).padStart(2, '0') + ':00';
      cell.setAttribute('aria-label', `${biome.name} at ${cell.dataset.hour}: ${t.toFixed(1)} degrees, ${Math.round(rh)} percent humidity`);
      cell.dataset.tip = `${biome.name} · ${cell.dataset.hour} — ${t.toFixed(1)}°C / ${Math.round(rh)}% RH`;
      cell.style.background = metric === 'temp' ? scale(TEMP_STOPS, t) : scale(RH_STOPS, rh);
      cell.addEventListener('mouseenter', () => setProbe(cell));
      cell.addEventListener('focus', () => setProbe(cell));
      heat.appendChild(cell);
      cells.push(cell);
    }
  });
  setProbe(cells.find((c) => c.dataset.bench === 'Moss wall' && c.dataset.hour === '14:00') || cells[0]);
}

const probe = document.querySelector('[data-probe]');
function setProbe(cell) {
  if (!cell || !probe) return;
  probe.innerHTML = `<span class="probe-tag">Probe · ${cell.dataset.bench}</span>
    <b>${cell.dataset.bench} · ${cell.dataset.hour}</b>
    <span>${cell.dataset.t}°C · ${cell.dataset.rh}% RH</span>`;
}

const legendBar = document.querySelector('[data-legend-bar]');
const legMin = document.querySelector('[data-leg-min]');
const legMid = document.querySelector('[data-leg-mid]');
const legMax = document.querySelector('[data-leg-max]');
const legUnit = document.querySelector('[data-leg-unit]');
const metricBtns = Array.from(document.querySelectorAll('[data-metric]'));

function paintMetric() {
  cells.forEach((cell) => {
    const t = Number(cell.dataset.t);
    const rh = Number(cell.dataset.rh);
    cell.style.background = metric === 'temp' ? scale(TEMP_STOPS, t) : scale(RH_STOPS, rh);
  });
  if (metric === 'temp') {
    legendBar.style.background = 'linear-gradient(90deg, #D6EEE3, #A3D6BA, #7CC48C, #D9FF33, #FFB03A, #FF4D2E)';
    legMin.textContent = '18°'; legMid.textContent = '24°'; legMax.textContent = '31°';
    legUnit.textContent = 'Canopy temperature, °C';
  } else {
    legendBar.style.background = 'linear-gradient(90deg, #FF4D2E, #FFB03A, #D9FF33, #7CC48C, #2C8455, #0E3B2C)';
    legMin.textContent = '24%'; legMid.textContent = '58%'; legMax.textContent = '95%';
    legUnit.textContent = 'Relative humidity, %';
  }
  metricBtns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.metric === metric ? 'true' : 'false'));
}

metricBtns.forEach((b) => {
  b.addEventListener('click', () => {
    metric = b.dataset.metric;
    paintMetric();
  });
});

buildHeat();
paintMetric();

/* ============================================================== ASCII field == */
const asciiSection = document.querySelector('[data-ascii]');
const asciiCanvas = document.querySelector('[data-ascii-canvas]');
if (asciiCanvas) {
  const ctx = asciiCanvas.getContext('2d');
  const RAMP = ['·', ':', ';', '+', '=', 'x', 'X', '#', '@'];
  let cols = 0;
  let rows = 0;
  let cw = 9;
  let ch = 15;
  let seed = 3.7;
  let progress = 0;
  const still = reduceMotion();

  const size = () => {
    const r = asciiCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    asciiCanvas.width = Math.round(r.width * dpr);
    asciiCanvas.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cw = r.width < 560 ? 7.2 : 9;
    ch = r.width < 560 ? 12 : 15;
    cols = Math.max(20, Math.floor(r.width / cw));
    rows = Math.max(10, Math.floor(r.height / ch));
  };

  const densityAt = (x, y, t) => {
    const xf = x / (cols - 1);
    const yf = y / (rows - 1); /* 0 top, 1 bottom */
    const centre = (1 - yf) * 0.78 + 0.06 + Math.sin(yf * 6 + t * 0.25 + seed) * 0.06;
    const spread = 0.02 + yf * 0.05;
    const core = Math.exp(-Math.pow(xf - centre, 2) / spread);
    const fall = Math.pow(1 - yf, 0.45);
    const grain = seeded(x * 1.7 + seed, y * 0.9) * 0.5 + 0.5;
    return Math.min(1, core * fall * (0.55 + grain * 0.7));
  };

  const draw = (t) => {
    const w = asciiCanvas.width / (Math.min(window.devicePixelRatio || 1, 2));
    const h = asciiCanvas.height / (Math.min(window.devicePixelRatio || 1, 2));
    ctx.clearRect(0, 0, w, h);
    ctx.font = `${Math.round(ch * 0.82)}px "Commit Mono", ui-monospace, monospace`;
    ctx.textBaseline = 'top';
    const revealCols = progress * cols * 1.08;
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        if (x > revealCols) continue;
        const d = densityAt(x, y, t);
        if (d < 0.1) continue;
        const glyph = RAMP[Math.min(RAMP.length - 1, Math.floor(d * RAMP.length))];
        const flicker = 0.75 + 0.25 * Math.sin(t * 1.6 + x * 0.7 + y * 0.4);
        ctx.fillStyle = `rgba(217,255,51,${(0.18 + d * 0.72) * flicker})`;
        ctx.fillText(glyph, x * cw, y * ch);
      }
    }
    /* a thin coral baseline where the plate sits */
    ctx.fillStyle = 'rgba(255,77,46,.5)';
    ctx.fillRect(0, h - 2, w * progress, 1);
  };

  let raf = 0;
  let visible = false;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    if (!visible) return;
    draw(performance.now() / 1000);
  };

  const paintProgress = () => {
    const r = asciiSection.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (window.innerHeight * 0.86 - r.top) / (r.height * 0.72)));
    progress = p;
    const out = asciiSection.querySelector('[data-ascii-progress]');
    if (out) out.textContent = `Revealed ${Math.round(p * 100)}%`;
    if (still) draw(0);
  };

  new ResizeObserver(() => { size(); draw(performance.now() / 1000); }).observe(asciiCanvas);
  size();
  paintProgress();
  new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { threshold: 0.02 }).observe(asciiSection);
  window.addEventListener('scroll', paintProgress, { passive: true });
  window.addEventListener('resize', paintProgress);
  if (!still) loop(); else draw(0);

  /* re-seed */
  document.querySelector('[data-reseed]')?.addEventListener('click', () => {
    seed = Math.random() * 40;
    progress = 0;
    paintProgress();
    toast('SPORE FIELD', 'New seed, same nine-day plume. The wet room does not read the counter.');
    sound.chime(4);
  });

  /* counts drift */
  const drift = () => {
    const c = document.querySelector('[data-counts]');
    const d = document.querySelector('[data-density]');
    if (c) c.textContent = Math.round(1020 + Math.random() * 260).toLocaleString('en-IN');
    if (d) d.textContent = (0.56 + Math.random() * 0.14).toFixed(2);
  };
  setInterval(drift, 3200);
}

/* ===================================================================== owl == */
const owlStage = document.querySelector('[data-gaze]');
const owl = document.querySelector('.owl');
if (owlStage && owl) {
  const pupils = Array.from(owl.querySelectorAll('[data-pupil]'));
  const eyes = [
    { el: pupils[0], cx: 120, cy: 124 },
    { el: pupils[1], cx: 200, cy: 124 },
  ];
  const svg = owl;
  let hovering = false;

  const move = (e) => {
    const m = svg.getScreenCTM();
    if (!m) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const local = pt.matrixTransform(m.inverse());
    eyes.forEach(({ el, cx, cy }) => {
      const dx = local.x - cx;
      const dy = local.y - cy;
      const len = Math.hypot(dx, dy) || 1;
      const max = 9;
      const k = Math.min(1, len / 70);
      el.style.transform = `translate(${(dx / len) * max * k}px, ${(dy / len) * max * k}px)`;
    });
  };

  owlStage.addEventListener('pointermove', (e) => { hovering = true; move(e); });
  owlStage.addEventListener('pointerleave', () => {
    hovering = false;
    pupils.forEach((p) => { p.style.transform = 'translate(0px, 0px)'; });
  });

  if (!reduceMotion()) {
    setInterval(() => {
      if (!owl.isConnected) return;
      owl.classList.add('is-blinking');
      setTimeout(() => owl.classList.remove('is-blinking'), 120);
    }, 4600);
  }

  owlStage.addEventListener('click', () => {
    owl.classList.remove('is-hooting');
    void owl.offsetWidth;
    owl.classList.add('is-hooting');
    sound.chime(1);
    toast('THE WARDEN', 'Two hoots, logged at 16:04. She has no other duties.');
    const hint = document.querySelector('[data-gaze-hint]');
    if (hint) hint.textContent = 'Hooted. She will remember this.';
  });
}

/* ================================================================ carousel == */
const track = document.querySelector('[data-track]');
const dotsEl = document.querySelector('[data-dots]');
const carousel = document.querySelector('[data-carousel]');
const ART = ['treefern', 'cushionmoss', 'sheetmoss', 'coral', 'treefern'];
let carIndex = 0;

if (track && SPOTLIGHTS.length) {
  track.innerHTML = SPOTLIGHTS.map((s, i) => `
    <article class="car-slide" role="tabpanel" aria-roledescription="slide" aria-label="${i + 1} of ${SPOTLIGHTS.length}" aria-hidden="${i === 0 ? 'false' : 'true'}">
      <div class="car-copy">
        <span class="car-tag">${s.tag}</span>
        <h3>${s.title}</h3>
        <p>${s.body}</p>
        <span class="car-index">${String(i + 1).padStart(2, '0')} / ${String(SPOTLIGHTS.length).padStart(2, '0')}</span>
      </div>
      <div class="car-art" aria-hidden="true">${specimenSVG(ART[i % ART.length])}</div>
    </article>`).join('');

  dotsEl.innerHTML = SPOTLIGHTS.map((s, i) => `
    <button type="button" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" aria-label="${s.title}" data-dot="${i}"></button>`).join('')
    + `<span data-dot-count>01 / ${String(SPOTLIGHTS.length).padStart(2, '0')}</span>`;

  const slides = Array.from(track.children);
  const dots = Array.from(dotsEl.querySelectorAll('[data-dot]'));

  const go = (i, announce = true) => {
    carIndex = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${carIndex * 100}%)`;
    slides.forEach((s, k) => s.setAttribute('aria-hidden', k === carIndex ? 'false' : 'true'));
    dots.forEach((d, k) => d.setAttribute('aria-selected', k === carIndex ? 'true' : 'false'));
    const counter = dotsEl.querySelector('[data-dot-count]');
    if (counter) counter.textContent = `${String(carIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    if (announce) sound.chime(carIndex);
  };

  document.querySelector('[data-car-prev]')?.addEventListener('click', () => go(carIndex - 1));
  document.querySelector('[data-car-next]')?.addEventListener('click', () => go(carIndex + 1));
  dots.forEach((d) => d.addEventListener('click', () => go(Number(d.dataset.dot))));

  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(carIndex + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(carIndex - 1); }
  });

  /* drag / swipe */
  let startX = null;
  let dragX = 0;
  carousel.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
    dragX = 0;
    carousel.setPointerCapture?.(e.pointerId);
  });
  carousel.addEventListener('pointermove', (e) => {
    if (startX === null) return;
    dragX = e.clientX - startX;
    track.style.transition = 'none';
    track.style.transform = `translateX(calc(-${carIndex * 100}% + ${dragX}px))`;
  });
  const endDrag = () => {
    if (startX === null) return;
    track.style.transition = '';
    if (Math.abs(dragX) > 46) go(carIndex + (dragX < 0 ? 1 : -1));
    else go(carIndex);
    startX = null;
    dragX = 0;
  };
  carousel.addEventListener('pointerup', endDrag);
  carousel.addEventListener('pointercancel', endDrag);
  carousel.addEventListener('pointerleave', () => { if (startX !== null) endDrag(); });

  go(0, false);
}
