import { define } from '../_kit.js';

/* 08 — Equalizer bars
   Five vertical bars pumping on staggered durations between 22% and 100% of
   their height above a hairline baseline. Pure CSS visual rhythm — the bars
   are decorative motion for a processing state, nothing more. */

export const meta = {
  slug: 'equalizer-bars',
  name: 'Equalizer bars',
  family: 'Surfaces, Shapes & Fluid',
  use: 'Processing & rendering activity indicator',
  pairing: 'Video timeline rendering, 3D baking, AI generation steps, or any job where "working through it" should read as an ongoing process.',
  blurb: 'Five bars rise and fall on staggered clocks between a fifth and full height above a hairline baseline. Pure CSS rhythm for a job in progress — no media hooks at all.',
  hint: 'staggered heights, five bars',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Processing"; pauses with the bench Pause control.',
  recipe: 'Bars are flex children of equal width (22px); tune each bar’s speed and offset through the nth-child duration and delay pair in the CSS.',
  aria: 'role="status" + aria-label="Processing" on the figure; bars are aria-hidden="true"; reduced motion leaves five fixed, staggered bars.'
};

const html = `
<div class="fx-eqbars__fig" role="status" aria-label="Processing">
  <div class="fx-eqbars__bars" aria-hidden="true">
    <i></i>
    <i></i>
    <i></i>
    <i></i>
    <i></i>
  </div>
  <span class="fx-eqbars__base" aria-hidden="true"></span>
</div>
`;

const css = `
.fx-eqbars{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-eqbars,.fx-eqbars *,.fx-eqbars *::before,.fx-eqbars *::after{box-sizing:border-box}
.fx-eqbars__fig{position:absolute;left:50%;top:50%;width:220px;height:180px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-eqbars__bars{position:absolute;left:50%;bottom:44px;transform:translateX(-50%);display:flex;align-items:flex-end;gap:12px;height:120px}
.fx-eqbars__bars i{display:block;width:22px;height:100%;border-radius:8px;background:linear-gradient(180deg,#A5F3FC 0%,#22D3EE 42%,#0E7490 100%);box-shadow:0 0 14px rgba(34,211,238,.22);transform-origin:50% 100%;animation:fx-eqbars-pump 1s ease-in-out infinite;animation-duration:calc(1s * var(--fx-dur,1));will-change:transform}
.fx-eqbars__bars i:nth-child(2){background:linear-gradient(180deg,#D1FAE5 0%,#34D399 42%,#047857 100%);box-shadow:0 0 14px rgba(52,211,153,.22);animation-duration:calc(1.18s * var(--fx-dur,1));animation-delay:calc(-.24s * var(--fx-dur,1))}
.fx-eqbars__bars i:nth-child(3){background:linear-gradient(180deg,#CFFAFE 0%,#67E8F9 44%,#0E7490 100%);animation-duration:calc(.86s * var(--fx-dur,1));animation-delay:calc(-.1s * var(--fx-dur,1))}
.fx-eqbars__bars i:nth-child(4){animation-duration:calc(1.26s * var(--fx-dur,1));animation-delay:calc(-.42s * var(--fx-dur,1))}
.fx-eqbars__bars i:nth-child(5){background:linear-gradient(180deg,#D1FAE5 0%,#34D399 42%,#047857 100%);animation-duration:calc(.94s * var(--fx-dur,1));animation-delay:calc(-.56s * var(--fx-dur,1))}
.fx-eqbars__base{position:absolute;left:24px;right:24px;bottom:36px;height:1px;background:linear-gradient(90deg,rgba(38,46,58,0),#2E3947 18%,#2E3947 82%,rgba(38,46,58,0))}
@keyframes fx-eqbars-pump{0%,100%{transform:scaleY(.24)}22%{transform:scaleY(.9)}44%{transform:scaleY(.42)}68%{transform:scaleY(1)}84%{transform:scaleY(.56)}}
@media (prefers-reduced-motion:reduce){
  .fx-eqbars__bars i{animation:none !important;transform:scaleY(.5)}
  .fx-eqbars__bars i:nth-child(2){transform:scaleY(.82)}
  .fx-eqbars__bars i:nth-child(3){transform:scaleY(.38)}
  .fx-eqbars__bars i:nth-child(4){transform:scaleY(.94)}
  .fx-eqbars__bars i:nth-child(5){transform:scaleY(.64)}
}
`;

const twHtml = `
<div class="fx-eqbars__fig absolute left-1/2 top-1/2 h-[180px] w-[220px]" role="status" aria-label="Processing">
  <div class="fx-eqbars__bars absolute bottom-11 left-1/2 flex h-[120px] items-end gap-3" aria-hidden="true">
    <i class="block h-full w-[22px] rounded-lg"></i>
    <i class="block h-full w-[22px] rounded-lg"></i>
    <i class="block h-full w-[22px] rounded-lg"></i>
    <i class="block h-full w-[22px] rounded-lg"></i>
    <i class="block h-full w-[22px] rounded-lg"></i>
  </div>
  <span class="fx-eqbars__base absolute bottom-9 left-6 right-6 block h-px" aria-hidden="true"></span>
</div>
`;

const twCss = css;

function setup(root) {
  root.setAttribute('data-state', 'active');
  return function () {
    root.removeAttribute('data-state');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-eqbars',
  componentName: 'EqualizerBars'
});

export const mount = component.mount;
export const code = component.code;
export default component;
