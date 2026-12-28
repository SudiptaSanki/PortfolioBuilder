import { define } from '../_kit.js';

/* 09 — Quad split grid
   A recursive quadtree grid that subdivides toward a point. Starting from
   one full-bleed cell, every cell whose centre falls inside a radius of
   one-and-a-third its own size splits into four, down to the chosen depth.
   Leaves deepen in tint and line weight with depth; the leaf under the point
   ignites in signal lime. The point follows the pointer, or drifts on its
   own when the pointer leaves; a click pins it. */

export const meta = {
  slug: 'quad-split-grid',
  name: 'Quad split grid',
  group: 'Paper, Pixel & Depth Surfaces',
  blurb: 'A recursive quadtree grid that subdivides toward a point. Every cell whose centre falls within a radius of one-and-a-third its own size splits into four, down to the chosen depth — leaves thicken in line weight and violet tint as they shrink, and the leaf under the point ignites in signal lime. The point follows the pointer, drifts on its own when the pointer leaves, and a click or Pin point locks it in place.',
  hint: 'move the pointer to steer the subdivision · click to pin the point · cycle the depth'
};

const html = `
<div class="fx-qsg__inner" data-root>
  <canvas class="fx-qsg__canvas" data-canvas aria-label="Recursive subdividing quadtree grid responding to pointer position"></canvas>
  <div class="fx-qsg__vignette" aria-hidden="true"></div>

  <div class="fx-qsg__hud">
    <span class="fx-qsg__tag"><i aria-hidden="true"></i>QUAD SPLIT · GRID</span>
    <span class="fx-qsg__read" data-read>1 CELLS · DEPTH 4 · DRIFT</span>
  </div>

  <div class="fx-qsg__controls" role="group" aria-label="Quadtree controls">
    <button class="fx-qsg__btn" type="button" data-depth>Depth · 5</button>
    <button class="fx-qsg__btn" type="button" data-pin aria-pressed="false">Pin point</button>
    <button class="fx-qsg__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-qsg__hint">SPLIT WHEN CENTRE DISTANCE &lt; 1.35 × CELL SIZE · LEAF TINT BY DEPTH</p>
</div>
`;

