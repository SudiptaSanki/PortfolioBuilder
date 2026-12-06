/* ============================================================
   Magnetic cell repulsion — Kinetic Grid & Orbit
   A field of rounded squares on individual springs. The pointer
   pushes cells away, they tilt with the push and spring back; a
   click sends an impulse through the whole field.
   ============================================================ */

export const meta = {
  slug: 'magnetic-cell-repulsion',
  name: 'Magnetic cell repulsion',
  blurb: 'Ninety-six rounded cells, each on its own spring. The pointer pushes them apart and tilts them as it passes; a click sends an impulse rippling through the field.',
  hint: 'move through the field · click to pulse',
  kind: 'Spring',
  render: '96 springs',
  tags: ['grid', 'pointer'],
  root: 'fx-mcr',
  tall: false,
};

export const html = `
  <div class="fx-mcr" data-fx="magnetic-cell-repulsion" tabindex="0" role="application" aria-label="Magnetic cell field: move the pointer through the cells to part them, click to pulse the field">
    <div class="fx-mcr__field" data-field aria-hidden="true"></div>
    <div class="fx-mcr__reticle" aria-hidden="true"><i></i></div>
    <div class="fx-mcr__hint">move through the field · click to pulse</div>
    <div class="fx-mcr__hud">
      <span class="fx-mcr__live"><i></i> k 0.18 · ζ 0.78</span>
      <span data-read>0 parted</span>
    </div>
  </div>
`;

export const css = `
.fx-mcr{position:absolute;inset:0;overflow:hidden;background:radial-gradient(100% 100% at 50% 0%,#151a17 0%,#0c0f0e 66%,#090b0a 100%);
  outline:none;border-radius:inherit;--mint:#2EE59D;--px:50%;--py:50%;--rx:0}
.fx-mcr:focus-visible{box-shadow:inset 0 0 0 2px var(--mint)}
.fx-mcr *{box-sizing:border-box}

.fx-mcr__field{position:absolute;inset:36px 18px 34px;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));
  grid-template-rows:repeat(8,minmax(0,1fr));gap:7px}
.fx-mcr__cell{position:relative;border-radius:7px;border:1px solid rgba(242,242,242,.07);
  background:#171b18;will-change:transform;
  transform:translate3d(0,0,0) rotate(0deg) scale(1)}
.fx-mcr__cell::after{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--mint);
  opacity:calc(var(--f,0) * .5);transition:opacity .12s linear}
.fx-mcr__cell::before{content:"";position:absolute;inset:0;border-radius:inherit;
  box-shadow:inset 0 0 0 1px rgba(46,229,157,calc(var(--f,0) * .8))}

.fx-mcr__reticle{position:absolute;left:var(--px);top:var(--py);width:0;height:0;pointer-events:none;opacity:var(--rx)}
.fx-mcr__reticle i{position:absolute;left:-23px;top:-23px;width:46px;height:46px;border-radius:50%;
  border:1px solid rgba(46,229,157,.55)}
.fx-mcr__reticle i::before,.fx-mcr__reticle i::after{content:"";position:absolute;background:rgba(46,229,157,.7)}
.fx-mcr__reticle i::before{left:22px;top:-5px;width:1px;height:10px}
.fx-mcr__reticle i::after{left:-5px;top:22px;width:10px;height:1px}

.fx-mcr__hint{position:absolute;left:16px;top:14px;font:9px/1 "Commit Mono",monospace;letter-spacing:.14em;
  text-transform:uppercase;color:#59625c;pointer-events:none}
.fx-mcr__hud{position:absolute;left:14px;right:14px;bottom:12px;display:flex;align-items:center;justify-content:space-between;
  gap:12px;font:9px/1 "Commit Mono",monospace;letter-spacing:.13em;text-transform:uppercase;color:#78817b;pointer-events:none}
.fx-mcr__live{display:inline-flex;align-items:center;gap:7px}
.fx-mcr__live i{width:5px;height:5px;border-radius:50%;background:var(--mint);box-shadow:0 0 10px rgba(46,229,157,.8)}
@media (max-width:560px){
  .fx-mcr__hint{left:12px;top:11px;font-size:7.5px;letter-spacing:.1em}
  .fx-mcr__field{inset:24px 10px 26px;gap:5px}
  .fx-mcr__cell{border-radius:5px}
  .fx-mcr__hud{font-size:8px;letter-spacing:.08em}
}
`;

