import { define } from '../_kit.js';

/* 16 — Horizon fold card
   A field-lantern card split along a horizon line in two hinged flaps.
   Hovering with a mouse or pen, or tapping, unfolds the top flap up
   and the bottom flap down on rotateX with perspective, revealing a hidden
   spec sheet beneath. Tapping pins the card open, aria-pressed follows the
   state and Escape folds it back. */

export const meta = {
  slug: 'horizon-fold-card',
  name: 'Horizon fold card',
  group: 'Tactile Cards & Media Controls',
  blurb: 'A perspective horizon-split product card. The top flap (a dusk landscape with a sun on the horizon) and the bottom flap (the product title) are hinged along the horizon line; hovering or tapping folds them up and down on rotateX to reveal a hidden five-row spec sheet beneath. Tap pins it open, Escape folds it back, and the readout tracks folded or unfolded state.',
  hint: 'hover the card to unfold it · click or tap to pin it open · Escape folds it back'
};

const SPECS = [
  ['Beam', '420 lm · 2700 K'],
  ['Burn time', '38 hours on low'],
  ['Body', 'Anodised aluminium'],
  ['Weight', '310 g with strap'],
  ['Seal', 'IP54 dust and rain']
];

const rowHtml = SPECS.map(function (s) {
  return '<div class="fx-hfc__row"><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>';
}).join('');

const html = `
<div class="fx-hfc__inner" data-root>
  <div class="fx-hfc__hud">
    <span class="fx-hfc__tag"><i aria-hidden="true"></i>HORIZON FOLD · CARD</span>
    <span class="fx-hfc__read" data-read>FOLDED · 5 SPEC ROWS</span>
  </div>

  <div class="fx-hfc__stage">
    <div class="fx-hfc__card" data-card role="button" tabindex="0" aria-pressed="false" aria-label="Atlas Horizon lantern — unfold spec sheet">
      <div class="fx-hfc__sheet">
        <p class="fx-hfc__sheet-kicker">SPEC SHEET · FIELD SERIES 04</p>
        <h3 class="fx-hfc__sheet-title">Atlas Horizon</h3>
        <dl class="fx-hfc__specs">
${rowHtml}
        </dl>
        <p class="fx-hfc__sheet-foot">SERIAL AH-0412 · HANDBUILT IN LOT OF 60</p>
      </div>

      <div class="fx-hfc__flap fx-hfc__flap--top" aria-hidden="true">
        <span class="fx-hfc__sun"></span>
        <span class="fx-hfc__ridge fx-hfc__ridge--back"></span>
        <span class="fx-hfc__ridge fx-hfc__ridge--front"></span>
        <span class="fx-hfc__hinge"></span>
      </div>

      <div class="fx-hfc__flap fx-hfc__flap--bottom">
        <p class="fx-hfc__brand">ATLAS HORIZON</p>
        <h3 class="fx-hfc__title">Field lantern</h3>
        <p class="fx-hfc__cue"><span>HOVER OR TAP TO UNFOLD THE SPEC SHEET</span></p>
      </div>
    </div>
  </div>

  <div class="fx-hfc__controls">
    <button class="fx-hfc__btn" type="button" data-toggle aria-pressed="false">Unfold card</button>
    <span class="fx-hfc__hint">PERSPECTIVE 1100 PX · HINGE ON THE HORIZON LINE</span>
  </div>
</div>
`;

