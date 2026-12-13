/* Kestrel Rail — alpine profile map, station pins, train marker, weather canvas. */

import { STATIONS, STATION } from '../data/line.js';
import { season, reduceMotion } from './site.js';

const PAD_TOP = 68;
const PAD_BOTTOM = 26;
const X0 = 34;
const X1 = 966;
const W = 1000;
const H = 300;
const MIN_E = 412;
const MAX_E = 2100;

const t = (elev) => (elev - MIN_E) / (MAX_E - MIN_E);
const ySvg = (elev) => PAD_TOP + (1 - t(elev)) * (H - PAD_TOP - PAD_BOTTOM);
const yPct = (elev) => (ySvg(elev) / H) * 100;
const xPct = (km) => ((X0 + (km / 74) * (X1 - X0)) / W) * 100;
const xSvg = (km) => X0 + (km / 74) * (X1 - X0);

let plot, pinsWrap, tip, svg, train, activePin = null;
let trainRAF = null;
let reduced = reduceMotion;

/* ---------------------------------- SVG ---------------------------------- */
function profilePath(close) {
  let d = `M ${xSvg(STATIONS[0].km)} ${ySvg(STATIONS[0].elev)}`;
  for (let i = 1; i < STATIONS.length; i += 1) {
    d += ` L ${xSvg(STATIONS[i].km)} ${ySvg(STATIONS[i].elev)}`;
  }
  if (close) d += ` L ${X1} ${H} L ${X0} ${H} Z`;
  return d;
}

function buildSVG() {
  const snowY = ySvg(season.copy().snowline);
  const grads = `
    <defs>
      <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#10B981" stop-opacity=".30"/>
        <stop offset="55%" stop-color="#0F766E" stop-opacity=".13"/>
        <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="railStroke" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#94A3B8"/>
        <stop offset="60%" stop-color="#CBD5E1"/>
        <stop offset="100%" stop-color="#A7F3D0"/>
      </linearGradient>
      <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="6" stroke="#94A3B8" stroke-width="1" stroke-opacity=".55"/>
      </pattern>
    </defs>`;

  let grid = '';
  for (let e = 500; e < 2100; e += 400) {
    grid += `<line x1="0" y1="${ySvg(e).toFixed(1)}" x2="${W}" y2="${ySvg(e).toFixed(1)}" stroke="#F1F5F9" stroke-opacity=".055" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
  }
  for (let km = 10; km < 74; km += 10) {
    grid += `<line x1="${xSvg(km).toFixed(1)}" y1="${PAD_TOP - 6}" x2="${xSvg(km).toFixed(1)}" y2="${H - PAD_BOTTOM + 6}" stroke="#F1F5F9" stroke-opacity=".05" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
  }
  grid += `<line x1="${X0}" y1="${H - PAD_BOTTOM}" x2="${X1}" y2="${H - PAD_BOTTOM}" stroke="#F1F5F9" stroke-opacity=".12" stroke-width="1" vector-effect="non-scaling-stroke"/>`;

  // tunnels drawn as hatched bands just beneath the profile
  const tunnels = [[41.4, 43.2], [62.6, 64.0], [71.0, 73.4]];
  let hatch = '';
  tunnels.forEach(([a, b]) => {
    const ya = ySvg(elevAt(a)) + 3;
    const yb = ySvg(elevAt(b)) + 3;
    hatch += `<path d="M ${xSvg(a)} ${ya} L ${xSvg(b)} ${yb}" stroke="url(#hatch)" stroke-width="9" fill="none" vector-effect="non-scaling-stroke" opacity=".8"/>`;
  });

  svg.innerHTML = `${grads}
    ${grid}
    <path d="${profilePath(true)}" fill="url(#areaFill)"/>
    <path d="${profilePath(false)}" fill="none" stroke="url(#railStroke)" stroke-width="1.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    ${hatch}
    <line x1="${X0}" y1="${snowY.toFixed(1)}" x2="${X1}" y2="${snowY.toFixed(1)}" stroke="#7DD3FC" stroke-opacity=".7" stroke-width="1" stroke-dasharray="4 5" vector-effect="non-scaling-stroke"/>`;

  let snowLab = plot.querySelector('[data-snowline]');
  if (!snowLab) {
    snowLab = document.createElement('div');
    snowLab.className = 'terrain__snow';
    snowLab.dataset.snowline = '';
    snowLab.innerHTML = '<span>Snow line · <b data-snowline-val>1,400</b> m</span>';
    plot.append(snowLab);
  }
  snowLab.style.top = `${(snowY / H) * 100}%`;
  const val = snowLab.querySelector('[data-snowline-val]');
  if (val) val.textContent = season.copy().snowline.toLocaleString('en-GB');
  const legend = document.querySelector('[data-legend-snow]');
  if (legend) legend.textContent = season.copy().snowline.toLocaleString('en-GB');
}

