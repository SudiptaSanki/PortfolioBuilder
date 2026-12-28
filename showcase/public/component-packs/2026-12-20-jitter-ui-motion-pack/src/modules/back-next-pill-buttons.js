import { define } from '../_kit.js';

/* 06 — Back / Next pill buttons
   Directional arrow pills with morphing shafts and a magnetic pointer pull.
   They drive a four-step card with directional slide-ins and clamped ends. */

export const meta = {
  slug: 'back-next-pill-buttons',
  name: 'Back / Next pill buttons',
  group: 'Liquid Glass & Navigation',
  blurb: 'Pill stepper buttons with arrows that stretch and glide toward the cursor on a magnetic pull, driving four cards with directional slide-and-blur transitions.',
  hint: 'hover to feel the magnetic pull · click Next / Back · arrows are clamped at the ends'
};

const html = `
<div class="fx-bnb__inner" data-root>
  <div class="fx-bnb__wash" aria-hidden="true"></div>
  <div class="fx-bnb__top">
    <span class="fx-bnb__tag"><i aria-hidden="true"></i>PILL STEPPER</span>
    <span class="fx-bnb__read" data-read>STEP 01 / 04</span>
  </div>

  <div class="fx-bnb__center">
    <div class="fx-bnb__dots" aria-hidden="true">
      <i class="is-on" data-dot="0"></i><i data-dot="1"></i><i data-dot="2"></i><i data-dot="3"></i>
    </div>

    <div class="fx-bnb__card" data-card aria-live="polite">
      <span class="fx-bnb__kicker" data-kicker>01 · EASE OUT</span>
      <h3 class="fx-bnb__title" data-title>Choose the beat.</h3>
      <p class="fx-bnb__copy" data-copy>Pick one spring curve and let it carry the whole gesture. A small overshoot reads as intent; a big one reads as a wobble.</p>
      <div class="fx-bnb__meter" aria-hidden="true"><i data-meter></i></div>
    </div>

    <div class="fx-bnb__controls">
      <button class="fx-bnb__btn fx-bnb__btn--next" type="button" data-next>
        <span class="fx-bnb__btn-label">Next</span>
        <span class="fx-bnb__arrow" aria-hidden="true"><i class="fx-bnb__shaft"></i><i class="fx-bnb__head"></i></span>
      </button>
      <button class="fx-bnb__btn fx-bnb__btn--back" type="button" data-back disabled>
        <span class="fx-bnb__arrow fx-bnb__arrow--left" aria-hidden="true"><i class="fx-bnb__shaft"></i><i class="fx-bnb__head"></i></span>
        <span class="fx-bnb__btn-label">Back</span>
      </button>
    </div>
  </div>

  <p class="fx-bnb__hint">HOVER TO FEEL THE PULL · NEXT / BACK SLIDE THE CARD</p>
</div>
`;

