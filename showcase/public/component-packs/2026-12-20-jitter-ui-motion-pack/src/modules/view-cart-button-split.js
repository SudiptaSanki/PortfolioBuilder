import { define } from '../_kit.js';

/* 10 — View cart split button
   One glass cart pill splits cleanly into a quantity stepper and a checkout
   pill on click, with live totals, spring pop-in and a brief paid state. */

export const meta = {
  slug: 'view-cart-button-split',
  name: 'View cart split button',
  group: 'Prompt, Glow & Trace Buttons',
  blurb: 'A single View cart pill that splits into a glass quantity stepper plus a gradient checkout pill, recalculates the total live, and lands a short paid confirmation before folding back.',
  hint: 'click View cart to split · use − and + · Checkout confirms the order'
};

const html = `
<div class="fx-vcs__inner" data-root>
  <div class="fx-vcs__wash" aria-hidden="true"></div>
  <div class="fx-vcs__top">
    <span class="fx-vcs__tag"><i aria-hidden="true"></i>CART · SPLIT</span>
    <span class="fx-vcs__read" data-read>CART · 2 ITEMS</span>
  </div>

  <div class="fx-vcs__center">
    <div class="fx-vcs__stage" data-stage>
      <span class="fx-vcs__ring" data-ring aria-hidden="true"></span>

      <button class="fx-vcs__cart" type="button" data-cart>
        <span class="fx-vcs__cart-icon" aria-hidden="true">
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M3.2 4.4h2.1l1.5 7.5h7.8l1.7-5.4H6.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="15.5" r="1.3" fill="currentColor"/><circle cx="14.2" cy="15.5" r="1.3" fill="currentColor"/></svg>
        </span>
        <span class="fx-vcs__cart-label">View cart</span>
        <span class="fx-vcs__badge" data-badge>2</span>
        <span class="fx-vcs__cart-total" data-total>$86</span>
        <span class="fx-vcs__cart-arrow" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none"><path d="M3.2 8h9.2M8.8 4.2 12.6 8l-3.8 3.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </button>

      <div class="fx-vcs__split" data-split aria-hidden="true">
        <div class="fx-vcs__stepper">
          <button class="fx-vcs__step fx-vcs__step--minus" type="button" data-minus aria-label="Decrease quantity" disabled>−</button>
          <span class="fx-vcs__qty" data-qty aria-live="polite">2</span>
          <button class="fx-vcs__step fx-vcs__step--plus" type="button" data-plus aria-label="Increase quantity">+</button>
        </div>
        <button class="fx-vcs__checkout" type="button" data-checkout>
          <span class="fx-vcs__check-icon" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="17" height="17" fill="none"><path d="m4.6 10.4 3.4 3.4 7.4-7.4" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
          <span class="fx-vcs__check-label" data-checkout-label>Checkout</span>
          <span class="fx-vcs__check-total" data-checkout-total>$86</span>
        </button>
      </div>
    </div>

    <div class="fx-vcs__caption">
      <span class="fx-vcs__status"><i aria-hidden="true"></i><b data-status>Tap View cart to split the pill</b></span>
      <span class="fx-vcs__unit">$43 each · 0 shipping</span>
    </div>
  </div>

  <p class="fx-vcs__hint">CLICK VIEW CART TO SPLIT · − / + RECALCULATES · CHECKOUT CONFIRMS</p>
</div>
`;