function elevAt(km) {
  for (let i = 1; i < STATIONS.length; i += 1) {
    const a = STATIONS[i - 1];
    const b = STATIONS[i];
    if (km <= b.km) {
      const p = (km - a.km) / (b.km - a.km);
      return a.elev + p * (b.elev - a.elev);
    }
  }
  return STATIONS[STATIONS.length - 1].elev;
}

/* --------------------------------- pins ---------------------------------- */
function buildPins() {
  pinsWrap.innerHTML = STATIONS.map((s) => `
    <a class="pin pin--${s.side} ${s.major ? 'pin--major' : 'pin--minor'}"
       href="routes.html" data-st="${s.id}"
       style="left:${xPct(s.km).toFixed(2)}%;top:${yPct(s.elev).toFixed(2)}%"
       aria-label="${s.name}, ${s.elev.toLocaleString('en-GB')} metres, ${s.km.toFixed(1)} kilometres">
      <span class="pin__lab">
        <span class="pin__name">${s.name}</span>
        <span class="pin__elev">${s.elev.toLocaleString('en-GB')} m</span>
      </span>
    </a>`).join('');
}

function showTip(station, pin) {
  if (!tip || !station) return;
  tip.querySelector('[data-tip-name]').textContent = station.name;
  tip.querySelector('[data-tip-meta]').textContent = `${station.elev.toLocaleString('en-GB')} m · ${station.km.toFixed(1)} km`;
  tip.querySelector('[data-tip-note]').textContent = station.note;
  const pw = plot.clientWidth;
  const px = pin.offsetLeft;
  const py = pin.offsetTop;
  tip.hidden = false;
  const tw = tip.offsetWidth || 236;
  const left = Math.max(tw / 2 + 4, Math.min(pw - tw / 2 - 4, px));
  tip.style.left = `${left}px`;
  const below = py < 128;
  tip.style.top = `${below ? py + 22 : py - 16}px`;
  tip.classList.toggle('is-below', below);
}

function hideTip() {
  if (tip) tip.hidden = true;
}

function focusPin(stationId) {
  pinsWrap.querySelectorAll('.pin').forEach((p) => p.classList.toggle('is-on', p.dataset.st === stationId));
  if (stationId) {
    const pin = pinsWrap.querySelector(`.pin[data-st="${stationId}"]`);
    if (pin) showTip(STATION[stationId], pin);
  } else {
    hideTip();
  }
}

/* --------------------------------- train --------------------------------- */
function placeTrain(progress) {
  if (!train) return;
  const km = 1.5 + ((74 - 3) * progress);
  let seg = STATIONS[1];
  for (let i = 1; i < STATIONS.length; i += 1) {
    if (km <= STATIONS[i].km) { seg = STATIONS[i]; break; }
  }
  train.style.left = `${xPct(km).toFixed(2)}%`;
  train.style.top = `${yPct(elevAt(km)).toFixed(2)}%`;
}

function runTrain() {
  if (reduced) { placeTrain(0.62); return; }
  const startT = performance.now();
  const loop = (now) => {
    const p = ((now - startT) / 54000) % 1;
    placeTrain(p);
    trainRAF = requestAnimationFrame(loop);
  };
  trainRAF = requestAnimationFrame(loop);
}

