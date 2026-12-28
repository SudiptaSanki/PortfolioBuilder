import { define } from '../_kit.js';

/* 04 — Floating action menu
   A single glass FAB rotates its plus into a close mark and fans four actions
   upward on a staggered spring, each with a labelled pill and a burst. */

export const meta = {
  slug: 'floating-action-menu',
  name: 'Floating action menu',
  group: 'Liquid Glass & Navigation',
  blurb: 'A gradient glass FAB whose plus icon rotates into a close mark while four labelled actions fan upward with spring-staggered blur-to-sharp reveals.',
  hint: 'click the FAB · arrows walk the actions · Esc closes'
};

const html = `
<div class="fx-fam__inner" data-root>
  <div class="fx-fam__glow" aria-hidden="true"></div>
  <div class="fx-fam__top">
    <span class="fx-fam__tag"><i aria-hidden="true"></i>FAB MENU</span>
    <span class="fx-fam__read" data-read>CLOSED · 4 ACTIONS</span>
  </div>

  <div class="fx-fam__dock" data-dock>
    <div class="fx-fam__brief">
      <span class="fx-fam__kicker">QUICK ACTION</span>
      <h3 class="fx-fam__title" data-title>Nothing picked yet</h3>
      <p class="fx-fam__copy" data-copy>Open the action dial and choose a move. Each item lands on its own spring beat.</p>
      <div class="fx-fam__chosen" data-chosen aria-live="polite">
        <span class="fx-fam__chosen-dot" aria-hidden="true"></span>
        <span data-chosen-text>4 actions ready</span>
      </div>
    </div>

    <div class="fx-fam__fabwrap">
      <button class="fx-fam__fab" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="fx-fam-menu" aria-label="Open quick actions" data-fab>
        <span class="fx-fam__fab-glint" aria-hidden="true"></span>
        <span class="fx-fam__plus" aria-hidden="true"><i></i><i></i></span>
      </button>
      <span class="fx-fam__burst" data-burst aria-hidden="true"></span>
      <div class="fx-fam__menu" id="fx-fam-menu" role="menu" aria-label="Quick actions" data-menu>
        <button class="fx-fam__action fx-fam__action--1" type="button" role="menuitem" data-action="Share" data-icon="share">
          <span class="fx-fam__action-label">Share</span>
          <span class="fx-fam__action-btn" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><circle cx="14.5" cy="4.5" r="2.2" stroke="currentColor" stroke-width="1.6"/><circle cx="5.5" cy="10" r="2.2" stroke="currentColor" stroke-width="1.6"/><circle cx="14.5" cy="15.5" r="2.2" stroke="currentColor" stroke-width="1.6"/><path d="M7.5 8.9 12.4 5.7M7.5 11.1l4.9 3.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          </span>
        </button>
        <button class="fx-fam__action fx-fam__action--2" type="button" role="menuitem" data-action="Save" data-icon="save">
          <span class="fx-fam__action-label">Save</span>
          <span class="fx-fam__action-btn" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M10 16.4c-3.5-2.2-6.3-4.5-6.3-7.8 0-2 1.5-3.5 3.4-3.5 1.2 0 2.2.6 2.9 1.6.7-1 1.7-1.6 2.9-1.6 1.9 0 3.4 1.5 3.4 3.5 0 3.3-2.8 5.6-6.3 7.8Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
          </span>
        </button>
        <button class="fx-fam__action fx-fam__action--3" type="button" role="menuitem" data-action="Upload" data-icon="upload">
          <span class="fx-fam__action-label">Upload</span>
          <span class="fx-fam__action-btn" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M10 14V4.8M6.6 8 10 4.6 13.4 8M4.4 14.8v1.3c0 .7.5 1.2 1.2 1.2h8.8c.7 0 1.2-.5 1.2-1.2v-1.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </button>
        <button class="fx-fam__action fx-fam__action--4" type="button" role="menuitem" data-action="New note" data-icon="note">
          <span class="fx-fam__action-label">New note</span>
          <span class="fx-fam__action-btn" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M4.5 5.2c0-.9.7-1.6 1.6-1.6h7.8c.9 0 1.6.7 1.6 1.6v9.6c0 .9-.7 1.6-1.6 1.6H6.1c-.9 0-1.6-.7-1.6-1.6V5.2Z" stroke="currentColor" stroke-width="1.6"/><path d="M7.4 8h5.2M7.4 11h3.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          </span>
        </button>
      </div>
    </div>
  </div>

  <p class="fx-fam__hint">CLICK THE FAB · ARROWS WALK ACTIONS · ESC CLOSES</p>
</div>
`;

