import { define } from '../_kit.js';

/* 10 — Duotone offset type
   A photograph is poured into the letterforms and printed once, then the
   same word is run back seven times along one diagonal in two inks — cyan
   and indigo — so the type stands off the page like a misregistered poster.
   The split dial pulls the run apart. */

export const meta = {
  slug: 'duotone-offset-type',
  name: 'Duotone offset type',
  group: 'Kinetic Type',
  blurb: 'A photograph clipped into the letterforms over seven offset runs in cyan and indigo, pulled apart on a split dial like a misregistered poster.',
  hint: 'drag the split dial'
};

const DEPTH = 7;
const deep = Array.from({ length: DEPTH }, () =>
  `      <span class="fx-du__deep" aria-hidden="true">SIGNAL</span>`
).join('\n');

const html = `
<div class="fx-du" data-root>
  <div class="fx-du__grain" aria-hidden="true"></div>
  <div class="fx-du__stage" data-stage tabindex="0" role="img" aria-label="Word SIGNAL filled with a duotone photograph, standing on seven offset cyan and indigo runs">
    <div class="fx-du__word" data-word>
${deep}
      <span class="fx-du__face" aria-hidden="true">SIGNAL</span>
      <span class="fx-du__mark" aria-hidden="true">
        <i></i><i></i><i></i><i></i>
      </span>
    </div>
  </div>

  <div class="fx-du__hud">
    <span class="fx-du__tag">DUOTONE · 7 OFFSET RUNS</span>
    <span class="fx-du__read" data-read>SPLIT 20</span>
  </div>

  <div class="fx-du__dial">
    <label class="fx-du__dialLabel" for="fx-du-range">SPLIT</label>
    <input id="fx-du-range" type="range" min="0" max="40" step="1" value="20" data-range aria-label="Offset run separation" />
    <span class="fx-du__dialValue" data-split>20</span>
  </div>
  <p class="fx-du__hint">DRAG THE SPLIT · HOVER TO PULL · DOUBLE-CLICK TO REGISTER</p>
</div>
`;

const css = `
.fx-du{position:relative;width:100%;height:100%;overflow:hidden;background:#0B1116;
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;--split:20}
.fx-du *,.fx-du *::before,.fx-du *::after{box-sizing:border-box}
.fx-du__grain{position:absolute;inset:0;pointer-events:none;opacity:.4;
  background-image:radial-gradient(rgba(241,245,249,.07) 1px,transparent 1px);background-size:3px 3px;
  mask-image:radial-gradient(ellipse 90% 80% at 50% 50%,#000,transparent 80%)}
.fx-du__stage{position:absolute;inset:0;display:grid;place-items:center;outline:none;cursor:ew-resize;touch-action:pan-y;overflow:hidden}
.fx-du__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-du__word{position:relative;transform:rotate(-2deg)}
.fx-du__word::before{content:"";position:absolute;inset:-38% -8%;z-index:-1;
  background:radial-gradient(ellipse at 50% 50%,rgba(6,182,212,.2),transparent 68%);filter:blur(10px)}
.fx-du__deep,.fx-du__face{display:block;font-size:90px;font-size:clamp(44px,15.8cqw,118px);font-weight:700;letter-spacing:-.03em;line-height:.9;white-space:nowrap;user-select:none}
.fx-du__deep{position:absolute;left:0;top:0;opacity:.6;
  transform:translate(calc(var(--split) * var(--i) * .14px),calc(var(--split) * var(--i) * .14px))}
.fx-du__deep:nth-child(1){--i:1;color:#22D3EE}
.fx-du__deep:nth-child(2){--i:2;color:#0FB6D2}
.fx-du__deep:nth-child(3){--i:3;color:#0891B2}
.fx-du__deep:nth-child(4){--i:4;color:#6366F1}
.fx-du__deep:nth-child(5){--i:5;color:#5145CD}
.fx-du__deep:nth-child(6){--i:6;color:#4338A8}
.fx-du__deep:nth-child(7){--i:7;color:#312E81;opacity:.5}
.fx-du__face{position:relative;
  background-image:linear-gradient(112deg,#06B6D4 0%,#22D3EE 30%,#A5F3FC 46%,#818CF8 68%,#6366F1 100%),
    url(https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=760&h=300&q=72);
  background-blend-mode:color,normal;background-size:100% 100%,128% 128%;background-position:0 0,46% 52%;
  -webkit-background-clip:text;background-clip:text;color:transparent;
  filter:contrast(1.18) brightness(1.18) drop-shadow(0 3px 0 rgba(4,18,24,.85))}
.fx-du__mark{position:absolute;right:-26px;top:-18px;width:16px;height:16px;pointer-events:none;opacity:.8}
.fx-du__mark i{position:absolute;width:100%;height:1px;background:#A5F3FC;left:0}
.fx-du__mark i:nth-child(1){top:0}
.fx-du__mark i:nth-child(2){top:50%;transform:rotate(90deg)}
.fx-du__mark i:nth-child(3){top:0;width:1px;height:100%;left:0}
.fx-du__mark i:nth-child(4){top:0;width:1px;height:100%;left:50%}
.fx-du__word:hover .fx-du__deep{opacity:.78}
.fx-du__deep{transition:opacity .3s}
.fx-du__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-du__tag,.fx-du__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-du__tag{color:#A5F3FC}
.fx-du__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-du__dial{position:absolute;left:16px;right:16px;bottom:30px;display:flex;align-items:center;gap:10px}
.fx-du__dialLabel{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#5F6E7F}
.fx-du__dial input{flex:1;min-width:0;height:18px;accent-color:#06B6D4;cursor:pointer}
.fx-du__dial input:focus-visible{outline:2px solid #06B6D4;outline-offset:4px}
.fx-du__dialValue{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.1em;color:#A5F3FC;min-width:24px;text-align:right}
.fx-du__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0B1116] text-[#F1F5F9] [container-type:inline-size] [--split:20]" data-root>
  <div class="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(241,245,249,0.07)_1px,transparent_1px)] [background-size:3px_3px] [mask-image:radial-gradient(ellipse_90%_80%_at_50%_50%,#000,transparent_80%)]" aria-hidden="true"></div>

  <div class="fx-du__stage absolute inset-0 grid cursor-ew-resize place-items-center overflow-hidden outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Word SIGNAL filled with a duotone photograph, standing on seven offset cyan and indigo runs">
    <div class="relative [transform:rotate(-2deg)]" data-word>
${deep}
      <span class="fx-du__face" aria-hidden="true">SIGNAL</span>
      <span class="fx-du__mark" aria-hidden="true">
        <i></i><i></i><i></i><i></i>
      </span>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-du__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">DUOTONE · 7 OFFSET RUNS</span>
    <span class="fx-du__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>SPLIT 20</span>
  </div>

  <div class="absolute inset-x-4 bottom-[30px] flex items-center gap-2.5">
    <label class="font-mono text-[7px] tracking-[0.18em] text-[#5F6E7F]" for="fx-du-range">SPLIT</label>
    <input id="fx-du-range" class="h-[18px] min-w-0 flex-1 cursor-pointer accent-[#06B6D4]" type="range" min="0" max="40" step="1" value="20" data-range aria-label="Offset run separation" />
    <span class="min-w-[24px] text-right font-mono text-[7px] tracking-[0.1em] text-[#A5F3FC]" data-split>20</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">DRAG THE SPLIT · HOVER TO PULL · DOUBLE-CLICK TO REGISTER</p>
</div>
`;

