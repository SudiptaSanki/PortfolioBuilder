import { define } from '../_kit.js';

/* 18 — Chasing squares
   Eight mini-squares hop clockwise around the perimeter of a 3 × 3 grid with
   the centre cell left as a faint track tile. Each square pops to 1.16× and
   full opacity for about a quarter second, then rests dim until the chase
   comes round again on a 1.6s lap. */

export const meta = {
  slug: 'chasing-squares',
  name: 'Chasing squares',
  family: 'Precision Readouts & Determinate Progress',
  use: 'Media transcoding & queue activity',
  pairing: 'A queue or transcoder working through several items — one square per corner cell reads as a set of tasks in sequence.',
  blurb: 'Eight squares chase clockwise around a 3 × 3 perimeter track, alternating cyan and mint, each popping to full size and brightness for a beat before handing off to its neighbour.',
  hint: 'clockwise lap around eight cells',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Processing"; pauses with the bench Pause control.',
  recipe: 'Delay per square is one eighth of the 1.6s lap, set per nth-child; grid-area values on the first eight children map DOM order to clockwise positions.',
  aria: 'role="status" + aria-label="Processing" on the figure; the grid is aria-hidden="true"; reduced motion keeps all eight squares evenly dim with the track cell visible.'
};

const html = `
<div class="fx-chase__fig" role="status" aria-label="Processing">
  <div class="fx-chase__grid" aria-hidden="true">
    <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
    <span class="fx-chase__center"></span>
  </div>
</div>
`;

const css = `
.fx-chase{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-chase,.fx-chase *,.fx-chase *::before,.fx-chase *::after{box-sizing:border-box}
.fx-chase__fig{position:absolute;left:50%;top:50%;width:170px;height:170px;display:grid;place-items:center;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-chase__grid{position:relative;display:grid;grid-template-columns:repeat(3,34px);grid-template-rows:repeat(3,34px);gap:10px}
.fx-chase__grid i{display:block;width:34px;height:34px;border-radius:9px;background:linear-gradient(135deg,#BAF7FF 0%,#22D3EE 52%,#0E7490 100%);box-shadow:0 0 14px rgba(34,211,238,.42);opacity:.24;transform:scale(.5);animation:fx-chase-hop 1.6s infinite;animation-duration:calc(1.6s * var(--fx-dur,1));will-change:transform,opacity}
.fx-chase__grid i:nth-child(1){grid-area:1 / 1}
.fx-chase__grid i:nth-child(2){grid-area:1 / 2;animation-delay:calc(.2s * var(--fx-dur,1))}
.fx-chase__grid i:nth-child(3){grid-area:1 / 3;animation-delay:calc(.4s * var(--fx-dur,1))}
.fx-chase__grid i:nth-child(4){grid-area:2 / 3;animation-delay:calc(.6s * var(--fx-dur,1))}
.fx-chase__grid i:nth-child(5){grid-area:3 / 3;animation-delay:calc(.8s * var(--fx-dur,1))}
.fx-chase__grid i:nth-child(6){grid-area:3 / 2;animation-delay:calc(1s * var(--fx-dur,1))}
.fx-chase__grid i:nth-child(7){grid-area:3 / 1;animation-delay:calc(1.2s * var(--fx-dur,1))}
.fx-chase__grid i:nth-child(8){grid-area:2 / 1;animation-delay:calc(1.4s * var(--fx-dur,1))}
.fx-chase__grid i:nth-child(even){background:linear-gradient(135deg,#D1FAE5 0%,#34D399 52%,#047857 100%);box-shadow:0 0 14px rgba(52,211,153,.42)}
.fx-chase__center{grid-area:2 / 2;display:block;width:34px;height:34px;border-radius:9px;border:1px dashed #2C3644;background:rgba(22,28,36,.7)}
@keyframes fx-chase-hop{
  0%{transform:scale(.5);opacity:.22;animation-timing-function:cubic-bezier(.3,0,.3,1)}
  8%{transform:scale(1.16);opacity:1}
  17%{transform:scale(1);opacity:1;animation-timing-function:cubic-bezier(.4,0,.5,1)}
  27%{transform:scale(.5);opacity:.22}
  100%{transform:scale(.5);opacity:.22}
}
@media (prefers-reduced-motion:reduce){
  .fx-chase__grid i{animation:none !important;transform:scale(.86);opacity:.42}
}
`;

const twHtml = `
<div class="fx-chase__fig absolute left-1/2 top-1/2 grid h-[170px] w-[170px] place-items-center" role="status" aria-label="Processing">
  <div class="fx-chase__grid relative grid grid-cols-3 grid-rows-3 gap-2.5" aria-hidden="true">
    <i class="block size-[34px] rounded-lg"></i><i class="block size-[34px] rounded-lg"></i><i class="block size-[34px] rounded-lg"></i><i class="block size-[34px] rounded-lg"></i><i class="block size-[34px] rounded-lg"></i><i class="block size-[34px] rounded-lg"></i><i class="block size-[34px] rounded-lg"></i><i class="block size-[34px] rounded-lg"></i>
    <span class="fx-chase__center block size-[34px] rounded-lg border border-dashed border-slate-700"></span>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  root.setAttribute('data-state', 'chasing');
  return function () {
    root.removeAttribute('data-state');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-chase',
  componentName: 'ChasingSquares'
});

export const mount = component.mount;
export const code = component.code;
export default component;
