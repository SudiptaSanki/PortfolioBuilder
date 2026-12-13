import { define } from '../_kit.js';

/* 23 — Heat map
   Every pointer sample stamps a soft blob; clicks stamp a wide one.
   Blobs cool down and fade, so the trail remembers where you went
   without ever filling the frame. */

export const meta = {
  slug: 'heat-map',
  name: 'Heat map',
  group: '10 Website Effects',
  blurb: 'A live thermal overlay that records the pointer path and stamps harder on click. Two palettes, and the trail cools as you watch.',
  hint: 'sweep the frame, then click'
};

const html = `
<div class="gx-hm2__stage" data-stage data-palette="thermal" data-samples="0">
  <div class="gx-hm2__bar">
    <span class="gx-hm2__brand">SIGNAL</span>
    <span class="gx-hm2__read" data-read>SAMPLES 0 · THERMAL</span>
    <button class="gx-hm2__toggle" type="button" data-palette-btn aria-pressed="false">Ice</button>
  </div>
  <div class="gx-hm2__frame" data-frame>
    <canvas class="gx-hm2__canvas" data-canvas></canvas>
    <span class="gx-hm2__grid" aria-hidden="true"></span>
    <p class="gx-hm2__hint" aria-hidden="true">move · click to stamp</p>
  </div>
</div>
`;

const css = `
.gx-hm2{position:relative;width:100%;height:100%;overflow:hidden;background:#07090E;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-hm2 *,.gx-hm2 *::before,.gx-hm2 *::after{box-sizing:border-box}
.gx-hm2__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-hm2__bar{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid rgba(226,238,250,.1)}
.gx-hm2__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-hm2__read{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#FF7BA8}
.gx-hm2__toggle{appearance:none;border:1px solid rgba(226,238,250,.18);background:transparent;color:#B6C2CF;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;text-transform:uppercase;
  padding:4px 8px;border-radius:2px;cursor:pointer}
.gx-hm2__toggle:hover{border-color:rgba(53,224,208,.6);color:#8FF3E9}
.gx-hm2__frame{position:relative;flex:1;min-height:0;cursor:crosshair;overflow:hidden}
.gx-hm2__canvas{position:relative;z-index:2;display:block;width:100%;height:100%}
.gx-hm2__grid{position:absolute;inset:0;z-index:1;pointer-events:none;
  background-image:linear-gradient(to right,rgba(226,238,250,.05) 1px,transparent 1px),
    linear-gradient(to bottom,rgba(226,238,250,.05) 1px,transparent 1px);
  background-size:26px 26px}
.gx-hm2__hint{position:absolute;left:50%;bottom:9px;z-index:3;transform:translateX(-50%);margin:0;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(233,239,246,.3);pointer-events:none}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#07090E] text-[#E9EFF6]" data-stage data-palette="thermal" data-samples="0">
  <div class="flex items-center gap-2 border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">SIGNAL</span>
    <span class="ml-auto font-mono text-[8px] tracking-[0.1em] text-[#FF7BA8]" data-read>SAMPLES 0 · THERMAL</span>
    <button class="rounded-sm border border-[rgba(226,238,250,0.18)] px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#B6C2CF] hover:border-[rgba(53,224,208,0.6)]" type="button" data-palette-btn aria-pressed="false">Ice</button>
  </div>
  <div class="relative min-h-0 flex-1 cursor-crosshair overflow-hidden" data-frame>
    <canvas class="relative z-[2] block h-full w-full" data-canvas></canvas>
    <span class="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_right,rgba(226,238,250,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(226,238,250,0.05)_1px,transparent_1px)] [background-size:26px_26px]" aria-hidden="true"></span>
    <p class="pointer-events-none absolute bottom-2 left-1/2 z-[3] m-0 -translate-x-1/2 font-mono text-[7px] uppercase tracking-[0.16em] text-[rgba(233,239,246,0.3)]" aria-hidden="true">move · click to stamp</p>
  </div>
</div>
`;