const css = `
.fx-fam{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0D15;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-fam,.fx-fam *,.fx-fam *::before,.fx-fam *::after{box-sizing:border-box}
.fx-fam__inner{position:absolute;inset:0;padding:46px 22px 22px;display:flex;align-items:stretch;justify-content:center}
.fx-fam__glow{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(64% 58% at 78% 76%,rgba(126,242,198,.17),transparent 66%),radial-gradient(58% 54% at 16% 18%,rgba(103,212,255,.13),transparent 66%),radial-gradient(46% 40% at 50% 50%,rgba(183,164,255,.07),transparent 72%)}
.fx-fam__glow::after{content:"";position:absolute;inset:0;opacity:.24;background-image:radial-gradient(rgba(246,248,253,.18) 1px,transparent 1px);background-size:24px 24px;mask-image:radial-gradient(70% 70% at 50% 50%,#000,transparent 78%)}
.fx-fam__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:5;pointer-events:none}
.fx-fam__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-fam__tag i{width:5px;height:5px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 10px #7EF2C6}
.fx-fam__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7EF2C6}

.fx-fam__dock{position:relative;width:min(100%,520px);min-height:250px;display:flex;align-items:center}
.fx-fam__brief{position:relative;z-index:2;width:64%;max-width:310px;transition:transform .4s cubic-bezier(.2,1.3,.4,1)}
.fx-fam.is-open .fx-fam__brief{transform:translateY(-4px)}
.fx-fam__kicker{display:inline-flex;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#67D4FF;margin-bottom:10px}
.fx-fam__title{margin:0 0 9px;font-size:clamp(24px,5.2cqw,34px);line-height:1.02;letter-spacing:-.045em;font-weight:600;color:#F6F8FD;max-width:9ch}
.fx-fam__copy{margin:0;font-size:12.5px;line-height:1.55;color:#95A0B8;max-width:29ch}
.fx-fam__chosen{display:inline-flex;align-items:center;gap:8px;margin-top:18px;padding:7px 11px;border-radius:999px;border:1px solid rgba(246,248,253,.15);background:rgba(246,248,253,.05);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.05em;color:#C2CCE0;transition:border-color .3s,background .3s,color .3s}
.fx-fam__chosen-dot{width:6px;height:6px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 10px rgba(126,242,198,.8);transition:transform .35s cubic-bezier(.2,1.6,.4,1),background .3s}
.fx-fam.is-picked .fx-fam__chosen{border-color:rgba(126,242,198,.48);background:rgba(126,242,198,.09);color:#EFFBF7}
.fx-fam.is-picked .fx-fam__chosen-dot{transform:scale(1.35);background:#7EF2C6}

.fx-fam__fabwrap{position:absolute;right:4px;bottom:6px;width:64px;height:64px;z-index:4}
.fx-fam__menu{position:absolute;right:0;bottom:0;width:0;height:0}
.fx-fam__action{position:absolute;right:0;display:inline-flex;align-items:center;gap:9px;appearance:none;border:0;background:transparent;padding:0;cursor:pointer;outline:none;
  opacity:0;pointer-events:none;filter:blur(7px);
  transform:translateY(24px) scale(.55) rotate(-12deg);transform-origin:right bottom;
  transition:opacity .22s ease,filter .3s ease,transform .5s cubic-bezier(.18,1.45,.32,1)}
.fx-fam.is-open .fx-fam__action{opacity:1;pointer-events:auto;filter:blur(0);transform:translateY(0) scale(1) rotate(0deg)}
.fx-fam__action--1{bottom:102px;transition-delay:0.04s}
.fx-fam__action--2{bottom:160px;transition-delay:0.08s}
.fx-fam__action--3{bottom:218px;transition-delay:0.12s}
.fx-fam__action--4{bottom:276px;transition-delay:0.16s}
.fx-fam__action-label{font:500 11.5px 'Switzer',system-ui,sans-serif;letter-spacing:-.01em;color:#EAF0FC;padding:7px 11px;border-radius:999px;
  border:1px solid rgba(246,248,253,.17);background:rgba(17,23,39,.86);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  box-shadow:0 8px 18px rgba(0,0,0,.28);white-space:nowrap;transition:transform .32s cubic-bezier(.2,1.5,.4,1),border-color .25s,color .25s,background .25s}
.fx-fam__action-btn{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;color:#DCE6F8;
  border:1px solid rgba(246,248,253,.2);background:linear-gradient(145deg,rgba(255,255,255,.16),rgba(255,255,255,.05));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.26),0 10px 20px rgba(0,0,0,.36);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  transition:transform .34s cubic-bezier(.2,1.55,.4,1),background .28s,border-color .28s,color .28s,box-shadow .28s}
.fx-fam__action:hover .fx-fam__action-label,.fx-fam__action:focus-visible .fx-fam__action-label{transform:translateX(-4px);border-color:rgba(126,242,198,.55);color:#FFFFFF;background:rgba(21,37,42,.94)}
.fx-fam__action:hover .fx-fam__action-btn,.fx-fam__action:focus-visible .fx-fam__action-btn{transform:scale(1.12) rotate(-6deg);border-color:rgba(126,242,198,.72);color:#07131A;background:linear-gradient(135deg,#7EF2C6,#67D4FF);box-shadow:0 0 24px rgba(126,242,198,.36),0 10px 20px rgba(0,0,0,.3)}
.fx-fam__action:active .fx-fam__action-btn{transform:scale(.94)}
.fx-fam__action:focus-visible .fx-fam__action-label{box-shadow:0 0 0 2px #67D4FF,0 8px 18px rgba(0,0,0,.3)}
.fx-fam__action.is-on .fx-fam__action-btn{color:#07131A;background:linear-gradient(135deg,#7EF2C6,#67D4FF);border-color:transparent;box-shadow:0 0 20px rgba(126,242,198,.32)}

.fx-fam__fab{position:relative;z-index:5;display:grid;place-items:center;width:64px;height:64px;border-radius:50%;appearance:none;border:1px solid rgba(255,255,255,.6);cursor:pointer;outline:none;
  background:radial-gradient(circle at 30% 24%,#C9FFF0 0%,#7EF2C6 32%,#4BC6E8 68%,#3863CC 100%);color:#06131B;
  box-shadow:inset 0 2px 0 rgba(255,255,255,.72),inset 0 -7px 12px rgba(8,36,62,.46),0 16px 30px rgba(0,0,0,.46),0 0 30px rgba(126,242,198,.22);
  transition:transform .46s cubic-bezier(.18,1.6,.34,1),box-shadow .36s,border-color .3s}
.fx-fam__fab:hover{transform:translateY(-3px) scale(1.07) rotate(4deg);box-shadow:inset 0 2px 0 rgba(255,255,255,.8),inset 0 -7px 12px rgba(8,36,62,.4),0 20px 36px rgba(0,0,0,.5),0 0 38px rgba(126,242,198,.38)}
.fx-fam__fab:active{transform:scale(.94)}
.fx-fam__fab:focus-visible{box-shadow:0 0 0 3px #67D4FF,0 0 0 7px rgba(103,212,255,.24),0 16px 30px rgba(0,0,0,.46)}
.fx-fam__fab-glint{position:absolute;left:16%;top:11%;width:40%;height:24%;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,.86),rgba(255,255,255,.05));filter:blur(.5px);pointer-events:none}
.fx-fam__plus{position:relative;width:22px;height:22px;transition:transform .52s cubic-bezier(.18,1.7,.34,1)}
.fx-fam__plus i{position:absolute;left:50%;top:50%;display:block;width:20px;height:2.6px;border-radius:99px;background:#07141D;transform:translate(-50%,-50%)}
.fx-fam__plus i:last-child{transform:translate(-50%,-50%) rotate(90deg)}
.fx-fam.is-open .fx-fam__plus{transform:rotate(135deg) scale(.94)}
.fx-fam__burst{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px;border-radius:50%;border:2px solid rgba(126,242,198,.85);pointer-events:none;opacity:0;z-index:3}
.fx-fam__burst.is-pop{animation:fx-fam-burst .65s cubic-bezier(.2,.75,.3,1)}
.fx-fam__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.36)}
@keyframes fx-fam-burst{0%{opacity:.9;transform:scale(.8)}100%{opacity:0;transform:scale(2.4)}}
@container (max-width:430px){
  .fx-fam__inner{padding:42px 15px 18px}
  .fx-fam__dock{min-height:262px}
  .fx-fam__brief{width:58%;max-width:190px}
  .fx-fam__title{font-size:23px}
  .fx-fam__copy{font-size:11px;max-width:22ch}
  .fx-fam__chosen{margin-top:12px;font-size:7px;padding:6px 8px}
  .fx-fam__fabwrap{right:0;bottom:2px}
  .fx-fam__action--1{bottom:88px}.fx-fam__action--2{bottom:138px}.fx-fam__action--3{bottom:188px}.fx-fam__action--4{bottom:238px}
  .fx-fam__action-label{font-size:10px;padding:6px 9px}
  .fx-fam__action-btn{width:42px;height:42px}
  .fx-fam__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-fam__action,.fx-fam__action-label,.fx-fam__action-btn,.fx-fam__fab,.fx-fam__plus,.fx-fam__brief{transition-duration:.01ms !important}
  .fx-fam__burst.is-pop{animation:none}
}
`;

