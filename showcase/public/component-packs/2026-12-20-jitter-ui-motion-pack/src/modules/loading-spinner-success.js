import { define } from '../_kit.js';

/* 24 — Loading spinner → success
   A persistent dual-arc spinner that contracts away while a mint disc springs
   in and a checkmark draws itself, then resets with one tap. */

export const meta = {
  slug: 'loading-spinner-success',
  name: 'Loading spinner → success',
  group: 'Counters, Vault & Loaders',
  blurb: 'An infinite dual-arc spinner that morphs cleanly into a spring checkmark: the arcs fade and spin out, a gradient disc pops in, and the tick draws over a 0.62 s beat.',
  hint: 'click Complete to morph · Run again resets the loop'
};

const html = `
<div class="fx-lss__inner" data-root>
  <div class="fx-lss__wash" aria-hidden="true"></div>
  <div class="fx-lss__top">
    <span class="fx-lss__tag"><i aria-hidden="true"></i>LOADER · SUCCESS</span>
    <span class="fx-lss__read" data-read>LOADING · SPINNER</span>
  </div>

  <div class="fx-lss__center">
    <div class="fx-lss__loader" data-loader>
      <span class="fx-lss__halo" aria-hidden="true"></span>
      <svg class="fx-lss__svg" viewBox="0 0 140 140" width="140" height="140" aria-hidden="true">
        <defs>
          <linearGradient id="fx-lss-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#D9FFF3" />
            <stop offset="0.44" stop-color="#7EF2C6" />
            <stop offset="1" stop-color="#5BCFEF" />
          </linearGradient>
        </defs>
        <circle class="fx-lss__track" cx="70" cy="70" r="52" pathLength="100" />
        <g class="fx-lss__spin-group" data-spin>
          <circle class="fx-lss__arc fx-lss__arc--a" cx="70" cy="70" r="52" pathLength="100" />
          <circle class="fx-lss__arc fx-lss__arc--b" cx="70" cy="70" r="52" pathLength="100" />
        </g>
        <circle class="fx-lss__glow-ring" cx="70" cy="70" r="52" pathLength="100" />
        <circle class="fx-lss__ok-disc" cx="70" cy="70" r="47" pathLength="100" />
        <path class="fx-lss__check" d="M43 71.5 61.5 89.5 98 52" pathLength="100" />
      </svg>
      <span class="fx-lss__spark fx-lss__spark--1" aria-hidden="true"></span>
      <span class="fx-lss__spark fx-lss__spark--2" aria-hidden="true"></span>
      <span class="fx-lss__spark fx-lss__spark--3" aria-hidden="true"></span>
    </div>

    <div class="fx-lss__copy">
      <span class="fx-lss__state" data-state aria-live="polite">Loading assets</span>
      <span class="fx-lss__sub" data-sub>Infinite loop · 1.12 s per turn</span>
    </div>

    <div class="fx-lss__controls">
      <button class="fx-lss__done" type="button" data-complete>
        <span class="fx-lss__done-icon" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="m3.4 8.2 2.8 2.8 6.4-6.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span data-complete-label>Complete</span>
      </button>
      <button class="fx-lss__reset" type="button" data-reset>
        <span class="fx-lss__reset-icon" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="12" height="12" fill="none"><path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5M3.2 3.4v2.8h2.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        Run again
      </button>
    </div>
  </div>

  <p class="fx-lss__hint">CLICK COMPLETE TO MORPH · RUN AGAIN RESTARTS THE INFINITE LOOP</p>
</div>
`;

