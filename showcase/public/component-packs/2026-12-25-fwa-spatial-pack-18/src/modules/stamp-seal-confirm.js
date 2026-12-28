import { define } from '../_kit.js';

/* 20 — Stamp seal confirm
   A confirm control that presses down, then drops a circular rubber stamp
   onto the receipt: the seal lands rotated, its ink ring settles and the
   readout switches to sealed. Pressing again lifts the seal for a redo. */

export const meta = {
  slug: 'stamp-seal-confirm',
  name: 'Stamp seal confirm',
  group: 'Print Tickets & Tactile Controls',
  blurb: 'A confirm control that presses down and then drops a circular rubber stamp onto a receipt card. The ink ring lands rotated with a small bounce, the readout switches to sealed, and pressing again lifts the seal so the receipt can be redone.',
  hint: 'press Confirm · watch the seal land · press again to undo'
};

const html = `
<div class="fx-ssc__inner" data-root>
  <div class="fx-ssc__receipt" data-receipt>
    <div class="fx-ssc__lines" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="fx-ssc__row">
      <span class="fx-ssc__label">Order 4417</span>
      <span class="fx-ssc__amount">$48.00</span>
    </div>
    <p class="fx-ssc__meta">Night Ferry · clear vinyl · posted to Hall B</p>
    <div class="fx-ssc__seal" data-seal aria-hidden="true">
      <span class="fx-ssc__ring"><b>SEALED</b><em>UNZIPPED · 2026</em></span>
      <i class="fx-ssc__drip"></i>
    </div>
    <p class="fx-ssc__read" data-read>Awaiting seal</p>
  </div>
  <button class="fx-ssc__btn" type="button" data-confirm aria-pressed="false">Confirm order</button>
</div>
`;

const css = `
.fx-ssc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-ssc,.fx-ssc *,.fx-ssc *::before,.fx-ssc *::after{box-sizing:border-box}
.fx-ssc__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;background:radial-gradient(86% 80% at 50% 36%,#172433 0%,#0C0F14 62%,#080B10 100%)}
.fx-ssc__receipt{position:relative;width:min(100%,360px);padding:18px 18px 14px;border-radius:6px 6px 14px 14px;background:#F3E9D2;color:#1D1A14;box-shadow:0 22px 44px rgba(0,0,0,.5),inset 0 0 0 1px rgba(120,96,52,.25);overflow:hidden;font-family:'Commit Mono',ui-monospace,monospace}
.fx-ssc__receipt::after{content:"";position:absolute;left:0;right:0;bottom:0;height:7px;background:repeating-linear-gradient(90deg,transparent 0 6px,#F3E9D2 6px 9px),linear-gradient(180deg,#D8C59C,#C9B489);clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
.fx-ssc__lines{display:flex;flex-direction:column;gap:5px;margin-bottom:10px}
.fx-ssc__lines i{display:block;height:1px;background:repeating-linear-gradient(90deg,rgba(120,96,52,.44) 0 6px,transparent 6px 10px)}
.fx-ssc__lines i:nth-child(2){width:72%}
.fx-ssc__lines i:nth-child(3){width:48%}
.fx-ssc__row{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.fx-ssc__label{font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:#8A6A2E}
.fx-ssc__amount{font-size:24px;font-weight:700;letter-spacing:-.03em;color:#1D1A14;font-variant-numeric:tabular-nums}
.fx-ssc__meta{margin:3px 0 0;font-size:8px;letter-spacing:.03em;color:#6B5326}
.fx-ssc__read{margin:12px 0 0;font-size:7.5px;letter-spacing:.08em;color:#6B5326;text-transform:uppercase;font-variant-numeric:tabular-nums}
.fx-ssc__seal{position:absolute;right:14px;top:42px;width:108px;height:108px;pointer-events:none;opacity:0;transform:rotate(-24deg) scale(1.9);transform-origin:50% 50%}
.fx-ssc__ring{position:absolute;inset:0;border-radius:50%;border:3px double #B45309;background:rgba(245,158,11,.1);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;box-shadow:inset 0 0 0 2px rgba(180,83,9,.32);mix-blend-mode:multiply;color:#9A3F08;font-family:'Commit Mono',ui-monospace,monospace}
.fx-ssc__ring b{font-size:15px;letter-spacing:.1em;font-weight:700;transform:rotate(-3deg)}
.fx-ssc__ring em{font-style:normal;font-size:5.5px;letter-spacing:.14em;transform:rotate(-3deg)}
.fx-ssc__drip{position:absolute;left:8px;bottom:2px;width:12px;height:12px;border-radius:50%;background:#B45309;opacity:0}
.fx-ssc[data-sealed="on"] .fx-ssc__seal{opacity:.92;transform:rotate(-13deg) scale(1);transition:transform .5s cubic-bezier(.2,1.5,.35,1),opacity .16s}
.fx-ssc[data-sealed="on"] .fx-ssc__drip{opacity:.75;animation:fx-ssc-drip .7s ease-out both}
@keyframes fx-ssc-drip{0%{transform:scale(0);opacity:.9}70%{transform:scale(1.3);opacity:.7}100%{transform:scale(1);opacity:.7}}
.fx-ssc__btn{appearance:none;min-height:48px;padding:0 24px;border-radius:999px;border:1px solid rgba(245,158,11,.6);background:linear-gradient(160deg,#FDE68A,#F59E0B 60%,#B45309);color:#1A1206;font-family:inherit;font-size:13px;font-weight:700;letter-spacing:-.01em;cursor:pointer;touch-action:manipulation;outline:none;box-shadow:0 10px 22px rgba(245,158,11,.26),inset 0 1px 0 rgba(255,255,255,.5);transition:transform .26s cubic-bezier(.2,1.4,.4,1),box-shadow .28s,background .24s,color .24s}
.fx-ssc__btn:focus-visible{outline:2px solid #F59E0B;outline-offset:3px}
.fx-ssc__btn:active{transform:translateY(2px) scale(.97);box-shadow:0 4px 10px rgba(245,158,11,.26),inset 0 1px 0 rgba(255,255,255,.4)}
@media (hover:hover){.fx-ssc__btn:hover{transform:translateY(-1px);box-shadow:0 14px 26px rgba(245,158,11,.34),inset 0 1px 0 rgba(255,255,255,.55)}}
.fx-ssc[data-sealed="on"] .fx-ssc__btn{background:rgba(234,240,246,.08);border-color:rgba(234,240,246,.28);color:#EAF0F6;box-shadow:none}
@container (max-width:390px){
  .fx-ssc__inner{padding:10px;gap:10px}
  .fx-ssc__receipt{padding:15px 14px 12px}
  .fx-ssc__amount{font-size:20px}
  .fx-ssc__seal{width:88px;height:88px;right:10px;top:38px}
  .fx-ssc__ring b{font-size:12px}
}
@media (prefers-reduced-motion:reduce){
  .fx-ssc__btn,.fx-ssc[data-sealed="on"] .fx-ssc__seal{transition:none !important}
  .fx-ssc[data-sealed="on"] .fx-ssc__drip{animation:none;opacity:.7}
}
`;

