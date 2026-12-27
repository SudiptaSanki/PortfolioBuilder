import { define } from '../_kit.js';

/* 09 — Isometric block lettering
   Fourteen hard-edged copies step along a 30° isometric axis, so the word
   reads as solid blocks rather than a soft shadow. Drag to swing the axis,
   pull the dial to change the extrusion length. */

export const meta = {
  slug: 'isometric-block-lettering',
  name: 'Isometric block lettering',
  group: 'Kinetic Type',
  blurb: 'Fourteen hard-edged copies step along a 30° isometric axis for a solid block extrusion — drag to swing the axis, dial the length from 4 to 16.',
  hint: 'drag to swing the axis'
};

const DEPTH = 16;
const layers = Array.from({ length: DEPTH }, () =>
  `      <span class="fx-ib__layer" aria-hidden="true">TYPE</span>`
).join('\n');

const html = `
<div class="fx-ib" data-root>
  <div class="fx-ib__floor" aria-hidden="true"></div>
  <div class="fx-ib__stage" data-stage tabindex="0" role="img" aria-label="Isometric three-dimensional block lettering reading TYPE">
    <div class="fx-ib__word" data-word>
${layers}
      <span class="fx-ib__face">TYPE</span>
      <span class="fx-ib__ground" aria-hidden="true"></span>
    </div>
  </div>

  <div class="fx-ib__hud">
    <span class="fx-ib__tag">ISOMETRIC · HARD FACETS</span>
    <span class="fx-ib__read" data-read>AXIS 30° · 12 LAYERS</span>
  </div>

  <div class="fx-ib__dial">
    <label class="fx-ib__dialLabel" for="fx-ib-range">LENGTH</label>
    <input id="fx-ib-range" type="range" min="4" max="16" step="1" value="12" data-range aria-label="Extrusion length in layers" />
  </div>
  <p class="fx-ib__hint">DRAG TO SWING · DRAG THE DIAL FOR LENGTH · DOUBLE-CLICK TO RESET</p>
</div>
`;

const css = `
.fx-ib{position:relative;width:100%;height:100%;overflow:hidden;background:linear-gradient(170deg,#0F1A23 0%,#0D1117 46%,#070B10 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;--d:12}
.fx-ib *,.fx-ib *::before,.fx-ib *::after{box-sizing:border-box}
.fx-ib__floor{position:absolute;inset:-20% -30% -40%;pointer-events:none;opacity:.5;
  background-image:
    repeating-linear-gradient(60deg,rgba(165,243,252,.09) 0 1px,transparent 1px 34px),
    repeating-linear-gradient(-60deg,rgba(165,243,252,.09) 0 1px,transparent 1px 34px);
  mask-image:radial-gradient(ellipse 60% 60% at 50% 60%,#000,transparent 72%)}
.fx-ib__stage{position:absolute;inset:0;display:grid;place-items:center;cursor:grab;touch-action:pan-y;outline:none}
.fx-ib__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-ib__stage.is-drag{cursor:grabbing}
.fx-ib__word{position:relative;transform:translateY(-6px)}
.fx-ib__layer,.fx-ib__face{display:block;font-size:92px;font-size:clamp(46px,16cqw,120px);font-weight:700;letter-spacing:-.01em;line-height:.9;white-space:nowrap;user-select:none}
.fx-ib__layer{position:absolute;left:0;top:0;color:#0A3F4D;will-change:transform}
.fx-ib__layer:nth-child(3n){color:#083643}
.fx-ib__layer:nth-child(4n){color:#0C4A5A}
.fx-ib__layer:nth-child(5n){color:#062C37}
.fx-ib__layer:nth-child(7n){color:#0E5B6E}
.fx-ib__face{position:relative;color:#F1F5F9;
  background:linear-gradient(155deg,#FFFFFF 0%,#DFF3F8 46%,#9CC9D8 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 1px 0 rgba(165,243,252,.8))}
.fx-ib__ground{position:absolute;left:6%;right:-2%;bottom:-26px;height:26px;border-radius:50%;
  background:radial-gradient(ellipse at center,rgba(0,0,0,.6),transparent 68%);filter:blur(5px);transform:skewX(-22deg)}
.fx-ib__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-ib__tag,.fx-ib__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-ib__tag{color:#A5F3FC}
.fx-ib__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-ib__dial{position:absolute;left:16px;right:16px;bottom:30px;display:flex;align-items:center;gap:10px}
.fx-ib__dialLabel{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#5F6E7F}
.fx-ib__dial input{flex:1;min-width:0;height:18px;accent-color:#06B6D4;cursor:pointer}
.fx-ib__dial input:focus-visible{outline:2px solid #06B6D4;outline-offset:4px}
.fx-ib__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size] [--d:12]" data-root>
  <div class="pointer-events-none absolute -inset-x-[30%] -top-[20%] bottom-[-40%] opacity-50 [background-image:repeating-linear-gradient(60deg,rgba(165,243,252,0.09)_0_1px,transparent_1px_34px),repeating-linear-gradient(-60deg,rgba(165,243,252,0.09)_0_1px,transparent_1px_34px)] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_60%,#000,transparent_72%)]" aria-hidden="true"></div>

  <div class="fx-ib__stage absolute inset-0 grid cursor-grab place-items-center outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Isometric three-dimensional block lettering reading TYPE">
    <div class="relative -translate-y-1.5" data-word>
${layers}
      <span class="fx-ib__face">TYPE</span>
      <span class="fx-ib__ground" aria-hidden="true"></span>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-ib__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">ISOMETRIC · HARD FACETS</span>
    <span class="fx-ib__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>AXIS 30° · 12 LAYERS</span>
  </div>

  <div class="absolute inset-x-4 bottom-[30px] flex items-center gap-2.5">
    <label class="font-mono text-[7px] tracking-[0.18em] text-[#5F6E7F]" for="fx-ib-range">LENGTH</label>
    <input id="fx-ib-range" class="h-[18px] min-w-0 flex-1 cursor-pointer accent-[#06B6D4]" type="range" min="4" max="16" step="1" value="12" data-range aria-label="Extrusion length in layers" />
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">DRAG TO SWING · DRAG THE DIAL FOR LENGTH · DOUBLE-CLICK TO RESET</p>
</div>
`;

