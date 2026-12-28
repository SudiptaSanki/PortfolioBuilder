import { define } from '../_kit.js';

/* 04 — Pulse rings
   A steady core dot radiates three concentric rings that expand outward and
   fade on a 2.4s cycle, staggered by 0.8s so a new ring is always leaving the
   centre. Reads like a radar ping or a live-status heartbeat. */

export const meta = {
  slug: 'pulse-rings',
  name: 'Pulse rings',
  family: 'Core Spinners & Pulses',
  use: 'Live status & location ping',
  pairing: 'Marks a live connection, an active stream or a "searching nearby" state where the centre should feel like a source.',
  blurb: 'Three concentric rings ripple outward from a steady glowing core dot and fade to nothing, staggered a third of a cycle apart. A quiet radar ping for live state.',
  hint: 'rings leave the core every 0.8s',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control.',
  recipe: 'Change the cycle on the ring animation-duration (2.4s) and the delays follow in thirds; ring colours sit on nth-child(2) and nth-child(3).',
  aria: 'role="status" + aria-label="Loading" on the figure; rings and core are aria-hidden="true"; reduced motion shows three frozen faint rings.'
};

const html = `
<div class="fx-prings__fig" role="status" aria-label="Loading">
  <span class="fx-prings__core" aria-hidden="true"></span>
  <i aria-hidden="true"></i>
  <i aria-hidden="true"></i>
  <i aria-hidden="true"></i>
</div>
`;

const css = `
.fx-prings{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-prings,.fx-prings *,.fx-prings *::before,.fx-prings *::after{box-sizing:border-box}
.fx-prings__fig{position:absolute;left:50%;top:50%;width:220px;height:220px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-prings__core{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:radial-gradient(circle at 36% 32%,#E8FDFF 0%,#22D3EE 52%,#0E7490 100%);box-shadow:0 0 20px rgba(34,211,238,.65);animation:fx-prings-beat 2.4s ease-in-out infinite;animation-duration:calc(2.4s * var(--fx-dur,1))}
.fx-prings i{position:absolute;left:50%;top:50%;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;border:2px solid #22D3EE;opacity:0;transform:scale(.3);animation:fx-prings-rip 2.4s cubic-bezier(.22,.55,.3,1) infinite;animation-duration:calc(2.4s * var(--fx-dur,1));will-change:transform,opacity}
.fx-prings i:nth-child(3){animation-delay:calc(.8s * var(--fx-dur,1));border-color:rgba(34,211,238,.85)}
.fx-prings i:nth-child(4){animation-delay:calc(1.6s * var(--fx-dur,1));border-color:#34D399}
@keyframes fx-prings-beat{0%,100%{transform:scale(1)}50%{transform:scale(1.14)}}
@keyframes fx-prings-rip{
  0%{transform:scale(.3);opacity:.92;border-width:3px}
  65%{opacity:.26}
  100%{transform:scale(2.18);opacity:0;border-width:1px}
}
@media (prefers-reduced-motion:reduce){
  .fx-prings__core{animation:none !important}
  .fx-prings i{animation:none !important;opacity:.5}
  .fx-prings i:nth-child(2){transform:scale(.62);opacity:.72}
  .fx-prings i:nth-child(3){transform:scale(.96);opacity:.4}
  .fx-prings i:nth-child(4){transform:scale(1.3);opacity:.2}
}
`;

const twHtml = `
<div class="fx-prings__fig absolute left-1/2 top-1/2 h-[220px] w-[220px]" role="status" aria-label="Loading">
  <span class="fx-prings__core absolute left-1/2 top-1/2 block size-[18px] rounded-full bg-cyan-300" aria-hidden="true"></span>
  <i class="absolute left-1/2 top-1/2 block size-[96px] rounded-full border-2 border-cyan-400" aria-hidden="true"></i>
  <i class="absolute left-1/2 top-1/2 block size-[96px] rounded-full border-2 border-cyan-400" aria-hidden="true"></i>
  <i class="absolute left-1/2 top-1/2 block size-[96px] rounded-full border-2 border-emerald-400" aria-hidden="true"></i>
</div>
`;

const twCss = css;

function setup(root) {
  root.setAttribute('data-state', 'pulsing');
  return function () {
    root.removeAttribute('data-state');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-prings',
  componentName: 'PulseRings'
});

export const mount = component.mount;
export const code = component.code;
export default component;
