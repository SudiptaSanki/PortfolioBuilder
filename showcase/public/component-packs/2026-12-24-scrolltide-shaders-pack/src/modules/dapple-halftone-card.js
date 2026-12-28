import { define } from '../_kit.js';

/* 20 — Dapple halftone card
   A risograph print card whose surface swaps through a halftone dot wash
   revealed by a radial mask that follows the pointer. The wash is two
   misregistered dot screens (amber and cyan) over a solid ink field; the
   card pins the wash on click or tap, and Swap inks flips the screen. */

export const meta = {
  slug: 'dapple-halftone-card',
  name: 'Dapple halftone card',
  group: 'Surface & Signature Controls',
  blurb: 'A risograph print card whose dark cover washes over into a two-colour halftone print. The wash is revealed through a radial mask that follows the pointer across two misregistered dot screens, pins on click or tap for touch, and Swap inks flips the amber and cyan plates.',
  hint: 'move the pointer across the card to wash it · click to pin · Swap inks flips the plates'
};

const html = `
<div class="fx-dhc__inner" data-root>
  <div class="fx-dhc__hud">
    <span class="fx-dhc__tag"><i aria-hidden="true"></i>DAPPLE · HALFTONE CARD</span>
    <span class="fx-dhc__read" data-read>WASH OFF · PIN OFF · POINTER 50,50</span>
  </div>

  <div class="fx-dhc__center">
    <button class="fx-dhc__card" type="button" aria-pressed="false" data-card>
      <span class="fx-dhc__base" aria-hidden="true">
        <span class="fx-dhc__grid"></span>
        <span class="fx-dhc__kicker">RISOGRAPH · EDITION 24</span>
        <span class="fx-dhc__title">Harvest<br />Club</span>
        <span class="fx-dhc__sub">Two-colour print · No. 04</span>
        <span class="fx-dhc__corner">A2</span>
      </span>
      <span class="fx-dhc__wash" aria-hidden="true">
        <span class="fx-dhc__dots fx-dhc__dots--a"></span>
        <span class="fx-dhc__dots fx-dhc__dots--b"></span>
        <span class="fx-dhc__wash-title">Harvest<br />Club</span>
        <span class="fx-dhc__wash-sub">Ink shifted · halftone wash</span>
      </span>
      <span class="fx-dhc__label" aria-hidden="true"><i></i>HOVER OR TAP TO WASH</span>
    </button>

    <div class="fx-dhc__row">
      <button class="fx-dhc__swap" type="button" data-swap aria-pressed="false">Swap inks</button>
      <span class="fx-dhc__meta" data-meta>AMBER → CYAN · 7 PX DOTS</span>
    </div>
  </div>

  <p class="fx-dhc__hint">RADIAL MASK 150 PX AT POINTER · TWO MISREGISTERED SCREENS · BLEND MULTIPLY</p>
</div>
`;

