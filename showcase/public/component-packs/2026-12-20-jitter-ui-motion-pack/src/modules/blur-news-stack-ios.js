import { define } from '../_kit.js';

/* 14 — Blur news stack (iOS)
   A three-card news deck: the front story is sharp, the stories behind sit
   blurred and scaled back. Next, Prev, arrow keys or tapping the card cycle
   the deck and refocus the new front card from blur to sharp. */

export const meta = {
  slug: 'blur-news-stack-ios',
  name: 'Blur news stack — iOS',
  group: 'iOS Blur, Stacks & Notifications',
  blurb: 'A three-card iOS news deck where the back cards recede in blur and scale, and cycling the stack brings the next story forward with a blur-to-sharp focus pull.',
  hint: 'click the front card · Next / Prev · arrow keys cycle the deck'
};

const html = `
<div class="fx-bns__inner" data-root>
  <div class="fx-bns__wall" aria-hidden="true"><i></i><i></i></div>
  <div class="fx-bns__top">
    <span class="fx-bns__tag"><i aria-hidden="true"></i>BLUR NEWS STACK</span>
    <span class="fx-bns__read" data-read>01 / 03 · DESIGN</span>
  </div>

  <div class="fx-bns__center">
    <div class="fx-bns__head">
      <div>
        <span class="fx-bns__kicker">TODAY’S BRIEF</span>
        <h3 class="fx-bns__heading">Three things worth a look.</h3>
      </div>
      <span class="fx-bns__badge" data-badge>STORY 1</span>
    </div>

    <div class="fx-bns__deck" data-deck>
      <button class="fx-bns__card fx-bns__card--design" type="button" data-card="0" data-pos="0">
        <span class="fx-bns__card-sheen" aria-hidden="true"></span>
        <span class="fx-bns__card-top">
          <span class="fx-bns__cat">DESIGN</span>
          <span class="fx-bns__src">Form &amp; Function · 4 min</span>
        </span>
        <span class="fx-bns__title">The quiet return of tactile software</span>
        <span class="fx-bns__excerpt">Why the best interfaces now answer with weight, spring and a little restraint.</span>
        <span class="fx-bns__card-foot">
          <span class="fx-bns__author"><i aria-hidden="true">IV</i>Iris Vale</span>
          <span class="fx-bns__readmore">Read story <b aria-hidden="true">→</b></span>
        </span>
        <span class="fx-bns__orb fx-bns__orb--mint" aria-hidden="true"></span>
      </button>

      <button class="fx-bns__card fx-bns__card--motion" type="button" data-card="1" data-pos="1">
        <span class="fx-bns__card-sheen" aria-hidden="true"></span>
        <span class="fx-bns__card-top">
          <span class="fx-bns__cat">MOTION</span>
          <span class="fx-bns__src">Frame Rate · 6 min</span>
        </span>
        <span class="fx-bns__title">Timing is the interface</span>
        <span class="fx-bns__excerpt">A 40 ms delay can feel like craft. A 400 ms delay feels like a wall.</span>
        <span class="fx-bns__card-foot">
          <span class="fx-bns__author"><i aria-hidden="true">NP</i>Noah Park</span>
          <span class="fx-bns__readmore">Read story <b aria-hidden="true">→</b></span>
        </span>
        <span class="fx-bns__orb fx-bns__orb--coral" aria-hidden="true"></span>
      </button>

      <button class="fx-bns__card fx-bns__card--product" type="button" data-card="2" data-pos="2">
        <span class="fx-bns__card-sheen" aria-hidden="true"></span>
        <span class="fx-bns__card-top">
          <span class="fx-bns__cat">PRODUCT</span>
          <span class="fx-bns__src">Small Studio · 3 min</span>
        </span>
        <span class="fx-bns__title">Ship the hover state first</span>
        <span class="fx-bns__excerpt">The smallest reaction tells users whether a surface is alive before they click.</span>
        <span class="fx-bns__card-foot">
          <span class="fx-bns__author"><i aria-hidden="true">MS</i>Mina Sol</span>
          <span class="fx-bns__readmore">Read story <b aria-hidden="true">→</b></span>
        </span>
        <span class="fx-bns__orb fx-bns__orb--lilac" aria-hidden="true"></span>
      </button>
    </div>

    <div class="fx-bns__controls">
      <button class="fx-bns__arrow fx-bns__arrow--prev" type="button" data-prev aria-label="Previous story">
        <svg viewBox="0 0 18 18" width="15" height="15" fill="none" aria-hidden="true"><path d="M11.2 4.2 6.4 9l4.8 4.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="fx-bns__dots" aria-hidden="true"><i class="is-on" data-dot="0"></i><i data-dot="1"></i><i data-dot="2"></i></div>
      <button class="fx-bns__next" type="button" data-next>
        Next story
        <span class="fx-bns__next-icon" aria-hidden="true">
          <svg viewBox="0 0 18 18" width="14" height="14" fill="none"><path d="M3.6 9h10M9.8 4.8 14 9l-4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </button>
    </div>
  </div>

  <p class="fx-bns__hint">CLICK THE FRONT CARD · NEXT / PREV · ARROWS CYCLE THE DECK</p>
</div>
`;

