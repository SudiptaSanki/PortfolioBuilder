import { define } from '../_kit.js';

/* 17 — Blur article gallery
   Four editorial poster cards in a row. Hover or focus one and it snaps sharp
   while its siblings recede into focal blur; click pins the focus, Esc releases. */

export const meta = {
  slug: 'blur-article-gallery',
  name: 'Blur article gallery',
  group: 'iOS Blur, Stacks & Notifications',
  blurb: 'An editorial four-card gallery with a real focal blur: whichever card is hovered or focused sharpens and lifts while the others soften and dim, and a click pins the selection.',
  hint: 'hover or Tab a card · click to pin · Esc releases · arrows move'
};

const html = `
<div class="fx-bag__inner" data-root>
  <div class="fx-bag__wash" aria-hidden="true"></div>
  <div class="fx-bag__top">
    <span class="fx-bag__tag"><i aria-hidden="true"></i>ARTICLE GALLERY</span>
    <span class="fx-bag__read" data-read>FOCUS · NONE</span>
  </div>

  <div class="fx-bag__center">
    <div class="fx-bag__head">
      <div>
        <span class="fx-bag__kicker">EDITORIAL · 04 STORIES</span>
        <h3 class="fx-bag__heading">Read the room.</h3>
      </div>
      <span class="fx-bag__hintbadge">HOVER TO FOCUS</span>
    </div>

    <div class="fx-bag__gallery" data-gallery role="group" aria-label="Editorial stories">
      <button class="fx-bag__card" type="button" data-card="0" aria-pressed="false" aria-label="The shape of quiet — Form, 4 min">
        <span class="fx-bag__art fx-bag__art--1" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="fx-bag__card-sheen" aria-hidden="true"></span>
        <span class="fx-bag__card-body">
          <span class="fx-bag__meta"><b>FORM</b><i>4 min</i></span>
          <span class="fx-bag__title">The shape of quiet</span>
        </span>
      </button>

      <button class="fx-bag__card" type="button" data-card="1" aria-pressed="false" aria-label="Type that moves first — Type, 3 min">
        <span class="fx-bag__art fx-bag__art--2" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="fx-bag__card-sheen" aria-hidden="true"></span>
        <span class="fx-bag__card-body">
          <span class="fx-bag__meta"><b>TYPE</b><i>3 min</i></span>
          <span class="fx-bag__title">Type that moves first</span>
        </span>
      </button>

      <button class="fx-bag__card" type="button" data-card="2" aria-pressed="false" aria-label="Soft systems, hard edges — System, 5 min">
        <span class="fx-bag__art fx-bag__art--3" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="fx-bag__card-sheen" aria-hidden="true"></span>
        <span class="fx-bag__card-body">
          <span class="fx-bag__meta"><b>SYSTEM</b><i>5 min</i></span>
          <span class="fx-bag__title">Soft systems, hard edges</span>
        </span>
      </button>

      <button class="fx-bag__card" type="button" data-card="3" aria-pressed="false" aria-label="A note on rhythm — Rhythm, 2 min">
        <span class="fx-bag__art fx-bag__art--4" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="fx-bag__card-sheen" aria-hidden="true"></span>
        <span class="fx-bag__card-body">
          <span class="fx-bag__meta"><b>RHYTHM</b><i>2 min</i></span>
          <span class="fx-bag__title">A note on rhythm</span>
        </span>
      </button>
    </div>

    <div class="fx-bag__caption" aria-live="polite">
      <span class="fx-bag__cap-dot" aria-hidden="true"></span>
      <div>
        <b data-cap-title>Hover or tap a story</b>
        <i data-cap-copy>Four short reads on form, motion and the space between.</i>
      </div>
    </div>
  </div>

  <p class="fx-bag__hint">HOVER OR TAB A CARD · CLICK TO PIN · ESC RELEASES · ARROWS WALK</p>
</div>
`;

