import { define } from '../_kit.js';

/* 15 — Lens bulge frame
   A type field seen through a moving lens. The lens magnifies the sheet with
   a hard rim and a travelling specular, and it pins in place on click. */

export const meta = {
  slug: 'lens-bulge-frame',
  name: 'Lens bulge frame',
  group: 'Surface Warp & Paper Physics',
  blurb: 'A type field seen through a moving lens. The glass magnifies the sheet beneath it, catches a travelling specular and pins in place on click.',
  hint: 'move the lens · click to pin'
};

const html = `
<div class="gx-lb__stage" data-stage tabindex="0" role="group" aria-label="Lens bulge frame: a magnifier over a blueprint type field">
  <canvas class="gx-lb__canvas" data-canvas></canvas>
  <div class="gx-lb__top"><span>LENS / 15</span><span>ZOOM 1.7&#215;</span></div>
  <div class="gx-lb__foot"><span>MOVE TO INSPECT · CLICK TO PIN</span><span data-read>1.7&#215; · FREE</span></div>
</div>
`;

const css = `
.gx-lb{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;background:#0E0F10;
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-lb *,.gx-lb *::before,.gx-lb *::after{box-sizing:border-box}
.gx-lb__stage{position:absolute;inset:0;outline:none;cursor:crosshair}
.gx-lb__stage:focus-visible{box-shadow:inset 0 0 0 1px #7FD8E8}
.gx-lb__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.gx-lb__top,.gx-lb__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873;pointer-events:none;z-index:2}
.gx-lb__top{top:16px}
.gx-lb__foot{bottom:16px}
.gx-lb__foot [data-read]{color:#7FD8E8}
`;

const twHtml = `
<div class="relative h-full min-h-[320px] w-full cursor-crosshair overflow-hidden bg-[#0E0F10] text-[#EDEBE6]" data-stage tabindex="0" role="group" aria-label="Lens bulge frame: a magnifier over a blueprint type field">
  <canvas class="absolute inset-0 block h-full w-full" data-canvas></canvas>
  <div class="pointer-events-none absolute inset-x-5 top-4 z-[2] flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>LENS / 15</span><span>ZOOM 1.7&#215;</span>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 z-[2] flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>MOVE TO INSPECT · CLICK TO PIN</span><span class="text-[#7FD8E8]" data-read>1.7&#215; · FREE</span>
  </div>
</div>
`;

