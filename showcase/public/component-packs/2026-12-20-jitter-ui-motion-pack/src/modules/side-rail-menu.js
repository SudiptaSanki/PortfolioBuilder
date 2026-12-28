import { define } from '../_kit.js';

/* 05 — Side rail menu
   A glass navigation rail that collapses from icon + label to icons only with a
   spring width, shows focus-safe tooltips when tight, and swaps the workspace card. */

export const meta = {
  slug: 'side-rail-menu',
  name: 'Side rail menu',
  group: 'Liquid Glass & Navigation',
  blurb: 'A collapsible glass side rail that springs between icon-and-label and icon-only widths, reveals tooltips on hover and focus when tight, and swaps a live workspace panel.',
  hint: 'toggle the rail · hover or focus icons for tooltips · arrow keys walk items'
};

const html = `
<div class="fx-srm__inner" data-root>
  <div class="fx-srm__wash" aria-hidden="true"></div>
  <div class="fx-srm__rig">
    <nav class="fx-srm__rail" aria-label="Workspace" data-rail>
      <div class="fx-srm__head">
        <span class="fx-srm__brand" aria-hidden="true"><i></i><i></i></span>
        <span class="fx-srm__brandname">Lilt <em>/</em> Studio</span>
        <button class="fx-srm__toggle" type="button" aria-expanded="true" aria-label="Collapse side rail" data-toggle>
          <svg viewBox="0 0 18 18" width="15" height="15" fill="none" aria-hidden="true">
            <path d="M11.2 4.2 6.4 9l4.8 4.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>

      <div class="fx-srm__list" role="list">
        <button class="fx-srm__item is-active" type="button" data-item="0" data-tip="Home" aria-current="page">
          <span class="fx-srm__icon" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M3.6 9.2 10 3.8l6.4 5.4v6.2c0 .7-.5 1.2-1.2 1.2H4.8c-.7 0-1.2-.5-1.2-1.2V9.2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.2 16.6v-4.4h3.6v4.4" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></span>
          <span class="fx-srm__label">Home</span>
          <span class="fx-srm__pip" aria-hidden="true"></span>
        </button>
        <button class="fx-srm__item" type="button" data-item="1" data-tip="Search">
          <span class="fx-srm__icon" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><circle cx="8.7" cy="8.7" r="5.2" stroke="currentColor" stroke-width="1.6"/><path d="m12.7 12.7 3.9 3.9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>
          <span class="fx-srm__label">Search</span>
          <span class="fx-srm__pip" aria-hidden="true"></span>
        </button>
        <button class="fx-srm__item" type="button" data-item="2" data-tip="Library">
          <span class="fx-srm__icon" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><rect x="3.4" y="4" width="4.2" height="12" rx="1.2" stroke="currentColor" stroke-width="1.6"/><rect x="9.2" y="4" width="4.2" height="12" rx="1.2" stroke="currentColor" stroke-width="1.6"/><path d="m14.9 5.3 2.2 10.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>
          <span class="fx-srm__label">Library</span>
          <span class="fx-srm__pip" aria-hidden="true"></span>
        </button>
        <button class="fx-srm__item" type="button" data-item="3" data-tip="Insights">
          <span class="fx-srm__icon" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M4 15.6V10M8.2 15.6V6.8M12.4 15.6V8.8M16.6 15.6V4.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
          <span class="fx-srm__label">Insights</span>
          <span class="fx-srm__pip" aria-hidden="true"></span>
        </button>
        <button class="fx-srm__item" type="button" data-item="4" data-tip="Settings">
          <span class="fx-srm__icon" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><circle cx="10" cy="10" r="2.6" stroke="currentColor" stroke-width="1.6"/><path d="M10 2.8v2M10 15.2v2M2.8 10h2M15.2 10h2M4.9 4.9l1.4 1.4M13.7 13.7l1.4 1.4M15.1 4.9l-1.4 1.4M6.3 13.7l-1.4 1.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>
          <span class="fx-srm__label">Settings</span>
          <span class="fx-srm__pip" aria-hidden="true"></span>
        </button>
      </div>

      <button class="fx-srm__profile" type="button" data-tip="Muse · Studio plan">
        <span class="fx-srm__avatar" aria-hidden="true">M</span>
        <span class="fx-srm__who"><b>Muse</b><i>Studio plan</i></span>
      </button>
    </nav>

    <section class="fx-srm__panel" aria-live="polite">
      <div class="fx-srm__panel-top">
        <span class="fx-srm__kicker" data-kicker>WORKSPACE · 01</span>
        <span class="fx-srm__state" data-state>RAIL OPEN</span>
      </div>
      <div class="fx-srm__body" data-body>
        <h3 class="fx-srm__title" data-title>Good evening, Muse.</h3>
        <p class="fx-srm__copy" data-copy>Your motion library is tidy. Three drafts are waiting for a final pass before handoff.</p>
        <div class="fx-srm__stats">
          <div class="fx-srm__stat"><span data-statlabel>DRAFTS READY</span><b data-stat1>03</b></div>
          <div class="fx-srm__stat"><span data-statlabel2>SPRING PRESETS</span><b data-stat2>12</b></div>
        </div>
      </div>
      <div class="fx-srm__bar" aria-hidden="true"><i data-progress></i></div>
    </section>
  </div>
</div>
`;

