import { define } from '../_kit.js';

/* 06 — Kinetic outline ticker
   Two counter-flowing rungs of the same sentence: one solid, one drawn as
   stroke only. The pointer's horizontal position sets the tempo of both. */

export const meta = {
  slug: 'kinetic-outline-ticker',
  name: 'Kinetic outline ticker',
  group: 'Ghost Type & Kinetic Text',
  blurb: 'The same sentence twice, running against itself: one solid, one outline only. Slide across the band and the pointer sets the tempo of both rungs.',
  hint: 'move to change tempo'
};

const phrase = (label) => `
      <span class="gx-kt__phrase">${label} <i>&#183;</i> </span>
      <span class="gx-kt__phrase">${label} <i>&#183;</i> </span>
      <span class="gx-kt__phrase">${label} <i>&#183;</i> </span>
      <span class="gx-kt__phrase">${label} <i>&#183;</i> </span>`;

const html = `
<div class="gx-kt__stage" data-stage>
  <div class="gx-kt__top"><span>TICKER / 06</span><span>2 RUNGS · COUNTER-FLOW</span></div>
  <div class="gx-kt__rungs">
    <div class="gx-kt__rung">
      <div class="gx-kt__track" data-track>${phrase('GHOST TYPE')}
      </div>
    </div>
    <div class="gx-kt__rung gx-kt__rung--stroke">
      <div class="gx-kt__track gx-kt__track--rev" data-track>${phrase('KINETIC LINES')}
      </div>
    </div>
  </div>
  <div class="gx-kt__foot"><span>POINTER SETS THE TEMPO</span><span data-read>24.0S / LOOP</span></div>
</div>
`;

