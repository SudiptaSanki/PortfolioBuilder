import { define } from '../_kit.js';

/* 07 — Prompt generate button
   An AI prompt button with a glass shimmer, a sparkling glyph and a real
   Idle → Generating → Done state cycle with a live progress readout. */

export const meta = {
  slug: 'prompt-generate-button',
  name: 'Prompt generate button',
  group: 'Prompt, Glow & Trace Buttons',
  blurb: 'An AI generate button with a shimmering glass surface and sparkle glyph that runs a full Idle → Generating → Done cycle, filling a progress bar and landing a tiny glass-lamp preview.',
  hint: 'click Generate · watch Idle → Generating → Done · resets on its own'
};

const html = `
<div class="fx-pgb__inner" data-root>
  <div class="fx-pgb__wash" aria-hidden="true"></div>
  <div class="fx-pgb__top">
    <span class="fx-pgb__tag"><i aria-hidden="true"></i>PROMPT · GENERATE</span>
    <span class="fx-pgb__hud" data-hud>IDLE</span>
  </div>

  <div class="fx-pgb__center">
    <div class="fx-pgb__card">
      <div class="fx-pgb__prompt-row">
        <span class="fx-pgb__prompt-tag">PROMPT</span>
        <p class="fx-pgb__prompt">A frosted glass toggle, mint rim light, soft studio backdrop</p>
      </div>
      <div class="fx-pgb__preview" aria-hidden="true">
        <span class="fx-pgb__lamp"><i></i></span>
        <span class="fx-pgb__preview-scan"></span>
        <span class="fx-pgb__preview-badge" data-badge>READY</span>
      </div>
    </div>

    <button class="fx-pgb__btn" type="button" data-generate aria-live="polite">
      <span class="fx-pgb__shimmer" aria-hidden="true"></span>
      <span class="fx-pgb__glyph" aria-hidden="true">
        <svg class="fx-pgb__sparkle" viewBox="0 0 24 24" width="21" height="21" fill="none">
          <path d="M12 2.6c.7 5.3 2.2 7 7.6 7.7-5.4.8-6.9 2.5-7.6 7.7-.7-5.2-2.2-6.9-7.6-7.7 5.4-.7 6.9-2.4 7.6-7.7Z" fill="currentColor"/>
          <path d="M18.4 15.4c.3 2 .9 2.7 2.9 3-2 .3-2.6 1-2.9 3-.3-2-.9-2.7-2.9-3 2-.3 2.6-1 2.9-3Z" fill="currentColor" opacity=".7"/>
        </svg>
        <svg class="fx-pgb__check" viewBox="0 0 24 24" width="21" height="21" fill="none">
          <path d="m5.4 12.4 4.2 4.2 9-9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="fx-pgb__spinner"></span>
      </span>
      <span class="fx-pgb__label" data-label>Generate</span>
      <span class="fx-pgb__chevron" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none"><path d="M3.2 8h9.2M8.8 4.2 12.6 8l-3.8 3.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
    </button>

    <div class="fx-pgb__progress" aria-hidden="true">
      <span class="fx-pgb__track"><i data-bar></i></span>
      <span class="fx-pgb__sub" data-sub>Ready when you are · 0%</span>
    </div>
  </div>

  <p class="fx-pgb__hint">CLICK GENERATE · IDLE → GENERATING → DONE</p>
</div>
`;