const css = `
.fx-srm{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#090C14;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-srm,.fx-srm *,.fx-srm *::before,.fx-srm *::after{box-sizing:border-box}
.fx-srm__inner{position:absolute;inset:0;padding:18px}
.fx-srm__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(60% 62% at 14% 18%,rgba(103,212,255,.15),transparent 68%),radial-gradient(64% 64% at 86% 82%,rgba(126,242,198,.13),transparent 68%),radial-gradient(42% 48% at 56% 48%,rgba(183,164,255,.08),transparent 72%)}
.fx-srm__wash::after{content:"";position:absolute;inset:0;opacity:.22;background-image:radial-gradient(rgba(246,248,253,.18) 1px,transparent 1px);background-size:24px 24px;mask-image:radial-gradient(72% 72% at 52% 50%,#000,transparent 80%)}
.fx-srm__rig{position:relative;z-index:2;display:flex;gap:10px;width:100%;height:100%}

.fx-srm__rail{position:relative;z-index:4;flex:none;width:min(58cqw,208px);border-radius:24px;padding:11px 9px;display:flex;flex-direction:column;overflow:visible;
  border:1px solid rgba(246,248,253,.16);background:linear-gradient(165deg,rgba(26,35,57,.86),rgba(12,17,31,.92));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 20px 40px rgba(0,0,0,.38);backdrop-filter:blur(20px) saturate(150%);-webkit-backdrop-filter:blur(20px) saturate(150%);
  transition:width .58s cubic-bezier(.18,1.34,.3,1),padding .45s cubic-bezier(.18,1.25,.3,1),background .35s}
.fx-srm.is-collapsed .fx-srm__rail{width:66px;padding:11px 8px}
.fx-srm__rail:hover{border-color:rgba(126,242,198,.3)}
.fx-srm__head{display:flex;align-items:center;gap:8px;padding:2px 3px 10px 4px;min-height:42px}
.fx-srm__brand{position:relative;width:26px;height:26px;flex:none;border-radius:9px;background:linear-gradient(135deg,#7EF2C6,#67D4FF 55%,#B7A4FF);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 8px 16px rgba(0,0,0,.3)}
.fx-srm__brand i{position:absolute;left:7px;top:12px;width:12px;height:2.5px;border-radius:99px;background:#07131A}
.fx-srm__brand i:last-child{transform:rotate(90deg)}
.fx-srm__brandname{font-size:13px;font-weight:600;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;opacity:1;max-width:100px;
  transition:opacity .24s,max-width .42s cubic-bezier(.18,1.2,.3,1),transform .32s}
.fx-srm__brandname em{color:#6F7B96;font-style:normal;font-weight:400}
.fx-srm.is-collapsed .fx-srm__brandname{opacity:0;max-width:0;transform:translateX(-6px);pointer-events:none}
.fx-srm__toggle{margin-left:auto;flex:none;width:28px;height:28px;display:grid;place-items:center;appearance:none;border:1px solid rgba(246,248,253,.14);background:rgba(246,248,253,.05);color:#AAB4C9;border-radius:9px;cursor:pointer;outline:none;
  transition:transform .42s cubic-bezier(.18,1.55,.34,1),background .25s,color .25s,border-color .25s}
.fx-srm__toggle:hover{background:rgba(126,242,198,.13);color:#F6F8FD;border-color:rgba(126,242,198,.45);transform:scale(1.08)}
.fx-srm__toggle:active{transform:scale(.93)}
.fx-srm__toggle:focus-visible{box-shadow:0 0 0 2px #67D4FF,0 0 0 5px rgba(103,212,255,.2)}
.fx-srm.is-collapsed .fx-srm__toggle{transform:rotate(180deg)}
.fx-srm.is-collapsed .fx-srm__toggle:hover{transform:rotate(180deg) scale(1.08)}

.fx-srm__list{display:flex;flex-direction:column;gap:3px;flex:1;min-height:0}
.fx-srm__item{position:relative;display:flex;align-items:center;gap:10px;width:100%;height:40px;flex:none;appearance:none;border:1px solid transparent;background:transparent;color:#9AA5BD;border-radius:12px;padding:0 10px;cursor:pointer;outline:none;text-align:left;
  transition:background .26s,border-color .26s,color .26s,transform .34s cubic-bezier(.2,1.5,.4,1)}
.fx-srm__icon{display:grid;place-items:center;width:18px;height:18px;flex:none;transition:transform .36s cubic-bezier(.2,1.6,.4,1),color .25s}
.fx-srm__label{font:500 12px 'Switzer',system-ui,sans-serif;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;opacity:1;max-width:110px;transform:translateX(0);
  transition:opacity .22s,max-width .45s cubic-bezier(.18,1.25,.3,1),transform .35s cubic-bezier(.18,1.25,.3,1)}
.fx-srm__pip{margin-left:auto;width:5px;height:5px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 9px rgba(126,242,198,.8);opacity:0;transform:scale(.4);transition:opacity .25s,transform .35s cubic-bezier(.2,1.6,.4,1)}
.fx-srm__item:hover{background:rgba(246,248,253,.07);color:#F6F8FD;border-color:rgba(246,248,253,.1);transform:translateX(2px)}
.fx-srm__item:hover .fx-srm__icon{transform:scale(1.12) rotate(-4deg)}
.fx-srm__item:active{transform:scale(.97)}
.fx-srm__item:focus-visible{box-shadow:0 0 0 2px #67D4FF,0 0 0 5px rgba(103,212,255,.2)}
.fx-srm__item.is-active{color:#F6F8FD;border-color:rgba(126,242,198,.28);background:linear-gradient(135deg,rgba(126,242,198,.17),rgba(103,212,255,.08));box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}
.fx-srm__item.is-active .fx-srm__icon{color:#7EF2C6}
.fx-srm__item.is-active .fx-srm__pip{opacity:1;transform:scale(1)}
.fx-srm__item.is-active:hover{transform:translateX(0)}

.fx-srm.is-collapsed .fx-srm__item{justify-content:center;padding:0;gap:0}
.fx-srm.is-collapsed .fx-srm__label{opacity:0;max-width:0;transform:translateX(-8px);pointer-events:none}
.fx-srm.is-collapsed .fx-srm__pip{position:absolute;right:3px;top:6px;margin:0}
.fx-srm.is-collapsed .fx-srm__item::after,.fx-srm.is-collapsed .fx-srm__profile::after{
  content:attr(data-tip);position:absolute;left:calc(100% + 10px);top:50%;transform:translate(-7px,-50%) scale(.94);transform-origin:left center;
  padding:6px 10px;border-radius:9px;border:1px solid rgba(246,248,253,.18);background:rgba(10,14,24,.94);color:#F6F8FD;white-space:nowrap;
  font:500 11px 'Switzer',system-ui,sans-serif;letter-spacing:-.005em;box-shadow:0 10px 24px rgba(0,0,0,.42);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  opacity:0;pointer-events:none;z-index:20;transition:opacity .2s,transform .34s cubic-bezier(.2,1.55,.4,1)}
.fx-srm.is-collapsed .fx-srm__item:hover::after,.fx-srm.is-collapsed .fx-srm__item:focus-visible::after,
.fx-srm.is-collapsed .fx-srm__profile:hover::after,.fx-srm.is-collapsed .fx-srm__profile:focus-visible::after{opacity:1;transform:translate(0,-50%) scale(1)}

.fx-srm__profile{position:relative;display:flex;align-items:center;gap:9px;width:100%;appearance:none;border:1px solid rgba(246,248,253,.1);background:rgba(246,248,253,.04);border-radius:13px;padding:7px;cursor:pointer;outline:none;color:#F6F8FD;margin-top:8px;
  transition:background .25s,border-color .25s,transform .3s cubic-bezier(.2,1.5,.4,1)}
.fx-srm__profile:hover{background:rgba(246,248,253,.09);border-color:rgba(126,242,198,.35);transform:translateY(-1px)}
.fx-srm__profile:focus-visible{box-shadow:0 0 0 2px #67D4FF,0 0 0 5px rgba(103,212,255,.2)}
.fx-srm__avatar{width:28px;height:28px;flex:none;display:grid;place-items:center;border-radius:50%;background:linear-gradient(135deg,#FFB28F,#FF7E8A 54%,#B7A4FF);color:#1B0B12;font-size:11px;font-weight:700}
.fx-srm__who{display:grid;text-align:left;overflow:hidden;white-space:nowrap;opacity:1;max-width:100px;transition:opacity .22s,max-width .42s cubic-bezier(.18,1.2,.3,1)}
.fx-srm__who b{font-size:11px;font-weight:600;line-height:1.2}
.fx-srm__who i{font-style:normal;font-size:9px;color:#8E99B2}
.fx-srm.is-collapsed .fx-srm__profile{justify-content:center;padding:7px 0}
.fx-srm.is-collapsed .fx-srm__who{opacity:0;max-width:0}

.fx-srm__panel{position:relative;flex:1;min-width:0;border-radius:24px;padding:22px 22px 20px;overflow:hidden;display:flex;flex-direction:column;
  border:1px solid rgba(246,248,253,.13);background:linear-gradient(155deg,rgba(23,31,51,.78),rgba(10,14,26,.9));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.11),0 20px 40px rgba(0,0,0,.34);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);
  transition:border-color .35s,box-shadow .35s}
.fx-srm__panel:hover{border-color:rgba(246,248,253,.23);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 22px 44px rgba(0,0,0,.4)}
.fx-srm__panel-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:22px}
.fx-srm__kicker{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#67D4FF}
.fx-srm__state{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#7EF2C6;text-align:right}
.fx-srm__body{flex:1;min-width:0}
.fx-srm__body.is-swap{animation:fx-srm-swap .5s cubic-bezier(.2,1.15,.3,1)}
.fx-srm__title{margin:0 0 10px;font-size:clamp(22px,4.5cqw,31px);line-height:1.02;letter-spacing:-.045em;font-weight:600;color:#F6F8FD}
.fx-srm__copy{margin:0;font-size:12.5px;line-height:1.55;color:#9AA6BE;max-width:34ch}
.fx-srm__stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:22px}
.fx-srm__stat{border:1px solid rgba(246,248,253,.11);background:rgba(246,248,253,.04);border-radius:13px;padding:10px 11px;display:grid;gap:4px}
.fx-srm__stat span{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:#7E8AA4}
.fx-srm__stat b{font-size:22px;line-height:1;letter-spacing:-.04em;font-weight:600;color:#F6F8FD;font-variant-numeric:tabular-nums}
.fx-srm__bar{height:3px;border-radius:99px;background:rgba(246,248,253,.09);overflow:hidden;margin-top:18px}
.fx-srm__bar i{display:block;height:100%;width:var(--p,64%);border-radius:inherit;background:linear-gradient(90deg,#7EF2C6,#67D4FF,#B7A4FF);box-shadow:0 0 12px rgba(103,212,255,.5);transition:width .7s cubic-bezier(.2,1.15,.3,1)}
@keyframes fx-srm-swap{0%{opacity:.3;transform:translateY(9px);filter:blur(5px)}100%{opacity:1;transform:none;filter:blur(0)}}
@container (max-width:440px){
  .fx-srm__inner{padding:12px}
  .fx-srm__rig{gap:8px}
  .fx-srm__panel{padding:17px 14px 15px;border-radius:20px}
  .fx-srm__panel-top{margin-bottom:16px;flex-direction:column;align-items:flex-start;gap:4px}
  .fx-srm__title{font-size:22px}
  .fx-srm__copy{font-size:11px}
  .fx-srm__stats{grid-template-columns:1fr;margin-top:14px}
  .fx-srm__stat{display:flex;align-items:center;justify-content:space-between;padding:8px 10px}
  .fx-srm__stat b{font-size:18px}
  .fx-srm__rail{width:min(56cqw,180px)}
  .fx-srm.is-collapsed .fx-srm__rail{width:58px}
  .fx-srm__toggle{width:25px;height:25px}
  .fx-srm__brandname{font-size:11.5px}
  .fx-srm__label{font-size:11px}
}
@media (prefers-reduced-motion: reduce){
  .fx-srm__rail,.fx-srm__brandname,.fx-srm__toggle,.fx-srm__item,.fx-srm__icon,.fx-srm__label,.fx-srm__pip,.fx-srm__who,.fx-srm__profile,.fx-srm__panel,.fx-srm__bar i{transition:none !important}
  .fx-srm__body.is-swap{animation:none}
  .fx-srm__item::after,.fx-srm__profile::after{transition:none !important}
}
`;

