import { define } from '../_kit.js';

/* 01 — Animated search bar reveal
   A compact liquid-glass pill opens into a wide search field, types a rotating
   prompt while idle, then filters six quick chips as you type. */

export const meta = {
  slug: 'animated-search-bar-reveal',
  name: 'Animated search bar reveal',
  group: 'Liquid Glass & Navigation',
  blurb: 'A compact glass pill springs open into a full search field with a typewriter prompt, a clear key and instant filter chips that narrow as you type.',
  hint: 'click or press / to open · type to filter chips · Esc closes'
};

const html = `
<div class="fx-asb__inner" data-root>
  <div class="fx-asb__halo" aria-hidden="true"></div>
  <div class="fx-asb__top">
    <span class="fx-asb__tag"><i aria-hidden="true"></i>QUICK FIND</span>
    <span class="fx-asb__state" data-state>CLOSED</span>
  </div>

  <div class="fx-asb__bar" data-bar>
    <button class="fx-asb__trigger" type="button" data-trigger aria-label="Open search" aria-expanded="false">
      <span class="fx-asb__icon" aria-hidden="true">
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
          <circle cx="8.8" cy="8.8" r="5.4" stroke="currentColor" stroke-width="1.7" />
          <path d="M12.8 12.8 17 17" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
        </svg>
      </span>
      <span class="fx-asb__placeholder" data-placeholder>Search the motion library</span>
      <kbd class="fx-asb__kbd">/</kbd>
    </button>

    <div class="fx-asb__field">
      <span class="fx-asb__icon fx-asb__icon--in" aria-hidden="true">
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
          <circle cx="8.8" cy="8.8" r="5.4" stroke="currentColor" stroke-width="1.7" />
          <path d="M12.8 12.8 17 17" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
        </svg>
      </span>
      <input class="fx-asb__input" data-input type="search" placeholder="Type to filter…" aria-label="Search motion components" autocomplete="off" spellcheck="false" />
      <button class="fx-asb__clear" type="button" data-clear aria-label="Clear search">×</button>
      <button class="fx-asb__close" type="button" data-close aria-label="Close search">Esc</button>
    </div>
  </div>

  <p class="fx-asb__typing" data-typing aria-live="polite">Type to filter the six presets below</p>

  <div class="fx-asb__chips" data-chips role="group" aria-label="Filter presets">
    <button class="fx-asb__chip" type="button" data-chip="Glass toggle">Glass toggle</button>
    <button class="fx-asb__chip" type="button" data-chip="Prompt button">Prompt button</button>
    <button class="fx-asb__chip" type="button" data-chip="Progress ring">Progress ring</button>
    <button class="fx-asb__chip" type="button" data-chip="News stack">News stack</button>
    <button class="fx-asb__chip" type="button" data-chip="Emoji burst">Emoji burst</button>
    <button class="fx-asb__chip" type="button" data-chip="Vault pay">Vault pay</button>
  </div>

  <div class="fx-asb__result" aria-live="polite">
    <span class="fx-asb__count" data-count>6 presets</span>
    <span class="fx-asb__dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="fx-asb__pick" data-pick>Nothing selected yet</span>
  </div>
</div>
`;

