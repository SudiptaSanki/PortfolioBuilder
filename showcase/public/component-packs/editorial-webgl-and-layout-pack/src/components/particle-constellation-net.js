import { define } from '../_kit.js';

/* 17 — Particle constellation net
   Sixty-odd nodes drift, link when they come close, and lean toward the
   pointer. Press to burst a few in from the edge and flip the force
   between attraction and repulsion. */

export const meta = {
  slug: 'particle-constellation-net',
  name: 'Particle constellation net',
  group: 'Shaders, Canvas & Ambient FX',
  blurb: 'Sixty-odd nodes drift, link whenever they come close, and lean toward the pointer. Press to burst a few in from the edge and flip the force between attraction and repulsion.',
  hint: 'move · click · flip force'
};

const html = `
<div class="gx-pcn__stage" data-stage>
  <canvas class="gx-pcn__canvas" data-canvas aria-label="Particle constellation net"></canvas>
  <div class="gx-pcn__meta"><span>CONSTELLATION / 17</span><span data-read>NODES 64 · LINKS 0</span></div>
  <div class="gx-pcn__title"><span>NETWORK</span><span>IN DRIFT</span></div>
  <div class="gx-pcn__foot">
    <span data-mode>ATTRACT</span>
    <button class="gx-pcn__btn" type="button" data-force aria-pressed="false">REPEL</button>
    <button class="gx-pcn__btn" type="button" data-burst>BURST</button>
  </div>
</div>
`;

const css = `
.gx-pcn{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;background:#08090A;color:#F2EFE9;
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-pcn *,.gx-pcn *::before,.gx-pcn *::after{box-sizing:border-box}
.gx-pcn__stage{position:absolute;inset:0;overflow:hidden;cursor:crosshair}
.gx-pcn__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.gx-pcn__meta{position:absolute;top:13px;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#7C7B74;z-index:2}
.gx-pcn__meta [data-read]{color:#FF5C39;font-variant-numeric:tabular-nums}
.gx-pcn__title{position:absolute;left:20px;bottom:36px;display:flex;flex-direction:column;pointer-events:none;z-index:2}
.gx-pcn__title span{font-size:clamp(26px,8.6cqi,48px);font-weight:500;line-height:.92;letter-spacing:-.05em;color:#F2EFE9}
.gx-pcn__title span:last-child{color:#6E6F68}
.gx-pcn__foot{position:absolute;right:20px;bottom:15px;display:flex;align-items:center;gap:6px;z-index:2;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#8A8B84}
.gx-pcn__btn{appearance:none;border:1px solid rgba(242,239,233,.2);background:rgba(8,9,10,.5);color:#F2EFE9;
  font-family:inherit;font-size:8px;letter-spacing:.14em;padding:4px 6px;min-height:24px;cursor:pointer;transition:.22s;
  backdrop-filter:blur(4px)}
.gx-pcn__btn:hover{background:#FF5C39;border-color:#FF5C39;color:#1A0A06}
.gx-pcn__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #C8F065}
@media (max-width:520px){.gx-pcn__meta{left:14px;right:14px}.gx-pcn__title{left:14px}.gx-pcn__foot{right:14px}}
`;

const twHtml = `
<div class="relative h-full min-h-[320px] w-full cursor-crosshair overflow-hidden bg-[#08090A] text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <canvas class="absolute inset-0 block h-full w-full" data-canvas aria-label="Particle constellation net"></canvas>
  <div class="absolute inset-x-5 top-3 z-[2] flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#7C7B74]">
    <span>CONSTELLATION / 17</span><span class="tabular-nums text-[#FF5C39]" data-read>NODES 64 · LINKS 0</span>
  </div>
  <div class="pointer-events-none absolute bottom-9 left-5 z-[2] flex flex-col">
    <span class="text-[clamp(26px,8.6cqi,48px)] font-medium leading-[0.92] tracking-[-0.05em] text-[#F2EFE9]">NETWORK</span>
    <span class="text-[clamp(26px,8.6cqi,48px)] font-medium leading-[0.92] tracking-[-0.05em] text-[#6E6F68]">IN DRIFT</span>
  </div>
  <div class="absolute bottom-3.5 right-5 z-[2] flex items-center gap-1.5 font-mono text-[8px] tracking-[0.15em] text-[#8A8B84]">
    <span data-mode>ATTRACT</span>
    <button class="border border-[rgba(242,239,233,0.2)] bg-[rgba(8,9,10,0.5)] px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#F2EFE9] backdrop-blur-sm transition hover:border-[#FF5C39] hover:bg-[#FF5C39] hover:text-[#1A0A06]" type="button" data-force aria-pressed="false">REPEL</button>
    <button class="border border-[rgba(242,239,233,0.2)] bg-[rgba(8,9,10,0.5)] px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#F2EFE9] backdrop-blur-sm transition hover:border-[#FF5C39] hover:bg-[#FF5C39] hover:text-[#1A0A06]" type="button" data-burst>BURST</button>
  </div>
</div>
`;