const css = `
.fx-lss{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#090C15;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-lss,.fx-lss *,.fx-lss *::before,.fx-lss *::after{box-sizing:border-box}
.fx-lss__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 20px 22px}
.fx-lss__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(62% 58% at 24% 20%,rgba(103,212,255,.15),transparent 66%),radial-gradient(64% 58% at 80% 82%,rgba(126,242,198,.14),transparent 66%),radial-gradient(46% 44% at 50% 48%,rgba(183,164,255,.1),transparent 72%)}
.fx-lss__wash::after{content:"";position:absolute;inset:0;opacity:.24;background-image:radial-gradient(rgba(246,248,253,.18) 1px,transparent 1px);background-size:24px 24px;mask-image:radial-gradient(68% 68% at 50% 48%,#000,transparent 80%)}
.fx-lss__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:5;pointer-events:none}
.fx-lss__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-lss__tag i{width:5px;height:5px;border-radius:50%;background:#67D4FF;box-shadow:0 0 10px #67D4FF;transition:background .35s,box-shadow .35s}
.fx-lss.is-success .fx-lss__tag i{background:#7EF2C6;box-shadow:0 0 10px #7EF2C6}
.fx-lss__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#67D4FF}
.fx-lss.is-success .fx-lss__read{color:#7EF2C6}

.fx-lss__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:15px}
.fx-lss__loader{position:relative;display:grid;place-items:center;width:156px;height:156px;border-radius:50%;transition:transform .5s cubic-bezier(.2,1.38,.4,1)}
.fx-lss__loader:hover{transform:scale(1.045)}
.fx-lss.is-success .fx-lss__loader:hover{transform:scale(1.02)}
.fx-lss__halo{position:absolute;inset:8%;border-radius:50%;pointer-events:none;filter:blur(20px);opacity:.65;
  background:radial-gradient(circle at 44% 38%,rgba(103,212,255,.44),rgba(183,164,255,.2) 48%,transparent 74%);
  transition:background .45s,opacity .4s}
.fx-lss.is-success .fx-lss__halo{background:radial-gradient(circle at 44% 38%,rgba(126,242,198,.55),rgba(103,212,255,.22) 48%,transparent 74%);opacity:.95}
.fx-lss__svg{position:relative;z-index:2;width:100%;height:100%;overflow:visible}
.fx-lss__track{fill:none;stroke:rgba(246,248,253,.1);stroke-width:8}
.fx-lss__spin-group{transform-origin:70px 70px;animation:fx-lss-spin 1.12s linear infinite;transition:opacity .35s,transform .45s cubic-bezier(.4,0,.7,.2)}
.fx-lss.is-success .fx-lss__spin-group{opacity:0;transform:scale(.66) rotate(90deg);animation:none}
.fx-lss__arc{fill:none;stroke-width:8;stroke-linecap:round;transform-origin:70px 70px}
.fx-lss__arc--a{stroke:url(#fx-lss-grad);stroke-dasharray:28 72;stroke-dashoffset:0;filter:drop-shadow(0 0 6px rgba(103,212,255,.48))}
.fx-lss__arc--b{stroke:#B7A4FF;stroke-dasharray:16 84;stroke-dashoffset:-50;opacity:.86}
.fx-lss__glow-ring{fill:none;stroke:#7EF2C6;stroke-width:2;stroke-dasharray:100;stroke-dashoffset:100;opacity:.6;filter:drop-shadow(0 0 10px rgba(126,242,198,.8));transition:opacity .3s}
.fx-lss.is-success .fx-lss__glow-ring{stroke-dashoffset:0;opacity:1;transition:stroke-dashoffset .7s cubic-bezier(.2,.8,.3,1),opacity .3s}
.fx-lss__ok-disc{fill:url(#fx-lss-grad);transform-origin:70px 70px;transform:scale(0);opacity:0;
  filter:drop-shadow(0 10px 20px rgba(0,0,0,.34)) drop-shadow(0 0 16px rgba(126,242,198,.42));
  transition:transform .58s cubic-bezier(.18,1.55,.34,1),opacity .3s}
.fx-lss.is-success .fx-lss__ok-disc{transform:scale(1);opacity:1;transition-delay:.12s}
.fx-lss__check{fill:none;stroke:#071A17;stroke-width:8.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:100;stroke-dashoffset:100;
  transition:stroke-dashoffset .46s cubic-bezier(.2,.8,.3,1)}
.fx-lss.is-success .fx-lss__check{stroke-dashoffset:0;transition-delay:.3s}
.fx-lss__spark{position:absolute;width:6px;height:6px;border-radius:50%;background:#D9FFF3;opacity:0;pointer-events:none;z-index:3;box-shadow:0 0 10px rgba(126,242,198,.9)}
.fx-lss__spark--1{left:12%;top:20%}
.fx-lss__spark--2{right:8%;top:38%}
.fx-lss__spark--3{right:25%;bottom:10%}
.fx-lss.is-success .fx-lss__spark{animation:fx-lss-spark .7s cubic-bezier(.2,.7,.3,1) forwards}
.fx-lss.is-success .fx-lss__spark--1{animation-delay:.18s}
.fx-lss.is-success .fx-lss__spark--2{animation-delay:.27s}
.fx-lss.is-success .fx-lss__spark--3{animation-delay:.36s}

.fx-lss__copy{display:grid;justify-items:center;gap:4px;text-align:center}
.fx-lss__state{font-size:clamp(17px,3.4cqw,21px);font-weight:600;letter-spacing:-.03em;color:#F6F8FD;transition:color .3s}
.fx-lss.is-success .fx-lss__state{color:#D9FFF3}
.fx-lss__sub{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.07em;color:#8E99B2}

.fx-lss__controls{display:flex;align-items:center;gap:8px;min-height:42px;margin-top:2px}
.fx-lss__done{display:inline-flex;align-items:center;gap:7px;appearance:none;cursor:pointer;outline:none;padding:11px 16px 11px 13px;border-radius:999px;
  border:1px solid rgba(246,248,253,.22);background:linear-gradient(135deg,rgba(255,255,255,.15),rgba(255,255,255,.045) 52%,rgba(126,242,198,.08));
  color:#F6F8FD;font:600 12.5px 'Switzer',system-ui,sans-serif;letter-spacing:-.01em;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 12px 24px rgba(0,0,0,.3);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  transition:transform .34s cubic-bezier(.2,1.55,.4,1),border-color .25s,box-shadow .3s,background .35s}
.fx-lss__done:hover:not(:disabled){transform:translateY(-2px);border-color:rgba(126,242,198,.52);box-shadow:inset 0 1px 0 rgba(255,255,255,.36),0 16px 28px rgba(0,0,0,.36),0 0 26px rgba(126,242,198,.18)}
.fx-lss__done:hover:not(:disabled) .fx-lss__done-icon{transform:rotate(-10deg) scale(1.14);background:linear-gradient(135deg,#7EF2C6,#67D4FF);color:#06131B;border-color:transparent}
.fx-lss__done:active:not(:disabled){transform:scale(.95)}
.fx-lss__done:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-lss__done:disabled{cursor:default;opacity:.62}
.fx-lss.is-success .fx-lss__done{border-color:rgba(126,242,198,.46);background:linear-gradient(135deg,rgba(126,242,198,.22),rgba(103,212,255,.12));color:#EFFFF9}
.fx-lss__done-icon{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;border:1px solid rgba(246,248,253,.18);background:rgba(246,248,253,.08);color:#7EF2C6;
  transition:transform .36s cubic-bezier(.2,1.6,.4,1),background .25s,color .25s,border-color .25s}
.fx-lss.is-success .fx-lss__done-icon{background:linear-gradient(135deg,#7EF2C6,#67D4FF);border-color:transparent;color:#06131B}
.fx-lss__reset{display:inline-flex;align-items:center;gap:6px;appearance:none;cursor:pointer;outline:none;padding:10px 13px;border-radius:999px;
  border:1px solid rgba(246,248,253,.16);background:rgba(246,248,253,.06);color:#C7D1E4;font:500 11px 'Switzer',system-ui,sans-serif;
  opacity:0;pointer-events:none;transform:translateY(4px);transition:opacity .3s,transform .36s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s}
.fx-lss.is-success .fx-lss__reset{opacity:1;pointer-events:auto;transform:none}
.fx-lss__reset:hover{background:rgba(126,242,198,.16);border-color:rgba(126,242,198,.5);color:#F6F8FD}
.fx-lss__reset:active{transform:scale(.94)}
.fx-lss__reset:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-lss__reset-icon{display:grid;place-items:center;color:#7EF2C6;transition:transform .45s cubic-bezier(.2,1.6,.4,1)}
.fx-lss__reset:hover .fx-lss__reset-icon{transform:rotate(-150deg)}
.fx-lss__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.36)}
@keyframes fx-lss-spin{to{transform:rotate(360deg)}}
@keyframes fx-lss-spark{0%{opacity:0;transform:scale(.3)}35%{opacity:1}100%{opacity:0;transform:translateY(-16px) scale(1.15)}}
@container (max-width:420px){
  .fx-lss__inner{padding:44px 13px 18px}
  .fx-lss__loader{width:132px;height:132px}
  .fx-lss__center{gap:12px}
  .fx-lss__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-lss__loader,.fx-lss__spin-group,.fx-lss__arc,.fx-lss__glow-ring,.fx-lss__ok-disc,.fx-lss__check,.fx-lss__done,.fx-lss__done-icon,.fx-lss__reset,.fx-lss__reset-icon,.fx-lss__halo,.fx-lss__state{transition:none !important}
  .fx-lss__spin-group{animation:none}
  .fx-lss.is-success .fx-lss__spark{animation:none;opacity:0}
}
`;

