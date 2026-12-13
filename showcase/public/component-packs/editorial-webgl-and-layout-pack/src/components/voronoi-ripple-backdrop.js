import { define } from '../_kit.js';

/* 13 — Voronoi ripple backdrop
   A low-resolution Voronoi field, computed per pixel: drifting sites,
   vermilion cell edges, and a radial ripple from the pointer. Rendering
   small and scaling up keeps the cells crisp and the frame cheap. */

export const meta = {
  slug: 'voronoi-ripple-backdrop',
  name: 'Voronoi ripple backdrop',
  group: 'Shaders, Canvas & Ambient FX',
  blurb: 'A per-pixel Voronoi field of drifting sites with vermilion cell edges and a ripple that runs out from the pointer. Computed small and scaled up so the cells stay crisp and the frame stays cheap.',
  hint: 'move to ripple · click to seed'
};

const html = `
<div class="gx-vrb__stage" data-stage>
  <canvas class="gx-vrb__canvas" data-canvas aria-label="Voronoi ripple backdrop"></canvas>
  <div class="gx-vrb__veil" aria-hidden="true"></div>
  <div class="gx-vrb__meta"><span>VORONOI / 13</span><span data-read>22 SITES · 0 FPS</span></div>
  <div class="gx-vrb__title"><span>CELL</span><span>FIELD</span></div>
  <div class="gx-vrb__foot">
    <span class="gx-vrb__dot" aria-hidden="true"></span>
    <span data-mode>DRIFT</span>
    <button class="gx-vrb__btn" type="button" data-pulse>PULSE</button>
  </div>
</div>
`;

const css = `
.gx-vrb{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;background:#0B0B0B;color:#F2EFE9;
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-vrb *,.gx-vrb *::before,.gx-vrb *::after{box-sizing:border-box}
.gx-vrb__stage{position:absolute;inset:0;overflow:hidden;cursor:crosshair}
.gx-vrb__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;filter:saturate(1.08)}
.gx-vrb__veil{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(90% 80% at 50% 45%,transparent 35%,rgba(8,8,8,.55) 82%,rgba(6,6,6,.85) 100%)}
.gx-vrb__meta{position:absolute;top:13px;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#7C7B74;z-index:2}
.gx-vrb__meta [data-read]{color:#FF5C39;font-variant-numeric:tabular-nums}
.gx-vrb__title{position:absolute;left:20px;bottom:34px;display:flex;flex-direction:column;pointer-events:none;z-index:2}
.gx-vrb__title span{font-size:clamp(30px,10cqi,58px);font-weight:500;line-height:.9;letter-spacing:-.05em;
  color:#F2EFE9;mix-blend-mode:difference}
.gx-vrb__title span:last-child{color:#FF5C39;mix-blend-mode:normal;font-style:italic}
.gx-vrb__foot{position:absolute;right:20px;bottom:16px;display:flex;align-items:center;gap:7px;z-index:2;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;color:#8A8B84}
.gx-vrb__dot{width:5px;height:5px;border-radius:50%;background:#C8F065;box-shadow:0 0 10px #C8F065}
.gx-vrb__btn{appearance:none;margin-left:4px;border:1px solid rgba(242,239,233,.2);background:rgba(10,10,10,.4);color:#F2EFE9;
  font-family:inherit;font-size:8px;letter-spacing:.16em;padding:4px 6px;cursor:pointer;transition:.22s;backdrop-filter:blur(4px)}
.gx-vrb__btn:hover{background:#FF5C39;border-color:#FF5C39;color:#1A0A06}
.gx-vrb__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #F2EFE9}
@media (max-width:520px){.gx-vrb__meta,.gx-vrb__title{left:14px}.gx-vrb__meta{right:14px}.gx-vrb__foot{right:14px}}
`;

const twHtml = `
<div class="relative h-full min-h-[320px] w-full cursor-crosshair overflow-hidden bg-[#0B0B0B] text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <canvas class="absolute inset-0 block h-full w-full" data-canvas aria-label="Voronoi ripple backdrop"></canvas>
  <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_80%_at_50%_45%,transparent_35%,rgba(8,8,8,0.55)_82%,rgba(6,6,6,0.85)_100%)]" aria-hidden="true"></div>
  <div class="absolute inset-x-5 top-3 z-[2] flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#7C7B74]">
    <span>VORONOI / 13</span><span class="tabular-nums text-[#FF5C39]" data-read>22 SITES · 0 FPS</span>
  </div>
  <div class="pointer-events-none absolute bottom-[34px] left-5 z-[2] flex flex-col">
    <span class="text-[clamp(30px,10cqi,58px)] font-medium leading-[0.9] tracking-[-0.05em] text-[#F2EFE9] [mix-blend-mode:difference]">CELL</span>
    <span class="text-[clamp(30px,10cqi,58px)] font-medium italic leading-[0.9] tracking-[-0.05em] text-[#FF5C39]">FIELD</span>
  </div>
  <div class="absolute bottom-4 right-5 z-[2] flex items-center gap-2 font-mono text-[8px] tracking-[0.16em] text-[#8A8B84]">
    <span class="h-[5px] w-[5px] rounded-full bg-[#C8F065] [box-shadow:0_0_10px_#C8F065]" aria-hidden="true"></span>
    <span data-mode>DRIFT</span>
    <button class="ml-1 border border-[rgba(242,239,233,0.2)] bg-[rgba(10,10,10,0.4)] px-1.5 py-1 font-mono text-[8px] tracking-[0.16em] text-[#F2EFE9] backdrop-blur-sm transition hover:border-[#FF5C39] hover:bg-[#FF5C39] hover:text-[#1A0A06]" type="button" data-pulse>PULSE</button>
  </div>
</div>
`;

