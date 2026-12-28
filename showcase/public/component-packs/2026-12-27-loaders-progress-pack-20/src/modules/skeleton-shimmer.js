import { define } from '../_kit.js';

/* 06 — Skeleton shimmer
   A realistic content-card skeleton — avatar, heading, two text lines and a
   media block — with a soft diagonal light sheen sweeping across the whole
   card on a 1.9s cycle while the blocks breathe gently behind it. */

export const meta = {
  slug: 'skeleton-shimmer',
  name: 'Skeleton shimmer',
  family: 'Surfaces, Shapes & Fluid',
  use: 'Content card placeholder while data loads',
  pairing: 'Card feeds, article lists and profile headers: hold the layout with real proportions while the first request returns.',
  blurb: 'A content-card wireframe — avatar, heading, two copy lines and a media block — with a diagonal soft-light sheen sweeping across every surface on a 1.9s pass.',
  hint: 'diagonal sheen sweeps the card every 1.9s',
  keyboard: 'No focusable controls — decorative status. role="status" with aria-label "Loading content"; pauses with the bench Pause control.',
  recipe: 'Swap the block widths and heights on the .fx-skels__line modifiers to mirror your real card; the sheen layer is the card ::after gradient.',
  aria: 'role="status" + aria-label="Loading content" on the figure; the skeleton blocks are aria-hidden="true"; reduced motion removes both sheen and breathe.'
};

const html = `
<div class="fx-skels__fig" role="status" aria-label="Loading content">
  <div class="fx-skels__card" aria-hidden="true">
    <div class="fx-skels__top">
      <span class="fx-skels__avatar"></span>
      <div class="fx-skels__meta">
        <span class="fx-skels__line fx-skels__line--title"></span>
        <span class="fx-skels__line fx-skels__line--sub"></span>
      </div>
    </div>
    <span class="fx-skels__line fx-skels__line--full"></span>
    <span class="fx-skels__line fx-skels__line--mid"></span>
    <span class="fx-skels__media"></span>
  </div>
</div>
`;

const css = `
.fx-skels{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;background:radial-gradient(92% 92% at 50% 42%,#151B22 0%,#0F1216 74%);color:#E6EDF3;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.fx-skels,.fx-skels *,.fx-skels *::before,.fx-skels *::after{box-sizing:border-box}
.fx-skels__fig{position:absolute;left:50%;top:50%;width:282px;height:238px;transform:translate(-50%,-50%) scale(var(--fx-scale,1));transform-origin:50% 50%}
.fx-skels__card{position:relative;display:flex;flex-direction:column;gap:12px;width:100%;height:100%;padding:16px;border-radius:16px;background:#161B22;border:1px solid #262E3A;overflow:hidden;box-shadow:0 18px 36px rgba(3,6,9,.45)}
.fx-skels__card::after{content:"";position:absolute;inset:-40% -60%;pointer-events:none;background:linear-gradient(105deg,rgba(214,236,250,0) 36%,rgba(214,236,250,.1) 46%,rgba(214,236,250,.22) 50%,rgba(214,236,250,.1) 54%,rgba(214,236,250,0) 64%);transform:translateX(-72%);animation:fx-skels-sheen 1.9s cubic-bezier(.4,0,.25,1) infinite;animation-duration:calc(1.9s * var(--fx-dur,1));will-change:transform}
.fx-skels__top{display:flex;align-items:center;gap:12px}
.fx-skels__avatar{display:block;width:46px;height:46px;flex:none;border-radius:50%;background:#232C38;box-shadow:inset 0 0 0 1px rgba(38,46,58,.8)}
.fx-skels__meta{display:flex;flex-direction:column;gap:8px;flex:1;min-width:0}
.fx-skels__line{display:block;height:10px;border-radius:6px;background:#232C38}
.fx-skels__line--title{width:64%;height:13px;background:#2A3543}
.fx-skels__line--sub{width:42%}
.fx-skels__line--full{width:100%}
.fx-skels__line--mid{width:74%}
.fx-skels__media{display:block;flex:1;min-height:76px;border-radius:10px;background:linear-gradient(135deg,#1D2632 0%,#232E3B 55%,#1B232F 100%);box-shadow:inset 0 0 0 1px rgba(38,46,58,.7)}
.fx-skels__avatar,.fx-skels__line,.fx-skels__media{animation:fx-skels-breathe 2.6s ease-in-out infinite;animation-duration:calc(2.6s * var(--fx-dur,1))}
@keyframes fx-skels-sheen{0%{transform:translateX(-72%)}100%{transform:translateX(72%)}}
@keyframes fx-skels-breathe{0%,100%{opacity:1}50%{opacity:.72}}
@media (prefers-reduced-motion:reduce){
  .fx-skels__card::after{animation:none !important;display:none}
  .fx-skels__avatar,.fx-skels__line,.fx-skels__media{animation:none !important;opacity:1}
}
`;

const twHtml = `
<div class="fx-skels__fig absolute left-1/2 top-1/2 h-[238px] w-[282px]" role="status" aria-label="Loading content">
  <div class="fx-skels__card relative flex h-full w-full flex-col gap-3 overflow-hidden rounded-2xl p-4" aria-hidden="true">
    <div class="fx-skels__top flex items-center gap-3">
      <span class="fx-skels__avatar block size-[46px] shrink-0 rounded-full"></span>
      <div class="fx-skels__meta flex min-w-0 flex-1 flex-col gap-2">
        <span class="fx-skels__line fx-skels__line--title block h-[13px] w-[64%] rounded-md"></span>
        <span class="fx-skels__line fx-skels__line--sub block h-2.5 w-[42%] rounded-md"></span>
      </div>
    </div>
    <span class="fx-skels__line fx-skels__line--full block h-2.5 w-full rounded-md"></span>
    <span class="fx-skels__line fx-skels__line--mid block h-2.5 w-[74%] rounded-md"></span>
    <span class="fx-skels__media block min-h-[76px] flex-1 rounded-[10px]"></span>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  root.setAttribute('data-state', 'loading');
  return function () {
    root.removeAttribute('data-state');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-skels',
  componentName: 'SkeletonShimmer'
});

export const mount = component.mount;
export const code = component.code;
export default component;