const css = `
.fx-asb{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(90% 75% at 50% 34%,#1C2740 0%,#0E1321 54%,#090C15 100%);
  color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-asb,.fx-asb *,.fx-asb *::before,.fx-asb *::after{box-sizing:border-box}
.fx-asb__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:46px 22px 22px}
.fx-asb__halo{position:absolute;left:50%;top:38%;width:76%;height:46%;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;
  background:radial-gradient(closest-side,rgba(126,242,198,.16),rgba(103,212,255,.08) 48%,transparent 74%);filter:blur(8px)}
.fx-asb__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:3;pointer-events:none}
.fx-asb__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-asb__tag i{width:5px;height:5px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 10px #7EF2C6}
.fx-asb__state{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#67D4FF}

.fx-asb__bar{position:relative;width:min(100% - 36px,330px);height:58px;border-radius:29px;z-index:2;
  transition:width .62s cubic-bezier(.2,1.28,.32,1),box-shadow .45s}
.fx-asb.is-open .fx-asb__bar{width:min(100% - 20px,520px)}
.fx-asb__trigger,.fx-asb__field{position:absolute;inset:0;border-radius:inherit;display:flex;align-items:center}
.fx-asb__trigger{appearance:none;border:1px solid rgba(246,248,253,.18);padding:0 14px 0 16px;gap:11px;cursor:pointer;text-align:left;color:#F6F8FD;
  background:linear-gradient(135deg,rgba(255,255,255,.15),rgba(255,255,255,.045) 46%,rgba(126,242,198,.06));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 -1px 0 rgba(255,255,255,.05),0 18px 36px rgba(0,0,0,.34);
  backdrop-filter:blur(18px) saturate(150%);-webkit-backdrop-filter:blur(18px) saturate(150%);
  transition:transform .34s cubic-bezier(.2,1.4,.4,1),border-color .3s,box-shadow .35s,opacity .22s,filter .22s}
.fx-asb__trigger:hover{transform:translateY(-2px) scale(1.012);border-color:rgba(126,242,198,.5);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 22px 44px rgba(0,0,0,.42),0 0 0 1px rgba(126,242,198,.16),0 0 28px rgba(126,242,198,.16)}
.fx-asb__trigger:hover .fx-asb__icon{transform:scale(1.12) rotate(-7deg)}
.fx-asb__trigger:active{transform:translateY(0) scale(.985)}
.fx-asb__trigger:focus-visible{outline:2px solid #7EF2C6;outline-offset:3px}
.fx-asb.is-open .fx-asb__trigger{opacity:0;pointer-events:none;filter:blur(5px);transform:scale(.98)}
.fx-asb__icon{display:grid;place-items:center;flex:none;color:#7EF2C6;transition:transform .35s cubic-bezier(.2,1.5,.4,1)}
.fx-asb__placeholder{font-size:14px;font-weight:500;letter-spacing:-.01em;color:rgba(246,248,253,.72);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.fx-asb__placeholder::after{content:"";display:inline-block;width:1.5px;height:1.05em;margin-left:2px;vertical-align:-2px;background:#7EF2C6;animation:fx-asb-caret 1s steps(2) infinite}
.fx-asb__kbd{margin-left:auto;flex:none;font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;color:#AAB4CB;
  border:1px solid rgba(246,248,253,.2);background:rgba(246,248,253,.07);border-radius:7px;padding:3px 7px;box-shadow:0 1px 0 rgba(255,255,255,.1) inset}

.fx-asb__field{opacity:0;pointer-events:none;filter:blur(6px);transform:scale(.97);padding:0 10px 0 16px;gap:9px;
  border:1px solid rgba(126,242,198,.46);background:linear-gradient(135deg,rgba(24,34,55,.9),rgba(12,17,30,.88));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 20px 48px rgba(0,0,0,.48),0 0 0 4px rgba(126,242,198,.08),0 0 34px rgba(126,242,198,.14);
  backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  transition:opacity .28s .12s,filter .32s .1s,transform .4s cubic-bezier(.2,1.3,.35,1) .08s}
.fx-asb.is-open .fx-asb__field{opacity:1;pointer-events:auto;filter:blur(0);transform:scale(1)}
.fx-asb__icon--in{color:#7EF2C6}
.fx-asb__input{flex:1;min-width:0;height:100%;background:transparent;border:0;outline:0;color:#F6F8FD;font:500 14px 'Switzer',system-ui,sans-serif;letter-spacing:-.01em}
.fx-asb__input::placeholder{color:rgba(246,248,253,.4)}
.fx-asb__input::-webkit-search-cancel-button{display:none}
.fx-asb__clear{appearance:none;border:0;background:rgba(246,248,253,.09);color:#DDE5F5;width:25px;height:25px;border-radius:50%;font-size:16px;line-height:1;cursor:pointer;
  display:grid;place-items:center;transition:background .2s,transform .3s cubic-bezier(.2,1.5,.4,1)}
.fx-asb__clear:hover{background:rgba(255,139,115,.28);transform:rotate(90deg) scale(1.08)}
.fx-asb__close{appearance:none;border:1px solid rgba(246,248,253,.18);background:rgba(246,248,253,.07);color:#AAB4CB;font-family:'Commit Mono',monospace;
  font-size:8px;letter-spacing:.05em;padding:5px 7px;border-radius:7px;cursor:pointer;transition:color .2s,border-color .2s,transform .25s}
.fx-asb__close:hover{color:#F6F8FD;border-color:rgba(246,248,253,.42);transform:translateY(-1px)}
.fx-asb__clear:focus-visible,.fx-asb__close:focus-visible{outline:2px solid #7EF2C6;outline-offset:2px}

.fx-asb__typing{margin:14px 0 0;min-height:17px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#8E99B2;text-align:center;transition:color .3s}
.fx-asb.is-open .fx-asb__typing{color:#A9B7D0}
.fx-asb__chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:12px;max-width:540px;padding:0 12px;
  opacity:0;transform:translateY(12px) scale(.97);filter:blur(5px);pointer-events:none;
  transition:opacity .3s .1s,transform .55s cubic-bezier(.2,1.35,.35,1) .08s,filter .35s .1s}
.fx-asb.is-open .fx-asb__chips{opacity:1;transform:none;filter:blur(0);pointer-events:auto}
.fx-asb__chip{appearance:none;border:1px solid rgba(246,248,253,.15);background:rgba(246,248,253,.06);color:#C5CEE0;border-radius:999px;
  font:500 11px 'Switzer',system-ui,sans-serif;letter-spacing:-.005em;padding:7px 12px;cursor:pointer;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .25s}
.fx-asb__chip:nth-child(1){transition-delay:.02s}.fx-asb__chip:nth-child(2){transition-delay:.05s}.fx-asb__chip:nth-child(3){transition-delay:.08s}
.fx-asb__chip:nth-child(4){transition-delay:.11s}.fx-asb__chip:nth-child(5){transition-delay:.14s}.fx-asb__chip:nth-child(6){transition-delay:.17s}
.fx-asb__chip:hover{transform:translateY(-2px);border-color:rgba(126,242,198,.5);background:rgba(126,242,198,.12);color:#F6F8FD;box-shadow:0 8px 18px rgba(0,0,0,.28)}
.fx-asb__chip:active{transform:scale(.96)}
.fx-asb__chip:focus-visible{outline:2px solid #7EF2C6;outline-offset:2px}
.fx-asb__chip.is-on{background:linear-gradient(135deg,#7EF2C6,#67D4FF);color:#07111A;border-color:transparent;box-shadow:0 8px 22px rgba(103,212,255,.28)}
.fx-asb__chip.is-dim{opacity:.28;filter:saturate(.3)}

.fx-asb__result{display:flex;align-items:center;gap:10px;margin-top:18px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#7D89A3}
.fx-asb__count{color:#7EF2C6}
.fx-asb__dots{display:inline-flex;gap:3px}
.fx-asb__dots i{width:3px;height:3px;border-radius:50%;background:rgba(246,248,253,.28)}
.fx-asb__pick{color:#A8B3C9}
@keyframes fx-asb-caret{0%,45%{opacity:1}50%,100%{opacity:0}}
@container (max-width:400px){
  .fx-asb__inner{padding:44px 14px 18px}
  .fx-asb__bar{height:54px}
  .fx-asb__chips{gap:6px;margin-top:10px}
  .fx-asb__chip{font-size:10px;padding:6px 10px}
  .fx-asb__pick{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-asb__bar,.fx-asb__trigger,.fx-asb__field,.fx-asb__chips,.fx-asb__chip,.fx-asb__clear{transition-duration:.01ms !important}
  .fx-asb__placeholder::after{animation:none}
}
`;