const css = `
.fx-bnb{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0D16;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-bnb,.fx-bnb *,.fx-bnb *::before,.fx-bnb *::after{box-sizing:border-box}
.fx-bnb__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 20px 22px}
.fx-bnb__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(62% 58% at 22% 20%,rgba(103,212,255,.14),transparent 66%),radial-gradient(64% 58% at 80% 82%,rgba(126,242,198,.13),transparent 66%),radial-gradient(42% 42% at 50% 50%,rgba(183,164,255,.08),transparent 72%)}
.fx-bnb__wash::after{content:"";position:absolute;inset:0;opacity:.24;background-image:radial-gradient(rgba(246,248,253,.17) 1px,transparent 1px);background-size:25px 25px;mask-image:radial-gradient(68% 68% at 50% 50%,#000,transparent 80%)}
.fx-bnb__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:4;pointer-events:none}
.fx-bnb__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-bnb__tag i{width:5px;height:5px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 10px #7EF2C6}
.fx-bnb__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7EF2C6;font-variant-numeric:tabular-nums}

.fx-bnb__center{position:relative;z-index:3;width:min(100%,480px);display:flex;flex-direction:column;align-items:center;gap:16px}
.fx-bnb__dots{display:flex;align-items:center;gap:7px}
.fx-bnb__dots i{width:7px;height:7px;border-radius:50%;background:rgba(246,248,253,.2);transition:width .42s cubic-bezier(.2,1.45,.4,1),background .35s,box-shadow .35s}
.fx-bnb__dots i.is-on{width:26px;border-radius:99px;background:linear-gradient(90deg,#7EF2C6,#67D4FF);box-shadow:0 0 12px rgba(103,212,255,.42)}
.fx-bnb__card{width:100%;min-height:176px;border-radius:24px;padding:22px 24px 20px;border:1px solid rgba(246,248,253,.14);
  background:linear-gradient(155deg,rgba(24,32,53,.82),rgba(10,14,26,.92));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 18px 38px rgba(0,0,0,.36);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);
  transition:border-color .35s,box-shadow .35s}
.fx-bnb__card:hover{border-color:rgba(126,242,198,.3);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 22px 44px rgba(0,0,0,.42)}
.fx-bnb__card.is-next{animation:fx-bnb-next .52s cubic-bezier(.2,1.15,.3,1)}
.fx-bnb__card.is-back{animation:fx-bnb-back .52s cubic-bezier(.2,1.15,.3,1)}
.fx-bnb__kicker{display:inline-flex;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#67D4FF;margin-bottom:10px}
.fx-bnb__title{margin:0 0 8px;font-size:clamp(22px,4.6cqw,29px);line-height:1.03;letter-spacing:-.045em;font-weight:600;color:#F6F8FD}
.fx-bnb__copy{margin:0;font-size:12.5px;line-height:1.55;color:#9AA6BE;min-height:39px}
.fx-bnb__meter{height:3px;border-radius:99px;background:rgba(246,248,253,.09);overflow:hidden;margin-top:16px}
.fx-bnb__meter i{display:block;height:100%;width:var(--p,25%);border-radius:inherit;background:linear-gradient(90deg,#7EF2C6,#67D4FF,#B7A4FF);transition:width .6s cubic-bezier(.2,1.25,.3,1);box-shadow:0 0 10px rgba(103,212,255,.4)}

.fx-bnb__controls{display:flex;flex-direction:row-reverse;align-items:center;justify-content:center;gap:10px;width:100%}
.fx-bnb__btn{position:relative;display:inline-flex;align-items:center;gap:11px;min-width:132px;justify-content:center;padding:12px 14px 12px 18px;border-radius:999px;appearance:none;cursor:pointer;outline:none;
  color:#F6F8FD;font:600 13px 'Switzer',system-ui,sans-serif;letter-spacing:-.01em;
  border:1px solid rgba(246,248,253,.2);background:linear-gradient(135deg,rgba(255,255,255,.15),rgba(255,255,255,.045));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 12px 24px rgba(0,0,0,.32);
  backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
  transform:translate3d(var(--mx,0px),calc(var(--my,0px) - 1px),0);
  transition:transform .3s cubic-bezier(.2,1.4,.4,1),border-color .28s,box-shadow .3s,background .3s,opacity .25s}
.fx-bnb__btn--next{padding:12px 14px 12px 19px;color:#07131A;border-color:rgba(255,255,255,.55);
  background:radial-gradient(circle at 22% 16%,#D9FFF3,#7EF2C6 38%,#5BCFEF 78%,#4B8BD8 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.72),inset 0 -4px 8px rgba(12,54,79,.3),0 12px 24px rgba(0,0,0,.3),0 0 22px rgba(126,242,198,.18)}
.fx-bnb__btn--back{padding:12px 19px 12px 14px}
.fx-bnb__btn:hover:not(:disabled){border-color:rgba(126,242,198,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.36),0 18px 30px rgba(0,0,0,.38),0 0 26px rgba(126,242,198,.2);transform:translate3d(var(--mx,0px),calc(var(--my,0px) - 3px),0) scale(1.025)}
.fx-bnb__btn--next:hover:not(:disabled){box-shadow:inset 0 1px 0 rgba(255,255,255,.82),inset 0 -4px 8px rgba(12,54,79,.26),0 18px 32px rgba(0,0,0,.34),0 0 30px rgba(126,242,198,.36)}
.fx-bnb__btn:active:not(:disabled){transform:translate3d(var(--mx,0px),var(--my,0px),0) scale(.955);transition-duration:.1s}
.fx-bnb__btn:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-bnb__btn:disabled{opacity:.28;cursor:not-allowed;filter:saturate(.3);pointer-events:none}
.fx-bnb__btn-label{position:relative;z-index:2}
.fx-bnb__arrow{position:relative;display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;flex:none;
  background:rgba(7,19,26,.12);border:1px solid rgba(7,19,26,.15);transition:transform .38s cubic-bezier(.2,1.55,.4,1),background .25s}
.fx-bnb__btn--back .fx-bnb__arrow{background:rgba(246,248,253,.08);border-color:rgba(246,248,253,.16)}
.fx-bnb__btn:hover:not(:disabled) .fx-bnb__arrow{transform:translateX(2px) rotate(-4deg)}
.fx-bnb__btn--back:hover:not(:disabled) .fx-bnb__arrow{transform:translateX(-2px) rotate(4deg)}
.fx-bnb__shaft{position:absolute;left:50%;top:50%;width:9px;height:1.8px;border-radius:99px;background:currentColor;transform:translate(-68%,-50%);
  transition:width .34s cubic-bezier(.2,1.5,.4,1),transform .34s cubic-bezier(.2,1.5,.4,1)}
.fx-bnb__head{position:absolute;left:50%;top:50%;width:6px;height:6px;border-top:1.8px solid currentColor;border-right:1.8px solid currentColor;
  transform:translate(-24%,-50%) rotate(45deg);transition:transform .34s cubic-bezier(.2,1.55,.4,1)}
.fx-bnb__btn:hover:not(:disabled) .fx-bnb__shaft{width:13px;transform:translate(-62%,-50%)}
.fx-bnb__btn:hover:not(:disabled) .fx-bnb__head{transform:translate(-10%,-50%) rotate(45deg)}
.fx-bnb__arrow--left{transform:scaleX(-1)}
.fx-bnb__btn--back:hover:not(:disabled) .fx-bnb__arrow--left{transform:scaleX(-1) translateX(2px) rotate(-4deg)}
.fx-bnb__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.36)}
@keyframes fx-bnb-next{0%{opacity:.2;transform:translateX(26px) scale(.985);filter:blur(7px)}100%{opacity:1;transform:none;filter:blur(0)}}
@keyframes fx-bnb-back{0%{opacity:.2;transform:translateX(-26px) scale(.985);filter:blur(7px)}100%{opacity:1;transform:none;filter:blur(0)}}
@container (max-width:420px){
  .fx-bnb__inner{padding:44px 13px 18px}
  .fx-bnb__card{padding:18px 17px 16px;min-height:184px}
  .fx-bnb__title{font-size:22px}
  .fx-bnb__copy{font-size:11.5px}
  .fx-bnb__btn{min-width:118px;font-size:12px;padding-top:11px;padding-bottom:11px}
  .fx-bnb__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-bnb__btn,.fx-bnb__arrow,.fx-bnb__shaft,.fx-bnb__head,.fx-bnb__dots i,.fx-bnb__meter i,.fx-bnb__card{transition:none !important}
  .fx-bnb__card.is-next,.fx-bnb__card.is-back{animation:none}
}
`;