const twHtml = `
<div class="fx-fam__inner absolute inset-0 flex items-stretch justify-center px-5 pb-5 pt-11" data-root>
  <div class="fx-fam__glow pointer-events-none absolute inset-0 bg-[radial-gradient(64%_58%_at_78%_76%,rgba(126,242,198,0.17),transparent_66%),radial-gradient(58%_54%_at_16%_18%,rgba(103,212,255,0.13),transparent_66%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[5] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#7EF2C6] shadow-[0_0_10px_#7EF2C6]" aria-hidden="true"></i>FAB MENU</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#7EF2C6]" data-read>CLOSED · 4 ACTIONS</span>
  </div>

  <div class="fx-fam__dock relative flex min-h-[250px] w-[min(100%,520px)] items-center" data-dock>
    <div class="fx-fam__brief relative z-[2] w-[64%] max-w-[310px]">
      <span class="mb-2.5 inline-flex font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.15em] text-[#67D4FF]">QUICK ACTION</span>
      <h3 class="mb-2 mt-0 max-w-[9ch] text-[clamp(24px,5.2cqw,34px)] font-semibold leading-none tracking-[-0.045em] text-[#F6F8FD]" data-title>Nothing picked yet</h3>
      <p class="m-0 max-w-[29ch] text-[12.5px] leading-relaxed text-[#95A0B8]" data-copy>Open the action dial and choose a move. Each item lands on its own spring beat.</p>
      <div class="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.05em] text-[#C2CCE0]">
        <span class="size-1.5 rounded-full bg-[#7EF2C6] shadow-[0_0_10px_rgba(126,242,198,0.8)]" aria-hidden="true"></span>
        <span data-chosen-text>4 actions ready</span>
      </div>
    </div>

    <div class="fx-fam__fabwrap absolute bottom-1.5 right-1 z-[4] size-16">
      <button class="fx-fam__fab relative z-[5] grid size-16 cursor-pointer appearance-none place-items-center rounded-full border border-white/60 bg-[radial-gradient(circle_at_30%_24%,#C9FFF0_0%,#7EF2C6_32%,#4BC6E8_68%,#3863CC_100%)] text-[#06131B] outline-none shadow-[inset_0_2px_0_rgba(255,255,255,0.72),inset_0_-7px_12px_rgba(8,36,62,0.46),0_16px_30px_rgba(0,0,0,0.46)]" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="Open quick actions" data-fab>
        <span class="pointer-events-none absolute left-[16%] top-[11%] h-[24%] w-[40%] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.86),rgba(255,255,255,0.05))] blur-[0.5px]" aria-hidden="true"></span>
        <span class="fx-fam__plus relative size-[22px]" aria-hidden="true"><i class="absolute left-1/2 top-1/2 block h-[2.6px] w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#07141D]"></i><i class="absolute left-1/2 top-1/2 block h-[2.6px] w-5 -translate-x-1/2 -translate-y-1/2 rotate-90 rounded-full bg-[#07141D]"></i></span>
      </button>
      <span class="fx-fam__burst pointer-events-none absolute left-1/2 top-1/2 -m-8 size-16 rounded-full border-2 border-[#7EF2C6]/85 opacity-0" aria-hidden="true" data-burst></span>
      <div class="fx-fam__menu absolute bottom-0 right-0 size-0" role="menu" aria-label="Quick actions" data-menu>
        <button class="fx-fam__action fx-fam__action--1 absolute bottom-[102px] right-0 inline-flex cursor-pointer appearance-none items-center gap-2 border-0 bg-transparent p-0 opacity-0" type="button" role="menuitem" data-action="Share">
          <span class="fx-fam__action-label whitespace-nowrap rounded-full border border-white/15 bg-[rgba(17,23,39,0.86)] px-2.5 py-1.5 text-[11.5px] font-medium text-[#EAF0FC] backdrop-blur-xl">Share</span>
          <span class="fx-fam__action-btn grid size-11 place-items-center rounded-full border border-white/20 bg-[linear-gradient(145deg,rgba(255,255,255,0.16),rgba(255,255,255,0.05))] text-[#DCE6F8]" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><circle cx="14.5" cy="4.5" r="2.2" stroke="currentColor" stroke-width="1.6"/><circle cx="5.5" cy="10" r="2.2" stroke="currentColor" stroke-width="1.6"/><circle cx="14.5" cy="15.5" r="2.2" stroke="currentColor" stroke-width="1.6"/><path d="M7.5 8.9 12.4 5.7M7.5 11.1l4.9 3.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>
        </button>
        <button class="fx-fam__action fx-fam__action--2 absolute bottom-[160px] right-0 inline-flex cursor-pointer appearance-none items-center gap-2 border-0 bg-transparent p-0 opacity-0" type="button" role="menuitem" data-action="Save">
          <span class="fx-fam__action-label whitespace-nowrap rounded-full border border-white/15 bg-[rgba(17,23,39,0.86)] px-2.5 py-1.5 text-[11.5px] font-medium text-[#EAF0FC] backdrop-blur-xl">Save</span>
          <span class="fx-fam__action-btn grid size-11 place-items-center rounded-full border border-white/20 bg-[linear-gradient(145deg,rgba(255,255,255,0.16),rgba(255,255,255,0.05))] text-[#DCE6F8]" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M10 16.4c-3.5-2.2-6.3-4.5-6.3-7.8 0-2 1.5-3.5 3.4-3.5 1.2 0 2.2.6 2.9 1.6.7-1 1.7-1.6 2.9-1.6 1.9 0 3.4 1.5 3.4 3.5 0 3.3-2.8 5.6-6.3 7.8Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></span>
        </button>
        <button class="fx-fam__action fx-fam__action--3 absolute bottom-[218px] right-0 inline-flex cursor-pointer appearance-none items-center gap-2 border-0 bg-transparent p-0 opacity-0" type="button" role="menuitem" data-action="Upload">
          <span class="fx-fam__action-label whitespace-nowrap rounded-full border border-white/15 bg-[rgba(17,23,39,0.86)] px-2.5 py-1.5 text-[11.5px] font-medium text-[#EAF0FC] backdrop-blur-xl">Upload</span>
          <span class="fx-fam__action-btn grid size-11 place-items-center rounded-full border border-white/20 bg-[linear-gradient(145deg,rgba(255,255,255,0.16),rgba(255,255,255,0.05))] text-[#DCE6F8]" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M10 14V4.8M6.6 8 10 4.6 13.4 8M4.4 14.8v1.3c0 .7.5 1.2 1.2 1.2h8.8c.7 0 1.2-.5 1.2-1.2v-1.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </button>
        <button class="fx-fam__action fx-fam__action--4 absolute bottom-[276px] right-0 inline-flex cursor-pointer appearance-none items-center gap-2 border-0 bg-transparent p-0 opacity-0" type="button" role="menuitem" data-action="New note">
          <span class="fx-fam__action-label whitespace-nowrap rounded-full border border-white/15 bg-[rgba(17,23,39,0.86)] px-2.5 py-1.5 text-[11.5px] font-medium text-[#EAF0FC] backdrop-blur-xl">New note</span>
          <span class="fx-fam__action-btn grid size-11 place-items-center rounded-full border border-white/20 bg-[linear-gradient(145deg,rgba(255,255,255,0.16),rgba(255,255,255,0.05))] text-[#DCE6F8]" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M4.5 5.2c0-.9.7-1.6 1.6-1.6h7.8c.9 0 1.6.7 1.6 1.6v9.6c0 .9-.7 1.6-1.6 1.6H6.1c-.9 0-1.6-.7-1.6-1.6V5.2Z" stroke="currentColor" stroke-width="1.6"/><path d="M7.4 8h5.2M7.4 11h3.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>
        </button>
      </div>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">CLICK THE FAB · ARROWS WALK ACTIONS · ESC CLOSES</p>
</div>
`;