const css = `
.fx-bag{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#090C15;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-bag,.fx-bag *,.fx-bag *::before,.fx-bag *::after{box-sizing:border-box}
.fx-bag__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 20px 22px}
.fx-bag__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(60% 58% at 24% 18%,rgba(103,212,255,.14),transparent 66%),radial-gradient(62% 58% at 80% 82%,rgba(183,164,255,.15),transparent 66%),radial-gradient(44% 44% at 50% 50%,rgba(126,242,198,.09),transparent 72%)}
.fx-bag__wash::after{content:"";position:absolute;inset:0;opacity:.24;background-image:radial-gradient(rgba(246,248,253,.18) 1px,transparent 1px);background-size:24px 24px;mask-image:radial-gradient(68% 68% at 50% 48%,#000,transparent 80%)}
.fx-bag__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:6;pointer-events:none}
.fx-bag__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-bag__tag i{width:5px;height:5px;border-radius:50%;background:#B7A4FF;box-shadow:0 0 10px #B7A4FF}
.fx-bag__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#B7A4FF;font-variant-numeric:tabular-nums}

.fx-bag__center{position:relative;z-index:3;width:min(100%,520px);display:flex;flex-direction:column;gap:14px}
.fx-bag__head{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;padding:0 2px}
.fx-bag__kicker{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#67D4FF}
.fx-bag__heading{margin:4px 0 0;font-size:clamp(22px,4.4cqw,30px);line-height:1;letter-spacing:-.045em;font-weight:600;color:#F6F8FD}
.fx-bag__hintbadge{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.1em;color:#9AA6BE;border:1px solid rgba(246,248,253,.14);background:rgba(246,248,253,.05);padding:5px 8px;border-radius:999px;margin-bottom:2px;white-space:nowrap}

.fx-bag__gallery{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;height:232px;padding:8px 0}
.fx-bag__card{position:relative;display:block;appearance:none;cursor:pointer;outline:none;overflow:hidden;border-radius:20px;padding:0;text-align:left;color:#F6F8FD;
  border:1px solid rgba(246,248,253,.16);background:#111828;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 14px 28px rgba(0,0,0,.34);
  transition:transform .5s cubic-bezier(.18,1.25,.3,1),filter .42s ease,opacity .38s ease,border-color .3s,box-shadow .4s}
.fx-bag__card:hover{transform:translateY(-4px);border-color:rgba(246,248,253,.3)}
.fx-bag__card:active{transform:scale(.975);transition-duration:.1s}
.fx-bag__card:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-bag__gallery.has-focus .fx-bag__card:not(.is-focus){filter:blur(3.2px) saturate(.52);opacity:.42;transform:scale(.955)}
.fx-bag__gallery.has-focus .fx-bag__card.is-focus{transform:translateY(-5px) scale(1.035);border-color:rgba(126,242,198,.62);z-index:2;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 22px 42px rgba(0,0,0,.48),0 0 32px rgba(126,242,198,.16)}
.fx-bag__art{position:absolute;inset:0;overflow:hidden;display:block}
.fx-bag__art i{position:absolute;display:block}
.fx-bag__art--1{background:linear-gradient(155deg,#163C49,#0C1B2B 58%,#1B2340)}
.fx-bag__art--1 i:nth-child(1){width:130%;height:58%;left:-15%;top:18%;border-radius:50%;border:1.5px solid rgba(126,242,198,.78);box-shadow:0 0 26px rgba(126,242,198,.25),inset 0 0 26px rgba(126,242,198,.12);transform:rotate(-16deg)}
.fx-bag__art--1 i:nth-child(2){width:76%;aspect-ratio:1;left:18%;top:12%;border-radius:50%;background:radial-gradient(circle at 36% 30%,#D9FFF3,#7EF2C6 44%,#3E8AC4 88%);opacity:.85;filter:blur(.2px)}
.fx-bag__art--1 i:nth-child(3){width:132%;height:1px;left:-16%;top:58%;background:rgba(255,255,255,.38);transform:rotate(-18deg)}

.fx-bag__art--2{background:linear-gradient(155deg,#45213A,#241733 58%,#171B3A)}
.fx-bag__art--2 i:nth-child(1){left:12%;top:6%;font-family:'Switzer',system-ui,sans-serif;font-size:clamp(64px,12cqw,104px);font-weight:700;line-height:1;color:rgba(255,255,255,.08);content:""}
.fx-bag__art--2 i:nth-child(2){width:72%;aspect-ratio:1;right:-12%;top:16%;border-radius:50%;background:radial-gradient(circle at 34% 30%,#FFECE4,#FF8B73 48%,#B7A4FF 92%);box-shadow:0 0 28px rgba(255,139,115,.28)}
.fx-bag__art--2 i:nth-child(3){width:3px;height:64%;left:32%;top:10%;background:linear-gradient(#7EF2C6,transparent);transform:rotate(14deg);border-radius:99px}

.fx-bag__art--3{background:linear-gradient(155deg,#122A48,#0B1830 58%,#1B1B40)}
.fx-bag__art--3 i:nth-child(1){width:170%;height:130%;left:-42%;top:-12%;border-radius:50%;border:1.5px solid rgba(103,212,255,.56);transform:rotate(24deg)}
.fx-bag__art--3 i:nth-child(2){width:44%;aspect-ratio:1;left:28%;top:20%;background:linear-gradient(135deg,#67D4FF,#3B6ED6);border-radius:12px;transform:rotate(18deg);box-shadow:0 10px 22px rgba(0,0,0,.32)}
.fx-bag__art--3 i:nth-child(3){width:24%;aspect-ratio:1;right:14%;bottom:24%;background:#7EF2C6;border-radius:6px;transform:rotate(-12deg);opacity:.9}

.fx-bag__art--4{background:linear-gradient(155deg,#252046,#14182F 58%,#10262B)}
.fx-bag__art--4 i:nth-child(1){inset:-10% -40%;height:200%;background:repeating-linear-gradient(115deg,rgba(183,164,255,.34) 0 8px,transparent 8px 22px);transform:rotate(-8deg)}
.fx-bag__art--4 i:nth-child(2){width:62%;aspect-ratio:1;right:10%;top:18%;border-radius:50%;border:2px solid rgba(126,242,198,.6);box-shadow:inset 0 0 0 8px rgba(126,242,198,.08)}
.fx-bag__art--4 i:nth-child(3){width:18%;aspect-ratio:1;left:20%;bottom:20%;border-radius:50%;background:#FFB28F;box-shadow:0 0 18px rgba(255,178,143,.5)}
.fx-bag__card-sheen{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(8,12,22,0) 30%,rgba(8,12,22,.86) 100%)}
.fx-bag__card-body{position:absolute;left:0;right:0;bottom:0;padding:12px 12px 14px;display:flex;flex-direction:column;gap:7px;z-index:2}
.fx-bag__meta{display:flex;align-items:center;justify-content:space-between;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em}
.fx-bag__meta b{font-weight:400;color:#7EF2C6}
.fx-bag__meta i{font-style:normal;color:#A6B2C8}
.fx-bag__title{font-size:clamp(13px,2.1cqw,15px);line-height:1.08;letter-spacing:-.03em;font-weight:600;color:#F6F8FD;text-wrap:balance}

.fx-bag__caption{display:flex;align-items:center;gap:10px;padding:10px 13px;border-radius:15px;border:1px solid rgba(246,248,253,.12);background:rgba(246,248,253,.045);min-height:56px;
  transition:border-color .3s,background .3s}
.fx-bag__gallery.has-focus + .fx-bag__caption{border-color:rgba(126,242,198,.28);background:rgba(126,242,198,.06)}
.fx-bag__cap-dot{width:8px;height:8px;border-radius:50%;flex:none;background:#67D4FF;box-shadow:0 0 10px rgba(103,212,255,.8);transition:background .3s,transform .35s cubic-bezier(.2,1.6,.4,1)}
.fx-bag__gallery.has-focus + .fx-bag__caption .fx-bag__cap-dot{background:#7EF2C6;transform:scale(1.25)}
.fx-bag__caption b{display:block;font-size:12px;font-weight:600;letter-spacing:-.015em;color:#EDF3FD;margin-bottom:2px}
.fx-bag__caption i{display:block;font-style:normal;font-size:10.5px;line-height:1.4;color:#96A3BA}
.fx-bag__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.36)}
@container (max-width:440px){
  .fx-bag__inner{padding:44px 13px 18px}
  .fx-bag__gallery{grid-template-columns:repeat(2,minmax(0,1fr));height:236px;gap:7px;padding:6px 0}
  .fx-bag__card{border-radius:17px}
  .fx-bag__card-body{padding:9px 9px 10px;gap:5px}
  .fx-bag__title{font-size:12.5px}
  .fx-bag__caption{padding:8px 10px;min-height:52px}
  .fx-bag__caption i{font-size:9.5px}
  .fx-bag__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-bag__card,.fx-bag__cap-dot{transition:none !important}
}
`;

