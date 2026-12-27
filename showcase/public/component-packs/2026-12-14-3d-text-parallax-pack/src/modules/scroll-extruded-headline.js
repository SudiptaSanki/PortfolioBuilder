import { define } from '../_kit.js';

/* 07 — Scroll-extruded headline
   The page scroll becomes the extrusion: as the module travels through the
   viewport, more Z-copies separate behind the front face and the ruler on
   the right fills. No scroll container of its own. */

export const meta = {
  slug: 'scroll-extruded-headline',
  name: 'Scroll-extruded headline',
  group: 'Kinetic Type',
  blurb: 'Page scroll drives the extrusion: fourteen stacked copies separate behind the headline as it crosses the viewport, with a live depth ruler.',
  hint: 'scroll the page past this card'
};

const DEPTH = 14;
const layers = Array.from({ length: DEPTH }, () =>
  `      <span class="fx-se__layer" aria-hidden="true">SCROLL</span>`
).join('\n');
const ticks = Array.from({ length: DEPTH }, (_, i) =>
  `      <span class="fx-se__tick" aria-hidden="true"></span>`
).join('\n');

const html = `
<div class="fx-se" data-root>
  <div class="fx-se__sky" aria-hidden="true"></div>
  <div class="fx-se__stage">
    <div class="fx-se__word" aria-label="SCROLL">
${layers}
      <span class="fx-se__face">SCROLL</span>
    </div>
  </div>

  <div class="fx-se__ruler" aria-hidden="true">
${ticks}
    <span class="fx-se__rail"><i data-rail></i></span>
  </div>

  <div class="fx-se__hud">
    <span class="fx-se__tag">SCROLL-LINKED EXTRUSION</span>
    <span class="fx-se__read" data-read>DEPTH 07 / 14</span>
  </div>
  <p class="fx-se__hint">SCROLL TO EXTRUDE · STOPS AT THE EDGES</p>
</div>
`;

const css = `
.fx-se{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(120% 120% at 50% 20%,#101B25 0%,#0D1117 48%,#070B10 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;--d:7}
.fx-se *,.fx-se *::before,.fx-se *::after{box-sizing:border-box}
.fx-se__sky{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 60% at 50% 30%,rgba(6,182,212,.16),transparent 68%);
  opacity:calc(.35 + var(--d) * .045);transition:opacity .15s linear}
.fx-se__stage{position:absolute;inset:0;display:grid;place-items:center;padding-right:34px}
.fx-se__word{position:relative;transform:skewY(-2deg)}
.fx-se__layer,.fx-se__face{display:block;font-size:88px;font-size:clamp(44px,15.6cqw,116px);font-weight:600;letter-spacing:-.02em;line-height:.9;white-space:nowrap;user-select:none}
.fx-se__layer{position:absolute;left:0;top:0;color:#0A3A47;
  transform:translate(calc(var(--d) * var(--i) * .42px),calc(var(--d) * var(--i) * -1.35px))}
.fx-se__layer:nth-child(1){--i:1;color:#0E7490}
.fx-se__layer:nth-child(2){--i:2;color:#0D6D88}
.fx-se__layer:nth-child(3){--i:3;color:#0C6680}
.fx-se__layer:nth-child(4){--i:4;color:#0B5F77}
.fx-se__layer:nth-child(5){--i:5;color:#0A586E}
.fx-se__layer:nth-child(6){--i:6;color:#095165}
.fx-se__layer:nth-child(7){--i:7;color:#084A5C}
.fx-se__layer:nth-child(8){--i:8;color:#074353}
.fx-se__layer:nth-child(9){--i:9;color:#063C4A}
.fx-se__layer:nth-child(10){--i:10;color:#053541}
.fx-se__layer:nth-child(11){--i:11;color:#042E38}
.fx-se__layer:nth-child(12){--i:12;color:#03272F}
.fx-se__layer:nth-child(13){--i:13;color:#022026}
.fx-se__layer:nth-child(14){--i:14;color:#01191D}
.fx-se__face{position:relative;color:#F1F5F9;text-shadow:0 1px 0 #A5F3FC,0 2px 0 #38BDF8,0 14px 30px rgba(0,0,0,.6);
  background:linear-gradient(180deg,#FFFFFF,#E8F4F8 62%,#A5C6D2);-webkit-background-clip:text;background-clip:text;color:transparent}
.fx-se__ruler{position:absolute;right:16px;top:50%;height:64%;transform:translateY(-50%);width:26px;
  display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end;pointer-events:none}
.fx-se__tick{display:block;width:10px;height:1px;background:rgba(241,245,249,.2)}
.fx-se__tick:nth-child(3n){width:15px;background:rgba(165,243,252,.4)}
.fx-se__rail{position:absolute;right:0;top:0;bottom:0;width:1px;background:rgba(241,245,249,.14)}
.fx-se__rail i{position:absolute;left:-2px;top:0;width:5px;height:0;background:#06B6D4;box-shadow:0 0 10px rgba(6,182,212,.8);transition:height .1s linear}
.fx-se__hud{position:absolute;left:16px;top:14px;right:56px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-se__tag,.fx-se__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-se__tag{color:#A5F3FC}
.fx-se__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-se__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){
  .fx-se__sky{transition:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size] [--d:7]" data-root>
  <div class="fx-se__sky pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_30%,rgba(6,182,212,0.16),transparent_68%)]" aria-hidden="true"></div>
  <div class="absolute inset-0 grid place-items-center pr-[34px]">
    <div class="relative [transform:skewY(-2deg)]" aria-label="SCROLL">
${layers}
      <span class="fx-se__face">SCROLL</span>
    </div>
  </div>

  <div class="pointer-events-none absolute right-4 top-1/2 flex h-[64%] w-[26px] -translate-y-1/2 flex-col items-end justify-between" aria-hidden="true">
${ticks}
    <span class="fx-se__rail"><i data-rail></i></span>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 right-14 flex items-baseline justify-between gap-2.5">
    <span class="fx-se__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">SCROLL-LINKED EXTRUSION</span>
    <span class="fx-se__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>DEPTH 07 / 14</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">SCROLL TO EXTRUDE · STOPS AT THE EDGES</p>
</div>
`;

