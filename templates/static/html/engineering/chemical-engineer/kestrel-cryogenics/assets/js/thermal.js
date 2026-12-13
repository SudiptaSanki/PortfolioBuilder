/* ==========================================================================
   KESTREL CRYOGENICS — thermal behaviour
   boil-off matrix · phase-curve ASCII · tracking sensors · carousel
   ========================================================================== */

import { $, $$, toast, audio } from './site.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ heat map */
const DAYS = ['03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14'];
const TANKS = [
  { id: 'T-01', vol: '42 m³', note: 'Static, nitrogen blanket' },
  { id: 'T-02', vol: '42 m³', note: 'Static, LNG service' },
  { id: 'T-03', vol: '120 m³', note: 'Receiving, cyclic' },
  { id: 'T-04', vol: '120 m³', note: 'Static, LNG service' },
  { id: 'T-05', vol: '35 m³', note: 'Transport dewar bank' },
  { id: 'T-06', vol: '42 m³', note: 'Static, gassing off' },
  { id: 'T-07', vol: '200 m³', note: 'Horizontal receiver' },
  { id: 'T-08', vol: '42 m³', note: 'Spare, half full' },
];

// deterministic pseudo-random so the matrix does not shuffle between visits
let seed = 20261212;
const rnd = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

const cells = [];
TANKS.forEach((tank, r) => {
  DAYS.forEach((d, c) => {
    let base = 0.11 + rnd() * 0.16;
    if (r === 2 || r === 3) base += 0.07;              // big receiving tanks run warmer
    if (r === 5 && c > 7) base += 0.16;                 // T-06 starts gassing off
    if (r === 4 && c > 3 && c < 9) base += 0.10;        // dewar bank loses its neck
    if (r === 7) base += 0.02;
    const v = Math.round(clamp(base, 0.08, 0.44) * 100) / 100;
    cells.push({
      r, c, tank: tank.id, tankNote: tank.note, vol: tank.vol,
      day: d, value: v,
      bar: Math.round((10.4 + v * 22 + rnd() * 1.6) * 10) / 10,
      level: Math.round(96 - r * 6 - c * 0.4),
      trend: Math.round(((rnd() - 0.45) * 0.09) * 100) / 100,
    });
  });
});

const grid = $('[data-heat-grid]');
const rowsEl = $('[data-heat-rows]');
const colsEl = $('[data-heat-cols]');
const tip = document.createElement('div');
tip.className = 'heat-tip';
tip.setAttribute('role', 'status');
document.body.appendChild(tip);

function coldWarm(v) {
  const t = clamp((v - 0.08) / (0.44 - 0.08), 0, 1);
  const bands = [
    [14, 116, 144], [8, 145, 178], [34, 184, 206], [192, 138, 23], [245, 158, 11],
  ];
  const i = Math.min(bands.length - 1, Math.floor(t * bands.length));
  const c = bands[i];
  return `rgba(${c[0]},${c[1]},${c[2]},${0.86 + 0.12 * (i / (bands.length - 1))})`;
}

