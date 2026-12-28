import { define } from '../_kit.js';

/* 16 — Push notifications list
   A fixed-height iOS notification panel whose rows unfold their detail with a
   stagger from one Expand all control. Tapping a row toggles its unread dot
   and updates the unread counter without shifting the panel. */

export const meta = {
  slug: 'push-notifications-list',
  name: 'Push notifications list',
  group: 'iOS Blur, Stacks & Notifications',
  blurb: 'A glass notification centre with four staggered rows. Expand all unfolds every detail with per-row delay, tapping a row clears its unread pulse, and the panel never changes height.',
  hint: 'Expand all unfolds details · click rows to mark read · arrow keys move'
};

const html = `
<div class="fx-pnl__inner" data-root>
  <div class="fx-pnl__wall" aria-hidden="true"><i></i><i></i></div>
  <div class="fx-pnl__top">
    <span class="fx-pnl__tag"><i aria-hidden="true"></i>PUSH QUEUE</span>
    <span class="fx-pnl__read" data-read>4 UNREAD · COMPACT</span>
  </div>

  <section class="fx-pnl__panel" aria-label="Notifications">
    <header class="fx-pnl__head">
      <div class="fx-pnl__head-copy">
        <span class="fx-pnl__kicker">NOTIFICATION CENTRE</span>
        <h3 class="fx-pnl__heading">Today <span class="fx-pnl__count" data-count>4 unread</span></h3>
      </div>
      <button class="fx-pnl__toggle" type="button" data-toggle aria-expanded="false">
        <span data-toggle-label>Expand all</span>
        <span class="fx-pnl__chevron" aria-hidden="true">
          <svg viewBox="0 0 14 14" width="12" height="12" fill="none"><path d="M2.6 5.2 7 9.6l4.4-4.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </button>
    </header>

    <div class="fx-pnl__list" role="list" data-list>
      <div class="fx-pnl__item" role="listitem">
        <button class="fx-pnl__row is-unread" type="button" data-row="0" aria-pressed="false">
          <span class="fx-pnl__icon fx-pnl__icon--mint" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="17" height="17" fill="none"><path d="M4 4.6h12c.8 0 1.4.6 1.4 1.4v6.2c0 .8-.6 1.4-1.4 1.4H9.7L6.4 16.2v-2.6H4c-.8 0-1.4-.6-1.4-1.4V6c0-.8.6-1.4 1.4-1.4Z" fill="currentColor"/></svg>
          </span>
          <span class="fx-pnl__content">
            <span class="fx-pnl__row-top"><b class="fx-pnl__app">LUMA</b><i class="fx-pnl__time">now</i></span>
            <span class="fx-pnl__title">Maya Chen</span>
            <span class="fx-pnl__detail"><span class="fx-pnl__detail-in">Are we still on for the 6:30 studio walk? Bring the small camera.</span></span>
          </span>
          <span class="fx-pnl__dot" aria-hidden="true"></span>
        </button>
      </div>

      <div class="fx-pnl__item" role="listitem">
        <button class="fx-pnl__row is-unread" type="button" data-row="1" aria-pressed="false">
          <span class="fx-pnl__icon fx-pnl__icon--sky" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="17" height="17" fill="none"><rect x="2.8" y="4.8" width="14.4" height="10.4" rx="2.2" stroke="currentColor" stroke-width="1.6"/><path d="M2.8 8.3h14.4" stroke="currentColor" stroke-width="1.6"/></svg>
          </span>
          <span class="fx-pnl__content">
            <span class="fx-pnl__row-top"><b class="fx-pnl__app">VAULT</b><i class="fx-pnl__time">9m</i></span>
            <span class="fx-pnl__title">Payment received</span>
            <span class="fx-pnl__detail"><span class="fx-pnl__detail-in">$24.80 at Studio Coffee was approved on your Everyday card.</span></span>
          </span>
          <span class="fx-pnl__dot" aria-hidden="true"></span>
        </button>
      </div>

      <div class="fx-pnl__item" role="listitem">
        <button class="fx-pnl__row is-unread" type="button" data-row="2" aria-pressed="false">
          <span class="fx-pnl__icon fx-pnl__icon--lilac" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="17" height="17" fill="none"><path d="M3.8 15.4V9.8M7.8 15.4V5.6M11.8 15.4V8.2M15.8 15.4V4.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
          </span>
          <span class="fx-pnl__content">
            <span class="fx-pnl__row-top"><b class="fx-pnl__app">PULSE</b><i class="fx-pnl__time">1h</i></span>
            <span class="fx-pnl__title">Weekly rhythm report</span>
            <span class="fx-pnl__detail"><span class="fx-pnl__detail-in">Your focus blocks ran 18% longer this week. Friday is your quietest afternoon.</span></span>
          </span>
          <span class="fx-pnl__dot" aria-hidden="true"></span>
        </button>
      </div>

      <div class="fx-pnl__item" role="listitem">
        <button class="fx-pnl__row is-unread" type="button" data-row="3" aria-pressed="false">
          <span class="fx-pnl__icon fx-pnl__icon--coral" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="17" height="17" fill="none"><path d="M10 2.8c.5 3.8 1.6 5.2 5.4 5.7-3.8.5-4.9 1.9-5.4 5.7-.5-3.8-1.6-5.2-5.4-5.7 3.8-.5 4.9-1.9 5.4-5.7Z" fill="currentColor"/><circle cx="15" cy="14.8" r="1.5" fill="currentColor" opacity=".75"/></svg>
          </span>
          <span class="fx-pnl__content">
            <span class="fx-pnl__row-top"><b class="fx-pnl__app">FORM &amp; FUNCTION</b><i class="fx-pnl__time">3h</i></span>
            <span class="fx-pnl__title">New motion study</span>
            <span class="fx-pnl__detail"><span class="fx-pnl__detail-in">Blur-to-sharp stacks are trending again. Here is the four-minute read.</span></span>
          </span>
          <span class="fx-pnl__dot" aria-hidden="true"></span>
        </button>
      </div>
    </div>
  </section>

  <p class="fx-pnl__hint">EXPAND ALL UNFOLDS DETAILS · CLICK A ROW TO CLEAR ITS UNREAD DOT</p>
</div>
`;