/* -------------------------------- weather -------------------------------- */
function initWeather() {
  const canvas = document.querySelector('[data-wx]');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0, h = 0;
  let flakes = [];
  let stars = [];
  let raf = null;

  const size = () => {
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const seed = () => {
    flakes = [];
    stars = [];
    const n = Math.round((w * h) / 14000);
    for (let i = 0; i < Math.min(190, n); i += 1) {
      flakes.push({ x: Math.random() * w, y: Math.random() * h, r: 0.6 + Math.random() * 1.7, vy: 0.22 + Math.random() * 0.75, vx: -0.12 + Math.random() * 0.5, a: 0.18 + Math.random() * 0.55 });
    }
    for (let i = 0; i < 150; i += 1) {
      stars.push({ x: Math.random() * w, y: Math.random() * h * 0.85, r: 0.35 + Math.random() * 1.15, p: Math.random() * Math.PI * 2, s: 0.6 + Math.random() * 1.8 });
    }
  };

  const drawBlizzard = () => {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      ctx.beginPath();
      ctx.fillStyle = `rgba(241,245,249,${f.a})`;
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      f.y += f.vy;
      f.x += f.vx;
      if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
      if (f.x > w + 4) f.x = -4;
      if (f.x < -4) f.x = w + 4;
    }
  };

  const drawStars = (now) => {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      const tw = 0.42 + 0.58 * Math.abs(Math.sin(s.p + now / (1700 / s.s)));
      ctx.beginPath();
      ctx.fillStyle = `rgba(241,245,249,${(0.55 * tw).toFixed(3)})`;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const loop = (now) => {
    if (season.current === 'blizzard') drawBlizzard();
    else drawStars(now);
    raf = requestAnimationFrame(loop);
  };

  const start = () => {
    size(); seed();
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    if (reduced) {
      ctx.clearRect(0, 0, w, h);
      if (season.current === 'blizzard') { drawBlizzard(); } else { drawStars(0); }
      return;
    }
    raf = requestAnimationFrame(loop);
  };

  start();
  window.addEventListener('resize', () => { size(); seed(); });
  window.addEventListener('kestrel:season', start);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && raf) { cancelAnimationFrame(raf); raf = null; }
    else if (!document.hidden && !raf && !reduced) raf = requestAnimationFrame(loop);
  });
}

/* --------------------------------- init ---------------------------------- */
export function initTerrain() {
  plot = document.querySelector('[data-terrain-plot]');
  svg = document.querySelector('[data-terrain-svg]');
  pinsWrap = document.querySelector('[data-terrain-pins]');
  tip = document.querySelector('[data-terrain-tip]');
  train = document.querySelector('[data-train]');
  if (!plot || !svg || !pinsWrap) return;

  buildSVG();
  buildPins();
  runTrain();
  initWeather();

  pinsWrap.addEventListener('mouseover', (e) => {
    const pin = e.target.closest('.pin');
    if (!pin) return;
    focusPin(pin.dataset.st);
    window.dispatchEvent(new CustomEvent('kestrel:pinfocus', { detail: { stationId: pin.dataset.st } }));
  });
  pinsWrap.addEventListener('mouseout', (e) => {
    const pin = e.target.closest('.pin');
    if (pin && !pin.contains(e.relatedTarget)) {
      focusPin(null);
      window.dispatchEvent(new CustomEvent('kestrel:pinfocus', { detail: { stationId: null } }));
    }
  });
  pinsWrap.addEventListener('focusin', (e) => {
    const pin = e.target.closest('.pin');
    if (!pin) return;
    focusPin(pin.dataset.st);
    window.dispatchEvent(new CustomEvent('kestrel:pinfocus', { detail: { stationId: pin.dataset.st } }));
  });
  pinsWrap.addEventListener('focusout', () => {
    focusPin(null);
    window.dispatchEvent(new CustomEvent('kestrel:pinfocus', { detail: { stationId: null } }));
  });

  window.addEventListener('kestrel:stationfocus', (e) => {
    focusPin(e.detail.stationId);
  });

  window.addEventListener('kestrel:season', () => {
    buildSVG();
    hideTip();
  });

  new ResizeObserver(() => hideTip()).observe(plot);

  const cue = document.querySelector('[data-wx-line]');
  if (cue) cue.title = 'Weather feed · station telemetry';
}
