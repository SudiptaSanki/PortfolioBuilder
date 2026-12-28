import { define } from '../_kit.js';

/* 18 — Chladni frequency slider
   A square plate driven by the standing-wave solution
   cos(nπx)cos(mπy) − cos(mπx)cos(nπy), with sand settled on the nodal
   lines. One wide frequency slider from 20 to 2000 Hz walks 25 modes;
   presets jump, SWEEP runs the range in a loop, arrows nudge 5 Hz. */

export const meta = {
  slug: 'chladni-frequency-slider',
  name: 'Chladni frequency slider',
  group: 'Physics & Tactile Controls',
  blurb: 'A square plate showing the real standing-wave solution cos(nπx)cos(mπy) − cos(mπx)cos(nπy) with sand settled on the nodal lines. The frequency slider walks 25 modes from 20 to 2000 Hz; SWEEP loops the range.',
  hint: 'drag the frequency slider · arrows nudge 5 Hz'
};

const html = `
<div class="fx-cf" data-root>
  <canvas class="fx-cf__plate" data-canvas aria-hidden="true"></canvas>
  <span class="fx-cf__rim" aria-hidden="true"></span>

  <div class="fx-cf__hud">
    <span class="fx-cf__tag"><i aria-hidden="true"></i>CHLADNI PLATE · 25 MODES</span>
    <span class="fx-cf__read" data-read>440 Hz · MODE (3,4)</span>
  </div>

  <div class="fx-cf__panel">
    <div class="fx-cf__row">
      <label class="fx-cf__label" for="fx-cf-range">FREQUENCY</label>
      <span class="fx-cf__val"><b data-value>440</b> Hz</span>
    </div>
    <input class="fx-cf__range" id="fx-cf-range" type="range" min="20" max="2000" step="1" value="440" data-range aria-label="Excitation frequency in hertz" />
    <div class="fx-cf__scale" aria-hidden="true"><span>20</span><span>440</span><span>880</span><span>1760</span><span>2000</span></div>
    <div class="fx-cf__keys">
      <button class="fx-cf__key" type="button" data-set="110">110</button>
      <button class="fx-cf__key" type="button" data-set="440">440</button>
      <button class="fx-cf__key" type="button" data-set="880">880</button>
      <button class="fx-cf__key" type="button" data-set="1760">1760</button>
      <button class="fx-cf__key fx-cf__key--go" type="button" data-sweep aria-pressed="false">Sweep</button>
    </div>
  </div>
</div>
`;