const css = `
.fx-pgb{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0D16;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-pgb,.fx-pgb *,.fx-pgb *::before,.fx-pgb *::after{box-sizing:border-box}
.fx-pgb__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 22px 22px}
.fx-pgb__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(64% 58% at 78% 18%,rgba(183,164,255,.17),transparent 66%),radial-gradient(62% 58% at 18% 80%,rgba(103,212,255,.14),transparent 66%),radial-gradient(46% 42% at 52% 50%,rgba(126,242,198,.09),transparent 72%)}
.fx-pgb__wash::after{content:"";position:absolute;inset:0;opacity:.24;background-image:radial-gradient(rgba(246,248,253,.18) 1px,transparent 1px);background-size:24px 24px;mask-image:radial-gradient(68% 68% at 50% 50%,#000,transparent 80%)}
.fx-pgb__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:4;pointer-events:none}
.fx-pgb__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-pgb__tag i{width:5px;height:5px;border-radius:50%;background:#B7A4FF;box-shadow:0 0 10px #B7A4FF}
.fx-pgb__hud{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#B7A4FF;transition:color .3s}
.fx-pgb.is-generating .fx-pgb__hud{color:#67D4FF}
.fx-pgb.is-done .fx-pgb__hud{color:#7EF2C6}

.fx-pgb__center{position:relative;z-index:3;width:min(100%,440px);display:flex;flex-direction:column;align-items:center;gap:16px}
.fx-pgb__card{width:100%;border-radius:22px;border:1px solid rgba(246,248,253,.14);padding:14px 15px;display:flex;gap:14px;align-items:center;
  background:linear-gradient(155deg,rgba(23,31,51,.8),rgba(10,14,26,.9));box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 16px 34px rgba(0,0,0,.32);
  backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);transition:border-color .35s,box-shadow .35s}
.fx-pgb__card:hover{border-color:rgba(183,164,255,.38);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 20px 40px rgba(0,0,0,.38)}
.fx-pgb__prompt-row{flex:1;min-width:0}
.fx-pgb__prompt-tag{display:inline-flex;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;color:#B7A4FF;margin-bottom:6px}
.fx-pgb__prompt{margin:0;font-size:11.5px;line-height:1.45;color:#B9C3D7;letter-spacing:-.005em}
.fx-pgb__preview{position:relative;width:88px;height:78px;flex:none;border-radius:15px;overflow:hidden;display:grid;place-items:center;
  border:1px solid rgba(246,248,253,.14);background:radial-gradient(80% 80% at 50% 34%,#1E2B47,#0C1120 74%)}
.fx-pgb__lamp{position:relative;width:42px;height:42px;border-radius:50%;opacity:.42;transform:scale(.86);transition:opacity .45s,transform .55s cubic-bezier(.2,1.5,.4,1),filter .45s;
  background:radial-gradient(circle at 34% 28%,#FFFFFF,#C9FFF0 22%,#7EF2C6 52%,#3E86C9 86%);
  box-shadow:inset 0 2px 4px rgba(255,255,255,.9),inset 0 -6px 10px rgba(6,34,47,.5),0 0 22px rgba(126,242,198,.4);filter:saturate(.6)}
.fx-pgb__lamp i{position:absolute;left:28%;top:18%;width:30%;height:20%;border-radius:50%;background:rgba(255,255,255,.85);filter:blur(.5px)}
.fx-pgb__preview-scan{position:absolute;inset:-20% -60%;background:linear-gradient(105deg,transparent 38%,rgba(126,242,198,.3) 50%,transparent 62%);transform:translateX(-70%);opacity:0}
.fx-pgb__preview-badge{position:absolute;right:6px;bottom:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.1em;color:#8E99B2;padding:2px 5px;border-radius:99px;background:rgba(8,11,20,.7);border:1px solid rgba(246,248,253,.1)}
.fx-pgb.is-generating .fx-pgb__lamp{opacity:.75;transform:scale(.96);filter:saturate(1.1) blur(.6px);animation:fx-pgb-breathe 1.1s ease-in-out infinite}
.fx-pgb.is-generating .fx-pgb__preview-scan{opacity:1;animation:fx-pgb-scan 1.15s ease-in-out infinite}
.fx-pgb.is-done .fx-pgb__lamp{opacity:1;transform:scale(1.05);filter:saturate(1.2);box-shadow:inset 0 2px 4px rgba(255,255,255,.92),inset 0 -6px 10px rgba(6,34,47,.45),0 0 28px rgba(126,242,198,.62)}
.fx-pgb.is-done .fx-pgb__preview-badge{color:#7EF2C6;border-color:rgba(126,242,198,.3)}

.fx-pgb__btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-width:218px;padding:15px 22px;border-radius:999px;appearance:none;cursor:pointer;outline:none;overflow:hidden;
  color:#F6F8FD;font:600 14px 'Switzer',system-ui,sans-serif;letter-spacing:-.015em;border:1px solid rgba(183,164,255,.42);
  background:linear-gradient(135deg,rgba(72,63,142,.62),rgba(27,32,60,.88) 52%,rgba(25,52,68,.84));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.24),0 14px 28px rgba(0,0,0,.34),0 0 24px rgba(183,164,255,.12);
  transition:transform .36s cubic-bezier(.2,1.45,.4,1),border-color .3s,box-shadow .35s,background .4s}
.fx-pgb__btn::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:radial-gradient(160px circle at var(--mx,30%) var(--my,20%),rgba(255,255,255,.28),transparent 58%);opacity:.8;mix-blend-mode:screen}
.fx-pgb__btn:hover{border-color:rgba(183,164,255,.78);box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 18px 34px rgba(0,0,0,.4),0 0 32px rgba(183,164,255,.26);transform:translateY(-2px) scale(1.015)}
.fx-pgb__btn:hover .fx-pgb__glyph{transform:rotate(18deg) scale(1.12)}
.fx-pgb__btn:hover .fx-pgb__chevron{transform:translateX(3px)}
.fx-pgb__btn:active{transform:translateY(0) scale(.965)}
.fx-pgb__btn:focus-visible{outline:2px solid #B7A4FF;outline-offset:3px}
.fx-pgb__btn:disabled{cursor:default}
.fx-pgb__shimmer{position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:inherit}
.fx-pgb__shimmer::after{content:"";position:absolute;inset:-10% -40%;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.36) 50%,transparent 62%);transform:translateX(-110%);transition:transform .85s cubic-bezier(.2,.7,.3,1)}
.fx-pgb__btn:hover .fx-pgb__shimmer::after{transform:translateX(110%)}
.fx-pgb.is-generating .fx-pgb__shimmer::after{animation:fx-pgb-shimmer 1.3s linear infinite}
.fx-pgb__glyph{position:relative;display:grid;place-items:center;width:22px;height:22px;flex:none;color:#D9CFFF;transition:transform .42s cubic-bezier(.2,1.6,.4,1),color .3s}
.fx-pgb__sparkle,.fx-pgb__check{position:absolute;inset:0;transition:opacity .3s,transform .45s cubic-bezier(.2,1.6,.4,1)}
.fx-pgb__check{opacity:0;transform:scale(.4) rotate(-26deg)}
.fx-pgb__spinner{position:absolute;width:20px;height:20px;border-radius:50%;border:2px solid rgba(255,255,255,.16);border-top-color:#67D4FF;opacity:0;transform:scale(.6)}
.fx-pgb.is-generating .fx-pgb__sparkle{opacity:.18;transform:scale(.7) rotate(30deg)}
.fx-pgb.is-generating .fx-pgb__spinner{opacity:1;transform:scale(1);animation:fx-pgb-spin .7s linear infinite}
.fx-pgb.is-generating .fx-pgb__glyph{color:#67D4FF}
.fx-pgb.is-done .fx-pgb__sparkle{opacity:0;transform:scale(.3) rotate(50deg)}
.fx-pgb.is-done .fx-pgb__check{opacity:1;transform:scale(1) rotate(0deg)}
.fx-pgb.is-done .fx-pgb__glyph{color:#7EF2C6}
.fx-pgb.is-done .fx-pgb__btn{background:linear-gradient(135deg,rgba(24,73,66,.82),rgba(18,46,53,.9));border-color:rgba(126,242,198,.58);box-shadow:inset 0 1px 0 rgba(255,255,255,.24),0 14px 28px rgba(0,0,0,.34),0 0 28px rgba(126,242,198,.22)}
.fx-pgb__label{position:relative;z-index:2;font-variant-numeric:tabular-nums}
.fx-pgb__chevron{position:relative;z-index:2;display:grid;place-items:center;color:currentColor;opacity:.7;transition:transform .34s cubic-bezier(.2,1.55,.4,1)}
.fx-pgb.is-generating .fx-pgb__chevron{opacity:.25}
.fx-pgb__progress{width:min(100%,300px);display:grid;gap:7px;justify-items:center}
.fx-pgb__track{width:100%;height:4px;border-radius:99px;background:rgba(246,248,253,.1);overflow:hidden}
.fx-pgb__track i{display:block;height:100%;width:0%;border-radius:inherit;background:linear-gradient(90deg,#B7A4FF,#67D4FF,#7EF2C6);box-shadow:0 0 12px rgba(126,242,198,.5);transition:width .18s linear,background .4s}
.fx-pgb__sub{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.07em;color:#8E99B2;font-variant-numeric:tabular-nums}
.fx-pgb.is-done .fx-pgb__sub{color:#7EF2C6}
.fx-pgb__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.36)}
@keyframes fx-pgb-spin{to{transform:rotate(360deg)}}
@keyframes fx-pgb-breathe{0%,100%{transform:scale(.94)}50%{transform:scale(1.04)}}
@keyframes fx-pgb-scan{0%{transform:translateX(-40%)}100%{transform:translateX(40%)}}
@keyframes fx-pgb-shimmer{0%{transform:translateX(-110%)}100%{transform:translateX(110%)}}
@container (max-width:420px){
  .fx-pgb__inner{padding:44px 14px 18px}
  .fx-pgb__card{padding:12px;gap:10px}
  .fx-pgb__preview{width:72px;height:68px}
  .fx-pgb__prompt{font-size:10.5px}
  .fx-pgb__btn{min-width:196px;padding:14px 18px;font-size:13px}
  .fx-pgb__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-pgb__btn,.fx-pgb__glyph,.fx-pgb__chevron,.fx-pgb__lamp,.fx-pgb__preview-badge,.fx-pgb__sparkle,.fx-pgb__check,.fx-pgb__track i{transition:none !important}
  .fx-pgb.is-generating .fx-pgb__lamp,.fx-pgb.is-generating .fx-pgb__spinner,.fx-pgb.is-generating .fx-pgb__shimmer::after,.fx-pgb.is-generating .fx-pgb__preview-scan{animation:none}
}
`;