const css = `
.fx-bns{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#090C15;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-bns,.fx-bns *,.fx-bns *::before,.fx-bns *::after{box-sizing:border-box}
.fx-bns__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 20px 24px}
.fx-bns__wall{position:absolute;inset:0;pointer-events:none;overflow:hidden;background:radial-gradient(76% 68% at 24% 12%,#243653 0%,#121A2E 46%,#080C15 80%)}
.fx-bns__wall i{position:absolute;border-radius:50%;filter:blur(28px);opacity:.7}
.fx-bns__wall i:first-child{width:48%;aspect-ratio:1;right:-8%;top:-12%;background:radial-gradient(circle at 40% 40%,#7EF2C6,#2E7BC4 50%,transparent 74%)}
.fx-bns__wall i:last-child{width:44%;aspect-ratio:1;left:-8%;bottom:-16%;background:radial-gradient(circle at 50% 50%,#FF9EB8,#7A66FF 54%,transparent 74%)}
.fx-bns__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:6;pointer-events:none}
.fx-bns__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#A9B5CB;
  border:1px solid rgba(246,248,253,.15);background:rgba(10,14,26,.55);padding:5px 9px;border-radius:999px;backdrop-filter:blur(12px)}
.fx-bns__tag i{width:5px;height:5px;border-radius:50%;background:#67D4FF;box-shadow:0 0 10px #67D4FF}
.fx-bns__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7EF2C6}

.fx-bns__center{position:relative;z-index:3;width:min(100%,386px);display:flex;flex-direction:column;gap:12px}
.fx-bns__head{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;padding:0 3px}
.fx-bns__kicker{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.15em;color:#67D4FF}
.fx-bns__heading{margin:4px 0 0;font-size:clamp(18px,3.6cqw,22px);line-height:1.05;letter-spacing:-.035em;font-weight:600;color:#F6F8FD}
.fx-bns__badge{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#A9B5CB;border:1px solid rgba(246,248,253,.15);background:rgba(246,248,253,.05);padding:4px 8px;border-radius:999px;white-space:nowrap;margin-bottom:2px}

.fx-bns__deck{position:relative;width:100%;height:236px;margin-top:12px;perspective:900px}
.fx-bns__card{position:absolute;left:0;top:0;width:100%;height:196px;text-align:left;appearance:none;cursor:pointer;outline:none;display:flex;flex-direction:column;padding:17px 17px 15px;border-radius:24px;overflow:hidden;
  border:1px solid rgba(246,248,253,.18);background:linear-gradient(150deg,rgba(52,64,96,.68),rgba(16,23,42,.84));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.26),0 20px 40px rgba(0,0,0,.4);
  backdrop-filter:blur(22px) saturate(160%);-webkit-backdrop-filter:blur(22px) saturate(160%);
  transform-origin:50% 0%;
  transition:transform .62s cubic-bezier(.18,1.12,.28,1),filter .55s ease,opacity .45s ease,border-color .3s,box-shadow .3s}
.fx-bns__card[data-pos="0"]{z-index:3;transform:translateY(26px) scale(1);filter:blur(0) saturate(1);opacity:1}
.fx-bns__card[data-pos="1"]{z-index:2;transform:translateY(6px) scale(.94);filter:blur(4px) saturate(.82);opacity:.76;pointer-events:none}
.fx-bns__card[data-pos="2"]{z-index:1;transform:translateY(-12px) scale(.88);filter:blur(9px) saturate(.65);opacity:.48;pointer-events:none}
.fx-bns__card[data-pos="0"]:hover{border-color:rgba(126,242,198,.46);box-shadow:inset 0 1px 0 rgba(255,255,255,.34),0 26px 48px rgba(0,0,0,.48),0 0 34px rgba(126,242,198,.14);transform:translateY(22px) scale(1.018)}
.fx-bns__card[data-pos="0"]:hover .fx-bns__orb{transform:scale(1.16) rotate(12deg)}
.fx-bns__card[data-pos="0"]:hover .fx-bns__readmore b{transform:translateX(4px)}
.fx-bns__card[data-pos="0"]:active{transform:translateY(26px) scale(.985);transition-duration:.1s}
.fx-bns__card:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-bns__card-sheen{position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(220px circle at var(--mx,26%) var(--my,12%),rgba(255,255,255,.18),transparent 60%)}
.fx-bns__card-top{display:flex;align-items:center;justify-content:space-between;gap:10px;position:relative;z-index:2}
.fx-bns__cat{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.13em;padding:4px 8px;border-radius:999px;border:1px solid rgba(246,248,253,.2);background:rgba(246,248,253,.08);color:#DDE7F8}
.fx-bns__src{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.04em;color:#A2AFC7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-bns__title{position:relative;z-index:2;margin-top:13px;font-size:clamp(19px,4cqw,23px);line-height:1.03;letter-spacing:-.04em;font-weight:600;color:#F6F8FD;max-width:15ch}
.fx-bns__excerpt{position:relative;z-index:2;margin-top:7px;font-size:11.5px;line-height:1.45;color:#AEBAD0;max-width:34ch;letter-spacing:-.005em}
.fx-bns__card-foot{margin-top:auto;display:flex;align-items:center;justify-content:space-between;position:relative;z-index:2}
.fx-bns__author{display:inline-flex;align-items:center;gap:7px;font-size:10px;font-weight:500;color:#C7D1E4}
.fx-bns__author i{width:23px;height:23px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;color:#07131A;background:linear-gradient(135deg,#7EF2C6,#67D4FF)}
.fx-bns__readmore{display:inline-flex;align-items:center;gap:5px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;color:#7EF2C6}
.fx-bns__readmore b{display:inline-block;font-weight:400;transition:transform .32s cubic-bezier(.2,1.6,.4,1)}
.fx-bns__orb{position:absolute;right:-16px;top:-18px;width:104px;height:104px;border-radius:50%;opacity:.46;filter:blur(1px);z-index:1;transition:transform .55s cubic-bezier(.2,1.35,.4,1)}
.fx-bns__orb--mint{background:radial-gradient(circle at 36% 32%,#D9FFF3,#7EF2C6 44%,#3E8AC4 86%)}
.fx-bns__orb--coral{background:radial-gradient(circle at 36% 32%,#FFE1D6,#FF8B73 46%,#B7A4FF 88%)}
.fx-bns__orb--lilac{background:radial-gradient(circle at 36% 32%,#EDE6FF,#B7A4FF 46%,#67D4FF 88%)}

.fx-bns__controls{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:2px}
.fx-bns__arrow{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;appearance:none;cursor:pointer;outline:none;color:#D6E0F2;
  border:1px solid rgba(246,248,253,.18);background:rgba(246,248,253,.07);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  transition:transform .34s cubic-bezier(.2,1.55,.4,1),background .25s,border-color .25s,color .25s}
.fx-bns__arrow:hover{background:rgba(246,248,253,.14);border-color:rgba(126,242,198,.5);color:#7EF2C6;transform:translateX(-3px) scale(1.07)}
.fx-bns__arrow:active{transform:scale(.92)}
.fx-bns__arrow:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-bns__dots{display:flex;align-items:center;gap:6px}
.fx-bns__dots i{width:6px;height:6px;border-radius:50%;background:rgba(246,248,253,.24);transition:width .38s cubic-bezier(.2,1.45,.4,1),background .3s}
.fx-bns__dots i.is-on{width:22px;border-radius:99px;background:linear-gradient(90deg,#7EF2C6,#67D4FF)}
.fx-bns__next{display:inline-flex;align-items:center;gap:8px;padding:10px 12px 10px 16px;border-radius:999px;appearance:none;cursor:pointer;outline:none;
  color:#F6F8FD;font:600 12px 'Switzer',system-ui,sans-serif;letter-spacing:-.005em;
  border:1px solid rgba(246,248,253,.2);background:linear-gradient(135deg,rgba(255,255,255,.14),rgba(255,255,255,.045));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.26),0 10px 22px rgba(0,0,0,.28);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  transition:transform .34s cubic-bezier(.2,1.55,.4,1),border-color .25s,box-shadow .3s}
.fx-bns__next:hover{transform:translateY(-2px);border-color:rgba(126,242,198,.52);box-shadow:inset 0 1px 0 rgba(255,255,255,.34),0 16px 28px rgba(0,0,0,.36),0 0 24px rgba(126,242,198,.16)}
.fx-bns__next:hover .fx-bns__next-icon{transform:translateX(3px);background:linear-gradient(135deg,#7EF2C6,#67D4FF);color:#06131B;border-color:transparent}
.fx-bns__next:active{transform:scale(.95)}
.fx-bns__next:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-bns__next-icon{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;border:1px solid rgba(246,248,253,.18);background:rgba(246,248,253,.08);color:#7EF2C6;transition:transform .34s cubic-bezier(.2,1.55,.4,1),background .25s,color .25s,border-color .25s}
.fx-bns__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.38);z-index:4}
@container (max-width:420px){
  .fx-bns__inner{padding:44px 13px 20px}
  .fx-bns__deck{height:226px;margin-top:8px}
  .fx-bns__card{height:196px;padding:14px 14px 12px;border-radius:21px}
  .fx-bns__title{font-size:19px;margin-top:10px}
  .fx-bns__excerpt{font-size:10.5px}
  .fx-bns__orb{width:86px;height:86px}
  .fx-bns__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-bns__card,.fx-bns__orb,.fx-bns__readmore b,.fx-bns__arrow,.fx-bns__next,.fx-bns__next-icon,.fx-bns__dots i{transition:none !important}
}
`;