const css = `
.fx-vcs{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0D16;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-vcs,.fx-vcs *,.fx-vcs *::before,.fx-vcs *::after{box-sizing:border-box}
.fx-vcs__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 20px 22px}
.fx-vcs__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(62% 58% at 78% 22%,rgba(126,242,198,.14),transparent 66%),radial-gradient(58% 56% at 18% 78%,rgba(103,212,255,.14),transparent 66%),radial-gradient(42% 42% at 50% 52%,rgba(183,164,255,.08),transparent 72%)}
.fx-vcs__wash::after{content:"";position:absolute;inset:0;opacity:.24;background-image:radial-gradient(rgba(246,248,253,.18) 1px,transparent 1px);background-size:24px 24px;mask-image:radial-gradient(68% 68% at 50% 48%,#000,transparent 80%)}
.fx-vcs__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:5;pointer-events:none}
.fx-vcs__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-vcs__tag i{width:5px;height:5px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 10px #7EF2C6}
.fx-vcs__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7EF2C6}

.fx-vcs__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:22px;width:100%}
.fx-vcs__stage{position:relative;width:min(100%,440px);height:112px;display:flex;align-items:center;justify-content:center}
.fx-vcs__ring{position:absolute;left:50%;top:50%;width:92px;height:92px;margin:-46px;border-radius:50%;border:2px solid rgba(126,242,198,.8);opacity:0;pointer-events:none;z-index:4}
.fx-vcs__ring.is-pop{animation:fx-vcs-ring .72s cubic-bezier(.2,.8,.3,1)}

.fx-vcs__cart{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:9px;width:min(100%,318px);justify-content:center;
  appearance:none;cursor:pointer;outline:none;padding:16px 18px;border-radius:999px;color:#F6F8FD;font:600 14px 'Switzer',system-ui,sans-serif;letter-spacing:-.015em;
  border:1px solid rgba(246,248,253,.22);background:linear-gradient(135deg,rgba(255,255,255,.15),rgba(255,255,255,.045) 48%,rgba(126,242,198,.07));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 16px 32px rgba(0,0,0,.36);backdrop-filter:blur(18px) saturate(150%);-webkit-backdrop-filter:blur(18px) saturate(150%);
  transition:transform .52s cubic-bezier(.18,1.45,.34,1),opacity .3s,filter .35s,border-color .3s,box-shadow .35s}
.fx-vcs__cart:hover{transform:translate(-50%,-50%) translateY(-3px) scale(1.02);border-color:rgba(126,242,198,.52);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.36),0 22px 40px rgba(0,0,0,.44),0 0 28px rgba(126,242,198,.16)}
.fx-vcs__cart:hover .fx-vcs__cart-arrow{transform:translateX(3px)}
.fx-vcs__cart:hover .fx-vcs__badge{transform:scale(1.16) rotate(-5deg)}
.fx-vcs__cart:active{transform:translate(-50%,-50%) scale(.97);transition-duration:.09s}
.fx-vcs__cart:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-vcs.is-open .fx-vcs__cart,.fx-vcs.is-paid .fx-vcs__cart{opacity:0;pointer-events:none;filter:blur(8px);transform:translate(-50%,-50%) scale(.78)}
.fx-vcs__cart-icon{display:grid;place-items:center;color:#7EF2C6}
.fx-vcs__badge{display:grid;place-items:center;min-width:22px;height:22px;padding:0 5px;border-radius:999px;background:linear-gradient(135deg,#7EF2C6,#67D4FF);color:#06131B;font:700 11px 'Commit Mono',ui-monospace,monospace;transition:transform .36s cubic-bezier(.2,1.6,.4,1)}
.fx-vcs__cart-total{font-family:'Commit Mono',ui-monospace,monospace;font-size:11px;color:#C8D2E6;font-variant-numeric:tabular-nums}
.fx-vcs__cart-arrow{display:grid;place-items:center;color:#9AA6BE;margin-left:2px;transition:transform .34s cubic-bezier(.2,1.55,.4,1)}

.fx-vcs__split{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:9px;width:min(100%,430px);justify-content:center;pointer-events:none}
.fx-vcs.is-open .fx-vcs__split,.fx-vcs.is-paid .fx-vcs__split{pointer-events:auto}
.fx-vcs__stepper,.fx-vcs__checkout{opacity:0;transform:translateY(18px) scale(.84);filter:blur(7px);pointer-events:none;
  transition:opacity .24s ease,filter .34s ease,transform .58s cubic-bezier(.18,1.48,.32,1)}
.fx-vcs.is-open .fx-vcs__stepper,.fx-vcs.is-open .fx-vcs__checkout,.fx-vcs.is-paid .fx-vcs__stepper,.fx-vcs.is-paid .fx-vcs__checkout{opacity:1;transform:none;filter:blur(0);pointer-events:auto}
.fx-vcs.is-open .fx-vcs__stepper,.fx-vcs.is-paid .fx-vcs__stepper{transition-delay:.03s}
.fx-vcs.is-open .fx-vcs__checkout,.fx-vcs.is-paid .fx-vcs__checkout{transition-delay:.1s}
.fx-vcs__stepper{display:inline-flex;align-items:center;gap:3px;padding:5px;border-radius:999px;border:1px solid rgba(246,248,253,.18);
  background:linear-gradient(145deg,rgba(255,255,255,.13),rgba(255,255,255,.04));box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 12px 24px rgba(0,0,0,.3);
  backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
.fx-vcs__step{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;appearance:none;border:1px solid rgba(246,248,253,.15);background:rgba(246,248,253,.06);color:#EAF0FC;font:500 18px/1 'Switzer',system-ui,sans-serif;cursor:pointer;outline:none;
  transition:transform .32s cubic-bezier(.2,1.55,.4,1),background .25s,border-color .25s,color .25s,opacity .2s}
.fx-vcs__step:hover:not(:disabled){background:rgba(126,242,198,.18);border-color:rgba(126,242,198,.55);color:#F6F8FD;transform:scale(1.1) rotate(-3deg)}
.fx-vcs__step:active:not(:disabled){transform:scale(.9)}
.fx-vcs__step:focus-visible{outline:2px solid #67D4FF;outline-offset:2px}
.fx-vcs__step:disabled{opacity:.26;cursor:not-allowed}
.fx-vcs__qty{min-width:30px;text-align:center;font:600 15px 'Commit Mono',ui-monospace,monospace;color:#F6F8FD;font-variant-numeric:tabular-nums}
.fx-vcs__checkout{display:inline-flex;align-items:center;gap:8px;padding:14px 18px 14px 15px;border-radius:999px;appearance:none;cursor:pointer;outline:none;border:1px solid rgba(255,255,255,.55);
  color:#06131B;font:600 13.5px 'Switzer',system-ui,sans-serif;letter-spacing:-.01em;
  background:radial-gradient(circle at 20% 14%,#D9FFF3,#7EF2C6 36%,#5BCFEF 78%,#4B8BD8 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.75),inset 0 -4px 8px rgba(12,54,79,.28),0 12px 24px rgba(0,0,0,.3),0 0 22px rgba(126,242,198,.18)}
.fx-vcs__checkout:hover{transform:translateY(-2px) scale(1.03);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -4px 8px rgba(12,54,79,.24),0 18px 30px rgba(0,0,0,.36),0 0 30px rgba(126,242,198,.34)}
.fx-vcs__checkout:active{transform:scale(.96);transition-duration:.09s}
.fx-vcs__checkout:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-vcs__check-icon{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:rgba(7,19,26,.13);border:1px solid rgba(7,19,26,.15);transition:transform .4s cubic-bezier(.2,1.6,.4,1)}
.fx-vcs__checkout:hover .fx-vcs__check-icon{transform:rotate(-8deg) scale(1.08)}
.fx-vcs.is-paid .fx-vcs__checkout{background:linear-gradient(135deg,#7EF2C6,#67D4FF);box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 14px 28px rgba(0,0,0,.32),0 0 30px rgba(126,242,198,.42)}
.fx-vcs.is-paid .fx-vcs__check-icon{transform:scale(1.1)}
.fx-vcs__check-total{font-family:'Commit Mono',ui-monospace,monospace;font-size:11px;font-variant-numeric:tabular-nums;padding-left:8px;border-left:1px solid rgba(7,19,26,.18)}
.fx-vcs__checkout:disabled{cursor:default;opacity:1}

.fx-vcs__caption{display:flex;align-items:center;gap:12px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;color:#7E8AA4}
.fx-vcs__status{display:inline-flex;align-items:center;gap:7px;color:#B9C3D7}
.fx-vcs__status i{width:6px;height:6px;border-radius:50%;background:#67D4FF;box-shadow:0 0 10px rgba(103,212,255,.8);transition:background .3s,transform .35s cubic-bezier(.2,1.6,.4,1)}
.fx-vcs__status b{font-weight:400}
.fx-vcs.is-paid .fx-vcs__status{color:#D9FFF3}
.fx-vcs.is-paid .fx-vcs__status i{background:#7EF2C6;box-shadow:0 0 12px rgba(126,242,198,.9);transform:scale(1.3)}
.fx-vcs__unit{color:#66728C}
.fx-vcs__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.36)}
@keyframes fx-vcs-ring{0%{opacity:.9;transform:scale(.8)}100%{opacity:0;transform:scale(2.5)}}
@container (max-width:420px){
  .fx-vcs__inner{padding:44px 13px 18px}
  .fx-vcs__stage{height:120px}
  .fx-vcs__cart{width:min(100%,286px);padding:14px 14px;font-size:13px;gap:7px}
  .fx-vcs__split{flex-direction:column;gap:7px;width:min(100%,240px)}
  .fx-vcs__stepper{padding:4px}
  .fx-vcs__step{width:34px;height:34px}
  .fx-vcs__checkout{padding:12px 16px;font-size:13px}
  .fx-vcs__caption{flex-direction:column;gap:5px}
  .fx-vcs__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-vcs__cart,.fx-vcs__badge,.fx-vcs__cart-arrow,.fx-vcs__stepper,.fx-vcs__checkout,.fx-vcs__step,.fx-vcs__check-icon,.fx-vcs__status i,.fx-vcs__ring{transition:none !important}
  .fx-vcs__ring.is-pop{animation:none}
}
`;