const twHtml = `
<div class="fx-lss__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-lss__wash pointer-events-none absolute inset-0 bg-[radial-gradient(62%_58%_at_24%_20%,rgba(103,212,255,0.15),transparent_66%),radial-gradient(64%_58%_at_80%_82%,rgba(126,242,198,0.14),transparent_66%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[5] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#67D4FF] shadow-[0_0_10px_#67D4FF]" aria-hidden="true"></i>LOADER · SUCCESS</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#67D4FF]" data-read>LOADING · SPINNER</span>
  </div>

  <div class="relative z-[3] flex flex-col items-center gap-[15px]">
    <div class="fx-lss__loader relative grid size-[156px] place-items-center rounded-full" data-loader>
      <span class="fx-lss__halo pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_44%_38%,rgba(103,212,255,0.44),rgba(183,164,255,0.2)_48%,transparent_74%)] opacity-65 blur-[20px]" aria-hidden="true"></span>
      <svg class="fx-lss__svg relative z-[2] size-full overflow-visible" viewBox="0 0 140 140" aria-hidden="true">
        <defs><linearGradient id="fx-lss-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D9FFF3" /><stop offset="0.44" stop-color="#7EF2C6" /><stop offset="1" stop-color="#5BCFEF" /></linearGradient></defs>
        <circle class="fx-lss__track" cx="70" cy="70" r="52" pathLength="100" />
        <g class="fx-lss__spin-group" data-spin><circle class="fx-lss__arc fx-lss__arc--a" cx="70" cy="70" r="52" pathLength="100" /><circle class="fx-lss__arc fx-lss__arc--b" cx="70" cy="70" r="52" pathLength="100" /></g>
        <circle class="fx-lss__glow-ring" cx="70" cy="70" r="52" pathLength="100" />
        <circle class="fx-lss__ok-disc" cx="70" cy="70" r="47" pathLength="100" />
        <path class="fx-lss__check" d="M43 71.5 61.5 89.5 98 52" pathLength="100" />
      </svg>
      <span class="fx-lss__spark fx-lss__spark--1 pointer-events-none absolute left-[12%] top-[20%] z-[3] size-1.5 rounded-full bg-[#D9FFF3] opacity-0" aria-hidden="true"></span>
      <span class="fx-lss__spark fx-lss__spark--2 pointer-events-none absolute right-[8%] top-[38%] z-[3] size-1.5 rounded-full bg-[#D9FFF3] opacity-0" aria-hidden="true"></span>
      <span class="fx-lss__spark fx-lss__spark--3 pointer-events-none absolute bottom-[10%] right-[25%] z-[3] size-1.5 rounded-full bg-[#D9FFF3] opacity-0" aria-hidden="true"></span>
    </div>

    <div class="grid justify-items-center gap-1 text-center">
      <span class="text-[clamp(17px,3.4cqw,21px)] font-semibold tracking-[-0.03em] text-[#F6F8FD]" data-state aria-live="polite">Loading assets</span>
      <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.07em] text-[#8E99B2]" data-sub>Infinite loop · 1.12 s per turn</span>
    </div>

    <div class="mt-0.5 flex min-h-[42px] items-center gap-2">
      <button class="fx-lss__done inline-flex cursor-pointer appearance-none items-center gap-[7px] rounded-full border border-white/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.15),rgba(255,255,255,0.045)_52%,rgba(126,242,198,0.08))] py-[11px] pl-[13px] pr-4 text-xs font-semibold text-[#F6F8FD] outline-none backdrop-blur-xl" type="button" data-complete>
        <span class="fx-lss__done-icon grid size-6 place-items-center rounded-full border border-white/15 bg-white/10 text-[#7EF2C6]" aria-hidden="true"><svg viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="m3.4 8.2 2.8 2.8 6.4-6.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <span data-complete-label>Complete</span>
      </button>
      <button class="fx-lss__reset inline-flex cursor-pointer appearance-none items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-[13px] py-2.5 text-[11px] font-medium text-[#C7D1E4] opacity-0 outline-none" type="button" data-reset>
        <span class="fx-lss__reset-icon grid place-items-center text-[#7EF2C6]" aria-hidden="true"><svg viewBox="0 0 16 16" width="12" height="12" fill="none"><path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5M3.2 3.4v2.8h2.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        Run again
      </button>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">CLICK COMPLETE TO MORPH · RUN AGAIN RESTARTS THE INFINITE LOOP</p>
</div>
`;

