import { define } from '../_kit.js';

/* 03 — Z-depth shadow stack
   Twelve offset copies of a word, each one step further along the same
   diagonal and one shade deeper, with the separation on a live 0–12 dial.
   The front face stays ice; the stack fans out behind it. */

export const meta = {
  slug: 'z-depth-shadow-stack',
  name: 'Z-depth shadow stack',
  group: 'Extruded Type',
  blurb: 'Twelve offset copies of a headline step back through a cyan-to-indigo ramp, fanned by a 0–12 depth dial and a click-to-push shortcut.',
  hint: 'drag the depth dial'
};

const LAYERS = 12;
const layers = Array.from({ length: LAYERS }, (_, i) =>
  `        <span class="fx-zs__layer" aria-hidden="true">OFFSET</span>`
).join('\n');

const html = `
<div class="fx-zs" data-root>
  <div class="fx-zs__vignette" aria-hidden="true"></div>
  <div class="fx-zs__stage">
    <div class="fx-zs__word" aria-label="OFFSET">
${layers}
      <span class="fx-zs__face">OFFSET</span>
    </div>
  </div>

  <div class="fx-zs__hud">
    <span class="fx-zs__tag">SHADOW STACK · 12 COPIES</span>
    <span class="fx-zs__read" data-read>DEPTH 08</span>
  </div>

  <div class="fx-zs__dial">
    <label class="fx-zs__dialLabel" for="fx-zs-range">DEPTH</label>
    <input id="fx-zs-range" type="range" min="0" max="12" step="1" value="8" data-range aria-label="Shadow depth, 0 to 12" />
    <span class="fx-zs__scale" aria-hidden="true"><b>00</b><b>06</b><b>12</b></span>
  </div>
  <p class="fx-zs__hint">DRAG THE DIAL · CLICK THE WORD TO PUSH</p>
</div>
`;

const css = `
.fx-zs{position:relative;width:100%;height:100%;overflow:hidden;background:linear-gradient(160deg,#0E1922 0%,#0D1117 46%,#080C11 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;--depth:8}
.fx-zs *,.fx-zs *::before,.fx-zs *::after{box-sizing:border-box}
.fx-zs__vignette{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(120% 90% at 20% 10%,rgba(6,182,212,.14),transparent 58%),radial-gradient(90% 80% at 100% 100%,rgba(99,102,241,.16),transparent 62%)}
.fx-zs__stage{position:absolute;inset:0;display:grid;place-items:center;perspective:1200px}
.fx-zs__word{position:relative;transform:rotate(-4deg);transform-style:preserve-3d;perspective:800px}
.fx-zs__layer,.fx-zs__face{display:block;font-size:88px;font-size:clamp(46px,16.4cqw,118px);font-weight:600;letter-spacing:-.02em;line-height:.9;white-space:nowrap;user-select:none}
.fx-zs__layer{position:absolute;left:0;top:0;color:#0E7490;
  transform:translate(calc(var(--depth) * var(--i) * .55px),calc(var(--depth) * var(--i) * .55px))}
.fx-zs__layer:nth-child(1){--i:1;color:#22D3EE}
.fx-zs__layer:nth-child(2){--i:2;color:#0FB6D2}
.fx-zs__layer:nth-child(3){--i:3;color:#0EA5C4}
.fx-zs__layer:nth-child(4){--i:4;color:#0C95B4}
.fx-zs__layer:nth-child(5){--i:5;color:#0B85A4}
.fx-zs__layer:nth-child(6){--i:6;color:#2F7BD4}
.fx-zs__layer:nth-child(7){--i:7;color:#4B6FE0}
.fx-zs__layer:nth-child(8){--i:8;color:#5B63E4}
.fx-zs__layer:nth-child(9){--i:9;color:#5A55D8}
.fx-zs__layer:nth-child(10){--i:10;color:#4B46BE}
.fx-zs__layer:nth-child(11){--i:11;color:#3B399C}
.fx-zs__layer:nth-child(12){--i:12;color:#2A2A74}
.fx-zs__face{position:relative;color:#F1F5F9;
  text-shadow:0 0 24px rgba(6,182,212,.35),0 1px 0 rgba(255,255,255,.5);
  background:linear-gradient(180deg,#FFFFFF,#DCEAF2 60%,#A5B4C4);
  -webkit-background-clip:text;background-clip:text;color:transparent}
.fx-zs__stage{cursor:pointer}
.fx-zs__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-zs__tag,.fx-zs__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-zs__tag{color:#A5F3FC}
.fx-zs__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-zs__dial{position:absolute;left:16px;right:16px;bottom:30px;display:flex;align-items:center;gap:10px}
.fx-zs__dialLabel{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#5F6E7F}
.fx-zs__dial input{flex:1;height:18px;accent-color:#06B6D4;cursor:pointer;min-width:0}
.fx-zs__dial input:focus-visible{outline:2px solid #06B6D4;outline-offset:4px}
.fx-zs__scale{display:flex;gap:8px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.1em;color:#44515F}
.fx-zs__scale b{font-weight:400}
.fx-zs__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){
  .fx-zs__layer{transition:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size] [--depth:8]" data-root>
  <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_20%_10%,rgba(6,182,212,0.14),transparent_58%),radial-gradient(90%_80%_at_100%_100%,rgba(99,102,241,0.16),transparent_62%)]" aria-hidden="true"></div>
  <div class="fx-zs__stage absolute inset-0 grid cursor-pointer place-items-center [perspective:1200px]">
    <div class="relative [transform:rotate(-4deg)] [transform-style:preserve-3d] [perspective:800px]" aria-label="OFFSET">
${layers}
      <span class="fx-zs__face">OFFSET</span>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-zs__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">SHADOW STACK · 12 COPIES</span>
    <span class="fx-zs__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>DEPTH 08</span>
  </div>

  <div class="absolute inset-x-4 bottom-[30px] flex items-center gap-2.5">
    <label class="font-mono text-[7px] tracking-[0.18em] text-[#5F6E7F]" for="fx-zs-range">DEPTH</label>
    <input id="fx-zs-range" class="h-[18px] min-w-0 flex-1 cursor-pointer accent-[#06B6D4]" type="range" min="0" max="12" step="1" value="8" data-range aria-label="Shadow depth, 0 to 12" />
    <span class="flex gap-2 font-mono text-[7px] tracking-[0.1em] text-[#44515F]" aria-hidden="true"><b class="font-normal">00</b><b class="font-normal">06</b><b class="font-normal">12</b></span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">DRAG THE DIAL · CLICK THE WORD TO PUSH</p>
</div>
`;