const css = `
.fx-dhc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-dhc,.fx-dhc *,.fx-dhc *::before,.fx-dhc *::after{box-sizing:border-box}
.fx-dhc__inner{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;background:radial-gradient(80% 70% at 50% 34%,#111A24 0%,#080B10 58%,#050608 100%)}
.fx-dhc__hud{position:absolute;left:14px;right:14px;top:13px;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-dhc__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(245,158,11,.36);background:rgba(8,9,12,.66);color:#F59E0B;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap}
.fx-dhc__tag i{width:5px;height:5px;border-radius:50%;background:#F59E0B;box-shadow:0 0 9px #F59E0B}
.fx-dhc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-dhc__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:14px;width:100%;padding:48px 16px 32px}
.fx-dhc__card{appearance:none;position:relative;display:block;width:min(88%,350px);height:264px;padding:0;border:1px solid rgba(244,244,241,.2);border-radius:24px;overflow:hidden;background:#0F131A;color:#F4F4F1;font-family:inherit;text-align:left;cursor:pointer;outline:none;touch-action:manipulation;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 22px 44px rgba(0,0,0,.5);transition:transform .42s cubic-bezier(.2,1.3,.35,1),box-shadow .4s,border-color .3s}
.fx-dhc__card:active{transform:scale(.988)}
.fx-dhc__card:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-dhc__card:hover{transform:translateY(-3px);border-color:rgba(245,158,11,.44);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 28px 54px rgba(0,0,0,.54),0 0 32px rgba(245,158,11,.12)}
}
.fx-dhc__base{position:absolute;inset:0;display:block;padding:20px 22px;background:radial-gradient(120% 120% at 80% 0%,rgba(34,211,238,.12),transparent 52%),linear-gradient(160deg,#131A24 0%,#0B0F15 60%,#07090D 100%)}
.fx-dhc__grid{position:absolute;inset:0;background-image:linear-gradient(rgba(244,244,241,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(244,244,241,.06) 1px,transparent 1px);background-size:22px 22px;mask-image:radial-gradient(80% 80% at 50% 50%,#000,transparent 90%);-webkit-mask-image:radial-gradient(80% 80% at 50% 50%,#000,transparent 90%)}
.fx-dhc__kicker{position:relative;display:block;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.18em;color:#F59E0B}
.fx-dhc__title{position:relative;display:block;margin-top:16px;font-size:clamp(38px,9cqw,56px);font-weight:700;letter-spacing:-.06em;line-height:.9;color:#F4F4F1}
.fx-dhc__sub{position:absolute;left:22px;bottom:18px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#8A94A6;text-transform:uppercase}
.fx-dhc__corner{position:absolute;right:20px;bottom:16px;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;border:1px solid rgba(244,244,241,.24);font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;color:#A9B1BF}
.fx-dhc__wash{position:absolute;inset:0;display:block;padding:20px 22px;opacity:0;background:#F59E0B;color:#17120A;transition:opacity .34s cubic-bezier(.2,.9,.3,1);--mx:50%;--my:50%;-webkit-mask-image:radial-gradient(circle 150px at var(--mx) var(--my),#000 0 40%,rgba(0,0,0,.55) 68%,transparent 100%);mask-image:radial-gradient(circle 150px at var(--mx) var(--my),#000 0 40%,rgba(0,0,0,.55) 68%,transparent 100%)}
.fx-dhc__card.is-active .fx-dhc__wash{opacity:1}
.fx-dhc__card.is-swapped .fx-dhc__wash{background:#22D3EE;color:#061A20}
.fx-dhc__dots{position:absolute;inset:0;display:block;mix-blend-mode:multiply;pointer-events:none}
.fx-dhc__dots--a{background-image:radial-gradient(circle at center,rgba(34,211,238,.92) 0 34%,transparent 36%);background-size:7px 7px}
.fx-dhc__dots--b{background-image:radial-gradient(circle at center,rgba(244,244,241,.86) 0 30%,transparent 32%);background-size:10px 10px;background-position:3px 4px;opacity:.72}
.fx-dhc__card.is-swapped .fx-dhc__dots--a{background-image:radial-gradient(circle at center,rgba(245,158,11,.92) 0 34%,transparent 36%)}
.fx-dhc__card.is-swapped .fx-dhc__dots--b{background-image:radial-gradient(circle at center,rgba(6,18,24,.7) 0 30%,transparent 32%)}
.fx-dhc__wash-title{position:relative;display:block;margin-top:14px;font-size:clamp(38px,9cqw,56px);font-weight:700;letter-spacing:-.06em;line-height:.9;color:#17120A;mix-blend-mode:multiply}
.fx-dhc__card.is-swapped .fx-dhc__wash-title{color:#061A20}
.fx-dhc__wash-sub{position:absolute;left:22px;bottom:18px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;text-transform:uppercase;color:rgba(23,18,10,.8)}
.fx-dhc__card.is-swapped .fx-dhc__wash-sub{color:rgba(6,26,32,.82)}
.fx-dhc__label{position:absolute;right:16px;top:16px;z-index:4;display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border-radius:999px;background:rgba(8,9,12,.72);border:1px solid rgba(244,244,241,.2);font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:#DDE3EE;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.fx-dhc__label i{width:5px;height:5px;border-radius:50%;background:#F59E0B}
.fx-dhc__card.is-active .fx-dhc__label i{background:#22D3EE;box-shadow:0 0 8px #22D3EE}
.fx-dhc__row{display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:center}
.fx-dhc__swap{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid rgba(244,244,241,.22);background:rgba(12,16,22,.82);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s}
.fx-dhc__swap:active{transform:scale(.95)}
.fx-dhc__swap[aria-pressed="true"]{background:#22D3EE;border-color:transparent;color:#06171C}
.fx-dhc__swap:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-dhc__swap:hover{transform:translateY(-2px);border-color:rgba(245,158,11,.6);background:rgba(40,28,10,.9);color:#FFF3DC}
  .fx-dhc__swap[aria-pressed="true"]:hover{background:#67E8F9;color:#06171C}
}
.fx-dhc__meta{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.1em;color:#7E8899}
.fx-dhc__hint{position:absolute;left:0;right:0;bottom:13px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.4px;letter-spacing:.12em;color:rgba(155,163,180,.6);pointer-events:none}
@container (max-width:440px){
  .fx-dhc__hint,.fx-dhc__read{display:none}
  .fx-dhc__card{height:236px}
}
@media (prefers-reduced-motion:reduce){
  .fx-dhc__card,.fx-dhc__wash,.fx-dhc__swap{transition:none !important}
}
`;