const twCss = `
.fx-lss.is-success .fx-lss__tag i{background:#7EF2C6;box-shadow:0 0 10px #7EF2C6}
.fx-lss__read{transition:color 0.35s}
.fx-lss.is-success .fx-lss__read{color:#7EF2C6}
.fx-lss__loader{transition:transform 0.5s cubic-bezier(0.2,1.38,0.4,1)}
.fx-lss__loader:hover{transform:scale(1.045)}
.fx-lss.is-success .fx-lss__loader:hover{transform:scale(1.02)}
.fx-lss__halo{filter:blur(20px);transition:background 0.45s,opacity 0.4s}
.fx-lss.is-success .fx-lss__halo{background:radial-gradient(circle at 44% 38%,rgba(126,242,198,0.55),rgba(103,212,255,0.22) 48%,transparent 74%);opacity:0.95}
.fx-lss__track{fill:none;stroke:rgba(246,248,253,0.1);stroke-width:8}
.fx-lss__spin-group{transform-origin:70px 70px;animation:fx-lss-spin 1.12s linear infinite;transition:opacity 0.35s,transform 0.45s cubic-bezier(0.4,0,0.7,0.2)}
.fx-lss.is-success .fx-lss__spin-group{opacity:0;transform:scale(0.66) rotate(90deg);animation:none}
.fx-lss__arc{fill:none;stroke-width:8;stroke-linecap:round;transform-origin:70px 70px}
.fx-lss__arc--a{stroke:url(#fx-lss-grad);stroke-dasharray:28 72;stroke-dashoffset:0;filter:drop-shadow(0 0 6px rgba(103,212,255,0.48))}
.fx-lss__arc--b{stroke:#B7A4FF;stroke-dasharray:16 84;stroke-dashoffset:-50;opacity:0.86}
.fx-lss__glow-ring{fill:none;stroke:#7EF2C6;stroke-width:2;stroke-dasharray:100;stroke-dashoffset:100;opacity:0.6;filter:drop-shadow(0 0 10px rgba(126,242,198,0.8));transition:opacity 0.3s}
.fx-lss.is-success .fx-lss__glow-ring{stroke-dashoffset:0;opacity:1;transition:stroke-dashoffset 0.7s cubic-bezier(0.2,0.8,0.3,1),opacity 0.3s}
.fx-lss__ok-disc{fill:url(#fx-lss-grad);transform-origin:70px 70px;transform:scale(0);opacity:0;filter:drop-shadow(0 10px 20px rgba(0,0,0,0.34)) drop-shadow(0 0 16px rgba(126,242,198,0.42));transition:transform 0.58s cubic-bezier(0.18,1.55,0.34,1),opacity 0.3s}
.fx-lss.is-success .fx-lss__ok-disc{transform:scale(1);opacity:1;transition-delay:0.12s}
.fx-lss__check{fill:none;stroke:#071A17;stroke-width:8.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:100;stroke-dashoffset:100;transition:stroke-dashoffset 0.46s cubic-bezier(0.2,0.8,0.3,1)}
.fx-lss.is-success .fx-lss__check{stroke-dashoffset:0;transition-delay:0.3s}
.fx-lss__spark{box-shadow:0 0 10px rgba(126,242,198,0.9)}
.fx-lss.is-success .fx-lss__spark{animation:fx-lss-spark 0.7s cubic-bezier(0.2,0.7,0.3,1) forwards}
.fx-lss.is-success .fx-lss__spark--1{animation-delay:0.18s}
.fx-lss.is-success .fx-lss__spark--2{animation-delay:0.27s}
.fx-lss.is-success .fx-lss__spark--3{animation-delay:0.36s}
.fx-lss__state{transition:color 0.3s}
.fx-lss.is-success .fx-lss__state{color:#D9FFF3}
.fx-lss__done{box-shadow:inset 0 1px 0 rgba(255,255,255,0.28),0 12px 24px rgba(0,0,0,0.3);transition:transform 0.34s cubic-bezier(0.2,1.55,0.4,1),border-color 0.25s,box-shadow 0.3s,background 0.35s}
.fx-lss__done:hover:not(:disabled){transform:translateY(-2px);border-color:rgba(126,242,198,0.52);box-shadow:inset 0 1px 0 rgba(255,255,255,0.36),0 16px 28px rgba(0,0,0,0.36),0 0 26px rgba(126,242,198,0.18)}
.fx-lss__done:hover:not(:disabled) .fx-lss__done-icon{transform:rotate(-10deg) scale(1.14);background:linear-gradient(135deg,#7EF2C6,#67D4FF);color:#06131B;border-color:transparent}
.fx-lss__done:active:not(:disabled){transform:scale(0.95)}
.fx-lss__done:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-lss__done:disabled{cursor:default;opacity:0.62}
.fx-lss.is-success .fx-lss__done{border-color:rgba(126,242,198,0.46);background:linear-gradient(135deg,rgba(126,242,198,0.22),rgba(103,212,255,0.12));color:#EFFFF9}
.fx-lss__done-icon{transition:transform 0.36s cubic-bezier(0.2,1.6,0.4,1),background 0.25s,color 0.25s,border-color 0.25s}
.fx-lss.is-success .fx-lss__done-icon{background:linear-gradient(135deg,#7EF2C6,#67D4FF);border-color:transparent;color:#06131B}
.fx-lss__reset{transform:translateY(4px);transition:opacity 0.3s,transform 0.36s cubic-bezier(0.2,1.5,0.4,1),background 0.25s,border-color 0.25s,color 0.25s}
.fx-lss.is-success .fx-lss__reset{opacity:1;pointer-events:auto;transform:none}
.fx-lss__reset:hover{background:rgba(126,242,198,0.16);border-color:rgba(126,242,198,0.5);color:#F6F8FD}
.fx-lss__reset:active{transform:scale(0.94)}
.fx-lss__reset:focus-visible{outline:2px solid #67D4FF;outline-offset:3px}
.fx-lss__reset-icon{transition:transform 0.45s cubic-bezier(0.2,1.6,0.4,1)}
.fx-lss__reset:hover .fx-lss__reset-icon{transform:rotate(-150deg)}
@keyframes fx-lss-spin{to{transform:rotate(360deg)}}
@keyframes fx-lss-spark{0%{opacity:0;transform:scale(0.3)}35%{opacity:1}100%{opacity:0;transform:translateY(-16px) scale(1.15)}}
@media (prefers-reduced-motion:reduce){.fx-lss__loader,.fx-lss__spin-group,.fx-lss__arc,.fx-lss__glow-ring,.fx-lss__ok-disc,.fx-lss__check,.fx-lss__done,.fx-lss__done-icon,.fx-lss__reset,.fx-lss__reset-icon,.fx-lss__halo,.fx-lss__state{transition:none !important}.fx-lss__spin-group{animation:none}.fx-lss.is-success .fx-lss__spark{animation:none;opacity:0}}
`;

