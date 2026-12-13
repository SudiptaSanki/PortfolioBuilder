/* Camber Aero — airflow page: Cp heat map, ASCII tunnel streaklines (Joukowski
   potential flow), the nose pod that tracks the pointer, popover, carousel. */
import { $, $$, clamp } from './site.js';

/* ------------------------------ colour ramp ------------------------------ */
const STOPS = [
  [-1.6, [186, 245, 255]],
  [-1.05, [34, 211, 238]],
  [-0.75, [6, 132, 164]],
  [-0.48, [10, 92, 118]],
  [-0.26, [13, 62, 84]],
  [-0.08, [14, 40, 62]],
  [0.06, [15, 26, 42]],
  [0.32, [124, 45, 18]],
  [0.62, [249, 115, 22]],
  [1.0, [253, 186, 116]],
];
function ramp(v) {
  const x = clamp(v, -2, 1);
  for (let i = 1; i < STOPS.length; i++) {
    if (x <= STOPS[i][0]) {
      const [a, ca] = STOPS[i - 1];
      const [b, cb] = STOPS[i];
      const t = (x - a) / (b - a || 1);
      return `rgb(${Math.round(ca[0] + (cb[0] - ca[0]) * t)},${Math.round(ca[1] + (cb[1] - ca[1]) * t)},${Math.round(ca[2] + (cb[2] - ca[2]) * t)})`;
    }
  }
  const last = STOPS[STOPS.length - 1][1];
  return `rgb(${last[0]},${last[1]},${last[2]})`;
}

/* ------------------------------- heat map ------------------------------- */
(() => {
  const grid = $('[data-heat]');
  if (!grid) return;
  const COLS = 36, ROWS = 12;
  const read = $('[data-heat-read]');
  const tip = $('[data-tip]');
  const noiseCache = [];
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
    const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
    noiseCache.push((s - Math.floor(s) - 0.5) * 0.05);
  }
  const cpUpper = (x, e, nz) =>
    -1.5 * Math.pow(0.02 / (x + 0.02), 0.38) * Math.pow(1 - x, 0.52) * (1 - 0.26 * e) +
    0.07 - 0.12 * Math.sin(e * 5.4) - 0.05 * Math.cos(x * 22) + nz;
  const cpLower = (x, e, nz) => 0.58 * Math.pow(1 - x, 1.8) + (x < 0.04 ? 0.32 : 0.05) + nz * 0.6;

  let layer = 'upper';
  const cells = [];

  function value(i, j) {
    const x = (i + 0.5) / COLS;
    const e = 1 - (j + 0.5) / ROWS;
    const nz = noiseCache[j * COLS + i];
    const u = cpUpper(x, e, nz);
    const l = cpLower(x, e, nz);
    if (layer === 'upper') return u;
    if (layer === 'lower') return l;
    return l - u;
  }

  function paint() {
    for (let j = 0; j < ROWS; j++) {
      for (let i = 0; i < COLS; i++) {
        const idx = j * COLS + i;
        const v = value(i, j);
        cells[idx].dataset.cp = v.toFixed(2);
        cells[idx].style.background = ramp(v);
      }
    }
  }

  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'gridcell');
      b.tabIndex = j === 0 && i === 0 ? 0 : -1;
      b.dataset.i = String(i);
      b.dataset.j = String(j);
      b.setAttribute('aria-label', `Chord ${((i + 0.5) / COLS).toFixed(2)}, span ${(9 - (j + 0.5) * 0.75).toFixed(1)} metres`);
      cells.push(b);
      grid.appendChild(b);
    }
  }

  function showTip(b) {
    const i = +b.dataset.i, j = +b.dataset.j;
    const cp = parseFloat(b.dataset.cp);
    const x = (i + 0.5) / COLS, eta = 1 - (j + 0.5) / ROWS;
    if (read) read.textContent = `x/c ${x.toFixed(2)} · η ${eta.toFixed(2)} · Cp ${cp.toFixed(2)}`;
    if (!tip) return;
    const r = b.getBoundingClientRect();
    tip.innerHTML = `x/c <b>${x.toFixed(2)}</b> · η <b>${eta.toFixed(2)}</b><br>Cp <b>${cp.toFixed(2)}</b>`;
    tip.style.left = `${r.left + r.width / 2}px`;
    tip.style.top = `${r.top}px`;
    tip.classList.add('on');
  }
  function hideTip() { tip && tip.classList.remove('on'); }

  grid.addEventListener('mouseover', (e) => {
    const b = e.target.closest('button');
    if (b) showTip(b);
  });
  grid.addEventListener('mouseleave', hideTip);
  grid.addEventListener('focusin', (e) => {
    const b = e.target.closest('button');
    if (b) showTip(b);
  });
  grid.addEventListener('focusout', hideTip);

  grid.addEventListener('keydown', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const i = +b.dataset.i, j = +b.dataset.j;
    let ni = i, nj = j;
    if (e.key === 'ArrowRight') ni = Math.min(COLS - 1, i + 1);
    else if (e.key === 'ArrowLeft') ni = Math.max(0, i - 1);
    else if (e.key === 'ArrowDown') nj = Math.min(ROWS - 1, j + 1);
    else if (e.key === 'ArrowUp') nj = Math.max(0, j - 1);
    else return;
    e.preventDefault();
    cells.forEach((c) => (c.tabIndex = -1));
    const next = cells[nj * COLS + ni];
    next.tabIndex = 0;
    next.focus();
  });

  $$('[data-layer]').forEach((b) =>
    b.addEventListener('click', () => {
      layer = b.dataset.layer;
      $$('[data-layer]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      paint();
    })
  );

  paint();
})();

