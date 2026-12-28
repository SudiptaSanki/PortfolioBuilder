import { define } from '../_kit.js';

/* 18 — Animated app list
   Five frosted app rows stagger in with blur-to-sharp on mount and Replay,
   lift on hover, pulse their unread badges and decrement when opened. */

export const meta = {
  slug: 'animated-app-list',
  name: 'Animated app list',
  group: 'iOS Blur, Stacks & Notifications',
  blurb: 'A frosted iOS app list whose five rows blur-in with a spring stagger, lift on hover to reveal an Open arrow, and pulse their unread badges as rows are opened or replayed.',
  hint: 'Replay restarts the stagger · hover rows · click a row to open and clear a badge'
};

const html = `
<div class="fx-aal__inner" data-root>
  <div class="fx-aal__wall" aria-hidden="true"><i></i><i></i></div>
  <div class="fx-aal__top">
    <span class="fx-aal__tag"><i aria-hidden="true"></i>APP LIST</span>
    <span class="fx-aal__read" data-read>LIVE · 5 APPS</span>
  </div>

  <section class="fx-aal__panel" aria-label="App list">
    <header class="fx-aal__head">
      <div>
        <span class="fx-aal__kicker">SUN · 20 DEC</span>
        <h3 class="fx-aal__heading">Today</h3>
      </div>
      <button class="fx-aal__replay" type="button" data-replay>
        <span class="fx-aal__replay-icon" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5M3.2 3.4v2.8h2.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        Replay
      </button>
    </header>

    <div class="fx-aal__list" role="list" data-list>
      <button class="fx-aal__row" type="button" data-row="0" data-name="Luma">
        <span class="fx-aal__icon fx-aal__icon--mint" aria-hidden="true">
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M4 4.6h12c.8 0 1.4.6 1.4 1.4v6.2c0 .8-.6 1.4-1.4 1.4H9.7L6.4 16.2v-2.6H4c-.8 0-1.4-.6-1.4-1.4V6c0-.8.6-1.4 1.4-1.4Z" fill="currentColor"/></svg>
        </span>
        <span class="fx-aal__copy"><b>Luma</b><i>Messages · 3 unread</i></span>
        <span class="fx-aal__open" aria-hidden="true">Open <b>→</b></span>
        <span class="fx-aal__badge" data-badge="0">3</span>
      </button>

      <button class="fx-aal__row" type="button" data-row="1" data-name="Vault">
        <span class="fx-aal__icon fx-aal__icon--sky" aria-hidden="true">
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><rect x="2.8" y="4.8" width="14.4" height="10.4" rx="2.2" stroke="currentColor" stroke-width="1.6"/><path d="M2.8 8.3h14.4" stroke="currentColor" stroke-width="1.6"/></svg>
        </span>
        <span class="fx-aal__copy"><b>Vault</b><i>Payments · cleared</i></span>
        <span class="fx-aal__open" aria-hidden="true">Open <b>→</b></span>
        <span class="fx-aal__badge is-zero" data-badge="1">0</span>
      </button>

      <button class="fx-aal__row" type="button" data-row="2" data-name="Pulse">
        <span class="fx-aal__icon fx-aal__icon--lilac" aria-hidden="true">
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M3.8 15.4V9.8M7.8 15.4V5.6M11.8 15.4V8.2M15.8 15.4V4.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
        </span>
        <span class="fx-aal__copy"><b>Pulse</b><i>Rhythm · 7 new</i></span>
        <span class="fx-aal__open" aria-hidden="true">Open <b>→</b></span>
        <span class="fx-aal__badge" data-badge="2">7</span>
      </button>

      <button class="fx-aal__row" type="button" data-row="3" data-name="Frame">
        <span class="fx-aal__icon fx-aal__icon--coral" aria-hidden="true">
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M7.2 5.4c0-.7.8-1.2 1.4-.8l6.2 4.2c.6.4.6 1.2 0 1.6l-6.2 4.2c-.6.4-1.4 0-1.4-.8V5.4Z" fill="currentColor"/><circle cx="4.6" cy="10" r="1.2" fill="currentColor" opacity=".65"/></svg>
        </span>
        <span class="fx-aal__copy"><b>Frame</b><i>Motion feed · 2 new</i></span>
        <span class="fx-aal__open" aria-hidden="true">Open <b>→</b></span>
        <span class="fx-aal__badge" data-badge="3">2</span>
      </button>

      <button class="fx-aal__row" type="button" data-row="4" data-name="Notes">
        <span class="fx-aal__icon fx-aal__icon--sky" aria-hidden="true">
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M4.4 5.1c0-.8.7-1.5 1.5-1.5h8.2c.8 0 1.5.7 1.5 1.5v9.8c0 .8-.7 1.5-1.5 1.5H5.9c-.8 0-1.5-.7-1.5-1.5V5.1Z" stroke="currentColor" stroke-width="1.6"/><path d="M7.2 8h5.6M7.2 11h3.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        </span>
        <span class="fx-aal__copy"><b>Notes</b><i>Studio · 1 draft</i></span>
        <span class="fx-aal__open" aria-hidden="true">Open <b>→</b></span>
        <span class="fx-aal__badge" data-badge="4">1</span>
      </button>
    </div>

    <footer class="fx-aal__foot">
      <span class="fx-aal__foot-dot" aria-hidden="true"></span>
      <span data-status aria-live="polite">Stagger ready · tap a row to open it</span>
    </footer>
  </section>

  <p class="fx-aal__hint">REPLAY RESTARTS THE STAGGER · CLICK A ROW TO OPEN AND PULSE ITS BADGE</p>
</div>
`;