const twHtml = `
<div class="fx-dhc__inner absolute inset-0 grid place-items-center overflow-hidden" data-root>
  <div class="fx-dhc__hud pointer-events-none absolute inset-x-3.5 top-3 z-[6] flex items-center justify-between gap-2">
    <span class="fx-dhc__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>DAPPLE · HALFTONE CARD</span>
    <span class="fx-dhc__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>WASH OFF · PIN OFF · POINTER 50,50</span>
  </div>

  <div class="fx-dhc__center relative z-[3] flex w-full flex-col items-center gap-3.5">
    <button class="fx-dhc__card relative block h-[264px] w-[min(88%,350px)] cursor-pointer touch-manipulation overflow-hidden rounded-3xl p-0 text-left" type="button" aria-pressed="false" data-card>
      <span class="fx-dhc__base absolute inset-0 block px-5 py-5" aria-hidden="true">
        <span class="fx-dhc__grid pointer-events-none absolute inset-0"></span>
        <span class="fx-dhc__kicker relative block font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.18em]">RISOGRAPH · EDITION 24</span>
        <span class="fx-dhc__title relative mt-4 block font-bold">Harvest<br />Club</span>
        <span class="fx-dhc__sub absolute bottom-[18px] left-[22px] font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.1em]">Two-colour print · No. 04</span>
        <span class="fx-dhc__corner absolute bottom-4 right-5 grid size-9 place-items-center rounded-full font-[Commit_Mono,ui-monospace,monospace] text-[8px]">A2</span>
      </span>
      <span class="fx-dhc__wash absolute inset-0 block px-5 py-5" aria-hidden="true">
        <span class="fx-dhc__dots fx-dhc__dots--a pointer-events-none absolute inset-0 block"></span>
        <span class="fx-dhc__dots fx-dhc__dots--b pointer-events-none absolute inset-0 block"></span>
        <span class="fx-dhc__wash-title relative mt-3.5 block font-bold">Harvest<br />Club</span>
        <span class="fx-dhc__wash-sub absolute bottom-[18px] left-[22px] font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.1em]">Ink shifted · halftone wash</span>
      </span>
      <span class="fx-dhc__label absolute right-4 top-4 z-[4] inline-flex items-center gap-1.5 rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]" aria-hidden="true"><i class="size-[5px] rounded-full"></i>HOVER OR TAP TO WASH</span>
    </button>

    <div class="fx-dhc__row flex flex-wrap items-center justify-center gap-3">
      <button class="fx-dhc__swap inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-swap aria-pressed="false">Swap inks</button>
      <span class="fx-dhc__meta font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.1em]" data-meta>AMBER → CYAN · 7 PX DOTS</span>
    </div>
  </div>

  <p class="fx-dhc__hint pointer-events-none absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.4px] tracking-[0.12em]">RADIAL MASK 150 PX AT POINTER · TWO MISREGISTERED SCREENS · BLEND MULTIPLY</p>
</div>
`;

const twCss = css;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const wash = root.querySelector('.fx-dhc__wash');
  const swapBtn = root.querySelector('[data-swap]');
  const readEl = root.querySelector('[data-read]');
  const metaEl = root.querySelector('[data-meta]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  let pinned = false, hovered = false, swapped = false;
  let px = 50, py = 50;

  function paint() {
    const active = hovered || pinned;
    card.classList.toggle('is-active', active);
    card.classList.toggle('is-swapped', swapped);
    card.setAttribute('aria-pressed', pinned ? 'true' : 'false');
    swapBtn.setAttribute('aria-pressed', swapped ? 'true' : 'false');
    readEl.textContent = 'WASH ' + (active ? 'ON' : 'OFF') + ' · PIN ' + (pinned ? 'ON' : 'OFF') + ' · POINTER ' + Math.round(px) + ',' + Math.round(py);
    metaEl.textContent = swapped ? 'CYAN → AMBER · 7 PX DOTS' : 'AMBER → CYAN · 7 PX DOTS';
  }

  function onMove(e) {
    const r = card.getBoundingClientRect();
    px = Math.max(0, Math.min(100, ((e.clientX - r.left) / Math.max(1, r.width)) * 100));
    py = Math.max(0, Math.min(100, ((e.clientY - r.top) / Math.max(1, r.height)) * 100));
    wash.style.setProperty('--mx', px.toFixed(1) + '%');
    wash.style.setProperty('--my', py.toFixed(1) + '%');
    paint();
  }
  function onEnter() { hovered = true; paint(); }
  function onLeave() { hovered = false; paint(); }
  function onCardClick() { pinned = !pinned; paint(); }
  function onSwap() { swapped = !swapped; paint(); }
  function onFocus() { if (card.matches(':focus-visible')) { hovered = true; paint(); } }
  function onBlur() { if (hovered && !pinned) { hovered = false; paint(); } }

  card.addEventListener('pointermove', onMove);
  card.addEventListener('pointerenter', onEnter);
  card.addEventListener('pointerleave', onLeave);
  card.addEventListener('click', onCardClick);
  card.addEventListener('focus', onFocus);
  card.addEventListener('blur', onBlur);
  swapBtn.addEventListener('click', onSwap);

  paint();
  void reduce;

  return function () {
    card.removeEventListener('pointermove', onMove);
    card.removeEventListener('pointerenter', onEnter);
    card.removeEventListener('pointerleave', onLeave);
    card.removeEventListener('click', onCardClick);
    card.removeEventListener('focus', onFocus);
    card.removeEventListener('blur', onBlur);
    swapBtn.removeEventListener('click', onSwap);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dhc',
  componentName: 'DappleHalftoneCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
