import { define } from '../_kit.js';

/* 13 — iOS simple notification
   A frosted notification banner that springs down from the top, tilts and fades
   as you drag it sideways, dismisses past a velocity/distance threshold, and can
   be sent again with one tap. */

export const meta = {
  slug: 'ios-simple-notification',
  name: 'iOS simple notification',
  group: 'iOS Blur, Stacks & Notifications',
  blurb: 'An iOS-style frosted notification banner that springs down on arrival, follows your swipe with tilt and fade, dismisses past a distance or velocity threshold, and can be re-delivered.',
  hint: 'drag the banner left or right to dismiss · click × · Replay sends it again'
};

const html = `
<div class="fx-isn__inner" data-root>
  <div class="fx-isn__wall" aria-hidden="true"><i></i><i></i><span></span></div>
  <div class="fx-isn__top">
    <span class="fx-isn__tag"><i aria-hidden="true"></i>IOS NOTIFICATION</span>
    <span class="fx-isn__read" data-read>DELIVERED · NOW</span>
  </div>

  <div class="fx-isn__center">
    <div class="fx-isn__slot">
      <div class="fx-isn__banner" role="group" aria-label="Notification from Luma" tabindex="0" data-banner>
        <span class="fx-isn__sheen" aria-hidden="true"></span>
        <span class="fx-isn__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M5.2 6.4h13.6c1.2 0 2.2 1 2.2 2.2v6.9c0 1.2-1 2.2-2.2 2.2h-7.5L7 20.8v-3.1H5.2C4 17.7 3 16.7 3 15.5V8.6c0-1.2 1-2.2 2.2-2.2Z" fill="currentColor"/><circle cx="8.4" cy="12" r="1.15" fill="#10231F"/><circle cx="12" cy="12" r="1.15" fill="#10231F"/><circle cx="15.6" cy="12" r="1.15" fill="#10231F"/></svg>
        </span>
        <div class="fx-isn__body">
          <div class="fx-isn__meta"><span class="fx-isn__app">LUMA</span><span class="fx-isn__time">now</span></div>
          <h3 class="fx-isn__title">Maya Chen</h3>
          <p class="fx-isn__copy">Are we still on for the 6:30 studio walk? Bring the small camera.</p>
        </div>
        <button class="fx-isn__close" type="button" data-close aria-label="Dismiss notification">
          <svg viewBox="0 0 12 12" width="10" height="10" fill="none" aria-hidden="true"><path d="M1.4 1.4 10.6 10.6M10.6 1.4 1.4 10.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        </button>
      </div>

      <div class="fx-isn__gone" data-gone aria-live="polite">
        <span class="fx-isn__gone-icon" aria-hidden="true">
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="m4.4 10.4 3.4 3.4 7.6-7.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <div><b>Notification dismissed</b><i>Swipe registered · replay it any time</i></div>
      </div>
    </div>

    <button class="fx-isn__replay" type="button" data-replay>
      <span class="fx-isn__replay-icon" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5M3.2 3.4v2.8h2.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
      Send again
    </button>
  </div>

  <p class="fx-isn__hint">SWIPE THE BANNER LEFT OR RIGHT · CLICK × · SEND AGAIN REPLAYS THE DROP</p>
</div>
`;