const css = `
.fx-aal{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#090C15;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-aal,.fx-aal *,.fx-aal *::before,.fx-aal *::after{box-sizing:border-box}
.fx-aal__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;padding:44px 20px 22px}
.fx-aal__wall{position:absolute;inset:0;pointer-events:none;overflow:hidden;background:radial-gradient(74% 68% at 24% 14%,#25385A 0%,#111A2D 46%,#080C15 82%)}
.fx-aal__wall i{position:absolute;border-radius:50%;filter:blur(26px);opacity:.68}
.fx-aal__wall i:first-child{width:48%;aspect-ratio:1;right:-8%;top:-14%;background:radial-gradient(circle at 40% 40%,#7EF2C6,#2E7BC4 50%,transparent 74%)}
.fx-aal__wall i:last-child{width:42%;aspect-ratio:1;left:-8%;bottom:-18%;background:radial-gradient(circle at 50% 50%,#FF9EB8,#7A66FF 54%,transparent 74%)}
.fx-aal__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:6;pointer-events:none}
.fx-aal__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#A9B5CB;
  border:1px solid rgba(246,248,253,.15);background:rgba(10,14,26,.55);padding:5px 9px;border-radius:999px;backdrop-filter:blur(12px)}
.fx-aal__tag i{width:5px;height:5px;border-radius:50%;background:#FFB28F;box-shadow:0 0 10px #FFB28F}
.fx-aal__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#FFB28F}

.fx-aal__panel{position:relative;z-index:3;width:min(100%,386px);flex:1;min-height:0;display:flex;flex-direction:column;border-radius:26px;padding:14px 12px 11px;
  border:1px solid rgba(255,255,255,.18);background:linear-gradient(155deg,rgba(48,60,90,.58),rgba(14,21,39,.78));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 22px 46px rgba(0,0,0,.44);backdrop-filter:blur(24px) saturate(170%);-webkit-backdrop-filter:blur(24px) saturate(170%);
  transition:border-color .35s,box-shadow .35s}
.fx-aal__panel:hover{border-color:rgba(255,255,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.36),0 26px 52px rgba(0,0,0,.5)}
.fx-aal__head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:1px 4px 10px}
.fx-aal__kicker{display:block;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.15em;color:#67D4FF}
.fx-aal__heading{margin:2px 0 0;font-size:21px;font-weight:600;letter-spacing:-.035em;line-height:1;color:#F6F8FD}
.fx-aal__replay{display:inline-flex;align-items:center;gap:6px;appearance:none;cursor:pointer;outline:none;padding:7px 10px 7px 8px;border-radius:999px;
  border:1px solid rgba(246,248,253,.18);background:rgba(246,248,253,.07);color:#DCE6F8;font:500 10.5px 'Switzer',system-ui,sans-serif;
  transition:transform .32s cubic-bezier(.2,1.55,.4,1),background .25s,border-color .25s,color .25s}
.fx-aal__replay:hover{transform:translateY(-2px);background:rgba(126,242,198,.14);border-color:rgba(126,242,198,.5);color:#F6F8FD}
.fx-aal__replay:active{transform:scale(.94)}
.fx-aal__replay:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-aal__replay-icon{display:grid;place-items:center;color:#7EF2C6;transition:transform .45s cubic-bezier(.2,1.6,.4,1)}
.fx-aal__replay:hover .fx-aal__replay-icon{transform:rotate(-150deg)}

.fx-aal__list{flex:1;min-height:0;display:flex;flex-direction:column;gap:5px}
.fx-aal__row{flex:1;min-height:0;display:flex;align-items:center;gap:9px;width:100%;padding:6px 9px 6px 8px;border-radius:16px;appearance:none;cursor:pointer;outline:none;text-align:left;
  border:1px solid rgba(246,248,253,.1);background:rgba(246,248,253,.045);color:#F6F8FD;
  opacity:0;transform:translateY(16px) scale(.97);filter:blur(7px);
  transition:opacity .42s ease,transform .62s cubic-bezier(.18,1.28,.32,1),filter .45s ease,background .25s,border-color .25s,translate .34s cubic-bezier(.2,1.5,.4,1)}
.fx-aal.is-in .fx-aal__row{opacity:1;transform:none;filter:blur(0)}
.fx-aal.is-in .fx-aal__row:nth-child(1){transition-delay:.02s}
.fx-aal.is-in .fx-aal__row:nth-child(2){transition-delay:.08s}
.fx-aal.is-in .fx-aal__row:nth-child(3){transition-delay:.14s}
.fx-aal.is-in .fx-aal__row:nth-child(4){transition-delay:.2s}
.fx-aal.is-in .fx-aal__row:nth-child(5){transition-delay:.26s}
.fx-aal.is-reset .fx-aal__row{transition:none !important}
.fx-aal__row:hover{background:rgba(246,248,253,.1);border-color:rgba(126,242,198,.42);translate:4px 0 0;transition-delay:0s !important}
.fx-aal__row:hover .fx-aal__icon{transform:scale(1.1) rotate(-5deg)}
.fx-aal__row:hover .fx-aal__open{opacity:1;transform:translateX(0)}
.fx-aal__row:hover .fx-aal__badge{transform:scale(1.12)}
.fx-aal__row:active{transform:scale(.985);transition-duration:.09s}
.fx-aal__row:focus-visible{outline:2px solid #67D4FF;outline-offset:2px}
.fx-aal__row.is-open-flash{animation:fx-aal-flash .62s cubic-bezier(.2,.85,.3,1)}
.fx-aal__icon{display:grid;place-items:center;width:37px;height:37px;flex:none;border-radius:12px;color:#07131A;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.68),0 7px 14px rgba(0,0,0,.24);transition:transform .38s cubic-bezier(.2,1.6,.4,1)}
.fx-aal__icon--mint{background:radial-gradient(circle at 30% 24%,#D9FFF3,#7EF2C6 50%,#49BBE0 100%)}
.fx-aal__icon--sky{background:radial-gradient(circle at 30% 24%,#E2F8FF,#67D4FF 50%,#4B7FD8 100%)}
.fx-aal__icon--lilac{background:radial-gradient(circle at 30% 24%,#F1EBFF,#B7A4FF 52%,#7A66DD 100%)}
.fx-aal__icon--coral{background:radial-gradient(circle at 30% 24%,#FFECE4,#FFB28F 50%,#FF7E8A 100%)}
.fx-aal__copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.fx-aal__copy b{font-size:12.5px;font-weight:600;letter-spacing:-.015em;line-height:1.25;color:#F6F8FD;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-aal__copy i{font-style:normal;font-size:10px;letter-spacing:-.003em;color:#98A5BC;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-aal__open{display:inline-flex;align-items:center;gap:2px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.05em;color:#7EF2C6;opacity:0;transform:translateX(-6px);
  transition:opacity .25s,transform .34s cubic-bezier(.2,1.5,.4,1)}
.fx-aal__open b{font-weight:400}
.fx-aal__badge{display:grid;place-items:center;min-width:24px;height:24px;padding:0 7px;border-radius:999px;flex:none;
  background:linear-gradient(135deg,#FFB28F,#FF7E8A);color:#22070F;font:700 10px 'Commit Mono',ui-monospace,monospace;
  box-shadow:0 5px 12px rgba(255,126,138,.26);transition:transform .34s cubic-bezier(.2,1.6,.4,1),background .3s,color .3s,box-shadow .3s}
.fx-aal__badge.is-zero{background:rgba(246,248,253,.09);color:#7D89A3;box-shadow:none;font-weight:400}
.fx-aal__badge.is-pop{animation:fx-aal-badge .72s cubic-bezier(.18,1.65,.34,1)}
.fx-aal__foot{display:flex;align-items:center;gap:7px;padding:9px 5px 1px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.05em;color:#8E99B2;min-height:26px}
.fx-aal__foot-dot{width:6px;height:6px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 9px rgba(126,242,198,.8);flex:none}
.fx-aal__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.38);z-index:4}
@keyframes fx-aal-badge{0%{transform:scale(1)}34%{transform:scale(1.5) rotate(-7deg)}62%{transform:scale(.9)}100%{transform:scale(1)}}
@keyframes fx-aal-flash{0%{background:rgba(126,242,198,.26);border-color:rgba(126,242,198,.65)}100%{background:rgba(246,248,253,.09);border-color:rgba(246,248,253,.16)}}
@container (max-width:420px){
  .fx-aal__inner{padding:42px 12px 18px}
  .fx-aal__panel{padding:11px 9px 8px;border-radius:22px}
  .fx-aal__row{padding:5px 7px;gap:7px;border-radius:14px}
  .fx-aal__icon{width:32px;height:32px;border-radius:10px}
  .fx-aal__copy b{font-size:11.5px}
  .fx-aal__copy i{font-size:9px}
  .fx-aal__badge{height:21px;min-width:21px;font-size:9px;padding:0 6px}
  .fx-aal__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-aal__row,.fx-aal__icon,.fx-aal__open,.fx-aal__badge,.fx-aal__replay,.fx-aal__replay-icon{transition-duration:.01ms !important}
  .fx-aal__badge.is-pop,.fx-aal__row.is-open-flash{animation:none}
}
`;