const css = `
.fx-pnl{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#090C15;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-pnl,.fx-pnl *,.fx-pnl *::before,.fx-pnl *::after{box-sizing:border-box}
.fx-pnl__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;padding:44px 20px 22px}
.fx-pnl__wall{position:absolute;inset:0;pointer-events:none;overflow:hidden;background:radial-gradient(74% 68% at 26% 12%,#243758 0%,#111A2D 46%,#080C15 82%)}
.fx-pnl__wall i{position:absolute;border-radius:50%;filter:blur(26px);opacity:.68}
.fx-pnl__wall i:first-child{width:48%;aspect-ratio:1;right:-8%;top:-14%;background:radial-gradient(circle at 40% 40%,#7EF2C6,#2E7BC4 50%,transparent 74%)}
.fx-pnl__wall i:last-child{width:42%;aspect-ratio:1;left:-8%;bottom:-18%;background:radial-gradient(circle at 50% 50%,#FF9EB8,#7A66FF 54%,transparent 74%)}
.fx-pnl__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:6;pointer-events:none}
.fx-pnl__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#A9B5CB;
  border:1px solid rgba(246,248,253,.15);background:rgba(10,14,26,.55);padding:5px 9px;border-radius:999px;backdrop-filter:blur(12px)}
.fx-pnl__tag i{width:5px;height:5px;border-radius:50%;background:#67D4FF;box-shadow:0 0 10px #67D4FF}
.fx-pnl__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7EF2C6}

.fx-pnl__panel{position:relative;z-index:3;width:min(100%,420px);flex:1;min-height:0;display:flex;flex-direction:column;border-radius:26px;padding:14px 12px 12px;
  border:1px solid rgba(255,255,255,.18);background:linear-gradient(155deg,rgba(48,60,90,.58),rgba(14,21,39,.78));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 22px 46px rgba(0,0,0,.44);backdrop-filter:blur(24px) saturate(170%);-webkit-backdrop-filter:blur(24px) saturate(170%);
  transition:border-color .35s,box-shadow .35s}
.fx-pnl__panel:hover{border-color:rgba(255,255,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.36),0 26px 52px rgba(0,0,0,.5)}
.fx-pnl__head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:1px 4px 11px}
.fx-pnl__kicker{display:block;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.15em;color:#67D4FF}
.fx-pnl__heading{margin:3px 0 0;font-size:17px;font-weight:600;letter-spacing:-.03em;color:#F6F8FD;display:flex;align-items:center;gap:7px}
.fx-pnl__count{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.05em;font-weight:400;color:#7EF2C6;border:1px solid rgba(126,242,198,.28);background:rgba(126,242,198,.09);padding:3px 7px;border-radius:999px}
.fx-pnl__toggle{display:inline-flex;align-items:center;gap:6px;appearance:none;cursor:pointer;outline:none;padding:7px 9px 7px 11px;border-radius:999px;
  border:1px solid rgba(246,248,253,.18);background:rgba(246,248,253,.07);color:#DCE6F8;font:500 10.5px 'Switzer',system-ui,sans-serif;letter-spacing:-.005em;
  transition:transform .32s cubic-bezier(.2,1.55,.4,1),background .25s,border-color .25s,color .25s}
.fx-pnl__toggle:hover{transform:translateY(-2px);background:rgba(126,242,198,.14);border-color:rgba(126,242,198,.5);color:#F6F8FD}
.fx-pnl__toggle:active{transform:scale(.95)}
.fx-pnl__toggle:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-pnl__chevron{display:grid;place-items:center;color:#7EF2C6;transition:transform .4s cubic-bezier(.2,1.55,.4,1)}
.fx-pnl.is-expanded .fx-pnl__chevron{transform:rotate(180deg)}

.fx-pnl__list{flex:1;min-height:0;display:flex;flex-direction:column;gap:5px}
.fx-pnl__item{flex:1;min-height:0;display:flex}
.fx-pnl__row{flex:1;min-width:0;display:flex;align-items:center;gap:9px;padding:7px 9px;border-radius:16px;appearance:none;cursor:pointer;outline:none;text-align:left;
  border:1px solid rgba(246,248,253,.1);background:rgba(246,248,253,.045);color:#F6F8FD;
  transition:transform .34s cubic-bezier(.2,1.45,.4,1),background .25s,border-color .25s,opacity .3s}
.fx-pnl__row:hover{background:rgba(246,248,253,.09);border-color:rgba(246,248,253,.22);transform:translateY(-1px)}
.fx-pnl__row:active{transform:scale(.988)}
.fx-pnl__row:focus-visible{outline:2px solid #67D4FF;outline-offset:2px}
.fx-pnl__row.is-unread{border-color:rgba(126,242,198,.2);background:linear-gradient(135deg,rgba(126,242,198,.075),rgba(246,248,253,.035))}
.fx-pnl__row.is-unread:hover{border-color:rgba(126,242,198,.42)}
.fx-pnl__row.is-read{opacity:.6}
.fx-pnl__row.is-read .fx-pnl__title{color:#B2BDD0}
.fx-pnl__icon{display:grid;place-items:center;width:34px;height:34px;flex:none;border-radius:11px;color:#07131A;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.65),0 6px 12px rgba(0,0,0,.22);transition:transform .36s cubic-bezier(.2,1.6,.4,1)}
.fx-pnl__row:hover .fx-pnl__icon{transform:scale(1.08) rotate(-4deg)}
.fx-pnl__icon--mint{background:radial-gradient(circle at 30% 24%,#D9FFF3,#7EF2C6 50%,#49BBE0 100%)}
.fx-pnl__icon--sky{background:radial-gradient(circle at 30% 24%,#E2F8FF,#67D4FF 50%,#4B7FD8 100%)}
.fx-pnl__icon--lilac{background:radial-gradient(circle at 30% 24%,#F1EBFF,#B7A4FF 52%,#7A66DD 100%)}
.fx-pnl__icon--coral{background:radial-gradient(circle at 30% 24%,#FFECE4,#FFB28F 50%,#FF7E8A 100%)}
.fx-pnl__content{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center}
.fx-pnl__row-top{display:flex;align-items:center;gap:7px}
.fx-pnl__app{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;font-weight:400;color:#A9B5CB}
.fx-pnl__time{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;color:#7D89A3}
.fx-pnl__title{display:block;font-size:12px;font-weight:600;letter-spacing:-.015em;line-height:1.3;color:#F6F8FD;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-pnl__detail{display:grid;grid-template-rows:0fr;opacity:0;transform:translateY(-3px);
  transition:grid-template-rows .5s cubic-bezier(.2,1.1,.3,1),opacity .35s,transform .45s cubic-bezier(.2,1.1,.3,1)}
.fx-pnl__detail-in{min-height:0;overflow:hidden;display:block;font-size:10px;line-height:1.38;color:#A8B4CA;letter-spacing:-.003em}
.fx-pnl.is-expanded .fx-pnl__detail{grid-template-rows:1fr;opacity:1;transform:none}
.fx-pnl.is-expanded .fx-pnl__item:nth-child(1) .fx-pnl__detail{transition-delay:.02s}
.fx-pnl.is-expanded .fx-pnl__item:nth-child(2) .fx-pnl__detail{transition-delay:.08s}
.fx-pnl.is-expanded .fx-pnl__item:nth-child(3) .fx-pnl__detail{transition-delay:.14s}
.fx-pnl.is-expanded .fx-pnl__item:nth-child(4) .fx-pnl__detail{transition-delay:.2s}
.fx-pnl.is-expanded .fx-pnl__item:nth-child(1) .fx-pnl__row{transition-delay:.01s}
.fx-pnl.is-expanded .fx-pnl__item:nth-child(2) .fx-pnl__row{transition-delay:.05s}
.fx-pnl.is-expanded .fx-pnl__item:nth-child(3) .fx-pnl__row{transition-delay:.09s}
.fx-pnl.is-expanded .fx-pnl__item:nth-child(4) .fx-pnl__row{transition-delay:.13s}
.fx-pnl__dot{width:7px;height:7px;border-radius:50%;flex:none;background:#7EF2C6;box-shadow:0 0 10px rgba(126,242,198,.8);opacity:0;transform:scale(.4);transition:opacity .25s,transform .35s cubic-bezier(.2,1.6,.4,1),background .3s}
.fx-pnl__row.is-unread .fx-pnl__dot{opacity:1;transform:scale(1);animation:fx-pnl-pulse 2s ease-in-out infinite}
.fx-pnl__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.38);z-index:4}
@keyframes fx-pnl-pulse{0%,100%{box-shadow:0 0 0 0 rgba(126,242,198,.5),0 0 10px rgba(126,242,198,.8)}50%{box-shadow:0 0 0 5px rgba(126,242,198,0),0 0 10px rgba(126,242,198,.8)}}
@container (max-width:420px){
  .fx-pnl__inner{padding:42px 12px 18px}
  .fx-pnl__panel{padding:11px 9px 9px;border-radius:22px}
  .fx-pnl__head{padding-bottom:8px}
  .fx-pnl__heading{font-size:15px}
  .fx-pnl__row{padding:6px 7px;gap:7px;border-radius:14px}
  .fx-pnl__icon{width:30px;height:30px;border-radius:10px}
  .fx-pnl__title{font-size:11px}
  .fx-pnl__detail-in{font-size:9px}
  .fx-pnl__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-pnl__panel,.fx-pnl__toggle,.fx-pnl__chevron,.fx-pnl__row,.fx-pnl__icon,.fx-pnl__detail,.fx-pnl__dot{transition:none !important}
  .fx-pnl__row.is-unread .fx-pnl__dot{animation:none}
}
`;

