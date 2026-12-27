import { define } from '../_kit.js';

/* 15 — Wet-glass droplet overlay card
   A city frame seen through condensation: mist and droplets are painted on a
   canvas over the photograph, the pointer wipes a clear path, and MIST re-fogs
   the pane. The drops bead back slowly on their own. */

export const meta = {
  slug: 'wet-glass-droplets',
  name: 'Wet-glass droplet card',
  group: '3D Photo & Cutout Stages',
  blurb: 'A city frame seen through condensation. Mist and droplets are painted on canvas over the photograph, the pointer wipes a clear path, and MIST re-fogs the pane while drops bead back on their own.',
  hint: 'drag to wipe · MIST re-fogs · clear'
};

const IMG = 'https://images.pexels.com/photos/11117071/pexels-photo-11117071.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1100&amp;h=800&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-wg" data-root>
  <img class="fx-wg__photo" src="${IMG}" alt="A city waterfront at dusk" loading="lazy" decoding="async" />
  <span class="fx-wg__tint" aria-hidden="true"></span>
  <canvas class="fx-wg__fog" data-canvas></canvas>

  <div class="fx-wg__hud">
    <span class="fx-wg__tag"><i aria-hidden="true"></i>WET GLASS · 14 °C</span>
    <span class="fx-wg__read" data-read>CONDENSATION 84 %</span>
  </div>

  <div class="fx-wg__keys">
    <button class="fx-wg__key fx-wg__key--go" type="button" data-mist>Mist</button>
    <button class="fx-wg__key" type="button" data-clear>Clear</button>
  </div>

  <p class="fx-wg__hint">DRAG ACROSS THE PANE TO WIPE · MIST RE-FOGS · CLEAR WIPES ALL</p>
</div>
`;

const css = `
.fx-wg{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A1D26;color:#E9FAFF;font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-wg,.fx-wg *,.fx-wg *::before,.fx-wg *::after{box-sizing:border-box}
.fx-wg__photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;
  filter:saturate(1.06) brightness(.94) blur(.4px)}
.fx-wg__tint{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(6,34,48,.34),rgba(4,22,32,.1) 42%,rgba(2,14,22,.5)),
    radial-gradient(70% 46% at 24% 8%,rgba(120,220,255,.22),transparent 70%)}
.fx-wg__fog{position:absolute;inset:0;width:100%;height:100%;cursor:crosshair;touch-action:none}
.fx-wg__hud{position:absolute;left:12px;right:12px;top:11px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;text-transform:uppercase;
  pointer-events:none}
.fx-wg__tag{display:inline-flex;align-items:center;gap:5px;padding:4px 7px 3px;border-radius:999px;
  background:rgba(4,36,48,.44);border:1px solid rgba(255,255,255,.42);color:#EAFEFF;
  box-shadow:0 1px 0 rgba(255,255,255,.3) inset;backdrop-filter:blur(8px)}