const css = `
.fx-hfc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-hfc,.fx-hfc *,.fx-hfc *::before,.fx-hfc *::after{box-sizing:border-box}
.fx-hfc__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(90% 85% at 50% 36%,#17132B 0%,#08090C 58%,#05060A 100%)}
.fx-hfc__hud{position:absolute;left:14px;right:14px;top:13px;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-hfc__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.62);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-hfc__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-hfc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-hfc__stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 18px 62px;perspective:1100px}
.fx-hfc__card{position:relative;height:min(100%,380px);width:auto;max-width:100%;aspect-ratio:4/4.55;border-radius:22px;cursor:pointer;transform-style:preserve-3d;outline:none;transition:transform .5s cubic-bezier(.2,1.1,.3,1)}
.fx-hfc__card:focus-visible{outline:2px solid #A3E635;outline-offset:4px}
.fx-hfc__sheet{position:absolute;inset:0;display:flex;flex-direction:column;padding:20px 20px 18px;border-radius:22px;border:1px solid rgba(167,139,250,.34);background:linear-gradient(168deg,#211C36,#100E1C 62%,#0A0912);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 22px 46px rgba(0,0,0,.5)}
.fx-hfc__sheet-kicker{margin:0 0 6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;color:#A3E635}
.fx-hfc__sheet-title{margin:0 0 12px;font-size:22px;font-weight:600;letter-spacing:-.04em;line-height:1.05;color:#F4F4F1}
.fx-hfc__specs{margin:0;display:grid;gap:0}
.fx-hfc__row{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px dashed rgba(244,244,241,.14)}
.fx-hfc__row dt{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;text-transform:uppercase;color:#9BA3B4}
.fx-hfc__row dd{margin:0;font-size:12px;font-weight:500;color:#EDE9FE;text-align:right}
.fx-hfc__sheet-foot{margin:auto 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.14em;color:rgba(155,163,180,.62)}
.fx-hfc__flap{position:absolute;left:0;right:0;overflow:hidden;backface-visibility:hidden;transition:transform .66s cubic-bezier(.22,.85,.25,1),opacity .22s linear .34s,filter .4s;will-change:transform}
.fx-hfc__flap--top{top:0;height:52%;border-radius:22px 22px 0 0;transform-origin:50% 100%;background:linear-gradient(180deg,#241448 0%,#4C1D95 46%,#8B5CF6 78%,#C4B5FD 100%)}
.fx-hfc__flap--bottom{bottom:0;height:48%;border-radius:0 0 22px 22px;transform-origin:50% 0;display:flex;flex-direction:column;justify-content:center;padding:0 20px;background:linear-gradient(170deg,#1B1730,#0D0C16);border:1px solid rgba(244,244,241,.12);border-top:0}
.fx-hfc__sun{position:absolute;left:50%;top:56%;width:74px;height:74px;margin:-37px 0 0 -37px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#F7FEE7,#A3E635 58%,#65A30D);box-shadow:0 0 44px rgba(163,230,53,.6)}
.fx-hfc__ridge{position:absolute;left:-12%;right:-12%;bottom:0;height:34%}
.fx-hfc__ridge--back{background:#2B1B55;clip-path:polygon(0 62%,14% 30%,28% 58%,44% 18%,60% 54%,76% 26%,90% 52%,100% 40%,100% 100%,0 100%);opacity:.9}
.fx-hfc__ridge--front{bottom:0;height:22%;background:#120C26;clip-path:polygon(0 56%,18% 22%,36% 60%,54% 30%,72% 62%,88% 26%,100% 54%,100% 100%,0 100%)}
.fx-hfc__hinge{position:absolute;left:0;right:0;bottom:0;height:2px;background:linear-gradient(90deg,transparent,rgba(236,252,203,.9) 30%,rgba(236,252,203,.9) 70%,transparent)}
.fx-hfc__brand{margin:0 0 6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.18em;color:#A78BFA}
.fx-hfc__title{margin:0 0 10px;font-size:27px;font-weight:600;letter-spacing:-.045em;line-height:1;color:#F4F4F1}
.fx-hfc__cue{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.14em;color:rgba(196,181,253,.78)}
/* open state: pinned class or hover on hover-capable pointers */
.fx-hfc__card.is-open .fx-hfc__flap--top,
.fx-hfc__card.is-hover .fx-hfc__flap--top{transform:rotateX(-108deg) translateZ(2px);opacity:0;filter:brightness(.6)}
.fx-hfc__card.is-open .fx-hfc__flap--bottom,
.fx-hfc__card.is-hover .fx-hfc__flap--bottom{transform:rotateX(106deg) translateZ(2px);opacity:0;filter:brightness(.6)}
.fx-hfc__card.is-open{transform:translateY(-2px) scale(1.015)}
.fx-hfc__controls{position:absolute;left:14px;right:14px;bottom:18px;z-index:6;display:flex;align-items:center;gap:10px}
.fx-hfc__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.74);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s}
.fx-hfc__btn:active{transform:scale(.95)}
.fx-hfc__btn[aria-pressed="true"]{background:#A78BFA;border-color:transparent;color:#120A24}
.fx-hfc__btn:focus-visible{outline:2px solid #A3E635;outline-offset:3px}
@media (hover:hover){
  .fx-hfc__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.58);background:rgba(167,139,250,.16);color:#F4F4F1}
  .fx-hfc__btn[aria-pressed="true"]:hover{background:#C4B5FD;color:#120A24}
}
.fx-hfc__hint{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.6)}
@container (max-width:420px){
  .fx-hfc__hint,.fx-hfc__read{display:none}
  .fx-hfc__stage{padding:40px 14px 58px}
  .fx-hfc__card{height:min(100%,330px)}
  .fx-hfc__title{font-size:21px}
  .fx-hfc__sheet-title{font-size:18px}
  .fx-hfc__sheet{padding:14px 15px 13px}
  .fx-hfc__row{padding:5px 0}
  .fx-hfc__row dd{font-size:11px}
  .fx-hfc__row dt{font-size:6.8px}
}
@media (prefers-reduced-motion:reduce){
  .fx-hfc__flap,.fx-hfc__card,.fx-hfc__btn{transition:none !important}
}
`;

const rowTw = SPECS.map(function (s) {
  return '<div class="fx-hfc__row flex items-baseline justify-between gap-2.5 py-2"><dt class="font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">' + s[0] + '</dt><dd class="m-0 text-right text-xs font-medium">' + s[1] + '</dd></div>';
}).join('\n          ');