const css = `
.fx-isn{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#090C15;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-isn,.fx-isn *,.fx-isn *::before,.fx-isn *::after{box-sizing:border-box}
.fx-isn__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:48px 20px 26px}
.fx-isn__wall{position:absolute;inset:0;pointer-events:none;overflow:hidden;
  background:radial-gradient(74% 68% at 24% 18%,#25395F 0%,#131C33 44%,#090D18 78%)}
.fx-isn__wall i{position:absolute;border-radius:50%;filter:blur(26px);opacity:.75}
.fx-isn__wall i:first-child{width:54%;aspect-ratio:1;right:-8%;top:-10%;background:radial-gradient(circle at 40% 40%,#7EF2C6,#2F7FC7 48%,transparent 72%)}
.fx-isn__wall i:nth-child(2){width:48%;aspect-ratio:1;left:-6%;bottom:-14%;background:radial-gradient(circle at 50% 50%,#FF9EB8,#7A66FF 52%,transparent 74%)}
.fx-isn__wall span{position:absolute;inset:0;opacity:.35;
  background-image:linear-gradient(115deg,rgba(255,255,255,.1) 1px,transparent 1px),linear-gradient(25deg,rgba(255,255,255,.06) 1px,transparent 1px);
  background-size:74px 74px;mask-image:radial-gradient(70% 70% at 50% 50%,#000,transparent 82%)}
.fx-isn__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:6;pointer-events:none}
.fx-isn__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#A9B5CB;
  border:1px solid rgba(246,248,253,.15);background:rgba(10,14,26,.55);padding:5px 9px;border-radius:999px;backdrop-filter:blur(12px)}
.fx-isn__tag i{width:5px;height:5px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 10px #7EF2C6}
.fx-isn__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7EF2C6}

.fx-isn__center{position:relative;z-index:3;width:min(100%,390px);display:flex;flex-direction:column;align-items:center;gap:18px}
.fx-isn__slot{position:relative;width:100%;height:136px;display:flex;align-items:center;justify-content:center}
.fx-isn__banner{position:relative;width:100%;display:flex;align-items:flex-start;gap:11px;padding:13px 12px 13px 13px;border-radius:24px;cursor:grab;outline:none;touch-action:pan-y;user-select:none;will-change:transform,opacity;
  border:1px solid rgba(255,255,255,.2);background:linear-gradient(145deg,rgba(56,68,98,.62),rgba(17,24,43,.72));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.34),inset 0 -1px 0 rgba(255,255,255,.06),0 22px 44px rgba(0,0,0,.46),0 4px 10px rgba(0,0,0,.24);
  backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%);
  animation:fx-isn-drop .78s cubic-bezier(.18,1.32,.28,1) both;
  transition:transform .52s cubic-bezier(.18,1.38,.3,1),opacity .35s,border-color .3s,box-shadow .32s}
.fx-isn__banner:hover{border-color:rgba(255,255,255,.34);box-shadow:inset 0 1px 0 rgba(255,255,255,.44),0 26px 50px rgba(0,0,0,.5),0 0 30px rgba(126,242,198,.08)}
.fx-isn__banner:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-isn__banner.is-dragging{cursor:grabbing;transition:none}
.fx-isn__banner.is-snapping{transition:transform .52s cubic-bezier(.18,1.38,.3,1),opacity .35s}
.fx-isn__banner.is-out{transition:transform .38s cubic-bezier(.4,0,.8,.4),opacity .32s ease;opacity:0;pointer-events:none}
.fx-isn__sheen{position:absolute;inset:0;border-radius:inherit;pointer-events:none;overflow:hidden;
  background:radial-gradient(180px circle at var(--mx,26%) var(--my,18%),rgba(255,255,255,.18),transparent 56%);mix-blend-mode:screen}
.fx-isn__icon{display:grid;place-items:center;width:42px;height:42px;flex:none;border-radius:13px;color:#0A2420;
  background:radial-gradient(circle at 32% 24%,#D9FFF3,#7EF2C6 48%,#49BBE0 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.75),0 7px 14px rgba(0,0,0,.28)}
.fx-isn__body{flex:1;min-width:0}
.fx-isn__meta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:3px}
.fx-isn__app{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.13em;color:#C5D0E4}
.fx-isn__time{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;color:#8F9BB3}
.fx-isn__title{margin:0 0 2px;font-size:13px;font-weight:600;letter-spacing:-.015em;color:#F6F8FD}
.fx-isn__copy{margin:0;font-size:11.5px;line-height:1.42;color:#BDC8DC;letter-spacing:-.005em}
.fx-isn__close{display:grid;place-items:center;width:24px;height:24px;flex:none;border-radius:50%;appearance:none;border:1px solid rgba(255,255,255,.12);background:rgba(246,248,253,.07);color:#C5CEE0;cursor:pointer;outline:none;
  transition:transform .32s cubic-bezier(.2,1.55,.4,1),background .25s,color .25s}
.fx-isn__close:hover{background:rgba(255,139,115,.28);color:#FFF2EE;transform:rotate(90deg) scale(1.1)}
.fx-isn__close:active{transform:scale(.9)}
.fx-isn__close:focus-visible{outline:2px solid #67D4FF;outline-offset:2px}

.fx-isn__gone{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:11px;border-radius:22px;padding:16px;border:1px dashed rgba(126,242,198,.34);background:rgba(12,22,24,.46);
  opacity:0;transform:scale(.94);filter:blur(6px);pointer-events:none;transition:opacity .35s,transform .5s cubic-bezier(.2,1.3,.35,1),filter .35s}
.fx-isn.is-dismissed .fx-isn__gone{opacity:1;transform:none;filter:blur(0)}
.fx-isn__gone-icon{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;flex:none;background:rgba(126,242,198,.16);border:1px solid rgba(126,242,198,.4);color:#7EF2C6}
.fx-isn__gone b{display:block;font-size:12px;font-weight:600;color:#EAF8F4}
.fx-isn__gone i{display:block;font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.04em;color:#8AA39D;margin-top:3px}

.fx-isn__replay{display:inline-flex;align-items:center;gap:7px;appearance:none;cursor:pointer;outline:none;padding:8px 14px;border-radius:999px;
  border:1px solid rgba(246,248,253,.16);background:rgba(246,248,253,.06);color:#C6D0E3;font:500 11px 'Switzer',system-ui,sans-serif;letter-spacing:-.005em;
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);transition:transform .34s cubic-bezier(.2,1.55,.4,1),background .25s,border-color .25s,color .25s}
.fx-isn__replay:hover{transform:translateY(-2px);background:rgba(126,242,198,.15);border-color:rgba(126,242,198,.5);color:#F6F8FD}
.fx-isn__replay:active{transform:scale(.95)}
.fx-isn__replay:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-isn__replay-icon{display:grid;place-items:center;color:#7EF2C6;transition:transform .45s cubic-bezier(.2,1.6,.4,1)}
.fx-isn__replay:hover .fx-isn__replay-icon{transform:rotate(-150deg)}
.fx-isn__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.38);z-index:4}
@keyframes fx-isn-drop{0%{opacity:0;transform:translateY(-68px) scale(.9);filter:blur(10px)}55%{opacity:1;filter:blur(0)}100%{opacity:1;transform:translateY(0) scale(1);filter:blur(0)}}
@container (max-width:420px){
  .fx-isn__inner{padding:44px 13px 24px}
  .fx-isn__banner{padding:11px 10px 11px 11px;gap:9px;border-radius:21px}
  .fx-isn__slot{height:128px}
  .fx-isn__icon{width:38px;height:38px;border-radius:12px}
  .fx-isn__copy{font-size:10.5px}
  .fx-isn__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-isn__banner{animation:none;transition:none !important}
  .fx-isn__close,.fx-isn__replay,.fx-isn__replay-icon,.fx-isn__gone{transition:none !important}
}
`;

