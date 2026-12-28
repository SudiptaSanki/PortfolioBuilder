import { define } from '../_kit.js';

/* 06 — ASCII sonar type
   A monospace character grid lit by concentric sonar rings. Rings are born
   where the pointer moves and expand outward; every cell samples the ring
   field and picks a glyph from a density ramp, colour-coded from slate to
   cyan to amber at the crest. */

export const meta = {
  slug: 'ascii-sonar-type',
  name: 'ASCII sonar type',
  group: 'Glass & Elastic Backdrops',
  blurb: 'A live monospace character grid lit by concentric ASCII pulse waves. Rings are born wherever the pointer travels, expand outward, and every cell picks a glyph from a density ramp — slate when quiet, cyan on the wave, amber at the crest. Scroll, click or tap to send a pulse.',
  hint: 'move the pointer to ripple from it · click to send a pulse · Pause freezes the field'
};

const html = `
<div class="fx-ast__inner" data-root>
  <canvas class="fx-ast__canvas" data-canvas aria-label="ASCII character grid rippling in concentric sonar waves"></canvas>
  <div class="fx-ast__scan" aria-hidden="true"></div>

  <div class="fx-ast__hud">
    <span class="fx-ast__tag"><i aria-hidden="true"></i>ASCII · SONAR TYPE</span>
    <span class="fx-ast__read" data-read>RINGS 00 · ORIGIN 50,50</span>
  </div>

  <div class="fx-ast__controls" role="group" aria-label="Sonar controls">
    <button class="fx-ast__btn" type="button" data-pulse>Send pulse</button>
    <button class="fx-ast__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-ast__hint">GLYPH RAMP .:-=+*#%@ · POINTER LEAVES A RING TRAIL</p>
</div>
`;

