import { define } from '../_kit.js';

/* 13 — Flipping square
   A tactile square tile tumbles in 3D on a perspective stage: it flips over
   X, holds, turns over Y, holds, and rolls through the last face, with
   brightness shading shifting between front and back faces and a floor shadow
   that tightens as the tile turns. */

export const meta = {
  slug: 'flipping-square',
  name: 'Flipping square',
  family: 'Grids, Trails & Kinetic Geometry',
  use: 'Upload & file-processing tile',
  pairing: 'A file or media tile while it uploads or processes — the flip gives one object a clear beginning and end per step.',
  blurb: 'A cyan tile tumbles across X and Y in perspective, holding briefly on each face while brightness drops on the shaded back and a floor shadow tightens beneath it.',
  hint: 'holds on each face as it tumbles',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Processing"; pauses with the bench Pause control.',
  recipe: 'The stage sets perspective: 700px; the four holds and turns live in fx-flipsq-tumble keyframes — adjust the 18/32/46/60/74/88% stops to change dwell time.',
  aria: 'role="status" + aria-label="Processing" on the figure; the scene is aria-hidden="true"; reduced motion rests the tile flat on its front.'
};

const html = `
<div class="fx-flipsq__fig" role="status" aria-label="Processing">
  <div class="fx-flipsq__scene" aria-hidden="true">
    <span class="fx-flipsq__tile"></span>
  </div>
  <span class="fx-flipsq__shadow" aria-hidden="true"></span>
</div>
`;

const css = `
.fx-flipsq{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-flipsq,.fx-flipsq *,.fx-flipsq *::before,.fx-flipsq *::after{box-sizing:border-box}
.fx-flipsq__fig{position:absolute;left:50%;top:50%;width:200px;height:210px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-flipsq__scene{position:absolute;inset:0 0 26px;display:grid;place-items:center;perspective:700px;perspective-origin:50% 46%}
.fx-flipsq__tile{position:relative;display:block;width:98px;height:98px;border-radius:18px;background:linear-gradient(135deg,#A5F3FC 0%,#22D3EE 32%,#0E7490 76%,#0A4E5E 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.42),0 16px 28px rgba(3,6,9,.5);animation:fx-flipsq-tumble 2.4s infinite;animation-duration:calc(2.4s * var(--fx-dur,1));will-change:transform,filter}
.fx-flipsq__tile::after{content:"";position:absolute;inset:15px;border-radius:9px;border:1.5px solid rgba(8,47,58,.42);background:linear-gradient(135deg,rgba(255,255,255,.24) 0%,rgba(255,255,255,0) 56%)}
.fx-flipsq__shadow{position:absolute;left:50%;bottom:14px;width:100px;height:14px;margin-left:-50px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(3,6,9,.68) 0%,rgba(3,6,9,.32) 48%,rgba(3,6,9,0) 74%);filter:blur(1.5px);animation:fx-flipsq-sh 2.4s infinite;animation-duration:calc(2.4s * var(--fx-dur,1))}
@keyframes fx-flipsq-tumble{
  0%{transform:rotateX(0deg) rotateY(0deg);filter:brightness(1);animation-timing-function:cubic-bezier(.55,.05,.2,1)}
  18%{transform:rotateX(0deg) rotateY(0deg);filter:brightness(1);animation-timing-function:cubic-bezier(.55,.05,.2,1)}
  32%{transform:rotateX(180deg) rotateY(0deg);filter:brightness(.68)}
  46%{transform:rotateX(180deg) rotateY(0deg);filter:brightness(.68);animation-timing-function:cubic-bezier(.55,.05,.2,1)}
  60%{transform:rotateX(180deg) rotateY(180deg);filter:brightness(.54)}
  74%{transform:rotateX(180deg) rotateY(180deg);filter:brightness(.54);animation-timing-function:cubic-bezier(.55,.05,.2,1)}
  88%{transform:rotateX(0deg) rotateY(180deg);filter:brightness(.8);animation-timing-function:cubic-bezier(.55,.05,.2,1)}
  100%{transform:rotateX(0deg) rotateY(360deg);filter:brightness(1)}
}
@keyframes fx-flipsq-sh{0%,18%{transform:scaleX(1);opacity:.82}32%,46%{transform:scaleX(.74);opacity:.55}60%,74%{transform:scaleX(1);opacity:.82}88%{transform:scaleX(.78);opacity:.6}100%{transform:scaleX(1);opacity:.82}}
@media (prefers-reduced-motion:reduce){
  .fx-flipsq__tile{animation:none !important;transform:none;filter:none}
  .fx-flipsq__shadow{animation:none !important;transform:scaleX(1);opacity:.82}
}
`;

const twHtml = `
<div class="fx-flipsq__fig absolute left-1/2 top-1/2 h-[210px] w-[200px]" role="status" aria-label="Processing">
  <div class="fx-flipsq__scene absolute inset-x-0 top-0 bottom-[26px] grid place-items-center" aria-hidden="true">
    <span class="fx-flipsq__tile relative block size-[98px] rounded-[18px]"></span>
  </div>
  <span class="fx-flipsq__shadow absolute bottom-3.5 left-1/2 block h-3.5 w-[100px] rounded-full" aria-hidden="true"></span>
</div>
`;

const twCss = css;

function setup(root) {
  root.setAttribute('data-state', 'flipping');
  return function () {
    root.removeAttribute('data-state');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-flipsq',
  componentName: 'FlippingSquare'
});

export const mount = component.mount;
export const code = component.code;
export default component;
