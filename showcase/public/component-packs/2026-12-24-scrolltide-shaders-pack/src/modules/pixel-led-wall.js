import { define } from '../_kit.js';

/* 08 — Pixel LED wall
   A matrix of phosphor LED cells driven by diagonal kinetic pulses.
   Brightness sharpens toward the wave crest, cyan through the body and
   amber at the hottest pixels; the pointer adds a local beam boost.
   Diagonal, Ripple and Scan patterns are selectable. */

export const meta = {
  slug: 'pixel-led-wall',
  name: 'Pixel LED wall',
  group: 'ASCII, Paper, Pixel & Light',
  blurb: 'A high-energy matrix of phosphor LED cells swept by diagonal kinetic pulses. Brightness sharpens toward the crest — dim slate at rest, electric cyan through the wave and warm amber at the hottest pixels — with Diagonal, Ripple and Scan patterns and a pointer beam boost.',
  hint: 'switch Diagonal, Ripple or Scan · move the pointer to boost nearby LEDs'
};

const html = `
<div class="fx-plw__inner" data-root>
  <canvas class="fx-plw__canvas" data-canvas aria-label="Matrix of phosphor LEDs pulsing in diagonal waves"></canvas>
  <div class="fx-plw__glass" aria-hidden="true"></div>

  <div class="fx-plw__hud">
    <span class="fx-plw__tag"><i aria-hidden="true"></i>PIXEL · LED WALL</span>
    <span class="fx-plw__read" data-read>DIAGONAL · 37 × 26 · 58% LIT</span>
  </div>

  <div class="fx-plw__controls" role="group" aria-label="LED patterns">
    <button class="fx-plw__btn" type="button" data-mode="diagonal" aria-pressed="true">Diagonal</button>
    <button class="fx-plw__btn" type="button" data-mode="ripple" aria-pressed="false">Ripple</button>
    <button class="fx-plw__btn" type="button" data-mode="scan" aria-pressed="false">Scan</button>
    <button class="fx-plw__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-plw__hint">PHOSPHOR CELLS · POINTER ADDS A LOCAL BEAM · HOTTEST PIXELS TURN AMBER</p>
</div>
`;