/* -------------------------------- popover -------------------------------- */
(() => {
  const btn = $('[data-pop-btn]');
  const pop = $('[data-pop]');
  if (!btn || !pop) return;
  const set = (open) => {
    pop.dataset.open = String(open);
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    set(pop.dataset.open !== 'true');
  });
  $('[data-pop-close]', pop).addEventListener('click', () => set(false));
  document.addEventListener('click', (e) => {
    if (pop.dataset.open === 'true' && !pop.contains(e.target) && e.target !== btn) set(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && pop.dataset.open === 'true') { set(false); btn.focus(); }
  });
})();

/* --------------------------- ASCII streaklines --------------------------- */
(() => {
  const pre = $('[data-ascii]');
  if (!pre) return;
  const scan = $('[data-scan]');
  const pct = $('[data-ascii-pct]');
  const scrub = $('[data-ascii-scrub]');
  const replay = $('[data-ascii-replay]');

  /* complex helpers */
  const cx = (re, im) => ({ re, im });
  const add = (a, b) => cx(a.re + b.re, a.im + b.im);
  const sub = (a, b) => cx(a.re - b.re, a.im - b.im);
  const mul = (a, b) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
  const div = (a, b) => {
    const d = b.re * b.re + b.im * b.im || 1e-9;
    return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
  };
  const abs = (a) => Math.hypot(a.re, a.im);
  const csqrt = (a) => {
    const r = abs(a);
    return cx(Math.sqrt((r + a.re) / 2), Math.sign(a.im || 1) * Math.sqrt(Math.max(0, (r - a.re) / 2)));
  };

  const C = 1;
  const MU = cx(-0.1, 0.06);
  const R = Math.hypot(C - MU.re, -MU.im);
  const alpha = (4 * Math.PI) / 180;
  const beta = Math.asin(MU.im / R);
  const GAMMA = 4 * Math.PI * R * Math.sin(alpha + beta);

  function velocity(z) {
    const root = csqrt(sub(mul(z, z), cx(4 * C * C, 0)));
    let zeta = div(add(z, root), cx(2, 0));
    if (abs(zeta) < 1) zeta = div(sub(z, root), cx(2, 0));
    const zp = sub(zeta, MU);
    const eia = cx(Math.cos(-alpha), Math.sin(-alpha));
    const eib = cx(Math.cos(alpha), Math.sin(alpha));
    const t1 = mul(cx(1, 0), eia);
    const t2 = div(mul(cx(R * R, 0), eib), mul(zp, zp));
    const t3 = div(cx(0, GAMMA / (2 * Math.PI)), zp);
    const dwdz = add(sub(t1, t2), t3);
    const dzdz = sub(cx(1, 0), div(cx(C * C, 0), mul(zeta, zeta)));
    return div(dwdz, dzdz);
  }

  const poly = [];
  for (let i = 0; i < 200; i++) {
    const th = (2 * Math.PI * i) / 200;
    const z = cx(MU.re + R * Math.cos(th), MU.im + R * Math.sin(th));
    poly.push(add(z, div(cx(C * C, 0), z)));
  }
  const inside = (z) => {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if (a.im > z.im !== b.im > z.im && z.re < ((b.re - a.re) * (z.im - a.im)) / (b.im - a.im) + a.re) c = !c;
    }
    return c;
  };

  const X0 = -3, X1 = 3, Y0 = -0.92, Y1 = 0.92;
  const COLS = window.innerWidth < 720 ? 62 : 100;
  const ROWS = window.innerWidth < 720 ? 17 : 20;

  const lines = [];
  for (let k = 0; k < 13; k++) {
    let z = cx(-2.86, -0.86 + (1.72 * k) / 12);
    const pts = [z];
    for (let s = 0; s < 300; s++) {
      const v = velocity(z);
      if (!isFinite(v.re) || !isFinite(v.im)) break;
      const sp = abs(v);
      const dt = 0.028 / Math.max(0.35, Math.min(2.4, sp));
      const nz = cx(z.re + v.re * dt, z.im - v.im * dt);
      if (abs(nz) > 9) break;
      z = nz;
      pts.push(z);
      if (z.re > 2.86) break;
    }
    lines.push(pts);
  }

  const grid = [];
  for (let r = 0; r < ROWS; r++) grid.push(new Array(COLS).fill(' '));
  const ch = (sp) => (sp >= 1.3 ? '*' : sp >= 1.12 ? '=' : sp >= 0.98 ? '-' : sp >= 0.85 ? ':' : '·');
  const cellW = (X1 - X0) / COLS, cellH = (Y1 - Y0) / ROWS;
  const toCol = (x) => Math.round((x - X0) / cellW - 0.5);
  const toRow = (y) => Math.round((Y1 - y) / cellH - 0.5);

  lines.forEach((line) => {
    let last = null;
    for (let i = 0; i < line.length; i++) {
      const p = line[i];
      const sp = abs(velocity(p));
      const steps = i === 0 ? 1 : Math.max(1, Math.ceil(Math.hypot(p.re - line[i - 1].re, p.im - line[i - 1].im) / (cellW * 0.45)));
      for (let k = 0; k <= steps; k++) {
        const q = i === 0 ? p : cx(line[i - 1].re + ((p.re - line[i - 1].re) * k) / steps, line[i - 1].im + ((p.im - line[i - 1].im) * k) / steps);
        const c = toCol(q.re), r = toRow(q.im);
        if (c < 0 || c >= COLS || r < 0 || r >= ROWS) continue;
        if (last) {
          const dc = c - last[0], dr = r - last[1];
          const n = Math.max(Math.abs(dc), Math.abs(dr));
          for (let t = 1; t <= n; t++) {
            const cc = Math.round(last[0] + (dc * t) / n);
            const rr = Math.round(last[1] + (dr * t) / n);
            if (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS && grid[rr][cc] === ' ') grid[rr][cc] = ch(sp);
          }
        } else if (grid[r][c] === ' ') grid[r][c] = ch(sp);
        last = [c, r];
      }
    }
  });
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = X0 + (c + 0.5) * cellW, y = Y1 - (r + 0.5) * cellH;
      if (inside(cx(x, y))) grid[r][c] = '#';
    }
  }
  const rowsText = grid.map((r) => r.join(''));

  /* fit the character grid to the frame */
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;left:-9999px;top:0;white-space:pre;font-family:"Commit Mono",monospace;font-size:100px';
  probe.textContent = '0'.repeat(10);
  document.body.appendChild(probe);
  const perEm = probe.getBoundingClientRect().width / 10 / 100;
  probe.remove();
  const fit = () => {
    const w = pre.clientWidth - (parseFloat(getComputedStyle(pre).paddingLeft) || 0) * 2;
    const size = Math.max(5.5, Math.min(22, w / COLS / perEm));
    pre.style.fontSize = `${size.toFixed(2)}px`;
  };
  fit();
  const dims = $('[data-ascii-dims]');
  if (dims) dims.textContent = `${COLS} × ${ROWS} characters · 13 streaklines`;
  window.addEventListener('resize', () => { fit(); paint(); });

  let sweep = 1;
  function paint() {
    const cut = Math.round(sweep * COLS);
    pre.textContent = rowsText.map((row) => row.slice(0, cut).padEnd(COLS, ' ')).join('\n');
    if (scan) {
      const w = pre.clientWidth;
      scan.style.left = `${cut * (w / COLS)}px`;
      scan.style.opacity = sweep >= 1 || sweep <= 0 ? '0' : '.85';
    }
    if (pct) pct.textContent = `${Math.round(sweep * 100)} % swept`;
    if (scrub) scrub.value = String(Math.round(sweep * 100));
  }

  let raf = 0;
  function animate(from = 0) {
    cancelAnimationFrame(raf);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { sweep = 1; paint(); return; }
    const t0 = performance.now();
    const dur = 1700;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      sweep = from + (1 - from) * k;
      paint();
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  scrub.addEventListener('input', () => {
    cancelAnimationFrame(raf);
    sweep = Math.max(0, Math.min(1, parseInt(scrub.value, 10) / 100));
    paint();
  });
  replay.addEventListener('click', () => { sweep = 0; paint(); animate(0); });

  paint();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (e.isIntersecting) { animate(0); io.disconnect(); }
    });
  }, { threshold: 0.3 });
  io.observe(pre);
})();