const css = `
.fx-ast{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-ast,.fx-ast *,.fx-ast *::before,.fx-ast *::after{box-sizing:border-box}
.fx-ast__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(90% 80% at 50% 50%,#0B141B 0%,#070A0F 60%,#050609 100%)}
.fx-ast__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:crosshair}
.fx-ast__scan{position:absolute;inset:0;pointer-events:none;opacity:.28;background:repeating-linear-gradient(180deg,rgba(244,244,241,.09) 0 1px,transparent 1px 3px)}
.fx-ast__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-ast__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.32);background:rgba(8,9,12,.72);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-ast__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-ast__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-ast__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;gap:8px}
.fx-ast__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(10,14,19,.82);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-ast__btn:active{transform:scale(.95)}
.fx-ast__btn[aria-pressed="true"]{background:#22D3EE;border-color:transparent;color:#06171C;box-shadow:0 8px 22px rgba(34,211,238,.24)}
.fx-ast__btn:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-ast__btn:hover{transform:translateY(-2px);border-color:rgba(34,211,238,.55);background:rgba(18,30,38,.92);color:#F4F4F1}
  .fx-ast__btn[aria-pressed="true"]:hover{background:#67E8F9;color:#06171C}
}
.fx-ast__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-ast__hint,.fx-ast__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-ast__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-ast__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-ast__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="ASCII character grid rippling in concentric sonar waves"></canvas>
  <div class="fx-ast__scan pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-ast__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-ast__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>ASCII · SONAR TYPE</span>
    <span class="fx-ast__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>RINGS 00 · ORIGIN 50,50</span>
  </div>

  <div class="fx-ast__controls absolute bottom-3.5 left-3.5 z-[5] flex gap-2" role="group" aria-label="Sonar controls">
    <button class="fx-ast__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pulse>Send pulse</button>
    <button class="fx-ast__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-ast__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">GLYPH RAMP .:-=+*#%@ · POINTER LEAVES A RING TRAIL</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const pulseBtn = root.querySelector('[data-pulse]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const RAMP = ' .:-=+*#%@';
  let W = 1, H = 1, dpr = 1;
  let cell = 14, rowH = 18;
  let pulses = [];
  let origin = { x: 0.5, y: 0.5 };
  let paused = false, visible = true;
  let clock = 0, raf = 0, last = 0, alive = true, pauseAcc = 0;
  let nextAuto = 0.8, lastPaint = 0;

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(1.5, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cell = W < 420 ? 12 : 14;
    rowH = W < 420 ? 16 : 18;
    draw();
  }

  function spawn(x, y, strength) {
    pulses.push({ x: x, y: y, born: clock, power: strength || 1 });
    if (pulses.length > 7) pulses.shift();
  }

  function fieldAt(px, py) {
    let sum = 0;
    for (let i = 0; i < pulses.length; i += 1) {
      const p = pulses[i];
      const age = clock - p.born;
      if (age < 0 || age > 4.2) continue;
      const d = Math.hypot(px - p.x, py - p.y);
      const front = age * 168;
      const band = Math.exp(-Math.abs(d - front) * 0.036);
      const wave = Math.sin((d - front) * 0.15);
      const fade = Math.exp(-age * 0.72);
      sum += band * wave * fade * p.power;
    }
    /* quiet ambient heartbeat so the field is never dead */
    const amb = Math.sin(Math.hypot(px - W * 0.5, py - H * 0.5) * 0.06 - clock * 1.4) * 0.09;
    return sum + amb;
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const cols = Math.ceil(W / cell);
    const rows = Math.ceil(H / rowH);
    ctx.font = '600 12px "Commit Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let r = 0; r < rows; r += 1) {
      const py = r * rowH + rowH * 0.5;
      for (let c = 0; c < cols; c += 1) {
        const px = c * cell + cell * 0.5;
        const v = fieldAt(px, py);
        const a = Math.min(1, Math.abs(v));
        if (a < 0.055) {
          /* sparse background dust */
          if ((c * 13 + r * 7) % 11 === 0) {
            ctx.fillStyle = 'rgba(155,163,180,.2)';
            ctx.fillText('.', px, py);
          }
          continue;
        }
        const gi = Math.min(RAMP.length - 1, Math.max(1, Math.round(a * (RAMP.length - 1))));
        if (v > 0.78) ctx.fillStyle = 'rgba(245,158,11,' + (0.55 + a * 0.45).toFixed(2) + ')';
        else if (v > 0.5) ctx.fillStyle = 'rgba(244,244,241,' + (0.6 + a * 0.4).toFixed(2) + ')';
        else if (v > 0.14) ctx.fillStyle = 'rgba(34,211,238,' + (0.42 + a * 0.58).toFixed(2) + ')';
        else ctx.fillStyle = 'rgba(125,211,252,' + (0.18 + a * 0.4).toFixed(2) + ')';
        ctx.fillText(RAMP[gi], px, py);
      }
    }

    /* origin crosshair */
    const ox = origin.x * W, oy = origin.y * H;
    ctx.strokeStyle = 'rgba(245,158,11,.8)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(ox - 7, oy); ctx.lineTo(ox + 7, oy);
    ctx.moveTo(ox, oy - 7); ctx.lineTo(ox, oy + 7);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(W * 0.5, H * 0.5, 3, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(34,211,238,.5)';
    ctx.stroke();
  }

  function paintRead() {
    const ox = Math.round(origin.x * 100), oy = Math.round(origin.y * 100);
    readEl.textContent = 'RINGS ' + String(pulses.length).padStart(2, '0') + ' · ORIGIN ' + ox + ',' + oy;
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    pulses = pulses.filter(function (p) { return clock - p.born < 4.4; });

    if (clock > nextAuto) {
      spawn(W * 0.5, H * 0.5, 1);
      nextAuto = clock + 1.9;
    }

    pauseAcc += dt;
    if (pauseAcc > 0.036) {
      pauseAcc = 0;
      draw();
    }
    if (clock - lastPaint > 0.25) {
      lastPaint = clock;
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

  let trailAt = 0;
  function onMove(e) {
    const rect = root.getBoundingClientRect();
    origin.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    origin.y = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
    if (!reduce && clock - trailAt > 0.22) {
      trailAt = clock;
      spawn(origin.x * W, origin.y * H, 0.72);
    }
    if (reduce) { origin.x = origin.x; draw(); paintRead(); }
    else start();
  }
  function onLeave() { /* keep the last origin */ }
  function onCanvasClick(e) {
    const rect = canvas.getBoundingClientRect();
    origin.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    origin.y = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
    spawn(origin.x * W, origin.y * H, 1.25);
    if (reduce) { clock += 0.8; draw(); paintRead(); }
    else start();
  }
  function onPulse() {
    spawn(origin.x * W, origin.y * H, 1.25);
    if (reduce) { clock += 0.8; draw(); paintRead(); }
    else start();
  }
  function onPause() {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    if (paused) stop(); else start();
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('click', onCanvasClick);
  pulseBtn.addEventListener('click', onPulse);
  pauseBtn.addEventListener('click', onPause);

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
  if (reduce) {
    clock = 1.15;
    spawn(W * 0.5, H * 0.5, 1.2);
    draw();
    paintRead();
  } else {
    spawn(W * 0.5, H * 0.5, 1);
    paintRead();
    start();
  }

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('click', onCanvasClick);
    pulseBtn.removeEventListener('click', onPulse);
    pauseBtn.removeEventListener('click', onPause);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ast',
  componentName: 'AsciiSonarType'
});

export const mount = component.mount;
export const code = component.code;
export default component;