const twHtml = `
<div class="fx-asb__inner absolute inset-0 flex flex-col items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-asb__halo pointer-events-none absolute left-1/2 top-[38%] h-[46%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(126,242,198,0.16),rgba(103,212,255,0.08)_48%,transparent_74%)] blur-lg" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[3] flex items-center justify-between">
    <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#7EF2C6] shadow-[0_0_10px_#7EF2C6]" aria-hidden="true"></i>QUICK FIND</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#67D4FF]" data-state>CLOSED</span>
  </div>

  <div class="fx-asb__bar relative z-[2] h-[58px] w-[min(100%_-_36px,330px)] rounded-[29px]" data-bar>
    <button class="fx-asb__trigger absolute inset-0 flex cursor-pointer appearance-none items-center gap-3 rounded-[29px] border border-white/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.15),rgba(255,255,255,0.045)_46%,rgba(126,242,198,0.06))] px-4 text-left text-[#F6F8FD] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_18px_36px_rgba(0,0,0,0.34)] backdrop-blur-xl" type="button" data-trigger aria-label="Open search" aria-expanded="false">
      <span class="fx-asb__icon grid place-items-center text-[#7EF2C6]" aria-hidden="true">
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><circle cx="8.8" cy="8.8" r="5.4" stroke="currentColor" stroke-width="1.7" /><path d="M12.8 12.8 17 17" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" /></svg>
      </span>
      <span class="fx-asb__placeholder min-w-0 truncate text-sm font-medium text-white/70" data-placeholder>Search the motion library</span>
      <kbd class="ml-auto shrink-0 rounded-[7px] border border-white/20 bg-white/10 px-1.5 py-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[10px] text-[#AAB4CB]">/</kbd>
    </button>

    <div class="fx-asb__field absolute inset-0 flex items-center gap-2 rounded-[29px] border border-[#7EF2C6]/45 bg-[linear-gradient(135deg,rgba(24,34,55,0.9),rgba(12,17,30,0.88))] px-2.5 pl-4 opacity-0 backdrop-blur-xl" data-field>
      <span class="grid place-items-center text-[#7EF2C6]" aria-hidden="true">
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none"><circle cx="8.8" cy="8.8" r="5.4" stroke="currentColor" stroke-width="1.7" /><path d="M12.8 12.8 17 17" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" /></svg>
      </span>
      <input class="fx-asb__input h-full min-w-0 flex-1 border-0 bg-transparent text-sm font-medium text-[#F6F8FD] outline-none placeholder:text-white/40" data-input type="search" placeholder="Type to filter…" aria-label="Search motion components" autocomplete="off" spellcheck="false" />
      <button class="fx-asb__clear grid size-6 cursor-pointer appearance-none place-items-center rounded-full border-0 bg-white/10 text-base text-[#DDE5F5]" type="button" data-clear aria-label="Clear search">×</button>
      <button class="fx-asb__close cursor-pointer appearance-none rounded-[7px] border border-white/20 bg-white/10 px-1.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] text-[#AAB4CB]" type="button" data-close aria-label="Close search">Esc</button>
    </div>
  </div>

  <p class="fx-asb__typing mb-0 mt-3.5 min-h-[17px] text-center font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em] text-[#8E99B2]" data-typing aria-live="polite">Type to filter the six presets below</p>

  <div class="fx-asb__chips pointer-events-none mt-3 flex max-w-[540px] flex-wrap justify-center gap-2 px-3 opacity-0" data-chips role="group" aria-label="Filter presets">
    <button class="fx-asb__chip cursor-pointer appearance-none rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-[#C5CEE0]" type="button" data-chip="Glass toggle">Glass toggle</button>
    <button class="fx-asb__chip cursor-pointer appearance-none rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-[#C5CEE0]" type="button" data-chip="Prompt button">Prompt button</button>
    <button class="fx-asb__chip cursor-pointer appearance-none rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-[#C5CEE0]" type="button" data-chip="Progress ring">Progress ring</button>
    <button class="fx-asb__chip cursor-pointer appearance-none rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-[#C5CEE0]" type="button" data-chip="News stack">News stack</button>
    <button class="fx-asb__chip cursor-pointer appearance-none rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-[#C5CEE0]" type="button" data-chip="Emoji burst">Emoji burst</button>
    <button class="fx-asb__chip cursor-pointer appearance-none rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-[#C5CEE0]" type="button" data-chip="Vault pay">Vault pay</button>
  </div>

  <div class="mt-4 flex items-center gap-2.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em] text-[#7D89A3]" aria-live="polite">
    <span class="text-[#7EF2C6]" data-count>6 presets</span>
    <span class="inline-flex gap-[3px]" aria-hidden="true"><i class="size-[3px] rounded-full bg-white/30"></i><i class="size-[3px] rounded-full bg-white/30"></i><i class="size-[3px] rounded-full bg-white/30"></i></span>
    <span class="text-[#A8B3C9]" data-pick>Nothing selected yet</span>
  </div>
</div>
`;