const css = `
.fx-qsg{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-qsg,.fx-qsg *,.fx-qsg *::before,.fx-qsg *::after{box-sizing:border-box}
.fx-qsg__inner{position:absolute;inset:0;overflow:hidden;background:#08090C}
.fx-qsg__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:crosshair}
.fx-qsg__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(112% 100% at 50% 46%,transparent 60%,rgba(4,5,9,.46) 100%)}
.fx-qsg__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-qsg__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.62);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-qsg__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-qsg__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-qsg__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;flex-wrap:wrap;gap:8px}
.fx-qsg__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.72);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-qsg__btn:active{transform:scale(.95)}
.fx-qsg__btn[aria-pressed="true"]{background:#A78BFA;border-color:transparent;color:#120A24;box-shadow:0 8px 22px rgba(167,139,250,.26)}
.fx-qsg__btn:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (hover:hover){
  .fx-qsg__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.58);background:rgba(24,22,38,.88);color:#F4F4F1}
  .fx-qsg__btn[aria-pressed="true"]:hover{background:#C4B5FD;color:#120A24}
}
.fx-qsg__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-qsg__hint,.fx-qsg__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-qsg__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-qsg__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-qsg__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Recursive subdividing quadtree grid responding to pointer position"></canvas>
  <div class="fx-qsg__vignette pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-qsg__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-qsg__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>QUAD SPLIT · GRID</span>
    <span class="fx-qsg__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>1 CELLS · DEPTH 4 · DRIFT</span>
  </div>

  <div class="fx-qsg__controls absolute bottom-3.5 left-3.5 z-[5] flex flex-wrap gap-2" role="group" aria-label="Quadtree controls">
    <button class="fx-qsg__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-depth>Depth · 5</button>
    <button class="fx-qsg__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pin aria-pressed="false">Pin point</button>
    <button class="fx-qsg__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-qsg__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">SPLIT WHEN CENTRE DISTANCE &lt; 1.35 × CELL SIZE · LEAF TINT BY DEPTH</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const depthBtn = root.querySelector('[data-depth]');
  const pinBtn = root.querySelector('[data-pin]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  let W = 1, H = 1, dpr = 1;
  let maxDepth = 4;
  let paused = false, visible = true;
  let pointer = null, pinned = null;
  let cells = 1, depthUsed = 0;
  let clock = 0.9, raf = 0, last = 0, alive = true;

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(clock);
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0E0C1A');
    bg.addColorStop(0.55, '#08090C');
    bg.addColorStop(1, '#05060A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    let ax, ay, mode;
    if (pinned) { ax = pinned.x; ay = pinned.y; mode = 'PINNED'; }
    else if (pointer) { ax = pointer.x; ay = pointer.y; mode = 'POINTER'; }
    else {
      ax = W * (0.5 + 0.26 * Math.sin(t * 0.55) * Math.cos(t * 0.21));
      ay = H * (0.5 + 0.3 * Math.sin(t * 0.71 + 1.2));
      mode = 'DRIFT';
    }
    mode = pinned ? 'PINNED' : (pointer ? 'POINTER' : 'DRIFT');

    cells = 0;
    depthUsed = 0;
    let hot = null;

    function leaf(x, y, s, depth) {
      cells += 1;
      if (depth > depthUsed) depthUsed = depth;
      const k = depth / Math.max(1, maxDepth);
      /* leaf fill: deepens with depth, drifts subtly in hue */
      ctx.fillStyle = 'rgba(124,58,237,' + (0.035 + k * 0.11).toFixed(3) + ')';
      ctx.fillRect(x, y, s, s);
      ctx.strokeStyle = 'rgba(214,205,254,' + (0.1 + k * 0.3).toFixed(3) + ')';
      ctx.lineWidth = 0.5 + k * 1.1;
      ctx.strokeRect(x + 0.25, y + 0.25, s - 0.5, s - 0.5);
      if (ax >= x && ax < x + s && ay >= y && ay < y + s) hot = { x: x, y: y, s: s, depth: depth };
      if (s > 26 && depth > 0) {
        ctx.fillStyle = 'rgba(196,181,253,.42)';
        ctx.fillRect(x - 1, y - 1, 2, 2);
      }
    }

    function visit(x, y, s, depth) {
      const cxp = x + s * 0.5;
      const cyp = y + s * 0.5;
      const d = Math.hypot(cxp - ax, cyp - ay);
      const limit = s * (1.35 + 0.12 * Math.sin(t * 0.8 + depth));
      if (depth < maxDepth && d < limit && s > 14) {
        const h = s * 0.5;
        visit(x, y, h, depth + 1);
        visit(x + h, y, h, depth + 1);
        visit(x, y + h, h, depth + 1);
        visit(x + h, y + h, h, depth + 1);
      } else {
        leaf(x, y, s, depth);
      }
    }

    visit(0, 0, Math.max(W, H), 0);

    /* hot leaf highlight */
    if (hot) {
      const pad = Math.max(1.5, hot.s * 0.03);
      ctx.fillStyle = 'rgba(163,230,53,.2)';
      ctx.fillRect(hot.x + pad, hot.y + pad, hot.s - pad * 2, hot.s - pad * 2);
      ctx.strokeStyle = '#A3E635';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(hot.x + 1, hot.y + 1, hot.s - 2, hot.s - 2);
    }

    /* attractor crosshair */
    ctx.strokeStyle = 'rgba(163,230,53,.85)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ax - 9, ay); ctx.lineTo(ax + 9, ay);
    ctx.moveTo(ax, ay - 9); ctx.lineTo(ax, ay + 9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(ax, ay, 13 + Math.sin(t * 2.2) * 2, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(163,230,53,.32)';
    ctx.stroke();

    return mode;
  }

  function paintRead(mode) {
    readEl.textContent = cells + ' CELLS · DEPTH ' + maxDepth + ' (USED ' + depthUsed + ') · ' + mode;
  }

  let modeNow = 'DRIFT';

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    modeNow = draw(clock);
    paintRead(modeNow);
    if (!paused && visible) raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || paused || !visible || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function onMove(e) {
    const rect = root.getBoundingClientRect();
    pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (pinned) return;
    if (reduce) { modeNow = draw(clock); paintRead(modeNow); } else start();
  }
  function onLeave() { pointer = null; }
  function onClick(e) {
    const rect = root.getBoundingClientRect();
    const p = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (pinned) { pinned = null; } else { pinned = p; }
    syncPin();
    modeNow = draw(clock);
    paintRead(modeNow);
    if (!reduce) start();
  }
  function syncPin() {
    pinBtn.setAttribute('aria-pressed', pinned ? 'true' : 'false');
    pinBtn.textContent = pinned ? 'Unpin point' : 'Pin point';
  }
  function onPin() {
    if (pinned) pinned = null;
    else if (pointer) pinned = { x: pointer.x, y: pointer.y };
    else pinned = { x: W * 0.5, y: H * 0.5 };
    syncPin();
    modeNow = draw(clock);
    paintRead(modeNow);
    if (!reduce) start();
  }
  function onDepth() {
    maxDepth = maxDepth >= 5 ? 3 : maxDepth + 1;
    depthBtn.textContent = 'Depth · ' + (maxDepth >= 5 ? 3 : maxDepth + 1);
    modeNow = draw(clock);
    paintRead(modeNow);
    if (!reduce) start();
  }
  function onPause() {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    if (paused) stop(); else start();
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('click', onClick);
  depthBtn.addEventListener('click', onDepth);
  pinBtn.addEventListener('click', onPin);
  pauseBtn.addEventListener('click', onPause);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) { if (!paused) start(); } else stop();
      });
    }, { threshold: 0.01 });
    io.observe(root);
  }

  measure();
  modeNow = draw(clock);
  paintRead(modeNow);
  if (!reduce) start();

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('click', onClick);
    depthBtn.removeEventListener('click', onDepth);
    pinBtn.removeEventListener('click', onPin);
    pauseBtn.removeEventListener('click', onPause);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-qsg',
  componentName: 'QuadSplitGrid'
});

export const mount = component.mount;
export const code = component.code;
export default component;
