/* Borealis Railworks — grade & adhesion: heat map, ASCII brake envelope,
   twin track-geometry heads, popover and permanent-way carousel. */

import { FIELDS, GRID, KM, ROWS, STATES, fieldValue, BRAKE, ASSEMBLIES } from '../data/grade.js';
import { toast } from './site.js';

/* ---------------- heat map ---------------- */
const heatGrid = document.querySelector('[data-heat]');
if (heatGrid) {
  let field = 'adhesion';
  let cells = [];
  const colsEl = document.querySelector('[data-heat-cols]');
  const rowsEl = document.querySelector('[data-heat-rows]');
  const outVal = document.querySelector('[data-heat-val]');
  const outUnit = document.querySelector('[data-heat-unit]');
  const outRow = document.querySelector('[data-heat-row]');
  const outPeak = document.querySelector('[data-heat-peak]');
  const outDelta = document.querySelector('[data-heat-delta]');
  const outState = document.querySelector('[data-heat-state]');
  const ramp = document.querySelector('[data-heat-ramp]');
  const scaleLo = document.querySelector('[data-heat-lo]');
  const scaleHi = document.querySelector('[data-heat-hi]');
  const label = document.querySelector('[data-heat-label]');
  const note = document.querySelector('[data-heat-note]');

  const stops = [
    [0, [10, 20, 30]],
    [0.32, [14, 78, 96]],
    [0.62, [12, 132, 158]],
    [0.84, [34, 190, 216]],
    [1, [125, 229, 246]],
  ];
  function rampColor(t) {
    for (let i = 1; i < stops.length; i += 1) {
      if (t <= stops[i][0]) {
        const [t0, c0] = stops[i - 1];
        const [t1, c1] = stops[i];
        const k = (t - t0) / (t1 - t0);
        return `rgb(${c0.map((v, j) => Math.round(v + (c1[j] - v) * k)).join(',')})`;
      }
    }
    return 'rgb(248,250,252)';
  }

  colsEl.innerHTML = '<span>rail</span>' + STATES.map((s, i) => `<span>${String(i + 1).padStart(2, '0')}</span>`).join('');
  rowsEl.innerHTML = KM.map((km) => `<span>${km.toFixed(1)}</span>`).join('');

  function build() {
    const def = FIELDS[field];
    heatGrid.innerHTML = '';
    cells = [];
    for (let r = 0; r < GRID.rows; r += 1) {
      for (let c = 0; c < GRID.cols; c += 1) {
        const value = fieldValue(field, c, r);
        const tn = (value - def.min) / (def.max - def.min);
        const t = field === 'adhesion' ? Math.pow(Math.max(0, tn), 2.1) : Math.pow(Math.max(0, tn), 0.62);
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'cell';
        cell.style.setProperty('--c', rampColor(Math.max(0, Math.min(1, t))));
        cell.dataset.c = String(c);
        cell.dataset.r = String(r);
        cell.dataset.v = String(value);
        cell.setAttribute('aria-label', `${STATES[c]}, km ${KM[r].toFixed(1)}, ${value.toFixed(field === 'adhesion' ? 2 : 0)} ${def.unit}`);
        heatGrid.append(cell);
        cells.push(cell);
      }
    }
    ramp.style.background = `linear-gradient(90deg, ${rampColor(0)}, ${rampColor(0.35)}, ${rampColor(0.66)}, ${rampColor(1)})`;
    scaleLo.textContent = `${def.min.toFixed(field === 'adhesion' ? 2 : 0)} ${def.unit}`;
    scaleHi.textContent = `${def.max.toFixed(field === 'adhesion' ? 2 : 0)} ${def.unit}`;
    label.textContent = def.label;
    note.textContent = def.note;
    requestAnimationFrame(() => heatGrid.classList.add('is-on'));
    show(4, 6);
  }

  function show(c, r, pin = true) {
    const def = FIELDS[field];
    const value = Number(fieldValue(field, c, r));
    const next = Number(fieldValue(field, Math.min(GRID.cols - 1, c + 1), r));
    outVal.textContent = field === 'adhesion' ? value.toFixed(2) : String(Math.round(value));
    outUnit.textContent = def.unit;
    outRow.textContent = `km ${KM[r].toFixed(1)} · ${STATES[c]}`;
    outState.textContent = STATES[c];
    outPeak.textContent = field === 'adhesion' ? Math.max(...CELLS_ROW(r)).toFixed(2) : String(Math.round(Math.max(...CELLS_ROW(r))));
    const delta = value - next;
    outDelta.textContent = `${delta >= 0 ? '+' : '−'}${Math.abs(delta).toFixed(field === 'adhesion' ? 2 : 0)} ${def.unit}`;
    if (!pin) return;
    cells.forEach((cell) => cell.classList.toggle('is-pinned', Number(cell.dataset.c) === c && Number(cell.dataset.r) === r));
  }

  function CELLS_ROW(r) {
    const out = [];
    for (let c = 0; c < GRID.cols; c += 1) out.push(fieldValue(field, c, r));
    return out;
  }

  heatGrid.addEventListener('pointerover', (e) => {
    const cell = e.target.closest('.cell');
    if (cell) show(Number(cell.dataset.c), Number(cell.dataset.r));
  });
  heatGrid.addEventListener('focusin', (e) => {
    const cell = e.target.closest('.cell');
    if (cell) show(Number(cell.dataset.c), Number(cell.dataset.r));
  });
  heatGrid.addEventListener('click', (e) => {
    const cell = e.target.closest('.cell');
    if (!cell) return;
    show(Number(cell.dataset.c), Number(cell.dataset.r));
    toast(`Pinned <b>${STATES[Number(cell.dataset.c)]}</b> at km ${KM[Number(cell.dataset.r)].toFixed(1)}.`, { label: 'Adhesion probe', icon: 'check' });
  });

  document.querySelectorAll('[data-field]').forEach((btn) => {
    btn.addEventListener('click', () => {
      field = btn.dataset.field;
      document.querySelectorAll('[data-field]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      build();
    });
  });

  build();
}

/* ---------------- ASCII brake envelope ---------------- */
const pre = document.querySelector('[data-ascii]');
if (pre) {
  const W = 86;
  const H = 15;
  const maxF = 700;

  function chart(limit) {
    const grid = Array.from({ length: H }, () => Array(W).fill('·'));
    BRAKE.forEach(({ g, force }) => {
      const c = Math.min(W - 1, Math.round((Math.abs(g) / 45) * (W - 1)));
      const r = Math.min(H - 1, Math.max(0, Math.round((1 - force / maxF) * (H - 1))));
      if (c < limit) {
        grid[r][c] = '█';
        if (r + 1 < H) grid[r + 1][c] = '▓';
        if (r + 2 < H) grid[r + 2][c] = '▒';
      }
    });
    const lines = [];
    const labels = { 0: '700', 5: '460', 10: '230', 14: '0' };
    for (let r = 0; r < H; r += 1) {
      lines.push(`${String(labels[r] || '').padStart(3, ' ')} │${grid[r].join('')}`);
    }
    lines.push(`    └${'─'.repeat(W)}`);
    lines.push(`     0‰${' '.repeat(14)}−15‰${' '.repeat(14)}−30‰${' '.repeat(13)}−45‰`);
    lines.push(`    ${' '.repeat(62)}kN · GRADIENT`);
    return lines;
  }

  const full = chart(W);
  let started = false;
  let raf = 0;

  function reveal() {
    if (started) return;
    started = true;
    let i = 0;
    const step = () => {
      i += 1;
      pre.textContent = full.slice(0, i).join('\n');
      if (i < full.length) raf = requestAnimationFrame(step);
    };
    pre.textContent = '';
    step();
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) reveal(); });
  }, { threshold: 0.3 });
  io.observe(pre);

  document.querySelector('[data-replay]')?.addEventListener('click', () => {
    cancelAnimationFrame(raf);
    started = false;
    reveal();
    toast('Braking envelope redrawn from the <b>BR-14</b> descent log at 60 km/h.', { label: 'Gradient braking', icon: 'check' });
  });
}

