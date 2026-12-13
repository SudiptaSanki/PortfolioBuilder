/* Kestrel Rail — telemetry: heat field, ASCII traction, badge eyes, dining carousel. */

import { STATIONS, DISHES } from '../data/line.js';
import { toast, fmtHM, reduceMotion, season } from './site.js';

/* --------------------------------- helpers -------------------------------- */
const rng = (seed) => {
  let a = seed >>> 0;
  return () => {
    a += 0x6D2B79F5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const mix = (a, b, t) => Math.round(a + (b - a) * t);
const colorAt = (stops, v) => {
  const t = Math.min(1, Math.max(0, v));
  for (let i = 1; i < stops.length; i += 1) {
    if (t <= stops[i][0]) {
      const [p0, c0] = stops[i - 1];
      const [p1, c1] = stops[i];
      const k = (t - p0) / (p1 - p0 || 1);
      return `rgb(${mix(c0[0], c1[0], k)},${mix(c0[1], c1[1], k)},${mix(c0[2], c1[2], k)})`;
    }
  }
  const c = stops[stops.length - 1][1];
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

const SNOW_STOPS = [[0, [15, 23, 42]], [0.28, [30, 78, 107]], [0.62, [125, 211, 252]], [1, [234, 246, 255]]];
const WIND_STOPS = [[0, [14, 26, 44]], [0.34, [14, 116, 144]], [0.72, [16, 185, 129]], [1, [245, 158, 11]]];

/* ---------------------------------- heat ---------------------------------- */
let field = 'snow';
let sweep = 0;
let heatData = [];

function buildHeat() {
  const order = [...STATIONS].reverse(); // summit first
  const seedBase = field === 'snow' ? 77 : 913;
  const r = rng(seedBase + sweep * 37 + (season.current === 'starlight' ? 5 : 0));
  const clear = season.current === 'starlight';
  heatData = order.map((s, si) => {
    const hours = Array.from({ length: 24 }, (_, h) => {
      const elevK = (s.elev - 400) / 1700;
      if (field === 'snow') {
        const storm = (h >= 1 && h <= 7) ? 1 : 0;
        let v = 28 + elevK * 120 + r() * 34 + storm * 26 + (s.id === 'wol' ? 16 : 0);
        if (clear) v *= 0.78;
        return Math.round(Math.min(210, Math.max(6, v)));
      }
      const exposed = ['sil', 'ksp', 'hgr', 'ros'].includes(s.id) ? 22 : 0;
      let v = 8 + elevK * 44 + exposed + r() * 26 + ((h >= 18 || h <= 3) ? 12 : 0);
      if (clear) v *= 0.55;
      return Math.round(Math.min(98, Math.max(4, v)));
    });
    const kind = si % 5 === 0 ? 'ridge' : si % 3 === 0 ? 'stake' : 'platform';
    return { station: s, hours, kind };
  });
}

function renderHeat() {
  const grid = document.querySelector('[data-heat]');
  if (!grid) return;
  const clear = season.current === 'starlight';
  const isSnow = field === 'snow';
  const all = heatData.flatMap((row) => row.hours);
  const lo = Math.min(...all);
  const hi = Math.max(...all);
  const stops = isSnow ? SNOW_STOPS : WIND_STOPS;

  grid.innerHTML = heatData.map((row) => row.hours.map((v, h) => {
    const color = colorAt(stops, (v - lo) / (hi - lo || 1));
    return `<span class="heat__cell" style="--c:${color}" data-st="${row.station.id}" data-h="${h}" data-v="${v}" role="presentation"></span>`;
  }).join('')).join('');

  // labels
  const labels = document.querySelector('[data-heat-stations]');
  labels.innerHTML = heatData.map((row) => `<span>${row.station.name}<b>${row.station.elev.toLocaleString('en-GB')}</b></span>`).join('');

  const hours = document.querySelector('[data-heat-hours]');
  hours.innerHTML = Array.from({ length: 24 }, (_, h) => `<span>${h % 3 === 0 ? String(h).padStart(2, '0') : ''}</span>`).join('');

  // unit + legend
  document.querySelector('[data-heat-unit]').textContent = isSnow ? 'Snow depth · cm' : 'Wind field · km/h';
  document.querySelector('[data-legend-min]').textContent = isSnow ? '0' : '0';
  document.querySelector('[data-legend-max]').textContent = isSnow ? '210 cm' : '98 km/h';
  document.querySelector('[data-ramp]').style.background = isSnow
    ? 'linear-gradient(90deg,#0f172a,#1e4b63,#7dd3fc,#eaf6ff)'
    : 'linear-gradient(90deg,#0e1a2c,#0e7490,#10b981,#f59e0b)';

  // peak
  let best = { v: -1 };
  heatData.forEach((row) => row.hours.forEach((v, h) => { if (v > best.v) best = { v, h, st: row.station }; }));
  const peakCell = grid.querySelector(`[data-st="${best.st.id}"][data-h="${best.h}"]`);
  if (peakCell) peakCell.classList.add('is-peak');
  const peakEl = document.querySelector('[data-heat-peak]');
  if (peakEl) peakEl.textContent = `Peak · ${best.st.name} ${best.v} ${isSnow ? 'cm' : 'km/h'} at ${String(best.h).padStart(2, '0')}:00${clear ? ' · clear window' : ''}`;

  grid.setAttribute('aria-label', isSnow
    ? `Hourly snow depth by station. Highest ${best.v} centimetres at ${best.st.name}, ${best.h}:00.`
    : `Hourly wind speed by station. Highest ${best.v} kilometres per hour at ${best.st.name}, ${best.h}:00.`);
}

function initHeat() {
  const grid = document.querySelector('[data-heat]');
  if (!grid) return;
  buildHeat();
  renderHeat();

  const tip = document.querySelector('[data-heat-tip]');
  let hovered = null;

  const showTip = (cell, x, y) => {
    const row = heatData.find((r) => r.station.id === cell.dataset.st);
    if (!row) return;
    tip.querySelector('[data-tip-station]').textContent = row.station.name;
    tip.querySelector('[data-tip-value]').textContent = `${cell.dataset.v} ${field === 'snow' ? 'cm' : 'km/h'}`;
    tip.querySelector('[data-tip-time]').textContent = `${String(cell.dataset.h).padStart(2, '0')}:00 · ${row.kind}`;
    tip.hidden = false;
    const w = 170, h = 78;
    const left = Math.min(window.innerWidth - w - 10, x + 14);
    const top = Math.max(10, Math.min(window.innerHeight - h - 10, y - h - 10));
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
  };

  grid.addEventListener('pointermove', (e) => {
    const cell = e.target.closest('.heat__cell');
    if (!cell) return;
    hovered = cell;
    showTip(cell, e.clientX, e.clientY);
  });
  grid.addEventListener('pointerleave', () => { tip.hidden = true; hovered = null; });
  grid.addEventListener('click', (e) => {
    const cell = e.target.closest('.heat__cell');
    if (cell) showTip(cell, e.clientX, e.clientY);
  });
  window.addEventListener('scroll', () => { if (hovered) { tip.hidden = true; hovered = null; } }, { passive: true });

  document.querySelectorAll('[data-field]').forEach((b) => {
    b.addEventListener('click', () => {
      if (b.dataset.field === field) return;
      field = b.dataset.field;
      document.querySelectorAll('[data-field]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.field === field)));
      buildHeat();
      renderHeat();
    });
  });

  const sweepBtn = document.querySelector('[data-sweep-btn]');
  sweepBtn.addEventListener('click', () => {
    sweep += 1;
    buildHeat();
    renderHeat();
    const now = new Date();
    document.querySelector('[data-sweep]').textContent = fmtHM(now);
    toast(`Sweep complete · <b>312 sensors</b> · 13 stations read at ${fmtHM(now)}.`, { label: 'Station network', icon: 'check' });
  });

  window.addEventListener('kestrel:season', () => {
    buildHeat();
    renderHeat();
    tip.hidden = true;
  });

  // popover
  const popBtn = document.querySelector('[data-pop-btn]');
  const pop = document.querySelector('[data-pop]');
  const setPop = (open) => {
    pop.hidden = !open;
    popBtn.setAttribute('aria-expanded', String(open));
  };
  popBtn.addEventListener('click', (e) => { e.stopPropagation(); setPop(pop.hidden); });
  document.addEventListener('click', (e) => {
    if (!pop.hidden && !pop.contains(e.target) && !popBtn.contains(e.target)) setPop(false);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pop.hidden) { setPop(false); popBtn.focus(); } });
}

/* ---------------------------------- ASCII --------------------------------- */
function power(t) {
  if (t <= 0) return 0;
  const peak = 0.92;
  if (t <= peak) return 3240 * Math.pow(Math.sin((t / peak) * Math.PI / 2), 1.18);
  return 3240 - (t - peak) * 900;
}

function initAscii() {
  const panel = document.querySelector('[data-ascii]');
  const pre = document.querySelector('[data-ascii-pre]');
  if (!panel || !pre) return;

  const ROWS = 15;
  let cols = 120;
  let progress = 0;
  let raf = null;
  let started = false;

  const measure = () => {
    const w = pre.clientWidth || panel.clientWidth - 80;
    const fs = parseFloat(getComputedStyle(pre).fontSize) || 10;
    cols = Math.max(48, Math.min(150, Math.floor(w / (fs * 0.62))));
  };

  const frame = (n) => {
    const lines = [];
    const filled = Math.round(progress * cols);
    const f = (x) => power(x / cols);
    for (let r = 0; r < ROWS; r += 1) {
      let line = '';
      for (let c = 0; c < cols; c += 1) {
        if (c >= filled) { line += ' '; continue; }
        const p = f(c);
        const y = Math.round((1 - p / 3240) * (ROWS - 1));
        if (r === y) line += '█';
        else if (r > y) line += '░';
        else if (r % 4 === 2 && c % 10 === 0) line += '·';
        else line += ' ';
      }
      lines.push(line.replace(/\s+$/, ''));
    }
    pre.textContent = lines.join('\n');

    const idx = Math.max(1, filled);
    const t = idx / cols;
    const kw = Math.round(power(t));
    const rpm = Math.round(t * 2000);
    const kwEl = document.querySelector('[data-ascii-kw]');
    const rpmEl = document.querySelector('[data-ascii-rpm]');
    if (kwEl) kwEl.textContent = kw.toLocaleString('en-GB');
    if (rpmEl) rpmEl.textContent = rpm.toLocaleString('en-GB');
  };

  const animate = () => {
    if (raf) cancelAnimationFrame(raf);
    if (reduceMotion) { progress = 1; frame(); return; }
    const t0 = performance.now();
    const dur = 1600;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      progress = p < 1 ? p * p * (3 - 2 * p) : 1;
      frame();
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };

  measure();
  progress = 0;
  frame();

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting && !started) { started = true; animate(); io.disconnect(); }
    });
  }, { threshold: 0.35 });
  io.observe(panel);

  document.querySelector('[data-replay]').addEventListener('click', () => { started = true; animate(); });

  let rt = null;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { measure(); frame(); }, 180);
  });
}

