import { define } from '../_kit.js';

/* 04 — Chladni wave slider
   The real figure: sand collects where the standing wave is at rest, so the
   plate is solved per pixel from cos(n*pi*x)cos(m*pi*y) - cos(m*pi*x)cos(n*pi*y)
   and the sand sits on the zero set. Changing n or m morphs the pattern
   continuously, the way a bowed plate retunes instead of cutting. */

export const meta = {
  slug: 'chladni-wave-slider',
  name: 'Chladni wave slider',
  group: 'Canvas & Shader Surfaces',
  blurb: 'Chladni figures solved per pixel from the standing-wave equation, so the sand lands exactly on the nodal lines. Two sliders retune the plate and the pattern morphs between modes.',
  hint: 'drag the sliders · presets retune the plate'
};

const html = `
<div class="fx-ch" data-root>
  <canvas class="fx-ch__canvas" data-canvas aria-hidden="true"></canvas>
  <span class="fx-ch__rim" aria-hidden="true"></span>
  <span class="fx-ch__grain" aria-hidden="true"></span>

  <div class="fx-ch__hud" aria-hidden="true">
    <span class="fx-ch__tag"><i></i>PLATE · 240 HZ</span>
    <span class="fx-ch__read" data-read>MODE 3 : 5 · 6 NODAL LINES</span>
  </div>

  <div class="fx-ch__panel">
    <label class="fx-ch__field">
      <span class="fx-ch__label">N</span>
      <input class="fx-ch__range" data-n type="range" min="1" max="12" step="1" aria-label="Wave number n" />
      <output class="fx-ch__value" data-n-out>3</output>
    </label>
    <label class="fx-ch__field">
      <span class="fx-ch__label">M</span>
      <input class="fx-ch__range" data-m type="range" min="1" max="12" step="1" aria-label="Wave number m" />
      <output class="fx-ch__value" data-m-out>5</output>
    </label>
    <div class="fx-ch__presets" role="group" aria-label="Resonant modes">
      <button class="fx-ch__preset" type="button" data-preset="1,2" aria-pressed="false">1:2</button>
      <button class="fx-ch__preset" type="button" data-preset="3,5" aria-pressed="true">3:5</button>
      <button class="fx-ch__preset" type="button" data-preset="4,7" aria-pressed="false">4:7</button>
      <button class="fx-ch__preset" type="button" data-preset="7,9" aria-pressed="false">7:9</button>
    </div>
  </div>

  <p class="fx-ch__hint">DRAG THE PLATE TO BOW IT · SLIDERS AND ARROWS RETUNE · SPACE CYCLES THE MODES</p>
</div>
`;