const twCss = `
div[data-gx="heat-map"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const frame = root.querySelector('[data-frame]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const toggle = root.querySelector('[data-palette-btn]');
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const signal = ac.signal;

  const PALETTES = {
    thermal: { core: '#FFF3C0', mid: '#FF7B3C', edge: 'rgba(122,31,255,0)' },
    ice: { core: '#F0FFFF', mid: '#35E0D0', edge: 'rgba(36,82,200,0)' }
  };

  let W = 0;
  let H = 0;
  let dpr = 1;
  let raf = 0;
  let alive = true;
  let palette = 'thermal';
  let samples = 0;
  let lastSpawn = 0;
  let pointer = null;
  let lastDraw = 0;
  let seeded = false;
  const blobs = [];

  function size() {
    const rect = frame.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn(x, y, radius, weight) {
    blobs.push({ x, y, r: radius, w: weight, life: 1 });
    samples += 1;
    stage.dataset.samples = String(samples);
    read.textContent = 'SAMPLES ' + samples + ' · ' + palette.toUpperCase();
  }

  function draw() {
    if (!alive) return;
    if (!seeded && W > 20) {
      seeded = true;
      blobs.push({ x: W * 0.28, y: H * 0.38, r: 42, w: 0.62, life: 0.85 });
      blobs.push({ x: W * 0.62, y: H * 0.56, r: 34, w: 0.55, life: 0.72 });
      blobs.push({ x: W * 0.46, y: H * 0.26, r: 26, w: 0.5, life: 0.6 });
    }
    const stamp = performance.now();
    if (stamp - lastDraw < 28) { raf = window.requestAnimationFrame(draw); return; }
    lastDraw = stamp;
    const p = PALETTES[palette];

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#07090E';
    ctx.fillRect(0, 0, W, H);

    ctx.globalCompositeOperation = 'lighter';
    for (let i = blobs.length - 1; i >= 0; i -= 1) {
      const blob = blobs[i];
      blob.life -= 0.006;
      if (blob.life <= 0) {
        blobs.splice(i, 1);
        continue;
      }
      const r = blob.r * (0.7 + 0.3 * blob.life);
      const g = ctx.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, r);
      g.addColorStop(0, p.core);
      g.addColorStop(0.35, p.mid);
      g.addColorStop(1, p.edge);
      ctx.globalAlpha = Math.max(0, blob.life) * blob.w;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(blob.x, blob.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';

    if (pointer) {
      ctx.strokeStyle = 'rgba(233,239,246,.35)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 7, 0, Math.PI * 2);
      ctx.stroke();
    }

    raf = window.requestAnimationFrame(draw);
  }

  frame.addEventListener('pointermove', (event) => {
    const rect = frame.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    pointer = { x, y };
    const now = performance.now();
    if (now - lastSpawn > 26) {
      spawn(x, y, 26, 0.55);
      lastSpawn = now;
    }
  }, { signal });

  frame.addEventListener('pointerdown', (event) => {
    const rect = frame.getBoundingClientRect();
    spawn(event.clientX - rect.left, event.clientY - rect.top, 54, 0.9);
    pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }, { signal });

  frame.addEventListener('pointerleave', () => { pointer = null; }, { signal });

  toggle.addEventListener('click', () => {
    palette = palette === 'thermal' ? 'ice' : 'thermal';
    toggle.textContent = palette === 'thermal' ? 'Ice' : 'Thermal';
    toggle.setAttribute('aria-pressed', palette === 'ice' ? 'true' : 'false');
    stage.dataset.palette = palette;
    read.textContent = 'SAMPLES ' + samples + ' · ' + palette.toUpperCase();
  }, { signal });

  const observer = new ResizeObserver(size);
  observer.observe(frame);
  size();
  draw();

  return () => {
    alive = false;
    ac.abort();
    observer.disconnect();
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-hm2',
  componentName: 'HeatMap'
});

export const mount = component.mount;
export const code = component.code;
export default component;
