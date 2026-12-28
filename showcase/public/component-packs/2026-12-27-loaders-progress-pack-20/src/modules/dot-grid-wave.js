import { define } from '../_kit.js';

/* 11 — Dot grid wave
   A 4 × 4 matrix of dots pulses in a diagonal wave: the delay steps by
   diagonal index (r + c) so each pulse travels from the top-left corner to the
   bottom-right, with colour warming from cyan through light cyan to mint. */

export const meta = {
  slug: 'dot-grid-wave',
  name: 'Dot grid wave',
  family: 'Grids, Trails & Kinetic Geometry',
  use: 'Workspace & multi-step bootstrap loader',
  pairing: 'Booting a workspace, scanning a grid of items or preparing several panels at once — the wave reads as many things starting together.',
  blurb: 'Sixteen dots in a 4 × 4 matrix swell and fade along a diagonal wave. Delay steps follow r + c so each pulse rolls corner to corner on a 1.7s clock.',
  hint: 'diagonal wave corner to corner',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control.',
  recipe: 'Each dot’s delay is set per nth-child group in 0.095s diagonal steps; change the grid to 3 × 3 by removing the last row and column of markup and selectors.',
  aria: 'role="status" + aria-label="Loading" on the figure; the grid is aria-hidden="true"; reduced motion shows a calm, evenly lit matrix.'
};

const html = `
<div class="fx-dgrid__fig" role="status" aria-label="Loading">
  <div class="fx-dgrid__grid" aria-hidden="true">
    <i></i><i></i><i></i><i></i>
    <i></i><i></i><i></i><i></i>
    <i></i><i></i><i></i><i></i>
    <i></i><i></i><i></i><i></i>
  </div>
</div>
`;

const css = `
.fx-dgrid{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-dgrid,.fx-dgrid *,.fx-dgrid *::before,.fx-dgrid *::after{box-sizing:border-box}
.fx-dgrid__fig{position:absolute;left:50%;top:50%;width:190px;height:190px;display:grid;place-items:center;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-dgrid__grid{display:grid;grid-template-columns:repeat(4,14px);grid-template-rows:repeat(4,14px);gap:26px}
.fx-dgrid i{display:block;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 36% 32%,#D6FCFF 0%,#22D3EE 58%,#0E7490 100%);box-shadow:0 0 10px rgba(34,211,238,.36);animation:fx-dgrid-pulse 1.7s ease-in-out infinite;animation-duration:calc(1.7s * var(--fx-dur,1));will-change:transform,opacity}
.fx-dgrid i:nth-child(8),.fx-dgrid i:nth-child(11),.fx-dgrid i:nth-child(14),.fx-dgrid i:nth-child(12),.fx-dgrid i:nth-child(15),.fx-dgrid i:nth-child(16){background:radial-gradient(circle at 36% 32%,#DCFCE7 0%,#34D399 58%,#047857 100%);box-shadow:0 0 10px rgba(52,211,153,.36)}
.fx-dgrid i:nth-child(4),.fx-dgrid i:nth-child(7),.fx-dgrid i:nth-child(10),.fx-dgrid i:nth-child(13){background:radial-gradient(circle at 36% 32%,#E6FEFF 0%,#67E8F9 58%,#0E7490 100%)}
.fx-dgrid i:nth-child(2),.fx-dgrid i:nth-child(5){animation-delay:calc(.095s * var(--fx-dur,1))}
.fx-dgrid i:nth-child(3),.fx-dgrid i:nth-child(6),.fx-dgrid i:nth-child(9){animation-delay:calc(.19s * var(--fx-dur,1))}
.fx-dgrid i:nth-child(4),.fx-dgrid i:nth-child(7),.fx-dgrid i:nth-child(10),.fx-dgrid i:nth-child(13){animation-delay:calc(.285s * var(--fx-dur,1))}
.fx-dgrid i:nth-child(8),.fx-dgrid i:nth-child(11),.fx-dgrid i:nth-child(14){animation-delay:calc(.38s * var(--fx-dur,1))}
.fx-dgrid i:nth-child(12),.fx-dgrid i:nth-child(15){animation-delay:calc(.475s * var(--fx-dur,1))}
.fx-dgrid i:nth-child(16){animation-delay:calc(.57s * var(--fx-dur,1))}
@keyframes fx-dgrid-pulse{
  0%,100%{transform:scale(.52);opacity:.32}
  38%{transform:scale(1.24);opacity:1}
  62%{transform:scale(1.04);opacity:.84}
}
@media (prefers-reduced-motion:reduce){
  .fx-dgrid i{animation:none !important;transform:none;opacity:.86}
}
`;

const twHtml = `
<div class="fx-dgrid__fig absolute left-1/2 top-1/2 grid h-[190px] w-[190px] place-items-center" role="status" aria-label="Loading">
  <div class="fx-dgrid__grid grid grid-cols-4 gap-[26px]" aria-hidden="true">
    <i class="block size-3.5 rounded-full bg-cyan-400"></i><i class="block size-3.5 rounded-full bg-cyan-400"></i><i class="block size-3.5 rounded-full bg-cyan-400"></i><i class="block size-3.5 rounded-full bg-cyan-300"></i>
    <i class="block size-3.5 rounded-full bg-cyan-400"></i><i class="block size-3.5 rounded-full bg-cyan-400"></i><i class="block size-3.5 rounded-full bg-cyan-300"></i><i class="block size-3.5 rounded-full bg-cyan-300"></i>
    <i class="block size-3.5 rounded-full bg-cyan-400"></i><i class="block size-3.5 rounded-full bg-cyan-300"></i><i class="block size-3.5 rounded-full bg-cyan-300"></i><i class="block size-3.5 rounded-full bg-emerald-400"></i>
    <i class="block size-3.5 rounded-full bg-cyan-300"></i><i class="block size-3.5 rounded-full bg-emerald-400"></i><i class="block size-3.5 rounded-full bg-emerald-400"></i><i class="block size-3.5 rounded-full bg-emerald-400"></i>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  root.setAttribute('data-state', 'waving');
  return function () {
    root.removeAttribute('data-state');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dgrid',
  componentName: 'DotGridWave'
});

export const mount = component.mount;
export const code = component.code;
export default component;
