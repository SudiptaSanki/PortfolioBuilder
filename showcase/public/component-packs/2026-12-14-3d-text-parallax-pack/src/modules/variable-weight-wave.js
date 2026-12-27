import { define } from '../_kit.js';

/* 08 — Variable-weight wave
   Eight letters ride one sine wave: weight, lift and Y-rotation all read
   from the same phase, so the word breathes like a single body of type.
   Amplitude is on a dial; hover stirs the frequency. */

export const meta = {
  slug: 'variable-weight-wave',
  name: 'Variable-weight wave',
  group: 'Kinetic Type',
  blurb: 'Eight letters share one phase: weight, lift and Y-rotation travel along a sine wave, with amplitude on a dial and a hover speed-up.',
  hint: 'drag the amplitude dial, hover to stir'
};

const WORD = ['V', 'A', 'R', 'I', 'A', 'B', 'L', 'E'];
const letters = WORD.map((ch) => `      <span class="fx-vw__ch">${ch}</span>`).join('\n');

const html = `
<div class="fx-vw" data-root>
  <div class="fx-vw__grid" aria-hidden="true"></div>
  <div class="fx-vw__stage" data-stage tabindex="0" role="img" aria-label="Variable weight word VARIABLE rippling along a sine wave">
    <div class="fx-vw__word" data-word>
${letters}
    </div>
    <div class="fx-vw__axis" aria-hidden="true">
      <span>wght 100</span><span>900</span>
    </div>
  </div>

  <div class="fx-vw__hud">
    <span class="fx-vw__tag">VARIABLE FONT · ONE PHASE</span>
    <span class="fx-vw__read" data-read>AMP 0.55 · 400</span>
  </div>

  <div class="fx-vw__dial">
    <label class="fx-vw__dialLabel" for="fx-vw-range">AMPLITUDE</label>
    <input id="fx-vw-range" type="range" min="0" max="1" step="0.01" value="0.55" data-range aria-label="Wave amplitude" />
    <span class="fx-vw__dialValue" data-amp>0.55</span>
  </div>
  <p class="fx-vw__hint">DRAG THE DIAL · HOVER TO STIR · SPACE TO PAUSE</p>
</div>
`;

const css = `
.fx-vw{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(120% 100% at 50% 0%,#101D28 0%,#0D1117 52%,#070B10 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-vw *,.fx-vw *::before,.fx-vw *::after{box-sizing:border-box}
.fx-vw__grid{position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(to bottom,rgba(165,243,252,.09) 1px,transparent 1px);
  background-size:100% 22%;
  mask-image:linear-gradient(to bottom,transparent,#000 30%,#000 74%,transparent)}
.fx-vw__stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;perspective:900px;outline:none}
.fx-vw__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-vw__word{display:flex;align-items:baseline;justify-content:center;gap:0;transform-style:preserve-3d;padding-bottom:26px}
.fx-vw__ch{display:block;font-size:88px;font-size:clamp(46px,15.4cqw,114px);font-weight:400;line-height:.9;letter-spacing:-.03em;
  color:#F1F5F9;text-shadow:0 1px 0 rgba(165,243,252,.55),0 10px 26px rgba(0,0,0,.5);
  transform-origin:50% 100%;will-change:transform,font-weight;font-variation-settings:'wght' 400}
.fx-vw__ch:nth-child(2n){color:#DDF3F8}
.fx-vw__axis{position:absolute;left:10%;right:10%;bottom:74px;display:flex;justify-content:space-between;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#3C4A57;
  border-top:1px solid rgba(241,245,249,.12);padding-top:6px}
.fx-vw__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-vw__tag,.fx-vw__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-vw__tag{color:#A5F3FC}
.fx-vw__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-vw__dial{position:absolute;left:16px;right:16px;bottom:30px;display:flex;align-items:center;gap:10px}
.fx-vw__dialLabel{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#5F6E7F}
.fx-vw__dial input{flex:1;min-width:0;height:18px;accent-color:#06B6D4;cursor:pointer}
.fx-vw__dial input:focus-visible{outline:2px solid #06B6D4;outline-offset:4px}
.fx-vw__dialValue{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.1em;color:#A5F3FC;min-width:30px;text-align:right}
.fx-vw__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_bottom,rgba(165,243,252,0.09)_1px,transparent_1px)] [background-size:100%_22%] [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_74%,transparent)]" aria-hidden="true"></div>

  <div class="absolute inset-0 flex items-center justify-center [perspective:900px] outline-none" data-stage tabindex="0" role="img" aria-label="Variable weight word VARIABLE rippling along a sine wave">
    <div class="fx-vw__word flex items-baseline justify-center pb-[26px] [transform-style:preserve-3d]" data-word>
${letters}
    </div>
    <div class="fx-vw__axis" aria-hidden="true">
      <span>wght 100</span><span>900</span>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-vw__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">VARIABLE FONT · ONE PHASE</span>
    <span class="fx-vw__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>AMP 0.55 · 400</span>
  </div>

  <div class="absolute inset-x-4 bottom-[30px] flex items-center gap-2.5">
    <label class="font-mono text-[7px] tracking-[0.18em] text-[#5F6E7F]" for="fx-vw-range">AMPLITUDE</label>
    <input id="fx-vw-range" class="h-[18px] min-w-0 flex-1 cursor-pointer accent-[#06B6D4]" type="range" min="0" max="1" step="0.01" value="0.55" data-range aria-label="Wave amplitude" />
    <span class="min-w-[30px] text-right font-mono text-[7px] tracking-[0.1em] text-[#A5F3FC]" data-amp>0.55</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">DRAG THE DIAL · HOVER TO STIR · SPACE TO PAUSE</p>
</div>
`;