const twHtml = `
<div class="fx-bag__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-bag__wash pointer-events-none absolute inset-0 bg-[radial-gradient(60%_58%_at_24%_18%,rgba(103,212,255,0.14),transparent_66%),radial-gradient(62%_58%_at_80%_82%,rgba(183,164,255,0.15),transparent_66%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[6] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#B7A4FF] shadow-[0_0_10px_#B7A4FF]" aria-hidden="true"></i>ARTICLE GALLERY</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#B7A4FF]" data-read>FOCUS · NONE</span>
  </div>

  <div class="relative z-[3] flex w-[min(100%,520px)] flex-col gap-3.5">
    <div class="flex items-end justify-between gap-2.5 px-0.5">
      <div>
        <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.15em] text-[#67D4FF]">EDITORIAL · 04 STORIES</span>
        <h3 class="mb-0 mt-1 text-[clamp(22px,4.4cqw,30px)] font-semibold leading-none tracking-[-0.045em] text-[#F6F8FD]">Read the room.</h3>
      </div>
      <span class="mb-0.5 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.1em] text-[#9AA6BE]">HOVER TO FOCUS</span>
    </div>

    <div class="fx-bag__gallery grid h-[232px] grid-cols-4 gap-[9px] py-2" data-gallery role="group" aria-label="Editorial stories">
      <button class="fx-bag__card relative block cursor-pointer appearance-none overflow-hidden rounded-[20px] border border-white/15 bg-[#111828] p-0 text-left text-[#F6F8FD] outline-none" type="button" data-card="0" aria-pressed="false" aria-label="The shape of quiet — Form, 4 min">
        <span class="fx-bag__art fx-bag__art--1 absolute inset-0 block overflow-hidden bg-[linear-gradient(155deg,#163C49,#0C1B2B_58%,#1B2340)]" aria-hidden="true"><i class="absolute left-[-15%] top-[18%] block h-[58%] w-[130%] -rotate-16 rounded-[50%] border border-[#7EF2C6]/80"></i><i class="absolute left-[18%] top-[12%] block aspect-square w-[76%] rounded-full bg-[radial-gradient(circle_at_36%_30%,#D9FFF3,#7EF2C6_44%,#3E8AC4_88%)] opacity-85"></i><i class="absolute left-[-16%] top-[58%] block h-px w-[132%] -rotate-[18deg] bg-white/40"></i></span>
        <span class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,22,0)_30%,rgba(8,12,22,0.86)_100%)]" aria-hidden="true"></span>
        <span class="absolute inset-x-0 bottom-0 z-[2] flex flex-col gap-[7px] px-3 pb-3.5 pt-3"><span class="flex items-center justify-between gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em]"><b class="font-normal text-[#7EF2C6]">FORM</b><i class="not-italic text-[#A6B2C8]">4 min</i></span><span class="text-[clamp(13px,2.1cqw,15px)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F6F8FD]">The shape of quiet</span></span>
      </button>

      <button class="fx-bag__card relative block cursor-pointer appearance-none overflow-hidden rounded-[20px] border border-white/15 bg-[#111828] p-0 text-left text-[#F6F8FD] outline-none" type="button" data-card="1" aria-pressed="false" aria-label="Type that moves first — Type, 3 min">
        <span class="fx-bag__art fx-bag__art--2 absolute inset-0 block overflow-hidden bg-[linear-gradient(155deg,#45213A,#241733_58%,#171B3A)]" aria-hidden="true"><i class="absolute right-[-12%] top-[16%] block aspect-square w-[72%] rounded-full bg-[radial-gradient(circle_at_34%_30%,#FFECE4,#FF8B73_48%,#B7A4FF_92%)]"></i><i class="absolute left-[32%] top-[10%] block h-[64%] w-[3px] rotate-[14deg] rounded-full bg-[linear-gradient(#7EF2C6,transparent)]"></i><i class="absolute left-[12%] top-[6%] block h-px w-[70%] rotate-12 bg-white/30"></i></span>
        <span class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,22,0)_30%,rgba(8,12,22,0.86)_100%)]" aria-hidden="true"></span>
        <span class="absolute inset-x-0 bottom-0 z-[2] flex flex-col gap-[7px] px-3 pb-3.5 pt-3"><span class="flex items-center justify-between gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em]"><b class="font-normal text-[#7EF2C6]">TYPE</b><i class="not-italic text-[#A6B2C8]">3 min</i></span><span class="text-[clamp(13px,2.1cqw,15px)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F6F8FD]">Type that moves first</span></span>
      </button>

      <button class="fx-bag__card relative block cursor-pointer appearance-none overflow-hidden rounded-[20px] border border-white/15 bg-[#111828] p-0 text-left text-[#F6F8FD] outline-none" type="button" data-card="2" aria-pressed="false" aria-label="Soft systems, hard edges — System, 5 min">
        <span class="fx-bag__art fx-bag__art--3 absolute inset-0 block overflow-hidden bg-[linear-gradient(155deg,#122A48,#0B1830_58%,#1B1B40)]" aria-hidden="true"><i class="absolute left-[-42%] top-[-12%] block h-[130%] w-[170%] rotate-24 rounded-[50%] border border-[#67D4FF]/55"></i><i class="absolute left-[28%] top-[20%] block aspect-square w-[44%] rotate-[18deg] rounded-xl bg-[linear-gradient(135deg,#67D4FF,#3B6ED6)]"></i><i class="absolute bottom-[24%] right-[14%] block aspect-square w-[24%] -rotate-12 rounded-md bg-[#7EF2C6] opacity-90"></i></span>
        <span class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,22,0)_30%,rgba(8,12,22,0.86)_100%)]" aria-hidden="true"></span>
        <span class="absolute inset-x-0 bottom-0 z-[2] flex flex-col gap-[7px] px-3 pb-3.5 pt-3"><span class="flex items-center justify-between gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em]"><b class="font-normal text-[#7EF2C6]">SYSTEM</b><i class="not-italic text-[#A6B2C8]">5 min</i></span><span class="text-[clamp(13px,2.1cqw,15px)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F6F8FD]">Soft systems, hard edges</span></span>
      </button>

      <button class="fx-bag__card relative block cursor-pointer appearance-none overflow-hidden rounded-[20px] border border-white/15 bg-[#111828] p-0 text-left text-[#F6F8FD] outline-none" type="button" data-card="3" aria-pressed="false" aria-label="A note on rhythm — Rhythm, 2 min">
        <span class="fx-bag__art fx-bag__art--4 absolute inset-0 block overflow-hidden bg-[linear-gradient(155deg,#252046,#14182F_58%,#10262B)]" aria-hidden="true"><i class="absolute right-[10%] top-[18%] block aspect-square w-[62%] rounded-full border-2 border-[#7EF2C6]/60"></i><i class="absolute bottom-[20%] left-[20%] block aspect-square w-[18%] rounded-full bg-[#FFB28F]"></i><i class="absolute inset-[-10%_-40%] block h-[200%] -rotate-8 bg-[repeating-linear-gradient(115deg,rgba(183,164,255,0.34)_0_8px,transparent_8px_22px)]"></i></span>
        <span class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,22,0)_30%,rgba(8,12,22,0.86)_100%)]" aria-hidden="true"></span>
        <span class="absolute inset-x-0 bottom-0 z-[2] flex flex-col gap-[7px] px-3 pb-3.5 pt-3"><span class="flex items-center justify-between gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em]"><b class="font-normal text-[#7EF2C6]">RHYTHM</b><i class="not-italic text-[#A6B2C8]">2 min</i></span><span class="text-[clamp(13px,2.1cqw,15px)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F6F8FD]">A note on rhythm</span></span>
      </button>
    </div>

    <div class="flex min-h-14 items-center gap-2.5 rounded-[15px] border border-white/10 bg-white/5 px-3 py-2.5" aria-live="polite">
      <span class="fx-bag__cap-dot size-2 flex-none rounded-full bg-[#67D4FF]" aria-hidden="true"></span>
      <div><b class="mb-0.5 block text-xs font-semibold tracking-[-0.015em] text-[#EDF3FD]" data-cap-title>Hover or tap a story</b><i class="block text-[10.5px] not-italic leading-snug text-[#96A3BA]" data-cap-copy>Four short reads on form, motion and the space between.</i></div>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">HOVER OR TAB A CARD · CLICK TO PIN · ESC RELEASES · ARROWS WALK</p>
</div>
`;

