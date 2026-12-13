/* Arden Maglev — flux instrumentation: heat map, ASCII brake curve,
   optical gap sensors, popover, coil carousel. */

import { FIELDS, GRID, fieldValue, COILS, BRAKE } from '../data/flux.js';
import { toast } from './site.js';

/* ---------------- heat map ---------------- */
const heatGrid = document.querySelector('[data-heat]');
if (heatGrid) {
  let field = 'levitation';
  let pinned = null;
  let sweeper = 0;
  const cells = [];
  const colsEl = document.querySelector('[data-heat-cols]');
  const rowsEl = document.querySelector('[data-heat-rows]');
  const outVal = document.querySelector('[data-heat-val]');
  const outUnit = document.querySelector('[data-heat-unit]');
  const outCoil = document.querySelector('[data-heat-coil]');
  const outRow = document.querySelector('[data-heat-row]');
  const outPeak = document.querySelector('[data-heat-peak]');
  const outDelta = document.querySelector('[data-heat-delta]');
  const ramp = document.querySelector('[data-heat-ramp]');
  const scaleLo = document.querySelector('[data-heat-lo]');
  const scaleHi = document.querySelector('[data-heat-hi]');
  const label = document.querySelector('[data-heat-label]');

  const ROWS = 'ABCDEFGHIJ'.split('');

  const stops = [
    [0, [11, 42, 51]],
    [0.38, [14, 116, 144]],
    [0.68, [34, 211, 238]],
    [1, [165, 243, 252]],
  ];
  function rampColor(t) {
    for (let i = 1; i < stops.length; i += 1) {
      if (t <= stops[i][0]) {
        const [t0, c0] = stops[i - 1];
        const [t1, c1] = stops[i];
        const k = (t - t0) / (t1 - t0);
        const c = c0.map((v, j) => Math.round(v + (c1[j] - v) * k));
        return `rgb(${c.join(',')})`;
      }
    }
    return 'rgb(165,243,252)';
  }

  colsEl.innerHTML = '<span>00</span>' + Array.from({ length: GRID.cols }, (_, i) => `<span>${String(i + 1).padStart(2, '0')}</span>`).join('');
  rowsEl.innerHTML = ROWS.map((r) => `<span>${r}</span>`).join('');

  function build() {
    const def = FIELDS[field];
    heatGrid.innerHTML = '';
    cells.length = 0;
    for (let r = 0; r < GRID.rows; r += 1) {
      for (let c = 0; c < GRID.cols; c += 1) {
        const value = fieldValue(field, c, r);
        const t = (value - def.min) / (def.max - def.min);
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'cell';
        cell.style.setProperty('--c', rampColor(Math.max(0, Math.min(1, t))));
        cell.dataset.c = String(c);
        cell.dataset.r = String(r);
        cell.setAttribute('aria-label', `Coil ${String(c + 1).padStart(2, '0')}, row ${ROWS[r]}, ${value.toFixed(2)} ${def.unit}`);
        heatGrid.append(cell);
        cells.push(cell);
      }
    }
    ramp.style.background = `linear-gradient(90deg, ${rampColor(0)}, ${rampColor(0.38)}, ${rampColor(0.68)}, ${rampColor(1)})`;
    scaleLo.textContent = `${def.min.toFixed(1)} ${def.unit}`;
    scaleHi.textContent = `${def.max.toFixed(1)} ${def.unit}`;
    label.textContent = def.label;
    requestAnimationFrame(() => heatGrid.classList.add('is-on'));
    show(7, 4);
  }

  function show(c, r, pin = true) {
    const def = FIELDS[field];
    const value = fieldValue(field, c, r);
    const value2 = fieldValue(field, Math.min(GRID.cols - 1, c + 1), r);
    outVal.textContent = field === 'offset' ? (value >= 0 ? '+' : '') + value.toFixed(2) : value.toFixed(2);
    outUnit.textContent = def.unit;
    outCoil.textContent = `C-${String(c + 1).padStart(2, '0')}`;
    outRow.textContent = `${ROWS[r]} · km ${((r * 4.2) + 41.6).toFixed(1)}`;
    outPeak.innerHTML = `<span class="peak">${def.max.toFixed(1)}</span>`;
    outDelta.textContent = `${(value - value2 >= 0 ? '+' : '')}${(value - value2).toFixed(2)} ${def.unit}`;
    if (!pin) return;
    pinned = { c, r };
    cells.forEach((cell) => cell.classList.toggle('is-pinned', Number(cell.dataset.c) === c && Number(cell.dataset.r) === r));
  }

  heatGrid.addEventListener('pointerover', (e) => {
    const cell = e.target.closest('.cell');
    if (!cell) return;
    show(Number(cell.dataset.c), Number(cell.dataset.r));
  });
  heatGrid.addEventListener('focusin', (e) => {
    const cell = e.target.closest('.cell');
    if (!cell) return;
    show(Number(cell.dataset.c), Number(cell.dataset.r));
  });
  heatGrid.addEventListener('click', (e) => {
    const cell = e.target.closest('.cell');
    if (!cell) return;
    show(Number(cell.dataset.c), Number(cell.dataset.r));
    toast(`Probe pinned at <b>C-${String(Number(cell.dataset.c) + 1).padStart(2, '0')}</b>, row ${ROWS[Number(cell.dataset.r)]}.`, { label: 'Flux probe', icon: 'check' });
  });

  document.querySelectorAll('[data-field]').forEach((btn) => {
    btn.addEventListener('click', () => {
      field = btn.dataset.field;
      clearInterval(sweeper);
      cells.forEach((c) => c.classList.remove('is-scan'));
      document.querySelectorAll('[data-sweep]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
      document.querySelectorAll('[data-field]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      build();
    });
  });

  const sweepBtn = document.querySelector('[data-sweep]');
  sweepBtn?.addEventListener('click', () => {
    const on = sweepBtn.getAttribute('aria-pressed') !== 'true';
    sweepBtn.setAttribute('aria-pressed', String(on));
    clearInterval(sweeper);
    cells.forEach((c) => c.classList.remove('is-scan'));
    if (!on) return;
    let col = 0;
    sweeper = setInterval(() => {
      cells.forEach((c) => c.classList.toggle('is-scan', Number(c.dataset.c) === col));
      cells.filter((c) => Number(c.dataset.c) === col).slice(0, 1).forEach((c) => {
        show(Number(c.dataset.c), Number(c.dataset.r), false);
      });
      col += 1;
      if (col >= GRID.cols) {
        clearInterval(sweeper);
        setTimeout(() => {
          cells.forEach((c) => c.classList.remove('is-scan'));
          sweepBtn.setAttribute('aria-pressed', 'false');
        }, 700);
      }
    }, 95);
  });

  build();
}

/* ---------------- ASCII Eddy-current brake curve ---------------- */
const pre = document.querySelector('[data-ascii]');
if (pre) {
  const W = 88;
  const H = 16;
  const maxF = 50;

  function chartText(limit) {
    const grid = Array.from({ length: H }, () => Array(W).fill('·'));
    BRAKE.forEach(({ v, force }) => {
      const c = Math.min(W - 1, Math.round((v / 580) * (W - 1)));
      const r = Math.min(H - 1, Math.max(0, Math.round((1 - force / maxF) * (H - 1))));
      grid[r][c] = '█';
      if (r + 1 < H) grid[r + 1][c] = '▓';
    });
    // guide lines
    const lines = [];
    const labels = { 0: '50', 7: '25', 15: '0' };
    for (let r = 0; r < H; r += 1) {
      const left = (labels[r] || '').padStart(2, ' ');
      lines.push(`${left} │${grid[r].join('')}`);
    }
    lines.push(`   └${'─'.repeat(W)}`);
    lines.push(`    0${' '.repeat(15)}120${' '.repeat(14)}290${' '.repeat(14)}410${' '.repeat(13)}580`);
    lines.push(`    ${' '.repeat(76)}km/h`);
    return lines;
  }

  const full = chartText();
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
    toast('Brake envelope redrawn from the <b>AB-16</b> bench log.', { label: 'Eddy-current rig', icon: 'check' });
  });
}