const twHtml = `
<div class="fx-vcs__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-vcs__wash pointer-events-none absolute inset-0 bg-[radial-gradient(62%_58%_at_78%_22%,rgba(126,242,198,0.14),transparent_66%),radial-gradient(58%_56%_at_18%_78%,rgba(103,212,255,0.14),transparent_66%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[5] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#7EF2C6] shadow-[0_0_10px_#7EF2C6]" aria-hidden="true"></i>CART · SPLIT</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#7EF2C6]" data-read>CART · 2 ITEMS</span>
  </div>

  <div class="relative z-[3] flex w-full flex-col items-center gap-[22px]">
    <div class="fx-vcs__stage relative flex h-[112px] w-[min(100%,440px)] items-center justify-center" data-stage>
      <span class="fx-vcs__ring pointer-events-none absolute left-1/2 top-1/2 -m-[46px] size-[92px] rounded-full border-2 border-[#7EF2C6]/80 opacity-0" aria-hidden="true" data-ring></span>

      <button class="fx-vcs__cart absolute left-1/2 top-1/2 inline-flex w-[min(100%,318px)] -translate-x-1/2 -translate-y-1/2 cursor-pointer appearance-none items-center justify-center gap-2.5 rounded-full border border-white/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.15),rgba(255,255,255,0.045)_48%,rgba(126,242,198,0.07))] px-[18px] py-4 text-sm font-semibold text-[#F6F8FD] outline-none backdrop-blur-xl" type="button" data-cart>
        <span class="grid place-items-center text-[#7EF2C6]" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M3.2 4.4h2.1l1.5 7.5h7.8l1.7-5.4H6.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="15.5" r="1.3" fill="currentColor"/><circle cx="14.2" cy="15.5" r="1.3" fill="currentColor"/></svg></span>
        <span>View cart</span>
        <span class="fx-vcs__badge grid h-[22px] min-w-[22px] place-items-center rounded-full bg-[linear-gradient(135deg,#7EF2C6,#67D4FF)] px-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[11px] font-bold text-[#06131B]" data-badge>2</span>
        <span class="font-[Commit_Mono,ui-monospace,monospace] text-[11px] text-[#C8D2E6]" data-total>$86</span>
        <span class="fx-vcs__cart-arrow ml-0.5 grid place-items-center text-[#9AA6BE]" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" fill="none"><path d="M3.2 8h9.2M8.8 4.2 12.6 8l-3.8 3.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </button>

      <div class="fx-vcs__split pointer-events-none absolute left-1/2 top-1/2 flex w-[min(100%,430px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-2.5" data-split aria-hidden="true">
        <div class="fx-vcs__stepper inline-flex items-center gap-[3px] rounded-full border border-white/20 bg-[linear-gradient(145deg,rgba(255,255,255,0.13),rgba(255,255,255,0.04))] p-1.5 opacity-0 backdrop-blur-xl">
          <button class="fx-vcs__step fx-vcs__step--minus grid size-[38px] cursor-pointer appearance-none place-items-center rounded-full border border-white/15 bg-white/5 text-lg text-[#EAF0FC] outline-none disabled:cursor-not-allowed disabled:opacity-25" type="button" data-minus aria-label="Decrease quantity" disabled>−</button>
          <span class="min-w-[30px] text-center font-[Commit_Mono,ui-monospace,monospace] text-[15px] font-semibold text-[#F6F8FD]" data-qty aria-live="polite">2</span>
          <button class="fx-vcs__step fx-vcs__step--plus grid size-[38px] cursor-pointer appearance-none place-items-center rounded-full border border-white/15 bg-white/5 text-lg text-[#EAF0FC] outline-none" type="button" data-plus aria-label="Increase quantity">+</button>
        </div>
        <button class="fx-vcs__checkout inline-flex cursor-pointer appearance-none items-center gap-2 rounded-full border border-white/55 bg-[radial-gradient(circle_at_20%_14%,#D9FFF3,#7EF2C6_36%,#5BCFEF_78%,#4B8BD8_100%)] py-3.5 pl-[15px] pr-[18px] text-[13.5px] font-semibold text-[#06131B] opacity-0 outline-none" type="button" data-checkout>
          <span class="fx-vcs__check-icon grid size-6 place-items-center rounded-full border border-black/15 bg-black/10" aria-hidden="true"><svg viewBox="0 0 20 20" width="17" height="17" fill="none"><path d="m4.6 10.4 3.4 3.4 7.4-7.4" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          <span data-checkout-label>Checkout</span>
          <span class="border-l border-black/20 pl-2 font-[Commit_Mono,ui-monospace,monospace] text-[11px]" data-checkout-total>$86</span>
        </button>
      </div>
    </div>

    <div class="flex items-center gap-3 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.06em] text-[#7E8AA4]">
      <span class="fx-vcs__status inline-flex items-center gap-[7px] text-[#B9C3D7]"><i class="size-1.5 rounded-full bg-[#67D4FF]" aria-hidden="true"></i><b class="font-normal" data-status>Tap View cart to split the pill</b></span>
      <span class="text-[#66728C]">$43 each · 0 shipping</span>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">CLICK VIEW CART TO SPLIT · − / + RECALCULATES · CHECKOUT CONFIRMS</p>
</div>
`;