const twCss = `
.fx-fam__brief{transition:transform 0.4s cubic-bezier(0.2,1.3,0.4,1)}
.fx-fam.is-open .fx-fam__brief{transform:translateY(-4px)}
.fx-fam__chosen{border:1px solid rgba(246,248,253,0.15);background:rgba(246,248,253,0.05);transition:border-color 0.3s,background 0.3s,color 0.3s}
.fx-fam__chosen-dot{transition:transform 0.35s cubic-bezier(0.2,1.6,0.4,1),background 0.3s}
.fx-fam.is-picked .fx-fam__chosen{border-color:rgba(126,242,198,0.48);background:rgba(126,242,198,0.09);color:#EFFBF7}
.fx-fam.is-picked .fx-fam__chosen-dot{transform:scale(1.35);background:#7EF2C6}
.fx-fam__action{filter:blur(7px);transform:translateY(24px) scale(0.55) rotate(-12deg);transform-origin:right bottom;pointer-events:none;transition:opacity 0.22s ease,filter 0.3s ease,transform 0.5s cubic-bezier(0.18,1.45,0.32,1)}
.fx-fam.is-open .fx-fam__action{opacity:1;pointer-events:auto;filter:blur(0);transform:translateY(0) scale(1) rotate(0deg)}
.fx-fam__action--1{transition-delay:0.04s}.fx-fam__action--2{transition-delay:0.08s}.fx-fam__action--3{transition-delay:0.12s}.fx-fam__action--4{transition-delay:0.16s}
.fx-fam__action-label{transition:transform 0.32s cubic-bezier(0.2,1.5,0.4,1),border-color 0.25s,color 0.25s,background 0.25s}
.fx-fam__action-btn{transition:transform 0.34s cubic-bezier(0.2,1.55,0.4,1),background 0.28s,border-color 0.28s,color 0.28s,box-shadow 0.28s;box-shadow:inset 0 1px 0 rgba(255,255,255,0.26),0 10px 20px rgba(0,0,0,0.36);backdrop-filter:blur(14px)}
.fx-fam__action:hover .fx-fam__action-label,.fx-fam__action:focus-visible .fx-fam__action-label{transform:translateX(-4px);border-color:rgba(126,242,198,0.55);color:#FFFFFF;background:rgba(21,37,42,0.94)}
.fx-fam__action:hover .fx-fam__action-btn,.fx-fam__action:focus-visible .fx-fam__action-btn{transform:scale(1.12) rotate(-6deg);border-color:rgba(126,242,198,0.72);color:#07131A;background:linear-gradient(135deg,#7EF2C6,#67D4FF);box-shadow:0 0 24px rgba(126,242,198,0.36),0 10px 20px rgba(0,0,0,0.3)}
.fx-fam__action:active .fx-fam__action-btn{transform:scale(0.94)}
.fx-fam__action:focus-visible .fx-fam__action-label{box-shadow:0 0 0 2px #67D4FF,0 8px 18px rgba(0,0,0,0.3)}
.fx-fam__action.is-on .fx-fam__action-btn{color:#07131A;background:linear-gradient(135deg,#7EF2C6,#67D4FF);border-color:transparent;box-shadow:0 0 20px rgba(126,242,198,0.32)}
.fx-fam__fab{transition:transform 0.46s cubic-bezier(0.18,1.6,0.34,1),box-shadow 0.36s,border-color 0.3s;box-shadow:inset 0 2px 0 rgba(255,255,255,0.72),inset 0 -7px 12px rgba(8,36,62,0.46),0 16px 30px rgba(0,0,0,0.46),0 0 30px rgba(126,242,198,0.22)}
.fx-fam__fab:hover{transform:translateY(-3px) scale(1.07) rotate(4deg);box-shadow:inset 0 2px 0 rgba(255,255,255,0.8),inset 0 -7px 12px rgba(8,36,62,0.4),0 20px 36px rgba(0,0,0,0.5),0 0 38px rgba(126,242,198,0.38)}
.fx-fam__fab:active{transform:scale(0.94)}
.fx-fam__fab:focus-visible{box-shadow:0 0 0 3px #67D4FF,0 0 0 7px rgba(103,212,255,0.24),0 16px 30px rgba(0,0,0,0.46)}
.fx-fam__plus{transition:transform 0.52s cubic-bezier(0.18,1.7,0.34,1)}
.fx-fam.is-open .fx-fam__plus{transform:rotate(135deg) scale(0.94)}
.fx-fam__burst.is-pop{animation:fx-fam-burst 0.65s cubic-bezier(0.2,0.75,0.3,1)}
@keyframes fx-fam-burst{0%{opacity:0.9;transform:scale(0.8)}100%{opacity:0;transform:scale(2.4)}}
@container (max-width:430px){.fx-fam__action--1{bottom:88px}.fx-fam__action--2{bottom:138px}.fx-fam__action--3{bottom:188px}.fx-fam__action--4{bottom:238px}}
@media (prefers-reduced-motion:reduce){.fx-fam__action,.fx-fam__action-label,.fx-fam__action-btn,.fx-fam__fab,.fx-fam__plus,.fx-fam__brief{transition-duration:0.01ms !important}.fx-fam__burst.is-pop{animation:none}}
`;

