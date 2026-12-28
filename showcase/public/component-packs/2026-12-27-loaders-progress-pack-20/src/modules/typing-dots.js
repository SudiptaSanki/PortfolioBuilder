import { define } from '../_kit.js';

/* 15 — Typing dots
   A chat-bubble typing indicator: a rounded pill shell with a soft corner and
   a small tail, holding three dots that rise and brighten in sequence on a
   1.2s cycle, staggered by 0.16s. */

export const meta = {
  slug: 'typing-dots',
  name: 'Typing dots',
  family: 'Grids, Trails & Kinetic Geometry',
  use: 'Chat & messaging reply indicator',
  pairing: 'The "someone is typing" bubble under a message thread, or an assistant response that is still composing.',
  blurb: 'A chat bubble with a soft tail holding three dots that lift and brighten in turn on a 1.2s clock. The familiar typing cue, drawn with crisp cyan and mint highlights.',
  hint: 'dots rise in 0.16s steps',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Typing"; pauses with the bench Pause control.',
  recipe: 'Dot rise is translateY(-9px) inside fx-typing-hop; stagger delays live on nth-child(2) and nth-child(3); the bubble shell and tail are pure CSS.',
  aria: 'role="status" + aria-label="Typing" on the figure; the bubble is aria-hidden="true"; reduced motion holds the brightest dot lit.'
};

const html = `
<div class="fx-typing__fig" role="status" aria-label="Typing">
  <div class="fx-typing__bubble" aria-hidden="true">
    <i></i>
    <i></i>
    <i></i>
  </div>
</div>
`;

const css = `
.fx-typing{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-typing,.fx-typing *,.fx-typing *::before,.fx-typing *::after{box-sizing:border-box}
.fx-typing__fig{position:absolute;left:50%;top:50%;width:200px;height:120px;display:grid;place-items:center;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-typing__bubble{position:relative;display:inline-flex;align-items:center;gap:10px;padding:17px 24px 18px;border-radius:24px 24px 24px 8px;background:linear-gradient(180deg,#1C242E 0%,#161D26 100%);border:1px solid #2B3543;box-shadow:0 14px 28px rgba(3,6,9,.5),inset 0 1px 0 rgba(255,255,255,.05)}
.fx-typing__bubble::after{content:"";position:absolute;left:14px;bottom:-9px;width:13px;height:10px;background:#151C25;clip-path:polygon(0 0,100% 0,0 100%)}
.fx-typing__bubble i{display:block;width:10px;height:10px;border-radius:50%;background:#67E8F9;box-shadow:0 0 10px rgba(34,211,238,.4);animation:fx-typing-hop 1.2s infinite;animation-duration:calc(1.2s * var(--fx-dur,1));will-change:transform,opacity}
.fx-typing__bubble i:nth-child(2){background:#22D3EE;animation-delay:calc(.16s * var(--fx-dur,1))}
.fx-typing__bubble i:nth-child(3){background:#34D399;animation-delay:calc(.32s * var(--fx-dur,1));box-shadow:0 0 10px rgba(52,211,153,.4)}
@keyframes fx-typing-hop{
  0%,60%,100%{transform:translateY(0);opacity:.44;animation-timing-function:cubic-bezier(.35,0,.4,1)}
  30%{transform:translateY(-9px);opacity:1}
}
@media (prefers-reduced-motion:reduce){
  .fx-typing__bubble i{animation:none !important;transform:none;opacity:.45}
  .fx-typing__bubble i:nth-child(2){opacity:1}
}
`;

const twHtml = `
<div class="fx-typing__fig absolute left-1/2 top-1/2 grid h-[120px] w-[200px] place-items-center" role="status" aria-label="Typing">
  <div class="fx-typing__bubble relative inline-flex items-center gap-2.5 rounded-[24px] rounded-bl-lg px-6 py-4" aria-hidden="true">
    <i class="block size-2.5 rounded-full bg-cyan-300"></i>
    <i class="block size-2.5 rounded-full bg-cyan-400"></i>
    <i class="block size-2.5 rounded-full bg-emerald-400"></i>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  root.setAttribute('data-state', 'typing');
  return function () {
    root.removeAttribute('data-state');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-typing',
  componentName: 'TypingDots'
});

export const mount = component.mount;
export const code = component.code;
export default component;
