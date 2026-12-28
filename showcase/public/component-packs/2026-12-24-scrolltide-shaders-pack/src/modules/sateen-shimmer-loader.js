import { define } from '../_kit.js';

/* 22 — Sateen shimmer loader
   A quiet skeleton loader with a diagonal silk sheen: a narrow, soft
   highlight band skewed across a deep slate card, sliding on a linear
   loop. Load resolves the skeleton into real content with a short blur
   and lift; Reset returns the bones. Shimmer toggles the sheen without
   touching the loading state. */

export const meta = {
  slug: 'sateen-shimmer-loader',
  name: 'Sateen shimmer loader',
  group: 'Surface & Signature Controls',
  blurb: 'An ultra-refined skeleton loader with a diagonal silk sheen — a narrow skewed band of soft light sliding across deep slate bones on a linear loop. Load resolves the bones into real content with a short lift and fade, Reset brings them back, and Shimmer toggles the sheen independently. Reduced motion shows a still sheen.',
  hint: 'press Load content to resolve the skeleton · Shimmer toggles the silk band · Reset brings the bones back'
};

const html = `
<div class="fx-ssl__inner" data-root>
  <div class="fx-ssl__hud">
    <span class="fx-ssl__tag"><i aria-hidden="true"></i>SATEEN · SHIMMER LOADER</span>
    <span class="fx-ssl__read" data-read>STATE LOADING · SHIMMER ON</span>
  </div>

  <div class="fx-ssl__center">
    <div class="fx-ssl__card" data-card data-state="loading" aria-busy="true">
      <div class="fx-ssl__skel" aria-hidden="true">
        <span class="fx-ssl__bone fx-ssl__avatar"></span>
        <span class="fx-ssl__bone fx-ssl__line fx-ssl__line--l1"></span>
        <span class="fx-ssl__bone fx-ssl__line fx-ssl__line--l2"></span>
        <span class="fx-ssl__bone fx-ssl__line fx-ssl__line--l3"></span>
        <span class="fx-ssl__bone fx-ssl__media"></span>
        <span class="fx-ssl__sheen"></span>
      </div>
      <div class="fx-ssl__real" data-real aria-hidden="true">
        <span class="fx-ssl__mono">ST</span>
        <p class="fx-ssl__name">Sable Tide</p>
        <p class="fx-ssl__copy">Studio notes · 12 min read</p>
        <p class="fx-ssl__copy fx-ssl__copy--dim">A quiet look at how the winter glaze cracked on the second firing, and why we kept it anyway.</p>
        <span class="fx-ssl__pill">LOADED · 24 DEC</span>
      </div>
    </div>

    <div class="fx-ssl__row">
      <button class="fx-ssl__btn fx-ssl__btn--load" type="button" data-load>Load content</button>
      <button class="fx-ssl__btn" type="button" data-shimmer aria-pressed="true">Shimmer</button>
    </div>
  </div>

  <p class="fx-ssl__hint">SHEEN = 46% WIDE, SKEW −14°, 2.2 S LINEAR LOOP · CROSS-FADE 0.35 S</p>
</div>
`;