const twHtml = `
<div class="fx-isn__inner absolute inset-0 flex items-center justify-center px-5 pb-6 pt-12" data-root>
  <div class="fx-isn__wall pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(74%_68%_at_24%_18%,#25395F_0%,#131C33_44%,#090D18_78%)]" aria-hidden="true">
    <i class="absolute -right-[8%] -top-[10%] aspect-square w-[54%] rounded-full bg-[radial-gradient(circle_at_40%_40%,#7EF2C6,#2F7FC7_48%,transparent_72%)] opacity-75 blur-[26px]"></i>
    <i class="absolute -bottom-[14%] -left-[6%] aspect-square w-[48%] rounded-full bg-[radial-gradient(circle_at_50%_50%,#FF9EB8,#7A66FF_52%,transparent_74%)] opacity-75 blur-[26px]"></i>
  </div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[6] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(10,14,26,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#A9B5CB] backdrop-blur-xl"><i class="size-[5px] rounded-full bg-[#7EF2C6] shadow-[0_0_10px_#7EF2C6]" aria-hidden="true"></i>IOS NOTIFICATION</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#7EF2C6]" data-read>DELIVERED · NOW</span>
  </div>

  <div class="relative z-[3] flex w-[min(100%,390px)] flex-col items-center gap-[18px]">
    <div class="fx-isn__slot relative flex h-[136px] w-full items-center justify-center">
      <div class="fx-isn__banner relative flex w-full cursor-grab touch-pan-y select-none items-start gap-[11px] rounded-3xl border border-white/20 bg-[linear-gradient(145deg,rgba(56,68,98,0.62),rgba(17,24,43,0.72))] p-[13px] pb-[13px] pl-[13px] pr-3 outline-none backdrop-blur-2xl" role="group" aria-label="Notification from Luma" tabindex="0" data-banner>
        <span class="fx-isn__sheen pointer-events-none absolute inset-0 overflow-hidden rounded-3xl" aria-hidden="true"></span>
        <span class="fx-isn__icon grid size-[42px] flex-none place-items-center rounded-[13px] bg-[radial-gradient(circle_at_32%_24%,#D9FFF3,#7EF2C6_48%,#49BBE0_100%)] text-[#0A2420]" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none"><path d="M5.2 6.4h13.6c1.2 0 2.2 1 2.2 2.2v6.9c0 1.2-1 2.2-2.2 2.2h-7.5L7 20.8v-3.1H5.2C4 17.7 3 16.7 3 15.5V8.6c0-1.2 1-2.2 2.2-2.2Z" fill="currentColor"/><circle cx="8.4" cy="12" r="1.15" fill="#10231F"/><circle cx="12" cy="12" r="1.15" fill="#10231F"/><circle cx="15.6" cy="12" r="1.15" fill="#10231F"/></svg>
        </span>
        <div class="min-w-0 flex-1">
          <div class="mb-[3px] flex items-center justify-between gap-2"><span class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.13em] text-[#C5D0E4]">LUMA</span><span class="font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] text-[#8F9BB3]">now</span></div>
          <h3 class="mb-0.5 mt-0 text-[13px] font-semibold tracking-[-0.015em] text-[#F6F8FD]">Maya Chen</h3>
          <p class="m-0 text-[11.5px] leading-snug text-[#BDC8DC]">Are we still on for the 6:30 studio walk? Bring the small camera.</p>
        </div>
        <button class="fx-isn__close grid size-6 flex-none cursor-pointer appearance-none place-items-center rounded-full border border-white/10 bg-white/5 text-[#C5CEE0] outline-none" type="button" data-close aria-label="Dismiss notification">
          <svg viewBox="0 0 12 12" width="10" height="10" fill="none" aria-hidden="true"><path d="M1.4 1.4 10.6 10.6M10.6 1.4 1.4 10.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        </button>
      </div>

      <div class="fx-isn__gone pointer-events-none absolute inset-0 flex items-center justify-center gap-[11px] rounded-[22px] border border-dashed border-[#7EF2C6]/35 bg-[rgba(12,22,24,0.46)] p-4 opacity-0" data-gone aria-live="polite">
        <span class="grid size-[34px] flex-none place-items-center rounded-full border border-[#7EF2C6]/40 bg-[#7EF2C6]/15 text-[#7EF2C6]" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="m4.4 10.4 3.4 3.4 7.6-7.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <div><b class="block text-xs font-semibold text-[#EAF8F4]">Notification dismissed</b><i class="mt-[3px] block font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] not-italic tracking-[0.04em] text-[#8AA39D]">Swipe registered · replay it any time</i></div>
      </div>
    </div>

    <button class="fx-isn__replay inline-flex cursor-pointer appearance-none items-center gap-[7px] rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-[11px] font-medium text-[#C6D0E3] outline-none backdrop-blur-xl" type="button" data-replay>
      <span class="fx-isn__replay-icon grid place-items-center text-[#7EF2C6]" aria-hidden="true"><svg viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5M3.2 3.4v2.8h2.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      Send again
    </button>
  </div>
  <p class="absolute inset-x-0 bottom-3 z-[4] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">SWIPE THE BANNER LEFT OR RIGHT · CLICK × · SEND AGAIN REPLAYS THE DROP</p>
</div>
`;

