import { define } from '../_kit.js';

/* 05 — Iridescent oil-slick plane
   Thin-film interference, not a gradient: a thickness map drives the phase
   delay for red, green and blue separately, so the colour is what a 400 nm
   film actually reflects. The pointer changes the film thickness under it. */

export const meta = {
  slug: 'iridescent-oil-slick-plane',
  name: 'Iridescent oil-slick plane',
  group: 'Canvas & Shader Surfaces',
  blurb: 'Thin-film interference solved per pixel: one thickness map drives a separate phase delay for red, green and blue, so the rainbow is the reflection and not a painted gradient.',
  hint: 'move to thin the film · keys change the band'
};

const html = `
<div class="fx-oil" data-root>
  <canvas class="fx-oil__canvas" data-canvas aria-hidden="true"></canvas>
  <span class="fx-oil__spec" data-spec aria-hidden="true"></span>
  <span class="fx-oil__edge" aria-hidden="true"></span>

  <div class="fx-oil__hud" aria-hidden="true">
    <span class="fx-oil__tag"><i></i>THIN FILM · n 1.38</span>
    <span class="fx-oil__read" data-read>FILM 412 NM</span>
  </div>

  <div class="fx-oil__legend">
    <p class="fx-oil__title">Puddle <em>No. 4</em></p>
    <p class="fx-oil__body">Reflectance is computed at three wavelengths, so the bands you see are real interference orders.</p>
    <div class="fx-oil__bands" role="group" aria-label="Film thickness band">
      <button class="fx-oil__band" type="button" data-band="0" aria-pressed="false">Sheen</button>
      <button class="fx-oil__band" type="button" data-band="1" aria-pressed="true">Slick</button>
      <button class="fx-oil__band" type="button" data-band="2" aria-pressed="false">Full</button>
    </div>
  </div>

  <p class="fx-oil__hint">MOVE TO THIN THE FILM · 1 2 3 SWITCH THE BAND · ENTER FLOODS IT</p>
</div>
`;

const css = `
.fx-oil{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-oil *,.fx-oil *::before,.fx-oil *::after{box-sizing:border-box}
.fx-oil__canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.fx-oil__spec{position:absolute;inset:0;pointer-events:none;z-index:2;mix-blend-mode:screen;opacity:.55;
  background:radial-gradient(220px 160px at 30% 24%,rgba(255,255,255,.34),transparent 70%);
  transition:opacity .3s;will-change:transform}
.fx-oil__edge{position:absolute;inset:0;pointer-events:none;z-index:3;
  background:radial-gradient(86% 78% at 54% 46%,transparent 46%,rgba(9,9,11,.55) 84%,rgba(9,9,11,.92) 100%),
    linear-gradient(200deg,rgba(9,9,11,.5),transparent 46%)}
.fx-oil__hud{position:absolute;left:16px;right:16px;top:13px;z-index:4;display:flex;
  align-items:baseline;justify-content:space-between;gap:10px;pointer-events:none;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-oil__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-oil__tag i{width:5px;height:5px;border-radius:50%;background:#A855F7;box-shadow:0 0 7px #A855F7}
.fx-oil__read{color:#22D3EE;font-variant-numeric:tabular-nums}
.fx-oil__legend{position:absolute;left:16px;bottom:32px;z-index:5;width:min(58%,260px);
  padding:12px 13px;border:1px solid rgba(244,244,245,.12);border-radius:4px;
  background:linear-gradient(160deg,rgba(17,17,20,.86),rgba(9,9,11,.74));backdrop-filter:blur(9px)}
.fx-oil__title{margin:0;font-size:15px;letter-spacing:-.03em;font-weight:500}
.fx-oil__title em{font-style:normal;color:#A855F7}
.fx-oil__body{margin:6px 0 0;font-size:10px;line-height:1.5;color:#A1A1AA}
.fx-oil__bands{display:flex;gap:4px;margin-top:11px}
.fx-oil__band{appearance:none;flex:1;border:1px solid rgba(244,244,245,.16);background:transparent;
  color:#A1A1AA;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.1em;text-transform:uppercase;padding:4px 0;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s,transform .16s}
.fx-oil__band:hover{color:#F4F4F5;border-color:rgba(34,211,238,.55)}
.fx-oil__band:active{transform:scale(.95)}
.fx-oil__band[aria-pressed="true"]{color:#04181C;background:#22D3EE;border-color:#22D3EE;font-weight:600}
.fx-oil__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:right;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:4}
@container (max-width:430px){
  .fx-oil__legend{width:calc(100% - 28px);left:14px;bottom:28px;padding:10px 11px}
  .fx-oil__body{display:none}
  .fx-oil__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <canvas class="fx-oil__canvas absolute inset-0 block h-full w-full" data-canvas aria-hidden="true"></canvas>
  <span class="fx-oil__spec pointer-events-none absolute inset-0 z-[2] opacity-55 [mix-blend-mode:screen]" data-spec aria-hidden="true"></span>
  <span class="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(86%_78%_at_54%_46%,transparent_46%,rgba(9,9,11,0.55)_84%,rgba(9,9,11,0.92)_100%)]" aria-hidden="true"></span>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[4] flex items-baseline justify-between gap-2.5 text-[8px] uppercase tracking-[0.15em]">
    <span class="inline-flex items-center gap-1.5 text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#A855F7] shadow-[0_0_7px_#A855F7]"></i>THIN FILM · n 1.38</span>
    <span class="text-[#22D3EE] [font-variant-numeric:tabular-nums]" data-read>FILM 412 NM</span>
  </div>

  <div class="absolute bottom-8 left-4 z-[5] w-[min(58%,260px)] rounded border border-[#F4F4F51F] bg-[linear-gradient(160deg,rgba(17,17,20,0.86),rgba(9,9,11,0.74))] px-[13px] py-3 backdrop-blur-[9px]">
    <p class="m-0 text-[15px] font-medium tracking-[-0.03em]">Puddle <em class="not-italic text-[#A855F7]">No. 4</em></p>
    <p class="mb-0 mt-1.5 text-[10px] leading-normal text-[#A1A1AA]">Reflectance is computed at three wavelengths, so the bands you see are real interference orders.</p>
    <div class="mt-[11px] flex gap-1" role="group" aria-label="Film thickness band">
      <button class="fx-oil__band flex-1 cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-transparent py-1 text-[8px] uppercase tracking-[0.1em] text-[#A1A1AA] transition hover:border-[#22D3EE8C] hover:text-[#F4F4F5] active:scale-[0.95]" type="button" data-band="0" aria-pressed="false">Sheen</button>
      <button class="fx-oil__band flex-1 cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-transparent py-1 text-[8px] uppercase tracking-[0.1em] text-[#A1A1AA] transition hover:border-[#22D3EE8C] hover:text-[#F4F4F5] active:scale-[0.95]" type="button" data-band="1" aria-pressed="true">Slick</button>
      <button class="fx-oil__band flex-1 cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-transparent py-1 text-[8px] uppercase tracking-[0.1em] text-[#A1A1AA] transition hover:border-[#22D3EE8C] hover:text-[#F4F4F5] active:scale-[0.95]" type="button" data-band="2" aria-pressed="false">Full</button>
    </div>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-right text-[7px] tracking-[0.18em] text-[#52525B]">MOVE TO THIN THE FILM · 1 2 3 SWITCH THE BAND · ENTER FLOODS IT</p>
</div>
`;