const twHtml = `
<div class="fx-srm__inner absolute inset-0 p-[18px]" data-root>
  <div class="fx-srm__wash pointer-events-none absolute inset-0 bg-[radial-gradient(60%_62%_at_14%_18%,rgba(103,212,255,0.15),transparent_68%),radial-gradient(64%_64%_at_86%_82%,rgba(126,242,198,0.13),transparent_68%)]" aria-hidden="true"></div>
  <div class="fx-srm__rig relative z-[2] flex h-full w-full gap-2.5">
    <nav class="fx-srm__rail relative z-[4] flex w-[min(58cqw,208px)] flex-none flex-col rounded-3xl border border-white/15 bg-[linear-gradient(165deg,rgba(26,35,57,0.86),rgba(12,17,31,0.92))] p-[11px_9px] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_20px_40px_rgba(0,0,0,0.38)] backdrop-blur-xl" aria-label="Workspace" data-rail>
      <div class="flex min-h-[42px] items-center gap-2 px-1 pb-2.5 pl-1 pt-0.5">
        <span class="relative size-[26px] flex-none rounded-[9px] bg-[linear-gradient(135deg,#7EF2C6,#67D4FF_55%,#B7A4FF)] shadow-[0_8px_16px_rgba(0,0,0,0.3)]" aria-hidden="true"><i class="absolute left-[7px] top-3 h-[2.5px] w-3 rounded-full bg-[#07131A]"></i><i class="absolute left-[7px] top-3 h-[2.5px] w-3 rotate-90 rounded-full bg-[#07131A]"></i></span>
        <span class="fx-srm__brandname max-w-[100px] overflow-hidden text-[13px] font-semibold tracking-[-0.02em] whitespace-nowrap">Lilt <em class="font-normal not-italic text-[#6F7B96]">/</em> Studio</span>
        <button class="fx-srm__toggle ml-auto grid size-7 flex-none cursor-pointer appearance-none place-items-center rounded-[9px] border border-white/15 bg-white/5 text-[#AAB4C9] outline-none" type="button" aria-expanded="true" aria-label="Collapse side rail" data-toggle>
          <svg viewBox="0 0 18 18" width="15" height="15" fill="none" aria-hidden="true"><path d="M11.2 4.2 6.4 9l4.8 4.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </button>
      </div>

      <div class="flex min-h-0 flex-1 flex-col gap-[3px]" role="list">
        <button class="fx-srm__item is-active flex h-10 w-full flex-none cursor-pointer appearance-none items-center gap-2.5 rounded-xl border border-transparent bg-transparent px-2.5 text-left text-[#9AA5BD] outline-none" type="button" data-item="0" data-tip="Home" aria-current="page">
          <span class="grid size-[18px] flex-none place-items-center" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M3.6 9.2 10 3.8l6.4 5.4v6.2c0 .7-.5 1.2-1.2 1.2H4.8c-.7 0-1.2-.5-1.2-1.2V9.2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.2 16.6v-4.4h3.6v4.4" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></span>
          <span class="fx-srm__label max-w-[110px] overflow-hidden whitespace-nowrap text-xs font-medium">Home</span>
          <span class="fx-srm__pip ml-auto size-[5px] rounded-full bg-[#7EF2C6] opacity-0" aria-hidden="true"></span>
        </button>
        <button class="fx-srm__item flex h-10 w-full flex-none cursor-pointer appearance-none items-center gap-2.5 rounded-xl border border-transparent bg-transparent px-2.5 text-left text-[#9AA5BD] outline-none" type="button" data-item="1" data-tip="Search">
          <span class="grid size-[18px] flex-none place-items-center" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><circle cx="8.7" cy="8.7" r="5.2" stroke="currentColor" stroke-width="1.6"/><path d="m12.7 12.7 3.9 3.9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>
          <span class="fx-srm__label max-w-[110px] overflow-hidden whitespace-nowrap text-xs font-medium">Search</span>
          <span class="fx-srm__pip ml-auto size-[5px] rounded-full bg-[#7EF2C6] opacity-0" aria-hidden="true"></span>
        </button>
        <button class="fx-srm__item flex h-10 w-full flex-none cursor-pointer appearance-none items-center gap-2.5 rounded-xl border border-transparent bg-transparent px-2.5 text-left text-[#9AA5BD] outline-none" type="button" data-item="2" data-tip="Library">
          <span class="grid size-[18px] flex-none place-items-center" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><rect x="3.4" y="4" width="4.2" height="12" rx="1.2" stroke="currentColor" stroke-width="1.6"/><rect x="9.2" y="4" width="4.2" height="12" rx="1.2" stroke="currentColor" stroke-width="1.6"/><path d="m14.9 5.3 2.2 10.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>
          <span class="fx-srm__label max-w-[110px] overflow-hidden whitespace-nowrap text-xs font-medium">Library</span>
          <span class="fx-srm__pip ml-auto size-[5px] rounded-full bg-[#7EF2C6] opacity-0" aria-hidden="true"></span>
        </button>
        <button class="fx-srm__item flex h-10 w-full flex-none cursor-pointer appearance-none items-center gap-2.5 rounded-xl border border-transparent bg-transparent px-2.5 text-left text-[#9AA5BD] outline-none" type="button" data-item="3" data-tip="Insights">
          <span class="grid size-[18px] flex-none place-items-center" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><path d="M4 15.6V10M8.2 15.6V6.8M12.4 15.6V8.8M16.6 15.6V4.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
          <span class="fx-srm__label max-w-[110px] overflow-hidden whitespace-nowrap text-xs font-medium">Insights</span>
          <span class="fx-srm__pip ml-auto size-[5px] rounded-full bg-[#7EF2C6] opacity-0" aria-hidden="true"></span>
        </button>
        <button class="fx-srm__item flex h-10 w-full flex-none cursor-pointer appearance-none items-center gap-2.5 rounded-xl border border-transparent bg-transparent px-2.5 text-left text-[#9AA5BD] outline-none" type="button" data-item="4" data-tip="Settings">
          <span class="grid size-[18px] flex-none place-items-center" aria-hidden="true"><svg viewBox="0 0 20 20" width="18" height="18" fill="none"><circle cx="10" cy="10" r="2.6" stroke="currentColor" stroke-width="1.6"/><path d="M10 2.8v2M10 15.2v2M2.8 10h2M15.2 10h2M4.9 4.9l1.4 1.4M13.7 13.7l1.4 1.4M15.1 4.5l-1.4 1.4M6.3 13.7l-1.4 1.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>
          <span class="fx-srm__label max-w-[110px] overflow-hidden whitespace-nowrap text-xs font-medium">Settings</span>
          <span class="fx-srm__pip ml-auto size-[5px] rounded-full bg-[#7EF2C6] opacity-0" aria-hidden="true"></span>
        </button>
      </div>

      <button class="fx-srm__profile mt-2 flex w-full cursor-pointer appearance-none items-center gap-2 rounded-[13px] border border-white/10 bg-white/5 p-[7px] text-[#F6F8FD] outline-none" type="button" data-tip="Muse · Studio plan">
        <span class="grid size-7 flex-none place-items-center rounded-full bg-[linear-gradient(135deg,#FFB28F,#FF7E8A_54%,#B7A4FF)] text-[11px] font-bold text-[#1B0B12]" aria-hidden="true">M</span>
        <span class="fx-srm__who grid max-w-[100px] overflow-hidden text-left whitespace-nowrap"><b class="text-[11px] font-semibold leading-tight">Muse</b><i class="text-[9px] not-italic text-[#8E99B2]">Studio plan</i></span>
      </button>
    </nav>

    <section class="fx-srm__panel relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-3xl border border-white/15 bg-[linear-gradient(155deg,rgba(23,31,51,0.78),rgba(10,14,26,0.9))] px-[22px] pb-5 pt-[22px] shadow-[inset_0_1px_0_rgba(255,255,255,0.11),0_20px_40px_rgba(0,0,0,0.34)] backdrop-blur-xl" aria-live="polite">
      <div class="mb-[22px] flex items-center justify-between gap-2">
        <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#67D4FF]" data-kicker>WORKSPACE · 01</span>
        <span class="text-right font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em] text-[#7EF2C6]" data-state>RAIL OPEN</span>
      </div>
      <div class="min-w-0 flex-1" data-body>
        <h3 class="mb-2.5 mt-0 text-[clamp(22px,4.5cqw,31px)] font-semibold leading-none tracking-[-0.045em] text-[#F6F8FD]" data-title>Good evening, Muse.</h3>
        <p class="m-0 max-w-[34ch] text-[12.5px] leading-relaxed text-[#9AA6BE]" data-copy>Your motion library is tidy. Three drafts are waiting for a final pass before handoff.</p>
        <div class="mt-[22px] grid grid-cols-2 gap-2">
          <div class="grid gap-1 rounded-[13px] border border-white/10 bg-white/5 px-2.5 py-2"><span class="font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-[#7E8AA4]" data-statlabel>DRAFTS READY</span><b class="text-[22px] font-semibold leading-none tracking-[-0.04em] text-[#F6F8FD]" data-stat1>03</b></div>
          <div class="grid gap-1 rounded-[13px] border border-white/10 bg-white/5 px-2.5 py-2"><span class="font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-[#7E8AA4]" data-statlabel2>SPRING PRESETS</span><b class="text-[22px] font-semibold leading-none tracking-[-0.04em] text-[#F6F8FD]" data-stat2>12</b></div>
        </div>
      </div>
      <div class="mt-4 h-[3px] overflow-hidden rounded-full bg-white/10" aria-hidden="true"><i class="block h-full w-[var(--p,64%)] rounded-full bg-[linear-gradient(90deg,#7EF2C6,#67D4FF,#B7A4FF)]" data-progress></i></div>
    </section>
  </div>
</div>
`;