function setup(root) {
  const complete = root.querySelector('[data-complete]');
  const completeLabel = root.querySelector('[data-complete-label]');
  const reset = root.querySelector('[data-reset]');
  const read = root.querySelector('[data-read]');
  const state = root.querySelector('[data-state]');
  const sub = root.querySelector('[data-sub]');

  let success = false;

  function paint() {
    root.classList.toggle('is-success', success);
    complete.disabled = success;
    completeLabel.textContent = success ? 'Complete' : 'Complete';
    if (success) {
      read.textContent = 'SUCCESS · CONFIRMED';
      state.textContent = 'Payment sent';
      sub.textContent = 'Success · 0.62 s spring · check drawn';
    } else {
      read.textContent = 'LOADING · SPINNER';
      state.textContent = 'Loading assets';
      sub.textContent = 'Infinite loop · 1.12 s per turn';
    }
  }

  function onComplete() {
    if (success) return;
    success = true;
    paint();
  }

  function onReset() {
    if (!success) return;
    success = false;
    paint();
    complete.focus({ preventScroll: true });
  }

  complete.addEventListener('click', onComplete);
  reset.addEventListener('click', onReset);
  paint();

  return () => {
    complete.removeEventListener('click', onComplete);
    reset.removeEventListener('click', onReset);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-lss',
  componentName: 'LoadingSpinnerSuccess'
});

export const mount = component.mount;
export const code = component.code;
export default component;
