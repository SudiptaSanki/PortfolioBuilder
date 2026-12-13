import { define } from '../_kit.js';

/* 27 — Halftone hover
   A dot matrix that samples a base image and grows the dots near the
   pointer. CMYK lays one ink per channel; duotone keeps it to two. */

export const meta = {
  slug: 'halftone-hover',
  name: 'Halftone hover',
  group: '10 Website Effects',
  blurb: 'A dot matrix that swells under the pointer. CMYK lays a different ink on every third cell; duotone keeps it to violet and bone.',
  hint: 'move across it, then switch to duotone'
};

const html = `
<div class="gx-ht__stage" data-stage data-palette="cmyk" data-dots="0">
  <div class="gx-ht__bar">
    <span class="gx-ht__brand">SCREEN 45°</span>
    <span class="gx-ht__read" data-read>HALFTONE · CMYK</span>
    <button class="gx-ht__toggle" type="button" data-toggle aria-pressed="false">Duotone</button>
  </div>
  <div class="gx-ht__frame" data-frame>
    <canvas class="gx-ht__canvas" data-canvas></canvas>
    <p class="gx-ht__hint" aria-hidden="true">move to swell the dots</p>
  </div>
</div>
`;

const css = `
.gx-ht{position:relative;width:100%;height:100%;overflow:hidden;background:#07090E;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ht *,.gx-ht *::before,.gx-ht *::after{box-sizing:border-box}
.gx-ht__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-ht__bar{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid rgba(226,238,250,.1)}
.gx-ht__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-ht__read{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#FF7BA8}
.gx-ht__toggle{appearance:none;border:1px solid rgba(226,238,250,.18);background:transparent;color:#B6C2CF;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;text-transform:uppercase;
  padding:4px 8px;border-radius:2px;cursor:pointer}
.gx-ht__toggle:hover{border-color:rgba(255,123,168,.6);color:#FFB7CC}
.gx-ht__frame{position:relative;flex:1;min-height:0;cursor:crosshair;overflow:hidden}
.gx-ht__canvas{display:block;width:100%;height:100%}
.gx-ht__hint{position:absolute;left:50%;bottom:9px;transform:translateX(-50%);margin:0;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(233,239,246,.3);pointer-events:none}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#07090E] text-[#E9EFF6]" data-stage data-palette="cmyk" data-dots="0">
  <div class="flex items-center gap-2 border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">SCREEN 45°</span>
    <span class="ml-auto font-mono text-[8px] tracking-[0.1em] text-[#FF7BA8]" data-read>HALFTONE · CMYK</span>
    <button class="rounded-sm border border-[rgba(226,238,250,0.18)] px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#B6C2CF] hover:border-[rgba(255,123,168,0.6)]" type="button" data-toggle aria-pressed="false">Duotone</button>
  </div>
  <div class="relative min-h-0 flex-1 cursor-crosshair overflow-hidden" data-frame>
    <canvas class="block h-full w-full" data-canvas></canvas>
    <p class="pointer-events-none absolute bottom-2 left-1/2 m-0 -translate-x-1/2 font-mono text-[7px] uppercase tracking-[0.16em] text-[rgba(233,239,246,0.3)]" aria-hidden="true">move to swell the dots</p>
  </div>
</div>
`;

const twCss = `
div[data-gx="halftone-hover"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const frame = root.querySelector('[data-frame]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const toggle = root.querySelector('[data-toggle]');
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const signal = ac.signal;

  const INKS = {
    cmyk: ['#2BB8B0', '#E0537F', '#D8A94A'],
    duotone: ['#9E8CFF', '#E9EFF6']
  };

  let W = 0;
  let H = 0;
  let dpr = 1;
  let raf = 0;
  let alive = true;
  let palette = 'cmyk';
  let px = -999;
  let py = -999;
  let dots = 0;
  let lastDraw = 0;
  let t = 0;
  const GAP = 11;

  function size() {
    const rect = frame.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function base(x, y) {
    const nx = x / W;
    const ny = y / H;
    const wave = Math.sin(nx * 5.2 + t * 0.9) * 0.5 + 0.5;
    const halo = Math.exp(-(((nx - 0.62) ** 2) + ((ny - 0.42) ** 2)) * 7);
    return Math.min(1, wave * 0.55 + halo * 0.75 + (1 - ny) * 0.18);
  }

  function draw() {
    if (!alive) return;
    const now = performance.now();
    if (now - lastDraw < 28) { raf = window.requestAnimationFrame(draw); return; }
    lastDraw = now;
    t += 0.016;
    ctx.fillStyle = '#07090E';
    ctx.fillRect(0, 0, W, H);

    const inks = INKS[palette];
    dots = 0;

    for (let y = GAP / 2; y < H; y += GAP) {
      for (let x = GAP / 2; x < W; x += GAP) {
        let v = base(x, y);

        if (px > -100) {
          const dx = x - px;
          const dy = y - py;
          const d = Math.sqrt(dx * dx + dy * dy);
          v += Math.max(0, 1 - d / 92) * 0.75;
        }

        v = Math.min(1, v);
        const r = Math.pow(v, 1.45) * (GAP * 0.52);
        if (r < 0.6) continue;

        const col = Math.floor(x / GAP);
        const row = Math.floor(y / GAP);
        const ink = inks[(col + row * 2) % inks.length];

        ctx.globalAlpha = 0.28 + v * 0.6;
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        dots += 1;
      }
    }
    ctx.globalAlpha = 1;

    stage.dataset.dots = String(dots);
    read.textContent = 'HALFTONE · ' + palette.toUpperCase() + ' · ' + dots;
    raf = window.requestAnimationFrame(draw);
  }

  frame.addEventListener('pointermove', (event) => {
    const rect = frame.getBoundingClientRect();
    px = event.clientX - rect.left;
    py = event.clientY - rect.top;
  }, { signal });

  frame.addEventListener('pointerleave', () => {
    px = -999;
    py = -999;
  }, { signal });

  toggle.addEventListener('click', () => {
    palette = palette === 'cmyk' ? 'duotone' : 'cmyk';
    toggle.textContent = palette === 'cmyk' ? 'Duotone' : 'CMYK';
    toggle.setAttribute('aria-pressed', palette === 'duotone' ? 'true' : 'false');
    stage.dataset.palette = palette;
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
  rootClass: 'gx-ht',
  componentName: 'HalftoneHover'
});

export const mount = component.mount;
export const code = component.code;
export default component;