const twCss = `
.fx-se__sky{opacity:calc(0.35 + var(--d) * 0.045);transition:opacity 0.15s linear}
.fx-se__layer,.fx-se__face{font-size:88px;font-size:clamp(44px,15.6cqw,116px);font-weight:600;letter-spacing:-0.02em;line-height:0.9;white-space:nowrap;user-select:none}
.fx-se__layer{position:absolute;left:0;top:0;display:block;color:#0A3A47;transform:translate(calc(var(--d) * var(--i) * 0.42px),calc(var(--d) * var(--i) * -1.35px))}
.fx-se__layer:nth-child(1){--i:1;color:#0E7490}
.fx-se__layer:nth-child(2){--i:2;color:#0D6D88}
.fx-se__layer:nth-child(3){--i:3;color:#0C6680}
.fx-se__layer:nth-child(4){--i:4;color:#0B5F77}
.fx-se__layer:nth-child(5){--i:5;color:#0A586E}
.fx-se__layer:nth-child(6){--i:6;color:#095165}
.fx-se__layer:nth-child(7){--i:7;color:#084A5C}
.fx-se__layer:nth-child(8){--i:8;color:#074353}
.fx-se__layer:nth-child(9){--i:9;color:#063C4A}
.fx-se__layer:nth-child(10){--i:10;color:#053541}
.fx-se__layer:nth-child(11){--i:11;color:#042E38}
.fx-se__layer:nth-child(12){--i:12;color:#03272F}
.fx-se__layer:nth-child(13){--i:13;color:#022026}
.fx-se__layer:nth-child(14){--i:14;color:#01191D}
.fx-se__face{position:relative;display:block;text-shadow:0 1px 0 #A5F3FC,0 2px 0 #38BDF8,0 14px 30px rgba(0,0,0,0.6);background:linear-gradient(180deg,#FFFFFF,#E8F4F8 62%,#A5C6D2);background-clip:text;color:transparent}
.fx-se__tick{display:block;width:10px;height:1px;background:rgba(241,245,249,0.2)}
.fx-se__tick:nth-child(3n){width:15px;background:rgba(165,243,252,0.4)}
.fx-se__rail{position:absolute;right:0;top:0;bottom:0;width:1px;background:rgba(241,245,249,0.14)}
.fx-se__rail i{position:absolute;left:-2px;top:0;width:5px;height:0;background:#06B6D4;box-shadow:0 0 10px rgba(6,182,212,0.8);transition:height 0.1s linear}
`;

function setup(root) {
  const read = root.querySelector('[data-read]');
  const rail = root.querySelector('[data-rail]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0;
  let queued = false;
  let last = -1;

  function compute() {
    const rect = root.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const total = rect.height + vh;
    const raw = (vh - rect.top) / total;
    const eased = Math.min(1, Math.max(0, raw * 1.35 - 0.16));
    const depth = Math.round(eased * 14);
    if (depth !== last) {
      last = depth;
      root.style.setProperty('--d', String(depth));
      read.textContent = 'DEPTH ' + String(depth).padStart(2, '0') + ' / 14';
      rail.style.height = (depth / 14 * 100).toFixed(1) + '%';
    }
  }

  function schedule() {
    if (queued) return;
    queued = true;
    raf = window.requestAnimationFrame(() => {
      queued = false;
      compute();
    });
  }

  window.addEventListener('scroll', schedule, { passive: true, signal });
  window.addEventListener('resize', schedule, { signal });
  compute();

  if (!reduce) {
    let t = 0;
    const idle = () => {
      t += 1;
      if (t % 30 === 0) compute();
      raf = window.requestAnimationFrame(idle);
    };
    raf = window.requestAnimationFrame(idle);
    ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  }

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-se',
  componentName: 'ScrollExtrudedHeadline'
});

export const mount = component.mount;
export const code = component.code;
export default component;