const twHtml = `
<div class="fx-aal__inner absolute inset-0 flex flex-col items-center px-5 pb-5 pt-11" data-root>
  <div class="fx-aal__wall pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(74%_68%_at_24%_14%,#25385A_0%,#111A2D_46%,#080C15_82%)]" aria-hidden="true">
    <i class="absolute -right-[8%] -top-[14%] aspect-square w-[48%] rounded-full bg-[radial-gradient(circle_at_40%_40%,#7EF2C6,#2E7BC4_50%,transparent_74%)] opacity-70 blur-[26px]"></i>
    <i class="absolute -bottom-[18%] -left-[8%] aspect-square w-[42%] rounded-full bg-[radial-gradient(circle_at_50%_50%,#FF9EB8,#7A66FF_54%,transparent_74%)] opacity-70 blur-[26px]"></i>
  </div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[6] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(10,14,26,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#A9B5CB] backdrop-blur-xl"><i class="size-[5px] rounded-full bg-[#FFB28F] shadow-[0_0_10px_#FFB28F]" aria-hidden="true"></i>APP LIST</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#FFB28F]" data-read>LIVE · 5 APPS</span>
  </div>

  <section class="fx-aal__panel relative z-[3] flex min-h-0 w-[min(100%,386px)] flex-1 flex-col rounded-[26px] border border-white/20 bg-[linear-gradient(155deg,rgba(48,60,90,0.58),rgba(14,21,39,0.78))] px-3 pb-[11px] pt-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_22px_46px_rgba(0,0,0,0.44)] backdrop-blur-2xl" aria-label="App list">
    <header class="flex items-center justify-between gap-2.5 px-1 pb-2.5 pt-px">
      <div>
        <span class="block font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.15em] text-[#67D4FF]">SUN · 20 DEC</span>
        <h3 class="mb-0 mt-0.5 text-[21px] font-semibold leading-none tracking-[-0.035em] text-[#F6F8FD]">Today</h3>
      </div>
      <button class="fx-aal__replay inline-flex cursor-pointer appearance-none items-center gap-1.5 rounded-full border border-white/20 bg-white/5 py-[7px] pl-2 pr-2.5 text-[10.5px] font-medium text-[#DCE6F8] outline-none" type="button" data-replay>
        <span class="fx-aal__replay-icon grid place-items-center text-[#7EF2C6]" aria-hidden="true"><svg viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5M3.2 3.4v2.8h2.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        Replay
      </button>
    </header>

    <div class="flex min-h-0 flex-1 flex-col gap-[5px]" role="list" data-list>
      <button class="fx-aal__row flex min-h-0 flex-1 cursor-pointer appearance-none items-center gap-[9px] rounded-2xl border border-white/10 bg-white/5 py-1.5 pl-2 pr-[9px] text-left text-[#F6F8FD] opacity-0 outline-none" type="button" data-row="0" data-name="Luma">
        <span class="grid size-[37px] flex-none place-items-center rounded-xl bg-[radial-gradient(circle_at_30%_24%,#D9FFF3,#7EF2C6_50%,#49BBE0_100%)] text-[#07131A]" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M4 4.6h12c.8 0 1.4.6 1.4 1.4v6.2c0 .8-.6 1.4-1.4 1.4H9.7L6.4 16.2v-2.6H4c-.8 0-1.4-.6-1.4-1.4V6c0-.8.6-1.4 1.4-1.4Z" fill="currentColor"/></svg></span>
        <span class="flex min-w-0 flex-1 flex-col gap-px"><b class="truncate text-xs font-semibold leading-tight tracking-[-0.015em] text-[#F6F8FD]">Luma</b><i class="truncate text-[10px] not-italic text-[#98A5BC]">Messages · 3 unread</i></span>
        <span class="fx-aal__open inline-flex items-center gap-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.05em] text-[#7EF2C6] opacity-0" aria-hidden="true">Open <b class="font-normal">→</b></span>
        <span class="fx-aal__badge grid h-6 min-w-6 flex-none place-items-center rounded-full bg-[linear-gradient(135deg,#FFB28F,#FF7E8A)] px-[7px] font-[Commit_Mono,ui-monospace,monospace] text-[10px] font-bold text-[#22070F]" data-badge="0">3</span>
      </button>
      <button class="fx-aal__row flex min-h-0 flex-1 cursor-pointer appearance-none items-center gap-[9px] rounded-2xl border border-white/10 bg-white/5 py-1.5 pl-2 pr-[9px] text-left text-[#F6F8FD] opacity-0 outline-none" type="button" data-row="1" data-name="Vault">
        <span class="grid size-[37px] flex-none place-items-center rounded-xl bg-[radial-gradient(circle_at_30%_24%,#E2F8FF,#67D4FF_50%,#4B7FD8_100%)] text-[#07131A]" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><rect x="2.8" y="4.8" width="14.4" height="10.4" rx="2.2" stroke="currentColor" stroke-width="1.6"/><path d="M2.8 8.3h14.4" stroke="currentColor" stroke-width="1.6"/></svg></span>
        <span class="flex min-w-0 flex-1 flex-col gap-px"><b class="truncate text-xs font-semibold leading-tight tracking-[-0.015em] text-[#F6F8FD]">Vault</b><i class="truncate text-[10px] not-italic text-[#98A5BC]">Payments · cleared</i></span>
        <span class="fx-aal__open inline-flex items-center gap-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.05em] text-[#7EF2C6] opacity-0" aria-hidden="true">Open <b class="font-normal">→</b></span>
        <span class="fx-aal__badge is-zero grid h-6 min-w-6 flex-none place-items-center rounded-full bg-white/10 px-[7px] font-[Commit_Mono,ui-monospace,monospace] text-[10px] text-[#7D89A3]" data-badge="1">0</span>
      </button>
      <button class="fx-aal__row flex min-h-0 flex-1 cursor-pointer appearance-none items-center gap-[9px] rounded-2xl border border-white/10 bg-white/5 py-1.5 pl-2 pr-[9px] text-left text-[#F6F8FD] opacity-0 outline-none" type="button" data-row="2" data-name="Pulse">
        <span class="grid size-[37px] flex-none place-items-center rounded-xl bg-[radial-gradient(circle_at_30%_24%,#F1EBFF,#B7A4FF_52%,#7A66DD_100%)] text-[#07131A]" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M3.8 15.4V9.8M7.8 15.4V5.6M11.8 15.4V8.2M15.8 15.4V4.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></span>
        <span class="flex min-w-0 flex-1 flex-col gap-px"><b class="truncate text-xs font-semibold leading-tight tracking-[-0.015em] text-[#F6F8FD]">Pulse</b><i class="truncate text-[10px] not-italic text-[#98A5BC]">Rhythm · 7 new</i></span>
        <span class="fx-aal__open inline-flex items-center gap-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.05em] text-[#7EF2C6] opacity-0" aria-hidden="true">Open <b class="font-normal">→</b></span>
        <span class="fx-aal__badge grid h-6 min-w-6 flex-none place-items-center rounded-full bg-[linear-gradient(135deg,#FFB28F,#FF7E8A)] px-[7px] font-[Commit_Mono,ui-monospace,monospace] text-[10px] font-bold text-[#22070F]" data-badge="2">7</span>
      </button>
      <button class="fx-aal__row flex min-h-0 flex-1 cursor-pointer appearance-none items-center gap-[9px] rounded-2xl border border-white/10 bg-white/5 py-1.5 pl-2 pr-[9px] text-left text-[#F6F8FD] opacity-0 outline-none" type="button" data-row="3" data-name="Frame">
        <span class="grid size-[37px] flex-none place-items-center rounded-xl bg-[radial-gradient(circle_at_30%_24%,#FFECE4,#FFB28F_50%,#FF7E8A_100%)] text-[#07131A]" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M7.2 5.4c0-.7.8-1.2 1.4-.8l6.2 4.2c.6.4.6 1.2 0 1.6l-6.2 4.2c-.6.4-1.4 0-1.4-.8V5.4Z" fill="currentColor"/><circle cx="4.6" cy="10" r="1.2" fill="currentColor" opacity=".65"/></svg></span>
        <span class="flex min-w-0 flex-1 flex-col gap-px"><b class="truncate text-xs font-semibold leading-tight tracking-[-0.015em] text-[#F6F8FD]">Frame</b><i class="truncate text-[10px] not-italic text-[#98A5BC]">Motion feed · 2 new</i></span>
        <span class="fx-aal__open inline-flex items-center gap-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.05em] text-[#7EF2C6] opacity-0" aria-hidden="true">Open <b class="font-normal">→</b></span>
        <span class="fx-aal__badge grid h-6 min-w-6 flex-none place-items-center rounded-full bg-[linear-gradient(135deg,#FFB28F,#FF7E8A)] px-[7px] font-[Commit_Mono,ui-monospace,monospace] text-[10px] font-bold text-[#22070F]" data-badge="3">2</span>
      </button>
      <button class="fx-aal__row flex min-h-0 flex-1 cursor-pointer appearance-none items-center gap-[9px] rounded-2xl border border-white/10 bg-white/5 py-1.5 pl-2 pr-[9px] text-left text-[#F6F8FD] opacity-0 outline-none" type="button" data-row="4" data-name="Notes">
        <span class="grid size-[37px] flex-none place-items-center rounded-xl bg-[radial-gradient(circle_at_30%_24%,#E2F8FF,#67D4FF_50%,#4B7FD8_100%)] text-[#07131A]" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M4.4 5.1c0-.8.7-1.5 1.5-1.5h8.2c.8 0 1.5.7 1.5 1.5v9.8c0 .8-.7 1.5-1.5 1.5H5.9c-.8 0-1.5-.7-1.5-1.5V5.1Z" stroke="currentColor" stroke-width="1.6"/><path d="M7.2 8h5.6M7.2 11h3.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>
        <span class="flex min-w-0 flex-1 flex-col gap-px"><b class="truncate text-xs font-semibold leading-tight tracking-[-0.015em] text-[#F6F8FD]">Notes</b><i class="truncate text-[10px] not-italic text-[#98A5BC]">Studio · 1 draft</i></span>
        <span class="fx-aal__open inline-flex items-center gap-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.05em] text-[#7EF2C6] opacity-0" aria-hidden="true">Open <b class="font-normal">→</b></span>
        <span class="fx-aal__badge grid h-6 min-w-6 flex-none place-items-center rounded-full bg-[linear-gradient(135deg,#FFB28F,#FF7E8A)] px-[7px] font-[Commit_Mono,ui-monospace,monospace] text-[10px] font-bold text-[#22070F]" data-badge="4">1</span>
      </button>
    </div>

    <footer class="flex min-h-[26px] items-center gap-[7px] px-1 pb-px pt-2 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.05em] text-[#8E99B2]">
      <span class="size-1.5 flex-none rounded-full bg-[#7EF2C6]" aria-hidden="true"></span>
      <span data-status aria-live="polite">Stagger ready · tap a row to open it</span>
    </footer>
  </section>
  <p class="absolute inset-x-0 bottom-2.5 z-[4] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">REPLAY RESTARTS THE STAGGER · CLICK A ROW TO OPEN AND PULSE ITS BADGE</p>
</div>
`;