/* ---------------- optical gap sensors (eyes that follow) ---------------- */
const eyesSection = document.querySelector('[data-eyes]');
if (eyesSection) {
  const sensors = [...eyesSection.querySelectorAll('.sensor')].map((el) => ({
    el,
    svg: el.querySelector('svg'),
    pupil: el.querySelector('[data-pupil]'),
    out: el.querySelector('[data-gap]'),
    cx: 0,
    cy: 0,
    scale: 1,
  }));
  const pointer = { x: 0, y: 0, active: false };

  function measure() {
    sensors.forEach((s) => {
      const r = s.svg.getBoundingClientRect();
      s.cx = r.left + r.width / 2;
      s.cy = r.top + r.height / 2;
      s.scale = r.width / 220;
    });
  }
  measure();
  window.addEventListener('resize', measure);

  function paint() {
    sensors.forEach((s, i) => {
      const r = s.svg.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.47;
      let dx = 0;
      let dy = 0;
      if (pointer.active) {
        const ang = Math.atan2(pointer.y - cy, pointer.x - cx);
        const dist = Math.min(1, Math.hypot(pointer.x - cx, pointer.y - cy) / 340);
        dx = Math.cos(ang) * 13 * dist;
        dy = Math.sin(ang) * 13 * dist;
      }
      s.pupil.setAttribute('transform', `translate(${(dx * 0.55 * (220 / (r.width || 220))).toFixed(2)} ${(dy * 0.55 * (220 / (r.width || 220))).toFixed(2)})`);
      const base = i === 0 ? 15.02 : 14.97;
      const offset = pointer.active ? (pointer.x / window.innerWidth - 0.5) * 0.42 * (i === 0 ? 1 : -1) : 0;
      s.out.textContent = (base + offset).toFixed(2);
    });
    raf = requestAnimationFrame(paint);
  }

  let raf = 0;
  let running = false;
  const start = () => {
    if (running) return;
    running = true;
    measure();
    paint();
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
    sensors.forEach((s) => s.pupil.setAttribute('transform', 'translate(0 0)'));
  };

  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    start();
  }, { passive: true });
  eyesSection.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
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
    if (!pop.contains(e.target) && e.target !== popBtn) toggle(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggle(false);
  });
}