const css = `
.fx-cf{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(74% 66% at 50% 36%,#191512,#0A090C 76%);color:#F5F0E6;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-cf,.fx-cf *,.fx-cf *::before,.fx-cf *::after{box-sizing:border-box}
.fx-cf [data-root]{position:absolute;inset:0}
.fx-cf__plate{position:absolute;left:50%;top:44px;width:min(56cqw,250px);aspect-ratio:1;transform:translateX(-50%);
  display:block;border-radius:6px;box-shadow:0 18px 38px rgba(0,0,0,.6),0 0 0 1px rgba(245,240,230,.12)}
.fx-cf__rim{position:absolute;left:50%;top:44px;width:min(56cqw,250px);aspect-ratio:1;transform:translateX(-50%);
  pointer-events:none;border-radius:6px;box-shadow:inset 0 0 0 1px rgba(245,240,230,.18),inset 0 0 34px rgba(0,0,0,.6);
  transition:box-shadow .3s}
.fx-cf:hover .fx-cf__rim{box-shadow:inset 0 0 0 1px rgba(244,184,96,.5),inset 0 0 34px rgba(0,0,0,.6),0 0 26px rgba(244,184,96,.22)}
.fx-cf__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-cf__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.62);border:1px solid rgba(245,240,230,.2)}
.fx-cf__tag i{width:5px;height:5px;border-radius:50%;background:#F4B860;box-shadow:0 0 7px #F4B860}
.fx-cf__read{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
.fx-cf__panel{position:absolute;left:7%;right:7%;bottom:14px;padding:11px 13px 12px;border-radius:4px;
  background:linear-gradient(160deg,rgba(24,20,22,.92),rgba(11,10,12,.9));border:1px solid rgba(245,240,230,.14);
  box-shadow:0 18px 34px rgba(0,0,0,.5)}
.fx-cf__row{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px}
.fx-cf__label{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.1em;color:rgba(245,240,230,.56)}
.fx-cf__val{font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.06em;color:#F4B860}
.fx-cf__val b{font-weight:400;font-size:11px}
.fx-cf__range{appearance:none;-webkit-appearance:none;display:block;width:100%;height:4px;border-radius:2px;cursor:ew-resize;outline:none;
  background:linear-gradient(90deg,#F4B860 var(--fill,21%),rgba(245,240,230,.2) var(--fill,21%))}
.fx-cf__range::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;
  background:radial-gradient(closest-side at 36% 30%,#FFF1CF,#F4B860 58%,#A56C22 100%);
  border:1px solid #FFE6B6;box-shadow:0 0 12px rgba(244,184,96,.7),0 2px 4px rgba(0,0,0,.6);cursor:grab}
.fx-cf__range::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#F4B860;border:1px solid #FFE6B6}
.fx-cf__range:focus-visible{box-shadow:0 0 0 2px rgba(111,227,242,.6)}
.fx-cf__scale{display:flex;justify-content:space-between;margin-top:5px;font-family:'Silkscreen',ui-monospace,monospace;
  font-size:5px;letter-spacing:.06em;color:rgba(245,240,230,.42)}
.fx-cf__keys{display:flex;align-items:center;gap:6px;margin-top:9px}
.fx-cf__key{appearance:none;cursor:pointer;padding:5px 9px 4px;border-radius:2px;
  border:1px solid rgba(245,240,230,.24);background:rgba(10,9,12,.66);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.07em;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-cf__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.12);transform:translateY(-1px)}
.fx-cf__key--go{margin-left:auto;border-color:rgba(244,184,96,.55);color:#F4B860}
.fx-cf__key--go[aria-pressed="true"]{background:#F4B860;border-color:#F4B860;color:#1A1206}
@container (max-width:460px){
  .fx-cf__plate,.fx-cf__rim{top:38px;width:min(62cqw,220px)}
  .fx-cf__panel{left:5%;right:5%;bottom:10px;padding:9px 10px 10px}
  .fx-cf__keys{gap:4px}
  .fx-cf__key{padding:4px 6px 3px;font-size:5.5px}
  .fx-cf__scale{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-cf__key,.fx-cf__rim{transition:none}
}
`;

const twHtml = `
<div class="fx-cf relative h-full w-full overflow-hidden bg-[radial-gradient(74%_66%_at_50%_36%,#191512,#0A090C_76%)] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <canvas class="fx-cf__plate absolute left-1/2 top-11 block aspect-square w-[min(56cqw,250px)] -translate-x-1/2 rounded-md" data-canvas aria-hidden="true"></canvas>
  <span class="fx-cf__rim pointer-events-none absolute left-1/2 top-11 aspect-square w-[min(56cqw,250px)] -translate-x-1/2 rounded-md" aria-hidden="true"></span>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.62)] px-2 pb-[3px] pt-1"><i class="size-[5px] rounded-full bg-[#F4B860] shadow-[0_0_7px_#F4B860]" aria-hidden="true"></i>CHLADNI PLATE · 25 MODES</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-read>440 Hz · MODE (3,4)</span>
  </div>

  <div class="absolute inset-x-[7%] bottom-3.5 rounded border border-white/15 bg-[linear-gradient(160deg,rgba(24,20,22,0.92),rgba(11,10,12,0.9))] px-[13px] pb-3 pt-[11px] shadow-[0_18px_34px_rgba(0,0,0,0.5)]">
    <div class="mb-[7px] flex items-baseline justify-between">
      <label class="font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.1em] text-white/55" for="fx-cf-range">FREQUENCY</label>
      <span class="font-[Silkscreen,ui-monospace,monospace] text-[6.5px] tracking-[0.06em] text-[#F4B860]"><b class="text-[11px] font-normal" data-value>440</b> Hz</span>
    </div>
    <input class="fx-cf__range h-1 w-full cursor-ew-resize appearance-none rounded-sm" id="fx-cf-range" type="range" min="20" max="2000" step="1" value="440" data-range aria-label="Excitation frequency in hertz" />
    <div class="mt-[5px] flex justify-between font-[Silkscreen,ui-monospace,monospace] text-[5px] tracking-[0.06em] text-white/40" aria-hidden="true"><span>20</span><span>440</span><span>880</span><span>1760</span><span>2000</span></div>
    <div class="mt-[9px] flex items-center gap-1.5">
      <button class="fx-cf__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[9px] pb-1 pt-[5px] font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.07em]" type="button" data-set="110">110</button>
      <button class="fx-cf__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[9px] pb-1 pt-[5px] font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.07em]" type="button" data-set="440">440</button>
      <button class="fx-cf__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[9px] pb-1 pt-[5px] font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.07em]" type="button" data-set="880">880</button>
      <button class="fx-cf__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[9px] pb-1 pt-[5px] font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.07em]" type="button" data-set="1760">1760</button>
      <button class="fx-cf__key fx-cf__key--go ml-auto cursor-pointer rounded-sm border border-[rgba(244,184,96,0.55)] bg-[rgba(10,9,12,0.66)] px-[9px] pb-1 pt-[5px] font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.07em] text-[#F4B860]" type="button" data-sweep aria-pressed="false">Sweep</button>
    </div>
  </div>
</div>
`;