const twHtml = `
<div class="fx-hfc__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-hfc__hud pointer-events-none absolute inset-x-3.5 top-3 z-[6] flex items-center justify-between gap-2">
    <span class="fx-hfc__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>HORIZON FOLD · CARD</span>
    <span class="fx-hfc__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>FOLDED · 5 SPEC ROWS</span>
  </div>

  <div class="fx-hfc__stage absolute inset-0 flex items-center justify-center px-4 pb-[70px] pt-[52px]">
    <div class="fx-hfc__card relative aspect-[4/4.55] h-[min(100%,380px)] max-w-full cursor-pointer rounded-[22px]" data-card role="button" tabindex="0" aria-pressed="false" aria-label="Atlas Horizon lantern — unfold spec sheet">
      <div class="fx-hfc__sheet absolute inset-0 flex flex-col rounded-[22px] px-5 pb-[18px] pt-5">
        <p class="fx-hfc__sheet-kicker m-0 mb-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.16em]">SPEC SHEET · FIELD SERIES 04</p>
        <h3 class="fx-hfc__sheet-title m-0 mb-3 text-[22px] font-semibold" data-name>Atlas Horizon</h3>
        <dl class="fx-hfc__specs m-0 grid">
          ${rowTw}
        </dl>
        <p class="fx-hfc__sheet-foot m-0 mt-auto font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.14em]">SERIAL AH-0412 · HANDBUILT IN LOT OF 60</p>
      </div>

      <div class="fx-hfc__flap fx-hfc__flap--top absolute inset-x-0 top-0 h-[52%] overflow-hidden rounded-t-[22px]" aria-hidden="true">
        <span class="fx-hfc__sun absolute left-1/2 top-[56%] -ml-[37px] -mt-[37px] size-[74px] rounded-full"></span>
        <span class="fx-hfc__ridge fx-hfc__ridge--back absolute inset-x-[-12%] bottom-0 h-[34%]"></span>
        <span class="fx-hfc__ridge fx-hfc__ridge--front absolute inset-x-[-12%] bottom-0 h-[22%]"></span>
        <span class="fx-hfc__hinge absolute inset-x-0 bottom-0 h-0.5"></span>
      </div>

      <div class="fx-hfc__flap fx-hfc__flap--bottom absolute inset-x-0 bottom-0 flex h-[48%] flex-col justify-center overflow-hidden rounded-b-[22px] px-5">
        <p class="fx-hfc__brand m-0 mb-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.18em]">ATLAS HORIZON</p>
        <h3 class="fx-hfc__title m-0 mb-2.5 text-[27px] font-semibold" data-name>Field lantern</h3>
        <p class="fx-hfc__cue m-0 font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.14em]"><span>HOVER OR TAP TO UNFOLD THE SPEC SHEET</span></p>
      </div>
    </div>
  </div>

  <div class="fx-hfc__controls absolute inset-x-3.5 bottom-[18px] z-[6] flex items-center gap-2.5">
    <button class="fx-hfc__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-toggle aria-pressed="false">Unfold card</button>
    <span class="fx-hfc__hint ml-auto font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">PERSPECTIVE 1100 PX · HINGE ON THE HORIZON LINE</span>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const readEl = root.querySelector('[data-read]');
  const toggleBtn = root.querySelector('[data-toggle]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  let pinned = false;

  function paint() {
    card.classList.toggle('is-open', pinned);
    card.setAttribute('aria-pressed', pinned ? 'true' : 'false');
    toggleBtn.setAttribute('aria-pressed', pinned ? 'true' : 'false');
    toggleBtn.textContent = pinned ? 'Fold card' : 'Unfold card';
    readEl.textContent = (pinned ? 'UNFOLDED' : 'FOLDED') + ' · 5 SPEC ROWS';
  }

  function toggle() {
    pinned = !pinned;
    paint();
  }

  function onCardClick() { toggle(); }
  function onCardKey(e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    if (e.key === 'Escape' && pinned) { pinned = false; paint(); }
  }
  function onToggle() { toggle(); }
  function onRootKey(e) {
    if (e.key === 'Escape' && pinned) { pinned = false; paint(); }
  }

  function onEnter(e) {
    if (e.pointerType === 'mouse' || e.pointerType === 'pen') card.classList.add('is-hover');
  }
  function onLeave(e) {
    if (e.pointerType === 'mouse' || e.pointerType === 'pen') card.classList.remove('is-hover');
  }

  card.addEventListener('click', onCardClick);
  card.addEventListener('keydown', onCardKey);
  card.addEventListener('pointerenter', onEnter);
  card.addEventListener('pointerleave', onLeave);
  toggleBtn.addEventListener('click', onToggle);
  root.addEventListener('keydown', onRootKey);

  paint();

  return function () {
    card.removeEventListener('click', onCardClick);
    card.removeEventListener('keydown', onCardKey);
    card.removeEventListener('pointerenter', onEnter);
    card.removeEventListener('pointerleave', onLeave);
    toggleBtn.removeEventListener('click', onToggle);
    root.removeEventListener('keydown', onRootKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-hfc',
  componentName: 'HorizonFoldCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