const twCss = `
.fx-srm__rail{transition:width 0.58s cubic-bezier(0.18,1.34,0.3,1),padding 0.45s cubic-bezier(0.18,1.25,0.3,1),background 0.35s;box-shadow:inset 0 1px 0 rgba(255,255,255,0.14),0 20px 40px rgba(0,0,0,0.38);backdrop-filter:blur(20px) saturate(150%);-webkit-backdrop-filter:blur(20px) saturate(150%)}
.fx-srm.is-collapsed .fx-srm__rail{width:66px;padding:11px 8px}
.fx-srm__rail:hover{border-color:rgba(126,242,198,0.3)}
.fx-srm__brandname{transition:opacity 0.24s,max-width 0.42s cubic-bezier(0.18,1.2,0.3,1),transform 0.32s}
.fx-srm.is-collapsed .fx-srm__brandname{opacity:0;max-width:0;transform:translateX(-6px);pointer-events:none}
.fx-srm__toggle{transition:transform 0.42s cubic-bezier(0.18,1.55,0.34,1),background 0.25s,color 0.25s,border-color 0.25s}
.fx-srm__toggle:hover{background:rgba(126,242,198,0.13);color:#F6F8FD;border-color:rgba(126,242,198,0.45);transform:scale(1.08)}
.fx-srm__toggle:active{transform:scale(0.93)}
.fx-srm__toggle:focus-visible{box-shadow:0 0 0 2px #67D4FF,0 0 0 5px rgba(103,212,255,0.2)}
.fx-srm.is-collapsed .fx-srm__toggle{transform:rotate(180deg)}
.fx-srm.is-collapsed .fx-srm__toggle:hover{transform:rotate(180deg) scale(1.08)}
.fx-srm__item{transition:background 0.26s,border-color 0.26s,color 0.26s,transform 0.34s cubic-bezier(0.2,1.5,0.4,1)}
.fx-srm__icon{transition:transform 0.36s cubic-bezier(0.2,1.6,0.4,1),color 0.25s}
.fx-srm__label{transition:opacity 0.22s,max-width 0.45s cubic-bezier(0.18,1.25,0.3,1),transform 0.35s cubic-bezier(0.18,1.25,0.3,1)}
.fx-srm__pip{transition:opacity 0.25s,transform 0.35s cubic-bezier(0.2,1.6,0.4,1)}
.fx-srm__item:hover{background:rgba(246,248,253,0.07);color:#F6F8FD;border-color:rgba(246,248,253,0.1);transform:translateX(2px)}
.fx-srm__item:hover .fx-srm__icon{transform:scale(1.12) rotate(-4deg)}
.fx-srm__item:active{transform:scale(0.97)}
.fx-srm__item:focus-visible{box-shadow:0 0 0 2px #67D4FF,0 0 0 5px rgba(103,212,255,0.2)}
.fx-srm__item.is-active{color:#F6F8FD;border-color:rgba(126,242,198,0.28);background:linear-gradient(135deg,rgba(126,242,198,0.17),rgba(103,212,255,0.08))}
.fx-srm__item.is-active .fx-srm__pip{opacity:1;transform:scale(1)}
.fx-srm.is-collapsed .fx-srm__item{justify-content:center;padding:0;gap:0}
.fx-srm.is-collapsed .fx-srm__label{opacity:0;max-width:0;transform:translateX(-8px);pointer-events:none}
.fx-srm.is-collapsed .fx-srm__pip{position:absolute;right:3px;top:6px;margin:0}
.fx-srm.is-collapsed .fx-srm__item::after,.fx-srm.is-collapsed .fx-srm__profile::after{content:attr(data-tip);position:absolute;left:calc(100% + 10px);top:50%;transform:translate(-7px,-50%) scale(0.94);padding:6px 10px;border-radius:9px;border:1px solid rgba(246,248,253,0.18);background:rgba(10,14,24,0.94);color:#F6F8FD;white-space:nowrap;font-family:Switzer,system-ui,sans-serif;font-weight:500;font-size:11px;box-shadow:0 10px 24px rgba(0,0,0,0.42);opacity:0;pointer-events:none;z-index:20;transition:opacity 0.2s,transform 0.34s cubic-bezier(0.2,1.55,0.4,1)}
.fx-srm.is-collapsed .fx-srm__item:hover::after,.fx-srm.is-collapsed .fx-srm__item:focus-visible::after,.fx-srm.is-collapsed .fx-srm__profile:hover::after,.fx-srm.is-collapsed .fx-srm__profile:focus-visible::after{opacity:1;transform:translate(0,-50%) scale(1)}
.fx-srm__profile{transition:background 0.25s,border-color 0.25s,transform 0.3s cubic-bezier(0.2,1.5,0.4,1)}
.fx-srm__profile:hover{background:rgba(246,248,253,0.09);border-color:rgba(126,242,198,0.35);transform:translateY(-1px)}
.fx-srm__profile:focus-visible{box-shadow:0 0 0 2px #67D4FF,0 0 0 5px rgba(103,212,255,0.2)}
.fx-srm__who{transition:opacity 0.22s,max-width 0.42s cubic-bezier(0.18,1.2,0.3,1)}
.fx-srm.is-collapsed .fx-srm__profile{justify-content:center;padding:7px 0}
.fx-srm.is-collapsed .fx-srm__who{opacity:0;max-width:0}
.fx-srm__panel{transition:border-color 0.35s,box-shadow 0.35s;box-shadow:inset 0 1px 0 rgba(255,255,255,0.11),0 20px 40px rgba(0,0,0,0.34);backdrop-filter:blur(18px)}
.fx-srm__panel:hover{border-color:rgba(246,248,253,0.23);box-shadow:inset 0 1px 0 rgba(255,255,255,0.15),0 22px 44px rgba(0,0,0,0.4)}
.fx-srm__body.is-swap{animation:fx-srm-swap 0.5s cubic-bezier(0.2,1.15,0.3,1)}
@keyframes fx-srm-swap{0%{opacity:0.3;transform:translateY(9px);filter:blur(5px)}100%{opacity:1;transform:none;filter:blur(0)}}
.fx-srm__bar i{transition:width 0.7s cubic-bezier(0.2,1.15,0.3,1)}
@media (prefers-reduced-motion:reduce){.fx-srm__rail,.fx-srm__brandname,.fx-srm__toggle,.fx-srm__item,.fx-srm__icon,.fx-srm__label,.fx-srm__pip,.fx-srm__who,.fx-srm__profile,.fx-srm__panel,.fx-srm__bar i{transition:none !important}.fx-srm__body.is-swap{animation:none}}
`;

