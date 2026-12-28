import { define } from '../_kit.js';

/* 08 — Halation film-grain overlay
   A portrait passed through a film pipeline: a thresholded bright-pass
   computed per pixel, blurred warm and screened back as halation on the
   canvas, then animated 35 mm or 16 mm grain, a wandering scratch and a
   light leak that follows the pointer — all as cheap composited layers. */

export const meta = {
  slug: 'halation-film-grain-overlay',
  name: 'Halation film-grain overlay',
  group: 'Voronoi & Shader Transitions',
  blurb: 'A portrait run through a real film pipeline: thresholded highlights blurred warm and screened back as halation, animated 35 mm or 16 mm grain, a wandering scratch and a light leak that follows the pointer. Stock cycles 35 mm → 16 mm → clean.',
  hint: 'move pointer for light leak · cycle Stock and Halation'
};

const IMG = 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1100&amp;h=800&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-hg" data-root>
  <canvas class="fx-hg__canvas" data-canvas aria-hidden="true"></canvas>
  <span class="fx-hg__leak" aria-hidden="true"></span>
  <span class="fx-hg__grain" data-grain aria-hidden="true"></span>
  <span class="fx-hg__scan" aria-hidden="true"></span>
  <span class="fx-hg__scratch" aria-hidden="true"></span>
  <span class="fx-hg__vignette" aria-hidden="true"></span>
  <span class="fx-hg__bars" aria-hidden="true"><i></i><i></i></span>

  <div class="fx-hg__hud">
    <span class="fx-hg__tag"><i aria-hidden="true"></i>FILM STOCK · 35MM</span>
    <span class="fx-hg__read" data-read>GRAIN 36 · HALATION 82%</span>
  </div>

  <div class="fx-hg__slate" aria-hidden="true">
    <b>00:14:22:08</b>
    <i>PORTRA 800 · PUSH +1</i>
  </div>

  <div class="fx-hg__keys">
    <button class="fx-hg__key" type="button" data-stock>Stock · 35 mm</button>
    <button class="fx-hg__key" type="button" data-hal aria-pressed="true">Halation</button>
    <span class="fx-hg__note" data-note>BRIGHT-PASS HALATION · LIVE GRAIN</span>
  </div>
</div>
`;

const css = `
.fx-hg{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A090C;color:#F5F0E6;font-family:'Archivo','Segoe UI',system-ui,sans-serif;touch-action:none;
  --leak-x:72%;--leak-y:28%}
.fx-hg,.fx-hg *,.fx-hg *::before,.fx-hg *::after{box-sizing:border-box}
.fx-hg [data-root]{position:absolute;inset:0}
.fx-hg__canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.fx-hg__leak{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;transition:opacity .4s;
  background:radial-gradient(38% 46% at var(--leak-x) var(--leak-y),rgba(255,150,70,.5),rgba(255,110,40,.16) 46%,transparent 74%)}
.fx-hg__grain{position:absolute;inset:-40px;pointer-events:none;mix-blend-mode:overlay;
  background-repeat:repeat;background-size:128px 128px;opacity:.58;
  animation:fx-hg-grain .42s steps(4) infinite}
.fx-hg__scan{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s;
  background:repeating-linear-gradient(0deg,rgba(10,9,12,.7) 0 1px,transparent 1px 3px)}
.fx-hg.is-16 .fx-hg__scan{opacity:.22}
.fx-hg__scratch{position:absolute;top:0;bottom:0;left:32%;width:1px;pointer-events:none;background:rgba(245,240,230,.7);
  mix-blend-mode:screen;opacity:0;animation:fx-hg-scratch 5.6s steps(1) infinite}
.fx-hg.is-16 .fx-hg__scratch{width:2px;animation-duration:3.8s}
.fx-hg.is-clean .fx-hg__grain,.fx-hg.is-clean .fx-hg__scan,.fx-hg.is-clean .fx-hg__scratch,
.fx-hg.is-clean .fx-hg__leak{opacity:0;animation:none}
.fx-hg__vignette{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(76% 70% at 50% 46%,transparent 40%,rgba(10,9,12,.72) 100%),
    linear-gradient(180deg,rgba(10,9,12,.34),transparent 22%,transparent 66%,rgba(10,9,12,.82))}