const twCss = `
.fx-aal__panel{box-shadow:inset 0 1px 0 rgba(255,255,255,0.28),0 22px 46px rgba(0,0,0,0.44);backdrop-filter:blur(24px) saturate(170%);transition:border-color 0.35s,box-shadow 0.35s}
.fx-aal__panel:hover{border-color:rgba(255,255,255,0.28);box-shadow:inset 0 1px 0 rgba(255,255,255,0.36),0 26px 52px rgba(0,0,0,0.5)}
.fx-aal__replay{transition:transform 0.32s cubic-bezier(0.2,1.55,0.4,1),background 0.25s,border-color 0.25s,color 0.25s}
.fx-aal__replay:hover{transform:translateY(-2px);background:rgba(126,242,198,0.14);border-color:rgba(126,242,198,0.5);color:#F6F8FD}
.fx-aal__replay:active{transform:scale(0.94)}
.fx-aal__replay:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-aal__replay-icon{transition:transform 0.45s cubic-bezier(0.2,1.6,0.4,1)}
.fx-aal__replay:hover .fx-aal__replay-icon{transform:rotate(-150deg)}
.fx-aal__row{transform:translateY(16px) scale(0.97);filter:blur(7px);transition:opacity 0.42s ease,transform 0.62s cubic-bezier(0.18,1.28,0.32,1),filter 0.45s ease,background 0.25s,border-color 0.25s,translate 0.34s cubic-bezier(0.2,1.5,0.4,1)}
.fx-aal.is-in .fx-aal__row{opacity:1;transform:none;filter:blur(0)}
.fx-aal.is-in .fx-aal__row:nth-child(1){transition-delay:0.02s}
.fx-aal.is-in .fx-aal__row:nth-child(2){transition-delay:0.08s}
.fx-aal.is-in .fx-aal__row:nth-child(3){transition-delay:0.14s}
.fx-aal.is-in .fx-aal__row:nth-child(4){transition-delay:0.2s}
.fx-aal.is-in .fx-aal__row:nth-child(5){transition-delay:0.26s}
.fx-aal.is-reset .fx-aal__row{transition:none !important}
.fx-aal__row:hover{background:rgba(246,248,253,0.1);border-color:rgba(126,242,198,0.42);translate:4px 0 0;transition-delay:0s !important}
.fx-aal__row:hover .fx-aal__icon{transform:scale(1.1) rotate(-5deg)}
.fx-aal__row:hover .fx-aal__open{opacity:1;transform:translateX(0)}
.fx-aal__row:hover .fx-aal__badge{transform:scale(1.12)}
.fx-aal__row:active{transform:scale(0.985);transition-duration:0.09s}
.fx-aal__row:focus-visible{outline:2px solid #67D4FF;outline-offset:2px}
.fx-aal__row.is-open-flash{animation:fx-aal-flash 0.62s cubic-bezier(0.2,0.85,0.3,1)}
.fx-aal__icon{box-shadow:inset 0 1px 0 rgba(255,255,255,0.68),0 7px 14px rgba(0,0,0,0.24);transition:transform 0.38s cubic-bezier(0.2,1.6,0.4,1)}
.fx-aal__open{transform:translateX(-6px);transition:opacity 0.25s,transform 0.34s cubic-bezier(0.2,1.5,0.4,1)}
.fx-aal__badge{box-shadow:0 5px 12px rgba(255,126,138,0.26);transition:transform 0.34s cubic-bezier(0.2,1.6,0.4,1),background 0.3s,color 0.3s,box-shadow 0.3s}
.fx-aal__badge.is-zero{background:rgba(246,248,253,0.09);color:#7D89A3;box-shadow:none;font-weight:400}
.fx-aal__badge.is-pop{animation:fx-aal-badge 0.72s cubic-bezier(0.18,1.65,0.34,1)}
@keyframes fx-aal-badge{0%{transform:scale(1)}34%{transform:scale(1.5) rotate(-7deg)}62%{transform:scale(0.9)}100%{transform:scale(1)}}
@keyframes fx-aal-flash{0%{background:rgba(126,242,198,0.26);border-color:rgba(126,242,198,0.65)}100%{background:rgba(246,248,253,0.09);border-color:rgba(246,248,253,0.16)}}
@media (prefers-reduced-motion:reduce){.fx-aal__row,.fx-aal__icon,.fx-aal__open,.fx-aal__badge,.fx-aal__replay,.fx-aal__replay-icon{transition-duration:0.01ms !important}.fx-aal__badge.is-pop,.fx-aal__row.is-open-flash{animation:none}}
`;

