import { define } from '../_kit.js';

/* 02 — Spinner arc
   A crisp SVG partial-arc spinner: the ring rotates steadily while the
   stroke-dasharray breathes from a dot to a long arc and back, with rounded
   line caps and a cyan-to-mint stroke gradient. */

export const meta = {
  slug: 'spinner-arc',
  name: 'Spinner arc',
  family: 'Core Spinners & Pulses',
  use: 'Inline button & panel loading spinner',
  pairing: 'The default spinner for a form submit button, a panel refresh or a route transition where space is tight.',
  blurb: 'An SVG ring with a breathing partial arc: the dash length swells from a rounded dot to a wide sweep and snaps back while the whole ring rotates on a linear clock.',
  hint: 'dash length breathes every 1.5s',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control.',
  recipe: 'Change the stroke width (8) and radius (54) together on both circles; the dash keyframes scale with the 339-unit circumference.',
  aria: 'role="status" + aria-label="Loading" on the figure; the SVG is aria-hidden="true"; reduced motion freezes a readable quarter-arc.'
};

const html = `
<div class="fx-sarc__fig" role="status" aria-label="Loading">
  <svg class="fx-sarc__svg" viewBox="0 0 132 132" width="132" height="132" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="fx-sarc-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#22D3EE"/>
        <stop offset="0.55" stop-color="#67E8F9"/>
        <stop offset="1" stop-color="#34D399"/>
      </linearGradient>
    </defs>
    <circle class="fx-sarc__track" cx="66" cy="66" r="54" fill="none" stroke="#222B36" stroke-width="8"/>
    <circle class="fx-sarc__arc" cx="66" cy="66" r="54" fill="none" stroke="url(#fx-sarc-grad)" stroke-width="8" stroke-linecap="round" transform="rotate(-90 66 66)"/>
  </svg>
</div>
`;

const css = `
.fx-sarc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-sarc,.fx-sarc *,.fx-sarc *::before,.fx-sarc *::after{box-sizing:border-box}
.fx-sarc__fig{position:absolute;left:50%;top:50%;width:170px;height:170px;display:grid;place-items:center;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-sarc__svg{display:block;width:132px;height:132px;overflow:visible;filter:drop-shadow(0 0 9px rgba(34,211,238,.26));animation:fx-sarc-spin 1.6s linear infinite;animation-duration:calc(1.6s * var(--fx-dur,1));will-change:transform}
.fx-sarc__arc{animation:fx-sarc-dash 1.5s ease-in-out infinite;animation-duration:calc(1.5s * var(--fx-dur,1))}
@keyframes fx-sarc-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes fx-sarc-dash{
  0%{stroke-dasharray:2 339;stroke-dashoffset:0}
  50%{stroke-dasharray:152 339;stroke-dashoffset:-44}
  100%{stroke-dasharray:152 339;stroke-dashoffset:-336}
}
@media (prefers-reduced-motion:reduce){
  .fx-sarc__svg{animation:none !important}
  .fx-sarc__arc{animation:none !important;stroke-dasharray:152 339;stroke-dashoffset:-44}
}
`;

const twHtml = `
<div class="fx-sarc__fig absolute left-1/2 top-1/2 grid h-[170px] w-[170px] place-items-center" role="status" aria-label="Loading">
  <svg class="fx-sarc__svg block h-[132px] w-[132px]" viewBox="0 0 132 132" width="132" height="132" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="fx-sarc-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#22D3EE"/>
        <stop offset="0.55" stop-color="#67E8F9"/>
        <stop offset="1" stop-color="#34D399"/>
      </linearGradient>
    </defs>
    <circle class="fx-sarc__track" cx="66" cy="66" r="54" fill="none" stroke="#222B36" stroke-width="8"/>
    <circle class="fx-sarc__arc" cx="66" cy="66" r="54" fill="none" stroke="url(#fx-sarc-grad)" stroke-width="8" stroke-linecap="round" transform="rotate(-90 66 66)"/>
  </svg>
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
  rootClass: 'fx-sarc',
  componentName: 'SpinnerArc'
});

export const mount = component.mount;
export const code = component.code;
export default component;
