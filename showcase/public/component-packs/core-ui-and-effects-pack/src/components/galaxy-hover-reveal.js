import { define } from '../_kit.js';

/* 21 — Galaxy hover reveal
   A dim starfield sits under a nebula that only shows through a
   radial hole at the pointer. Stars drift slowly; the hole widens
   while the pointer is down. */

export const meta = {
  slug: 'galaxy-hover-reveal',
  name: 'Galaxy hover reveal',
  group: '10 Website Effects',
  blurb: 'A dim field of stars with a nebula hiding underneath. The pointer opens a soft radial hole in the dust and the galaxy shows through.',
  hint: 'move the pointer across the frame'
};

const html = `
<div class="gx-gh__stage" data-stage>
  <div class="gx-gh__bar">
    <span class="gx-gh__brand">DEEP FIELD</span>
    <span class="gx-gh__read" data-read>MOVE TO REVEAL</span>
  </div>
  <div class="gx-gh__frame" data-frame>
    <canvas class="gx-gh__canvas" data-canvas></canvas>
    <div class="gx-gh__hint" data-hint aria-hidden="true">drag to widen</div>
  </div>
</div>
`;

const css = `
.gx-gh{position:relative;width:100%;height:100%;overflow:hidden;background:#07090E;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-gh *,.gx-gh *::before,.gx-gh *::after{box-sizing:border-box}
.gx-gh__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-gh__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-gh__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-gh__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#9E8CFF}
.gx-gh__frame{position:relative;flex:1;min-height:0;cursor:crosshair;overflow:hidden}
.gx-gh__canvas{display:block;width:100%;height:100%}
.gx-gh__hint{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.18em;text-transform:uppercase;
  color:rgba(233,239,246,.32);pointer-events:none}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#07090E] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">DEEP FIELD</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#9E8CFF]" data-read>MOVE TO REVEAL</span>
  </div>
  <div class="relative min-h-0 flex-1 cursor-crosshair overflow-hidden" data-frame>
    <canvas class="block h-full w-full" data-canvas></canvas>
    <div class="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 font-mono text-[7px] uppercase tracking-[0.18em] text-[rgba(233,239,246,0.32)]" data-hint aria-hidden="true">drag to widen</div>
  </div>
</div>
`;

const twCss = `
div[data-gx="galaxy-hover-reveal"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const frame = root.querySelector('[data-frame]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const signal = ac.signal;

  let W = 0;
  let H = 0;
  let dpr = 1;
  let raf = 0;
  let alive = true;
  let px = -999;
  let py = -999;
  let radius = 78;
  let pressed = false;
  let tick = 0;
  let lastDraw = 0;

  const stars = [];
  const bright = [];
  for (let i = 0; i < 170; i += 1) {
    stars.push({ x: Math.random(), y: Math.random(), r: Math.random() * 0.9 + 0.3, p: Math.random() * 6.28 });
  }
  for (let i = 0; i < 60; i += 1) {
    bright.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.5 + 0.6, p: Math.random() * 6.28 });
  }

  function size() {
    const rect = frame.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function nebula(alpha) {
    const blobs = [
      [0.32, 0.42, 0.52, '#3A1E6E'],
      [0.62, 0.58, 0.46, '#0F4C63'],
      [0.78, 0.3, 0.34, '#6E1F52'],
      [0.46, 0.72, 0.4, '#1B3A6B']
    ];
    blobs.forEach((blob, i) => {
      const cx = blob[0] * W + Math.sin(tick * 0.004 + i) * 8;
      const cy = blob[1] * H + Math.cos(tick * 0.005 + i) * 6;
      const r = blob[2] * Math.min(W, H) * (0.8 + 0.2 * Math.sin(tick * 0.003 + i));
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, blob[3]);
      g.addColorStop(0.55, blob[3]);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = alpha;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function dust() {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0A0D13');
    g.addColorStop(0.5, '#0D111A');
    g.addColorStop(1, '#080B10');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    stars.forEach((star) => {
      const tw = 0.5 + 0.5 * Math.sin(tick * 0.02 + star.p);
      ctx.globalAlpha = 0.3 + tw * 0.42;
      ctx.fillStyle = '#9FB0C6';
      ctx.beginPath();
      ctx.arc(star.x * W, star.y * H, star.r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;
    const vig = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.1, W / 2, H / 2, Math.max(W, H) * 0.8);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);
  }

  function reveal() {
    const r = radius;
    ctx.save();
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.clip();

    nebula(0.85);
    bright.forEach((star) => {
      const tw = 0.6 + 0.4 * Math.sin(tick * 0.03 + star.p);
      ctx.globalAlpha = 0.5 + tw * 0.5;
      ctx.fillStyle = '#E6F1FF';
      ctx.beginPath();
      ctx.arc(star.x * W, star.y * H, star.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.restore();

    const ring = ctx.createRadialGradient(px, py, r * 0.72, px, py, r);
    ring.addColorStop(0, 'rgba(158,140,255,0)');
    ring.addColorStop(0.8, 'rgba(158,140,255,0.16)');
    ring.addColorStop(1, 'rgba(158,140,255,0)');
    ctx.fillStyle = ring;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function draw() {
    if (!alive) return;
    const now = performance.now();
    if (now - lastDraw < 28) { raf = window.requestAnimationFrame(draw); return; }
    lastDraw = now;
    tick += 1;
    dust();
    nebula(0.13);

    if (px > -100) {
      reveal();
      const pctX = Math.round((px / W) * 100);
      const pctY = Math.round((py / H) * 100);
      read.textContent = 'X ' + pctX + '% · Y ' + pctY + '% · R ' + Math.round(radius);
      stage.dataset.x = String(pctX);
      stage.dataset.y = String(pctY);
    }
    if (pressed) radius = Math.min(150, radius + 1.4);
    else radius = Math.max(78, radius - 1.2);

    raf = window.requestAnimationFrame(draw);
  }

  function move(event) {
    const rect = frame.getBoundingClientRect();
    px = event.clientX - rect.left;
    py = event.clientY - rect.top;
    stage.dataset.active = 'true';
  }

  frame.addEventListener('pointermove', move, { signal });
  frame.addEventListener('pointerdown', (event) => { pressed = true; move(event); }, { signal });
  document.addEventListener('pointerup', () => { pressed = false; }, { signal });
  frame.addEventListener('pointerleave', () => {
    stage.dataset.active = 'false';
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
  rootClass: 'gx-gh',
  componentName: 'GalaxyHoverReveal'
});

export const mount = component.mount;
export const code = component.code;
export default component;