function setup(root) {
  const toggle = root.querySelector('[data-toggle]');
  const state = root.querySelector('[data-state]');
  const body = root.querySelector('[data-body]');
  const kicker = root.querySelector('[data-kicker]');
  const title = root.querySelector('[data-title]');
  const copy = root.querySelector('[data-copy]');
  const statLabel = root.querySelector('[data-statlabel]');
  const statLabel2 = root.querySelector('[data-statlabel2]');
  const stat1 = root.querySelector('[data-stat1]');
  const stat2 = root.querySelector('[data-stat2]');
  const progress = root.querySelector('[data-progress]');
  const items = Array.from(root.querySelectorAll('[data-item]'));
  const profile = root.querySelector('.fx-srm__profile');
  const rail = root.querySelector('[data-rail]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const sections = [
    { kicker: 'WORKSPACE · 01', title: 'Good evening, Muse.', copy: 'Your motion library is tidy. Three drafts are waiting for a final pass before handoff.', l1: 'DRAFTS READY', n1: '03', l2: 'SPRING PRESETS', n2: '12', p: '64%' },
    { kicker: 'WORKSPACE · 02', title: 'Find anything fast.', copy: 'Search across components, snippets and saved scenes by name, family or motion feel.', l1: 'SAVED SEARCHES', n1: '06', l2: 'INDEXED FILES', n2: '48', p: '82%' },
    { kicker: 'WORKSPACE · 03', title: 'A shelf that stays warm.', copy: 'Every component keeps its source, all three stacks and the curve that makes it move.', l1: 'COLLECTIONS', n1: '09', l2: 'LIVE PREVIEWS', n2: '24', p: '74%' },
    { kicker: 'WORKSPACE · 04', title: 'Watch the rhythm land.', copy: 'Compare hover and focus deltas, frame by frame, to see where the energy really goes.', l1: 'SESSIONS LOGGED', n1: '18', l2: 'AVG. DELTA', n2: '2.4%', p: '52%' },
    { kicker: 'WORKSPACE · 05', title: 'Tune the studio once.', copy: 'Motion distance, spring character and focus rings live in one tidy panel.', l1: 'PROFILES', n1: '04', l2: 'TOKENS MATCHED', n2: '32', p: '40%' }
  ];

  let collapsed = false;
  let active = 0;

  function paintState() {
    root.classList.toggle('is-collapsed', collapsed);
    toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    toggle.setAttribute('aria-label', collapsed ? 'Expand side rail' : 'Collapse side rail');
    state.textContent = collapsed ? 'RAIL TIGHT' : 'RAIL OPEN';
  }

  function paintSection() {
    const data = sections[active];
    kicker.textContent = data.kicker;
    title.textContent = data.title;
    copy.textContent = data.copy;
    statLabel.textContent = data.l1;
    stat1.textContent = data.n1;
    statLabel2.textContent = data.l2;
    stat2.textContent = data.n2;
    progress.style.width = data.p;
    items.forEach((item, i) => {
      const isActive = i === active;
      item.classList.toggle('is-active', isActive);
      if (isActive) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
    body.classList.remove('is-swap');
    void body.offsetWidth;
    if (!reduce) body.classList.add('is-swap');
  }

  function onToggle() {
    collapsed = !collapsed;
    paintState();
  }

  function onItem(event) {
    active = Number(event.currentTarget.dataset.item);
    paintSection();
  }

  function onKey(event) {
    if (!items.includes(document.activeElement)) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const i = items.indexOf(document.activeElement);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const next = items[(i + step + items.length) % items.length];
      next.focus({ preventScroll: true });
      active = Number(next.dataset.item);
      paintSection();
    } else if (event.key === 'Escape' && !collapsed) {
      event.preventDefault();
      collapsed = true;
      paintState();
      toggle.focus({ preventScroll: true });
    }
  }

  toggle.addEventListener('click', onToggle);
  items.forEach((item) => item.addEventListener('click', onItem));
  rail.addEventListener('keydown', onKey);
  paintState();
  paintSection();

  return () => {
    toggle.removeEventListener('click', onToggle);
    items.forEach((item) => item.removeEventListener('click', onItem));
    rail.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-srm',
  componentName: 'SideRailMenu'
});

export const mount = component.mount;
export const code = component.code;
export default component;