const twHtml = `
<div class="fx-pgb__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-pgb__wash pointer-events-none absolute inset-0 bg-[radial-gradient(64%_58%_at_78%_18%,rgba(183,164,255,0.17),transparent_66%),radial-gradient(62%_58%_at_18%_80%,rgba(103,212,255,0.14),transparent_66%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[4] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#B7A4FF] shadow-[0_0_10px_#B7A4FF]" aria-hidden="true"></i>PROMPT · GENERATE</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.1em] text-[#B7A4FF]" data-hud>IDLE</span>
  </div>

  <div class="relative z-[3] flex w-[min(100%,440px)] flex-col items-center gap-4">
    <div class="flex w-full items-center gap-3.5 rounded-[22px] border border-white/15 bg-[linear-gradient(155deg,rgba(23,31,51,0.8),rgba(10,14,26,0.9))] p-3.5 backdrop-blur-xl">
      <div class="min-w-0 flex-1">
        <span class="mb-1.5 inline-flex font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.14em] text-[#B7A4FF]">PROMPT</span>
        <p class="m-0 text-[11.5px] leading-relaxed text-[#B9C3D7]">A frosted glass toggle, mint rim light, soft studio backdrop</p>
      </div>
      <div class="fx-pgb__preview relative grid h-[78px] w-[88px] flex-none place-items-center overflow-hidden rounded-[15px] border border-white/15 bg-[radial-gradient(80%_80%_at_50%_34%,#1E2B47,#0C1120_74%)]" aria-hidden="true">
        <span class="fx-pgb__lamp relative size-[42px] rounded-full bg-[radial-gradient(circle_at_34%_28%,#FFFFFF,#C9FFF0_22%,#7EF2C6_52%,#3E86C9_86%)] opacity-40"><i class="absolute left-[28%] top-[18%] h-[20%] w-[30%] rounded-full bg-white/85"></i></span>
        <span class="fx-pgb__preview-scan absolute inset-[-20%_-60%] opacity-0" aria-hidden="true"></span>
        <span class="fx-pgb__preview-badge absolute bottom-1.5 right-1.5 rounded-full border border-white/10 bg-[rgba(8,11,20,0.7)] px-1.5 py-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[6px] tracking-[0.1em] text-[#8E99B2]" data-badge>READY</span>
      </div>
    </div>

    <button class="fx-pgb__btn relative inline-flex cursor-pointer appearance-none items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#B7A4FF]/40 bg-[linear-gradient(135deg,rgba(72,63,142,0.62),rgba(27,32,60,0.88)_52%,rgba(25,52,68,0.84))] px-[22px] py-[15px] text-sm font-semibold text-[#F6F8FD] outline-none" type="button" data-generate aria-live="polite">
      <span class="fx-pgb__shimmer pointer-events-none absolute inset-0 overflow-hidden rounded-full" aria-hidden="true"></span>
      <span class="fx-pgb__glyph relative grid size-[22px] place-items-center text-[#D9CFFF]" aria-hidden="true">
        <svg class="fx-pgb__sparkle absolute inset-0" viewBox="0 0 24 24" width="21" height="21" fill="none"><path d="M12 2.6c.7 5.3 2.2 7.2 7.6 7.7-5.4.8-6.9 2.5-7.6 7.7-.7-5.2-2.2-6.9-7.6-7.7 5.4-.5 6.9-2.4 7.6-7.7Z" fill="currentColor"/><path d="M18.4 15.4c.3 2 .9 2.7 2.9 3-2 .3-2.6 1-2.9 3-.3-2-.9-2.7-2.9-3 2-.3 2.6-1 2.9-3Z" fill="currentColor" opacity=".7"/></svg>
        <svg class="fx-pgb__check absolute inset-0 opacity-0" viewBox="0 0 24 24" width="21" height="21" fill="none"><path d="m5.4 12.4 4.2 4.2 9-9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span class="fx-pgb__spinner absolute size-5 rounded-full border-2 border-white/15 border-t-[#67D4FF] opacity-0"></span>
      </span>
      <span class="relative z-[2] tabular-nums" data-label>Generate</span>
      <span class="fx-pgb__chevron relative z-[2] grid place-items-center opacity-70" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" fill="none"><path d="M3.2 8h9.2M8.8 4.2 12.6 8l-3.8 3.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </button>

    <div class="grid w-[min(100%,300px)] justify-items-center gap-[7px]">
      <span class="h-1 w-full overflow-hidden rounded-full bg-white/10"><i class="block h-full w-0 rounded-full bg-[linear-gradient(90deg,#B7A4FF,#67D4FF,#7EF2C6)]" data-bar></i></span>
      <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.07em] text-[#8E99B2]" data-sub>Ready when you are · 0%</span>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">CLICK GENERATE · IDLE → GENERATING → DONE</p>
</div>
`;