const twHtml = `
<div class="fx-pnl__inner absolute inset-0 flex flex-col items-center px-5 pb-5 pt-11" data-root>
  <div class="fx-pnl__wall pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(74%_68%_at_26%_12%,#243758_0%,#111A2D_46%,#080C15_82%)]" aria-hidden="true">
    <i class="absolute -right-[8%] -top-[14%] aspect-square w-[48%] rounded-full bg-[radial-gradient(circle_at_40%_40%,#7EF2C6,#2E7BC4_50%,transparent_74%)] opacity-70 blur-[26px]"></i>
    <i class="absolute -bottom-[18%] -left-[8%] aspect-square w-[42%] rounded-full bg-[radial-gradient(circle_at_50%_50%,#FF9EB8,#7A66FF_54%,transparent_74%)] opacity-70 blur-[26px]"></i>
  </div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[6] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(10,14,26,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#A9B5CB] backdrop-blur-xl"><i class="size-[5px] rounded-full bg-[#67D4FF] shadow-[0_0_10px_#67D4FF]" aria-hidden="true"></i>PUSH QUEUE</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#7EF2C6]" data-read>4 UNREAD · COMPACT</span>
  </div>

  <section class="fx-pnl__panel relative z-[3] flex min-h-0 w-[min(100%,420px)] flex-1 flex-col rounded-[26px] border border-white/20 bg-[linear-gradient(155deg,rgba(48,60,90,0.58),rgba(14,21,39,0.78))] px-3 pb-3 pt-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_22px_46px_rgba(0,0,0,0.44)] backdrop-blur-2xl" aria-label="Notifications">
    <header class="flex items-center justify-between gap-2.5 px-1 pb-[11px] pt-px">
      <div>
        <span class="block font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.15em] text-[#67D4FF]">NOTIFICATION CENTRE</span>
        <h3 class="mb-0 mt-[3px] flex items-center gap-[7px] text-[17px] font-semibold tracking-[-0.03em] text-[#F6F8FD]">Today <span class="rounded-full border border-[#7EF2C6]/30 bg-[#7EF2C6]/10 px-[7px] py-[3px] font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-normal tracking-[0.05em] text-[#7EF2C6]" data-count>4 unread</span></h3>
      </div>
      <button class="fx-pnl__toggle inline-flex cursor-pointer appearance-none items-center gap-1.5 rounded-full border border-white/20 bg-white/5 py-[7px] pl-[11px] pr-[9px] text-[10.5px] font-medium text-[#DCE6F8] outline-none" type="button" data-toggle aria-expanded="false">
        <span data-toggle-label>Expand all</span>
        <span class="fx-pnl__chevron grid place-items-center text-[#7EF2C6]" aria-hidden="true"><svg viewBox="0 0 14 14" width="12" height="12" fill="none"><path d="M2.6 5.2 7 9.6l4.4-4.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </button>
    </header>

    <div class="flex min-h-0 flex-1 flex-col gap-[5px]" role="list" data-list>
      <div class="flex min-h-0 flex-1" role="listitem">
        <button class="fx-pnl__row is-unread flex min-w-0 flex-1 cursor-pointer appearance-none items-center gap-[9px] rounded-2xl border border-[#7EF2C6]/20 bg-[linear-gradient(135deg,rgba(126,242,198,0.075),rgba(246,248,253,0.035))] px-[9px] py-[7px] text-left text-[#F6F8FD] outline-none" type="button" data-row="0" aria-pressed="false">
          <span class="grid size-[34px] flex-none place-items-center rounded-[11px] bg-[radial-gradient(circle_at_30%_24%,#D9FFF3,#7EF2C6_50%,#49BBE0_100%)] text-[#07131A]" aria-hidden="true"><svg viewBox="0 0 20 20" width="17" height="17" fill="none"><path d="M4 4.6h12c.8 0 1.4.6 1.4 1.4v6.2c0 .8-.6 1.4-1.4 1.4H9.7L6.4 16.2v-2.6H4c-.8 0-1.4-.6-1.4-1.4V6c0-.8.6-1.4 1.4-1.4Z" fill="currentColor"/></svg></span>
          <span class="flex min-w-0 flex-1 flex-col justify-center">
            <span class="flex items-center gap-[7px]"><b class="font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] font-normal tracking-[0.12em] text-[#A9B5CB]">LUMA</b><i class="font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] not-italic text-[#7D89A3]">now</i></span>
            <span class="block truncate text-xs font-semibold leading-tight tracking-[-0.015em] text-[#F6F8FD]">Maya Chen</span>
            <span class="fx-pnl__detail grid grid-rows-[0fr] opacity-0"><span class="block min-h-0 overflow-hidden text-[10px] leading-snug text-[#A8B4CA]">Are we still on for the 6:30 studio walk? Bring the small camera.</span></span>
          </span>
          <span class="fx-pnl__dot size-[7px] flex-none rounded-full bg-[#7EF2C6]" aria-hidden="true"></span>
        </button>
      </div>
      <div class="flex min-h-0 flex-1" role="listitem">
        <button class="fx-pnl__row is-unread flex min-w-0 flex-1 cursor-pointer appearance-none items-center gap-[9px] rounded-2xl border border-[#7EF2C6]/20 bg-[linear-gradient(135deg,rgba(126,242,198,0.075),rgba(246,248,253,0.035))] px-[9px] py-[7px] text-left text-[#F6F8FD] outline-none" type="button" data-row="1" aria-pressed="false">
          <span class="grid size-[34px] flex-none place-items-center rounded-[11px] bg-[radial-gradient(circle_at_30%_24%,#E2F8FF,#67D4FF_50%,#4B7FD8_100%)] text-[#07131A]" aria-hidden="true"><svg viewBox="0 0 20 20" width="17" height="17" fill="none"><rect x="2.8" y="4.8" width="14.4" height="10.4" rx="2.2" stroke="currentColor" stroke-width="1.6"/><path d="M2.8 8.3h14.4" stroke="currentColor" stroke-width="1.6"/></svg></span>
          <span class="flex min-w-0 flex-1 flex-col justify-center">
            <span class="flex items-center gap-[7px]"><b class="font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] font-normal tracking-[0.12em] text-[#A9B5CB]">VAULT</b><i class="font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] not-italic text-[#7D89A3]">9m</i></span>
            <span class="block truncate text-xs font-semibold leading-tight tracking-[-0.015em] text-[#F6F8FD]">Payment received</span>
            <span class="fx-pnl__detail grid grid-rows-[0fr] opacity-0"><span class="block min-h-0 overflow-hidden text-[10px] leading-snug text-[#A8B4CA]">$24.80 at Studio Coffee was approved on your Everyday card.</span></span>
          </span>
          <span class="fx-pnl__dot size-[7px] flex-none rounded-full bg-[#7EF2C6]" aria-hidden="true"></span>
        </button>
      </div>
      <div class="flex min-h-0 flex-1" role="listitem">
        <button class="fx-pnl__row is-unread flex min-w-0 flex-1 cursor-pointer appearance-none items-center gap-[9px] rounded-2xl border border-[#7EF2C6]/20 bg-[linear-gradient(135deg,rgba(126,242,198,0.075),rgba(246,248,253,0.035))] px-[9px] py-[7px] text-left text-[#F6F8FD] outline-none" type="button" data-row="2" aria-pressed="false">
          <span class="grid size-[34px] flex-none place-items-center rounded-[11px] bg-[radial-gradient(circle_at_30%_24%,#F1EBFF,#B7A4FF_52%,#7A66DD_100%)] text-[#07131A]" aria-hidden="true"><svg viewBox="0 0 20 20" width="17" height="17" fill="none"><path d="M3.8 15.4V9.8M7.8 15.4V5.6M11.8 15.4V8.2M15.8 15.4V4.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></span>
          <span class="flex min-w-0 flex-1 flex-col justify-center">
            <span class="flex items-center gap-[7px]"><b class="font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] font-normal tracking-[0.12em] text-[#A9B5CB]">PULSE</b><i class="font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] not-italic text-[#7D89A3]">1h</i></span>
            <span class="block truncate text-xs font-semibold leading-tight tracking-[-0.015em] text-[#F6F8FD]">Weekly rhythm report</span>
            <span class="fx-pnl__detail grid grid-rows-[0fr] opacity-0"><span class="block min-h-0 overflow-hidden text-[10px] leading-snug text-[#A8B4CA]">Your focus blocks ran 18% longer this week. Friday is your quietest afternoon.</span></span>
          </span>
          <span class="fx-pnl__dot size-[7px] flex-none rounded-full bg-[#7EF2C6]" aria-hidden="true"></span>
        </button>
      </div>
      <div class="flex min-h-0 flex-1" role="listitem">
        <button class="fx-pnl__row is-unread flex min-w-0 flex-1 cursor-pointer appearance-none items-center gap-[9px] rounded-2xl border border-[#7EF2C6]/20 bg-[linear-gradient(135deg,rgba(126,242,198,0.075),rgba(246,248,253,0.035))] px-[9px] py-[7px] text-left text-[#F6F8FD] outline-none" type="button" data-row="3" aria-pressed="false">
          <span class="grid size-[34px] flex-none place-items-center rounded-[11px] bg-[radial-gradient(circle_at_30%_24%,#FFECE4,#FFB28F_50%,#FF7E8A_100%)] text-[#07131A]" aria-hidden="true"><svg viewBox="0 0 20 20" width="17" height="17" fill="none"><path d="M10 2.8c.5 3.8 1.6 5.2 5.4 5.7-3.8.5-4.9 1.9-5.4 5.7-.5-3.8-1.6-5.2-5.4-5.7 3.8-.5 4.9-1.9 5.4-5.7Z" fill="currentColor"/><circle cx="15" cy="14.8" r="1.5" fill="currentColor" opacity=".75"/></svg></span>
          <span class="flex min-w-0 flex-1 flex-col justify-center">
            <span class="flex items-center gap-[7px]"><b class="font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] font-normal tracking-[0.12em] text-[#A9B5CB]">FORM &amp; FUNCTION</b><i class="font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] not-italic text-[#7D89A3]">3h</i></span>
            <span class="block truncate text-xs font-semibold leading-tight tracking-[-0.015em] text-[#F6F8FD]">New motion study</span>
            <span class="fx-pnl__detail grid grid-rows-[0fr] opacity-0"><span class="block min-h-0 overflow-hidden text-[10px] leading-snug text-[#A8B4CA]">Blur-to-sharp stacks are trending again. Here is the four-minute read.</span></span>
          </span>
          <span class="fx-pnl__dot size-[7px] flex-none rounded-full bg-[#7EF2C6]" aria-hidden="true"></span>
        </button>
      </div>
    </div>
  </section>
  <p class="absolute inset-x-0 bottom-2.5 z-[4] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">EXPAND ALL UNFOLDS DETAILS · CLICK A ROW TO CLEAR ITS UNREAD DOT</p>
</div>
`;