const twHtml = `
<div class="fx-bns__inner absolute inset-0 flex items-center justify-center px-5 pb-6 pt-12" data-root>
  <div class="fx-bns__wall pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(76%_68%_at_24%_12%,#243653_0%,#121A2E_46%,#080C15_80%)]" aria-hidden="true">
    <i class="absolute -right-[8%] -top-[12%] aspect-square w-[48%] rounded-full bg-[radial-gradient(circle_at_40%_40%,#7EF2C6,#2E7BC4_50%,transparent_74%)] opacity-70 blur-[28px]"></i>
    <i class="absolute -bottom-[16%] -left-[8%] aspect-square w-[44%] rounded-full bg-[radial-gradient(circle_at_50%_50%,#FF9EB8,#7A66FF_54%,transparent_74%)] opacity-70 blur-[28px]"></i>
  </div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[6] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(10,14,26,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#A9B5CB] backdrop-blur-xl"><i class="size-[5px] rounded-full bg-[#67D4FF] shadow-[0_0_10px_#67D4FF]" aria-hidden="true"></i>BLUR NEWS STACK</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#7EF2C6]" data-read>01 / 03 · DESIGN</span>
  </div>

  <div class="relative z-[3] flex w-[min(100%,386px)] flex-col gap-3">
    <div class="flex items-end justify-between gap-2.5 px-[3px]">
      <div>
        <span class="font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.15em] text-[#67D4FF]">TODAY’S BRIEF</span>
        <h3 class="mb-0 mt-1 text-[clamp(18px,3.6cqw,22px)] font-semibold leading-none tracking-[-0.035em] text-[#F6F8FD]">Three things worth a look.</h3>
      </div>
      <span class="mb-0.5 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em] text-[#A9B5CB]" data-badge>STORY 1</span>
    </div>

    <div class="fx-bns__deck relative mt-3 h-[236px] w-full" data-deck>
      <button class="fx-bns__card relative flex h-[196px] w-full cursor-pointer appearance-none flex-col overflow-hidden rounded-3xl border border-white/20 bg-[linear-gradient(150deg,rgba(52,64,96,0.68),rgba(16,23,42,0.84))] p-[17px] pb-[15px] text-left outline-none backdrop-blur-2xl" type="button" data-card="0" data-pos="0">
        <span class="fx-bns__card-sheen pointer-events-none absolute inset-0 rounded-3xl" aria-hidden="true"></span>
        <span class="relative z-[2] flex items-center justify-between gap-2.5"><span class="rounded-full border border-white/20 bg-white/10 px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.13em] text-[#DDE7F8]">DESIGN</span><span class="truncate font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.04em] text-[#A2AFC7]">Form &amp; Function · 4 min</span></span>
        <span class="relative z-[2] mt-3 max-w-[15ch] text-[clamp(19px,4cqw,23px)] font-semibold leading-none tracking-[-0.04em] text-[#F6F8FD]">The quiet return of tactile software</span>
        <span class="relative z-[2] mt-[7px] max-w-[34ch] text-[11.5px] leading-snug text-[#AEBAD0]">Why the best interfaces now answer with weight, spring and a little restraint.</span>
        <span class="relative z-[2] mt-auto flex items-center justify-between"><span class="inline-flex items-center gap-[7px] text-[10px] font-medium text-[#C7D1E4]"><i class="grid size-[23px] place-items-center rounded-full bg-[linear-gradient(135deg,#7EF2C6,#67D4FF)] font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] not-italic text-[#07131A]">IV</i>Iris Vale</span><span class="inline-flex items-center gap-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.06em] text-[#7EF2C6]">Read story <b class="font-normal">→</b></span></span>
        <span class="fx-bns__orb fx-bns__orb--mint absolute -right-4 -top-[18px] z-[1] size-[104px] rounded-full bg-[radial-gradient(circle_at_36%_32%,#D9FFF3,#7EF2C6_44%,#3E8AC4_86%)] opacity-45 blur-[1px]" aria-hidden="true"></span>
      </button>

      <button class="fx-bns__card relative flex h-[196px] w-full cursor-pointer appearance-none flex-col overflow-hidden rounded-3xl border border-white/20 bg-[linear-gradient(150deg,rgba(52,64,96,0.68),rgba(16,23,42,0.84))] p-[17px] pb-[15px] text-left outline-none backdrop-blur-2xl" type="button" data-card="1" data-pos="1">
        <span class="fx-bns__card-sheen pointer-events-none absolute inset-0 rounded-3xl" aria-hidden="true"></span>
        <span class="relative z-[2] flex items-center justify-between gap-2.5"><span class="rounded-full border border-white/20 bg-white/10 px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.13em] text-[#DDE7F8]">MOTION</span><span class="truncate font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.04em] text-[#A2AFC7]">Frame Rate · 6 min</span></span>
        <span class="relative z-[2] mt-3 max-w-[15ch] text-[clamp(19px,4cqw,23px)] font-semibold leading-none tracking-[-0.04em] text-[#F6F8FD]">Timing is the interface</span>
        <span class="relative z-[2] mt-[7px] max-w-[34ch] text-[11.5px] leading-snug text-[#AEBAD0]">A 40 ms delay can feel like craft. A 400 ms delay feels like a wall.</span>
        <span class="relative z-[2] mt-auto flex items-center justify-between"><span class="inline-flex items-center gap-[7px] text-[10px] font-medium text-[#C7D1E4]"><i class="grid size-[23px] place-items-center rounded-full bg-[linear-gradient(135deg,#7EF2C6,#67D4FF)] font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] not-italic text-[#07131A]">NP</i>Noah Park</span><span class="inline-flex items-center gap-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.06em] text-[#7EF2C6]">Read story <b class="font-normal">→</b></span></span>
        <span class="fx-bns__orb fx-bns__orb--coral absolute -right-4 -top-[18px] z-[1] size-[104px] rounded-full bg-[radial-gradient(circle_at_36%_32%,#FFE1D6,#FF8B73_46%,#B7A4FF_88%)] opacity-45 blur-[1px]" aria-hidden="true"></span>
      </button>

      <button class="fx-bns__card relative flex h-[196px] w-full cursor-pointer appearance-none flex-col overflow-hidden rounded-3xl border border-white/20 bg-[linear-gradient(150deg,rgba(52,64,96,0.68),rgba(16,23,42,0.84))] p-[17px] pb-[15px] text-left outline-none backdrop-blur-2xl" type="button" data-card="2" data-pos="2">
        <span class="fx-bns__card-sheen pointer-events-none absolute inset-0 rounded-3xl" aria-hidden="true"></span>
        <span class="relative z-[2] flex items-center justify-between gap-2.5"><span class="rounded-full border border-white/20 bg-white/10 px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.13em] text-[#DDE7F8]">PRODUCT</span><span class="truncate font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.04em] text-[#A2AFC7]">Small Studio · 3 min</span></span>
        <span class="relative z-[2] mt-3 max-w-[15ch] text-[clamp(19px,4cqw,23px)] font-semibold leading-none tracking-[-0.04em] text-[#F6F8FD]">Ship the hover state first</span>
        <span class="relative z-[2] mt-[7px] max-w-[34ch] text-[11.5px] leading-snug text-[#AEBAD0]">The smallest reaction tells users whether a surface is alive before they click.</span>
        <span class="relative z-[2] mt-auto flex items-center justify-between"><span class="inline-flex items-center gap-[7px] text-[10px] font-medium text-[#C7D1E4]"><i class="grid size-[23px] place-items-center rounded-full bg-[linear-gradient(135deg,#7EF2C6,#67D4FF)] font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] not-italic text-[#07131A]">MS</i>Mina Sol</span><span class="inline-flex items-center gap-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.06em] text-[#7EF2C6]">Read story <b class="font-normal">→</b></span></span>
        <span class="fx-bns__orb fx-bns__orb--lilac absolute -right-4 -top-[18px] z-[1] size-[104px] rounded-full bg-[radial-gradient(circle_at_36%_32%,#EDE6FF,#B7A4FF_46%,#67D4FF_88%)] opacity-45 blur-[1px]" aria-hidden="true"></span>
      </button>
    </div>

    <div class="mt-0.5 flex items-center justify-center gap-3">
      <button class="fx-bns__arrow grid size-[38px] cursor-pointer appearance-none place-items-center rounded-full border border-white/20 bg-white/5 text-[#D6E0F2] outline-none backdrop-blur-xl" type="button" data-prev aria-label="Previous story"><svg viewBox="0 0 18 18" width="15" height="15" fill="none" aria-hidden="true"><path d="M11.2 4.2 6.4 9l4.8 4.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <div class="flex items-center gap-1.5" aria-hidden="true"><i class="fx-bns__dot h-1.5 w-[22px] rounded-full bg-[linear-gradient(90deg,#7EF2C6,#67D4FF)]" data-dot="0"></i><i class="fx-bns__dot size-1.5 rounded-full bg-white/25" data-dot="1"></i><i class="fx-bns__dot size-1.5 rounded-full bg-white/25" data-dot="2"></i></div>
      <button class="fx-bns__next inline-flex cursor-pointer appearance-none items-center gap-2 rounded-full border border-white/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.14),rgba(255,255,255,0.045))] py-2.5 pl-4 pr-3 text-xs font-semibold text-[#F6F8FD] outline-none backdrop-blur-xl" type="button" data-next>Next story <span class="fx-bns__next-icon grid size-6 place-items-center rounded-full border border-white/20 bg-white/10 text-[#7EF2C6]" aria-hidden="true"><svg viewBox="0 0 18 18" width="14" height="14" fill="none"><path d="M3.6 9h10M9.8 4.8 14 9l-4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 z-[4] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">CLICK THE FRONT CARD · NEXT / PREV · ARROWS CYCLE THE DECK</p>
</div>
`;