const twCss = `
.fx-pgb__hud{transition:color 0.3s}
.fx-pgb.is-generating .fx-pgb__hud{color:#67D4FF}
.fx-pgb.is-done .fx-pgb__hud{color:#7EF2C6}
.fx-pgb__card{transition:border-color 0.35s,box-shadow 0.35s;box-shadow:inset 0 1px 0 rgba(255,255,255,0.12),0 16px 34px rgba(0,0,0,0.32);backdrop-filter:blur(18px)}
.fx-pgb__card:hover{border-color:rgba(183,164,255,0.38);box-shadow:inset 0 1px 0 rgba(255,255,255,0.16),0 20px 40px rgba(0,0,0,0.38)}
.fx-pgb__lamp{opacity:0.42;transform:scale(0.86);filter:saturate(0.6);transition:opacity 0.45s,transform 0.55s cubic-bezier(0.2,1.5,0.4,1),filter 0.45s;box-shadow:inset 0 2px 4px rgba(255,255,255,0.9),inset 0 -6px 10px rgba(6,34,47,0.5),0 0 22px rgba(126,242,198,0.4)}
.fx-pgb__preview-scan{background:linear-gradient(105deg,transparent 38%,rgba(126,242,198,0.3) 50%,transparent 62%);transform:translateX(-70%)}
.fx-pgb.is-generating .fx-pgb__lamp{opacity:0.75;transform:scale(0.96);filter:saturate(1.1) blur(0.6px);animation:fx-pgb-breathe 1.1s ease-in-out infinite}
.fx-pgb.is-generating .fx-pgb__preview-scan{opacity:1;animation:fx-pgb-scan 1.15s ease-in-out infinite}
.fx-pgb.is-done .fx-pgb__lamp{opacity:1;transform:scale(1.05);filter:saturate(1.2);box-shadow:inset 0 2px 4px rgba(255,255,255,0.92),inset 0 -6px 10px rgba(6,34,47,0.45),0 0 28px rgba(126,242,198,0.62)}
.fx-pgb.is-done .fx-pgb__preview-badge{color:#7EF2C6;border-color:rgba(126,242,198,0.3)}
.fx-pgb__btn{box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 14px 28px rgba(0,0,0,0.34),0 0 24px rgba(183,164,255,0.12);transition:transform 0.36s cubic-bezier(0.2,1.45,0.4,1),border-color 0.3s,box-shadow 0.35s,background 0.4s}
.fx-pgb__btn::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(160px circle at var(--mx,30%) var(--my,20%),rgba(255,255,255,0.28),transparent 58%);opacity:0.8;mix-blend-mode:screen}
.fx-pgb__btn:hover{border-color:rgba(183,164,255,0.78);box-shadow:inset 0 1px 0 rgba(255,255,255,0.32),0 18px 34px rgba(0,0,0,0.4),0 0 32px rgba(183,164,255,0.26);transform:translateY(-2px) scale(1.015)}
.fx-pgb__btn:hover .fx-pgb__glyph{transform:rotate(18deg) scale(1.12)}
.fx-pgb__btn:hover .fx-pgb__chevron{transform:translateX(3px)}
.fx-pgb__btn:active{transform:translateY(0) scale(0.965)}
.fx-pgb__btn:focus-visible{outline:2px solid #B7A4FF;outline-offset:3px}
.fx-pgb__btn:disabled{cursor:default}
.fx-pgb__shimmer::after{content:"";position:absolute;inset:-10% -40%;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,0.36) 50%,transparent 62%);transform:translateX(-110%);transition:transform 0.85s cubic-bezier(0.2,0.7,0.3,1)}
.fx-pgb__btn:hover .fx-pgb__shimmer::after{transform:translateX(110%)}
.fx-pgb.is-generating .fx-pgb__shimmer::after{animation:fx-pgb-shimmer 1.3s linear infinite}
.fx-pgb__glyph{transition:transform 0.42s cubic-bezier(0.2,1.6,0.4,1),color 0.3s}
.fx-pgb__sparkle,.fx-pgb__check{transition:opacity 0.3s,transform 0.45s cubic-bezier(0.2,1.6,0.4,1)}
.fx-pgb__check{transform:scale(0.4) rotate(-26deg)}
.fx-pgb__spinner{transform:scale(0.6)}
.fx-pgb.is-generating .fx-pgb__sparkle{opacity:0.18;transform:scale(0.7) rotate(30deg)}
.fx-pgb.is-generating .fx-pgb__spinner{opacity:1;transform:scale(1);animation:fx-pgb-spin 0.7s linear infinite}
.fx-pgb.is-generating .fx-pgb__glyph{color:#67D4FF}
.fx-pgb.is-done .fx-pgb__sparkle{opacity:0;transform:scale(0.3) rotate(50deg)}
.fx-pgb.is-done .fx-pgb__check{opacity:1;transform:scale(1) rotate(0deg)}
.fx-pgb.is-done .fx-pgb__glyph{color:#7EF2C6}
.fx-pgb.is-done .fx-pgb__btn{background:linear-gradient(135deg,rgba(24,73,66,0.82),rgba(18,46,53,0.9));border-color:rgba(126,242,198,0.58);box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 14px 28px rgba(0,0,0,0.34),0 0 28px rgba(126,242,198,0.22)}
.fx-pgb.is-generating .fx-pgb__chevron{opacity:0.25}
.fx-pgb__chevron{transition:transform 0.34s cubic-bezier(0.2,1.55,0.4,1)}
.fx-pgb__track i{transition:width 0.18s linear,background 0.4s;box-shadow:0 0 12px rgba(126,242,198,0.5)}
.fx-pgb.is-done .fx-pgb__sub{color:#7EF2C6}
@keyframes fx-pgb-spin{to{transform:rotate(360deg)}}
@keyframes fx-pgb-breathe{0%,100%{transform:scale(0.94)}50%{transform:scale(1.04)}}
@keyframes fx-pgb-scan{0%{transform:translateX(-40%)}100%{transform:translateX(40%)}}
@keyframes fx-pgb-shimmer{0%{transform:translateX(-110%)}100%{transform:translateX(110%)}}
@media (prefers-reduced-motion:reduce){.fx-pgb__btn,.fx-pgb__glyph,.fx-pgb__chevron,.fx-pgb__lamp,.fx-pgb__preview-badge,.fx-pgb__sparkle,.fx-pgb__check,.fx-pgb__track i{transition:none !important}.fx-pgb.is-generating .fx-pgb__lamp,.fx-pgb.is-generating .fx-pgb__spinner,.fx-pgb.is-generating .fx-pgb__shimmer::after,.fx-pgb.is-generating .fx-pgb__preview-scan{animation:none}}
`;

