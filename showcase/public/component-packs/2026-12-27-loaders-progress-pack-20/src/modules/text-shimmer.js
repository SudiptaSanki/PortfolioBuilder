import { define } from '../_kit.js';

/* 19 — Text shimmer
   A refined inline loading headline — "Loading workspace…" — with a moving
   high-contrast light sheen sweeping across the letterforms via a clipped
   background gradient, plus a quiet subline underneath. */

export const meta = {
  slug: 'text-shimmer',
  name: 'Text shimmer',
  family: 'Precision Readouts & Determinate Progress',
  use: 'Inline loading headline & status label',
  pairing: 'Empty states, dashboard shells and onboarding screens where the first headline should read as loading instead of flashing a blank page.',
  blurb: 'A loading headline with a pale sheen sweeping across the letterforms through a clipped background gradient, with a quiet subline beneath. Pure text, no spinner.',
  hint: 'sheen sweeps across the headline',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Loading workspace"; pauses with the bench Pause control.',
  recipe: 'Replace the headline text and tune the gradient stops (background-size 240%) plus the 2.1s sweep; the subline is plain secondary text you can swap per screen.',
  aria: 'role="status" + aria-label="Loading workspace" on the figure; reduced motion removes the sheen and renders the headline in flat #C6D3E1.'
};

const html = `
<div class="fx-tshimmer__fig" role="status" aria-label="Loading workspace">
  <p class="fx-tshimmer__head" aria-hidden="true">Loading workspace…</p>
  <p class="fx-tshimmer__sub" aria-hidden="true">Setting up your files and views</p>
</div>
`;

const css = `
.fx-tshimmer{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-tshimmer,.fx-tshimmer *,.fx-tshimmer *::before,.fx-tshimmer *::after{box-sizing:border-box}
.fx-tshimmer__fig{position:absolute;left:50%;top:50%;width:310px;height:110px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%;text-align:center}
.fx-tshimmer__head{margin:0;font-size:25px;font-weight:650;letter-spacing:-.025em;line-height:1.15;white-space:nowrap;background:linear-gradient(100deg,#56667A 0%,#56667A 36%,#EDFBFF 50%,#56667A 64%,#56667A 100%);background-size:240% 100%;background-position:120% 0;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;animation:fx-tshimmer-sweep 2.1s linear infinite;animation-duration:calc(2.1s * var(--fx-dur,1));will-change:background-position}
.fx-tshimmer__sub{margin:0;font-size:12px;font-weight:500;color:#7E8CA0;letter-spacing:.005em}
@keyframes fx-tshimmer-sweep{0%{background-position:120% 0}100%{background-position:-120% 0}}
@media (prefers-reduced-motion:reduce){
  .fx-tshimmer__head{animation:none !important;background:none;-webkit-text-fill-color:#C6D3E1;color:#C6D3E1}
}
`;

const twHtml = `
<div class="fx-tshimmer__fig absolute left-1/2 top-1/2 flex h-[110px] w-[310px] flex-col items-center justify-center gap-2 text-center" role="status" aria-label="Loading workspace">
  <p class="fx-tshimmer__head m-0 whitespace-nowrap text-[25px] font-semibold" aria-hidden="true">Loading workspace…</p>
  <p class="fx-tshimmer__sub m-0 text-xs font-medium" aria-hidden="true">Setting up your files and views</p>
</div>
`;

const twCss = css;

function setup(root) {
  root.setAttribute('data-state', 'shimmering');
  return function () {
    root.removeAttribute('data-state');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tshimmer',
  componentName: 'TextShimmer'
});

export const mount = component.mount;
export const code = component.code;
export default component;