const twCss = `
.fx-isn__banner{box-shadow:inset 0 1px 0 rgba(255,255,255,0.34),inset 0 -1px 0 rgba(255,255,255,0.06),0 22px 44px rgba(0,0,0,0.46),0 4px 10px rgba(0,0,0,0.24);backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%);animation:fx-isn-drop 0.78s cubic-bezier(0.18,1.32,0.28,1) both;transition:transform 0.52s cubic-bezier(0.18,1.38,0.3,1),opacity 0.35s,border-color 0.3s,box-shadow 0.32s}
.fx-isn__banner:hover{border-color:rgba(255,255,255,0.34);box-shadow:inset 0 1px 0 rgba(255,255,255,0.44),0 26px 50px rgba(0,0,0,0.5),0 0 30px rgba(126,242,198,0.08)}
.fx-isn__banner:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-isn__banner.is-dragging{cursor:grabbing;transition:none}
.fx-isn__banner.is-snapping{transition:transform 0.52s cubic-bezier(0.18,1.38,0.3,1),opacity 0.35s}
.fx-isn__banner.is-out{transition:transform 0.38s cubic-bezier(0.4,0,0.8,0.4),opacity 0.32s ease;opacity:0;pointer-events:none}
.fx-isn__sheen{background:radial-gradient(180px circle at var(--mx,26%) var(--my,18%),rgba(255,255,255,0.18),transparent 56%);mix-blend-mode:screen}
.fx-isn__icon{box-shadow:inset 0 1px 0 rgba(255,255,255,0.75),0 7px 14px rgba(0,0,0,0.28)}
.fx-isn__close{transition:transform 0.32s cubic-bezier(0.2,1.55,0.4,1),background 0.25s,color 0.25s}
.fx-isn__close:hover{background:rgba(255,139,115,0.28);color:#FFF2EE;transform:rotate(90deg) scale(1.1)}
.fx-isn__close:active{transform:scale(0.9)}
.fx-isn__close:focus-visible{outline:2px solid #67D4FF;outline-offset:2px}
.fx-isn__gone{transform:scale(0.94);filter:blur(6px);transition:opacity 0.35s,transform 0.5s cubic-bezier(0.2,1.3,0.35,1),filter 0.35s}
.fx-isn.is-dismissed .fx-isn__gone{opacity:1;transform:none;filter:blur(0)}
.fx-isn__replay{backdrop-filter:blur(12px);transition:transform 0.34s cubic-bezier(0.2,1.55,0.4,1),background 0.25s,border-color 0.25s,color 0.25s}
.fx-isn__replay:hover{transform:translateY(-2px);background:rgba(126,242,198,0.15);border-color:rgba(126,242,198,0.5);color:#F6F8FD}
.fx-isn__replay:active{transform:scale(0.95)}
.fx-isn__replay:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-isn__replay-icon{transition:transform 0.45s cubic-bezier(0.2,1.6,0.4,1)}
.fx-isn__replay:hover .fx-isn__replay-icon{transform:rotate(-150deg)}
@keyframes fx-isn-drop{0%{opacity:0;transform:translateY(-68px) scale(0.9);filter:blur(10px)}55%{opacity:1;filter:blur(0)}100%{opacity:1;transform:translateY(0) scale(1);filter:blur(0)}}
@media (prefers-reduced-motion:reduce){.fx-isn__banner{animation:none;transition:none !important}.fx-isn__close,.fx-isn__replay,.fx-isn__replay-icon,.fx-isn__gone{transition:none !important}}
`;

