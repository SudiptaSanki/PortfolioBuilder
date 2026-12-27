import { define } from '../_kit.js';

/* 08 — Grain dissolve reveal
   Two photographs on one canvas. A noise field is thresholded per pixel, so
   raising the threshold eats through the top frame in film grain instead of a
   straight fade. Drag across the frame or let it ping-pong. */

export const meta = {
  slug: 'grain-dissolve-reveal',
  name: 'Grain dissolve reveal',
  group: 'Non-Slop Website Effects',
  blurb: 'Two real photographs on one canvas with a per-pixel noise threshold, so the top frame dissolves in film grain instead of a straight fade.',
  hint: 'drag across the frame to dissolve'
};

const UNDER = 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&amp;fit=crop&amp;w=900&amp;h=620&q=76';
const OVER = 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&amp;fit=crop&amp;w=900&amp;h=620&q=76';

const html = `
<div class="fx-gd" data-root>
  <div class="fx-gd__stage" data-stage tabindex="0" role="img" aria-label="Two photographs dissolving together through a film-grain threshold: an aerial of a shoreline and an aurora. Drag across the frame or use the arrow keys.">
    <canvas class="fx-gd__canvas" data-canvas aria-hidden="true"></canvas>
    <div class="fx-gd__labels" aria-hidden="true">
      <span class="fx-gd__lab fx-gd__lab--a">A · SHELF</span>
      <span class="fx-gd__lab fx-gd__lab--b" data-lab-b>B · AURORA · 0%</span>
    </div>
    <div class="fx-gd__edge" data-edge aria-hidden="true"></div>
    <div class="fx-gd__scan" aria-hidden="true"></div>
  </div>

  <div class="fx-gd__hud">
    <span class="fx-gd__tag">NOISE THRESHOLD · GRAIN</span>
    <span class="fx-gd__read" data-read>THRESHOLD 012</span>
  </div>
  <p class="fx-gd__hint">DRAG TO DISSOLVE · ARROWS · AUTO PING-PONG</p>
</div>
`;

const css = `
.fx-gd{position:relative;width:100%;height:100%;overflow:hidden;background:#05070E;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-gd *,.fx-gd *::before,.fx-gd *::after{box-sizing:border-box}
.fx-gd__stage{position:absolute;inset:0;outline:none;cursor:ew-resize;touch-action:pan-y}
.fx-gd__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-gd__canvas{display:block;width:100%;height:100%}
.fx-gd__labels{position:absolute;left:14px;right:14px;bottom:32px;display:flex;justify-content:space-between;
  pointer-events:none}
.fx-gd__lab{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#F1F5F9;background:rgba(5,7,14,.6);padding:2px 5px;border-radius:2px}
.fx-gd__lab--b{color:#C4B5FD}
.fx-gd__edge{position:absolute;top:0;bottom:0;width:1px;background:rgba(196,181,253,.6);
  box-shadow:0 0 16px rgba(139,92,246,.9);pointer-events:none;will-change:transform}
.fx-gd__scan{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:.35;
  background:repeating-linear-gradient(180deg,rgba(241,245,249,.05) 0 1px,transparent 1px 3px)}
.fx-gd__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:4}
.fx-gd__tag,.fx-gd__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-gd__tag{color:#C4B5FD}
.fx-gd__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-gd__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:4}
@media (prefers-reduced-motion:reduce){.fx-gd__scan{opacity:.2}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#05070E] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-gd__stage absolute inset-0 cursor-ew-resize outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Two photographs dissolving together through a film-grain threshold: an aerial of a shoreline and an aurora. Drag across the frame or use the arrow keys.">
    <canvas class="fx-gd__canvas block h-full w-full" data-canvas aria-hidden="true"></canvas>
    <div class="pointer-events-none absolute inset-x-3.5 bottom-8 flex justify-between">
      <span class="fx-gd__lab">A · SHELF</span>
      <span class="fx-gd__lab fx-gd__lab--b" data-lab-b>B · AURORA · 0%</span>
    </div>
    <div class="fx-gd__edge" data-edge aria-hidden="true"></div>
    <div class="pointer-events-none absolute inset-0 opacity-35 mix-blend-screen [background:repeating-linear-gradient(180deg,rgba(241,245,249,0.05)_0_1px,transparent_1px_3px)]" aria-hidden="true"></div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[4] flex items-baseline justify-between gap-2.5">
    <span class="fx-gd__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#C4B5FD]">NOISE THRESHOLD · GRAIN</span>
    <span class="fx-gd__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>THRESHOLD 012</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">DRAG TO DISSOLVE · ARROWS · AUTO PING-PONG</p>
</div>
`;