const twCss = `
.fx-pnl__panel{box-shadow:inset 0 1px 0 rgba(255,255,255,0.28),0 22px 46px rgba(0,0,0,0.44);backdrop-filter:blur(24px) saturate(170%);-webkit-backdrop-filter:blur(24px) saturate(170%);transition:border-color 0.35s,box-shadow 0.35s}
.fx-pnl__panel:hover{border-color:rgba(255,255,255,0.28);box-shadow:inset 0 1px 0 rgba(255,255,255,0.36),0 26px 52px rgba(0,0,0,0.5)}
.fx-pnl__toggle{transition:transform 0.32s cubic-bezier(0.2,1.55,0.4,1),background 0.25s,border-color 0.25s,color 0.25s}
.fx-pnl__toggle:hover{transform:translateY(-2px);background:rgba(126,242,198,0.14);border-color:rgba(126,242,198,0.5);color:#F6F8FD}
.fx-pnl__toggle:active{transform:scale(0.95)}
.fx-pnl__toggle:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-pnl__chevron{transition:transform 0.4s cubic-bezier(0.2,1.55,0.4,1)}
.fx-pnl.is-expanded .fx-pnl__chevron{transform:rotate(180deg)}
.fx-pnl__row{transition:transform 0.34s cubic-bezier(0.2,1.45,0.4,1),background 0.25s,border-color 0.25s,opacity 0.3s}
.fx-pnl__row:hover{background:rgba(246,248,253,0.09);border-color:rgba(246,248,253,0.22);transform:translateY(-1px)}
.fx-pnl__row:active{transform:scale(0.988)}
.fx-pnl__row:focus-visible{outline:2px solid #67D4FF;outline-offset:2px}
.fx-pnl__row.is-read{opacity:0.6}
.fx-pnl__row.is-read .fx-pnl__title{color:#B2BDD0}
.fx-pnl__icon{transition:transform 0.36s cubic-bezier(0.2,1.6,0.4,1);box-shadow:inset 0 1px 0 rgba(255,255,255,0.65),0 6px 12px rgba(0,0,0,0.22)}
.fx-pnl__row:hover .fx-pnl__icon{transform:scale(1.08) rotate(-4deg)}
.fx-pnl__detail{transform:translateY(-3px);transition:grid-template-rows 0.5s cubic-bezier(0.2,1.1,0.3,1),opacity 0.35s,transform 0.45s cubic-bezier(0.2,1.1,0.3,1)}
.fx-pnl.is-expanded .fx-pnl__detail{grid-template-rows:1fr;opacity:1;transform:none}
.fx-pnl.is-expanded [role="listitem"]:nth-child(1) .fx-pnl__detail{transition-delay:0.02s}
.fx-pnl.is-expanded [role="listitem"]:nth-child(2) .fx-pnl__detail{transition-delay:0.08s}
.fx-pnl.is-expanded [role="listitem"]:nth-child(3) .fx-pnl__detail{transition-delay:0.14s}
.fx-pnl.is-expanded [role="listitem"]:nth-child(4) .fx-pnl__detail{transition-delay:0.2s}
.fx-pnl__dot{opacity:0;transform:scale(0.4);transition:opacity 0.25s,transform 0.35s cubic-bezier(0.2,1.6,0.4,1),background 0.3s}
.fx-pnl__row.is-unread .fx-pnl__dot{opacity:1;transform:scale(1);animation:fx-pnl-pulse 2s ease-in-out infinite}
@keyframes fx-pnl-pulse{0%,100%{box-shadow:0 0 0 0 rgba(126,242,198,0.5),0 0 10px rgba(126,242,198,0.8)}50%{box-shadow:0 0 0 5px rgba(126,242,198,0),0 0 10px rgba(126,242,198,0.8)}}
@media (prefers-reduced-motion:reduce){.fx-pnl__panel,.fx-pnl__toggle,.fx-pnl__chevron,.fx-pnl__row,.fx-pnl__icon,.fx-pnl__detail,.fx-pnl__dot{transition:none !important}.fx-pnl__row.is-unread .fx-pnl__dot{animation:none}}
`;