function setup(root) {
  const btn = root.querySelector('[data-generate]');
  const label = root.querySelector('[data-label]');
  const hud = root.querySelector('[data-hud]');
  const sub = root.querySelector('[data-sub]');
  const bar = root.querySelector('[data-bar]');
  const badge = root.querySelector('[data-badge]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let state = 'idle';
  let raf = 0;
  let genTimer = 0;
  let doneTimer = 0;
  let resetTimer = 0;
  let start = 0;

  function clearTimers() {
    window.clearTimeout(genTimer);
    window.clearTimeout(doneTimer);
    window.clearTimeout(resetTimer);
    window.cancelAnimationFrame(raf);
  }

  function paintIdle() {
    state = 'idle';
    root.classList.remove('is-generating', 'is-done');
    label.textContent = 'Generate';
    hud.textContent = 'IDLE';
    sub.textContent = 'Ready when you are · 0%';
    bar.style.width = '0%';
    badge.textContent = 'READY';
  }

  function tick(now) {
    if (state !== 'generating') return;
    const pct = Math.min(100, ((now - start) / 1300) * 100);
    const shown = Math.round(pct);
    bar.style.width = pct.toFixed(1) + '%';
    sub.textContent = 'Composing the glass lamp · ' + shown + '%';
    if (pct < 100) raf = window.requestAnimationFrame(tick);
  }

  function finish() {
    state = 'done';
    root.classList.remove('is-generating');
    root.classList.add('is-done');
    label.textContent = 'Generated';
    hud.textContent = 'DONE';
    sub.textContent = 'Done in 1.3 s · glass lamp ready';
    bar.style.width = '100%';
    badge.textContent = '4.2 s';
    doneTimer = window.setTimeout(() => {
      resetTimer = window.setTimeout(() => {
        paintIdle();
      }, 1200);
    }, 1400);
  }

  function generate() {
    clearTimers();
    state = 'generating';
    root.classList.remove('is-done');
    root.classList.add('is-generating');
    label.textContent = 'Generating…';
    hud.textContent = 'GENERATING';
    sub.textContent = 'Composing the glass lamp · 0%';
    badge.textContent = '…';
    bar.style.width = '0%';
    start = performance.now();
    if (reduce) {
      bar.style.width = '100%';
      sub.textContent = 'Done in 1.3 s · glass lamp ready';
      genTimer = window.setTimeout(finish, 500);
    } else {
      raf = window.requestAnimationFrame(tick);
      genTimer = window.setTimeout(finish, 1320);
    }
  }

  function onMove(event) {
    const rect = btn.getBoundingClientRect();
    btn.style.setProperty('--mx', Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)).toFixed(1) + '%');
    btn.style.setProperty('--my', Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100)).toFixed(1) + '%');
  }
  function onLeave() {
    btn.style.setProperty('--mx', '30%');
    btn.style.setProperty('--my', '20%');
  }

  btn.addEventListener('click', generate);
  btn.addEventListener('pointermove', onMove);
  btn.addEventListener('pointerleave', onLeave);
  paintIdle();

  return () => {
    clearTimers();
    btn.removeEventListener('click', generate);
    btn.removeEventListener('pointermove', onMove);
    btn.removeEventListener('pointerleave', onLeave);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pgb',
  componentName: 'PromptGenerateButton'
});

export const mount = component.mount;
export const code = component.code;
export default component;
