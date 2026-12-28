import { define } from '../_kit.js';

/* 09 — Square morph
   One geometric form rotating and easing between three states on a 2.6s
   cycle: a square, a diamond at 45°, and a circle at 50% radius — with short
   holds at each state so the eye registers the shape before it turns again. */

export const meta = {
  slug: 'square-morph',
  name: 'Square morph',
  family: 'Surfaces, Shapes & Fluid',
  use: 'Saving & syncing state tile',
  pairing: 'A compact tile or toast icon for saving, syncing or generating — where a single confident shape beats a row of dots.',
  blurb: 'A single cyan form holds as a square, turns into a diamond, swells into a circle and returns, with a scale dip and a 2.6s rotation-eased clock.',
  hint: 'holds at square, diamond, circle',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Syncing"; pauses with the bench Pause control.',
  recipe: 'All three states live in fx-sqmorph keyframes: border-radius (12px → 50%), rotation (0 → 180deg) and scale (1 → .94 → .82). The gradient is centre-symmetric so the loop is seamless.',
  aria: 'role="status" + aria-label="Syncing" on the figure; the shape is aria-hidden="true"; reduced motion rests on the square.'
};

const html = `
<div class="fx-sqmorph__fig" role="status" aria-label="Syncing">
  <span class="fx-sqmorph__track" aria-hidden="true"></span>
  <span class="fx-sqmorph__shape" aria-hidden="true"></span>
</div>
`;

const css = `
.fx-sqmorph{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-sqmorph,.fx-sqmorph *,.fx-sqmorph *::before,.fx-sqmorph *::after{box-sizing:border-box}
.fx-sqmorph__fig{position:absolute;left:50%;top:50%;width:200px;height:200px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-sqmorph__track{position:absolute;inset:14px;border-radius:32px;border:1px solid rgba(38,46,58,.9);background:radial-gradient(circle at 50% 50%,rgba(34,211,238,.06) 0%,rgba(34,211,238,0) 62%)}
.fx-sqmorph__shape{position:absolute;left:50%;top:50%;width:88px;height:88px;margin:-44px 0 0 -44px;border-radius:12px;background:radial-gradient(circle at 50% 50%,#CFFAFE 0%,#22D3EE 34%,#0E7490 74%,#0A4E5E 100%);box-shadow:0 0 30px rgba(34,211,238,.38),inset 0 1px 0 rgba(255,255,255,.4),inset 0 -8px 14px rgba(4,38,48,.4);animation:fx-sqmorph-cycle 2.6s linear infinite;animation-duration:calc(2.6s * var(--fx-dur,1));will-change:transform,border-radius}
@keyframes fx-sqmorph-cycle{
  0%{border-radius:12px;transform:rotate(0deg) scale(1);animation-timing-function:cubic-bezier(.65,0,.35,1)}
  20%{border-radius:14px;transform:rotate(45deg) scale(.94)}
  32%{border-radius:14px;transform:rotate(45deg) scale(.94);animation-timing-function:cubic-bezier(.65,0,.35,1)}
  52%{border-radius:50%;transform:rotate(140deg) scale(.82)}
  64%{border-radius:50%;transform:rotate(140deg) scale(.82);animation-timing-function:cubic-bezier(.65,0,.35,1)}
  86%{border-radius:12px;transform:rotate(180deg) scale(1)}
  100%{border-radius:12px;transform:rotate(180deg) scale(1)}
}
@media (prefers-reduced-motion:reduce){
  .fx-sqmorph__shape{animation:none !important;transform:none;border-radius:12px}
}
`;

const twHtml = `
<div class="fx-sqmorph__fig absolute left-1/2 top-1/2 h-[200px] w-[200px]" role="status" aria-label="Syncing">
  <span class="fx-sqmorph__track absolute inset-3.5 block rounded-[32px] border border-slate-700/80" aria-hidden="true"></span>
  <span class="fx-sqmorph__shape absolute left-1/2 top-1/2 block size-[88px] rounded-xl" aria-hidden="true"></span>
</div>
`;

const twCss = css;

function setup(root) {
  root.setAttribute('data-state', 'morphing');
  return function () {
    root.removeAttribute('data-state');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sqmorph',
  componentName: 'SquareMorph'
});

export const mount = component.mount;
export const code = component.code;
export default component;