const twCss = `
.fx-du__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-du__word::before{content:"";position:absolute;inset:-38% -8%;z-index:-1;background:radial-gradient(ellipse at 50% 50%,rgba(6,182,212,0.2),transparent 68%);filter:blur(10px)}
.fx-du__deep,.fx-du__face{display:block;font-size:90px;font-size:clamp(44px,15.8cqw,118px);font-weight:700;letter-spacing:-0.03em;line-height:0.9;white-space:nowrap;user-select:none}
.fx-du__deep{position:absolute;left:0;top:0;opacity:0.6;transition:opacity 0.3s;transform:translate(calc(var(--split) * var(--i) * 0.14px),calc(var(--split) * var(--i) * 0.14px))}
.fx-du__deep:nth-child(1){--i:1;color:#22D3EE}
.fx-du__deep:nth-child(2){--i:2;color:#0FB6D2}
.fx-du__deep:nth-child(3){--i:3;color:#0891B2}
.fx-du__deep:nth-child(4){--i:4;color:#6366F1}
.fx-du__deep:nth-child(5){--i:5;color:#5145CD}
.fx-du__deep:nth-child(6){--i:6;color:#4338A8}
.fx-du__deep:nth-child(7){--i:7;color:#312E81;opacity:0.5}
.fx-du__face{position:relative;background-image:linear-gradient(112deg,#06B6D4_0%,#22D3EE_30%,#A5F3FC_46%,#818CF8_68%,#6366F1_100%),url(https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=760&h=300&q=72);background-blend-mode:color,normal;background-size:100%_100%,128%_128%;background-position:0_0,46%_52%;background-clip:text;-webkit-background-clip:text;color:transparent;filter:contrast(1.18) brightness(1.18) drop-shadow(0_3px_0_rgba(4,18,24,0.85))}
.fx-du__mark{position:absolute;right:-26px;top:-18px;width:16px;height:16px;pointer-events:none;opacity:0.8}
.fx-du__mark i{position:absolute;width:100%;height:1px;background:#A5F3FC;left:0}
.fx-du__mark i:nth-child(1){top:0}
.fx-du__mark i:nth-child(2){top:50%;transform:rotate(90deg)}
.fx-du__mark i:nth-child(3){top:0;width:1px;height:100%;left:0}
.fx-du__mark i:nth-child(4){top:0;width:1px;height:100%;left:50%}
.fx-du__word:hover .fx-du__deep{opacity:0.78}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const range = root.querySelector('[data-range]');
  const read = root.querySelector('[data-read]');
  const splitOut = root.querySelector('[data-split]');
  const ac = new AbortController();
  const signal = ac.signal;
  let split = 20;

  function paint() {
    root.style.setProperty('--split', String(split));
    read.textContent = 'SPLIT ' + String(split).padStart(2, '0');
    splitOut.textContent = String(split);
    range.value = String(split);
  }

  range.addEventListener('input', () => { split = Number(range.value); paint(); }, { signal });

  stage.addEventListener('pointerdown', (event) => {
    const rect = stage.getBoundingClientRect();
    split = Math.round(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)) * 40);
    paint();
    if (stage.setPointerCapture) {
      try { stage.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    }
  }, { signal });

  stage.addEventListener('pointermove', (event) => {
    if (!event.buttons) return;
    const rect = stage.getBoundingClientRect();
    split = Math.round(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)) * 40);
    paint();
  }, { signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') split = Math.max(0, split - 2);
    else if (event.key === 'ArrowRight') split = Math.min(40, split + 2);
    else return;
    event.preventDefault();
    paint();
  }, { signal });

  stage.addEventListener('dblclick', () => { split = 0; paint(); }, { signal });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-du',
  componentName: 'DuotoneOffsetType'
});

export const mount = component.mount;
export const code = component.code;
export default component;
