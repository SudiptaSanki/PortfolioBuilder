import { define } from '../_kit.js';

/* 01 — Bouncing ball
   A glossy sphere drops under gravity-eased timing, squashes on impact and
   rebounds while its floor shadow tightens and releases in step. Pure CSS
   keyframes: the fall accelerates, the rise decelerates, the contact frames
   carry the squash-and-stretch. */

export const meta = {
  slug: 'bouncing-ball',
  name: 'Bouncing ball',
  family: 'Core Spinners & Pulses',
  use: 'Pull-to-refresh & sync status',
  pairing: 'Sits under a pull-to-refresh gesture or inside a "Syncing…" card while the next page of items loads.',
  blurb: 'A glossy sphere drops under eased gravity, squashes on impact with a matching floor shadow, then rebounds. Two synced keyframe tracks carry the weight.',
  hint: 'watch the squash frame on landing',
  keyboard: 'No focusable controls — decorative status. Exposes role="status" with aria-label "Loading"; pauses with the bench Pause control.',
  recipe: 'Retune weight via the 1.05s duration and the translateY(-148px) apex in the keyframes; recolour the ball through its radial-gradient stops.',
  aria: 'role="status" + aria-label="Loading" on the figure; inner shapes are aria-hidden="true"; reduced motion parks the ball on the floor.'
};

const html = `
<div class="fx-bball__fig" role="status" aria-label="Loading">
  <span class="fx-bball__ball" aria-hidden="true"></span>
  <span class="fx-bball__shadow" aria-hidden="true"></span>
  <span class="fx-bball__floor" aria-hidden="true"></span>
</div>
`;

const css = `
.fx-bball{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-bball,.fx-bball *,.fx-bball *::before,.fx-bball *::after{box-sizing:border-box}
.fx-bball__fig{position:absolute;left:50%;top:50%;width:250px;height:240px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-bball__floor{position:absolute;left:22px;right:22px;bottom:32px;height:1px;background:linear-gradient(90deg,rgba(38,46,58,0) 0%,#2B3543 16%,#2B3543 84%,rgba(38,46,58,0) 100%)}
.fx-bball__shadow{position:absolute;left:50%;bottom:26px;width:96px;height:18px;margin-left:-48px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(3,6,9,.72) 0%,rgba(3,6,9,.42) 46%,rgba(3,6,9,0) 72%);filter:blur(1px);transform-origin:50% 50%;animation:fx-bball-sh 1.05s infinite;animation-duration:calc(1.05s * var(--fx-dur,1));will-change:transform,opacity}
.fx-bball__ball{position:absolute;left:50%;bottom:36px;width:60px;height:60px;margin-left:-30px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#E4FDFF 0%,#7DEEFA 20%,#22D3EE 48%,#0E7490 82%,#0B5060 100%);box-shadow:inset -7px -9px 14px rgba(4,38,48,.55),inset 4px 5px 8px rgba(214,251,255,.22),0 0 24px rgba(34,211,238,.28);transform-origin:50% 100%;animation:fx-bball-bounce 1.05s infinite;animation-duration:calc(1.05s * var(--fx-dur,1));will-change:transform}
@keyframes fx-bball-bounce{
  0%{transform:translateY(-148px) scale(1,1);animation-timing-function:cubic-bezier(.5,.04,.82,.52)}
  43%{transform:translateY(0) scale(.98,1.05);animation-timing-function:cubic-bezier(.2,.5,.4,1)}
  48%{transform:translateY(0) scale(1.27,.7);animation-timing-function:cubic-bezier(.25,.55,.45,1)}
  56%{transform:translateY(-8px) scale(.88,1.16);animation-timing-function:cubic-bezier(.14,.58,.3,1)}
  100%{transform:translateY(-148px) scale(1,1)}
}
@keyframes fx-bball-sh{
  0%{transform:scale(.48);opacity:.32;animation-timing-function:cubic-bezier(.5,.04,.82,.52)}
  43%{transform:scale(1);opacity:.86}
  48%{transform:scale(1.1);opacity:.92;animation-timing-function:cubic-bezier(.14,.58,.3,1)}
  56%{transform:scale(.64);opacity:.4}
  100%{transform:scale(.48);opacity:.32}
}
@media (prefers-reduced-motion:reduce){
  .fx-bball__ball{animation:none !important;transform:none}
  .fx-bball__shadow{animation:none !important;transform:scale(1);opacity:.84}
}
`;

const twHtml = `
<div class="fx-bball__fig absolute left-1/2 top-1/2 h-[240px] w-[250px]" role="status" aria-label="Loading">
  <span class="fx-bball__ball absolute left-1/2 block size-[60px] rounded-full" aria-hidden="true"></span>
  <span class="fx-bball__shadow absolute bottom-[26px] left-1/2 block h-[18px] w-[96px] rounded-full" aria-hidden="true"></span>
  <span class="fx-bball__floor absolute bottom-[32px] left-[22px] right-[22px] block h-px" aria-hidden="true"></span>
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
  rootClass: 'fx-bball',
  componentName: 'BouncingBall'
});

export const mount = component.mount;
export const code = component.code;
export default component;