const twCss = `
.fx-zs__layer,.fx-zs__face{font-size:88px;font-size:clamp(46px,16.4cqw,118px);font-weight:600;letter-spacing:-0.02em;line-height:0.9;white-space:nowrap;user-select:none}
.fx-zs__layer{position:absolute;left:0;top:0;display:block;color:#0E7490;transform:translate(calc(var(--depth) * var(--i) * 0.55px),calc(var(--depth) * var(--i) * 0.55px))}
.fx-zs__layer:nth-child(1){--i:1;color:#22D3EE}
.fx-zs__layer:nth-child(2){--i:2;color:#0FB6D2}
.fx-zs__layer:nth-child(3){--i:3;color:#0EA5C4}
.fx-zs__layer:nth-child(4){--i:4;color:#0C95B4}
.fx-zs__layer:nth-child(5){--i:5;color:#0B85A4}
.fx-zs__layer:nth-child(6){--i:6;color:#2F7BD4}
.fx-zs__layer:nth-child(7){--i:7;color:#4B6FE0}
.fx-zs__layer:nth-child(8){--i:8;color:#5B63E4}
.fx-zs__layer:nth-child(9){--i:9;color:#5A55D8}
.fx-zs__layer:nth-child(10){--i:10;color:#4B46BE}
.fx-zs__layer:nth-child(11){--i:11;color:#3B399C}
.fx-zs__layer:nth-child(12){--i:12;color:#2A2A74}
.fx-zs__face{position:relative;display:block;text-shadow:0 0 24px rgba(6,182,212,0.35);background:linear-gradient(180deg,#FFFFFF,#DCEAF2 60%,#A5B4C4);background-clip:text;color:transparent}
`;

function setup(root) {
  const range = root.querySelector('[data-range]');
  const read = root.querySelector('[data-read]');
  const stage = root.querySelector('.fx-zs__stage');
  const ac = new AbortController();
  const signal = ac.signal;
  let value = 8;

  function paint(next) {
    value = Math.max(0, Math.min(12, Math.round(next)));
    root.style.setProperty('--depth', String(value));
    range.value = String(value);
    read.textContent = 'DEPTH ' + String(value).padStart(2, '0');
  }

  range.addEventListener('input', () => paint(Number(range.value)), { signal });

  stage.addEventListener('click', () => paint(value >= 11 ? 0 : 12), { signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    paint(value + (event.key === 'ArrowRight' ? 1 : -1));
  }, { signal });
  stage.setAttribute('tabindex', '0');
  stage.setAttribute('role', 'button');
  stage.setAttribute('aria-label', 'Push the shadow stack between zero and twelve');

  paint(8);
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-zs',
  componentName: 'ZDepthShadowStack'
});

export const mount = component.mount;
export const code = component.code;
export default component;