/* --------------------------------- pod ---------------------------------- */
(() => {
  const svg = $('[data-pod]');
  if (!svg) return;
  const read = $('[data-pod-read]');
  const lock = $('[data-lock]');
  const pupils = $$('[data-pupil]', svg);
  const eyes = $$('[data-eye]', svg);
  let locked = false;

  lock && lock.addEventListener('click', () => {
    locked = !locked;
    lock.setAttribute('aria-pressed', String(locked));
  });

  let tx = 0, ty = 0;
  function track(e) {
    if (locked) return;
    const r = svg.getBoundingClientRect();
    const ex = r.left + r.width * 0.56;
    const ey = r.top + r.height * 0.48;
    const dx = clamp((e.clientX - ex) / (r.width * 0.55), -1, 1);
    const dy = clamp((e.clientY - ey) / (r.height * 0.55), -1, 1);
    tx = dx; ty = dy;
    apply(dx, dy);
  }
  function apply(dx, dy) {
    pupils.forEach((p, i) => {
      const lim = i === 0 ? 10 : 7;
      p.setAttribute('transform', `translate(${(dx * lim).toFixed(2)} ${(dy * lim).toFixed(2)})`);
    });
    if (read) {
      read.innerHTML = `AZ <b>${dx >= 0 ? '+' : '−'}${Math.abs(dx * 38).toFixed(1)}°</b> · EL <b>${dy >= 0 ? '+' : '−'}${Math.abs(dy * 24).toFixed(1)}°</b>`;
    }
  }
  document.addEventListener('pointermove', track, { passive: true });
  document.addEventListener('pointerleave', () => apply(0, 0));
  apply(0, 0);
})();

