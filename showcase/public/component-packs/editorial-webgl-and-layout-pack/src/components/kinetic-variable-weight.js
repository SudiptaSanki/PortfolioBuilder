import { define } from '../_kit.js';

/* 02 — Kinetic variable weight
   Pointer position scrubs the weight axis of the display word: stroke
   thickness, tracking and width move together. A live readout publishes
   the axis value and a keyline shows the scrub position. */

export const meta = {
  slug: 'kinetic-variable-weight',
  name: 'Kinetic variable weight',
  group: 'Editorial Typography & Masks',
  blurb: 'One word, scrubbed across the weight axis by the pointer. Stroke, tracking and width travel together, the readout publishes the axis value, and the keyline tracks the scrub.',
  hint: 'move · arrows to scrub'
};

const html = `
<div class="gx-kvw__stage" data-stage tabindex="0" role="group" aria-label="Variable weight headline. Move the pointer to scrub the weight axis.">
  <div class="gx-kvw__meta"><span>AXIS / WGHT</span><span data-read>WGHT 500 · TRK -0.030EM</span></div>
  <div class="gx-kvw__word" data-word>WEIGHT</div>
  <div class="gx-kvw__scale" aria-hidden="true">
    <span class="gx-kvw__tick" data-tick></span>
    <span class="gx-kvw__track"><i class="gx-kvw__fill" data-fill></i></span>
    <span class="gx-kvw__val" data-val>500</span>
  </div>
  <div class="gx-kvw__foot"><span>200</span><span>DISPLAY / VARIABLE</span><span>800</span></div>
</div>
`;

const css = `
.gx-kvw{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:radial-gradient(130% 120% at 50% 20%,#151515,#0E0E0E 60%,#080808);container-type:inline-size;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-kvw *,.gx-kvw *::before,.gx-kvw *::after{box-sizing:border-box}
.gx-kvw__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;
  padding:18px 22px 16px;outline:none}
.gx-kvw__stage:focus-visible{box-shadow:inset 0 0 0 1px #FF5C39}
.gx-kvw__meta{position:absolute;top:14px;left:22px;right:22px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.14em;color:#5D5E58}
.gx-kvw__meta [data-read]{color:#C8F065;font-variant-numeric:tabular-nums}
.gx-kvw__word{white-space:nowrap;color:#F2EFE9;line-height:.9;letter-spacing:-.03em;
  font-size:clamp(46px,17cqi,112px);font-weight:500;-webkit-text-stroke:0 currentColor;
  transition:color .3s;text-shadow:0 0 60px rgba(242,239,233,.06)}
.gx-kvw__scale{position:absolute;left:22px;right:22px;bottom:44px;display:flex;align-items:center;gap:10px}
.gx-kvw__track{position:relative;flex:1;height:2px;background:rgba(242,239,233,.14);overflow:hidden}
.gx-kvw__fill{position:absolute;left:0;top:0;bottom:0;width:50%;background:#FF5C39;transition:width .12s linear}
.gx-kvw__tick{width:1px;height:12px;background:#C8F065;transform:translateX(0);transition:transform .12s linear}
.gx-kvw__val{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.12em;color:#F2EFE9;
  width:30px;text-align:right;font-variant-numeric:tabular-nums}
.gx-kvw__foot{position:absolute;left:22px;right:22px;bottom:16px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.2em;color:#4A4B46}
@media (max-width:520px){.gx-kvw__stage{padding:16px}.gx-kvw__meta,.gx-kvw__scale,.gx-kvw__foot{left:16px;right:16px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col items-center justify-center overflow-hidden bg-[#0E0E0E] px-5 py-4 text-[#F2EFE9] [container-type:inline-size]" data-stage tabindex="0" role="group" aria-label="Variable weight headline. Move the pointer to scrub the weight axis.">
  <div class="absolute inset-x-5 top-3.5 flex justify-between font-mono text-[9px] tracking-[0.14em] text-[#5D5E58]">
    <span>AXIS / WGHT</span><span class="tabular-nums text-[#C8F065]" data-read>WGHT 500 · TRK -0.030EM</span>
  </div>
  <div class="whitespace-nowrap text-[clamp(46px,17cqi,112px)] font-medium leading-[0.9] tracking-[-0.03em] text-[#F2EFE9] [text-shadow:0_0_60px_rgba(242,239,233,0.06)]" data-word>WEIGHT</div>
  <div class="absolute inset-x-5 bottom-11 flex items-center gap-2.5" aria-hidden="true">
    <span class="h-3 w-px bg-[#C8F065] transition-transform duration-100" data-tick></span>
    <span class="relative h-0.5 flex-1 overflow-hidden bg-[rgba(242,239,233,0.14)]"><i class="absolute inset-y-0 left-0 w-1/2 bg-[#FF5C39] transition-[width] duration-100" data-fill></i></span>
    <span class="w-8 text-right font-mono text-[9px] tabular-nums tracking-[0.12em] text-[#F2EFE9]" data-val>500</span>
  </div>
  <div class="absolute inset-x-5 bottom-4 flex justify-between font-mono text-[8px] tracking-[0.2em] text-[#4A4B46]">
    <span>200</span><span>DISPLAY / VARIABLE</span><span>800</span>
  </div>
</div>
`;