const twCss = `
div[data-gx="voronoi-ripple-backdrop"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const mode = root.querySelector('[data-mode]');
  const pulseBtn = root.querySelector('[data-pulse]');
  if (!canvas || !stage) return () => {};
  const ctx = canvas.getContext('2d', { alpha: false });
  const ac = new AbortController();
  let width = 0;
  let height = 0;
  let raf = 0;
  let observer = null;
  let frames = 0;
  let fpsAt = performance.now();
  let fps = 0;
  let last = performance.now();
  const palette = ['#121212', '#171614', '#1D1815', '#241A15', '#2B1D15'];
  const buffer = document.createElement('canvas');
  const bufferCtx = buffer.getContext('2d');
  const count = 22;
  const sites = [];
  const pointer = { x: -1, y: -1, active: false };
  let ripple = 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  for (let i = 0; i < count; i += 1) {
    sites.push({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00016,
      vy: (Math.random() - 0.5) * 0.00016,
      phase: Math.random() * Math.PI * 2
    });
  }

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = Math.max(2, Math.round(rect.width * dpr));
    height = Math.max(2, Math.round(rect.height * dpr));
    canvas.width = width;
    canvas.height = height;
  };

  const frame = (now) => {
    const dt = Math.min(60, now - last) / 1000;
    last = now;
    frames += 1;
    if (now - fpsAt > 400) {
      fps = Math.round((frames * 1000) / (now - fpsAt));
      frames = 0;
      fpsAt = now;
      read.textContent = count + ' SITES · ' + fps + ' FPS';
    }
    ripple *= Math.pow(0.94, dt * 60);
    const cw = 96;
    const ch = Math.max(24, Math.round((cw * height) / Math.max(1, width)));
    const cellW = width / cw;
    const cellH = height / ch;
    const image = ctx.createImageData(cw, ch);
    const data = image.data;
    const px = pointer.x * cw;
    const py = pointer.y * ch;

    if (!reduce) {
      sites.forEach((site, i) => {
        site.x += site.vx * dt * 60;
        site.y += site.vy * dt * 60;
        if (site.x < 0.02 || site.x > 0.98) site.vx *= -1;
        if (site.y < 0.02 || site.y > 0.98) site.vy *= -1;
        if (pointer.active) {
          const dx = site.x - pointer.x;
          const dy = site.y - pointer.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          if (dist < 0.24) {
            site.x += (dx / dist) * 0.0016 * (1 - dist / 0.24) * dt * 60;
            site.y += (dy / dist) * 0.0016 * (1 - dist / 0.24) * dt * 60;
          }
        }
        site.wobble = Math.sin(now / 900 + site.phase) * 0.12;
      });
    }

    for (let y = 0; y < ch; y += 1) {
      for (let x = 0; x < cw; x += 1) {
        let best = 1e9;
        let bestIndex = 0;
        let second = 1e9;
        for (let i = 0; i < count; i += 1) {
          const site = sites[i];
          const sx = (site.x + (site.wobble || 0) * 0.01) * cw;
          const sy = site.y * ch;
          const d = (sx - x) * (sx - x) + (sy - y) * (sy - y) * 1.35;
          if (d < best) { second = best; best = d; bestIndex = i; }
          else if (d < second) second = d;
        }
        const edge = Math.sqrt(second) - Math.sqrt(best);
        let r = 18 + (bestIndex % 5) * 4;
        let g = 16 + (bestIndex % 4) * 3;
        let b = 14 + (bestIndex % 3) * 3;
        const shade = palette[bestIndex % palette.length];
        r = parseInt(shade.slice(1, 3), 16);
        g = parseInt(shade.slice(3, 5), 16);
        b = parseInt(shade.slice(5, 7), 16);
        if (edge < 2.4) {
          const k = 1 - edge / 2.4;
          r += 222 * k; g += 74 * k; b += 44 * k;
        }
        if (pointer.active) {
          const dx = x - px;
          const dy = (y - py) * 1.35;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const ring = Math.abs(dist - ripple * 26) < 5 ? 1 - Math.abs(dist - ripple * 26) / 5 : 0;
          r += ring * 160; g += ring * 52; b += ring * 20;
        }
        const o = (y * cw + x) * 4;
        data[o] = Math.min(255, r);
        data[o + 1] = Math.min(255, g);
        data[o + 2] = Math.min(255, b);
        data[o + 3] = 255;
      }
    }

    if (buffer.width !== cw || buffer.height !== ch) {
      buffer.width = cw;
      buffer.height = ch;
    }
    bufferCtx.putImageData(image, 0, 0);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(buffer, 0, 0, width, height);
    ctx.restore();
    raf = requestAnimationFrame(frame);
  };

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    pointer.x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    pointer.y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    pointer.active = true;
    ripple = Math.min(6, ripple + 0.32);
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerdown', (event) => {
    move(event);
    ripple = 0.2;
    sites.forEach((site) => {
      site.vx = (Math.random() - 0.5) * 0.0005;
      site.vy = (Math.random() - 0.5) * 0.0005;
    });
    mode.textContent = 'SEEDED';
  }, { signal: ac.signal });
  pulseBtn.addEventListener('click', () => {
    ripple = 0.2;
    mode.textContent = 'PULSE';
  }, { signal: ac.signal });

  resize();
  if ('ResizeObserver' in window) {
    observer = new ResizeObserver(resize);
    observer.observe(stage);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    if (observer) observer.disconnect();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-vrb',
  componentName: 'VoronoiRippleBackdrop'
});

export const mount = component.mount;
export const code = component.code;
export default component;