const css = `
.fx-ssl{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-ssl,.fx-ssl *,.fx-ssl *::before,.fx-ssl *::after{box-sizing:border-box}
.fx-ssl__inner{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;background:radial-gradient(80% 70% at 50% 34%,#111A24 0%,#080B10 58%,#050608 100%)}
.fx-ssl__hud{position:absolute;left:14px;right:14px;top:13px;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-ssl__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.34);background:rgba(8,9,12,.66);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap}
.fx-ssl__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-ssl__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-ssl__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:16px;width:100%;padding:48px 16px 32px}
.fx-ssl__card{position:relative;width:min(88%,340px);height:236px;border-radius:24px;border:1px solid rgba(244,244,241,.16);background:linear-gradient(165deg,#141B25 0%,#0C1118 58%,#080B10 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 22px 46px rgba(0,0,0,.5);overflow:hidden}
.fx-ssl__skel{position:absolute;inset:0;padding:20px;transition:opacity .35s,filter .35s}
.fx-ssl__card[data-state="loaded"] .fx-ssl__skel{opacity:0;filter:blur(4px);pointer-events:none}
.fx-ssl__bone{display:block;background:linear-gradient(180deg,#202B3A 0%,#18202C 100%);border-radius:10px;box-shadow:inset 0 1px 0 rgba(255,255,255,.05)}
.fx-ssl__avatar{width:52px;height:52px;border-radius:50%;margin-bottom:16px;background:linear-gradient(160deg,#1F2A39,#18202B)}
.fx-ssl__line{height:13px;margin-bottom:10px}
.fx-ssl__line--l1{width:62%;border-radius:999px}
.fx-ssl__line--l2{width:44%;border-radius:999px}
.fx-ssl__line--l3{width:74%;height:10px;border-radius:999px;margin-bottom:16px}
.fx-ssl__media{width:100%;height:58px;border-radius:14px}
.fx-ssl__sheen{position:absolute;top:-30%;bottom:-30%;left:0;width:46%;pointer-events:none;background:linear-gradient(100deg,rgba(244,244,241,0) 0%,rgba(244,244,241,.08) 26%,rgba(244,244,241,.24) 48%,rgba(34,211,238,.14) 56%,rgba(244,244,241,.06) 70%,rgba(244,244,241,0) 100%);transform:translateX(-160%) skewX(-14deg);filter:blur(3px);animation:fx-ssl-sheen 2.2s linear infinite;will-change:transform}
@keyframes fx-ssl-sheen{
  0%{transform:translateX(-160%) skewX(-14deg)}
  100%{transform:translateX(340%) skewX(-14deg)}
}
.fx-ssl__card[data-shimmer="off"] .fx-ssl__sheen{animation:none;opacity:0}
.fx-ssl__card[data-state="loaded"] .fx-ssl__sheen{animation:none;opacity:0}
.fx-ssl__real{position:absolute;inset:0;padding:20px;opacity:0;transform:translateY(8px);transition:opacity .35s cubic-bezier(.2,.9,.3,1),transform .45s cubic-bezier(.2,1.2,.3,1);pointer-events:none}
.fx-ssl__card[data-state="loaded"] .fx-ssl__real{opacity:1;transform:none}
.fx-ssl__mono{display:grid;place-items:center;width:52px;height:52px;margin-bottom:14px;border-radius:50%;background:linear-gradient(160deg,#22D3EE,#0E7490);color:#04151A;font-weight:700;font-size:16px;letter-spacing:-.02em;box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 8px 18px rgba(34,211,238,.22)}
.fx-ssl__name{margin:0 0 4px;font-size:20px;font-weight:700;letter-spacing:-.04em;line-height:1.1;color:#F4F4F1}
.fx-ssl__copy{margin:0 0 8px;font-size:12px;line-height:1.5;color:#B7BFCC}
.fx-ssl__copy--dim{color:#8C97A8;max-width:34ch;text-wrap:pretty}
.fx-ssl__pill{display:inline-block;padding:4px 9px;border-radius:999px;border:1px solid rgba(245,158,11,.4);background:rgba(46,32,10,.6);color:#FCD34D;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em}
.fx-ssl__row{display:flex;align-items:center;gap:8px}
.fx-ssl__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid rgba(244,244,241,.22);background:rgba(12,16,22,.84);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s}
.fx-ssl__btn--load{border-color:rgba(34,211,238,.5);background:rgba(12,36,46,.8);color:#A5F3FC}
.fx-ssl__btn:active{transform:scale(.95)}
.fx-ssl__btn[aria-pressed="true"]{background:#22D3EE;border-color:transparent;color:#06171C}
.fx-ssl__btn:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-ssl__btn:hover{transform:translateY(-2px);border-color:rgba(34,211,238,.6);background:rgba(18,32,42,.94);color:#F4F4F1}
  .fx-ssl__btn--load:hover{background:#22D3EE;border-color:transparent;color:#06171C}
  .fx-ssl__btn[aria-pressed="true"]:hover{background:#67E8F9;color:#06171C}
}
.fx-ssl__hint{position:absolute;left:0;right:0;bottom:13px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.4px;letter-spacing:.12em;color:rgba(155,163,180,.6);pointer-events:none}
@container (max-width:440px){
  .fx-ssl__hint,.fx-ssl__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-ssl__sheen{animation:none;transform:translateX(70%) skewX(-14deg);opacity:.75}
  .fx-ssl__card[data-shimmer="off"] .fx-ssl__sheen,.fx-ssl__card[data-state="loaded"] .fx-ssl__sheen{opacity:0}
  .fx-ssl__skel,.fx-ssl__real,.fx-ssl__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-ssl__inner absolute inset-0 grid place-items-center overflow-hidden" data-root>
  <div class="fx-ssl__hud pointer-events-none absolute inset-x-3.5 top-3 z-[6] flex items-center justify-between gap-2">
    <span class="fx-ssl__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>SATEEN · SHIMMER LOADER</span>
    <span class="fx-ssl__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>STATE LOADING · SHIMMER ON</span>
  </div>

  <div class="fx-ssl__center relative z-[3] flex w-full flex-col items-center gap-4">
    <div class="fx-ssl__card relative h-[236px] w-[min(88%,340px)] overflow-hidden rounded-3xl" data-card data-state="loading" aria-busy="true">
      <div class="fx-ssl__skel absolute inset-0 p-5" aria-hidden="true">
        <span class="fx-ssl__bone fx-ssl__avatar mb-4 block size-[52px] rounded-full"></span>
        <span class="fx-ssl__bone fx-ssl__line fx-ssl__line--l1 mb-2.5 block h-[13px] w-[62%] rounded-full"></span>
        <span class="fx-ssl__bone fx-ssl__line fx-ssl__line--l2 mb-2.5 block h-[13px] w-[44%] rounded-full"></span>
        <span class="fx-ssl__bone fx-ssl__line fx-ssl__line--l3 mb-4 block h-2.5 w-[74%] rounded-full"></span>
        <span class="fx-ssl__bone fx-ssl__media block h-[58px] w-full rounded-[14px]"></span>
        <span class="fx-ssl__sheen pointer-events-none absolute -bottom-[30%] -top-[30%] left-0 w-[46%]"></span>
      </div>
      <div class="fx-ssl__real pointer-events-none absolute inset-0 p-5" data-real aria-hidden="true">
        <span class="fx-ssl__mono mb-3.5 grid size-[52px] place-items-center rounded-full font-bold">ST</span>
        <p class="fx-ssl__name m-0 mb-1 font-bold">Sable Tide</p>
        <p class="fx-ssl__copy m-0 mb-2">Studio notes · 12 min read</p>
        <p class="fx-ssl__copy fx-ssl__copy--dim m-0 mb-2 max-w-[34ch]">A quiet look at how the winter glaze cracked on the second firing, and why we kept it anyway.</p>
        <span class="fx-ssl__pill inline-block rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.14em]">LOADED · 24 DEC</span>
      </div>
    </div>

    <div class="fx-ssl__row flex items-center gap-2">
      <button class="fx-ssl__btn fx-ssl__btn--load inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-load>Load content</button>
      <button class="fx-ssl__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-shimmer aria-pressed="true">Shimmer</button>
    </div>
  </div>

  <p class="fx-ssl__hint pointer-events-none absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.4px] tracking-[0.12em]">SHEEN = 46% WIDE, SKEW −14°, 2.2 S LINEAR LOOP · CROSS-FADE 0.35 S</p>
</div>
`;