const twCss = `
.fx-cf__rim{box-shadow:inset_0_0_0_1px_rgba(245,240,230,0.18),inset_0_0_34px_rgba(0,0,0,0.6);transition:box-shadow_0.3s}
.fx-cf:hover .fx-cf__rim{box-shadow:inset_0_0_0_1px_rgba(244,184,96,0.5),inset_0_0_34px_rgba(0,0,0,0.6),0_0_26px_rgba(244,184,96,0.22)}
.fx-cf__range{background:linear-gradient(90deg,#F4B860_var(--fill,21%),rgba(245,240,230,0.2)_var(--fill,21%))}
.fx-cf__range::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:radial-gradient(closest-side_at_36%_30%,#FFF1CF,#F4B860_58%,#A56C22_100%);border:1px_solid_#FFE6B6;box-shadow:0_0_12px_rgba(244,184,96,0.7);cursor:grab}
.fx-cf__range::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#F4B860;border:1px_solid_#FFE6B6}
.fx-cf__key{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-cf__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.12);transform:translateY(-1px)}
.fx-cf__key--go[aria-pressed="true"]{background:#F4B860;border-color:#F4B860;color:#1A1206}
@media (prefers-reduced-motion: reduce){.fx-cf__key,.fx-cf__rim{transition:none}}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const ctx = canvas.getContext('2d');
  const range = root.querySelector('[data-range]');
  const valueEl = root.querySelector('[data-value]');
  const read = root.querySelector('[data-read]');
  const sweepBtn = root.querySelector('[data-sweep]');
  const setBtns = Array.from(root.querySelectorAll('[data-set]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MODES = [
    [1, 2], [1, 3], [2, 3], [1, 4], [2, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5],
    [1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7],
    [3, 8], [4, 8], [5, 8], [6, 8], [7, 8]
  ];
  let freq = 440;
  let raf = 0;
  let sweeping = false;
  let sweepT = 0;
  let w = 0;
  let h = 0;
  let ro = null;

  function modeFor(f) {
    const t = (f - 20) / 1980;
    const i = Math.max(0, Math.min(MODES.length - 1, Math.floor(t * MODES.length)));
    return MODES[i];
  }

  function draw() {
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const mode = modeFor(freq);
    const n = mode[0];
    const m = mode[1];
    const gw = Math.max(64, Math.round(w / 3));
    const gh = Math.max(64, Math.round(h / 3));
    const off = document.createElement('canvas');
    off.width = gw;
    off.height = gh;
    const octx = off.getContext('2d');
    const data = octx.createImageData(gw, gh);
    const px = data.data;
    const cnx = new Float32Array(gw);
    const cmx = new Float32Array(gw);
    const cny = new Float32Array(gh);
    const cmy = new Float32Array(gh);
    for (let x = 0; x < gw; x += 1) {
      const u = (x + 0.5) / gw;
      cnx[x] = Math.cos(n * Math.PI * u);
      cmx[x] = Math.cos(m * Math.PI * u);
    }
    for (let y = 0; y < gh; y += 1) {
      const v = (y + 0.5) / gh;
      cny[y] = Math.cos(n * Math.PI * v);
      cmy[y] = Math.cos(m * Math.PI * v);
    }
    const edge = 0.035;
    for (let y = 0; y < gh; y += 1) {
      for (let x = 0; x < gw; x += 1) {
        const v = cnx[x] * cny[y] - cmx[x] * cmy[y];
        const idx = (y * gw + x) * 4;
        // plate base: dark steel with a subtle radial falloff
        const rx = (x / gw - 0.5) * 2;
        const ry = (y / gh - 0.5) * 2;
        const r2 = rx * rx + ry * ry;
        const base = 18 + Math.max(0, 1 - r2) * 18;
        const sand = Math.exp(-(v * v) / (edge * edge * 2.2));
        px[idx] = Math.min(255, base + sand * 226);
        px[idx + 1] = Math.min(255, base * 0.86 + sand * 165);
        px[idx + 2] = Math.min(255, base * 0.82 + sand * 74);
        px[idx + 3] = 255;
      }
    }
    octx.putImageData(data, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, 0, 0, w, h);
    // fine ring on the nodal look
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.62);
    g.addColorStop(0, 'rgba(244,184,96,0.12)');
    g.addColorStop(1, 'rgba(244,184,96,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  function paint(redraw) {
    valueEl.textContent = String(Math.round(freq));
    range.value = String(Math.round(freq));
    const fill = ((freq - 20) / 1980) * 100;
    range.style.setProperty('--fill', fill.toFixed(1) + '%');
    const mode = modeFor(freq);
    read.textContent = Math.round(freq) + ' Hz · MODE (' + mode[0] + ',' + mode[1] + ')';
    if (redraw) draw();
  }

  function loop(now) {
    if (!sweeping) { raf = 0; return; }
    raf = window.requestAnimationFrame(loop);
    if (!sweepT) sweepT = now;
    const phase = ((now - sweepT) / 6400) % 1;
    const tri = 0.5 - Math.abs(phase - 0.5);
    const next = 20 + tri * 2 * 1980;
    const rounded = Math.round(next);
    if (rounded !== Math.round(freq)) {
      freq = rounded;
      paint(true);
    }
  }

  function onRange() {
    freq = Number(range.value);
    paint(true);
  }
  function onSet(event) {
    freq = Number(event.currentTarget.dataset.set);
    paint(true);
  }
  function onSweep() {
    sweeping = !sweeping;
    sweepBtn.setAttribute('aria-pressed', sweeping ? 'true' : 'false');
    if (sweeping) {
      sweepT = 0;
      if (reduce) {
        freq = 880;
        paint(true);
        sweeping = false;
        sweepBtn.setAttribute('aria-pressed', 'false');
        return;
      }
      raf = window.requestAnimationFrame(loop);
    } else {
      window.cancelAnimationFrame(raf);
      raf = 0;
    }
  }
  function onKey(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') freq = Math.max(20, freq - 5);
    else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') freq = Math.min(2000, freq + 5);
    else if (event.key === 'Home') freq = 20;
    else if (event.key === 'End') freq = 2000;
    else return;
    event.preventDefault();
    paint(true);
  }

  function size() {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    draw();
  }

  range.addEventListener('input', onRange);
  range.addEventListener('keydown', onKey);
  setBtns.forEach((btn) => btn.addEventListener('click', onSet));
  sweepBtn.addEventListener('click', onSweep);
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(size);
    ro.observe(canvas);
  } else {
    window.addEventListener('resize', size);
  }

  size();
  paint(false);

  return () => {
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', size);
    range.removeEventListener('input', onRange);
    range.removeEventListener('keydown', onKey);
    setBtns.forEach((btn) => btn.removeEventListener('click', onSet));
    sweepBtn.removeEventListener('click', onSweep);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cf',
  componentName: 'ChladniFrequencySlider'
});

export const mount = component.mount;
export const code = component.code;
export default component;
