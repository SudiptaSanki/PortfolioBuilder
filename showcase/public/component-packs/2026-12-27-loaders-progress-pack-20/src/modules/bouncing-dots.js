import { define } from '../_kit.js';

/* 03 — Bouncing dots
   Three staggered dots hop in a smooth vertical wave with a soft opacity dip
   and a small landing squash. Cyan, mint and light-cyan keep the rhythm
   readable at 16px. */

export const meta = {
  slug: 'bouncing-dots',
  name: 'Bouncing dots',
  family: 'Core Spinners & Pulses',
  use: 'Chat reply & small inline wait',
  pairing: 'Anywhere a short inline wait needs to feel alive — message threads, autosave chips, upload rows.',
  blurb: 'Three dots hop on a staggered 0.96s wave with a soft opacity dip on the rise and a small squash on landing. Each dot carries its own hue from cyan to mint.',
  hint: 'staggered wave across three dots',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control.',
  recipe: 'Change dot size on .fx-bdots i (18px) and the hop apex translateY(-26px) in fx-bdots-hop; delays live on nth-child(2) and nth-child(3).',
  aria: 'role="status" + aria-label="Loading" on the figure; the dots are aria-hidden="true"; reduced motion lifts the middle dot into a static pose.'
};

const html = `
<div class="fx-bdots__fig" role="status" aria-label="Loading">
  <i aria-hidden="true"></i>
  <i aria-hidden="true"></i>
  <i aria-hidden="true"></i>
</div>
`;

const css = `
.fx-bdots{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-bdots,.fx-bdots *,.fx-bdots *::before,.fx-bdots *::after{box-sizing:border-box}
.fx-bdots__fig{position:absolute;left:50%;top:50%;width:180px;height:120px;display:flex;align-items:center;justify-content:center;gap:16px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-bdots i{display:block;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#D6FCFF 0%,#22D3EE 54%,#0E7490 100%);box-shadow:0 0 14px rgba(34,211,238,.36);animation:fx-bdots-hop .96s infinite;animation-duration:calc(.96s * var(--fx-dur,1));will-change:transform,opacity}
.fx-bdots i:nth-child(2){animation-delay:calc(.14s * var(--fx-dur,1));background:radial-gradient(circle at 35% 30%,#DCFCE7 0%,#34D399 54%,#047857 100%);box-shadow:0 0 14px rgba(52,211,153,.36)}
.fx-bdots i:nth-child(3){animation-delay:calc(.28s * var(--fx-dur,1));background:radial-gradient(circle at 35% 30%,#D6FCFF 0%,#67E8F9 54%,#0E7490 100%)}
@keyframes fx-bdots-hop{
  0%,100%{transform:translateY(0) scale(1,1);opacity:.52;animation-timing-function:cubic-bezier(.2,.6,.4,1)}
  24%{transform:translateY(-26px) scale(.94,1.06);opacity:1}
  44%{transform:translateY(0) scale(1.16,.82);opacity:.92;animation-timing-function:cubic-bezier(.4,0,.6,1)}
  64%{transform:translateY(0) scale(1,1);opacity:.6}
}
@media (prefers-reduced-motion:reduce){
  .fx-bdots i{animation:none !important;opacity:.95;transform:none}
  .fx-bdots i:nth-child(2){transform:translateY(-7px)}
}
`;

const twHtml = `
<div class="fx-bdots__fig absolute left-1/2 top-1/2 flex h-[120px] w-[180px] items-center justify-center gap-4" role="status" aria-label="Loading">
  <i class="block size-[18px] rounded-full bg-cyan-400" aria-hidden="true"></i>
  <i class="block size-[18px] rounded-full bg-emerald-400" aria-hidden="true"></i>
  <i class="block size-[18px] rounded-full bg-cyan-300" aria-hidden="true"></i>
</div>
`;

const twCss = css;

function setup(root) {
  root.setAttribute('data-state', 'bouncing');
  return function () {
    root.removeAttribute('data-state');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-bdots',
  componentName: 'BouncingDots'
});

export const mount = component.mount;
export const code = component.code;
export default component;