const twCss = `
.gx-lb{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  if (!stage || !canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const ac = new AbortController();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  let width = 0;
  let height = 0;
  let pattern = null;
  let lens = { x: 0, y: 0 };
  let target = { x: 0, y: 0 };
  let pinned = false;
  let raf = 0;
  let observer = null;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const buildPattern = () => {
    if (!width || !height) return;
    const sheet = document.createElement('canvas');
    sheet.width = Math.round(width * dpr);
    sheet.height = Math.round(height * dpr);
    const g = sheet.getContext('2d');
    if (!g) return;
    g.scale(dpr, dpr);
    g.fillStyle = '#0E0F10';
    g.fillRect(0, 0, width, height);

    g.strokeStyle = 'rgba(237,235,230,.055)';
    g.lineWidth = 1;
    for (let x = 0; x <= width; x += 26) {
      g.beginPath(); g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, height); g.stroke();
    }
    for (let y = 0; y <= height; y += 26) {
      g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(width, y + 0.5); g.stroke();
    }

    g.font = '600 ' + Math.round(Math.min(width, height) * 0.36) + "px 'Switzer', ui-sans-serif, sans-serif";
    g.fillStyle = 'rgba(237,235,230,.13)';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('LENS', width / 2, height * 0.52);
    g.strokeStyle = 'rgba(237,235,230,.20)';
    g.lineWidth = 1;
    g.strokeText('LENS', width / 2, height * 0.52);

    g.font = "8px 'Commit Mono', ui-monospace, monospace";
    g.fillStyle = 'rgba(237,235,230,.20)';
    g.textAlign = 'left';
    for (let y = 46; y < height - 20; y += 26) {
      const label = 'GHOST TYPE / BLUEPRINT ' + String(y % 97).padStart(2, '0');
      g.fillText(label, 14, y);
      g.fillText(label, width * 0.52, y);
    }

    g.strokeStyle = 'rgba(127,216,232,.28)';
    g.lineWidth = 1;
    g.beginPath();
    g.arc(width * 0.74, height * 0.28, Math.min(width, height) * 0.17, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = 'rgba(237,235,230,.12)';
    g.beginPath();
    g.moveTo(0, height * 0.80);
    g.lineTo(width, height * 0.80);
    g.stroke();
    g.beginPath();
    g.moveTo(width * 0.14, 0);
    g.lineTo(width * 0.14, height);
    g.stroke();

    pattern = sheet;
    if (!lens.x) { lens = { x: width / 2, y: height / 2 }; target = { x: width / 2, y: height / 2 }; }
  };

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    buildPattern();
  };

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    target.x = event.clientX - rect.left;
    target.y = event.clientY - rect.top;
  };
  const togglePin = () => {
    pinned = !pinned;
    if (read) read.textContent = '1.7\u00d7 · ' + (pinned ? 'PINNED' : 'FREE');
  };
  const key = (event) => {
    const step = 18;
    if (event.key === 'ArrowLeft') target.x -= step;
    if (event.key === 'ArrowRight') target.x += step;
    if (event.key === 'ArrowUp') target.y -= step;
    if (event.key === 'ArrowDown') target.y += step;
    if (event.key === 'Enter' || event.key === ' ') togglePin();
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('click', togglePin, { signal: ac.signal });
  stage.addEventListener('keydown', key, { signal: ac.signal });

  const frame = () => {
    if (!width) { raf = requestAnimationFrame(frame); return; }
    if (!pinned) {
      lens.x += (target.x - lens.x) * (reduce ? 1 : 0.16);
      lens.y += (target.y - lens.y) * (reduce ? 1 : 0.16);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    if (pattern) ctx.drawImage(pattern, 0, 0, width, height);

    const radius = Math.max(48, Math.min(86, Math.min(width, height) * 0.23));
    const zoom = 1.7;
    const source = (radius * 2) / zoom;
    const lx = Math.max(radius, Math.min(width - radius, lens.x));
    const ly = Math.max(radius, Math.min(height - radius, lens.y));

    ctx.save();
    ctx.beginPath();
    ctx.arc(lx, ly, radius, 0, Math.PI * 2);
    ctx.clip();
    if (pattern) {
      ctx.drawImage(
        pattern,
        (lx - source / 2) * dpr, (ly - source / 2) * dpr, source * dpr, source * dpr,
        lx - radius, ly - radius, radius * 2, radius * 2
      );
    }
    const shade = ctx.createRadialGradient(lx, ly, radius * 0.35, lx, ly, radius);
    shade.addColorStop(0, 'rgba(255,255,255,0)');
    shade.addColorStop(0.72, 'rgba(255,255,255,0.02)');
    shade.addColorStop(1, 'rgba(0,0,0,0.42)');
    ctx.fillStyle = shade;
    ctx.fillRect(lx - radius, ly - radius, radius * 2, radius * 2);
    ctx.restore();

    ctx.beginPath();
    ctx.arc(lx, ly, radius, 0, Math.PI * 2);
    ctx.strokeStyle = pinned ? 'rgba(227,166,92,.75)' : 'rgba(127,216,232,.6)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(lx, ly, radius - 4, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(237,235,230,.12)';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(lx, ly, radius - 2, -2.35, -1.35);
    ctx.strokeStyle = 'rgba(237,235,230,.55)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(237,235,230,.30)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(lx, ly - radius - 8); ctx.lineTo(lx, ly - radius + 6);
    ctx.moveTo(lx, ly + radius - 6); ctx.lineTo(lx, ly + radius + 8);
    ctx.moveTo(lx - radius - 8, ly); ctx.lineTo(lx - radius + 6, ly);
    ctx.moveTo(lx + radius - 6, ly); ctx.lineTo(lx + radius + 8, ly);
    ctx.stroke();

    raf = requestAnimationFrame(frame);
  };

  resize();
  if ('ResizeObserver' in window) {
    observer = new ResizeObserver(resize);
    observer.observe(stage);
  } else {
    window.addEventListener('resize', resize, { signal: ac.signal });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildPattern).catch(() => {});
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    if (observer) observer.disconnect();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-lb',
  componentName: 'LensBulgeFrame'
});

export const mount = component.mount;
export const code = component.code;
export default component;
