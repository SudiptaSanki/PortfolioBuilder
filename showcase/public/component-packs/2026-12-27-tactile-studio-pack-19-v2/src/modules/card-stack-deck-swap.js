import { define } from '../_kit.js';

/* 22 — Card stack deck swap
   Three print-proof cards that rearrange themselves between three real
   layouts — Stack, Fan and Focus. Mode buttons set the layout, clicking any
   card in Fan or Stack drops straight into Focus on that card, the arrows step
   through cards, and every move eases on a spring with transforms only. */

export const meta = {
  slug: 'card-stack-deck-swap',
  name: 'Card stack deck swap',
  group: 'Kinetic Feedback & Micro-Physics',
  use: 'Onboarding / collection browser',
  pairing: 'Browse cards, templates or editions in Stack, Fan and Focus layouts — clicking a card in Fan or Stack drops straight into Focus on it.',
  blurb: 'Three print-proof cards that rearrange between three real layouts — Stack, Fan and Focus. Mode buttons set the layout, clicking any card in Fan or Stack drops into Focus on that card, the Prev / Next buttons step between cards, and every move eases on a spring with transforms only.',
  hint: 'press Stack / Fan / Focus · click a card to focus it · Prev / Next step',
  keyboard: 'Native buttons throughout: Enter / Space sets a mode, focuses a card, or steps Prev / Next. Root exposes data-mode and data-active.',
  recipe: 'Each layout is a [data-mode] CSS rule setting --tx / --ty / --rot / --sc per card. Add a fourth card by copying a card button and its --N rules; the arrows and count update automatically.'
};

const html = `
<div class="fx-tsck__inner" data-root>
  <div class="fx-tsck__top">
    <div class="fx-tsck__modes" role="group" aria-label="Deck layout">
      <button class="fx-tsck__mode" type="button" data-mode="stack" aria-pressed="false">Stack</button>
      <button class="fx-tsck__mode" type="button" data-mode="fan" aria-pressed="true">Fan</button>
      <button class="fx-tsck__mode" type="button" data-mode="focus" aria-pressed="false">Focus</button>
    </div>
    <p class="fx-tsck__read" data-read aria-live="polite">Fan view · card 2 of 3</p>
  </div>
  <div class="fx-tsck__deck" data-deck>
    <button class="fx-tsck__card fx-tsck__card--0" type="button" data-card="0" aria-pressed="false">
      <em>01</em><i aria-hidden="true"></i><b>Draft</b><span>Pencil &amp; tissue</span>
    </button>
    <button class="fx-tsck__card fx-tsck__card--1 is-on" type="button" data-card="1" aria-pressed="true">
      <em>02</em><i aria-hidden="true"></i><b>Proof</b><span>One-colour pull</span>
    </button>
    <button class="fx-tsck__card fx-tsck__card--2" type="button" data-card="2" aria-pressed="false">
      <em>03</em><i aria-hidden="true"></i><b>Press</b><span>Edition of 120</span>
    </button>
  </div>
  <div class="fx-tsck__bar">
    <span class="fx-tsck__hint">Stack · Fan · Focus layouts</span>
    <div class="fx-tsck__arrows">
      <button class="fx-tsck__arrow" type="button" data-prev aria-label="Previous card">‹ Prev</button>
      <button class="fx-tsck__arrow" type="button" data-next aria-label="Next card">Next ›</button>
    </div>
  </div>
</div>
`;