const twCss = `
.fx-vcs__ring.is-pop{animation:fx-vcs-ring 0.72s cubic-bezier(0.2,0.8,0.3,1)}
.fx-vcs__cart{transform:translate(-50%,-50%);box-shadow:inset 0 1px 0 rgba(255,255,255,0.3),0 16px 32px rgba(0,0,0,0.36);backdrop-filter:blur(18px) saturate(150%);transition:transform 0.52s cubic-bezier(0.18,1.45,0.34,1),opacity 0.3s,filter 0.35s,border-color 0.3s,box-shadow 0.35s}
.fx-vcs__cart:hover{transform:translate(-50%,-50%) translateY(-3px) scale(1.02);border-color:rgba(126,242,198,0.52);box-shadow:inset 0 1px 0 rgba(255,255,255,0.36),0 22px 40px rgba(0,0,0,0.44),0 0 28px rgba(126,242,198,0.16)}
.fx-vcs__cart:hover .fx-vcs__cart-arrow{transform:translateX(3px)}
.fx-vcs__cart:hover .fx-vcs__badge{transform:scale(1.16) rotate(-5deg)}
.fx-vcs__cart:active{transform:translate(-50%,-50%) scale(0.97);transition-duration:0.09s}
.fx-vcs__cart:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-vcs.is-open .fx-vcs__cart,.fx-vcs.is-paid .fx-vcs__cart{opacity:0;pointer-events:none;filter:blur(8px);transform:translate(-50%,-50%) scale(0.78)}
.fx-vcs__badge{transition:transform 0.36s cubic-bezier(0.2,1.6,0.4,1)}
.fx-vcs__cart-arrow{transition:transform 0.34s cubic-bezier(0.2,1.55,0.4,1)}
.fx-vcs.is-open .fx-vcs__split,.fx-vcs.is-paid .fx-vcs__split{pointer-events:auto}
.fx-vcs__stepper,.fx-vcs__checkout{transform:translateY(18px) scale(0.84);filter:blur(7px);pointer-events:none;transition:opacity 0.24s ease,filter 0.34s ease,transform 0.58s cubic-bezier(0.18,1.48,0.32,1)}
.fx-vcs.is-open .fx-vcs__stepper,.fx-vcs.is-open .fx-vcs__checkout,.fx-vcs.is-paid .fx-vcs__stepper,.fx-vcs.is-paid .fx-vcs__checkout{opacity:1;transform:none;filter:blur(0);pointer-events:auto}
.fx-vcs.is-open .fx-vcs__stepper,.fx-vcs.is-paid .fx-vcs__stepper{transition-delay:0.03s}
.fx-vcs.is-open .fx-vcs__checkout,.fx-vcs.is-paid .fx-vcs__checkout{transition-delay:0.1s}
.fx-vcs__stepper{box-shadow:inset 0 1px 0 rgba(255,255,255,0.22),0 12px 24px rgba(0,0,0,0.3);backdrop-filter:blur(16px)}
.fx-vcs__step{transition:transform 0.32s cubic-bezier(0.2,1.55,0.4,1),background 0.25s,border-color 0.25s,color 0.25s,opacity 0.2s}
.fx-vcs__step:hover:not(:disabled){background:rgba(126,242,198,0.18);border-color:rgba(126,242,198,0.55);color:#F6F8FD;transform:scale(1.1) rotate(-3deg)}
.fx-vcs__step:active:not(:disabled){transform:scale(0.9)}
.fx-vcs__step:focus-visible{outline:2px solid #67D4FF;outline-offset:2px}
.fx-vcs__checkout{box-shadow:inset 0 1px 0 rgba(255,255,255,0.75),inset 0 -4px 8px rgba(12,54,79,0.28),0 12px 24px rgba(0,0,0,0.3),0 0 22px rgba(126,242,198,0.18);transition:transform 0.34s cubic-bezier(0.2,1.5,0.4,1),box-shadow 0.34s,background 0.4s}
.fx-vcs__checkout:hover{transform:translateY(-2px) scale(1.03);box-shadow:inset 0 1px 0 rgba(255,255,255,0.85),inset 0 -4px 8px rgba(12,54,79,0.24),0 18px 30px rgba(0,0,0,0.36),0 0 30px rgba(126,242,198,0.34)}
.fx-vcs__checkout:active{transform:scale(0.96);transition-duration:0.09s}
.fx-vcs__checkout:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-vcs__check-icon{transition:transform 0.4s cubic-bezier(0.2,1.6,0.4,1)}
.fx-vcs__checkout:hover .fx-vcs__check-icon{transform:rotate(-8deg) scale(1.08)}
.fx-vcs.is-paid .fx-vcs__checkout{background:linear-gradient(135deg,#7EF2C6,#67D4FF);box-shadow:inset 0 1px 0 rgba(255,255,255,0.8),0 14px 28px rgba(0,0,0,0.32),0 0 30px rgba(126,242,198,0.42)}
.fx-vcs.is-paid .fx-vcs__check-icon{transform:scale(1.1)}
.fx-vcs__checkout:disabled{cursor:default;opacity:1}
.fx-vcs__status i{transition:background 0.3s,transform 0.35s cubic-bezier(0.2,1.6,0.4,1)}
.fx-vcs.is-paid .fx-vcs__status{color:#D9FFF3}
.fx-vcs.is-paid .fx-vcs__status i{background:#7EF2C6;box-shadow:0 0 12px rgba(126,242,198,0.9);transform:scale(1.3)}
@keyframes fx-vcs-ring{0%{opacity:0.9;transform:scale(0.8)}100%{opacity:0;transform:scale(2.5)}}
@media (prefers-reduced-motion:reduce){.fx-vcs__cart,.fx-vcs__badge,.fx-vcs__cart-arrow,.fx-vcs__stepper,.fx-vcs__checkout,.fx-vcs__step,.fx-vcs__check-icon,.fx-vcs__status i,.fx-vcs__ring{transition:none !important}.fx-vcs__ring.is-pop{animation:none}}
`;

