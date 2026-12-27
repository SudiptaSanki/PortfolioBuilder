import { define } from '../_kit.js';

/* 02 — Particle assembly
   The photograph is sampled on a canvas grid and rebuilt as ~5,200 points,
   each carrying the colour it sampled. They scatter on contact and snap back
   with a spring, so the picture keeps re-forming out of its own material. */

export const meta = {
  slug: 'particle-assembly',
  name: 'Particle assembly',
  group: 'Non-Slop Website Effects',
  blurb: 'An alpine lake photograph sampled into 7,200 canvas points that scatter under the pointer and spring back into place, carrying the exact colour they sampled.',
  hint: 'move to scatter · click to burst'
};

const IMG = 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&amp;fit=crop&amp;w=900&h=600&q=78';

const html = `
<div class="fx-pa" data-root>
  <div class="fx-pa__stage" data-stage tabindex="0" role="img" aria-label="An alpine lake photograph rebuilt from seven thousand particles. Move the pointer to scatter them and press Enter to reassemble.">
    <canvas class="fx-pa__canvas" data-canvas aria-hidden="true"></canvas>
    <div class="fx-pa__ghost" aria-hidden="true"></div>
    <div class="fx-pa__scan" aria-hidden="true"></div>
    <div class="fx-pa__grid" aria-hidden="true"></div>
  </div>

  <div class="fx-pa__hud">
    <span class="fx-pa__tag">CANVAS · SAMPLED GRID</span>
    <span class="fx-pa__read" data-read>ASSEMBLED</span>
  </div>
  <p class="fx-pa__hint">MOVE TO SCATTER · CLICK TO BURST · ENTER TO REBUILD</p>
</div>
`;

const css = `
.fx-pa{position:relative;width:100%;height:100%;overflow:hidden;background:#080B16;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-pa *,.fx-pa *::before,.fx-pa *::after{box-sizing:border-box}
.fx-pa__stage{position:absolute;inset:0;outline:none;cursor:crosshair;touch-action:pan-y}
.fx-pa__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-pa__canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.fx-pa__ghost{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(60% 55% at 50% 46%,rgba(139,92,246,.18),transparent 72%);
  mix-blend-mode:screen;opacity:.7}
.fx-pa__scan{position:absolute;inset:0;pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(6,182,212,.05) 0 1px,transparent 1px 3px);
  mix-blend-mode:screen;opacity:.5}
.fx-pa__grid{position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(to right,rgba(241,245,249,.05) 1px,transparent 1px),
    linear-gradient(to bottom,rgba(241,245,249,.05) 1px,transparent 1px);
  background-size:38px 38px;
  -webkit-mask-image:radial-gradient(ellipse 78% 70% at 50% 50%,#000 10%,transparent 82%);
  mask-image:radial-gradient(ellipse 78% 70% at 50% 50%,#000 10%,transparent 82%)}
.fx-pa__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:4}
.fx-pa__tag,.fx-pa__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-pa__tag{color:#C4B5FD}
.fx-pa__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-pa__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:4}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#080B16] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-pa__stage absolute inset-0 cursor-crosshair outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="An alpine lake photograph rebuilt from seven thousand particles. Move the pointer to scatter them and press Enter to reassemble.">
    <canvas class="fx-pa__canvas absolute inset-0 block h-full w-full" data-canvas aria-hidden="true"></canvas>
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_46%,rgba(139,92,246,0.18),transparent_72%)] opacity-70 mix-blend-screen" aria-hidden="true"></div>
    <div class="pointer-events-none absolute inset-0 opacity-50 mix-blend-screen [background:repeating-linear-gradient(180deg,rgba(6,182,212,0.05)_0_1px,transparent_1px_3px)]" aria-hidden="true"></div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[4] flex items-baseline justify-between gap-2.5">
    <span class="fx-pa__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#C4B5FD]">CANVAS · SAMPLED GRID</span>
    <span class="fx-pa__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>ASSEMBLED</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">MOVE TO SCATTER · CLICK TO BURST · ENTER TO REBUILD</p>
</div>
`;

