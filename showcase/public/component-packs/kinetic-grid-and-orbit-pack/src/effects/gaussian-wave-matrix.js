/* ============================================================
   Gaussian wave matrix — Kinetic Grid & Orbit
   A 14 × 9 tile matrix. Every pointer move seeds a damped
   Gaussian bump; each frame the field is rebuilt from the live
   wavefronts, so the grid behaves like a struck membrane.
   ============================================================ */

export const meta = {
  slug: 'gaussian-wave-matrix',
  name: 'Gaussian wave matrix',
  blurb: 'A struck membrane of 126 tiles. Drag across it to seed Gaussian wavefronts, click to hit it hard, and watch the energy damp back to flat.',
  hint: 'drag or click the matrix',
  kind: 'Wave',
  render: '126 tiles',
  tags: ['grid', 'wave', 'pointer'],
  root: 'fx-gwm',
  tall: false,
};

export const html = `
  <div class="fx-gwm" data-fx="gaussian-wave-matrix" tabindex="0" role="application" aria-label="Wave matrix: move the pointer across the tiles or click to send a wave">
    <div class="fx-gwm__grid" data-grid aria-hidden="true"></div>
    <div class="fx-gwm__axis" aria-hidden="true">
      <span>σ 1.9</span><span>λ 2.0</span>
    </div>
    <div class="fx-gwm__hud">
      <span class="fx-gwm__live"><i></i> field live</span>
      <span class="fx-gwm__hint">drag or click the matrix</span>
      <span data-read>A 0.00 · 0 waves</span>
    </div>
  </div>
`;

export const css = `
.fx-gwm{position:absolute;inset:0;overflow:hidden;background:radial-gradient(120% 100% at 50% 120%,#121815 0%,#0b0d0c 70%);
  outline:none;border-radius:inherit;--mint:#2EE59D}
.fx-gwm:focus-visible{box-shadow:inset 0 0 0 2px var(--mint)}
.fx-gwm *{box-sizing:border-box}

.fx-gwm__grid{position:absolute;inset:30px 14px 34px;display:grid;grid-template-columns:repeat(14,minmax(0,1fr));
  grid-template-rows:repeat(9,minmax(0,1fr));gap:5px}
.fx-gwm__cell{position:relative;border-radius:2px;background:#1b201c;border:1px solid rgba(242,242,242,.06);
  transform:translate3d(0,calc(var(--i,0) * -14px),0) scale(calc(1 + var(--i,0) * .2));
  will-change:transform;
  --i:0}
.fx-gwm__cell::before{content:"";position:absolute;inset:0;border-radius:inherit;background:#2EE59D;opacity:calc(var(--i,0) * 2)}
.fx-gwm__cell::after{content:"";position:absolute;inset:0;border-radius:inherit;
  box-shadow:0 0 0 1px rgba(46,229,157,calc(var(--i,0) * .8)),0 calc(var(--i,0) * 8px) calc(var(--i,0) * 16px) rgba(46,229,157,.22)}

.fx-gwm__hud{position:absolute;left:14px;bottom:12px;right:14px;display:flex;align-items:center;justify-content:space-between;
  gap:12px;font:9px/1 "Commit Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:#77807a;pointer-events:none}
.fx-gwm__live{display:inline-flex;align-items:center;gap:7px}
.fx-gwm__live i{width:5px;height:5px;border-radius:50%;background:var(--mint);box-shadow:0 0 10px rgba(46,229,157,.8)}
.fx-gwm__axis{position:absolute;right:14px;top:12px;display:flex;gap:12px;font:9px/1 "Commit Mono",monospace;
  letter-spacing:.12em;text-transform:uppercase;color:#495049;pointer-events:none}
.fx-gwm__axis span+span::before{content:"·";margin-right:12px;color:#2b312c}
.fx-gwm__read{color:#a9b3ac}
.fx-gwm__hint{color:#5b645e;letter-spacing:.1em}
@media (max-width:720px){.fx-gwm__hint{display:none}}
@media (max-width:560px){
  .fx-gwm__grid{inset:24px 9px 28px;gap:4px}
  .fx-gwm__axis{display:none}
  .fx-gwm__hud{font-size:8px;letter-spacing:.1em}
}
`;