const twCss = `
.fx-bag__card{box-shadow:inset 0 1px 0 rgba(255,255,255,0.18),0 14px 28px rgba(0,0,0,0.34);transition:transform 0.5s cubic-bezier(0.18,1.25,0.3,1),filter 0.42s ease,opacity 0.38s ease,border-color 0.3s,box-shadow 0.4s}
.fx-bag__card:hover{transform:translateY(-4px);border-color:rgba(246,248,253,0.3)}
.fx-bag__card:active{transform:scale(0.975);transition-duration:0.1s}
.fx-bag__card:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-bag__gallery.has-focus .fx-bag__card:not(.is-focus){filter:blur(3.2px) saturate(0.52);opacity:0.42;transform:scale(0.955)}
.fx-bag__gallery.has-focus .fx-bag__card.is-focus{transform:translateY(-5px) scale(1.035);border-color:rgba(126,242,198,0.62);z-index:2;box-shadow:inset 0 1px 0 rgba(255,255,255,0.32),0 22px 42px rgba(0,0,0,0.48),0 0 32px rgba(126,242,198,0.16)}
.fx-bag__gallery.has-focus + div{border-color:rgba(126,242,198,0.28);background:rgba(126,242,198,0.06)}
.fx-bag__cap-dot{transition:background 0.3s,transform 0.35s cubic-bezier(0.2,1.6,0.4,1)}
.fx-bag__gallery.has-focus + div .fx-bag__cap-dot{background:#7EF2C6;transform:scale(1.25)}
@media (prefers-reduced-motion:reduce){.fx-bag__card,.fx-bag__cap-dot{transition:none !important}}
`;