function setup(root) {
  const cart = root.querySelector('[data-cart]');
  const split = root.querySelector('[data-split]');
  const minus = root.querySelector('[data-minus]');
  const plus = root.querySelector('[data-plus]');
  const qty = root.querySelector('[data-qty]');
  const badge = root.querySelector('[data-badge]');
  const total = root.querySelector('[data-total]');
  const checkout = root.querySelector('[data-checkout]');
  const checkoutLabel = root.querySelector('[data-checkout-label]');
  const checkoutTotal = root.querySelector('[data-checkout-total]');
  const read = root.querySelector('[data-read]');
  const status = root.querySelector('[data-status]');
  const ring = root.querySelector('[data-ring]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const UNIT = 43;
  let count = 2;
  let open = false;
  let paid = false;
  let paidTimer = 0;
  let resetTimer = 0;

  function paint() {
    const sum = '$' + (count * UNIT);
    qty.textContent = String(count);
    badge.textContent = String(count);
    total.textContent = sum;
    checkoutTotal.textContent = sum;
    minus.disabled = count <= 1 || paid;
    plus.disabled = count >= 9 || paid;
    checkout.disabled = paid;
    root.classList.toggle('is-open', open);
    root.classList.toggle('is-paid', paid);
    split.setAttribute('aria-hidden', open || paid ? 'false' : 'true');
    cart.setAttribute('tabindex', open || paid ? '-1' : '0');
    cart.setAttribute('aria-hidden', open || paid ? 'true' : 'false');
    checkoutLabel.textContent = paid ? 'Paid' : 'Checkout';
    if (paid) {
      read.textContent = 'PAID · ' + sum;
      status.textContent = 'Order placed · ' + sum + ' · resetting…';
    } else if (open) {
      read.textContent = 'SPLIT · ' + count + (count === 1 ? ' ITEM' : ' ITEMS');
      status.textContent = 'Adjust quantity or check out';
    } else {
      read.textContent = count === 1 ? 'CART · 1 ITEM' : 'CART · ' + count + ' ITEMS';
      status.textContent = 'Tap View cart to split the pill';
    }
  }

  function openSplit() {
    if (open || paid) return;
    open = true;
    paint();
    window.setTimeout(() => checkout.focus({ preventScroll: true }), reduce ? 0 : 160);
  }

  function closeSplit() {
    if (!open || paid) return;
    open = false;
    paint();
    cart.focus({ preventScroll: true });
  }

  function stepQty(delta) {
    if (paid) return;
    count = Math.max(1, Math.min(9, count + delta));
    paint();
  }

  function confirm() {
    if (!open || paid) return;
    paid = true;
    paint();
    ring.classList.remove('is-pop');
    void ring.offsetWidth;
    ring.classList.add('is-pop');
    window.clearTimeout(paidTimer);
    window.clearTimeout(resetTimer);
    paidTimer = window.setTimeout(() => {
      resetTimer = window.setTimeout(() => {
        paid = false;
        open = false;
        count = 2;
        paint();
        cart.focus({ preventScroll: true });
      }, 900);
    }, 1700);
  }

  function onMinus() { stepQty(-1); }
  function onPlus() { stepQty(1); }
  function onKey(event) {
    if (event.key === 'Escape' && open && !paid) {
      event.preventDefault();
      closeSplit();
    }
  }

  cart.addEventListener('click', openSplit);
  minus.addEventListener('click', onMinus);
  plus.addEventListener('click', onPlus);
  checkout.addEventListener('click', confirm);
  document.addEventListener('keydown', onKey);
  paint();

  return () => {
    window.clearTimeout(paidTimer);
    window.clearTimeout(resetTimer);
    cart.removeEventListener('click', openSplit);
    minus.removeEventListener('click', onMinus);
    plus.removeEventListener('click', onPlus);
    checkout.removeEventListener('click', confirm);
    document.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-vcs',
  componentName: 'ViewCartButtonSplit'
});

export const mount = component.mount;
export const code = component.code;
export default component;