/* ---------------- track geometry heads ---------------- */
const eyesSection = document.querySelector('[data-eyes]');
if (eyesSection) {
  const heads = [...eyesSection.querySelectorAll('.sensor')].map((el) => ({
    el,
    svg: el.querySelector('svg'),
    pupil: el.querySelector('[data-pupil]'),
    out: el.querySelector('[data-reading]'),
  }));
  const pointer = { x: 0, y: 0, active: false };
  let raf = 0;
  let running = false;

  function paint() {
    heads.forEach((h, i) => {
      const r = h.svg.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.47;
      let dx = 0;
      let dy = 0;
      if (pointer.active) {
        const ang = Math.atan2(pointer.y - cy, pointer.x - cx);
        const dist = Math.min(1, Math.hypot(pointer.x - cx, pointer.y - cy) / 320);
        dx = Math.cos(ang) * 12 * dist * (r.width / 220);
        dy = Math.sin(ang) * 12 * dist * (r.width / 220);
      }
      h.pupil.setAttribute('transform', `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
      const base = i === 0 ? 1435.2 : 1434.8;
      const offset = pointer.active ? Math.sin(pointer.x * 0.01) * 0.35 : 0;
      h.out.textContent = (base + offset).toFixed(1);
    });
    raf = requestAnimationFrame(paint);
  }

  const start = () => { if (!running) { running = true; paint(); } };
  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    start();
  }, { passive: true });
  eyesSection.addEventListener('pointerleave', () => { pointer.active = false; });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { running = false; cancelAnimationFrame(raf); }
    else if (pointer.active) start();
  });
}

/* ---------------- popover ---------------- */
const popBtn = document.querySelector('[data-pop-btn]');
const pop = document.querySelector('[data-pop]');
if (popBtn && pop) {
  const toggle = (on) => {
    pop.classList.toggle('is-on', on);
    popBtn.setAttribute('aria-expanded', String(on));
  };
  popBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggle(!pop.classList.contains('is-on'));
  });
  document.addEventListener('click', (e) => {
    if (!pop.contains(e.target) && !popBtn.contains(e.target)) toggle(false);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggle(false); });
}

/* ---------------- permanent-way carousel ---------------- */
const carousel = document.querySelector('[data-carousel]');
if (carousel) {
  const track = carousel.querySelector('[data-track]');
  const dots = carousel.querySelector('[data-dots]');
  const counter = carousel.querySelector('[data-cindex]');
  const viewport = carousel.querySelector('[data-viewport]');
  let index = 0;
  let dragging = false;
  let startX = 0;
  let delta = 0;

  const art = (kind) => {
    if (kind === 'rail') {
      return `<svg class="art" viewBox="0 0 400 260" role="img" aria-label="UIC 60 rail section">
        <path class="ln" d="M150 46h100l-6 26c-10 8-10 22 0 30l6 112c0 8-16 12-50 12s-50-4-50-12l6-112c10-8 10-22 0-30z" fill="none"/>
        <path class="dim" d="M150 46h100"/>
        <path class="cy" d="M158 60h84"/>
        <path class="dim" d="M186 120h28M186 150h28M186 200h28"/>
        <line class="dim" x1="120" y1="46" x2="150" y2="46"/><line class="dim" x1="250" y1="46" x2="280" y2="46"/>
        <text x="286" y="50">72</text><text x="60" y="120">60.2 kg/m</text>
        <text x="150" y="238">UIC 60 · HEAD-HARDENED</text>
      </svg>`;
    }
    if (kind === 'guard') {
      return `<svg class="art" viewBox="0 0 400 260" role="img" aria-label="Bolt-on snow guard">
        <path class="ln" d="M60 200h280"/><path class="ln" d="M90 200l30-90h150l30 90"/>
        <path class="cy" d="M120 110h140"/><path class="dim" d="M60 200v18M340 200v18"/>
        <circle class="lm" cx="130" cy="196" r="5"/><circle class="lm" cx="270" cy="196" r="5"/>
        <text x="90" y="94">310 mm</text><text x="70" y="236">SG-11 · BOLT-ON DEFLECTOR</text>
      </svg>`;
    }
    if (kind === 'joint') {
      return `<svg class="art" viewBox="0 0 400 260" role="img" aria-label="Expansion joint">
        <path class="ln" d="M40 130h120l14-14 14 14h168"/>
        <path class="ln" d="M40 170h120l14 14 14-14h168"/>
        <path class="cy" d="M160 116v68M240 116v68"/>
        <path class="dim" d="M160 96h80"/><text x="186" y="90">640</text>
        <path class="dim" d="M120 210h160"/>
        <text x="40" y="236">EJ-04 · SUMMIT DECK</text>
      </svg>`;
    }
    if (kind === 'insulator') {
      return `<svg class="art" viewBox="0 0 400 260" role="img" aria-label="Insulator string">
        <path class="ln" d="M200 40v180"/>
        ${[0, 1, 2, 3, 4].map((i) => `<ellipse class="ln" cx="200" cy="${70 + i * 32}" rx="34" ry="10" fill="none"/>`).join('')}
        <path class="cy" d="M200 40v18M200 210v14"/>
        <path class="dim" d="M150 60h-30v170h30"/><text x="108" y="150">1 200</text>
        <text x="250" y="70">25 kV</text>
        <text x="150" y="240">IN-25 · FIVE DISC</text>
      </svg>`;
    }
    return `<svg class="art" viewBox="0 0 400 260" role="img" aria-label="Check rail on a curve">
      <path class="ln" d="M40 190c80-70 240-70 320 0"/>
      <path class="ln" d="M40 210c80-70 240-70 320 0"/>
      <path class="cy" d="M40 200c80-70 240-70 320 0"/>
      <path class="dim" d="M120 205l20-24M280 181l20 24"/>
      <text x="150" y="160">FLANGEWAY 38</text>
      <text x="60" y="236">CR-08 · CURVE 12</text>
    </svg>`;
  };

  track.innerHTML = ASSEMBLIES.map((a, i) => `
    <article class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${ASSEMBLIES.length}: ${a.name}">
      <div class="slide__art">${art(a.kind)}</div>
      <div class="slide__body">
        <span class="slide__tag">${a.tag} · ${a.code}</span>
        <h3>${a.name}</h3>
        <p>${a.note}</p>
        <dl>
          ${a.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
        </dl>
      </div>
    </article>`).join('');

  dots.innerHTML = ASSEMBLIES.map((a, i) => `<button class="cdot" type="button" data-dot="${i}" aria-label="Show ${a.name}" aria-current="${i === 0}"></button>`).join('');

  function go(next) {
    index = (next + ASSEMBLIES.length) % ASSEMBLIES.length;
    track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
    counter.innerHTML = `<b>${String(index + 1).padStart(2, '0')}</b> / ${String(ASSEMBLIES.length).padStart(2, '0')}`;
    dots.querySelectorAll('[data-dot]').forEach((d, i) => d.setAttribute('aria-current', String(i === index)));
    track.querySelectorAll('.slide').forEach((s, i) => s.setAttribute('aria-hidden', String(i !== index)));
  }

  carousel.querySelector('[data-prev]')?.addEventListener('click', () => go(index - 1));
  carousel.querySelector('[data-next]')?.addEventListener('click', () => go(index + 1));
  dots.addEventListener('click', (e) => {
    const d = e.target.closest('[data-dot]');
    if (d) go(Number(d.dataset.dot));
  });

  viewport.addEventListener('pointerdown', (e) => {
    dragging = true;
    startX = e.clientX;
    delta = 0;
    track.style.transition = 'none';
  });
  viewport.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    delta = e.clientX - startX;
    track.style.transform = `translate3d(calc(-${index * 100}% + ${delta}px), 0, 0)`;
  });
  const end = () => {
    if (!dragging) return;
    dragging = false;
    track.style.transition = '';
    if (Math.abs(delta) > 46) go(index + (delta < 0 ? 1 : -1));
    else go(index);
  };
  viewport.addEventListener('pointerup', end);
  viewport.addEventListener('pointercancel', end);
  viewport.addEventListener('pointerleave', end);

  viewport.tabIndex = 0;
  viewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
  });

  go(0);
}