export function create(root, options = {}) {
  const COLS = 14;
  const ROWS = 9;
  const grid = root.querySelector('[data-grid]');
  const read = root.querySelector('[data-read]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const opts = Object.assign({ amplitude: 1, reach: 1 }, options);

  const cells = [];
  for (let r = 0; r < ROWS; r += 1) {
    for (let c = 0; c < COLS; c += 1) {
      const el = document.createElement('div');
      el.className = 'fx-gwm__cell';
      el.dataset.r = String(r);
      el.dataset.c = String(c);
      grid.appendChild(el);
      cells.push({ el, cx: 0, cy: 0, r, c });
    }
  }

  let ripples = [];
  let W = 0, H = 0;
  let visible = true, paused = false, raf = 0, peak = 0;
  let pointerAt = 0, lastInject = 0, lastAmbient = performance.now(), lastRender = 0;

  function measure() {
    const rect = grid.getBoundingClientRect();
    W = rect.width; H = rect.height;
    for (const cell of cells) {
      const r = cell.el.getBoundingClientRect();
      cell.cx = r.left - rect.left + r.width / 2;
      cell.cy = r.top - rect.top + r.height / 2;
      cell.size = r.width;
    }
  }

  function addRipple(x, y, amp, speed, life, sigma) {
    ripples.push({ x, y, t0: performance.now(), amp, speed, life, sigma });
    if (ripples.length > 26) ripples.shift();
    kick();
  }

  function frame(now) {
    if (now - lastRender < 30) {
      raf = visible && !paused ? requestAnimationFrame(frame) : 0;
      return;
    }
    lastRender = now;
    /* drop dead fronts */
    ripples = ripples.filter((w) => (now - w.t0) / 1000 < w.life);

    /* an unhurried idle strike keeps the card alive */
    if (!reduced && now - pointerAt > 1300 && now - lastAmbient > 1800) {
      lastAmbient = now;
      const x = W * (0.22 + Math.random() * 0.56);
      const y = H * (0.26 + Math.random() * 0.48);
      ripples.push({ x, y, t0: now, amp: 0.95 * opts.amplitude, speed: 130, life: 2.4, sigma: 33 });
    }

    peak = 0;
    for (const cell of cells) {
      let z = 0;
      for (let k = 0; k < ripples.length; k += 1) {
        const w = ripples[k];
        const age = (now - w.t0) / 1000;
        if (age > w.life) continue;
        const radius = w.speed * age;
        const d = Math.hypot(cell.cx - w.x, cell.cy - w.y);
        const band = d - radius;
        if (Math.abs(band) > w.sigma * 3) continue;
        const decay = Math.exp(-age * 0.85);
        const ring = Math.exp(-(band * band) / (2 * w.sigma * w.sigma)) * decay * w.amp;
        /* a young front also lifts the tiles right under it */
        const core = Math.exp(-(d * d) / (2 * Math.pow(w.sigma * 1.4, 2))) * Math.max(0, 1 - age * 5.5) * w.amp;
        z += ring + core;
      }
      const v = Math.min(1.9, Math.max(0, z));
      cell.el.style.setProperty('--i', v.toFixed(3));
      if (v > peak) peak = v;
    }

    root.dataset.energy = peak.toFixed(3);
    root.dataset.ripples = String(ripples.length);
    read.textContent = `A ${peak.toFixed(2)} · ${ripples.length} wave${ripples.length === 1 ? '' : 's'}`;

    if (visible && !paused && (!reduced || ripples.length)) raf = requestAnimationFrame(frame);
    else raf = 0;
  }

  function kick() {
    if (!raf && visible && !paused) raf = requestAnimationFrame(frame);
  }

  function local(e) {
    const rect = grid.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function onMove(e) {
    const now = performance.now();
    pointerAt = now;
    if (now - lastInject < 68) return;
    lastInject = now;
    const p = local(e);
    if (p.x < 0 || p.y < 0 || p.x > W || p.y > H) return;
    addRipple(p.x, p.y, 1.1 * opts.amplitude, 240 * opts.reach, 1.5, 21);
  }

  function onDown(e) {
    const p = local(e);
    addRipple(p.x, p.y, 2.4 * opts.amplitude, 300 * opts.reach, 1.8, 30);
    lastAmbient = performance.now();
    root.dataset.hits = String((Number(root.dataset.hits) || 0) + 1);
  }

  function onKey(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    addRipple(W / 2, H / 2, 2.4 * opts.amplitude, 300, 1.8, 30);
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerdown', onDown);
  root.addEventListener('keydown', onKey);

  const ro = new ResizeObserver(() => { measure(); });
  ro.observe(grid);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    root.dataset.offscreen = visible ? '0' : '1';
    if (visible) kick();
  }, { threshold: 0.02 });
  io.observe(root);

  measure();
  lastRender = performance.now();
  addRipple(W * 0.36, H * 0.5, 1.9, 270, 1.9, 28);

  return {
    reset() {
      ripples = [];
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      for (const cell of cells) cell.el.style.setProperty('--i', '0');
      peak = 0;
      pointerAt = performance.now();
      lastAmbient = performance.now();
      root.dataset.energy = '0';
      root.dataset.ripples = '0';
      root.dataset.hits = '0';
      read.textContent = 'A 0.00 · 0 waves';
      setTimeout(kick, 2000);
    },
    pause() { paused = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    resume() { paused = false; kick(); },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('keydown', onKey);
      root.innerHTML = '';
    },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="gaussian-wave-matrix"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'gaussian-wave-matrix';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-gwm'), options);
}