const twCss = `
.fx-gd__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-gd__lab{font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.18em;color:#F1F5F9;background:rgba(5,7,14,0.6);padding:2px 5px;border-radius:2px}
.fx-gd__lab--b{color:#C4B5FD}
.fx-gd__edge{position:absolute;top:0;bottom:0;width:1px;background:rgba(196,181,253,0.6);box-shadow:0_0_16px_rgba(139,92,246,0.9);pointer-events:none;will-change:transform}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const ctx = canvas.getContext('2d');
  const edge = root.querySelector('[data-edge]');
  const read = root.querySelector('[data-read]');
  const labB = root.querySelector('[data-lab-b]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = stage.clientWidth || 660;
  let height = stage.clientHeight || 432;
  let threshold = 0.14;
  let target = 0.14;
  let painted = -1;
  let drag = false;
  let direction = 1;
  let hold = 30;
  let idle = true;
  let raf = 0;
  let ready = false;

  const under = new Image();
  const over = new Image();
  under.crossOrigin = 'anonymous';
  over.crossOrigin = 'anonymous';
  under.decoding = 'async';
  over.decoding = 'async';

  const layerUnder = document.createElement('canvas');
  const layerOver = document.createElement('canvas');
  const maskCanvas = document.createElement('canvas');
  let noise = null;
  let noiseW = 0;
  let noiseH = 0;

  function cover(context, image, w, h) {
    const ratio = Math.max(w / image.naturalWidth, h / image.naturalHeight);
    const dw = image.naturalWidth * ratio;
    const dh = image.naturalHeight * ratio;
    context.drawImage(image, (w - dw) / 2, (h - dh) / 2, dw, dh);
  }

  function buildNoise(w, h) {
    noiseW = Math.max(2, Math.round(w / 2));
    noiseH = Math.max(2, Math.round(h / 2));
    noise = new Float32Array(noiseW * noiseH);
    const cells = 34;
    const grid = new Float32Array(cells * cells);
    for (let i = 0; i < grid.length; i += 1) grid[i] = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
    for (let y = 0; y < noiseH; y += 1) {
      for (let x = 0; x < noiseW; x += 1) {
        const gx = (x / noiseW) * (cells - 1);
        const gy = (y / noiseH) * (cells - 1);
        const x0 = Math.floor(gx);
        const y0 = Math.floor(gy);
        const fx = gx - x0;
        const fy = gy - y0;
        const a = grid[y0 * cells + x0];
        const b = grid[y0 * cells + x0 + 1];
        const c = grid[(y0 + 1) * cells + x0];
        const d = grid[(y0 + 1) * cells + x0 + 1];
        const top = a + (b - a) * fx;
        const bottom = c + (d - c) * fx;
        const blob = top + (bottom - top) * fy;
        const grain = Math.random();
        noise[y * noiseW + x] = blob * 0.62 + grain * 0.38;
      }
    }
  }

  function resize() {
    width = stage.clientWidth || width;
    height = stage.clientHeight || height;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    [layerUnder, layerOver, maskCanvas].forEach((node) => {
      node.width = canvas.width;
      node.height = canvas.height;
    });
    buildNoise(canvas.width, canvas.height);
    painted = -1;
    if (ready) {
      paint();
      render();
    }
  }

  function paint() {
    read.textContent = 'THRESHOLD ' + String(Math.round(threshold * 100)).padStart(3, '0');
    labB.textContent = 'B · AURORA · ' + Math.round(threshold * 100) + '%';
    edge.style.transform = 'translate3d(' + (threshold * width).toFixed(1) + 'px,0,0)';
    edge.style.opacity = threshold > 0.02 && threshold < 0.98 ? '0.9' : '0';
  }

  function render() {
    if (!ready) return;
    const key = Math.round(threshold * 220);
    if (key === painted) return;
    painted = key;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(layerUnder, 0, 0);

    const mctx = maskCanvas.getContext('2d');
    const image = mctx.createImageData(w, h);
    const data = image.data;
    let index = 0;
    for (let y = 0; y < h; y += 1) {
      const ny = Math.min(noiseH - 1, Math.floor((y / h) * noiseH));
      for (let x = 0; x < w; x += 1) {
        const nx = Math.min(noiseW - 1, Math.floor((x / w) * noiseW));
        const value = noise[ny * noiseW + nx];
        if (value < threshold) {
          data[index + 3] = 255;
        }
        index += 4;
      }
    }
    mctx.putImageData(image, 0, 0);
    const octx = layerOver.getContext('2d');
    octx.setTransform(1, 0, 0, 1, 0, 0);
    octx.clearRect(0, 0, w, h);
    octx.globalCompositeOperation = 'source-over';
    octx.drawImage(over, 0, 0, w, h);
    octx.globalCompositeOperation = 'destination-in';
    octx.drawImage(maskCanvas, 0, 0);
    octx.globalCompositeOperation = 'source-over';
    ctx.drawImage(layerOver, 0, 0);
  }

  function measure() {
    width = stage.clientWidth || width;
    height = stage.clientHeight || height;
    paint();
  }

  function aim(clientX) {
    const rect = stage.getBoundingClientRect();
    target = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    threshold = target;
    idle = false;
    paint();
    render();
  }

  stage.addEventListener('pointerdown', (event) => { drag = true; aim(event.clientX); }, { signal });
  stage.addEventListener('pointermove', (event) => { if (drag) aim(event.clientX); }, { signal });
  function drop() { if (drag) { drag = false; idle = true; hold = 40; } }
  stage.addEventListener('pointerup', drop, { signal });
  stage.addEventListener('pointercancel', drop, { signal });

  stage.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 0.12 : 0.04;
    let used = true;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') target = Math.min(1, target + step);
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') target = Math.max(0, target - step);
    else used = false;
    if (!used) return;
    event.preventDefault();
    threshold = target;
    idle = false;
    hold = 60;
    paint();
    render();
  }, { signal });

  function tick() {
    if (idle && !reduce && !drag) {
      if (hold > 0) hold -= 1;
      else {
        target += direction * 0.005;
        if (target >= 1) { target = 1; direction = -1; hold = 30; }
        if (target <= 0) { target = 0; direction = 1; hold = 30; }
      }
    }
    if (Math.abs(target - threshold) > 0.002) {
      threshold += (target - threshold) * 0.18;
      paint();
      render();
    }
    raf = window.requestAnimationFrame(tick);
  }

  function boot() {
    if (!under.complete || !over.complete) return;
    if (!under.naturalWidth || !over.naturalWidth) return;
    ready = true;
    const u = layerUnder.getContext('2d');
    u.setTransform(1, 0, 0, 1, 0, 0);
    u.clearRect(0, 0, layerUnder.width, layerUnder.height);
    cover(u, under, layerUnder.width, layerUnder.height);
    const o = layerOver.getContext('2d');
    o.setTransform(1, 0, 0, 1, 0, 0);
    o.clearRect(0, 0, layerOver.width, layerOver.height);
    cover(o, over, layerOver.width, layerOver.height);
    painted = -1;
    render();
  }

  if (window.ResizeObserver) {
    const observer = new window.ResizeObserver(resize);
    observer.observe(stage);
    ac.signal.addEventListener('abort', () => observer.disconnect());
  } else {
    window.addEventListener('resize', resize, { signal });
  }

  let loaded = 0;
  const done = () => {
    loaded += 1;
    boot();
    if (loaded === 2) {
      painted = -1;
      render();
    }
  };
  under.addEventListener('load', done, { signal });
  over.addEventListener('load', done, { signal });
  under.addEventListener('error', () => console.error('[grain-dissolve] photograph A failed'), { signal });
  over.addEventListener('error', () => console.error('[grain-dissolve] photograph B failed'), { signal });
  under.src = 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&fit=crop&w=900&h=620&q=76';
  over.src = 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=900&h=620&q=76';

  resize();
  paint();
  if (!reduce) {
    raf = window.requestAnimationFrame(tick);
    ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  }
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-gd',
  componentName: 'GrainDissolve'
});

export const mount = component.mount;
export const code = component.code;
export default component;