if (grid) {
  grid.innerHTML = cells.map((cell) => `
    <button class="heat-cell" type="button" role="gridcell"
      data-r="${cell.r}" data-c="${cell.c}"
      style="background:${coldWarm(cell.value)}"
      aria-label="${cell.tank}, ${cell.day} Dec: ${cell.value.toFixed(2)} percent per day"
    ></button>`).join('');

  if (rowsEl) rowsEl.innerHTML = TANKS.map((t) => `<span>${t.id}</span>`).join('');
  if (colsEl) colsEl.innerHTML = DAYS.map((d) => `<span>${d}</span>`).join('');

  const showTip = (cell, x, y) => {
    tip.innerHTML = `${cell.tank} · ${cell.day} Dec · <b>${cell.value.toFixed(2)}</b> %/day`;
    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
    tip.classList.add('is-on');
  };
  const hideTip = () => tip.classList.remove('is-on');

  $$('.heat-cell', grid).forEach((btn) => {
    btn.addEventListener('pointerenter', (e) => {
      const cell = cells.find((c) => c.r === Number(btn.dataset.r) && c.c === Number(btn.dataset.c));
      if (cell) showTip(cell, e.clientX, e.clientY);
    });
    btn.addEventListener('pointermove', (e) => {
      const cell = cells.find((c) => c.r === Number(btn.dataset.r) && c.c === Number(btn.dataset.c));
      if (cell) showTip(cell, e.clientX, e.clientY);
    });
    btn.addEventListener('pointerleave', hideTip);
    btn.addEventListener('focus', () => {
      const cell = cells.find((c) => c.r === Number(btn.dataset.r) && c.c === Number(btn.dataset.c));
      const r = btn.getBoundingClientRect();
      if (cell) showTip(cell, r.left + r.width / 2, r.top);
    });
    btn.addEventListener('blur', hideTip);
    btn.addEventListener('click', () => pinCell(btn));
  });
}

const pinnedBadge = $('[data-cell-badge]');
const valueEl = $('[data-cell-value]');
const tankEl = $('[data-cell-tank]');
const subEl = $('[data-cell-sub]');
const barEl = $('[data-cell-bar]');
const levelEl = $('[data-cell-level]');
const trendEl = $('[data-cell-trend]');
const orderEl = $('[data-cell-order]');
const noteEl = $('[data-cell-note]');

function pinCell(btn) {
  const cell = cells.find((c) => c.r === Number(btn.dataset.r) && c.c === Number(btn.dataset.c));
  if (!cell) return;
  $$('.heat-cell.is-pinned').forEach((el) => el.classList.remove('is-pinned'));
  btn.classList.add('is-pinned');
  const tank = TANKS[cell.r];
  pinnedBadge.textContent = `Day ${cell.day} · Dec`;
  valueEl.textContent = cell.value.toFixed(2);
  tankEl.textContent = cell.tank;
  subEl.textContent = `${cell.vol} · ${tank.note}`;
  barEl.textContent = `${cell.bar.toFixed(1)} bar`;
  levelEl.textContent = `${cell.level} %`;
  trendEl.textContent = `${cell.trend > 0 ? '+' : ''}${cell.trend.toFixed(2)}`;
  trendEl.style.color = cell.trend > 0.03 ? 'var(--amber)' : 'var(--text)';
  const over = cell.value > 0.26;
  orderEl.textContent = over ? 'WO-2291 open' : cell.value > 0.2 ? 'Inspection queued' : 'None';
  orderEl.style.color = over ? 'var(--amber)' : 'var(--text)';
  noteEl.textContent = over
    ? 'Above the design envelope. The shop has a work order on the shell; expect a perlite void at the low side.'
    : 'Within the design envelope. Nothing to do but keep logging.';
  audio.beep(over ? 520 : 720, 0.06);
}

const firstPin = grid && $('.heat-cell', grid);
if (firstPin) pinCell(firstPin);

/* popover */
const popTrigger = $('[data-pop-trigger]');
const pop = $('[data-pop]');
if (popTrigger && pop) {
  popTrigger.addEventListener('click', () => {
    const open = pop.hidden;
    pop.hidden = !open;
    popTrigger.setAttribute('aria-expanded', String(open));
    if (open) audio.beep(880, 0.05);
  });
  $$('[data-pop-close]').forEach((b) => b.addEventListener('click', () => {
    pop.hidden = true;
    popTrigger.setAttribute('aria-expanded', 'false');
    popTrigger.focus();
  }));
  document.addEventListener('click', (e) => {
    if (pop.hidden) return;
    if (pop.contains(e.target) || popTrigger.contains(e.target)) return;
    pop.hidden = true;
    popTrigger.setAttribute('aria-expanded', 'false');
  });
}