/* ---------------- coil carousel ---------------- */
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
    const id = `cg${kind}`;
    if (kind === 'racetrack') {
      return `<svg class="art" viewBox="0 0 400 260" role="img" aria-label="Racetrack lift coil drawing">
        <defs><pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="rgba(140,161,179,.32)" stroke-width=".6"/></pattern></defs>
        ${[0, 1, 2, 3, 4].map((i) => `<rect class="ln" x="${78 + i * 9}" y="${58 + i * 7}" width="${244 - i * 18}" height="${140 - i * 14}" rx="${52 - i * 6}" fill="none"/>`).join('')}
        <rect class="cy" x="132" y="94" width="136" height="68" rx="26" fill="none"/>
        <rect x="132" y="94" width="136" height="68" rx="26" fill="url(#${id})" stroke="none"/>
        <line class="lm" x1="78" y1="128" x2="42" y2="128"/><line class="lm" x1="42" y1="128" x2="42" y2="88"/>
        <circle class="lm" cx="42" cy="86" r="3" fill="none"/>
        <line class="dim" x1="78" y1="236" x2="330" y2="236"/>
        <text x="150" y="248">2 900 mm</text>
        <text x="78" y="42">5 PANCAKE · 240 TURNS</text>
        <text x="300" y="42">LC-A1</text>
      </svg>`;
    }
    if (kind === 'double') {
      return `<svg class="art" viewBox="0 0 400 260" role="img" aria-label="Double pancake coil drawing">
        <rect class="ln" x="88" y="66" width="224" height="56" rx="26" fill="none"/>
        <rect class="cy" x="88" y="138" width="224" height="56" rx="26" fill="none"/>
        <rect class="dim" x="108" y="80" width="184" height="30" rx="14" fill="none"/>
        <rect class="dim" x="108" y="152" width="184" height="30" rx="14" fill="none"/>
        <line class="ln" x1="88" y1="130" x2="312" y2="130"/>
        <line class="dim" x1="330" y1="66" x2="330" y2="194"/>
        <text x="336" y="134">340</text>
        <circle class="lm" cx="70" cy="94" r="2.6" fill="none"/>
        <circle class="lm" cx="70" cy="166" r="2.6" fill="none"/>
        <text x="88" y="50">DOUBLE PANCAKE · 196 TURNS</text>
        <text x="308" y="50">LC-B2</text>
        <text x="88" y="222">SHARED COLD MASS</text>
      </svg>`;
    }
    if (kind === 'quad') {
      return `<svg class="art" viewBox="0 0 400 260" role="img" aria-label="Quad guide magnet drawing">
        <circle class="ln" cx="200" cy="130" r="74" fill="none"/>
        ${[45, 135, 225, 315].map((a) => `<circle class="cy" cx="${(200 + Math.cos(a * Math.PI / 180) * 52).toFixed(1)}" cy="${(130 + Math.sin(a * Math.PI / 180) * 52).toFixed(1)}" r="26" fill="none"/>`).join('')}
        ${[45, 135, 225, 315].map((a) => `<line class="dim" x1="200" y1="130" x2="${(200 + Math.cos(a * Math.PI / 180) * 78).toFixed(1)}" y2="${(130 + Math.sin(a * Math.PI / 180) * 78).toFixed(1)}"/>`).join('')}
        <circle class="lm" cx="200" cy="130" r="9" fill="none"/>
        <text x="72" y="42">QUAD GUIDE MAGNET · 4 POLES</text>
        <text x="316" y="42">GM-04</text>
        <text x="72" y="236">DAMPING RING BETWEEN POLES</text>
      </svg>`;
    }
    if (kind === 'stator') {
      return `<svg class="art" viewBox="0 0 400 260" role="img" aria-label="Stator block drawing">
        <rect class="ln" x="56" y="96" width="288" height="68" rx="3" fill="none"/>
        ${Array.from({ length: 9 }, (_, i) => `<rect class="cy" x="${68 + i * 31}" y="106" width="20" height="48" rx="2" fill="none"/>`).join('')}
        ${Array.from({ length: 8 }, (_, i) => `<line class="dim" x1="${99 + i * 31}" y1="96" x2="${99 + i * 31}" y2="164"/>`).join('')}
        <line class="lm" x1="56" y1="190" x2="344" y2="190"/>
        <path class="lm" d="M56 190 l8 -4 M56 190 l8 4" fill="none"/>
        <text x="56" y="70">STATOR BLOCK ×9 · COPPER ON SHIELD</text>
        <text x="330" y="70">SM-H1</text>
        <text x="56" y="214">THRUST →</text>
      </svg>`;
    }
    return `<svg class="art" viewBox="0 0 400 260" role="img" aria-label="Cold mass test rig drawing">
      <rect class="ln" x="96" y="88" width="208" height="84" rx="42" fill="none"/>
      <rect class="dim" x="110" y="100" width="180" height="60" rx="30" fill="none"/>
      <rect class="ln" x="168" y="52" width="64" height="36" rx="4" fill="none"/>
      ${Array.from({ length: 5 }, (_, i) => `<line class="dim" x1="176" y1="58" x2="176" y2="82" transform="translate(${i * 12} 0)"/>`).join('')}
      <path class="cy" d="M96 148 q26 8 52 0 t52 0 t52 0 t52 0" fill="none"/>
      <circle class="lm" cx="330" cy="130" r="4" fill="none"/>
      <line class="dim" x1="330" y1="130" x2="356" y2="130"/>
      <text x="96" y="40">COLD MASS · QUENCH RIG</text>
      <text x="330" y="40">CM-T1</text>
      <text x="96" y="204">DELIBERATELY WARM · 9.60 K</text>
    </svg>`;
  };

  track.innerHTML = COILS.map((c, i) => `
    <article class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${COILS.length}: ${c.name}">
      <div class="slide__art">${art(c.kind)}</div>
      <div class="slide__body">
        <span class="slide__tag">${c.tag} · ${c.code}</span>
        <h3>${c.name}</h3>
        <p>${c.note}</p>
        <dl>
          <div><dt>Turns</dt><dd>${c.turns}</dd></div>
          <div><dt>Current</dt><dd>${c.current}</dd></div>
          <div><dt>Peak field</dt><dd>${c.field}</dd></div>
          <div><dt>Cold head</dt><dd>${c.temp}</dd></div>
        </dl>
      </div>
    </article>`).join('');

  dots.innerHTML = COILS.map((c, i) => `<button class="cdot" type="button" data-dot="${i}" aria-label="Show ${c.name}" aria-current="${i === 0}"></button>`).join('');

  function go(next) {
    index = (next + COILS.length) % COILS.length;
    track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
    counter.innerHTML = `<b>${String(index + 1).padStart(2, '0')}</b> / ${String(COILS.length).padStart(2, '0')}`;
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