const twCss = `
.fx-asb__bar{transition:width 0.62s cubic-bezier(0.2,1.28,0.32,1),box-shadow 0.45s}
.fx-asb.is-open .fx-asb__bar{width:min(100% - 20px, 520px)}
.fx-asb__trigger{backdrop-filter:blur(18px) saturate(150%);-webkit-backdrop-filter:blur(18px) saturate(150%);transition:transform 0.34s cubic-bezier(0.2,1.4,0.4,1),border-color 0.3s,box-shadow 0.35s,opacity 0.22s,filter 0.22s}
.fx-asb__trigger:hover{transform:translateY(-2px) scale(1.012);border-color:rgba(126,242,198,0.5);box-shadow:inset 0 1px 0 rgba(255,255,255,0.35),0 22px 44px rgba(0,0,0,0.42),0 0 0 1px rgba(126,242,198,0.16),0 0 28px rgba(126,242,198,0.16)}
.fx-asb__trigger:hover .fx-asb__icon{transform:scale(1.12) rotate(-7deg)}
.fx-asb__trigger:active{transform:translateY(0) scale(0.985)}
.fx-asb__trigger:focus-visible{outline:2px solid #7EF2C6;outline-offset:3px}
.fx-asb.is-open .fx-asb__trigger{opacity:0;pointer-events:none;filter:blur(5px);transform:scale(0.98)}
.fx-asb__icon{transition:transform 0.35s cubic-bezier(0.2,1.5,0.4,1)}
.fx-asb__placeholder::after{content:"";display:inline-block;width:1.5px;height:1.05em;margin-left:2px;vertical-align:-2px;background:#7EF2C6;animation:fx-asb-caret 1s steps(2) infinite}
.fx-asb__field{opacity:0;pointer-events:none;filter:blur(6px);transform:scale(0.97);transition:opacity 0.28s 0.12s,filter 0.32s 0.1s,transform 0.4s cubic-bezier(0.2,1.3,0.35,1) 0.08s}
.fx-asb.is-open .fx-asb__field{opacity:1;pointer-events:auto;filter:blur(0);transform:scale(1)}
.fx-asb__input::-webkit-search-cancel-button{display:none}
.fx-asb__clear,.fx-asb__close{transition:background 0.2s,transform 0.3s cubic-bezier(0.2,1.5,0.4,1),color 0.2s,border-color 0.2s}
.fx-asb__clear:hover{background:rgba(255,139,115,0.28);transform:rotate(90deg) scale(1.08)}
.fx-asb__close:hover{color:#F6F8FD;border-color:rgba(246,248,253,0.42);transform:translateY(-1px)}
.fx-asb__clear:focus-visible,.fx-asb__close:focus-visible{outline:2px solid #7EF2C6;outline-offset:2px}
.fx-asb.is-open .fx-asb__typing{color:#A9B7D0}
.fx-asb__chips{transform:translateY(12px) scale(0.97);filter:blur(5px);transition:opacity 0.3s 0.1s,transform 0.55s cubic-bezier(0.2,1.35,0.35,1) 0.08s,filter 0.35s 0.1s}
.fx-asb.is-open .fx-asb__chips{opacity:1;transform:none;filter:blur(0);pointer-events:auto}
.fx-asb__chip{transition:transform 0.3s cubic-bezier(0.2,1.5,0.4,1),background 0.25s,border-color 0.25s,color 0.25s,box-shadow 0.25s}
.fx-asb__chip:hover{transform:translateY(-2px);border-color:rgba(126,242,198,0.5);background:rgba(126,242,198,0.12);color:#F6F8FD;box-shadow:0 8px 18px rgba(0,0,0,0.28)}
.fx-asb__chip:active{transform:scale(0.96)}
.fx-asb__chip:focus-visible{outline:2px solid #7EF2C6;outline-offset:2px}
.fx-asb__chip.is-on{background:linear-gradient(135deg,#7EF2C6,#67D4FF);color:#07111A;border-color:transparent;box-shadow:0 8px 22px rgba(103,212,255,0.28)}
.fx-asb__chip.is-dim{opacity:0.28;filter:saturate(0.3)}
@keyframes fx-asb-caret{0%,45%{opacity:1}50%,100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.fx-asb__bar,.fx-asb__trigger,.fx-asb__field,.fx-asb__chips,.fx-asb__chip,.fx-asb__clear{transition-duration:0.01ms !important}.fx-asb__placeholder::after{animation:none}}
`;