const twCss = `
.fx-vw__ch{display:block;font-size:88px;font-size:clamp(46px,15.4cqw,114px);font-weight:400;line-height:0.9;letter-spacing:-0.03em;color:#F1F5F9;text-shadow:0 1px 0 rgba(165,243,252,0.55),0 10px 26px rgba(0,0,0,0.5);transform-origin:50% 100%;will-change:transform,font-weight;font-variation-settings:"wght" 400}
.fx-vw__ch:nth-child(2n){color:#DDF3F8}
.fx-vw__axis{position:absolute;left:10%;right:10%;bottom:74px;display:flex;justify-content:space-between;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.18em;color:#3C4A57;border-top:1px solid rgba(241,245,249,0.12);padding-top:6px}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const chars = Array.from(root.querySelectorAll('.fx-vw__ch'));
  const range = root.querySelector('[data-range]');
  const ampOut = root.querySelector('[data-amp]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let amp = 0.55;
  let phase = 0;
  let step = 0.055;
  let hover = false;
  let paused = false;
  let raf = 0;

  function paint() {
    chars.forEach((ch, i) => {
      const local = phase + i * 0.62;
      const s = Math.sin(local);
      const lift = -s * amp * 34;
      const rot = s * amp * 17;
      const weight = Math.round(400 + s * amp * 420);
      ch.style.transform = 'translateY(' + lift.toFixed(1) + 'px) rotateY(' + rot.toFixed(1) + 'deg) scaleY(' + (1 + Math.abs(s) * amp * 0.06).toFixed(3) + ')';
      ch.style.fontWeight = String(Math.max(100, Math.min(900, weight)));
      ch.style.fontVariationSettings = '"wght" ' + Math.max(100, Math.min(900, weight));
    });
    const mid = Math.round(400 + Math.sin(phase + 3 * 0.62) * amp * 420);
    read.textContent = 'AMP ' + amp.toFixed(2) + ' · W ' + Math.max(100, Math.min(900, mid));
  }

  function loop() {
    if (!paused) phase += reduce ? 0 : step * (hover ? 2.1 : 1);
    paint();
    raf = window.requestAnimationFrame(loop);
  }

  stage.addEventListener('pointerenter', () => { hover = true; }, { signal });
  stage.addEventListener('pointerleave', () => { hover = false; }, { signal });

  range.addEventListener('input', () => {
    amp = Number(range.value);
    ampOut.textContent = amp.toFixed(2);
    if (reduce) paint();
  }, { signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key === ' ') { paused = !paused; event.preventDefault(); }
  }, { signal });

  stage.setAttribute('tabindex', '0');
  raf = window.requestAnimationFrame(loop);
  ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-vw',
  componentName: 'VariableWeightWave'
});

export const mount = component.mount;
export const code = component.code;
export default component;
