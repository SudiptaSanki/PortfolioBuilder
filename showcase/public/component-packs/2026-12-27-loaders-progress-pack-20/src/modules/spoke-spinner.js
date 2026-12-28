import { define } from '../_kit.js';

/* 16 — Spoke spinner
   The classic twelve-spoke radial spinner: each spoke is rotated 30° further
   around the hub and fades on a 1.05s clock, staggered by a twelfth of the
   cycle so the bright step chases clockwise around the ring. */

export const meta = {
  slug: 'spoke-spinner',
  name: 'Spoke spinner',
  family: 'Precision Readouts & Determinate Progress',
  use: 'Compact inline spinner for lists & rows',
  pairing: 'Tight list rows, table cells and inline chips where a 120px radial spinner reads instantly at a glance.',
  blurb: 'Twelve rounded spokes around a hub, each rotated 30° further and fading on a staggered 1.05s clock so one bright step chases clockwise. A crisp, dependable classic.',
  hint: 'twelve spokes, one bright step chasing',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control.',
  recipe: 'Rotation comes from --r (0–11) times 30deg in rotate(calc(var(--r) * 30deg)); the stagger is one twelfth of the 1.05s duration per spoke.',
  aria: 'role="status" + aria-label="Loading" on the figure; the spokes are aria-hidden="true"; reduced motion lights the top two spokes in a fixed fade.'
};

const html = `
<div class="fx-spokes__fig" role="status" aria-label="Loading">
  <i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i>
  <i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i>
  <i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i>
</div>
`;

const css = `
.fx-spokes{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-spokes,.fx-spokes *,.fx-spokes *::before,.fx-spokes *::after{box-sizing:border-box}
.fx-spokes__fig{position:absolute;left:50%;top:50%;width:160px;height:160px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-spokes i{position:absolute;left:50%;top:50%;display:block;width:6px;height:17px;margin:-8.5px 0 0 -3px;border-radius:4px;background:linear-gradient(180deg,#BAF7FF 0%,#22D3EE 70%,#0E7490 100%);opacity:.16;transform:rotate(calc(var(--r,0) * 30deg)) translateY(-46px);animation:fx-spokes-fade 1.05s linear infinite;animation-duration:calc(1.05s * var(--fx-dur,1));animation-delay:calc(var(--r,0) * -.0875s * var(--fx-dur,1));will-change:opacity}
.fx-spokes i:nth-child(2){--r:1}
.fx-spokes i:nth-child(3){--r:2}
.fx-spokes i:nth-child(4){--r:3}
.fx-spokes i:nth-child(5){--r:4}
.fx-spokes i:nth-child(6){--r:5}
.fx-spokes i:nth-child(7){--r:6}
.fx-spokes i:nth-child(8){--r:7}
.fx-spokes i:nth-child(9){--r:8}
.fx-spokes i:nth-child(10){--r:9}
.fx-spokes i:nth-child(11){--r:10}
.fx-spokes i:nth-child(12){--r:11}
@keyframes fx-spokes-fade{0%{opacity:1}32%{opacity:.66}100%{opacity:.12}}
@media (prefers-reduced-motion:reduce){
  .fx-spokes i{animation:none !important;opacity:.26}
  .fx-spokes i:nth-child(1){opacity:1}
  .fx-spokes i:nth-child(2){opacity:.72}
  .fx-spokes i:nth-child(3){opacity:.5}
}
`;

const twHtml = `
<div class="fx-spokes__fig absolute left-1/2 top-1/2 h-[160px] w-[160px]" role="status" aria-label="Loading">
  <i class="absolute left-1/2 top-1/2 block h-[17px] w-1.5 rounded" aria-hidden="true"></i><i class="absolute left-1/2 top-1/2 block h-[17px] w-1.5 rounded" aria-hidden="true"></i><i class="absolute left-1/2 top-1/2 block h-[17px] w-1.5 rounded" aria-hidden="true"></i><i class="absolute left-1/2 top-1/2 block h-[17px] w-1.5 rounded" aria-hidden="true"></i>
  <i class="absolute left-1/2 top-1/2 block h-[17px] w-1.5 rounded" aria-hidden="true"></i><i class="absolute left-1/2 top-1/2 block h-[17px] w-1.5 rounded" aria-hidden="true"></i><i class="absolute left-1/2 top-1/2 block h-[17px] w-1.5 rounded" aria-hidden="true"></i><i class="absolute left-1/2 top-1/2 block h-[17px] w-1.5 rounded" aria-hidden="true"></i>
  <i class="absolute left-1/2 top-1/2 block h-[17px] w-1.5 rounded" aria-hidden="true"></i><i class="absolute left-1/2 top-1/2 block h-[17px] w-1.5 rounded" aria-hidden="true"></i><i class="absolute left-1/2 top-1/2 block h-[17px] w-1.5 rounded" aria-hidden="true"></i><i class="absolute left-1/2 top-1/2 block h-[17px] w-1.5 rounded" aria-hidden="true"></i>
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
  rootClass: 'fx-spokes',
  componentName: 'SpokeSpinner'
});

export const mount = component.mount;
export const code = component.code;
export default component;