const css = `
.fx-plw{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-plw,.fx-plw *,.fx-plw *::before,.fx-plw *::after{box-sizing:border-box}
.fx-plw__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(80% 70% at 50% 44%,#0B1420 0%,#070A0E 62%,#050608 100%)}
.fx-plw__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-plw__glass{position:absolute;inset:0;pointer-events:none;background:linear-gradient(118deg,rgba(244,244,241,.06) 0%,transparent 22%,transparent 76%,rgba(244,244,241,.04) 100%),radial-gradient(110% 100% at 50% 50%,transparent 56%,rgba(3,4,6,.7) 100%)}
.fx-plw__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-plw__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.34);background:rgba(8,9,12,.68);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-plw__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-plw__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#B7BFCC;font-variant-numeric:tabular-nums;white-space:nowrap;padding:4px 8px;border-radius:999px;background:rgba(8,9,12,.78);border:1px solid rgba(244,244,241,.14)}
.fx-plw__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;gap:6px;flex-wrap:wrap}
.fx-plw__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:56px;padding:0 12px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(10,14,19,.8);color:#E7E9EE;font-family:inherit;font-size:11.5px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-plw__btn:active{transform:scale(.95)}
.fx-plw__btn[aria-pressed="true"]{background:#22D3EE;border-color:transparent;color:#06171C;box-shadow:0 8px 22px rgba(34,211,238,.24)}
.fx-plw__btn[data-pause][aria-pressed="true"]{background:#F59E0B;color:#1A1002;box-shadow:0 8px 22px rgba(245,158,11,.24)}
.fx-plw__btn:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-plw__btn:hover{transform:translateY(-2px);border-color:rgba(34,211,238,.55);background:rgba(18,30,38,.92);color:#F4F4F1}
  .fx-plw__btn[aria-pressed="true"]:hover{background:#67E8F9;color:#06171C}
  .fx-plw__btn[data-pause][aria-pressed="true"]:hover{background:#FBBF24;color:#1A1002}
}
.fx-plw__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:460px){
  .fx-plw__hint,.fx-plw__read{display:none}
  .fx-plw__btn{padding:0 9px;min-width:48px;font-size:10.5px}
}
@media (prefers-reduced-motion:reduce){
  .fx-plw__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-plw__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-plw__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Matrix of phosphor LEDs pulsing in diagonal waves"></canvas>
  <div class="fx-plw__glass pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-plw__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-plw__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>PIXEL · LED WALL</span>
    <span class="fx-plw__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>DIAGONAL · 37 × 26 · 58% LIT</span>
  </div>

  <div class="fx-plw__controls absolute bottom-3.5 left-3.5 z-[5] flex flex-wrap gap-1.5" role="group" aria-label="LED patterns">
    <button class="fx-plw__btn inline-flex min-h-11 min-w-[56px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-3 font-semibold" type="button" data-mode="diagonal" aria-pressed="true">Diagonal</button>
    <button class="fx-plw__btn inline-flex min-h-11 min-w-[56px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-3 font-semibold" type="button" data-mode="ripple" aria-pressed="false">Ripple</button>
    <button class="fx-plw__btn inline-flex min-h-11 min-w-[56px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-3 font-semibold" type="button" data-mode="scan" aria-pressed="false">Scan</button>
    <button class="fx-plw__btn inline-flex min-h-11 min-w-[56px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-3 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-plw__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">PHOSPHOR CELLS · POINTER ADDS A LOCAL BEAM · HOTTEST PIXELS TURN AMBER</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const modeBtns = Array.from(root.querySelectorAll('[data-mode]'));
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  let W = 1, H = 1, dpr = 1;
  let cell = 16, cols = 0, rows = 0;
  let mode = 'diagonal', paused = false, visible = true;
  let clock = 0.9, raf = 0, last = 0, alive = true, acc = 0, litPct = 0;
  let pointer = { x: -1, y: -1 };

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cell = W < 420 ? 12 : 16;
    cols = Math.floor(W / cell);
    rows = Math.floor(H / cell);
    draw();
  }

  function levelAt(gx, gy, t) {
    let v = 0;
    if (mode === 'ripple') {
      const d = Math.hypot(gx - cols / 2, gy - rows / 2);
      v = 0.5 + 0.5 * Math.sin(d * 0.78 - t * 2.7);
    } else if (mode === 'scan') {
      const a = 0.5 + 0.5 * Math.sin(gx * 0.44 - t * 2.9);
      const b = 0.58 + 0.42 * Math.sin(gy * 0.34 + t * 0.9 + gx * 0.08);
      v = a * b + 0.06;
    } else {
      const phase = (gx * 0.5 + gy * 0.86) * 0.94 - t * 3.1;
      v = 0.5 + 0.5 * Math.sin(phase);
    }
    return Math.pow(Math.max(0, Math.min(1, v)), 2.3);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const ox = (W - cols * cell) / 2;
    const oy = (H - rows * cell) / 2;
    const s = cell * 0.6;
    const t = clock;
    let lit = 0;
    let total = 0;
    const pgx = pointer.x >= 0 ? (pointer.x - ox) / cell : -99;
    const pgy = pointer.y >= 0 ? (pointer.y - oy) / cell : -99;

    /* additive glow layer */
    ctx.globalCompositeOperation = 'lighter';
    for (let gy = 0; gy < rows; gy += 1) {
      for (let gx = 0; gx < cols; gx += 1) {
        let v = levelAt(gx, gy, t);
        const pd = Math.hypot(gx - pgx, gy - pgy);
        if (pd < 5.5) v = Math.min(1, v + (1 - pd / 5.5) * 0.85);
        const x = ox + gx * cell + (cell - s) / 2;
        const y = oy + gy * cell + (cell - s) / 2;
        total += 1;
        if (v > 0.16) lit += 1;
        if (v > 0.26) {
          const hot = v > 0.8;
          const a = (v - 0.26) * 0.5;
          ctx.fillStyle = hot ? 'rgba(245,158,11,' + a.toFixed(3) + ')' : 'rgba(34,211,238,' + a.toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(x + s / 2, y + s / 2, s * (1.1 + v * 0.9), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.globalCompositeOperation = 'source-over';

    for (let gy = 0; gy < rows; gy += 1) {
      for (let gx = 0; gx < cols; gx += 1) {
        let v = levelAt(gx, gy, t);
        const pd = Math.hypot(gx - pgx, gy - pgy);
        if (pd < 5.5) v = Math.min(1, v + (1 - pd / 5.5) * 0.85);
        const x = ox + gx * cell + (cell - s) / 2;
        const y = oy + gy * cell + (cell - s) / 2;
        let fill;
        if (v > 0.8) {
          const k = Math.min(1, (v - 0.8) / 0.2);
          fill = 'rgb(' + Math.round(245 + 10 * k) + ',' + Math.round(158 + 72 * k) + ',' + Math.round(11 + 150 * k) + ')';
        } else if (v > 0.12) {
          const k = (v - 0.12) / 0.68;
          fill = 'rgb(' + Math.round(24 + 10 * k) + ',' + Math.round(58 + 128 * k) + ',' + Math.round(78 + 116 * k) + ')';
        } else {
          fill = 'rgba(38,52,66,.58)';
        }
        ctx.fillStyle = fill;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, s, s, s * 0.3);
        else ctx.rect(x, y, s, s);
        ctx.fill();
      }
    }

    /* faint scanline sheen */
    ctx.fillStyle = 'rgba(4,6,9,.16)';
    for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 1);

    litPct = total ? Math.round((lit / total) * 100) : 0;
  }

  function paintRead() {
    readEl.textContent = mode.toUpperCase() + ' · ' + cols + ' × ' + rows + ' · ' + litPct + '% LIT';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    acc += dt;
    if (acc > 0.036) {
      acc = 0;
      draw();
      paintRead();
    }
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
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    if (reduce) { draw(); paintRead(); } else start();
  }
  function onLeave() { pointer.x = -1; pointer.y = -1; if (reduce) draw(); }

  modeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      mode = btn.dataset.mode;
      modeBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.mode === mode ? 'true' : 'false'); });
      draw();
      paintRead();
    });
  });
  pauseBtn.addEventListener('click', function () {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    if (paused) stop(); else start();
  });

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      });
    }, { threshold: 0.01 });
    io.observe(root);
  }

  measure();
  paintRead();
  if (!reduce) start();

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-plw',
  componentName: 'PixelLedWall'
});

export const mount = component.mount;
export const code = component.code;
export default component;