.fx-wg__tag i{width:5px;height:5px;border-radius:50%;background:#7BF0FF;box-shadow:0 0 7px #7BF0FF}
.fx-wg__read{margin-left:auto;color:rgba(233,250,255,.9);font-variant-numeric:tabular-nums;
  text-shadow:0 1px 2px rgba(0,20,30,.8)}
.fx-wg__keys{position:absolute;left:12px;bottom:30px;z-index:4;display:flex;gap:6px}
.fx-wg__key{appearance:none;cursor:pointer;padding:6px 10px 5px;border-radius:999px;
  border:1px solid rgba(255,255,255,.55);background:rgba(255,255,255,.16);color:#EAFEFF;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.06em;text-transform:uppercase;
  box-shadow:0 1px 0 rgba(255,255,255,.4) inset;backdrop-filter:blur(6px);
  transition:background .2s,color .2s}
.fx-wg__key:hover{background:rgba(255,255,255,.3)}
.fx-wg__key:focus-visible{outline:2px solid #EAFEFF;outline-offset:2px}
.fx-wg__key--go{background:linear-gradient(180deg,#CFF8FF,#38BEE6);border-color:#8FE6FF;color:#042A38}
.fx-wg__hint{position:absolute;left:0;right:0;bottom:7px;z-index:4;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:rgba(233,250,255,.78);
  text-shadow:0 1px 2px rgba(0,20,30,.8);pointer-events:none}
@container (max-width:430px){
  .fx-wg__keys{bottom:26px}
  .fx-wg__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0A1D26] text-[#E9FAFF] [container-type:inline-size] [isolation:isolate]" data-root>
  <img class="absolute inset-0 size-full object-cover brightness-[0.94] saturate-[1.06] blur-[0.4px]" src="${IMG}" alt="A city waterfront at dusk" loading="lazy" decoding="async" />
  <span class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(6,34,48,0.34),rgba(4,22,32,0.1)_42%,rgba(2,14,22,0.5)),radial-gradient(70%_46%_at_24%_8%,rgba(120,220,255,0.22),transparent_70%)]" aria-hidden="true"></span>
  <canvas class="fx-wg__fog absolute inset-0 size-full cursor-crosshair touch-none" data-canvas></canvas>

  <div class="pointer-events-none absolute inset-x-3 top-[11px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.05em]">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-[rgba(4,36,48,0.44)] px-1.5 pb-[3px] pt-1 shadow-[0_1px_0_rgba(255,255,255,0.3)_inset] backdrop-blur-[8px]"><i class="size-[5px] rounded-full bg-[#7BF0FF] shadow-[0_0_7px_#7BF0FF]" aria-hidden="true"></i>WET GLASS · 14 °C</span>
    <span class="ml-auto tabular-nums text-white/90 [text-shadow:0_1px_2px_rgba(0,20,30,0.8)]" data-read>CONDENSATION 84 %</span>
  </div>

  <div class="absolute bottom-[30px] left-3 z-[4] flex gap-1.5">
    <button class="fx-wg__key fx-wg__key--go cursor-pointer rounded-full border border-[#8FE6FF] px-2.5 pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.06em] backdrop-blur-[6px]" type="button" data-mist>Mist</button>
    <button class="fx-wg__key cursor-pointer rounded-full border border-white/55 bg-white/15 px-2.5 pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.06em] backdrop-blur-[6px]" type="button" data-clear>Clear</button>
  </div>

  <p class="pointer-events-none absolute inset-x-0 bottom-[7px] z-[4] m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-white/80 [text-shadow:0_1px_2px_rgba(0,20,30,0.8)]">DRAG ACROSS THE PANE TO WIPE · MIST RE-FOGS · CLEAR WIPES ALL</p>
</div>
`;

const twCss = `
.fx-wg__key{appearance:none;background:rgba(255,255,255,0.16);color:#EAFEFF;box-shadow:0_1px_0_rgba(255,255,255,0.4)_inset;transition:background_0.2s,color_0.2s}
.fx-wg__key:hover{background:rgba(255,255,255,0.3)}
.fx-wg__key:focus-visible{outline:2px_solid_#EAFEFF;outline-offset:2px}
.fx-wg__key--go{background:linear-gradient(180deg,#CFF8FF,#38BEE6);border-color:#8FE6FF;color:#042A38}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const mistBtn = root.querySelector('[data-mist]');
  const clearBtn = root.querySelector('[data-clear]');
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 0;
  let h = 0;
  let dpr = 1;
  let wet = 84;
  let wiping = false;
  let lastX = 0;
  let lastY = 0;
  let regrow = 0;

  function droplets(count) {
    for (let i = 0; i < count; i += 1) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = 1.2 + Math.random() * (Math.max(2.2, w / 140));
      const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,0.85)');
      g.addColorStop(0.55, 'rgba(226,244,252,0.42)');
      g.addColorStop(1, 'rgba(200,230,244,0.05)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 0.5;
      ctx.stroke();
      if (r > 2.4 && Math.random() > 0.55) {
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.beginPath();
        ctx.arc(x - r * 0.28, y + r * 0.3, Math.max(0.5, r * 0.16), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function fog() {
    ctx.clearRect(0, 0, w, h);
    const grad = ctx.createLinearGradient(0, 0, w * 0.5, h);
    grad.addColorStop(0, 'rgba(238,250,255,0.72)');
    grad.addColorStop(0.5, 'rgba(216,240,250,0.58)');
    grad.addColorStop(1, 'rgba(206,236,248,0.68)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    droplets(Math.round((w * h) / 2600));
    wet = 84;
    read.textContent = 'CONDENSATION ' + wet + ' %';
  }

  function size() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fog();
  }

  function wipe(x, y) {
    const r = Math.max(26, Math.min(64, w * 0.09));
    const g = ctx.createRadialGradient(x, y, r * 0.15, x, y, r);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(0.62, 'rgba(0,0,0,1)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    wet = Math.max(6, wet - 0.35);
    read.textContent = 'CONDENSATION ' + Math.round(wet) + ' %';
  }

  canvas.addEventListener('pointerdown', (event) => {
    const rect = canvas.getBoundingClientRect();
    wiping = true;
    lastX = event.clientX - rect.left;
    lastY = event.clientY - rect.top;
    wipe(lastX, lastY);
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    }
  });

  canvas.addEventListener('pointermove', (event) => {
    if (!wiping) return;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const dist = Math.hypot(x - lastX, y - lastY);
    const steps = Math.max(1, Math.round(dist / 12));
    for (let i = 1; i <= steps; i += 1) {
      wipe(lastX + ((x - lastX) * i) / steps, lastY + ((y - lastY) * i) / steps);
    }
    lastX = x;
    lastY = y;
  });

  const end = () => { wiping = false; };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);

  mistBtn.addEventListener('click', fog);
  clearBtn.addEventListener('click', () => {
    ctx.clearRect(0, 0, w, h);
    wet = 4;
    read.textContent = 'CONDENSATION 4 %';
  });

  if (window.ResizeObserver) {
    const ro = new window.ResizeObserver(() => size());
    ro.observe(root);
    size();
    if (reduce) {
      /* One pass is enough when the pane is not expected to move. */
      window.setTimeout(() => ro.disconnect(), 1200);
    }
  } else {
    size();
    window.addEventListener('resize', size);
  }

  /* the pane beads back slowly while the card is live */
  regrow = window.setInterval(() => {
    if (!w) return;
    ctx.globalAlpha = 0.05;
    ctx.fillStyle = 'rgba(226,246,255,1)';
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 1;
    droplets(3);
    wet = Math.min(84, wet + 1.6);
    read.textContent = 'CONDENSATION ' + Math.round(wet) + ' %';
  }, 900);

  return () => {
    window.clearInterval(regrow);
    window.removeEventListener('resize', size);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-wg',
  componentName: 'WetGlassDroplets'
});

export const mount = component.mount;
export const code = component.code;
export default component;