function setup(root) {
  const dock = root.querySelector('[data-dock]');
  const fab = root.querySelector('[data-fab]');
  const menu = root.querySelector('[data-menu]');
  const actions = Array.from(root.querySelectorAll('[data-action]'));
  const burst = root.querySelector('[data-burst]');
  const read = root.querySelector('[data-read]');
  const title = root.querySelector('[data-title]');
  const copy = root.querySelector('[data-copy]');
  const chosenText = root.querySelector('[data-chosen-text]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const details = {
    Share: { title: 'Share the cut.', copy: 'A private link lands on the clipboard with review access baked in.' },
    Save: { title: 'Saved to library.', copy: 'The component is bookmarked with its spring curve intact for later.' },
    Upload: { title: 'Upload queued.', copy: 'Your file joins the tray and starts processing in the background.' },
    'New note': { title: 'Fresh note open.', copy: 'A blank studio note is pinned beside the canvas, ready for feedback.' }
  };

  let open = false;
  let picked = '';

  function paint() {
    root.classList.toggle('is-open', open);
    fab.setAttribute('aria-expanded', open ? 'true' : 'false');
    fab.setAttribute('aria-label', open ? 'Close quick actions' : 'Open quick actions');
    read.textContent = open ? 'OPEN · ' + actions.length + ' ACTIONS' : (picked ? 'PICKED · ' + picked.toUpperCase() : 'CLOSED · 4 ACTIONS');
    actions.forEach((action) => {
      action.setAttribute('tabindex', open ? '0' : '-1');
      action.classList.toggle('is-on', action.dataset.action === picked);
    });
  }

  function setOpen(next, focusTarget) {
    open = next;
    paint();
    if (open && focusTarget) {
      window.setTimeout(() => {
        const target = actions.find((a) => a.dataset.action === focusTarget) || actions[actions.length - 1];
        if (target) target.focus({ preventScroll: true });
      }, reduce ? 0 : 50);
    }
  }

  function pop() {
    burst.classList.remove('is-pop');
    void burst.offsetWidth;
    burst.classList.add('is-pop');
  }

  function onFab() {
    setOpen(!open, open ? '' : '');
    pop();
  }

  function onAction(event) {
    const action = event.currentTarget;
    picked = action.dataset.action;
    const data = details[picked] || { title: picked, copy: '' };
    title.textContent = data.title;
    copy.textContent = data.copy;
    chosenText.textContent = 'Picked · ' + picked;
    root.classList.add('is-picked');
    setOpen(false, '');
    fab.focus({ preventScroll: true });
  }

  function onKeydown(event) {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false, '');
      fab.focus({ preventScroll: true });
      return;
    }
    if (!open) {
      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault();
        setOpen(true, event.key === 'ArrowUp' ? actions[actions.length - 1].dataset.action : actions[0].dataset.action);
      }
      return;
    }
    const idx = actions.indexOf(document.activeElement);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const next = actions[(Math.max(0, idx) + step + actions.length) % actions.length];
      next.focus({ preventScroll: true });
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const target = event.key === 'Home' ? actions[0] : actions[actions.length - 1];
      target.focus({ preventScroll: true });
    } else if (event.key === 'Tab') {
      window.setTimeout(() => setOpen(false, ''), 0);
    }
  }

  function onDocPointer(event) {
    if (!open) return;
    if (dock.contains(event.target)) return;
    setOpen(false, '');
  }

  fab.addEventListener('click', onFab);
  actions.forEach((action) => action.addEventListener('click', onAction));
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('pointerdown', onDocPointer);
  paint();

  return () => {
    fab.removeEventListener('click', onFab);
    actions.forEach((action) => action.removeEventListener('click', onAction));
    document.removeEventListener('keydown', onKeydown);
    document.removeEventListener('pointerdown', onDocPointer);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-fam',
  componentName: 'FloatingActionMenu'
});

export const mount = component.mount;
export const code = component.code;
export default component;