const twCss = `
.fx-bns__card{position:absolute;left:0;top:0;width:100%;height:196px;box-shadow:inset 0 1px 0 rgba(255,255,255,0.26),0 20px 40px rgba(0,0,0,0.4);backdrop-filter:blur(22px) saturate(160%);transform-origin:50% 0%;transition:transform 0.62s cubic-bezier(0.18,1.12,0.28,1),filter 0.55s ease,opacity 0.45s ease,border-color 0.3s,box-shadow 0.3s}
.fx-bns__card[data-pos="0"]{z-index:3;transform:translateY(26px) scale(1);filter:blur(0) saturate(1);opacity:1}
.fx-bns__card[data-pos="1"]{z-index:2;transform:translateY(6px) scale(0.94);filter:blur(4px) saturate(0.82);opacity:0.76;pointer-events:none}
.fx-bns__card[data-pos="2"]{z-index:1;transform:translateY(-12px) scale(0.88);filter:blur(9px) saturate(0.65);opacity:0.48;pointer-events:none}
.fx-bns__card[data-pos="0"]:hover{border-color:rgba(126,242,198,0.46);box-shadow:inset 0 1px 0 rgba(255,255,255,0.34),0 26px 48px rgba(0,0,0,0.48),0 0 34px rgba(126,242,198,0.14);transform:translateY(22px) scale(1.018)}
.fx-bns__card[data-pos="0"]:hover .fx-bns__orb{transform:scale(1.16) rotate(12deg)}
.fx-bns__card[data-pos="0"]:active{transform:translateY(26px) scale(0.985);transition-duration:0.1s}
.fx-bns__card:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-bns__card-sheen{background:radial-gradient(220px circle at var(--mx,26%) var(--my,12%),rgba(255,255,255,0.18),transparent 60%)}
.fx-bns__orb{transition:transform 0.55s cubic-bezier(0.2,1.35,0.4,1)}
.fx-bns__readmore b{transition:transform 0.32s cubic-bezier(0.2,1.6,0.4,1)}
.fx-bns__arrow{transition:transform 0.34s cubic-bezier(0.2,1.55,0.4,1),background 0.25s,border-color 0.25s,color 0.25s}
.fx-bns__arrow:hover{background:rgba(246,248,253,0.14);border-color:rgba(126,242,198,0.5);color:#7EF2C6;transform:translateX(-3px) scale(1.07)}
.fx-bns__arrow:active{transform:scale(0.92)}
.fx-bns__arrow:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-bns__dot{width:6px;height:6px;border-radius:50%;background:rgba(246,248,253,0.24);transition:width 0.38s cubic-bezier(0.2,1.45,0.4,1),background 0.3s}
.fx-bns__dot.is-on{width:22px;border-radius:99px;background:linear-gradient(90deg,#7EF2C6,#67D4FF)}
.fx-bns__next{box-shadow:inset 0 1px 0 rgba(255,255,255,0.26),0 10px 22px rgba(0,0,0,0.28);transition:transform 0.34s cubic-bezier(0.2,1.55,0.4,1),border-color 0.25s,box-shadow 0.3s}
.fx-bns__next:hover{transform:translateY(-2px);border-color:rgba(126,242,198,0.52);box-shadow:inset 0 1px 0 rgba(255,255,255,0.34),0 16px 28px rgba(0,0,0,0.36),0 0 24px rgba(126,242,198,0.16)}
.fx-bns__next:hover .fx-bns__next-icon{transform:translateX(3px);background:linear-gradient(135deg,#7EF2C6,#67D4FF);color:#06131B;border-color:transparent}
.fx-bns__next:active{transform:scale(0.95)}
.fx-bns__next:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-bns__next-icon{transition:transform 0.34s cubic-bezier(0.2,1.55,0.4,1),background 0.25s,color 0.25s,border-color 0.25s}
@media (prefers-reduced-motion:reduce){.fx-bns__card,.fx-bns__orb,.fx-bns__readmore b,.fx-bns__arrow,.fx-bns__next,.fx-bns__next-icon,.fx-bns__dot{transition:none !important}}
`;