/* ----------------------------------- eyes --------------------------------- */
function initEyes() {
  const section = document.querySelector('[data-eyes]');
  if (!section) return;
  const pupils = [...section.querySelectorAll('[data-pupil]')];
  const eyes = [...section.querySelectorAll('[data-eye]')];
  if (!pupils.length) return;

  if (reduceMotion) {
    pupils.forEach((p) => { p.style.transform = 'translate(2px, 2px)'; });
    return;
  }

  let raf = null;
  let target = { x: 0, y: 0 };
  const current = pupils.map(() => ({ x: 0, y: 0 }));

  const onMove = (e) => {
    const badge = section.querySelector('.badge').getBoundingClientRect();
    const cx = badge.left + badge.width / 2;
    const cy = badge.top + badge.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const d = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, d / 260);
    target = { x: (dx / d) * 7 * k, y: (dy / d) * 6 * k };
    if (!raf) raf = requestAnimationFrame(loop);
  };

  const loop = () => {
    let moving = false;
    pupils.forEach((p, i) => {
      const c = current[i];
      c.x += (target.x - c.x) * 0.18;
      c.y += (target.y - c.y) * 0.18;
      p.style.transform = `translate(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px)`;
      if (Math.abs(target.x - c.x) > 0.1 || Math.abs(target.y - c.y) > 0.1) moving = true;
    });
    raf = moving ? requestAnimationFrame(loop) : null;
  };

  section.addEventListener('pointermove', onMove);
  section.addEventListener('pointerleave', () => { target = { x: 0, y: 0 }; if (!raf) raf = requestAnimationFrame(loop); });

  const blink = () => {
    eyes.forEach((eye) => eye.classList.add('is-blink'));
    setTimeout(() => eyes.forEach((eye) => eye.classList.remove('is-blink')), 130);
    setTimeout(blink, 3600 + Math.random() * 3800);
  };
  setTimeout(blink, 2600);
}

