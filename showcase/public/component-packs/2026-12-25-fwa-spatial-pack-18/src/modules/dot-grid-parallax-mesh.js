import { define } from '../_kit.js';

/* 11 — Dot-grid parallax mesh
   A dot grid drawn on canvas whose points rise, dip or roll around the
   pointer. Three modes (Plane, Peak, Tide) change the wave; the pointer reads
   back its local grid coordinates, the loop pauses off-screen and reduced
   motion draws a single static frame. */

export const meta = {
  slug: 'dot-grid-parallax-mesh',
  name: 'Dot-grid parallax mesh',
  group: 'Unzip & Desktop Metaphors',
  blurb: 'A canvas dot grid whose points lift, dip or roll toward the pointer, with three live modes — Plane, Peak and Tide — that change the wave. Moving the pointer displaces the mesh in parallax, and the readout tracks the pointer in grid space.',
  hint: 'move the pointer across the dots · cycle the mode'
};

const html = `
<div class="fx-dgm__inner" data-root>
  <div class="fx-dgm__head">
    <p class="fx-dgm__read" data-read>Plane · grid 22 × 12</p>
    <button class="fx-dgm__mode" type="button" data-mode-btn>Peak mode</button>
  </div>
  <div class="fx-dgm__stage" data-stage>
    <canvas class="fx-dgm__canvas" data-canvas role="img" aria-label="Dot grid mesh that bends around the pointer"></canvas>
  </div>
  <p class="fx-dgm__hint">Dots at three depths follow the pointer</p>
</div>
`;

const css = `
.fx-dgm{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-dgm,.fx-dgm *,.fx-dgm *::before,.fx-dgm *::after{box-sizing:border-box}
.fx-dgm__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:16px;background:radial-gradient(88% 82% at 50% 36%,#162333 0%,#0C0F14 62%,#080B10 100%)}
.fx-dgm__head{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fx-dgm__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#7DD3FC;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-dgm__mode{appearance:none;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(245,158,11,.5);background:rgba(245,158,11,.14);color:#FDE68A;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-dgm__mode:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-dgm__mode:active{transform:scale(.95)}
@media (hover:hover){.fx-dgm__mode:hover{background:#F59E0B;border-color:#F59E0B;color:#1A1206}}
.fx-dgm__stage{position:relative;flex:1;min-height:0;border-radius:18px;border:1px solid rgba(234,240,246,.1);overflow:hidden;background:#0B1017;cursor:crosshair;touch-action:none}
.fx-dgm__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-dgm__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(183,194,207,.62);text-transform:uppercase}
@container (max-width:390px){
  .fx-dgm__inner{padding:10px;gap:6px}
  .fx-dgm__read{font-size:7.5px}
  .fx-dgm__mode{padding:0 12px;font-size:10.5px}
  .fx-dgm__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-dgm__mode{transition:none !important}
}
`;

const twHtml = `
<div class="fx-dgm__inner absolute inset-0 flex flex-col gap-2 p-4" data-root>
  <div class="fx-dgm__head flex items-center justify-between gap-2.5">
    <p class="fx-dgm__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read>Plane · grid 22 × 12</p>
    <button class="fx-dgm__mode min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-mode-btn>Peak mode</button>
  </div>
  <div class="fx-dgm__stage relative min-h-0 flex-1 cursor-crosshair touch-none overflow-hidden rounded-2xl" data-stage>
    <canvas class="fx-dgm__canvas absolute inset-0 block h-full w-full" data-canvas role="img" aria-label="Dot grid mesh that bends around the pointer"></canvas>
  </div>
  <p class="fx-dgm__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">Dots at three depths follow the pointer</p>
</div>
`;