function setup(root) {
  const cards = Array.from(root.querySelectorAll('[data-card]'));
  const next = root.querySelector('[data-next]');
  const prev = root.querySelector('[data-prev]');
  const read = root.querySelector('[data-read]');
  const badge = root.querySelector('[data-badge]');
  const dots = Array.from(root.querySelectorAll('[data-dot]'));

  const stories = [
    { cat: 'DESIGN', label: 'STORY 1' },
    { cat: 'MOTION', label: 'STORY 2' },
    { cat: 'PRODUCT', label: 'STORY 3' }
  ];

  let active = 0;

  function paint() {
    cards.forEach((card, i) => {
      const pos = (i - active + cards.length) % cards.length;
      card.dataset.pos = String(pos);
      const front = pos === 0;
      card.setAttribute('tabindex', front ? '0' : '-1');
      card.setAttribute('aria-hidden', front ? 'false' : 'true');
    });
    dots.forEach((dot, i) => dot.classList.toggle('is-on', i === active));
    read.textContent = '0' + (active + 1) + ' / 03 · ' + stories[active].cat;
    badge.textContent = stories[active].label;
  }

  function cycle(direction, focusFront) {
    active = (active + direction + cards.length) % cards.length;
    paint();
    const front = cards.find((card) => Number(card.dataset.pos) === 0);
    if (focusFront && front) front.focus({ preventScroll: true });
  }

  function onCardClick(event) {
    if (event.currentTarget.dataset.pos !== '0') return;
    cycle(1, false);
  }
  function onNext() { cycle(1, false); }
  function onPrev() { cycle(-1, false); }
  function onDeckKey(event) {
    if (event.key === 'ArrowRight') { event.preventDefault(); cycle(1, true); }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); cycle(-1, true); }
  }
  function onMove(event) {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)).toFixed(1) + '%');
    card.style.setProperty('--my', Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100)).toFixed(1) + '%');
  }

  cards.forEach((card) => {
    card.addEventListener('click', onCardClick);
    card.addEventListener('pointermove', onMove);
  });
  next.addEventListener('click', onNext);
  prev.addEventListener('click', onPrev);
  root.addEventListener('keydown', onDeckKey);
  paint();

  return () => {
    cards.forEach((card) => {
      card.removeEventListener('click', onCardClick);
      card.removeEventListener('pointermove', onMove);
    });
    next.removeEventListener('click', onNext);
    prev.removeEventListener('click', onPrev);
    root.removeEventListener('keydown', onDeckKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-bns',
  componentName: 'BlurNewsStackIos'
});

export const mount = component.mount;
export const code = component.code;
export default component;