function setup(root) {
  const toggle = root.querySelector('[data-toggle]');
  const toggleLabel = root.querySelector('[data-toggle-label]');
  const read = root.querySelector('[data-read]');
  const count = root.querySelector('[data-count]');
  const rows = Array.from(root.querySelectorAll('[data-row]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let expanded = false;

  function paint() {
    const unread = rows.filter((row) => row.classList.contains('is-unread')).length;
    root.classList.toggle('is-expanded', expanded);
    toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    toggleLabel.textContent = expanded ? 'Collapse all' : 'Expand all';
    count.textContent = unread + (unread === 1 ? ' unread' : ' unread');
    read.textContent = unread + ' UNREAD · ' + (expanded ? 'EXPANDED' : 'COMPACT');
    rows.forEach((row) => {
      const isUnread = row.classList.contains('is-unread');
      row.classList.toggle('is-read', !isUnread);
      row.setAttribute('aria-pressed', isUnread ? 'false' : 'true');
    });
  }

  function onToggle() {
    expanded = !expanded;
    paint();
  }

  function onRow(event) {
    const row = event.currentTarget;
    row.classList.toggle('is-unread');
    paint();
  }

  function onKey(event) {
    if (event.key === 'Escape' && expanded) {
      event.preventDefault();
      expanded = false;
      paint();
      toggle.focus({ preventScroll: true });
      return;
    }
    if (!rows.includes(document.activeElement)) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const i = rows.indexOf(document.activeElement);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      rows[(i + step + rows.length) % rows.length].focus({ preventScroll: true });
    }
  }

  toggle.addEventListener('click', onToggle);
  rows.forEach((row) => row.addEventListener('click', onRow));
  root.addEventListener('keydown', onKey);
  paint();

  return () => {
    toggle.removeEventListener('click', onToggle);
    rows.forEach((row) => row.removeEventListener('click', onRow));
    root.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pnl',
  componentName: 'PushNotificationsList'
});

export const mount = component.mount;
export const code = component.code;
export default component;