export function create(root, options = {}) {
  const COLS = 12;
  const ROWS = 8;
  const field = root.querySelector('[data-field]');
  const read = root.querySelector('[data-read]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const opts = Object.assign({ reach: 1, push: 1 }, options);

  const cells = [];
  for (let r = 0; r < ROWS; r += 1) {
    for (let c = 0; c < COLS; c += 1) {
      const el = document.createElement('div');
      el.className = 'fx-mcr__cell';
      el.dataset.r = String(r);
      el.dataset.c = String(c);
      field.appendChild(el);
      cells.push({
        el,
        hx: 0, hy: 0,
        x: 0, y: 0, vx: 0, vy: 0,
        tx: 0, ty: 0, tilt: 0, scale: 1,
      });
    }
  }

  let W = 0, H = 0, gap = 7;
  let px = -9999, py = -9999;
  let inside = false;
  let visible = true, paused = false;
  let raf = 0;
  let parted = 0;

  function measure() {
    const rect = field.getBoundingClientRect();
    W = rect.width; H = rect.height;
    gap = parseFloat(getComputedStyle(field).columnGap) || 7;
    const cw = (W - gap * (COLS - 1)) / COLS;
    const ch = (H - gap * (ROWS - 1)) / ROWS;
    for (const cell of cells) {
      const c = Number(cell.el.dataset.c);
      const r = Number(cell.el.dataset.r);
      cell.hx = c * (cw + gap) + cw / 2;
      cell.hy = r * (ch + gap) + ch / 2;
    }
  }

  function frame() {
    raf = 0;
    const reach = (Math.min(W, H) * 0.62 + 90) * opts.reach;
    const strength = 26 * opts.push * (reduced ? 0.4 : 1);
    const k = 0.18;
    const damp = 0.78;
    let maxSpeed = 0;
    let count = 0;

    for (const cell of cells) {
      let force = 0;
      let nx = 0;
      let ny = 0;
      if (inside) {
        const dx = cell.hx + cell.x - px;
        const dy = cell.hy + cell.y - py;
        const d = Math.hypot(dx, dy) || 1;
        if (d < reach) {
          force = 1 - d / reach;
          nx = dx / d;
          ny = dy / d;
        }
      }
      const push = force * force * strength;
      cell.tx = nx * push;
      cell.ty = ny * push;
      cell.vx += (cell.tx - cell.x) * k;
      cell.vy += (cell.ty - cell.y) * k;
      cell.vx *= damp;
      cell.vy *= damp;
      cell.x += cell.vx;
      cell.y += cell.vy;
      const tilt = (nx * force * 13) * (reduced ? 0.4 : 1) + (cell.y * 0.12);
      const scale = 1 - force * 0.16;
      cell.tilt += ((tilt * 1 + (ny * force * 6)) - cell.tilt) * 0.18;
      cell.scale += (scale - cell.scale) * 0.18;

      if (Math.abs(cell.x) + Math.abs(cell.y) > 0.15 || force > 0.02) {
        cell.el.style.transform = `translate3d(${cell.x.toFixed(2)}px,${cell.y.toFixed(2)}px,0) rotate(${cell.tilt.toFixed(2)}deg) scale(${cell.scale.toFixed(3)})`;
        cell.el.style.setProperty('--f', force.toFixed(3));
      } else if (cell.el.style.transform !== '' || cell.el.style.getPropertyValue('--f') !== '0') {
        cell.el.style.transform = '';
        cell.el.style.setProperty('--f', '0');
      }

      if (force > 0.12) count += 1;
      const speed = Math.abs(cell.vx) + Math.abs(cell.vy);
      if (speed > maxSpeed) maxSpeed = speed;
    }

    parted = count;
    root.dataset.parted = String(parted);
    root.dataset.energy = maxSpeed.toFixed(3);
    read.textContent = `${parted} parted`;

    const settled = maxSpeed < 0.03 && !inside;
    if (visible && !paused && !settled) raf = requestAnimationFrame(frame);
  }

  function kick() {
    if (!raf && visible && !paused) raf = requestAnimationFrame(frame);
  }

  function local(e) {
    const rect = field.getBoundingClientRect();
    px = e.clientX - rect.left;
    py = e.clientY - rect.top;
    root.style.setProperty('--px', `${Math.round(e.clientX - root.getBoundingClientRect().left)}px`);
    root.style.setProperty('--py', `${Math.round(e.clientY - root.getBoundingClientRect().top)}px`);
  }

  function onMove(e) {
    inside = true;
    root.style.setProperty('--rx', '1');
    local(e);
    kick();
  }

  function onLeave() {
    inside = false;
    px = -9999; py = -9999;
    root.style.setProperty('--rx', '0');
    kick();
  }

  function onDown(e) {
    inside = true;
    local(e);
    const cx = px;
    const cy = py;
    for (const cell of cells) {
      const dx = cell.hx - cx;
      const dy = cell.hy - cy;
      const d = Math.hypot(dx, dy) || 1;
      const impulse = (1 - Math.min(1, d / (Math.min(W, H) * 0.9))) * 9;
      cell.vx += (dx / d) * impulse;
      cell.vy += (dy / d) * impulse;
    }
    root.dataset.hits = String((Number(root.dataset.hits) || 0) + 1);
    kick();
  }

  function onKey(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    inside = true;
    px = W / 2; py = H / 2;
    root.style.setProperty('--px', `${W / 2}px`);
    root.style.setProperty('--py', `${H / 2}px`);
    root.style.setProperty('--rx', '1');
    onDown({ clientX: field.getBoundingClientRect().left + W / 2, clientY: field.getBoundingClientRect().top + H / 2 });
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerdown', onDown);
  root.addEventListener('pointerleave', onLeave);
  root.addEventListener('keydown', onKey);

  const ro = new ResizeObserver(() => { measure(); kick(); });
  ro.observe(field);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    root.dataset.offscreen = visible ? '0' : '1';
    if (visible) kick(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }, { threshold: 0.02 });
  io.observe(root);

  measure();
  /* one welcome pulse so the field is legible before the first hand */
  px = W * 0.32; py = H * 0.5;
  inside = true;
  for (const cell of cells) {
    const dx = cell.hx - px;
    const dy = cell.hy - py;
    const d = Math.hypot(dx, dy) || 1;
    cell.vx += (dx / d) * 6;
    cell.vy += (dy / d) * 6;
  }
  inside = false;
  px = -9999; py = -9999;
  kick();

  return {
    reset() {
      inside = false;
      px = -9999; py = -9999;
      for (const cell of cells) {
        cell.x = 0; cell.y = 0; cell.vx = 0; cell.vy = 0; cell.tilt = 0; cell.scale = 1;
        cell.el.style.transform = '';
        cell.el.style.setProperty('--f', '0');
      }
      root.dataset.parted = '0';
      root.dataset.hits = '0';
      root.dataset.energy = '0.000';
      root.style.setProperty('--rx', '0');
      read.textContent = '0 parted';
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
    },
    pause() { paused = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    resume() { paused = false; kick(); },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointerleave', onLeave);
      root.removeEventListener('keydown', onKey);
      root.innerHTML = '';
    },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="magnetic-cell-repulsion"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'magnetic-cell-repulsion';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-mcr'), options);
}