const twCss = `
.fx-ib__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-ib__stage.is-drag{cursor:grabbing}
.fx-ib__layer,.fx-ib__face{font-size:92px;font-size:clamp(46px,16cqw,120px);font-weight:700;letter-spacing:-0.01em;line-height:0.9;white-space:nowrap;user-select:none}
.fx-ib__layer{position:absolute;left:0;top:0;display:block;color:#0A3F4D;will-change:transform}
.fx-ib__layer:nth-child(3n){color:#083643}
.fx-ib__layer:nth-child(4n){color:#0C4A5A}
.fx-ib__layer:nth-child(5n){color:#062C37}
.fx-ib__layer:nth-child(7n){color:#0E5B6E}
.fx-ib__face{position:relative;display:block;background:linear-gradient(155deg,#FFFFFF_0%,#DFF3F8_46%,#9CC9D8_100%);background-clip:text;color:transparent;filter:drop-shadow(0_1px_0_rgba(165,243,252,0.8))}
.fx-ib__ground{position:absolute;left:6%;right:-2%;bottom:-26px;height:26px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(0,0,0,0.6),transparent 68%);filter:blur(5px);transform:skewX(-22deg)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const word = root.querySelector('[data-word]');
  const range = root.querySelector('[data-range]');
  const read = root.querySelector('[data-read]');
  const layers = Array.from(root.querySelectorAll('.fx-ib__layer'));
  const ac = new AbortController();
  const signal = ac.signal;
  let angle = 30;
  let count = 12;
  let drag = false;
  let sx = 0;
  let sa = 30;

  function paint() {
    const rad = (angle * Math.PI) / 180;
    const stepX = Math.cos(rad) * 2.15;
    const stepY = Math.sin(rad) * 2.15;
    layers.forEach((layer, i) => {
      const on = i < count;
      layer.style.opacity = on ? '1' : '0';
      layer.style.transform = 'translate(' + ((i + 1) * stepX).toFixed(2) + 'px,' + ((i + 1) * stepY).toFixed(2) + 'px)';
    });
    word.style.transform = 'translateY(-6px) rotate(' + (-2).toFixed(1) + 'deg)';
    read.textContent = 'AXIS ' + Math.round(angle) + '° · ' + count + ' LAYERS';
    range.value = String(count);
  }

  range.addEventListener('input', () => {
    count = Number(range.value);
    paint();
  }, { signal });

  stage.addEventListener('pointerdown', (event) => {
    drag = true;
    sx = event.clientX;
    sa = angle;
    stage.classList.add('is-drag');
    if (stage.setPointerCapture) {
      try { stage.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    }
  }, { signal });

  stage.addEventListener('pointermove', (event) => {
    if (!drag) return;
    angle = Math.max(-40, Math.min(70, sa + (event.clientX - sx) * 0.25));
    paint();
  }, { signal });

  function end() {
    if (!drag) return;
    drag = false;
    stage.classList.remove('is-drag');
  }
  stage.addEventListener('pointerup', end, { signal });
  stage.addEventListener('pointercancel', end, { signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') angle = Math.max(-40, angle - 4);
    else if (event.key === 'ArrowRight') angle = Math.min(70, angle + 4);
    else return;
    event.preventDefault();
    paint();
  }, { signal });

  stage.addEventListener('dblclick', () => { angle = 30; count = 12; paint(); }, { signal });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ib',
  componentName: 'IsometricBlockLettering'
});

export const mount = component.mount;
export const code = component.code;
export default component;