const css = `
.gx-kt{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:linear-gradient(120deg,#101112 0%,#0E0E0E 55%,#0A0A0A 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-kt *,.gx-kt *::before,.gx-kt *::after{box-sizing:border-box}
.gx-kt__stage{position:absolute;inset:0;display:flex;align-items:center}
.gx-kt__top,.gx-kt__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873}
.gx-kt__top{top:16px}
.gx-kt__foot{bottom:16px}
.gx-kt__foot [data-read]{color:#7FD8E8}
.gx-kt__rungs{width:100%;display:flex;flex-direction:column;gap:0;border-top:1px solid rgba(237,235,230,.12);
  border-bottom:1px solid rgba(237,235,230,.12)}
.gx-kt__rung{padding:9px 0;overflow:hidden;border-bottom:1px solid rgba(237,235,230,.07)}
.gx-kt__rung:last-child{border-bottom:0}
.gx-kt__track{display:flex;width:max-content;align-items:center;animation:gx-kt-flow var(--dur,24s) linear infinite;will-change:transform}
.gx-kt__track--rev{animation-direction:reverse}
.gx-kt__phrase{display:inline-flex;align-items:center;gap:.18em;padding-right:.34em;white-space:nowrap;
  font-size:clamp(34px,11.4cqi,74px);font-weight:500;letter-spacing:-.045em;line-height:1.05;color:#EDEBE6}
.gx-kt__phrase i{font-style:normal;color:#7FD8E8;font-size:.55em;transform:translateY(-.12em)}
.gx-kt__rung--stroke .gx-kt__phrase{color:transparent;-webkit-text-stroke:1px rgba(237,235,230,.42)}
.gx-kt__rung--stroke .gx-kt__phrase i{color:transparent;-webkit-text-stroke:1px rgba(127,216,232,.6)}
@keyframes gx-kt-flow{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}
@media (prefers-reduced-motion:reduce){.gx-kt__track{animation:none}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full items-center overflow-hidden bg-[#0E0E0E] text-[#EDEBE6] [container-type:inline-size]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>TICKER / 06</span><span>2 RUNGS · COUNTER-FLOW</span>
  </div>
  <div class="w-full border-y border-[rgba(237,235,230,0.12)]">
    <div class="overflow-hidden border-b border-[rgba(237,235,230,0.07)] py-2">
      <div class="flex w-max items-center animate-[gx-kt-flow_var(--dur,24s)_linear_infinite]" data-track>
        <span class="inline-flex items-center gap-[0.18em] whitespace-nowrap pr-[0.34em] text-[clamp(34px,11.4cqi,74px)] font-medium leading-[1.05] tracking-[-0.045em]">GHOST TYPE <i class="text-[0.55em] not-italic text-[#7FD8E8]">&#183;</i></span>
        <span class="inline-flex items-center gap-[0.18em] whitespace-nowrap pr-[0.34em] text-[clamp(34px,11.4cqi,74px)] font-medium leading-[1.05] tracking-[-0.045em]">GHOST TYPE <i class="text-[0.55em] not-italic text-[#7FD8E8]">&#183;</i></span>
        <span class="inline-flex items-center gap-[0.18em] whitespace-nowrap pr-[0.34em] text-[clamp(34px,11.4cqi,74px)] font-medium leading-[1.05] tracking-[-0.045em]">GHOST TYPE <i class="text-[0.55em] not-italic text-[#7FD8E8]">&#183;</i></span>
        <span class="inline-flex items-center gap-[0.18em] whitespace-nowrap pr-[0.34em] text-[clamp(34px,11.4cqi,74px)] font-medium leading-[1.05] tracking-[-0.045em]">GHOST TYPE <i class="text-[0.55em] not-italic text-[#7FD8E8]">&#183;</i></span>
      </div>
    </div>
    <div class="overflow-hidden py-2">
      <div class="flex w-max items-center animate-[gx-kt-flow_var(--dur,24s)_linear_infinite_reverse]" data-track>
        <span class="inline-flex items-center gap-[0.18em] whitespace-nowrap pr-[0.34em] text-[clamp(34px,11.4cqi,74px)] font-medium leading-[1.05] tracking-[-0.045em] text-transparent [-webkit-text-stroke:1px_rgba(237,235,230,0.42)]">KINETIC LINES <i class="text-[0.55em] not-italic text-transparent [-webkit-text-stroke:1px_rgba(127,216,232,0.6)]">&#183;</i></span>
        <span class="inline-flex items-center gap-[0.18em] whitespace-nowrap pr-[0.34em] text-[clamp(34px,11.4cqi,74px)] font-medium leading-[1.05] tracking-[-0.045em] text-transparent [-webkit-text-stroke:1px_rgba(237,235,230,0.42)]">KINETIC LINES <i class="text-[0.55em] not-italic text-transparent [-webkit-text-stroke:1px_rgba(127,216,232,0.6)]">&#183;</i></span>
        <span class="inline-flex items-center gap-[0.18em] whitespace-nowrap pr-[0.34em] text-[clamp(34px,11.4cqi,74px)] font-medium leading-[1.05] tracking-[-0.045em] text-transparent [-webkit-text-stroke:1px_rgba(237,235,230,0.42)]">KINETIC LINES <i class="text-[0.55em] not-italic text-transparent [-webkit-text-stroke:1px_rgba(127,216,232,0.6)]">&#183;</i></span>
        <span class="inline-flex items-center gap-[0.18em] whitespace-nowrap pr-[0.34em] text-[clamp(34px,11.4cqi,74px)] font-medium leading-[1.05] tracking-[-0.045em] text-transparent [-webkit-text-stroke:1px_rgba(237,235,230,0.42)]">KINETIC LINES <i class="text-[0.55em] not-italic text-transparent [-webkit-text-stroke:1px_rgba(127,216,232,0.6)]">&#183;</i></span>
      </div>
    </div>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>POINTER SETS THE TEMPO</span><span class="text-[#7FD8E8]" data-read>24.0S / LOOP</span>
  </div>
</div>
`;

const twCss = `
@keyframes gx-kt-flow{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}
.gx-kt{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
@media (prefers-reduced-motion:reduce){.gx-kt [data-track]{animation:none}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const tracks = Array.from(root.querySelectorAll('[data-track]'));
  const read = root.querySelector('[data-read]');
  if (!stage || !tracks.length) return () => {};
  const ac = new AbortController();
  let base = 24;
  let raf = 0;
  let goal = 24;
  let current = 24;

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    goal = 34 - x * 26;
  };

  const kick = () => { goal = 7; window.setTimeout(() => { goal = base; }, 620); };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerleave', () => { goal = 24; }, { signal: ac.signal });
  stage.addEventListener('pointerdown', kick, { signal: ac.signal });

  const frame = () => {
    current += (goal - current) * 0.06;
    const value = current.toFixed(1) + 's';
    tracks.forEach((track) => track.style.setProperty('--dur', value));
    if (read) read.textContent = current.toFixed(1) + 'S / LOOP';
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    tracks.forEach((track) => { track.style.removeProperty('--dur'); });
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-kt',
  componentName: 'KineticOutlineTicker'
});

export const mount = component.mount;
export const code = component.code;
export default component;