const twCss = `
.fx-pa__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const POINTS = 7200;
  const particles = [];
  let width = stage.clientWidth || 660;
  let height = stage.clientHeight || 432;
  let dpr = Math.min(2, window.devicePixelRatio || 1);
  let raf = 0;
  let ready = false;
  let state = 'ASSEMBLED';
  let mouseX = -9999;
  let mouseY = -9999;
  let pulse = 0;

  const image = new Image();
  image.crossOrigin = 'anonymous';
  image.decoding = 'async';
  image.src = 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&h=600&q=78';

  function resize() {
    width = stage.clientWidth || width;
    height = stage.clientHeight || height;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (ready) map();
    draw();
  }

  function map() {
    particles.forEach((particle, index) => {
      const spot = targets[index];
      particle.tx = spot.x;
      particle.ty = spot.y;
    });
  }

  const targets = [];

  function sample(attempt) {
    const tries = attempt || 0;
    if (signal.aborted) return;
    if (width < 40 || height < 40) { width = 640; height = 420; }
    const ratio = width / height;
    const cols = Math.max(8, Math.round(Math.sqrt(POINTS * ratio)));
    const rows = Math.max(8, Math.round(POINTS / cols));
    const off = document.createElement('canvas');
    off.width = cols;
    off.height = rows;
    const octx = off.getContext('2d');
    octx.drawImage(image, 0, 0, cols, rows);
    let data = null;
    try {
      data = octx.getImageData(0, 0, cols, rows).data;
    } catch (error) {
      data = null;
      console.error('[particle-assembly] cannot read pixels', error);
    }
    if (!data) {
      if (tries < 4 && !signal.aborted) window.setTimeout(() => sample(tries + 1), 240 * (tries + 1));
      return;
    }

    /* The 900x600 frame is cropped like object-fit: cover; target points follow
       the same crop so the particles draw the picture at its displayed scale. */
    const imageRatio = image.naturalWidth / Math.max(1, image.naturalHeight) || 1.5;
    let drawW = width;
    let drawH = width / imageRatio;
    if (drawH < height) { drawH = height; drawW = height * imageRatio; }
    const offsetX = (width - drawW) / 2;
    const offsetY = (height - drawH) / 2;

    particles.length = 0;
    targets.length = 0;
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const index = (row * cols + col) * 4;
        const alpha = data[index + 3];
        if (alpha < 120) continue;
        const r = data[index];
        const g = data[index + 1];
        const b = data[index + 2];
        const luma = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
        if (luma < 0.07) continue;
        const sx = offsetX + (col / (cols - 1 || 1)) * drawW;
        const sy = offsetY + (row / (rows - 1 || 1)) * drawH;
        targets.push({ x: sx, y: sy });
        const lift = 1.35;
        particles.push({
          tx: sx + (Math.random() - 0.5) * 1.6,
          ty: sy + (Math.random() - 0.5) * 1.6,
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0,
          vy: 0,
          luma,
          size: 1.2 + Math.pow(luma, 1.35) * 3.6,
          tint: 'rgba(' + Math.min(255, Math.round(r * lift)) + ',' + Math.min(255, Math.round(g * lift)) + ',' + Math.min(255, Math.round(b * lift)) + ','
        });
      }
    }
    if (!particles.length) {
      if (tries < 4) {
        window.setTimeout(() => sample(tries + 1), 240 * (tries + 1));
      } else if (!signal.aborted) {
        console.warn('[particle-assembly] the photograph could not be sampled in this frame');
      }
      return;
    }
    ready = true;
    read.textContent = particles.length + ' PTS';
    paintRead();
  }

  function paintRead() {
    if (!ready) return;
    read.textContent = state + ' · ' + particles.length + ' PTS';
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    if (!ready) return;
    ctx.globalCompositeOperation = 'source-over';
    particles.forEach((particle) => {
      const alpha = 0.22 + Math.pow(particle.luma, 1.5) * 0.78;
      ctx.fillStyle = particle.tint + alpha.toFixed(2) + ')';
      ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
    });
    ctx.globalCompositeOperation = 'source-over';
  }

  function step() {
    if (!ready) { raf = window.requestAnimationFrame(step); return; }
    const friction = 0.9;
    const pull = 0.055;
    let moving = false;
    for (let i = 0; i < particles.length; i += 1) {
      const particle = particles[i];
      const dx = particle.tx - particle.x;
      const dy = particle.ty - particle.y;
      const mx = particle.x - mouseX;
      const my = particle.y - mouseY;
      const distance = Math.sqrt(mx * mx + my * my);
      if (distance < 78 && distance > 0.4) {
        const push = (78 - distance) / 78;
        particle.vx += (mx / distance) * push * 2.4;
        particle.vy += (my / distance) * push * 2.4;
      }
      particle.vx += dx * pull;
      particle.vy += dy * pull;
      particle.vx *= friction;
      particle.vy *= friction;
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (Math.abs(dx) + Math.abs(dy) > 0.5) moving = true;
    }
    if (moving) state = pulse > 0 ? 'REBUILDING' : 'SETTLING';
    else state = 'ASSEMBLED';
    if (pulse > 0) pulse -= 1;
    paintRead();
    draw();
    raf = window.requestAnimationFrame(step);
  }

  function scatter(strength) {
    particles.forEach((particle) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.6 + Math.random() * 1.6) * strength;
      particle.vx += Math.cos(angle) * speed;
      particle.vy += Math.sin(angle) * speed;
    });
    pulse = 90;
  }

  function burst(clientX, clientY) {
    const rect = stage.getBoundingClientRect();
    const ox = clientX - rect.left;
    const oy = clientY - rect.top;
    particles.forEach((particle) => {
      const dx = particle.x - ox;
      const dy = particle.y - oy;
      const distance = Math.max(24, Math.sqrt(dx * dx + dy * dy));
      particle.vx += (dx / distance) * 9;
      particle.vy += (dy / distance) * 9;
    });
    pulse = 140;
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    mouseX = event.clientX - rect.left;
    mouseY = event.clientY - rect.top;
  }, { signal });
  stage.addEventListener('pointerleave', () => { mouseX = -9999; mouseY = -9999; }, { signal });
  stage.addEventListener('pointerdown', (event) => burst(event.clientX, event.clientY), { signal });
  stage.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      scatter(4.2);
    }
  }, { signal });

  if (window.ResizeObserver) {
    const observer = new window.ResizeObserver(resize);
    observer.observe(stage);
    ac.signal.addEventListener('abort', () => observer.disconnect());
  } else {
    window.addEventListener('resize', resize, { signal });
  }

  image.onload = () => {
    sample(0);
    resize();
    if (reduce) draw();
  };
  image.onerror = () => { console.error('[particle-assembly] photograph failed to load'); };

  resize();
  if (!reduce) {
    raf = window.requestAnimationFrame(step);
    ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  }

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pa',
  componentName: 'ParticleAssembly'
});

export const mount = component.mount;
export const code = component.code;
export default component;