const twHtml = `
<div class="fx-bnb__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-bnb__wash pointer-events-none absolute inset-0 bg-[radial-gradient(62%_58%_at_22%_20%,rgba(103,212,255,0.14),transparent_66%),radial-gradient(64%_58%_at_80%_82%,rgba(126,242,198,0.13),transparent_66%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[4] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#7EF2C6] shadow-[0_0_10px_#7EF2C6]" aria-hidden="true"></i>PILL STEPPER</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#7EF2C6]" data-read>STEP 01 / 04</span>
  </div>

  <div class="relative z-[3] flex w-[min(100%,480px)] flex-col items-center gap-4">
    <div class="flex items-center gap-[7px]" aria-hidden="true">
      <i class="fx-bnb__dot is-on h-[7px] w-[26px] rounded-full bg-[linear-gradient(90deg,#7EF2C6,#67D4FF)]" data-dot="0"></i>
      <i class="fx-bnb__dot size-[7px] rounded-full bg-white/20" data-dot="1"></i>
      <i class="fx-bnb__dot size-[7px] rounded-full bg-white/20" data-dot="2"></i>
      <i class="fx-bnb__dot size-[7px] rounded-full bg-white/20" data-dot="3"></i>
    </div>

    <div class="fx-bnb__card min-h-[176px] w-full rounded-3xl border border-white/15 bg-[linear-gradient(155deg,rgba(24,32,53,0.82),rgba(10,14,26,0.92))] px-6 pb-5 pt-[22px] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_38px_rgba(0,0,0,0.36)] backdrop-blur-xl" data-card aria-live="polite">
      <span class="mb-2.5 inline-flex font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.15em] text-[#67D4FF]" data-kicker>01 · EASE OUT</span>
      <h3 class="mb-2 mt-0 text-[clamp(22px,4.6cqw,29px)] font-semibold leading-none tracking-[-0.045em] text-[#F6F8FD]" data-title>Choose the beat.</h3>
      <p class="m-0 min-h-[39px] text-[12.5px] leading-relaxed text-[#9AA6BE]" data-copy>Pick one spring curve and let it carry the whole gesture. A small overshoot reads as intent; a big one reads as a wobble.</p>
      <div class="mt-4 h-[3px] overflow-hidden rounded-full bg-white/10" aria-hidden="true"><i class="block h-full w-[25%] rounded-full bg-[linear-gradient(90deg,#7EF2C6,#67D4FF,#B7A4FF)]" data-meter></i></div>
    </div>

    <div class="fx-bnb__controls flex w-full flex-row-reverse items-center justify-center gap-2.5">
      <button class="fx-bnb__btn fx-bnb__btn--next relative inline-flex cursor-pointer appearance-none items-center justify-center gap-2.5 rounded-full border border-white/55 bg-[radial-gradient(circle_at_22%_16%,#D9FFF3,#7EF2C6_38%,#5BCFEF_78%,#4B8BD8_100%)] py-3 pl-[19px] pr-3.5 text-[13px] font-semibold text-[#07131A] outline-none" type="button" data-next>
        <span class="relative z-[2]">Next</span>
        <span class="fx-bnb__arrow relative inline-flex size-[26px] flex-none items-center justify-center rounded-full border border-black/15 bg-black/10" aria-hidden="true"><i class="fx-bnb__shaft absolute left-1/2 top-1/2 h-[1.8px] w-[9px] -translate-x-[68%] -translate-y-1/2 rounded-full bg-current"></i><i class="fx-bnb__head absolute left-1/2 top-1/2 size-1.5 -translate-x-1/4 -translate-y-1/2 rotate-45 border-r-[1.8px] border-t-[1.8px] border-current"></i></span>
      </button>
      <button class="fx-bnb__btn fx-bnb__btn--back relative inline-flex cursor-pointer appearance-none items-center justify-center gap-2.5 rounded-full border border-white/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.15),rgba(255,255,255,0.045))] py-3 pl-3.5 pr-[19px] text-[13px] font-semibold text-[#F6F8FD] outline-none backdrop-blur-xl disabled:pointer-events-none disabled:opacity-30" type="button" data-back disabled>
        <span class="fx-bnb__arrow fx-bnb__arrow--left relative inline-flex size-[26px] flex-none -scale-x-100 items-center justify-center rounded-full border border-white/15 bg-white/10" aria-hidden="true"><i class="fx-bnb__shaft absolute left-1/2 top-1/2 h-[1.8px] w-[9px] -translate-x-[68%] -translate-y-1/2 rounded-full bg-current"></i><i class="fx-bnb__head absolute left-1/2 top-1/2 size-1.5 -translate-x-1/4 -translate-y-1/2 rotate-45 border-r-[1.8px] border-t-[1.8px] border-current"></i></span>
        <span class="relative z-[2]">Back</span>
      </button>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">HOVER TO FEEL THE PULL · NEXT / BACK SLIDE THE CARD</p>
</div>
`;