const twCss = `
div[data-gx="particle-constellation-net"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const forceBtn = root.querySelector('[data-force]');
  const burstBtn = root.querySelector('[data-burst]');
  const modeEl = root.querySelector('[data-mode]');
  if (!stage || !canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let raf = 0;
  let observer = null;
  let repulse = false;
  let linkCount = 0;
  const count = 64;
  const nodes = [];
  const pointer = { x: -999, y: -999, active: false };

  for (let i = 0; i < count; i += 1) {
    nodes.push({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0006,
      vy: (Math.random() - 0.5) * 0.0006,
      r: 0.9 + Math.random() * 1.3,
      seed: Math.random() * 6.28
    });
  }

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    width = Math.max(2, Math.round(rect.width));
    height = Math.max(2, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const frame = (now) => {
    const t = now / 1000;
    ctx.clearRect(0, 0, width, height);
    const bg = ctx.createRadialGradient(width * 0.5, height * 0.4, 20, width * 0.5, height * 0.5, Math.max(width, height) * 0.75);
    bg.addColorStop(0, '#0E1012');
    bg.addColorStop(1, '#07080A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const mx = pointer.x;
    const my = pointer.y;
    const radius = Math.min(width, height) * 0.42;

    for (let i = 0; i < nodes.length; i += 1) {
      const node = nodes[i];
      if (!reduce) {
        node.vx += Math.cos(t * 0.6 + node.seed) * 0.000012;
        node.vy += Math.sin(t * 0.5 + node.seed * 1.3) * 0.000012;
        if (pointer.active) {
          const dx = mx - node.x * width;
          const dy = my - node.y * height;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < radius) {
            const pull = (1 - dist / radius) * 0.00002 * (repulse ? -1 : 1);
            node.vx += (dx / dist) * pull;
            node.vy += (dy / dist) * pull;
          }
        }
        node.vx *= 0.998;
        node.vy *= 0.998;
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0.01 || node.x > 0.99) { node.vx *= -1; node.x = Math.min(0.99, Math.max(0.01, node.x)); }
        if (node.y < 0.02 || node.y > 0.98) { node.vy *= -1; node.y = Math.min(0.98, Math.max(0.02, node.y)); }
      }
    }

    const maxDist = Math.min(width, height) * 0.24;
    linkCount = 0;
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      const ax = a.x * width;
      const ay = a.y * height;
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const bx = b.x * width;
        const by = b.y * height;
        const dist = Math.hypot(ax - bx, ay - by);
        if (dist > maxDist) continue;
        linkCount += 1;
        const alpha = (1 - dist / maxDist) * 0.5;
        ctx.strokeStyle = 'rgba(242,239,233,' + alpha.toFixed(3) + ')';
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      }
    }

    nodes.forEach((node, i) => {
      const x = node.x * width;
      const y = node.y * height;
      const near = pointer.active ? Math.max(0, 1 - Math.hypot(x - mx, y - my) / radius) : 0;
      ctx.beginPath();
      ctx.arc(x, y, node.r + near * 1.6, 0, Math.PI * 2);
      ctx.fillStyle = near > 0.42 ? '#FF5C39' : i % 9 === 0 ? '#C8F065' : 'rgba(242,239,233,.8)';
      ctx.fill();
      if (near > 0.2) {
        ctx.beginPath();
        ctx.arc(x, y, node.r + 6 + near * 8, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,92,57,' + (near * 0.3).toFixed(3) + ')';
        ctx.stroke();
      }
    });

    read.textContent = 'NODES ' + nodes.length + ' · LINKS ' + linkCount;
    raf = requestAnimationFrame(frame);
  };

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerleave', () => { pointer.active = false; }, { signal: ac.signal });
  stage.addEventListener('pointerdown', (event) => {
    move(event);
    for (let k = 0; k < 6; k += 1) {
      nodes.push({
        x: event.clientX < stage.getBoundingClientRect().left + width / 2 ? 0.02 : 0.98,
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.004,
        vy: (Math.random() - 0.5) * 0.002,
        r: 0.9 + Math.random() * 1.2,
        seed: Math.random() * 6.28
      });
    }
    if (nodes.length > count + 30) nodes.splice(0, nodes.length - count - 30);
  }, { signal: ac.signal });

  forceBtn.addEventListener('click', () => {
    repulse = !repulse;
    modeEl.textContent = repulse ? 'REPEL' : 'ATTRACT';
    forceBtn.setAttribute('aria-pressed', repulse ? 'true' : 'false');
    forceBtn.style.color = repulse ? '#1A0A06' : '';
    forceBtn.style.background = repulse ? '#FF5C39' : '';
  }, { signal: ac.signal });

  burstBtn.addEventListener('click', () => {
    nodes.forEach((node) => {
      const angle = Math.atan2(node.y - 0.5, node.x - 0.5);
      node.vx += Math.cos(angle) * 0.0035;
      node.vy += Math.sin(angle) * 0.0035;
    });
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
  rootClass: 'gx-pcn',
  componentName: 'ParticleConstellationNet'
});

export const mount = component.mount;
export const code = component.code;
export default component;
