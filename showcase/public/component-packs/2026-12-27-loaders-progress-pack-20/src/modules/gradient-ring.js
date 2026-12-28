import { define } from '../_kit.js';

/* 14 — Gradient ring
   A conic-gradient ring with a crisp masked hole and a glowing leading tip
   cap. The gradient runs cyan → mint → pale mint, fading to transparent at
   the seam, and the whole ring turns on a 1.5s linear clock. */

export const meta = {
  slug: 'gradient-ring',
  name: 'Gradient ring',
  family: 'Grids, Trails & Kinetic Geometry',
  use: 'Dashboard & analytics loading card',
  pairing: 'Card-level or chart-level loading on dashboards and analytics views where the spinner is the accent colour of the product.',
  blurb: 'A masked conic-gradient ring with a bright, glowing leading tip. The arc fades in from transparent, peaks through cyan and mint, and closes with a soft cap on a 1.5s rotation.',
  hint: 'conic gradient with a glowing tip cap',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control.',
  recipe: 'Ring thickness is the 10px difference in the radial-gradient mask; the gradient stops and the tip dot (left: 52.6px, top: 1px) are authored for the 156px spin box.',
  aria: 'role="status" + aria-label="Loading" on the figure; the ring is aria-hidden="true"; reduced motion freezes the gradient ring mid-sweep.'
};

const html = `
<div class="fx-gradring__fig" role="status" aria-label="Loading">
  <div class="fx-gradring__spin" aria-hidden="true">
    <div class="fx-gradring__arc"></div>
    <span class="fx-gradring__tip"></span>
  </div>
</div>
`;

const css = `
.fx-gradring{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-gradring,.fx-gradring *,.fx-gradring *::before,.fx-gradring *::after{box-sizing:border-box}
.fx-gradring__fig{position:absolute;left:50%;top:50%;width:190px;height:190px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-gradring__spin{position:absolute;inset:17px;animation:fx-gradring-spin 1.5s linear infinite;animation-duration:calc(1.5s * var(--fx-dur,1));will-change:transform}
.fx-gradring__arc{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,rgba(34,211,238,0) 0deg,rgba(34,211,238,0) 26deg,#0891B2 110deg,#22D3EE 205deg,#34D399 300deg,#A7F3D0 342deg,rgba(52,211,153,0) 359deg);-webkit-mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 11px),#0A0D11 calc(100% - 10px));mask:radial-gradient(farthest-side,rgba(0,0,0,0) calc(100% - 11px),#0A0D11 calc(100% - 10px))}
.fx-gradring__tip{position:absolute;left:52.6px;top:1px;width:13px;height:13px;border-radius:50%;background:radial-gradient(circle at 40% 36%,#FFFFFF 0%,#A7F3D0 48%,#34D399 100%);box-shadow:0 0 18px 4px rgba(167,243,208,.72)}
@keyframes fx-gradring-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){
  .fx-gradring__spin{animation:none !important;transform:rotate(24deg)}
}
`;

const twHtml = `
<div class="fx-gradring__fig absolute left-1/2 top-1/2 h-[190px] w-[190px]" role="status" aria-label="Loading">
  <div class="fx-gradring__spin absolute inset-[17px]" aria-hidden="true">
    <div class="fx-gradring__arc absolute inset-0 rounded-full"></div>
    <span class="fx-gradring__tip absolute block size-[13px] rounded-full"></span>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  root.setAttribute('data-state', 'spinning');
  return function () {
    root.removeAttribute('data-state');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-gradring',
  componentName: 'GradientRing'
});

export const mount = component.mount;
export const code = component.code;
export default component;