const twHtml = `
<div class="fx-ssc__inner absolute inset-0 flex flex-col items-center justify-center gap-3.5 p-4" data-root>
  <div class="fx-ssc__receipt relative w-full max-w-[360px] overflow-hidden rounded-b-xl px-4 pb-3.5 pt-4" data-receipt>
    <div class="fx-ssc__lines mb-2.5 flex flex-col gap-1.5" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="fx-ssc__row flex items-baseline justify-between gap-2.5">
      <span class="fx-ssc__label font-[Commit_Mono,ui-monospace,monospace] text-[8px] uppercase tracking-[0.14em]">Order 4417</span>
      <span class="fx-ssc__amount font-[Commit_Mono,ui-monospace,monospace] text-[24px] font-bold" data-amount>$48.00</span>
    </div>
    <p class="fx-ssc__meta mb-0 mt-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.03em]">Night Ferry · clear vinyl · posted to Hall B</p>
    <div class="fx-ssc__seal pointer-events-none absolute" data-seal aria-hidden="true">
      <span class="fx-ssc__ring absolute inset-0 flex flex-col items-center justify-center gap-0.5 rounded-full"><b class="text-[15px] font-bold tracking-[0.1em]">SEALED</b><em class="text-[5.5px] not-italic tracking-[0.14em]">UNZIPPED · 2026</em></span>
      <i class="fx-ssc__drip absolute" aria-hidden="true"></i>
    </div>
    <p class="fx-ssc__read mb-0 mt-3 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.08em]" data-read>Awaiting seal</p>
  </div>
  <button class="fx-ssc__btn min-h-12 cursor-pointer touch-manipulation rounded-full px-6 text-[13px] font-bold" type="button" data-confirm aria-pressed="false">Confirm order</button>
</div>
`;

const twCss = css;

function setup(root) {
  const btn = root.querySelector('[data-confirm]');
  const readEl = root.querySelector('[data-read]');
  let sealed = false;

  function paint() {
    root.setAttribute('data-sealed', sealed ? 'on' : 'off');
    btn.setAttribute('aria-pressed', sealed ? 'true' : 'false');
    btn.textContent = sealed ? 'Lift seal' : 'Confirm order';
    readEl.textContent = sealed ? 'Sealed by hand · order 4417' : 'Awaiting seal';
  }
  function toggle() { sealed = !sealed; paint(); }
  btn.addEventListener('click', toggle);
  paint();

  return function () {
    btn.removeEventListener('click', toggle);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ssc',
  componentName: 'StampSealConfirm'
});

export const mount = component.mount;
export const code = component.code;
export default component;