/* sapphire tooltip */
const tipTrigger = $('[data-tip-trigger]');
const sapphireTip = $('[data-tip]');
if (tipTrigger && sapphireTip) {
  tipTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    sapphireTip.hidden = !sapphireTip.hidden;
  });
  document.addEventListener('click', (e) => {
    if (sapphireTip.hidden) return;
    if (sapphireTip.contains(e.target) || tipTrigger.contains(e.target)) return;
    sapphireTip.hidden = true;
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (pop && !pop.hidden) { pop.hidden = true; popTrigger.setAttribute('aria-expanded', 'false'); }
  if (sapphireTip && !sapphireTip.hidden) sapphireTip.hidden = true;
});

/* ------------------------------------------------------------------ ASCII curve */
const PLOT_W = 100;
const PLOT_H = 26;
const T_MIN = 100;
const T_MAX = 190;
const P_MAX = 50;

function satP(t) {
  const table = [
    [100, 0.05], [105, 0.22], [111.7, 1.01], [120, 2.4], [130, 5.0],
    [140, 9.0], [150, 14.2], [160, 18.6], [162, 19.6], [170, 27.0],
    [180, 36.0], [187, 43.0], [190, 45.8],
  ];
  for (let i = 1; i < table.length; i++) {
    if (t <= table[i][0]) {
      const [t0, p0] = table[i - 1];
      const [t1, p1] = table[i];
      const f = (t - t0) / (t1 - t0);
      return p0 + (p1 - p0) * f;
    }
  }
  return table[table.length - 1][1];
}

function buildAscii() {
  const lines = [];
  const cls = [];
  for (let r = 0; r < PLOT_H; r++) {
    lines.push(new Array(PLOT_W).fill(' '));
    cls.push(new Array(PLOT_W).fill(''));
  }

  const toRow = (p) => Math.round((1 - p / P_MAX) * (PLOT_H - 1));
  const toCol = (t) => Math.round(((t - T_MIN) / (T_MAX - T_MIN)) * (PLOT_W - 1));

  // horizontal grid every 5 bar
  for (let p = 0; p <= P_MAX; p += 5) {
    const r = toRow(p);
    for (let c = 0; c < PLOT_W; c++) {
      if (lines[r][c] === ' ') { lines[r][c] = '·'; cls[r][c] = 'c-axis'; }
    }
  }
  // vertical grid every 10 K
  for (let t = T_MIN; t <= T_MAX; t += 10) {
    const c = toCol(t);
    for (let r = 0; r < PLOT_H; r++) {
      if (lines[r][c] === ' ') { lines[r][c] = '·'; cls[r][c] = 'c-axis'; }
      else if (lines[r][c] === '·') cls[r][c] = 'c-axis';
    }
  }
  // curve
  for (let t = T_MIN; t <= T_MAX; t += 0.6) {
    const p = satP(t);
    if (p > P_MAX) break;
    const r = toRow(p);
    const c = toCol(t);
    if (lines[r][c] === '·' || lines[r][c] === ' ') { lines[r][c] = '█'; cls[r][c] = 'c-curve'; }
    else { lines[r][c] = '▓'; cls[r][c] = 'c-curve'; }
  }
  // design point
  const dr = toRow(19.6);
  const dc = toCol(162);
  lines[dr][dc] = '●';
  cls[dr][dc] = 'c-dot';

  // axis labels in the gutter
  const out = [];
  for (let r = 0; r < PLOT_H; r++) {
    const p = (1 - r / (PLOT_H - 1)) * P_MAX;
    const label = r % 5 === 0 ? String(Math.round(p)).padStart(2, ' ') : '  ';
    let s = label + ' ┤';
    const chars = [];
    for (let c = 0; c < PLOT_W; c++) chars.push([lines[r][c], cls[r][c]]);
    out.push({ head: s, chars });
  }

  // x labels
  const xl = new Array(PLOT_W + 6).fill(' ');
  [100, 120, 140, 160, 180].forEach((t) => {
    const c = toCol(t) + 3;
    String(t).split('').forEach((ch, i) => { xl[c + i] = ch; });
  });
  return { out, xLabel: '   └' + '─'.repeat(PLOT_W), xTicks: xl.join('') };
}