function setup(root) {
  const replay = root.querySelector('[data-replay]');
  const rows = Array.from(root.querySelectorAll('[data-row]'));
  const read = root.querySelector('[data-read]');
  const status = root.querySelector('[data-status]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let revealRaf = 0;
  let resetRaf = 0;

  function pulseBadges() {
    rows.forEach((row, i) => {
      const badge = row.querySelector('[data-badge]');
      if (!badge || badge.classList.contains('is-zero')) return;
      badge.classList.remove('is-pop');
      void badge.offsetWidth;
      window.setTimeout(() => {
        if (badge.isConnected) badge.classList.add('is-pop');
      }, reduce ? 0 : 120 + i * 55);
    });
  }

  function replayStagger() {
    window.cancelAnimationFrame(revealRaf);
    window.cancelAnimationFrame(resetRaf);
    root.classList.remove('is-in');
    root.classList.add('is-reset');
    void root.offsetWidth;
    root.classList.remove('is-reset');
    revealRaf = window.requestAnimationFrame(() => {
      root.classList.add('is-in');
    });
    pulseBadges();
    status.textContent = 'Stagger replayed · 5 apps';
    read.textContent = 'REPLAYED · 5 APPS';
  }

  function openRow(event) {
    const row = event.currentTarget;
    const name = row.dataset.name || 'App';
    const badge = row.querySelector('[data-badge]');
    if (badge) {
      const value = Math.max(0, Number(badge.textContent) || 0);
      if (value > 0) {
        const next = value - 1;
        badge.textContent = String(next);
        badge.classList.toggle('is-zero', next === 0);
        badge.classList.remove('is-pop');
        void badge.offsetWidth;
        badge.classList.add('is-pop');
        status.textContent = 'Opened ' + name + ' · ' + next + ' left';
      } else {
        status.textContent = 'Opened ' + name + ' · inbox clear';
      }
    }
    row.classList.remove('is-open-flash');
    void row.offsetWidth;
    if (!reduce) row.classList.add('is-open-flash');
    read.textContent = 'OPENED · ' + name.toUpperCase();
  }

  function onKey(event) {
    if (!rows.includes(document.activeElement)) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const i = rows.indexOf(document.activeElement);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      rows[(i + step + rows.length) % rows.length].focus({ preventScroll: true });
    }
  }

  replay.addEventListener('click', replayStagger);
  rows.forEach((row) => row.addEventListener('click', openRow));
  root.addEventListener('keydown', onKey);

  if (reduce) {
    root.classList.add('is-in');
  } else {
    revealRaf = window.requestAnimationFrame(() => {
      revealRaf = window.requestAnimationFrame(() => root.classList.add('is-in'));
    });
  }

  return () => {
    window.cancelAnimationFrame(revealRaf);
    window.cancelAnimationFrame(resetRaf);
    replay.removeEventListener('click', replayStagger);
    rows.forEach((row) => row.removeEventListener('click', openRow));
    root.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-aal',
  componentName: 'AnimatedAppList'
});

export const mount = component.mount;
export const code = component.code;
export default component;