function setup(root) {
  const banner = root.querySelector('[data-banner]');
  const close = root.querySelector('[data-close]');
  const replay = root.querySelector('[data-replay]');
  const read = root.querySelector('[data-read]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let dismissed = false;
  let dragging = false;
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastT = 0;
  let dx = 0;
  let vx = 0;
  let snapTimer = 0;

  function paintRead() {
    read.textContent = dismissed ? 'DISMISSED · SWIPE OK' : 'DELIVERED · NOW';
  }

  function resetBanner() {
    window.clearTimeout(snapTimer);
    banner.classList.remove('is-dragging', 'is-snapping', 'is-out');
    banner.style.transform = '';
    banner.style.opacity = '';
    dismissed = false;
    root.classList.remove('is-dismissed');
    banner.removeAttribute('aria-hidden');
    banner.setAttribute('tabindex', '0');
    // restart the drop-in animation
    banner.style.animation = 'none';
    void banner.offsetWidth;
    banner.style.animation = '';
    paintRead();
  }

  function dismiss(direction) {
    if (dismissed) return;
    dismissed = true;
    const rect = banner.getBoundingClientRect();
    const windowW = window.innerWidth || 1440;
    const out = Math.sign(direction || 1) * Math.max(rect.right + 60, windowW * 0.55);
    banner.classList.remove('is-dragging', 'is-snapping');
    banner.classList.add('is-out');
    banner.style.transform = 'translate3d(' + out.toFixed(0) + 'px,0,0) rotate(' + (Math.sign(direction || 1) * 8) + 'deg) scale(.92)';
    banner.style.opacity = '0';
    banner.setAttribute('tabindex', '-1');
    banner.setAttribute('aria-hidden', 'true');
    root.classList.add('is-dismissed');
    paintRead();
    snapTimer = window.setTimeout(() => {
      if (dismissed) replay.focus({ preventScroll: true });
    }, reduce ? 0 : 420);
  }

  function onDown(event) {
    if (dismissed) return;
    if (event.target.closest('[data-close]')) return;
    if (event.button !== undefined && event.button !== 0) return;
    dragging = true;
    pointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    lastX = event.clientX;
    lastT = performance.now();
    dx = 0;
    vx = 0;
    window.clearTimeout(snapTimer);
    banner.classList.remove('is-snapping', 'is-out');
    banner.classList.add('is-dragging');
    try { banner.setPointerCapture(pointerId); } catch (error) { /* optional */ }
  }

  function onMove(event) {
    if (!dragging || event.pointerId !== pointerId) return;
    const now = performance.now();
    const nx = event.clientX - startX;
    const ny = event.clientY - startY;
    if (Math.abs(nx) < 5 && Math.abs(ny) > Math.abs(nx) && Math.abs(ny) > 14 && Math.abs(dx) < 4) {
      dragging = false;
      banner.classList.remove('is-dragging');
      banner.style.transform = '';
      banner.style.opacity = '';
      return;
    }
    const dt = Math.max(1, now - lastT);
    vx = (event.clientX - lastX) / dt;
    lastX = event.clientX;
    lastT = now;
    dx = nx;
    const tilt = Math.max(-9, Math.min(9, dx * 0.055));
    const fade = Math.max(0.28, 1 - Math.abs(dx) / 360);
    banner.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,0,0) rotate(' + tilt.toFixed(2) + 'deg)';
    banner.style.opacity = fade.toFixed(3);
  }

  function onUp(event) {
    if (!dragging || (event.pointerId !== undefined && event.pointerId !== pointerId)) return;
    dragging = false;
    try { banner.releasePointerCapture(pointerId); } catch (error) { /* optional */ }
    banner.classList.remove('is-dragging');
    const fast = Math.abs(vx) > 0.55;
    if (Math.abs(dx) > 86 || fast) {
      dismiss(Math.abs(dx) > 10 ? dx : vx);
      return;
    }
    banner.classList.add('is-snapping');
    banner.style.transform = 'translate3d(0,0,0) rotate(0deg)';
    banner.style.opacity = '1';
    banner.style.setProperty('--mx', '26%');
    banner.style.setProperty('--my', '18%');
    snapTimer = window.setTimeout(() => {
      banner.classList.remove('is-snapping');
      banner.style.transform = '';
      banner.style.opacity = '';
    }, 540);
  }

  function onCancel(event) {
    if (!dragging) return;
    dragging = false;
    banner.classList.remove('is-dragging');
    banner.classList.add('is-snapping');
    banner.style.transform = '';
    banner.style.opacity = '1';
  }

  function onBannerMove(event) {
    if (dragging) return;
    const rect = banner.getBoundingClientRect();
    const mx = ((event.clientX - rect.left) / rect.width) * 100;
    const my = ((event.clientY - rect.top) / rect.height) * 100;
    banner.style.setProperty('--mx', Math.max(0, Math.min(100, mx)).toFixed(1) + '%');
    banner.style.setProperty('--my', Math.max(0, Math.min(100, my)).toFixed(1) + '%');
  }

  function onBannerLeave() {
    banner.style.setProperty('--mx', '26%');
    banner.style.setProperty('--my', '18%');
  }

  banner.addEventListener('pointerdown', onDown);
  banner.addEventListener('pointermove', onMove);
  banner.addEventListener('pointerup', onUp);
  banner.addEventListener('pointercancel', onCancel);
  banner.addEventListener('pointermove', onBannerMove);
  banner.addEventListener('pointerleave', onBannerLeave);
  function onClose() { dismiss(1); }
  close.addEventListener('click', onClose);
  replay.addEventListener('click', resetBanner);
  paintRead();

  return () => {
    window.clearTimeout(snapTimer);
    banner.removeEventListener('pointerdown', onDown);
    banner.removeEventListener('pointermove', onMove);
    banner.removeEventListener('pointerup', onUp);
    banner.removeEventListener('pointercancel', onCancel);
    banner.removeEventListener('pointermove', onBannerMove);
    banner.removeEventListener('pointerleave', onBannerLeave);
    close.removeEventListener('click', onClose);
    replay.removeEventListener('click', resetBanner);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-isn',
  componentName: 'IosSimpleNotification'
});

export const mount = component.mount;
export const code = component.code;
export default component;