.fx-hg__bars{position:absolute;inset:0;pointer-events:none}
.fx-hg__bars i{position:absolute;left:0;right:0;height:26px;background:#050407}
.fx-hg__bars i:first-child{top:0;border-bottom:1px solid rgba(245,240,230,.1)}
.fx-hg__bars i:last-child{bottom:0;border-top:1px solid rgba(245,240,230,.1)}
.fx-hg__hud{position:absolute;left:14px;right:14px;top:6px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-hg__tag{display:inline-flex;align-items:center;gap:6px;padding:3px 7px 2px;border-radius:2px;
  background:rgba(10,9,12,.66);border:1px solid rgba(245,240,230,.2)}
.fx-hg__tag i{width:5px;height:5px;border-radius:50%;background:#FB7185;box-shadow:0 0 7px #FB7185}
.fx-hg__read{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
.fx-hg__slate{position:absolute;left:14px;bottom:44px;z-index:4;display:grid;gap:1px;pointer-events:none;
  font-family:'Silkscreen',ui-monospace,monospace;letter-spacing:.08em}
.fx-hg__slate b{font-size:9px;font-weight:400;color:#F4B860;text-shadow:0 0 12px rgba(244,184,96,.55)}
.fx-hg__slate i{font-style:normal;font-size:5.5px;color:rgba(245,240,230,.68)}
.fx-hg__keys{position:absolute;left:14px;right:14px;bottom:32px;z-index:4;display:flex;align-items:center;gap:8px}
.fx-hg__key{appearance:none;cursor:pointer;padding:6px 11px 5px;border-radius:2px;
  border:1px solid rgba(245,240,230,.26);background:rgba(10,9,12,.66);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.07em;text-transform:uppercase;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-hg__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.12);transform:translateY(-1px)}
.fx-hg__key[aria-pressed="true"]{border-color:#FB7185;color:#FB7185;background:rgba(251,113,133,.12)}
.fx-hg__note{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.54)}
@keyframes fx-hg-grain{0%{transform:translate3d(0,0,0)}25%{transform:translate3d(-14px,9px,0)}50%{transform:translate3d(11px,-12px,0)}75%{transform:translate3d(-7px,-6px,0)}100%{transform:translate3d(8px,10px,0)}}
@keyframes fx-hg-scratch{0%,86%,100%{opacity:0;left:32%}87%{opacity:.42;left:32%}89%{opacity:.28;left:32%}91%{opacity:.5;left:64%}93%{opacity:0;left:64%}95%{opacity:.34;left:14%}97%{opacity:0;left:14%}}
@container (max-width:460px){
  .fx-hg__note{display:none}
  .fx-hg__slate{display:none}
  .fx-hg__keys{bottom:34px}
  .fx-hg__key{padding:5px 8px 4px;font-size:5.5px}
}
@media (prefers-reduced-motion: reduce){
  .fx-hg__grain,.fx-hg__scratch{animation:none}
  .fx-hg__key,.fx-hg__leak,.fx-hg__scan{transition:none}
}
`;

const twHtml = `
<div class="fx-hg relative h-full w-full touch-none overflow-hidden bg-[#0A090C] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate] [--leak-x:72%] [--leak-y:28%]" data-root>
  <canvas class="absolute inset-0 block size-full" data-canvas aria-hidden="true"></canvas>
  <span class="fx-hg__leak pointer-events-none absolute inset-0 bg-[radial-gradient(38%_46%_at_var(--leak-x)_var(--leak-y),rgba(255,150,70,0.5),rgba(255,110,40,0.16)_46%,transparent_74%)] mix-blend-screen" aria-hidden="true"></span>
  <span class="fx-hg__grain pointer-events-none absolute -inset-10 opacity-[0.58] mix-blend-overlay [background-size:128px_128px]" data-grain aria-hidden="true"></span>
  <span class="fx-hg__scan pointer-events-none absolute inset-0 opacity-0" aria-hidden="true"></span>
  <span class="fx-hg__scratch pointer-events-none absolute bottom-0 left-[32%] top-0 w-px bg-white/70 mix-blend-screen opacity-0" aria-hidden="true"></span>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(76%_70%_at_50%_46%,transparent_40%,rgba(10,9,12,0.72)_100%),linear-gradient(180deg,rgba(10,9,12,0.34),transparent_22%,transparent_66%,rgba(10,9,12,0.82))]" aria-hidden="true"></span>
  <span class="pointer-events-none absolute inset-x-0 top-0 h-[26px] border-b border-white/10 bg-[#050407]" aria-hidden="true"></span>
  <span class="pointer-events-none absolute inset-x-0 bottom-0 h-[26px] border-t border-white/10 bg-[#050407]" aria-hidden="true"></span>

  <div class="pointer-events-none absolute inset-x-3.5 top-1.5 z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.66)] px-[7px] pb-0.5 pt-[3px]"><i class="size-[5px] rounded-full bg-[#FB7185] shadow-[0_0_7px_#FB7185]" aria-hidden="true"></i>FILM STOCK · 35MM</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-read>GRAIN 36 · HALATION 82%</span>
  </div>

  <div class="pointer-events-none absolute bottom-11 left-3.5 z-[4] grid gap-px font-[Silkscreen,ui-monospace,monospace] tracking-[0.08em]" aria-hidden="true">
    <b class="text-[9px] font-normal text-[#F4B860] [text-shadow:0_0_12px_rgba(244,184,96,0.55)]">00:14:22:08</b>
    <i class="text-[5.5px] not-italic text-white/70">PORTRA 800 · PUSH +1</i>
  </div>

  <div class="absolute inset-x-3.5 bottom-8 z-[4] flex items-center gap-2">
    <button class="fx-hg__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-stock>Stock · 35 mm</button>
    <button class="fx-hg__key cursor-pointer rounded-sm border border-[#FB7185] bg-[rgba(251,113,133,0.12)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em] text-[#FB7185]" type="button" data-hal aria-pressed="true">Halation</button>
    <span class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/55" data-note>BRIGHT-PASS HALATION · LIVE GRAIN</span>
  </div>
</div>
`;

const twCss = `
.fx-hg__leak{transition:opacity_0.4s;mix-blend-mode:screen}
.fx-hg__grain{mix-blend-mode:overlay;background-repeat:repeat;opacity:0.58;animation:fx-hg-grain_0.42s_steps(4)_infinite}
.fx-hg__scan{transition:opacity_0.3s;background:repeating-linear-gradient(0deg,rgba(10,9,12,0.7)_0_1px,transparent_1px_3px)}
.fx-hg.is-16 .fx-hg__scan{opacity:0.22}
.fx-hg__scratch{mix-blend-mode:screen;animation:fx-hg-scratch_5.6s_steps(1)_infinite}
.fx-hg.is-clean .fx-hg__grain,.fx-hg.is-clean .fx-hg__scan,.fx-hg.is-clean .fx-hg__scratch,.fx-hg.is-clean .fx-hg__leak{opacity:0;animation:none}
.fx-hg__key{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-hg__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.12);transform:translateY(-1px)}
.fx-hg__key[aria-pressed="true"]{border-color:#FB7185;color:#FB7185;background:rgba(251,113,133,0.12)}
@keyframes fx-hg-grain{0%{transform:translate3d(0,0,0)}25%{transform:translate3d(-14px,9px,0)}50%{transform:translate3d(11px,-12px,0)}75%{transform:translate3d(-7px,-6px,0)}100%{transform:translate3d(8px,10px,0)}}
@keyframes fx-hg-scratch{0%,86%,100%{opacity:0;left:32%}87%{opacity:0.42;left:32%}89%{opacity:0.28;left:32%}91%{opacity:0.5;left:64%}93%{opacity:0;left:64%}95%{opacity:0.34;left:14%}97%{opacity:0;left:14%}}
@media (prefers-reduced-motion: reduce){.fx-hg__grain,.fx-hg__scratch{animation:none}.fx-hg__key,.fx-hg__leak,.fx-hg__scan{transition:none}}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const ctx = canvas.getContext('2d');
  const grainEl = root.querySelector('[data-grain]');
  const read = root.querySelector('[data-read]');
  const stockBtn = root.querySelector('[data-stock]');
  const halBtn = root.querySelector('[data-hal]');
  const note = root.querySelector('[data-note]');
  const URL = 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=1100&h=800&fit=crop&fm=jpg';
  const STOCKS = [
    { name: '35 mm', grain: 36, cls: 'is-35', alpha: 0.32, label: 'Stock · 35 mm' },
    { name: '16 mm', grain: 58, cls: 'is-16', alpha: 0.52, label: 'Stock · 16 mm' },
    { name: 'clean', grain: 0, cls: 'is-clean', alpha: 0, label: 'Stock · clean' }
  ];

  const img = new Image();
  img.crossOrigin = 'anonymous';
  let loaded = false;
  let w = 0;
  let h = 0;
  let stockIndex = 0;
  let halation = true;
  let ro = null;
  let halFull = null;

  function buildGrainTexture() {
    const size = 96;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    const data = g.createImageData(size, size);
    const px = data.data;
    for (let i = 0; i < px.length; i += 4) {
      const v = 128 + (Math.random() - 0.5) * 230;
      px[i] = v;
      px[i + 1] = v;
      px[i + 2] = v;
      px[i + 3] = 255;
    }
    g.putImageData(data, 0, 0);
    try {
      grainEl.style.backgroundImage = 'url(' + c.toDataURL('image/png') + ')';
    } catch (error) { /* noop */ }
  }

  function buildHalation() {
    if (!loaded || !w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const hw = Math.max(24, Math.round(w / 6));
    const hh = Math.max(16, Math.round(h / 6));
    const low = document.createElement('canvas');
    low.width = hw;
    low.height = hh;
    const lctx = low.getContext('2d');
    const scale = Math.max(hw / img.width, hh / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    lctx.drawImage(img, (hw - dw) / 2, (hh - dh) / 2, dw, dh);
    const data = lctx.getImageData(0, 0, hw, hh);
    const px = data.data;
    for (let i = 0; i < px.length; i += 4) {
      const l = px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114;
      const v = Math.max(0, (l - 120) / 135);
      const boost = Math.pow(v, 1.4) * 255;
      px[i] = Math.min(255, boost * 1.12 + 22);
      px[i + 1] = Math.min(255, boost * 0.48 + 6);
      px[i + 2] = Math.min(255, boost * 0.2);
      px[i + 3] = 255;
    }
    lctx.putImageData(data, 0, 0);
    halFull = document.createElement('canvas');
    halFull.width = Math.round(w * dpr);
    halFull.height = Math.round(h * dpr);
    const fctx = halFull.getContext('2d');
    fctx.filter = 'blur(' + Math.max(8, Math.round(w / 40)) + 'px)';
    fctx.drawImage(low, 0, 0, halFull.width, halFull.height);
  }

  function draw() {
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.filter = 'none';
    ctx.fillStyle = '#0A090C';
    ctx.fillRect(0, 0, w, h);
    if (!loaded) return;
    const scale = Math.max(w / img.width, h / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    const dx = (w - dw) / 2;
    const dy = (h - dh) / 2;
    ctx.drawImage(img, dx, dy, dw, dh);
    if (halation && halFull) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = 0.8;
      ctx.drawImage(halFull, 0, 0, w, h);
      ctx.restore();
    }
    const stock = STOCKS[stockIndex];
    grainEl.style.opacity = stock.alpha ? String(stock.alpha) : '0';
    read.textContent = 'GRAIN ' + stock.grain + ' · HALATION ' + (halation ? '82%' : '0%');
  }

  function size() {
    const rect = root.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    if (loaded) buildHalation();
    draw();
  }

  function applyStock() {
    const stock = STOCKS[stockIndex];
    root.classList.remove('is-35', 'is-16', 'is-clean');
    root.classList.add(stock.cls);
    stockBtn.textContent = stock.label;
    note.textContent = stockIndex === 2 ? 'CLEAN SCAN · NO GRAIN' : stockIndex === 1 ? '16 MM · COARSE GRAIN' : 'BRIGHT-PASS HALATION · LIVE GRAIN';
    draw();
  }

  function onMove(event) {
    const rect = root.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    root.style.setProperty('--leak-x', (nx * 100).toFixed(1) + '%');
    root.style.setProperty('--leak-y', (ny * 100).toFixed(1) + '%');
  }
  function onStock() {
    stockIndex = (stockIndex + 1) % STOCKS.length;
    applyStock();
  }
  function onHal() {
    halation = !halation;
    halBtn.setAttribute('aria-pressed', halation ? 'true' : 'false');
    draw();
  }
  function onLoad() {
    loaded = true;
    buildHalation();
    draw();
  }

  img.onload = onLoad;
  img.src = URL;

  buildGrainTexture();
  root.addEventListener('pointermove', onMove);
  stockBtn.addEventListener('click', onStock);
  halBtn.addEventListener('click', onHal);
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(size);
    ro.observe(root);
  } else {
    window.addEventListener('resize', size);
  }

  applyStock();
  size();

  return () => {
    if (ro) ro.disconnect();
    window.removeEventListener('resize', size);
    root.removeEventListener('pointermove', onMove);
    stockBtn.removeEventListener('click', onStock);
    halBtn.removeEventListener('click', onHal);
    img.onload = null;
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-hg',
  componentName: 'HalationFilmGrainOverlay'
});

export const mount = component.mount;
export const code = component.code;
export default component;