/* --------------------------------- carousel -------------------------------- */
function initCarousel() {
  const root = document.querySelector('[data-car]');
  if (!root) return;
  const track = root.querySelector('[data-car-track]');
  const dots = root.querySelector('[data-car-dots]');
  const idxLabel = root.querySelector('[data-car-idx]');
  const viewport = root.querySelector('.car__viewport');

  const tints = [
    ['#FDE68A', '#D97706'],
    ['#A7F3D0', '#047857'],
    ['#CBD5E1', '#64748B'],
    ['#E2E8F0', '#B45309'],
    ['#FDE68A', '#F59E0B'],
  ];

  track.innerHTML = DISHES.map((d, i) => `
    <article class="slide" data-i="${i}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${DISHES.length}: ${d.n}">
      <div class="plate-wrap">
        <div class="plate" style="--p1:${tints[i][0]};--p2:${tints[i][1]}"></div>
        <span class="plate__no mono">PLATE ${String(i + 1).padStart(2, '0')}</span>
      </div>
      <div class="slide__body">
        <div class="slide__top"><span class="pill">${d.course}</span><span class="slide__course mono">${d.car}</span></div>
        <h3>${d.n}</h3>
        <p class="slide__line">${d.line}</p>
        <dl class="slide__meta">
          <div><dt>Served</dt><dd>${d.serve}</dd></div>
          <div><dt>Car</dt><dd>No. 07</dd></div>
          <div><dt>Seats</dt><dd>2 – 4</dd></div>
        </dl>
      </div>
    </article>`).join('');

  dots.innerHTML = DISHES.map((d, i) => `<button class="car__dot" type="button" role="tab" data-dot="${i}" aria-selected="${i === 0}" aria-label="${d.n}"></button>`).join('');

  let index = 0;
  let drag = null;

  const paint = (animate = true) => {
    track.classList.toggle('no-anim', !animate);
    track.style.transform = `translateX(-${index * 100}%)`;
    idxLabel.textContent = `${String(index + 1).padStart(2, '0')} / ${String(DISHES.length).padStart(2, '0')}`;
    dots.querySelectorAll('.car__dot').forEach((d, i) => d.setAttribute('aria-selected', String(i === index)));
    if (!animate) requestAnimationFrame(() => track.classList.remove('no-anim'));
  };

  const go = (n, animate = true) => {
    index = (n + DISHES.length) % DISHES.length;
    paint(animate);
  };

  root.querySelector('[data-car-prev]').addEventListener('click', () => go(index - 1));
  root.querySelector('[data-car-next]').addEventListener('click', () => go(index + 1));
  dots.addEventListener('click', (e) => {
    const d = e.target.closest('[data-dot]');
    if (d) go(Number(d.dataset.dot));
  });

  viewport.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, base: index, moved: false };
    viewport.classList.add('is-drag');
    viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 6) drag.moved = true;
    const w = viewport.clientWidth;
    track.classList.add('no-anim');
    track.style.transform = `translateX(calc(-${drag.base * 100}% + ${dx}px))`;
    if (Math.abs(dx) > 60) {
      if (dx < 0 && drag.base < DISHES.length - 1) { drag = { ...drag, base: drag.base + 1, x: e.clientX }; index = drag.base; }
      else if (dx > 0 && drag.base > 0) { drag = { ...drag, base: drag.base - 1, x: e.clientX }; index = drag.base; }
    }
  });
  const endDrag = () => {
    if (!drag) return;
    viewport.classList.remove('is-drag');
    drag = null;
    track.classList.remove('no-anim');
    paint();
  };
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);
  viewport.addEventListener('pointerleave', endDrag);

  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
  });
  root.tabIndex = 0;
  root.setAttribute('aria-roledescription', 'carousel');
  root.setAttribute('aria-label', 'Dining car dishes');

  paint(false);
}

/* ------------------------------ metric tooltips ----------------------------- */
function initTipButtons() {
  document.querySelectorAll('.metric__info').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = btn.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.metric__info').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      btn.setAttribute('aria-expanded', String(!open));
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.metric__info').forEach((b) => b.setAttribute('aria-expanded', 'false'));
  });
}

/* ----------------------------------- init ---------------------------------- */
export function initTelemetry() {
  initHeat();
  initAscii();
  initEyes();
  initCarousel();
  initTipButtons();
}