function setup(root) {
  const gallery = root.querySelector('[data-gallery]');
  const cards = Array.from(root.querySelectorAll('[data-card]'));
  const read = root.querySelector('[data-read]');
  const capTitle = root.querySelector('[data-cap-title]');
  const capCopy = root.querySelector('[data-cap-copy]');

  const stories = [
    { label: '01 · FORM', title: 'The shape of quiet', copy: 'Negative space is not empty — it is the pause that lets the loud parts land.' },
    { label: '02 · TYPE', title: 'Type that moves first', copy: 'Letters are the first motion component: track them tighter as the size climbs.' },
    { label: '03 · SYSTEM', title: 'Soft systems, hard edges', copy: 'A radius scale and three shadow tiers keep a product feeling like one hand made it.' },
    { label: '04 · RHYTHM', title: 'A note on rhythm', copy: 'Stagger by 60 ms, never more than 200. The eye should finish the sentence itself.' }
  ];

  let hovered = null;
  let focused = null;
  let locked = null;

  function activeIndex() {
    if (locked !== null) return locked;
    if (hovered !== null) return hovered;
    if (focused !== null) return focused;
    return null;
  }

  function paint() {
    const active = activeIndex();
    gallery.classList.toggle('has-focus', active !== null);
    cards.forEach((card, i) => {
      const isFocus = i === active;
      card.classList.toggle('is-focus', isFocus);
      card.setAttribute('aria-pressed', locked === i ? 'true' : 'false');
    });
    if (active === null) {
      read.textContent = 'FOCUS · NONE';
      capTitle.textContent = 'Hover or tap a story';
      capCopy.textContent = 'Four short reads on form, motion and the space between.';
    } else {
      const story = stories[active];
      read.textContent = 'FOCUS · ' + story.label;
      capTitle.textContent = story.title;
      capCopy.textContent = story.copy;
    }
  }

  const handlers = cards.map(() => ({}));
  function bindCard(card, i) {
    const h = handlers[i];
    h.enter = () => { hovered = i; paint(); };
    h.leave = () => { if (hovered === i) { hovered = null; paint(); } };
    h.focus = () => { focused = i; paint(); };
    h.blur = () => { if (focused === i) { focused = null; paint(); } };
    h.click = () => {
      locked = locked === i ? null : i;
      paint();
    };
    card.addEventListener('pointerenter', h.enter);
    card.addEventListener('pointerleave', h.leave);
    card.addEventListener('focus', h.focus);
    card.addEventListener('blur', h.blur);
    card.addEventListener('click', h.click);
  }

  function onKey(event) {
    if (event.key === 'Escape' && locked !== null) {
      event.preventDefault();
      locked = null;
      hovered = null;
      focused = null;
      if (document.activeElement && cards.includes(document.activeElement)) document.activeElement.blur();
      paint();
      return;
    }
    if (!cards.includes(document.activeElement)) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const i = cards.indexOf(document.activeElement);
      const step = event.key === 'ArrowRight' ? 1 : -1;
      cards[(i + step + cards.length) % cards.length].focus({ preventScroll: true });
    }
  }

  cards.forEach(bindCard);
  root.addEventListener('keydown', onKey);
  paint();

  return () => {
    root.removeEventListener('keydown', onKey);
    cards.forEach((card, i) => {
      const h = handlers[i];
      card.removeEventListener('pointerenter', h.enter);
      card.removeEventListener('pointerleave', h.leave);
      card.removeEventListener('focus', h.focus);
      card.removeEventListener('blur', h.blur);
      card.removeEventListener('click', h.click);
    });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-bag',
  componentName: 'BlurArticleGallery'
});

export const mount = component.mount;
export const code = component.code;
export default component;