const twCss = `
div[data-gx="kinetic-variable-weight"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="kinetic-variable-weight"] [data-word]{font-weight:var(--wg,500);-webkit-text-stroke:var(--st,0px) currentColor;letter-spacing:var(--tr,-0.03em)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const word = root.querySelector('[data-word]');
  const read = root.querySelector('[data-read]');
  const fill = root.querySelector('[data-fill]');
  const tick = root.querySelector('[data-tick]');
  const val = root.querySelector('[data-val]');
  if (!stage || !word) return () => {};
  const ac = new AbortController();
  let t = 0.5;
  let raf = 0;
  let goal = t;
  let keyStep = 0;

  const apply = (value) => {
    const weight = Math.round(200 + value * 600);
    const track = (-0.062 + value * 0.036).toFixed(3);
    const stroke = (value * 1.7).toFixed(2);
    word.style.fontWeight = String(Math.round(weight / 50) * 50);
    word.style.letterSpacing = track + 'em';
    word.style.webkitTextStroke = stroke + 'px currentColor';
    word.style.transform = 'scaleX(' + (0.94 + value * 0.12).toFixed(3) + ')';
    word.style.color = value > 0.72 ? '#C8F065' : value < 0.24 ? '#8A8B84' : '#F2EFE9';
    read.textContent = 'WGHT ' + weight + ' · TRK ' + track + 'EM';
    fill.style.width = (value * 100).toFixed(1) + '%';
    tick.style.transform = 'translateX(' + (value * 100).toFixed(1) + '%)';
    val.textContent = String(weight);
  };

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    goal = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
  };

  const key = (event) => {
    if (event.key === 'ArrowLeft') { goal = Math.max(0, goal - 0.08); keyStep += 1; }
    if (event.key === 'ArrowRight') { goal = Math.min(1, goal + 0.08); keyStep += 1; }
    if (event.key === 'Home') goal = 0;
    if (event.key === 'End') goal = 1;
    if (keyStep) event.preventDefault();
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('keydown', key, { signal: ac.signal });

  const idle = () => 0.5 + Math.sin(performance.now() / 2600) * 0.18;
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(48, now - last) / 16.667;
    last = now;
    if (!stage.dataset.touched) goal = idle();
    t += (goal - t) * Math.min(1, 0.12 * dt);
    apply(t);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  const touched = () => { stage.dataset.touched = '1'; };
  stage.addEventListener('pointermove', touched, { signal: ac.signal });
  stage.addEventListener('keydown', touched, { signal: ac.signal });

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    word.style.removeProperty('font-weight');
    word.style.removeProperty('letter-spacing');
    word.style.removeProperty('webkit-text-stroke');
    word.style.removeProperty('transform');
    word.style.removeProperty('color');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-kvw',
  componentName: 'KineticVariableWeight'
});

export const mount = component.mount;
export const code = component.code;
export default component;