function asciiMarkup() {
  const { out, xLabel, xTicks } = buildAscii();
  let html = '';
  out.forEach(({ head, chars }) => {
    let s = `<span class="c-axis">${head.replace(/ /g, '&nbsp;')}</span>`;
    let run = '', runCls = chars[0][1];
    for (let i = 0; i < chars.length; i++) {
      const [ch, cl] = chars[i];
      if (cl !== runCls) {
        s += runCls ? `<span class="${runCls}">${run.replace(/ /g, '&nbsp;')}</span>` : run.replace(/ /g, '&nbsp;');
        run = ''; runCls = cl;
      }
      run += ch;
    }
    s += runCls ? `<span class="${runCls}">${run.replace(/ /g, '&nbsp;')}</span>` : run.replace(/ /g, '&nbsp;');
    html += `<span class="ln">${s}</span>`;
  });
  html += `<span class="ln c-axis">${xLabel}</span>`;
  html += `<span class="ln c-axis">${xTicks.replace(/ /g, '&nbsp;')}</span>`;
  html += `<span class="ln c-axis">&nbsp;&nbsp;&nbsp;&nbsp;T [K] →</span>`;
  return html;
}

const asciiEl = $('[data-ascii]');
const asciiState = $('[data-ascii-state]');
let asciiTimer = null;

function runAscii() {
  if (!asciiEl) return;
  clearTimeout(asciiTimer);
  asciiEl.innerHTML = asciiMarkup();
  const lines = $$('.ln', asciiEl);
  if (asciiState) asciiState.textContent = 'sweeping';
  if (reduceMotion) {
    lines.forEach((l) => l.classList.add('is-in'));
    if (asciiState) asciiState.textContent = `${lines.length} lines · static`;
    return;
  }
  let i = 0;
  const step = () => {
    if (i >= lines.length) {
      if (asciiState) asciiState.textContent = `${lines.length} lines drawn`;
      return;
    }
    lines[i].classList.add('is-in');
    i++;
    asciiTimer = setTimeout(step, 44);
  };
  step();
}

if (asciiEl) asciiEl.innerHTML = asciiMarkup();

let asciiSeen = false;
if (asciiEl) {
  new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting && !asciiSeen) {
        asciiSeen = true;
        runAscii();
      }
    });
  }, { threshold: 0.25 }).observe(asciiEl);
}

const replay = $('[data-ascii-replay]');
if (replay) {
  replay.addEventListener('click', () => {
    asciiSeen = true;
    runAscii();
    audio.beep(640, 0.05);
  });
}

/* ------------------------------------------------------------------ sensors */
const sensors = $$('[data-sensor]');
const pupils = $$('[data-pupil]');
const levelA = $('[data-sensor-a]');
const levelB = $('[data-sensor-b]');
const levelASub = $('[data-sensor-a-sub]');
const levelBSub = $('[data-sensor-b-sub]');

let targetX = 0;
let targetY = 0;
let curX = 0;
let curY = 0;

document.addEventListener('pointermove', (e) => {
  targetX = (e.clientX / window.innerWidth - 0.5) * 2;
  targetY = (e.clientY / window.innerHeight - 0.5) * 2;
});

function animateSensors() {
  requestAnimationFrame(animateSensors);
  curX += (targetX - curX) * 0.12;
  curY += (targetY - curY) * 0.12;
  pupils.forEach((p) => {
    p.style.transform = `translate(${(curX * 15).toFixed(2)}px, ${(curY * 15).toFixed(2)}px)`;
  });
  if (!sensors.length) return;
  const base = 82.6 - curY * 0.8;
  if (levelA) levelA.innerHTML = `${base.toFixed(1)} <i>%</i>`;
  if (levelB) levelB.innerHTML = `${(base - 0.1).toFixed(1)} <i>%</i>`;
  if (levelASub) levelASub.textContent = `${Math.round(2148 - curY * 12)} mm · 4–20 mA`;
  if (levelBSub) levelBSub.textContent = `${Math.round(2146 - curY * 12)} mm · 4–20 mA`;
}
if (!reduceMotion) animateSensors();