const twCss = `
.fx-bnb__dots i{transition:width 0.42s cubic-bezier(0.2,1.45,0.4,1),background 0.35s,box-shadow 0.35s}
.fx-bnb__dots i.is-on{width:26px;border-radius:99px;background:linear-gradient(90deg,#7EF2C6,#67D4FF);box-shadow:0 0 12px rgba(103,212,255,0.42)}
.fx-bnb__card{transition:border-color 0.35s,box-shadow 0.35s;box-shadow:inset 0 1px 0 rgba(255,255,255,0.12),0 18px 38px rgba(0,0,0,0.36);backdrop-filter:blur(18px)}
.fx-bnb__card:hover{border-color:rgba(126,242,198,0.3);box-shadow:inset 0 1px 0 rgba(255,255,255,0.16),0 22px 44px rgba(0,0,0,0.42)}
.fx-bnb__card.is-next{animation:fx-bnb-next 0.52s cubic-bezier(0.2,1.15,0.3,1)}
.fx-bnb__card.is-back{animation:fx-bnb-back 0.52s cubic-bezier(0.2,1.15,0.3,1)}
.fx-bnb__meter i{width:var(--p,25%);background:linear-gradient(90deg,#7EF2C6,#67D4FF,#B7A4FF);transition:width 0.6s cubic-bezier(0.2,1.25,0.3,1);box-shadow:0 0 10px rgba(103,212,255,0.4)}
.fx-bnb__btn{transform:translate3d(var(--mx,0px),calc(var(--my,0px) - 1px),0);box-shadow:inset 0 1px 0 rgba(255,255,255,0.28),0 12px 24px rgba(0,0,0,0.32);backdrop-filter:blur(16px);transition:transform 0.3s cubic-bezier(0.2,1.4,0.4,1),border-color 0.28s,box-shadow 0.3s,background 0.3s,opacity 0.25s}
.fx-bnb__btn--next{box-shadow:inset 0 1px 0 rgba(255,255,255,0.72),inset 0 -4px 8px rgba(12,54,79,0.3),0 12px 24px rgba(0,0,0,0.3),0 0 22px rgba(126,242,198,0.18)}
.fx-bnb__btn:hover:not(:disabled){border-color:rgba(126,242,198,0.6);box-shadow:inset 0 1px 0 rgba(255,255,255,0.36),0 18px 30px rgba(0,0,0,0.38),0 0 26px rgba(126,242,198,0.2);transform:translate3d(var(--mx,0px),calc(var(--my,0px) - 3px),0) scale(1.025)}
.fx-bnb__btn--next:hover:not(:disabled){box-shadow:inset 0 1px 0 rgba(255,255,255,0.82),inset 0 -4px 8px rgba(12,54,79,0.26),0 18px 32px rgba(0,0,0,0.34),0 0 30px rgba(126,242,198,0.36)}
.fx-bnb__btn:active:not(:disabled){transform:translate3d(var(--mx,0px),var(--my,0px),0) scale(0.955);transition-duration:0.1s}
.fx-bnb__btn:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-bnb__btn:disabled{opacity:0.28;cursor:not-allowed;filter:saturate(0.3);pointer-events:none}
.fx-bnb__arrow{transition:transform 0.38s cubic-bezier(0.2,1.55,0.4,1),background 0.25s}
.fx-bnb__btn:hover:not(:disabled) .fx-bnb__arrow{transform:translateX(2px) rotate(-4deg)}
.fx-bnb__btn--back:hover:not(:disabled) .fx-bnb__arrow{transform:translateX(-2px) rotate(4deg)}
.fx-bnb__shaft{transition:width 0.34s cubic-bezier(0.2,1.5,0.4,1),transform 0.34s cubic-bezier(0.2,1.5,0.4,1)}
.fx-bnb__head{transition:transform 0.34s cubic-bezier(0.2,1.55,0.4,1)}
.fx-bnb__btn:hover:not(:disabled) .fx-bnb__shaft{width:13px;transform:translate(-62%,-50%)}
.fx-bnb__btn:hover:not(:disabled) .fx-bnb__head{transform:translate(-10%,-50%) rotate(45deg)}
.fx-bnb__arrow--left{transform:scaleX(-1)}
.fx-bnb__btn--back:hover:not(:disabled) .fx-bnb__arrow--left{transform:scaleX(-1) translateX(2px) rotate(-4deg)}
@keyframes fx-bnb-next{0%{opacity:0.2;transform:translateX(26px) scale(0.985);filter:blur(7px)}100%{opacity:1;transform:none;filter:blur(0)}}
@keyframes fx-bnb-back{0%{opacity:0.2;transform:translateX(-26px) scale(0.985);filter:blur(7px)}100%{opacity:1;transform:none;filter:blur(0)}}
@media (prefers-reduced-motion:reduce){.fx-bnb__btn,.fx-bnb__arrow,.fx-bnb__shaft,.fx-bnb__head,.fx-bnb__dots i,.fx-bnb__meter i,.fx-bnb__card{transition:none !important}.fx-bnb__card.is-next,.fx-bnb__card.is-back{animation:none}}
`;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const next = root.querySelector('[data-next]');
  const back = root.querySelector('[data-back]');
  const read = root.querySelector('[data-read]');
  const kicker = root.querySelector('[data-kicker]');
  const title = root.querySelector('[data-title]');
  const copy = root.querySelector('[data-copy]');
  const meter = root.querySelector('[data-meter]');
  const dots = Array.from(root.querySelectorAll('[data-dot]'));
  const buttons = [next, back];
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const steps = [
    { kicker: '01 · EASE OUT', title: 'Choose the beat.', copy: 'Pick one spring curve and let it carry the whole gesture. A small overshoot reads as intent; a big one reads as a wobble.', p: '25%' },
    { kicker: '02 · BLUR IN', title: 'Shape the reveal.', copy: 'Start soft and slightly low. Let focus return as the card lands so the eye is pulled straight to the headline.', p: '50%' },
    { kicker: '03 · HOVER DELTA', title: 'Set the response.', copy: 'Lift two pixels, stretch the arrow and follow the pointer a little. Hover should feel answered, never chased.', p: '75%' },
    { kicker: '04 · HAND OFF', title: 'Ship the whole stack.', copy: 'Copy HTML, CSS and vanilla JS, Tailwind utilities or a zero-dependency React component. Nothing to install.', p: '100%' }
  ];

  let step = 0;

  function paint(direction) {
    const data = steps[step];
    kicker.textContent = data.kicker;
    title.textContent = data.title;
    copy.textContent = data.copy;
    meter.style.width = data.p;
    root.style.setProperty('--p', data.p);
    read.textContent = 'STEP 0' + (step + 1) + ' / 04';
    dots.forEach((dot, i) => dot.classList.toggle('is-on', i === step));
    back.disabled = step === 0;
    next.disabled = step === steps.length - 1;
    card.classList.remove('is-next', 'is-back');
    void card.offsetWidth;
    if (!reduce && direction === 'next') card.classList.add('is-next');
    if (!reduce && direction === 'back') card.classList.add('is-back');
  }

  function go(direction) {
    const nextStep = Math.max(0, Math.min(steps.length - 1, step + direction));
    if (nextStep === step) return;
    step = nextStep;
    paint(direction > 0 ? 'next' : 'back');
  }

  function magnetic(event) {
    const btn = event.currentTarget;
    if (btn.disabled) return;
    const rect = btn.getBoundingClientRect();
    const mx = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const my = ((event.clientY - rect.top) / rect.height - 0.5) * 6;
    btn.style.setProperty('--mx', mx.toFixed(2) + 'px');
    btn.style.setProperty('--my', my.toFixed(2) + 'px');
  }
  function leave(event) {
    const btn = event.currentTarget;
    btn.style.setProperty('--mx', '0px');
    btn.style.setProperty('--my', '0px');
  }

  next.addEventListener('click', () => go(1));
  back.addEventListener('click', () => go(-1));
  buttons.forEach((btn) => {
    btn.addEventListener('pointermove', magnetic);
    btn.addEventListener('pointerleave', leave);
  });
  paint('');

  return () => {
    buttons.forEach((btn) => {
      btn.removeEventListener('pointermove', magnetic);
      btn.removeEventListener('pointerleave', leave);
    });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-bnb',
  componentName: 'BackNextPillButtons'
});

export const mount = component.mount;
export const code = component.code;
export default component;
