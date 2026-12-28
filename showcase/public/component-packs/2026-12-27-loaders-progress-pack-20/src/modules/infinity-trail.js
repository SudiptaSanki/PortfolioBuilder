import { define } from '../_kit.js';

/* 12 — Infinity trail
   A glowing comet head races around a figure-eight SVG track with eight
   smaller, fainter dots trailing behind it on the same motion path. Uses CSS
   offset-path so the whole trail is GPU-composited and loops on a 2.7s clock. */

export const meta = {
  slug: 'infinity-trail',
  name: 'Infinity trail',
  family: 'Grids, Trails & Kinetic Geometry',
  use: 'Long-running sync & continuous-transfer loader',
  pairing: 'A sync, backup or upload that genuinely loops — continuous transfer, polling or streaming where a finite bar would be dishonest.',
  blurb: 'A bright comet head runs a figure-eight SVG path with eight fading trail dots behind it on the same CSS offset-path. The track sits underneath as a hairline guide.',
  hint: 'comet + eight-dot tail on a figure-eight',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Syncing"; pauses with the bench Pause control.',
  recipe: 'The path is the single d value shared by the track SVG and the CSS offset-path; reshape the d once in both places and the comet follows. Trail spacing is the -0.06s delay step.',
  aria: 'role="status" + aria-label="Syncing" on the figure; the track and trail are aria-hidden="true"; reduced motion leaves one glowing dot at the start of the path.'
};

const PATH = 'M145 95 C145 52 100 40 72 56 C40 75 40 115 72 134 C100 150 145 138 145 95 C145 52 190 40 218 56 C250 75 250 115 218 134 C190 150 145 138 145 95 Z';

const html = `
<div class="fx-infinity__fig" role="status" aria-label="Syncing">
  <svg class="fx-infinity__svg" viewBox="0 0 290 190" width="290" height="190" aria-hidden="true" focusable="false">
    <path class="fx-infinity__glow" d="${PATH}" fill="none" stroke="#22D3EE" stroke-opacity="0.13" stroke-width="7" stroke-linecap="round"/>
    <path class="fx-infinity__track" d="${PATH}" fill="none" stroke="#2A3442" stroke-width="2" stroke-linecap="round"/>
  </svg>
  <i class="fx-infinity__dot" aria-hidden="true"></i>
  <i class="fx-infinity__dot" aria-hidden="true"></i>
  <i class="fx-infinity__dot" aria-hidden="true"></i>
  <i class="fx-infinity__dot" aria-hidden="true"></i>
  <i class="fx-infinity__dot" aria-hidden="true"></i>
  <i class="fx-infinity__dot" aria-hidden="true"></i>
  <i class="fx-infinity__dot" aria-hidden="true"></i>
  <i class="fx-infinity__dot" aria-hidden="true"></i>
  <i class="fx-infinity__dot" aria-hidden="true"></i>
</div>
`;

const css = `
.fx-infinity{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-infinity,.fx-infinity *,.fx-infinity *::before,.fx-infinity *::after{box-sizing:border-box}
.fx-infinity__fig{position:absolute;left:50%;top:50%;width:290px;height:190px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-infinity__svg{position:absolute;inset:0;display:block;width:100%;height:100%;overflow:visible}
.fx-infinity__dot{position:absolute;left:0;top:0;display:block;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 36% 32%,#F0FEFF 0%,#A5F3FC 34%,#22D3EE 72%,#0E7490 100%);box-shadow:0 0 16px 2px rgba(34,211,238,.8);offset-path:path("${PATH}");offset-rotate:0deg;offset-distance:0%;animation:fx-infinity-run 2.7s linear infinite;animation-duration:calc(2.7s * var(--fx-dur,1));animation-delay:calc(var(--k,0) * -.06s * var(--fx-dur,1));will-change:transform}
.fx-infinity__dot:nth-of-type(1){z-index:2;--k:0}
.fx-infinity__dot:nth-of-type(2){width:12px;height:12px;--k:1;background:#67E8F9;opacity:.86;box-shadow:0 0 10px rgba(34,211,238,.5)}
.fx-infinity__dot:nth-of-type(3){width:11px;height:11px;--k:2;background:#22D3EE;opacity:.7;box-shadow:0 0 8px rgba(34,211,238,.35)}
.fx-infinity__dot:nth-of-type(4){width:10px;height:10px;--k:3;background:#22D3EE;opacity:.55;box-shadow:none}
.fx-infinity__dot:nth-of-type(5){width:9px;height:9px;--k:4;background:#22D3EE;opacity:.42;box-shadow:none}
.fx-infinity__dot:nth-of-type(6){width:8px;height:8px;--k:5;background:#34D399;opacity:.34;box-shadow:none}
.fx-infinity__dot:nth-of-type(7){width:7px;height:7px;--k:6;background:#34D399;opacity:.26;box-shadow:none}
.fx-infinity__dot:nth-of-type(8){width:6px;height:6px;--k:7;background:#34D399;opacity:.18;box-shadow:none}
.fx-infinity__dot:nth-of-type(9){width:5px;height:5px;--k:8;background:#34D399;opacity:.11;box-shadow:none}
@keyframes fx-infinity-run{from{offset-distance:0%}to{offset-distance:100%}}
@media (prefers-reduced-motion:reduce){
  .fx-infinity__dot{animation:none !important;offset-distance:0%}
  .fx-infinity__dot:nth-of-type(n+4){display:none}
}
`;

const twHtml = `
<div class="fx-infinity__fig absolute left-1/2 top-1/2 h-[190px] w-[290px]" role="status" aria-label="Syncing">
  <svg class="fx-infinity__svg absolute inset-0 block h-full w-full" viewBox="0 0 290 190" width="290" height="190" aria-hidden="true" focusable="false">
    <path class="fx-infinity__glow" d="${PATH}" fill="none" stroke="#22D3EE" stroke-opacity="0.13" stroke-width="7" stroke-linecap="round"/>
    <path class="fx-infinity__track" d="${PATH}" fill="none" stroke="#2A3442" stroke-width="2" stroke-linecap="round"/>
  </svg>
  <i class="fx-infinity__dot absolute left-0 top-0 block rounded-full" aria-hidden="true"></i>
  <i class="fx-infinity__dot absolute left-0 top-0 block rounded-full" aria-hidden="true"></i>
  <i class="fx-infinity__dot absolute left-0 top-0 block rounded-full" aria-hidden="true"></i>
  <i class="fx-infinity__dot absolute left-0 top-0 block rounded-full" aria-hidden="true"></i>
  <i class="fx-infinity__dot absolute left-0 top-0 block rounded-full" aria-hidden="true"></i>
  <i class="fx-infinity__dot absolute left-0 top-0 block rounded-full" aria-hidden="true"></i>
  <i class="fx-infinity__dot absolute left-0 top-0 block rounded-full" aria-hidden="true"></i>
  <i class="fx-infinity__dot absolute left-0 top-0 block rounded-full" aria-hidden="true"></i>
  <i class="fx-infinity__dot absolute left-0 top-0 block rounded-full" aria-hidden="true"></i>
</div>
`;

const twCss = css;

function setup(root) {
  root.setAttribute('data-state', 'running');
  return function () {
    root.removeAttribute('data-state');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-infinity',
  componentName: 'InfinityTrail'
});

export const mount = component.mount;
export const code = component.code;
export default component;