const twCss = `
.fx-oil__spec{background:radial-gradient(220px_160px_at_30%_24%,rgba(255,255,255,0.34),transparent_70%);transition:opacity 0.3s;will-change:transform}
.fx-oil__band[aria-pressed="true"]{color:#04181C;background:#22D3EE;border-color:#22D3EE;font-weight:600}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const spec = root.querySelector('[data-spec]');
  const read = root.querySelector('[data-read]');
  const bands = Array.prototype.slice.call(root.querySelectorAll('[data-band]'));
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');
  const buffer = document.createElement('canvas');
  const bctx = buffer.getContext('2d');
  const BW = 168;
  const BH = 112;
  buffer.width = BW;
  buffer.height = BH;

  const RANGES = [
    { lo: 120, hi: 460 },
    { lo: 200, hi: 820 },
    { lo: 300, hi: 1180 }
  ];
  const LAMBDA = [612, 549, 465];

  let band = 1;
  let film = 1;
  let filmTarget = 1;
  let px = 0.6;
  let py = 0.36;
  let tx = 0.6;
  let ty = 0.36;
  let phase = 0;
  let frames = 0;
  let raf = 0;
  let w = 0;
  let h = 0;

  function thickness(u, v) {
    let d = 0.5;
    d += 0.2 * Math.sin(u * 4.1 + phase * 0.5) * Math.cos(v * 3.3 - phase * 0.35);
    d += 0.14 * Math.sin((u + v) * 3.7 - phase * 0.6);
    d += 0.08 * Math.sin(u * 9.4 + v * 7.1 + phase * 0.9);
    d += 0.05 * Math.sin(u * 17.3 - v * 13.7 - phase * 1.3);
    d += 0.024 * Math.sin(u * 43.7 - v * 37.1 + phase * 1.9);
    d += 0.012 * Math.sin(u * 83.3 + v * 61.7 - phase * 2.4);
    const dx = u - px;
    const dy = v - py;
    d += 0.34 * Math.exp(-(dx * dx + dy * dy) * 42) * film;
    return d;
  }

  function paint() {
    const range = RANGES[band];
    const img = bctx.createImageData(BW, BH);
    const data = img.data;
    for (let y = 0; y < BH; y += 1) {
      const v = y / BH;
      for (let x = 0; x < BW; x += 1) {
        const u = x / BW;
        const d = thickness(u, v);
        const nm = range.lo + Math.max(0, Math.min(1, d)) * (range.hi - range.lo);
        const i4 = (y * BW + x) * 4;
        let r = 0;
        let g = 0;
        let b = 0;
        for (let c = 0; c < 3; c += 1) {
          const phaseDelay = (4 * Math.PI * 1.38 * nm) / LAMBDA[c];
          const refl = 0.34 + 0.66 * (0.5 + 0.5 * Math.cos(phaseDelay));
          if (c === 0) r = refl;
          else if (c === 1) g = refl;
          else b = refl;
        }
        const rim = Math.max(0, 1 - Math.abs(v - 0.5) * 1.7);
        const presence = 0.4 + 0.6 * Math.max(0, Math.sin(u * 3.4 + v * 2.6 + phase * 0.5));
        const shade = (0.24 + rim * 0.6) * (0.5 + presence * 0.5);
        const glow = Math.pow(0.5 + 0.5 * Math.cos((4 * Math.PI * 1.38 * nm) / 540), 3);
        data[i4] = Math.min(255, 8 + r * 150 * shade + glow * 20);
        data[i4 + 1] = Math.min(255, 9 + g * 170 * shade + glow * 28);
        data[i4 + 2] = Math.min(255, 12 + b * 188 * shade + glow * 38);
        data[i4 + 3] = 255;
      }
    }
    bctx.putImageData(img, 0, 0);

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    const radius = Math.min(w, h) * 0.035;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(0, 0, w, h, radius);
    else ctx.rect(0, 0, w, h);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(buffer, 0, 0, BW, BH, 0, 0, w, h);
    ctx.restore();

    const nm = Math.round(RANGES[band].lo + Math.max(0, Math.min(1, thickness(px, py))) * (RANGES[band].hi - RANGES[band].lo));
    read.textContent = 'FILM ' + nm + ' NM';
  }

  function size() {
    w = root.clientWidth || 660;
    h = root.clientHeight || 432;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    paint();
  }

  function aim(event) {
    const rect = root.getBoundingClientRect();
    tx = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
    ty = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)));
  }

  root.addEventListener('pointermove', (event) => {
    aim(event);
    spec.style.transform = 'translate3d(' + ((tx - 0.5) * 26).toFixed(1) + 'px,' + ((ty - 0.5) * 20).toFixed(1) + 'px,0)';
  }, { signal });
  root.addEventListener('pointerdown', (event) => {
    if (event.target.closest && event.target.closest('button')) return;
    aim(event);
    film = 2.4;
    filmTarget = 1;
  }, { signal });

  function setBand(value) {
    band = value;
    bands.forEach((button) => {
      button.setAttribute('aria-pressed', Number(button.dataset.band) === value ? 'true' : 'false');
    });
    paint();
  }

  bands.forEach((button) => {
    button.addEventListener('click', () => setBand(Number(button.dataset.band)), { signal });
  });

  root.addEventListener('keydown', (event) => {
    if (event.key === '1') { setBand(0); return; }
    if (event.key === '2') { setBand(1); return; }
    if (event.key === '3') { setBand(2); return; }
    if (event.key === 'Enter') { film = 2.6; filmTarget = 1; event.preventDefault(); return; }
    const stepSize = 0.04;
    if (event.key === 'ArrowLeft') { tx -= stepSize; event.preventDefault(); }
    else if (event.key === 'ArrowRight') { tx += stepSize; event.preventDefault(); }
    else if (event.key === 'ArrowUp') { ty -= stepSize; event.preventDefault(); }
    else if (event.key === 'ArrowDown') { ty += stepSize; event.preventDefault(); }
    else return;
    tx = Math.max(0, Math.min(1, tx));
    ty = Math.max(0, Math.min(1, ty));
    film = 2.2;
    filmTarget = 1;
  });

  function tick() {
    frames += 1;
    if (!reduce) phase += 0.02;
    px += (tx - px) * 0.12;
    py += (ty - py) * 0.12;
    film += (filmTarget - film) * 0.07;
    if (!reduce || frames < 3) {
      if (frames % 3 === 0) paint();
    }
    raf = window.requestAnimationFrame(tick);
  }

  if (window.ResizeObserver) {
    const ro = new window.ResizeObserver(size);
    ro.observe(root);
    signal.addEventListener('abort', () => ro.disconnect());
  } else {
    window.addEventListener('resize', size, { signal });
  }

  bands.forEach((button) => {
    button.addEventListener('focus', () => { filmTarget = 1.6; window.setTimeout(() => { filmTarget = 1; }, 380); }, { signal });
  });

  size();
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-oil',
  componentName: 'IridescentOilSlick'
});

export const mount = component.mount;
export const code = component.code;
export default component;