const css = `
.fx-tsck{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tsck,.fx-tsck *,.fx-tsck *::before,.fx-tsck *::after{box-sizing:border-box}
.fx-tsck__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:13px 16px 11px;background:radial-gradient(86% 82% at 50% 38%,#1E252C 0%,#13171C 60%,#0B0E12 100%)}
.fx-tsck__top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.fx-tsck__modes{display:flex;gap:5px}
.fx-tsck__mode{appearance:none;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(230,237,243,.16);background:rgba(230,237,243,.05);color:#C4CFD8;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1)}
.fx-tsck__mode:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsck__mode:active{transform:scale(.95)}
@media (hover:hover){.fx-tsck__mode:hover{transform:translateY(-1px);background:rgba(230,237,243,.12);color:#F4F7F8}}
.fx-tsck__mode[aria-pressed="true"]{background:linear-gradient(135deg,#9BF3E7,#2DD4BF 58%,#0F766E);border-color:transparent;color:#06201D;box-shadow:0 8px 18px rgba(45,212,191,.24)}
.fx-tsck__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tsck__deck{position:relative;flex:1;min-height:0}
.fx-tsck__card{--tx:0px;--ty:0px;--rot:0deg;--sc:1;--z:1;--o:1;appearance:none;position:absolute;left:50%;top:50%;width:152px;height:202px;margin:-102px 0 0 -76px;padding:14px 14px 12px;border-radius:16px;border:1px solid rgba(230,237,243,.2);background:linear-gradient(168deg,#2C3540 0%,#1A2129 56%,#11161C 100%);color:#E6EDF3;font-family:inherit;text-align:left;display:flex;flex-direction:column;align-items:flex-start;gap:4px;cursor:pointer;outline:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent;box-shadow:0 18px 30px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.16);opacity:var(--o);z-index:var(--z);transform:translate(var(--tx),var(--ty)) rotate(var(--rot)) scale(var(--sc));transition:transform .52s cubic-bezier(.2,1.25,.3,1),opacity .34s ease-out,box-shadow .3s,border-color .3s;will-change:transform}
.fx-tsck__card:focus-visible{outline:2px solid #2DD4BF;outline-offset:4px;z-index:9}
.fx-tsck__card:active{filter:brightness(.94)}
@media (hover:hover){.fx-tsck__card:hover{filter:brightness(1.1)}}
.fx-tsck__card em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.1em;color:#2DD4BF;font-variant-numeric:tabular-nums}
.fx-tsck__card i{display:block;width:46px;height:46px;margin:8px 0 auto;border-radius:12px;box-shadow:inset 0 1px 0 rgba(255,255,255,.4)}
.fx-tsck__card--0 i{border-radius:50%;background:radial-gradient(circle at 36% 30%,#E8F5F2,#7FB8B0 46%,#2E6B66)}
.fx-tsck__card--1 i{border-radius:9px;background:linear-gradient(140deg,#FFE6C8,#F4A261 46%,#9A5226)}
.fx-tsck__card--2 i{clip-path:polygon(50% 4%,96% 94%,4% 94%);border-radius:0;background:linear-gradient(150deg,#FBD3A8,#F4A261 46%,#2DD4BF)}
.fx-tsck__card b{font-size:16px;font-weight:700;letter-spacing:-.025em;line-height:1.1}
.fx-tsck__card span{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.08em;color:rgba(196,207,216,.74)}
.fx-tsck[data-mode="stack"] .fx-tsck__card--0{--tx:-12px;--ty:4px;--rot:-5deg;--z:1}
.fx-tsck[data-mode="stack"] .fx-tsck__card--1{--tx:0px;--ty:0px;--rot:1deg;--z:2}
.fx-tsck[data-mode="stack"] .fx-tsck__card--2{--tx:12px;--ty:5px;--rot:6deg;--z:3}
.fx-tsck[data-mode="fan"] .fx-tsck__card--0{--tx:-118px;--ty:8px;--rot:-15deg;--z:1}
.fx-tsck[data-mode="fan"] .fx-tsck__card--1{--tx:0px;--ty:0px;--rot:0deg;--z:2}
.fx-tsck[data-mode="fan"] .fx-tsck__card--2{--tx:118px;--ty:8px;--rot:15deg;--z:3}
.fx-tsck[data-mode="focus"] .fx-tsck__card{--tx:0px;--ty:10px;--rot:-8deg;--sc:.86;--o:.55;--z:2}
.fx-tsck[data-mode="focus"] .fx-tsck__card--0{--tx:-104px;--rot:-10deg}
.fx-tsck[data-mode="focus"] .fx-tsck__card--2{--tx:104px;--rot:10deg}
.fx-tsck[data-mode="focus"] .fx-tsck__card.is-on{--tx:0px;--ty:-10px;--rot:0deg;--sc:1.06;--o:1;--z:6;border-color:rgba(244,162,97,.8);box-shadow:0 26px 40px rgba(0,0,0,.6),0 0 0 3px rgba(244,162,97,.22),inset 0 1px 0 rgba(255,255,255,.2)}
.fx-tsck__bar{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fx-tsck__hint{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.02em;color:rgba(196,207,216,.54)}
.fx-tsck__arrows{display:flex;gap:6px}
.fx-tsck__arrow{appearance:none;min-width:44px;height:44px;padding:0 15px;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;border:1px solid rgba(230,237,243,.18);background:rgba(230,237,243,.05);color:#D6DEE4;font-family:inherit;font-size:11.5px;font-weight:600;line-height:1;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1)}
.fx-tsck__arrow:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsck__arrow:active{transform:scale(.92)}
@media (hover:hover){.fx-tsck__arrow:hover{background:rgba(244,162,97,.18);border-color:rgba(244,162,97,.6);color:#FBD3A8}}
@container (max-width:390px){
  .fx-tsck__inner{padding:10px;gap:6px}
  .fx-tsck__mode{min-height:44px;padding:0 12px;font-size:10.5px}
  .fx-tsck__read{font-size:7.5px}
  .fx-tsck__card{width:126px;height:168px;margin:-86px 0 0 -63px;padding:11px}
  .fx-tsck__card b{font-size:13.5px}
  .fx-tsck__card i{width:36px;height:36px;margin:6px 0 auto}
  .fx-tsck[data-mode="fan"] .fx-tsck__card--0{--tx:-88px;--ty:6px;--rot:-13deg}
  .fx-tsck[data-mode="fan"] .fx-tsck__card--2{--tx:88px;--ty:6px;--rot:13deg}
  .fx-tsck[data-mode="focus"] .fx-tsck__card--0{--tx:-78px}
  .fx-tsck[data-mode="focus"] .fx-tsck__card--2{--tx:78px}
  .fx-tsck__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-tsck__card,.fx-tsck__mode,.fx-tsck__arrow{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tsck__inner absolute inset-0 flex flex-col gap-2 px-4 pb-[11px] pt-[13px]" data-root>
  <div class="fx-tsck__top flex flex-wrap items-center justify-between gap-2.5">
    <div class="fx-tsck__modes flex gap-[5px]" role="group" aria-label="Deck layout">
      <button class="fx-tsck__mode min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-mode="stack" aria-pressed="false">Stack</button>
      <button class="fx-tsck__mode min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-mode="fan" aria-pressed="true">Fan</button>
      <button class="fx-tsck__mode min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-mode="focus" aria-pressed="false">Focus</button>
    </div>
    <p class="fx-tsck__read m-0 whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">Fan view · card 2 of 3</p>
  </div>
  <div class="fx-tsck__deck relative min-h-0 flex-1" data-deck>
    <button class="fx-tsck__card fx-tsck__card--0 absolute flex cursor-pointer touch-manipulation flex-col items-start gap-1 rounded-2xl p-3.5 text-left" type="button" data-card="0" aria-pressed="false"><em class="font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] not-italic tracking-[0.1em]">01</em><i class="mb-auto mt-2 block size-[46px]" aria-hidden="true"></i><b class="text-base font-bold leading-none">Draft</b><span class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.08em]">Pencil &amp; tissue</span></button>
    <button class="fx-tsck__card fx-tsck__card--1 is-on absolute flex cursor-pointer touch-manipulation flex-col items-start gap-1 rounded-2xl p-3.5 text-left" type="button" data-card="1" aria-pressed="true"><em class="font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] not-italic tracking-[0.1em]">02</em><i class="mb-auto mt-2 block size-[46px]" aria-hidden="true"></i><b class="text-base font-bold leading-none">Proof</b><span class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.08em]">One-colour pull</span></button>
    <button class="fx-tsck__card fx-tsck__card--2 absolute flex cursor-pointer touch-manipulation flex-col items-start gap-1 rounded-2xl p-3.5 text-left" type="button" data-card="2" aria-pressed="false"><em class="font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] not-italic tracking-[0.1em]">03</em><i class="mb-auto mt-2 block size-[46px]" aria-hidden="true"></i><b class="text-base font-bold leading-none">Press</b><span class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.08em]">Edition of 120</span></button>
  </div>
  <div class="fx-tsck__bar flex items-center justify-between gap-2.5">
    <span class="fx-tsck__hint font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.02em]">Stack · Fan · Focus layouts</span>
    <div class="fx-tsck__arrows flex gap-1.5">
      <button class="fx-tsck__arrow inline-flex h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-3.5 text-[11.5px] font-semibold" type="button" data-prev aria-label="Previous card">‹ Prev</button>
      <button class="fx-tsck__arrow inline-flex h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-3.5 text-[11.5px] font-semibold" type="button" data-next aria-label="Next card">Next ›</button>
    </div>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const cards = Array.from(root.querySelectorAll('[data-card]'));
  const modeBtns = Array.from(root.querySelectorAll('[data-mode]'));
  const readEl = root.querySelector('[data-read]');
  const prev = root.querySelector('[data-prev]');
  const next = root.querySelector('[data-next]');
  const LABEL = { stack: 'Stack view', fan: 'Fan view', focus: 'Focus view' };
  let mode = 'fan';
  let active = 1;

  function paint() {
    root.setAttribute('data-mode', mode);
    root.setAttribute('data-active', String(active));
    modeBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.mode === mode ? 'true' : 'false'); });
    cards.forEach(function (c, i) {
      c.classList.toggle('is-on', i === active);
      c.setAttribute('aria-pressed', i === active ? 'true' : 'false');
    });
    readEl.textContent = LABEL[mode] + ' · card ' + (active + 1) + ' of ' + cards.length;
  }
  function setMode(m) { mode = m; paint(); }
  function onModeClick(e) { setMode(e.currentTarget.dataset.mode); }
  function onCardClick(e) {
    active = Number(e.currentTarget.dataset.card);
    if (mode !== 'focus') mode = 'focus';
    paint();
  }
  function step(d) {
    active = (active + d + cards.length) % cards.length;
    paint();
  }
  function onPrev() { step(-1); }
  function onNext() { step(1); }

  modeBtns.forEach(function (b) { b.addEventListener('click', onModeClick); });
  cards.forEach(function (c) { c.addEventListener('click', onCardClick); });
  prev.addEventListener('click', onPrev);
  next.addEventListener('click', onNext);
  paint();

  return function () {
    modeBtns.forEach(function (b) { b.removeEventListener('click', onModeClick); });
    cards.forEach(function (c) { c.removeEventListener('click', onCardClick); });
    prev.removeEventListener('click', onPrev);
    next.removeEventListener('click', onNext);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tsck',
  componentName: 'CardStackDeckSwap'
});

export const mount = component.mount;
export const code = component.code;
export default component;
