import { define } from '../_kit.js';

/* 07 — Orbit
   Two orbital paths around a glowing nucleus: a wide circular orbit carrying a
   cyan satellite clockwise and a tilted elliptical orbit carrying a mint
   satellite counter-clockwise, so the figure never repeats the same silhouette. */

export const meta = {
  slug: 'orbit',
  name: 'Orbit',
  family: 'Surfaces, Shapes & Fluid',
  use: 'AI & background-task thinking state',
  pairing: 'An assistant or background job that is "thinking": a dashboard tile, an AI panel header or an upload monitor.',
  blurb: 'A glowing nucleus with two satellites on different clocks — one on a wide circle, one on a tilted ellipse running the other way — so the silhouette keeps shifting.',
  hint: 'two orbits, opposite directions',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control.',
  recipe: 'Change ellipse width and height on .fx-orbit__p2 (196 × 78) and its start angle in fx-orbit-spin2 to retune the tilt.',
  aria: 'role="status" + aria-label="Loading" on the figure; orbit paths and satellites are aria-hidden="true"; reduced motion stops both orbits at their start angles.'
};

const html = `
<div class="fx-orbit__fig" role="status" aria-label="Loading">
  <span class="fx-orbit__halo" aria-hidden="true"></span>
  <span class="fx-orbit__core" aria-hidden="true"></span>
  <div class="fx-orbit__p1" aria-hidden="true">
    <span class="fx-orbit__sat fx-orbit__sat--1"></span>
  </div>
  <div class="fx-orbit__p2" aria-hidden="true">
    <span class="fx-orbit__sat fx-orbit__sat--2"></span>
  </div>
</div>
`;

const css = `
.fx-orbit{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-orbit,.fx-orbit *,.fx-orbit *::before,.fx-orbit *::after{box-sizing:border-box}
.fx-orbit__fig{position:absolute;left:50%;top:50%;width:236px;height:236px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-orbit__halo{position:absolute;left:50%;top:50%;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;background:radial-gradient(circle,rgba(34,211,238,.2) 0%,rgba(34,211,238,0) 68%);pointer-events:none}
.fx-orbit__core{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:radial-gradient(circle at 36% 32%,#E8FDFF 0%,#22D3EE 48%,#0E7490 100%);box-shadow:0 0 26px rgba(34,211,238,.55),inset -2px -3px 5px rgba(4,38,48,.5)}
.fx-orbit__p1{position:absolute;inset:13px;border-radius:50%;border:1px solid rgba(34,211,238,.24);animation:fx-orbit-spin1 3.2s linear infinite;animation-duration:calc(3.2s * var(--fx-dur,1));will-change:transform}
.fx-orbit__p2{position:absolute;left:50%;top:50%;width:198px;height:80px;margin:-40px 0 0 -99px;border-radius:50%;border:1px solid rgba(52,211,153,.32);transform:rotate(-22deg);animation:fx-orbit-spin2 2.3s linear infinite;animation-duration:calc(2.3s * var(--fx-dur,1));will-change:transform}
.fx-orbit__sat{position:absolute;left:50%;top:0;border-radius:50%}
.fx-orbit__sat--1{width:11px;height:11px;margin:-5.5px 0 0 -5.5px;background:radial-gradient(circle at 36% 32%,#E8FDFF,#22D3EE 60%,#0E7490 100%);box-shadow:0 0 14px rgba(34,211,238,.9)}
.fx-orbit__sat--2{width:9px;height:9px;margin:-4.5px 0 0 -4.5px;background:radial-gradient(circle at 36% 32%,#DCFCE7,#34D399 60%,#047857 100%);box-shadow:0 0 13px rgba(52,211,153,.9)}
@keyframes fx-orbit-spin1{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes fx-orbit-spin2{from{transform:rotate(338deg)}to{transform:rotate(-22deg)}}
@media (prefers-reduced-motion:reduce){
  .fx-orbit__p1{animation:none !important;transform:rotate(32deg)}
  .fx-orbit__p2{animation:none !important;transform:rotate(-22deg)}
}
`;

const twHtml = `
<div class="fx-orbit__fig absolute left-1/2 top-1/2 h-[236px] w-[236px]" role="status" aria-label="Loading">
  <span class="fx-orbit__halo absolute left-1/2 top-1/2 block size-[120px] rounded-full" aria-hidden="true"></span>
  <span class="fx-orbit__core absolute left-1/2 top-1/2 block size-[22px] rounded-full" aria-hidden="true"></span>
  <div class="fx-orbit__p1 absolute inset-[13px] rounded-full border border-cyan-400/25" aria-hidden="true">
    <span class="fx-orbit__sat fx-orbit__sat--1 absolute left-1/2 top-0 block size-[11px] rounded-full"></span>
  </div>
  <div class="fx-orbit__p2 absolute left-1/2 top-1/2 h-[80px] w-[198px] rounded-full border border-emerald-400/30" aria-hidden="true">
    <span class="fx-orbit__sat fx-orbit__sat--2 absolute left-1/2 top-0 block size-[9px] rounded-full"></span>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  root.setAttribute('data-state', 'orbiting');
  return function () {
    root.removeAttribute('data-state');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-orbit',
  componentName: 'Orbit'
});

export const mount = component.mount;
export const code = component.code;
export default component;