/* ------------------------------- carousel -------------------------------- */
(() => {
  const root = $('[data-carousel]');
  if (!root) return;
  const track = $('[data-car-track]', root);
  const slides = $$('.car-slide', track);
  const dots = $('[data-car-dots]', root);
  const prev = $('[data-car-prev]', root);
  const next = $('[data-car-next]', root);
  let i = 0;

  dots.innerHTML = slides
    .map((_, k) => `<button type="button" data-dot="${k}" aria-current="${k === 0}" aria-label="Note ${k + 1}"></button>`)
    .join('');

  function go(n, focus = false) {
    i = (n + slides.length) % slides.length;
    track.style.transform = `translateX(-${i * 100}%)`;
    $$('[data-dot]', dots).forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    slides.forEach((s, k) => s.setAttribute('aria-hidden', String(k !== i)));
    if (focus) slides[i].setAttribute('tabindex', '-1');
  }
  prev.addEventListener('click', () => go(i - 1));
  next.addEventListener('click', () => go(i + 1));
  dots.addEventListener('click', (e) => {
    const b = e.target.closest('[data-dot]');
    if (b) go(+b.dataset.dot);
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
  });
  let sx = null;
  track.addEventListener('pointerdown', (e) => { sx = e.clientX; });
  track.addEventListener('pointerup', (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 42) go(dx < 0 ? i + 1 : i - 1);
    sx = null;
  });
  go(0);
})();