const css = `
.fx-ch{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-ch,.fx-ch *,.fx-ch *::before,.fx-ch *::after{box-sizing:border-box}
.fx-ch__canvas{position:absolute;inset:0;display:block;width:100%;height:100%;cursor:grab;touch-action:none}
.fx-ch__canvas:active{cursor:grabbing}
.fx-ch__rim{position:absolute;inset:0;pointer-events:none;z-index:2;
  background:radial-gradient(78% 72% at 50% 46%,transparent 52%,rgba(9,9,11,.62) 88%,rgba(9,9,11,.9) 100%)}
.fx-ch__grain{position:absolute;inset:0;pointer-events:none;z-index:3;opacity:.42;mix-blend-mode:overlay;
  background-image:radial-gradient(rgba(255,255,255,.5) .5px,transparent .5px);
  background-size:3px 3px}
.fx-ch__hud{position:absolute;left:16px;right:16px;top:13px;z-index:4;display:flex;
  align-items:baseline;justify-content:space-between;gap:10px;pointer-events:none;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-ch__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-ch__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 7px #22D3EE}
.fx-ch__read{color:#A855F7;font-variant-numeric:tabular-nums}
.fx-ch__panel{position:absolute;left:16px;right:16px;bottom:30px;z-index:5;display:grid;
  grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;gap:8px 14px;align-items:center;
  padding:11px 13px;border:1px solid rgba(244,244,245,.12);border-radius:4px;
  background:linear-gradient(160deg,rgba(17,17,20,.9),rgba(9,9,11,.8));backdrop-filter:blur(10px)}
.fx-ch__field{display:flex;align-items:center;gap:8px;min-width:0}
.fx-ch__label{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:9px;
  letter-spacing:.14em;color:#52525B}
.fx-ch__value{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:10px;
  color:#22D3EE;min-width:14px;text-align:right;font-variant-numeric:tabular-nums}
.fx-ch__range{appearance:none;-webkit-appearance:none;flex:1;min-width:0;height:18px;
  background:transparent;cursor:pointer}
.fx-ch__range::-webkit-slider-runnable-track{height:2px;border-radius:2px;
  background:linear-gradient(90deg,rgba(34,211,238,.55),rgba(168,85,247,.55))}
.fx-ch__range::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:12px;height:12px;
  margin-top:-5px;border-radius:50%;background:#F4F4F5;border:1px solid #22D3EE;
  box-shadow:0 0 0 3px rgba(34,211,238,.16);transition:box-shadow .2s,transform .16s}
.fx-ch__range:hover::-webkit-slider-thumb{transform:scale(1.12);box-shadow:0 0 0 5px rgba(34,211,238,.22)}
.fx-ch__range:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 5px rgba(168,85,247,.34)}
.fx-ch__range::-moz-range-track{height:2px;border-radius:2px;background:rgba(244,244,245,.22)}
.fx-ch__range::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:#F4F4F5;
  border:1px solid #22D3EE}
.fx-ch__presets{display:flex;gap:4px;grid-column:1 / -1;justify-content:flex-start;
  border-top:1px solid rgba(244,244,245,.09);padding-top:9px}
.fx-ch__preset{appearance:none;border:1px solid rgba(244,244,245,.16);background:transparent;
  color:#A1A1AA;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:9px;
  letter-spacing:.06em;padding:4px 8px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s,transform .16s}
.fx-ch__preset:hover{color:#F4F4F5;border-color:rgba(34,211,238,.6)}
.fx-ch__preset:active{transform:scale(.94)}
.fx-ch__preset[aria-pressed="true"]{color:#04181C;background:#22D3EE;border-color:#22D3EE;font-weight:600}
.fx-ch__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:4}
@container (max-width:430px){
  .fx-ch__panel{grid-template-columns:minmax(0,1fr);gap:5px}
  .fx-ch__presets{grid-column:1 / -1}
  .fx-ch__hint{display:none}
  .fx-ch__read{font-size:7px}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <canvas class="fx-ch__canvas absolute inset-0 block h-full w-full cursor-grab [touch-action:none]" data-canvas aria-hidden="true"></canvas>
  <span class="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(78%_72%_at_50%_46%,transparent_52%,rgba(9,9,11,0.62)_88%,rgba(9,9,11,0.9)_100%)]" aria-hidden="true"></span>
  <span class="pointer-events-none absolute inset-0 z-[3] opacity-[0.42] [mix-blend-mode:overlay]" aria-hidden="true"></span>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[4] flex items-baseline justify-between gap-2.5 text-[8px] uppercase tracking-[0.15em]">
    <span class="inline-flex items-center gap-1.5 text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#22D3EE] shadow-[0_0_7px_#22D3EE]"></i>PLATE · 240 HZ</span>
    <span class="text-[#A855F7] [font-variant-numeric:tabular-nums]" data-read>MODE 3 : 5 · 6 NODAL LINES</span>
  </div>

  <div class="fx-ch__panel absolute inset-x-4 bottom-[30px] z-[5] grid grid-cols-[1fr_1fr_auto] items-center gap-x-3.5 gap-y-2 rounded border border-[#F4F4F51F] bg-[linear-gradient(160deg,rgba(17,17,20,0.9),rgba(9,9,11,0.8))] px-[13px] py-[11px] backdrop-blur-[10px]">
    <label class="flex min-w-0 items-center gap-2">
      <span class="text-[9px] tracking-[0.14em] text-[#52525B]">N</span>
      <input class="fx-ch__range h-[18px] min-w-0 flex-1 cursor-pointer appearance-none bg-transparent" data-n type="range" min="1" max="12" step="1" aria-label="Wave number n" />
      <output class="min-w-[14px] text-right text-[10px] text-[#22D3EE] [font-variant-numeric:tabular-nums]" data-n-out>3</output>
    </label>
    <label class="flex min-w-0 items-center gap-2">
      <span class="text-[9px] tracking-[0.14em] text-[#52525B]">M</span>
      <input class="fx-ch__range h-[18px] min-w-0 flex-1 cursor-pointer appearance-none bg-transparent" data-m type="range" min="1" max="12" step="1" aria-label="Wave number m" />
      <output class="min-w-[14px] text-right text-[10px] text-[#22D3EE] [font-variant-numeric:tabular-nums]" data-m-out>5</output>
    </label>
    <div class="col-span-full flex justify-start gap-1 border-t border-[#F4F4F517] pt-[9px]" role="group" aria-label="Resonant modes">
      <button class="fx-ch__preset cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-transparent px-2 py-1 text-[9px] tracking-[0.06em] text-[#A1A1AA] transition hover:border-[#22D3EE99] hover:text-[#F4F4F5] active:scale-[0.94]" type="button" data-preset="1,2" aria-pressed="false">1:2</button>
      <button class="fx-ch__preset cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-transparent px-2 py-1 text-[9px] tracking-[0.06em] text-[#A1A1AA] transition hover:border-[#22D3EE99] hover:text-[#F4F4F5] active:scale-[0.94]" type="button" data-preset="3,5" aria-pressed="true">3:5</button>
      <button class="fx-ch__preset cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-transparent px-2 py-1 text-[9px] tracking-[0.06em] text-[#A1A1AA] transition hover:border-[#22D3EE99] hover:text-[#F4F4F5] active:scale-[0.94]" type="button" data-preset="4,7" aria-pressed="false">4:7</button>
      <button class="fx-ch__preset cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-transparent px-2 py-1 text-[9px] tracking-[0.06em] text-[#A1A1AA] transition hover:border-[#22D3EE99] hover:text-[#F4F4F5] active:scale-[0.94]" type="button" data-preset="7,9" aria-pressed="false">7:9</button>
    </div>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">DRAG THE PLATE TO BOW IT · SLIDERS AND ARROWS RETUNE · SPACE CYCLES THE MODES</p>
</div>
`;