function setup(root) {
  const inner = root.querySelector('[data-root]');
  const bar = root.querySelector('[data-bar]');
  const trigger = root.querySelector('[data-trigger]');
  const input = root.querySelector('[data-input]');
  const clear = root.querySelector('[data-clear]');
  const close = root.querySelector('[data-close]');
  const placeholder = root.querySelector('[data-placeholder]');
  const stateEl = root.querySelector('[data-state]');
  const typing = root.querySelector('[data-typing]');
  const countEl = root.querySelector('[data-count]');
  const pickEl = root.querySelector('[data-pick]');
  const chips = Array.from(root.querySelectorAll('[data-chip]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const prompts = ['Search the motion library', 'Try “glass toggle”', 'Find “progress ring”', 'Type “button glow”'];
  let open = false;
  let promptIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let typeTimer = 0;
  let selected = '';

  function setOpen(next) {
    open = next;
    root.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    stateEl.textContent = open ? 'OPEN' : 'CLOSED';
    if (open) {
      window.clearTimeout(typeTimer);
      window.setTimeout(() => input.focus(), reduce ? 0 : 240);
    } else {
      trigger.focus({ preventScroll: true });
      startPrompt();
    }
  }

  function startPrompt() {
    window.clearTimeout(typeTimer);
    if (open || reduce) {
      placeholder.textContent = prompts[0];
      return;
    }
    const word = prompts[promptIndex % prompts.length];
    if (!deleting) {
      charIndex += 1;
      placeholder.textContent = word.slice(0, charIndex);
      if (charIndex >= word.length) {
        deleting = true;
        typeTimer = window.setTimeout(startPrompt, 1500);
        return;
      }
      typeTimer = window.setTimeout(startPrompt, 68);
    } else {
      charIndex -= 1;
      placeholder.textContent = word.slice(0, Math.max(0, charIndex));
      if (charIndex <= 0) {
        deleting = false;
        promptIndex += 1;
        typeTimer = window.setTimeout(startPrompt, 260);
        return;
      }
      typeTimer = window.setTimeout(startPrompt, 32);
    }
  }

  function applyFilter() {
    const query = input.value.trim().toLowerCase();
    let visible = 0;
    chips.forEach((chip) => {
      const match = !query || chip.dataset.chip.toLowerCase().includes(query);
      chip.classList.toggle('is-dim', !match);
      chip.classList.toggle('is-on', selected === chip.dataset.chip);
      chip.setAttribute('aria-pressed', selected === chip.dataset.chip ? 'true' : 'false');
      if (match) visible += 1;
    });
    countEl.textContent = visible + (visible === 1 ? ' preset' : ' presets');
    if (query && visible === 0) typing.textContent = 'No chip matches “' + input.value.trim() + '” — try “glass” or “vault”';
    else if (query) typing.textContent = 'Instant filter · ' + visible + ' matching presets';
    else typing.textContent = 'Type to filter the six presets below';
    if (query) {
      pickEl.textContent = selected ? 'Selected · ' + selected : 'Press a chip to pick';
    } else {
      pickEl.textContent = selected ? 'Selected · ' + selected : 'Nothing selected yet';
    }
  }

  function onTrigger() { setOpen(true); }
  function onClear() {
    selected = '';
    input.value = '';
    input.focus();
    applyFilter();
  }
  function onClose() { setOpen(false); }
  function onInput() {
    selected = '';
    applyFilter();
  }
  function onChip(event) {
    const chip = event.currentTarget;
    const value = chip.dataset.chip;
    if (selected === value && input.value === value) {
      selected = '';
      input.value = '';
    } else {
      selected = value;
      input.value = value;
    }
    input.focus();
    applyFilter();
  }
  function onKeydown(event) {
    const tag = document.activeElement ? document.activeElement.tagName : '';
    const typingElsewhere = tag === 'INPUT' || tag === 'TEXTAREA';
    if (event.key === '/' && !typingElsewhere && !open) {
      event.preventDefault();
      setOpen(true);
    } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      setOpen(true);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
    }
  }
  function onDocPointer(event) {
    if (!open) return;
    if (root.contains(event.target)) return;
    if (input.value.trim()) return;
    setOpen(false);
  }

  trigger.addEventListener('click', onTrigger);
  clear.addEventListener('click', onClear);
  close.addEventListener('click', onClose);
  input.addEventListener('input', onInput);
  chips.forEach((chip) => chip.addEventListener('click', onChip));
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('pointerdown', onDocPointer);
  startPrompt();
  applyFilter();

  return () => {
    window.clearTimeout(typeTimer);
    trigger.removeEventListener('click', onTrigger);
    clear.removeEventListener('click', onClear);
    close.removeEventListener('click', onClose);
    input.removeEventListener('input', onInput);
    chips.forEach((chip) => chip.removeEventListener('click', onChip));
    document.removeEventListener('keydown', onKeydown);
    document.removeEventListener('pointerdown', onDocPointer);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-asb',
  componentName: 'AnimatedSearchBarReveal'
});

export const mount = component.mount;
export const code = component.code;
export default component;