const twCss = css;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const loadBtn = root.querySelector('[data-load]');
  const shimmerBtn = root.querySelector('[data-shimmer]');
  const readEl = root.querySelector('[data-read]');

  let loaded = false, shimmer = true;

  function paint() {
    card.setAttribute('data-state', loaded ? 'loaded' : 'loading');
    card.setAttribute('data-shimmer', shimmer ? 'on' : 'off');
    card.setAttribute('aria-busy', loaded ? 'false' : 'true');
    loadBtn.textContent = loaded ? 'Reset' : 'Load content';
    shimmerBtn.setAttribute('aria-pressed', shimmer ? 'true' : 'false');
    readEl.textContent = 'STATE ' + (loaded ? 'LOADED' : 'LOADING') + ' · SHIMMER ' + (shimmer ? 'ON' : 'OFF');
  }

  function onLoad() { loaded = !loaded; paint(); }
  function onShimmer() { shimmer = !shimmer; paint(); }

  loadBtn.addEventListener('click', onLoad);
  shimmerBtn.addEventListener('click', onShimmer);

  paint();

  return function () {
    loadBtn.removeEventListener('click', onLoad);
    shimmerBtn.removeEventListener('click', onShimmer);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ssl',
  componentName: 'SateenShimmerLoader'
});

export const mount = component.mount;
export const code = component.code;
export default component;