sensors.forEach((sensor) => {
  const calibrate = () => {
    sensor.classList.add('is-calibrating');
    setTimeout(() => sensor.classList.remove('is-calibrating'), 950);
    audio.valve();
    const which = sensor.dataset.sensor === 'a' ? 'Lens A' : 'Lens B';
    toast({
      label: `Calibration · ${which}`,
      msg: sensor.dataset.sensor === 'a'
        ? 'Zero set at the upper window. Divergence to lens B: 2 mm — inside tolerance.'
        : 'Zero set at the lower window. Both lenses agree within 2 mm; the reading is trusted.',
      tone: sensor.dataset.sensor === 'a' ? 'cyan' : 'amber',
      life: 5200,
    });
  };
  sensor.addEventListener('click', calibrate);
  sensor.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); calibrate(); }
  });
});

/* draw the sensor tick rings */
$$('.sensor-ticks').forEach((g) => {
  const svgNS = 'http://www.w3.org/2000/svg';
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const major = i % 6 === 0;
    const r1 = major ? 100 : 104;
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', (120 + Math.cos(a) * r1).toFixed(1));
    line.setAttribute('y1', (120 + Math.sin(a) * r1).toFixed(1));
    line.setAttribute('x2', (120 + Math.cos(a) * 108).toFixed(1));
    line.setAttribute('y2', (120 + Math.sin(a) * 108).toFixed(1));
    line.setAttribute('stroke', major ? 'rgba(207,227,239,0.65)' : 'rgba(207,227,239,0.25)');
    line.setAttribute('stroke-width', major ? '1.4' : '0.9');
    g.appendChild(line);
  }
});

/* ------------------------------------------------------------------ carousel */
const track = $('[data-car-track]');
const dotsHost = $('[data-car-dots]');
const indexEl = $('[data-car-index]');
const carousel = $('[data-carousel]');

if (track && carousel) {
  const slides = $$('.slide', track);
  let index = 0;

  if (dotsHost) {
    dotsHost.innerHTML = slides.map((_, i) =>
      `<button type="button" role="tab" aria-selected="${i === 0}" aria-label="Slide ${i + 1}" data-dot="${i}"></button>`
    ).join('');
    $$('[data-dot]', dotsHost).forEach((dot) => dot.addEventListener('click', () => go(Number(dot.dataset.dot))));
  }

  function go(next) {
    const count = slides.length;
    index = (next + count) % count;
    track.style.transform = `translateX(${-index * 100}%)`;
    if (indexEl) indexEl.textContent = String(index + 1).padStart(2, '0');
    $$('[data-dot]', dotsHost).forEach((d) => d.setAttribute('aria-selected', String(Number(d.dataset.dot) === index)));
    slides.forEach((s, i) => s.setAttribute('aria-hidden', String(i !== index)));
    audio.beep(index % 2 ? 700 : 620, 0.04);
  }

  $('[data-car-prev]')?.addEventListener('click', () => go(index - 1));
  $('[data-car-next]')?.addEventListener('click', () => go(index + 1));
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
  });

  let startX = null;
  carousel.addEventListener('pointerdown', (e) => { startX = e.clientX; });
  carousel.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 44) go(index + (dx < 0 ? 1 : -1));
    startX = null;
  });

  slides.forEach((s, i) => s.setAttribute('aria-hidden', String(i !== 0)));
}

/* tooltip follows nothing else; keep the tip away from the edges on resize */
window.addEventListener('resize', () => {
  if (tip) tip.classList.remove('is-on');
});
