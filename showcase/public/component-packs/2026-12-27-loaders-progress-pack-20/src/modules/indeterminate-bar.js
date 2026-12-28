import { define } from '../_kit.js';

/* 05 — Indeterminate bar
   A sleek horizontal track with a dual-phase sliding highlight: a bright
   lead bar crosses the track on a 1.35s clock while a softer trailing tail
   follows a beat behind, so the bar reads as a running process. */

export const meta = {
  slug: 'indeterminate-bar',
  name: 'Indeterminate bar',
  family: 'Core Spinners & Pulses',
  use: 'Top-of-page route & data loading bar',
  pairing: 'A slick top loading bar under the header while the next route, table page or dashboard chunk resolves.',
  blurb: 'A hairline track with a bright sliding lead bar and a softer trailing tail that follows a beat behind. Dual-phase gradient motion for unknown-duration work.',
  hint: 'lead bar chased by a soft tail',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control.',
  recipe: 'The lead is a 46% bar travelling -100% to 117.4% of its own width (fully out at both ends); the 32% tail runs a slower 1.8s weave from -100% to 212.5% — keep those ratios if you resize either bar.',
  aria: 'role="status" + aria-label="Loading" on the figure; the track is aria-hidden="true"; reduced motion parks both bars as a static two-tone fill.'
};

const html = `
<div class="fx-ibar__fig" role="status" aria-label="Loading">
  <div class="fx-ibar__track" aria-hidden="true">
    <span class="fx-ibar__tail"></span>
    <span class="fx-ibar__lead"></span>
  </div>
</div>
`;

const css = `
.fx-ibar{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-ibar,.fx-ibar *,.fx-ibar *::before,.fx-ibar *::after{box-sizing:border-box}
.fx-ibar__fig{position:absolute;left:50%;top:50%;width:286px;height:90px;display:grid;place-items:center;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-ibar__track{position:relative;width:100%;height:10px;border-radius:999px;background:#1A212B;box-shadow:inset 0 0 0 1px #262E3A,inset 0 2px 4px rgba(3,6,9,.5);overflow:hidden}
.fx-ibar__lead{position:absolute;left:0;top:0;bottom:0;width:46%;border-radius:999px;background:linear-gradient(90deg,rgba(14,116,144,0) 0%,#0891B2 22%,#22D3EE 58%,#A5F3FC 100%);transform:translateX(-100%);animation:fx-ibar-lead 1.35s cubic-bezier(.45,.05,.5,.95) infinite;animation-duration:calc(1.35s * var(--fx-dur,1));will-change:transform}
.fx-ibar__tail{position:absolute;left:0;top:0;bottom:0;width:32%;border-radius:999px;background:linear-gradient(90deg,rgba(34,211,238,0) 0%,rgba(34,211,238,.5) 60%,rgba(52,211,153,.6) 100%);transform:translateX(-100%);animation:fx-ibar-tail 1.8s cubic-bezier(.45,.05,.5,.95) infinite;animation-duration:calc(1.8s * var(--fx-dur,1));animation-delay:calc(-.4s * var(--fx-dur,1));will-change:transform}
@keyframes fx-ibar-lead{0%{transform:translateX(-100%)}100%{transform:translateX(117.4%)}}
@keyframes fx-ibar-tail{0%{transform:translateX(-100%)}100%{transform:translateX(212.5%)}}
@media (prefers-reduced-motion:reduce){
  .fx-ibar__lead{animation:none !important;transform:translateX(28%)}
  .fx-ibar__tail{animation:none !important;transform:translateX(92%);opacity:.55}
}
`;

const twHtml = `
<div class="fx-ibar__fig absolute left-1/2 top-1/2 grid h-[90px] w-[286px] place-items-center" role="status" aria-label="Loading">
  <div class="fx-ibar__track relative block h-2.5 w-full overflow-hidden rounded-full" aria-hidden="true">
    <span class="fx-ibar__tail absolute inset-y-0 left-0 block w-[34%] rounded-full"></span>
    <span class="fx-ibar__lead absolute inset-y-0 left-0 block w-[44%] rounded-full"></span>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  root.setAttribute('data-state', 'sliding');
  return function () {
    root.removeAttribute('data-state');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ibar',
  componentName: 'IndeterminateBar'
});

export const mount = component.mount;
export const code = component.code;
export default component;