const twCss = css;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const modeBtn = root.querySelector('[data-mode-btn]');
  const ctx = canvas.getContext('2d');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const MODES = [
    { name: 'Plane', next: 'Peak mode' },
    { name: 'Peak', next: 'Tide mode' },
    { name: 'Tide', next: 'Plane mode' }
  ];
  const COLS = 22;
  const ROWS = 12;
  let mode = 0;
  let W = 1;
  let H = 1;
  let dpr = 1;
  let px = 0.5;
  let py = 0.5;
  let tx = 0.5;
  let ty = 0.5;
  let clock = 0;
  let raf = 0;
  let last = 0;
  let alive = true;
  let visible = true;

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0D1622');
    bg.addColorStop(0.6, '#0B1017');
    bg.addColorStop(1, '#080C12');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const mx = px * W;
    const my = py * H;
    const cellX = W / (COLS + 1);
    const cellY = H / (ROWS + 1);
    for (let r = 1; r <= ROWS; r += 1) {
      for (let c = 1; c <= COLS; c += 1) {
        const bx = c * cellX;
        const by = r * cellY;
        const dx = bx - mx;
        const dy = by - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const reach = Math.max(W, H) * 0.34;
        const fall = Math.max(0, 1 - dist / reach);
        const lift = fall * fall * Math.min(cellX, cellY) * 3.4;
        let ox = 0;
        let oy = 0;
        let size = 1.5 + fall * 1.6;
        let hue = 0;
        if (mode === 0) {
          oy = -lift;
          ox = (-dx / (dist + 1)) * fall * 6;
        } else if (mode === 1) {
          oy = -lift * 1.4;
          size += fall * 2.2;
          hue = fall;
        } else {
          oy = Math.sin(dist * 0.055 - t * 2.6) * (8 + fall * 22);
          ox = Math.cos(dist * 0.04 - t * 1.8) * 4 * fall;
          hue = fall * 0.7;
        }
        const depth = 0.45 + (r / ROWS) * 0.55;
        const alpha = 0.22 + depth * 0.5 + fall * 0.3;
        const cx = bx + ox;
        const cy = by + oy;
        if (hue > 0.35) {
          ctx.fillStyle = 'rgba(245,158,11,' + Math.min(1, alpha).toFixed(3) + ')';
        } else if (fall > 0.14) {
          ctx.fillStyle = 'rgba(125,211,252,' + Math.min(1, alpha).toFixed(3) + ')';
        } else {
          ctx.fillStyle = 'rgba(196,214,232,' + Math.min(1, alpha * 0.85).toFixed(3) + ')';
        }
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(0.6, size * depth), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (px >= 0 && px <= 1) {
      ctx.strokeStyle = 'rgba(245,158,11,.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(mx, my, 26 + Math.sin(t * 3) * 3, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function loop(now) {
    raf = 0;
    if (!alive || reduce) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    px += (tx - px) * Math.min(1, dt * 8);
    py += (ty - py) * Math.min(1, dt * 8);
    draw(clock);
    if (visible) raf = window.requestAnimationFrame(loop);
  }
  function start() {
    if (reduce || raf || !visible) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function measure() {
    const r = stage.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(80, r.width);
    H = Math.max(80, r.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(clock);
  }

  function paintMode() {
    readEl.textContent = MODES[mode].name + ' · grid ' + COLS + ' × ' + ROWS;
    modeBtn.textContent = MODES[mode].next;
    root.setAttribute('data-mode', MODES[mode].name.toLowerCase());
  }
  function onMode() {
    mode = (mode + 1) % MODES.length;
    paintMode();
    if (reduce) { draw(1.2); return; }
    start();
  }
  function onMove(e) {
    const r = stage.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    const ny = Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(1, r.height)));
    tx = nx;
    ty = ny;
    if (reduce) { px = nx; py = ny; draw(1.2); }
    readEl.textContent = MODES[mode].name + ' · x ' + nx.toFixed(2) + ' · y ' + ny.toFixed(2);
    root.setAttribute('data-px', nx.toFixed(2));
    start();
  }
  function onLeave() {
    tx = 0.5;
    ty = 0.5;
    if (reduce) { px = 0.5; py = 0.5; draw(1.2); }
  }

  modeBtn.addEventListener('click', onMode);
  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerleave', onLeave);

  measure();
  paintMode();
  if (reduce) draw(1.2); else start();

  let ro = null;
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(measure);
    ro.observe(stage);
  } else {
    window.addEventListener('resize', measure);
  }
  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      });
    }, { threshold: 0.01 });
    io.observe(stage);
  }

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect(); else window.removeEventListener('resize', measure);
    if (io) io.disconnect();
    modeBtn.removeEventListener('click', onMode);
    stage.removeEventListener('pointermove', onMove);
    stage.removeEventListener('pointerleave', onLeave);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dgm',
  componentName: 'DotGridParallaxMesh'
});

export const mount = component.mount;
export const code = component.code;
export default component;