const twCss = `
.fx-ch__range::-webkit-slider-runnable-track{height:2px;border-radius:2px;background:linear-gradient(90deg,rgba(34,211,238,0.55),rgba(168,85,247,0.55))}
.fx-ch__range::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:12px;height:12px;margin-top:-5px;border-radius:50%;background:#F4F4F5;border:1px solid #22D3EE;box-shadow:0 0 0 3px rgba(34,211,238,0.16);transition:box-shadow 0.2s,transform 0.16s}
.fx-ch__range:hover::-webkit-slider-thumb{transform:scale(1.12);box-shadow:0 0 0 5px rgba(34,211,238,0.22)}
.fx-ch__range:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 5px rgba(168,85,247,0.34)}
.fx-ch__range::-moz-range-track{height:2px;border-radius:2px;background:rgba(244,244,245,0.22)}
.fx-ch__range::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:#F4F4F5;border:1px solid #22D3EE}
.fx-ch__preset[aria-pressed="true"]{color:#04181C;background:#22D3EE;border-color:#22D3EE;font-weight:600}
.fx-ch__canvas:active{cursor:grabbing}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const nInput = root.querySelector('[data-n]');
  const mInput = root.querySelector('[data-m]');
  const nOut = root.querySelector('[data-n-out]');
  const mOut = root.querySelector('[data-m-out]');
  const read = root.querySelector('[data-read]');
  const presets = Array.prototype.slice.call(root.querySelectorAll('[data-preset]'));
  const ac = new AbortController();
  const signal = ac.signal;
  const ctx = canvas.getContext('2d');
  const buffer = document.createElement('canvas');
  const bctx = buffer.getContext('2d');
  const BW = 208;
  const BH = 136;
  buffer.width = BW;
  buffer.height = BH;

  let nFrom = 3;
  let nTo = 3;
  let mFrom = 5;
  let mTo = 5;
  let t = 1;
  let w = 0;
  let h = 0;
  let px = 0;
  let py = 0;
  let qx = 0;
  let qy = 0;
  let needsPaint = true;
  let raf = 0;
  let frames = 0;

  nInput.value = '3';
  mInput.value = '5';

  function solve() {
    const n = nFrom + (nTo - nFrom) * t;
    const m = mFrom + (mTo - mFrom) * t;
    const img = bctx.createImageData(BW, BH);
    const data = img.data;
    const PI = Math.PI;
    const bow = 0.1;
    for (let y = 0; y < BH; y += 1) {
      const v0 = y / BH;
      for (let x = 0; x < BW; x += 1) {
        const u0 = x / BW;
        const u = u0 + qx * bow * (v0 - 0.5);
        const v = v0 + qy * bow * (u0 - 0.5);
        const cu = Math.cos(n * PI * u);
        const cv = Math.cos(m * PI * v);
        const du = Math.cos(m * PI * u);
        const dv = Math.cos(n * PI * v);
        const val = cu * cv - du * dv;
        const near = Math.min(1, Math.abs(val) * 5.2);
        let sand = Math.pow(1 - near, 6);
        const grain = ((x * 37 + y * 91) % 17) / 17;
        sand *= 0.72 + grain * 0.46;
        const i4 = (y * BW + x) * 4;
        const base = 11 + 9 * (1 - Math.abs(v0 - 0.5) * 1.4);
        data[i4] = base + sand * 196 + sand * sand * 46;
        data[i4 + 1] = base + 3 + sand * 214 + sand * sand * 30;
        data[i4 + 2] = base + 6 + sand * 224 + sand * sand * 22;
        data[i4 + 3] = 255;
      }
    }
    bctx.putImageData(img, 0, 0);

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, w, h);

    const pad = Math.min(w, h) * 0.055;
    const plateW = w - pad * 2;
    const plateH = h - pad * 2;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(pad, pad, plateW, plateH, 6) : ctx.rect(pad, pad, plateW, plateH);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(buffer, pad, pad, plateW, plateH);
    ctx.restore();

    ctx.strokeStyle = 'rgba(244,244,245,.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(pad, pad, plateW, plateH, 6);
    else ctx.rect(pad, pad, plateW, plateH);
    ctx.stroke();

    const lines = Math.max(1, Math.round(n + m) - 2);
    read.textContent = 'MODE ' + n.toFixed(1) + ' : ' + m.toFixed(1) + ' · ' + lines + ' NODAL LINES';
    nOut.textContent = String(Math.round(n));
    mOut.textContent = String(Math.round(m));
  }

  function size() {
    w = root.clientWidth || 660;
    h = root.clientHeight || 432;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    needsPaint = true;
    solve();
  }

  function tune(n, m) {
    nFrom = nFrom + (nTo - nFrom) * t;
    mFrom = mFrom + (mTo - mFrom) * t;
    nTo = n;
    mTo = m;
    t = 0;
    presets.forEach((button) => {
      const parts = button.dataset.preset.split(',');
      button.setAttribute('aria-pressed', Number(parts[0]) === n && Number(parts[1]) === m ? 'true' : 'false');
    });
    needsPaint = true;
  }

  nInput.addEventListener('input', () => {
    nInput.setAttribute('aria-valuetext', 'n ' + nInput.value);
    tune(Number(nInput.value), Number(mInput.value));
  }, { signal });
  mInput.addEventListener('input', () => {
    mInput.setAttribute('aria-valuetext', 'm ' + mInput.value);
    tune(Number(nInput.value), Number(mInput.value));
  }, { signal });

  presets.forEach((button) => {
    button.addEventListener('click', () => {
      const parts = button.dataset.preset.split(',');
      nInput.value = parts[0];
      mInput.value = parts[1];
      tune(Number(parts[0]), Number(parts[1]));
    }, { signal });
  });

  let dragging = false;
  canvas.addEventListener('pointerdown', (event) => {
    dragging = true;
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    }
  }, { signal });
  canvas.addEventListener('pointermove', (event) => {
    const rect = root.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    qx = Math.max(-1, Math.min(1, nx));
    qy = Math.max(-1, Math.min(1, ny));
    needsPaint = true;
  }, { signal });
  canvas.addEventListener('pointerup', () => { dragging = false; }, { signal });
  canvas.addEventListener('pointerleave', () => {
    if (dragging) return;
    qx = 0;
    qy = 0;
    needsPaint = true;
  }, { signal });

  root.addEventListener('keydown', (event) => {
    if (event.target === nInput || event.target === mInput) {
      if (event.key === ' ') {
        event.preventDefault();
        cycle();
      }
      return;
    }
    if (event.key !== ' ') return;
    event.preventDefault();
    cycle();
  }, { signal });

  function cycle() {
    const list = presets.map((button) => button.dataset.preset.split(',').map(Number));
    const current = [Math.round(Number(nInput.value)), Math.round(Number(mInput.value))];
    let index = 0;
    list.forEach((pair, i) => {
      if (pair[0] === current[0] && pair[1] === current[1]) index = i;
    });
    const next = list[(index + 1) % list.length];
    nInput.value = String(next[0]);
    mInput.value = String(next[1]);
    tune(next[0], next[1]);
  }

  function tick() {
    frames += 1;
    let paint = needsPaint;
    if (t < 1) {
      t = Math.min(1, t + 0.055);
      paint = true;
    }
    if (paint && frames % 2 === 0) {
      needsPaint = false;
      solve();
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

  size();
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ch',
  componentName: 'ChladniWaveSlider'
});

export const mount = component.mount;
export const code = component.code;
export default component;
