import { define } from '../_kit.js';

/* 23 — Morph animated icon
   One glass icon disc with three modes. Media morphs two SVG strokes from a
   play chevron into pause bars, Theme slides a mask to turn a sun into a moon,
   and Weather swaps a cloud for falling rain. */

export const meta = {
  slug: 'morph-animated-icon',
  name: 'Morph animated icon',
  group: 'Counters, Vault & Loaders',
  blurb: 'A glass icon button that morphs its SVG strokes between Play and Pause, cuts a sun into a moon with an animated mask, and switches a weather cloud to falling rain — with three mode tabs.',
  hint: 'click the disc to toggle · Media / Theme / Weather tabs switch the morph'
};

const html = `
<div class="fx-mai__inner" data-root>
  <div class="fx-mai__wash" aria-hidden="true"></div>
  <div class="fx-mai__top">
    <span class="fx-mai__tag"><i aria-hidden="true"></i>MORPH ICON</span>
    <span class="fx-mai__read" data-read>MEDIA · PLAY</span>
  </div>

  <div class="fx-mai__center">
    <div class="fx-mai__halo" aria-hidden="true"></div>
    <button class="fx-mai__icon" type="button" data-icon aria-label="Toggle play and pause" aria-pressed="false">
      <span class="fx-mai__glint" aria-hidden="true"></span>
      <svg class="fx-mai__svg" viewBox="0 0 80 80" width="92" height="92" aria-hidden="true">
        <defs>
          <mask id="fx-mai-moon-mask">
            <rect x="0" y="0" width="80" height="80" fill="white" />
            <circle class="fx-mai__cut" cx="66" cy="31" r="14" fill="black" />
          </mask>
        </defs>

        <g class="fx-mai__layer fx-mai__layer--media" data-layer="media">
          <path class="fx-mai__stroke" data-path="a" d="M 32 19 L 58 40 L 46 47.2" />
          <path class="fx-mai__stroke" data-path="b" d="M 46 47.2 L 32 61 L 32 61" />
          <path class="fx-mai__extra" d="M 32 21.5 L 32 58.5" />
        </g>

        <g class="fx-mai__layer fx-mai__layer--theme" data-layer="theme">
          <g class="fx-mai__rays">
            <line x1="40" y1="12" x2="40" y2="18" />
            <line x1="40" y1="62" x2="40" y2="68" />
            <line x1="12" y1="40" x2="18" y2="40" />
            <line x1="62" y1="40" x2="68" y2="40" />
            <line x1="20.2" y1="20.2" x2="24.4" y2="24.4" />
            <line x1="55.6" y1="55.6" x2="59.8" y2="59.8" />
            <line x1="59.8" y1="20.2" x2="55.6" y2="24.4" />
            <line x1="24.4" y1="55.6" x2="20.2" y2="59.8" />
          </g>
          <circle class="fx-mai__disc" cx="40" cy="40" r="16" mask="url(#fx-mai-moon-mask)" />
          <circle class="fx-mai__moon-glow" cx="38" cy="41" r="16" />
        </g>

        <g class="fx-mai__layer fx-mai__layer--weather" data-layer="weather">
          <path class="fx-mai__cloud" d="M 20 49 C 13 49 9 43 10 37 C 11 32 15 29 20 29 C 22 22 28 18 35 18 C 44 18 50 24 51 31 C 58 31 64 35 64 41 C 64 46 59 49 53 49 Z" />
          <g class="fx-mai__drops">
            <line x1="26" y1="55" x2="22" y2="64" />
            <line x1="40" y1="55" x2="36" y2="64" />
            <line x1="54" y1="55" x2="50" y2="64" />
          </g>
        </g>
      </svg>
    </button>

    <div class="fx-mai__modebar" role="group" aria-label="Icon family">
      <button class="fx-mai__mode is-on" type="button" data-mode="media" aria-pressed="true">
        <span aria-hidden="true">▶</span>Media
      </button>
      <button class="fx-mai__mode" type="button" data-mode="theme" aria-pressed="false">
        <span aria-hidden="true">☀</span>Theme
      </button>
      <button class="fx-mai__mode" type="button" data-mode="weather" aria-pressed="false">
        <span aria-hidden="true">☁</span>Weather
      </button>
    </div>

    <div class="fx-mai__caption">
      <span class="fx-mai__status"><i aria-hidden="true"></i><b data-status>Playing · stroke-morphed play mark</b></span>
      <span class="fx-mai__hint">CLICK THE DISC TO MORPH</span>
    </div>
  </div>

  <p class="fx-mai__hintbar">CLICK THE DISC TO TOGGLE · MEDIA / THEME / WEATHER SWITCH THE MORPH</p>
</div>
`;

const css = `
.fx-mai{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#090C15;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-mai,.fx-mai *,.fx-mai *::before,.fx-mai *::after{box-sizing:border-box}
.fx-mai__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 20px 22px}
.fx-mai__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(64% 58% at 76% 20%,rgba(183,164,255,.17),transparent 66%),radial-gradient(62% 58% at 18% 80%,rgba(103,212,255,.14),transparent 66%),radial-gradient(48% 44% at 50% 48%,rgba(126,242,198,.1),transparent 74%)}
.fx-mai__wash::after{content:"";position:absolute;inset:0;opacity:.24;background-image:radial-gradient(rgba(246,248,253,.18) 1px,transparent 1px);background-size:24px 24px;mask-image:radial-gradient(68% 68% at 50% 48%,#000,transparent 80%)}
.fx-mai__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:5;pointer-events:none}
.fx-mai__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-mai__tag i{width:5px;height:5px;border-radius:50%;background:#B7A4FF;box-shadow:0 0 10px #B7A4FF}
.fx-mai__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#B7A4FF}

.fx-mai__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:16px}
.fx-mai__halo{position:absolute;left:50%;top:70px;width:min(58cqw,236px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;filter:blur(20px);opacity:.8;
  background:radial-gradient(circle at 42% 36%,rgba(126,242,198,.4),rgba(103,212,255,.22) 44%,rgba(183,164,255,.12) 66%,transparent 78%);
  transition:background .5s,opacity .4s}
.fx-mai.is-theme .fx-mai__halo{background:radial-gradient(circle at 42% 36%,rgba(183,164,255,.45),rgba(255,178,143,.2) 44%,rgba(103,212,255,.1) 66%,transparent 78%)}
.fx-mai.is-weather .fx-mai__halo{background:radial-gradient(circle at 42% 36%,rgba(103,212,255,.42),rgba(126,242,198,.2) 44%,rgba(183,164,255,.12) 66%,transparent 78%)}

.fx-mai__icon{position:relative;display:grid;place-items:center;width:138px;height:138px;border-radius:50%;appearance:none;cursor:pointer;outline:none;border:1px solid rgba(255,255,255,.34);
  background:radial-gradient(circle at 32% 24%,rgba(255,255,255,.32),rgba(255,255,255,.075) 38%,rgba(126,242,198,.12) 72%,rgba(183,164,255,.2) 100%);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.46),inset 0 -8px 16px rgba(0,0,0,.32),0 20px 38px rgba(0,0,0,.42),0 0 34px rgba(103,212,255,.16);
  backdrop-filter:blur(18px) saturate(150%);-webkit-backdrop-filter:blur(18px) saturate(150%);
  transition:transform .46s cubic-bezier(.18,1.58,.34,1),box-shadow .4s,border-color .3s,background .45s}
.fx-mai__icon:hover{transform:translateY(-4px) scale(1.055);border-color:rgba(255,255,255,.56);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.56),inset 0 -8px 16px rgba(0,0,0,.26),0 26px 46px rgba(0,0,0,.48),0 0 42px rgba(126,242,198,.26)}
.fx-mai__icon:hover .fx-mai__svg{transform:scale(1.06) rotate(-2deg)}
.fx-mai__icon:active{transform:scale(.94);transition-duration:.09s}
.fx-mai__icon:focus-visible{outline:2px solid #67D4FF;outline-offset:5px}
.fx-mai__glint{position:absolute;left:18%;top:10%;width:42%;height:24%;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,.82),rgba(255,255,255,.04));filter:blur(.7px);pointer-events:none}
.fx-mai__svg{position:relative;z-index:2;overflow:visible;transition:transform .45s cubic-bezier(.2,1.5,.4,1);color:#EAF8FF}
.fx-mai__layer{transform-box:fill-box;transform-origin:center;opacity:0;transform:scale(.72);filter:blur(3px);
  transition:opacity .32s ease,transform .5s cubic-bezier(.18,1.35,.32,1),filter .35s ease}
.fx-mai.is-media .fx-mai__layer--media,.fx-mai.is-theme .fx-mai__layer--theme,.fx-mai.is-weather .fx-mai__layer--weather{opacity:1;transform:scale(1);filter:blur(0)}
.fx-mai__stroke{fill:none;stroke:currentColor;stroke-width:6.4;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 6px rgba(126,242,198,.4))}
.fx-mai__extra{fill:none;stroke:currentColor;stroke-width:6.4;stroke-linecap:round;transform-box:fill-box;transform-origin:center;transition:opacity .2s ease,transform .36s cubic-bezier(.2,1.4,.35,1)}
.fx-mai.is-pause .fx-mai__extra{opacity:0;transform:scaleY(.45)}
.fx-mai__rays line{stroke:#EAF8FF;stroke-width:4.2;stroke-linecap:round;transform-box:fill-box;transform-origin:center;transition:opacity .38s,transform .52s cubic-bezier(.18,1.35,.32,1)}
.fx-mai__disc{fill:#EAF8FF;transition:fill .4s}
.fx-mai__moon-glow{fill:none;stroke:rgba(183,164,255,.6);stroke-width:1.5;opacity:0;transition:opacity .4s}
.fx-mai__cut{transition:transform .62s cubic-bezier(.18,1.18,.3,1)}
.fx-mai.is-moon .fx-mai__cut{transform:translateX(-14px)}
.fx-mai.is-moon .fx-mai__rays line{opacity:0;transform:scale(.2)}
.fx-mai.is-moon .fx-mai__disc{fill:#D9CEFF}
.fx-mai.is-moon .fx-mai__moon-glow{opacity:.8}
.fx-mai.is-theme .fx-mai__moon-glow{transform:translateX(-10px)}
.fx-mai.is-sun .fx-mai__rays line{transition-delay:0s}
.fx-mai.is-moon .fx-mai__rays line:nth-child(1){transition-delay:.02s}
.fx-mai.is-moon .fx-mai__rays line:nth-child(2){transition-delay:.04s}
.fx-mai.is-moon .fx-mai__rays line:nth-child(3){transition-delay:.06s}
.fx-mai.is-moon .fx-mai__rays line:nth-child(4){transition-delay:.08s}
.fx-mai.is-moon .fx-mai__rays line:nth-child(5){transition-delay:.1s}
.fx-mai.is-moon .fx-mai__rays line:nth-child(6){transition-delay:.12s}
.fx-mai.is-moon .fx-mai__rays line:nth-child(7){transition-delay:.14s}
.fx-mai.is-moon .fx-mai__rays line:nth-child(8){transition-delay:.16s}

.fx-mai__cloud{fill:rgba(234,248,255,.12);stroke:#EAF8FF;stroke-width:4.4;stroke-linecap:round;stroke-linejoin:round;transform-box:fill-box;transform-origin:center;transition:transform .5s cubic-bezier(.2,1.3,.35,1)}
.fx-mai__drops line{stroke:#67D4FF;stroke-width:4.4;stroke-linecap:round;opacity:0;transform:translateY(-5px);
  transition:opacity .28s ease,transform .45s cubic-bezier(.2,1.25,.35,1)}
.fx-mai.is-rain .fx-mai__cloud{transform:translateY(-3px);stroke:#D3F2FF}
.fx-mai.is-rain .fx-mai__drops line{opacity:1;transform:translateY(0);animation:fx-mai-rain 1.05s cubic-bezier(.4,0,.7,1) infinite}
.fx-mai.is-rain .fx-mai__drops line:nth-child(2){animation-delay:.16s}
.fx-mai.is-rain .fx-mai__drops line:nth-child(3){animation-delay:.32s}
.fx-mai.is-cloud .fx-mai__drops line{opacity:0;transform:translateY(-5px);animation:none}

.fx-mai__modebar{display:flex;align-items:center;gap:5px;padding:5px;border-radius:999px;border:1px solid rgba(246,248,253,.14);background:rgba(246,248,253,.05);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 10px 22px rgba(0,0,0,.24);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.fx-mai__mode{display:inline-flex;align-items:center;gap:5px;appearance:none;cursor:pointer;outline:none;padding:8px 12px;border-radius:999px;border:1px solid transparent;background:transparent;
  color:#B2BDD4;font:500 11px 'Switzer',system-ui,sans-serif;letter-spacing:-.005em;
  transition:transform .32s cubic-bezier(.2,1.55,.4,1),background .25s,color .25s,border-color .25s,box-shadow .3s}
.fx-mai__mode span{font-size:10px;line-height:1;opacity:.85}
.fx-mai__mode:hover{transform:translateY(-2px);background:rgba(246,248,253,.09);color:#F6F8FD;border-color:rgba(246,248,253,.15)}
.fx-mai__mode:active{transform:scale(.94)}
.fx-mai__mode:focus-visible{outline:2px solid #67D4FF;outline-offset:2px}
.fx-mai__mode.is-on{color:#06131B;background:radial-gradient(circle at 22% 16%,#D9FFF3,#7EF2C6 38%,#5BCFEF 82%,#4B8BD8 100%);border-color:rgba(255,255,255,.5);font-weight:600;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 8px 18px rgba(0,0,0,.24),0 0 18px rgba(126,242,198,.24)}

.fx-mai__caption{display:flex;align-items:center;gap:10px;min-height:20px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.05em;color:#8E99B2}
.fx-mai__status{display:inline-flex;align-items:center;gap:7px;color:#B9C3D7}
.fx-mai__status i{width:6px;height:6px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 9px rgba(126,242,198,.8);transition:background .3s}
.fx-mai__status b{font-weight:400}
.fx-mai__hint{color:#66728C}
.fx-mai__hintbar{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.36)}
@keyframes fx-mai-rain{0%{transform:translateY(-2px);opacity:.2}35%{opacity:1}100%{transform:translateY(7px);opacity:0}}
@container (max-width:420px){
  .fx-mai__inner{padding:44px 13px 18px}
  .fx-mai__icon{width:118px;height:118px}
  .fx-mai__svg{width:80px;height:80px}
  .fx-mai__center{gap:13px}
  .fx-mai__hint{display:none}
  .fx-mai__hintbar{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-mai__icon,.fx-mai__svg,.fx-mai__layer,.fx-mai__rays line,.fx-mai__disc,.fx-mai__moon-glow,.fx-mai__cut,.fx-mai__cloud,.fx-mai__drops line,.fx-mai__mode,.fx-mai__halo,.fx-mai__status i{transition:none !important}
  .fx-mai.is-rain .fx-mai__drops line{animation:none;opacity:1;transform:none}
}
`;

const twHtml = `
<div class="fx-mai__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-mai__wash pointer-events-none absolute inset-0 bg-[radial-gradient(64%_58%_at_76%_20%,rgba(183,164,255,0.17),transparent_66%),radial-gradient(62%_58%_at_18%_80%,rgba(103,212,255,0.14),transparent_66%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[5] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#B7A4FF] shadow-[0_0_10px_#B7A4FF]" aria-hidden="true"></i>MORPH ICON</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#B7A4FF]" data-read>MEDIA · PLAY</span>
  </div>

  <div class="relative z-[3] flex flex-col items-center gap-4">
    <div class="fx-mai__halo pointer-events-none absolute left-1/2 top-[70px] aspect-square w-[min(58cqw,236px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_42%_36%,rgba(126,242,198,0.4),rgba(103,212,255,0.22)_44%,rgba(183,164,255,0.12)_66%,transparent_78%)] opacity-80 blur-[20px]" aria-hidden="true"></div>
    <button class="fx-mai__icon relative grid size-[138px] cursor-pointer appearance-none place-items-center rounded-full border border-white/35 bg-[radial-gradient(circle_at_32%_24%,rgba(255,255,255,0.32),rgba(255,255,255,0.075)_38%,rgba(126,242,198,0.12)_72%,rgba(183,164,255,0.2)_100%)] outline-none backdrop-blur-xl" type="button" data-icon aria-label="Toggle play and pause" aria-pressed="false">
      <span class="pointer-events-none absolute left-[18%] top-[10%] h-[24%] w-[42%] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(255,255,255,0.04))] blur-[0.7px]" aria-hidden="true"></span>
      <svg class="fx-mai__svg relative z-[2] overflow-visible text-[#EAF8FF]" viewBox="0 0 80 80" width="92" height="92" aria-hidden="true">
        <defs><mask id="fx-mai-moon-mask"><rect x="0" y="0" width="80" height="80" fill="white" /><circle class="fx-mai__cut" cx="66" cy="31" r="14" fill="black" /></mask></defs>
        <g class="fx-mai__layer fx-mai__layer--media" data-layer="media">
          <path class="fx-mai__stroke" data-path="a" d="M 32 19 L 58 40 L 46 47.2" />
          <path class="fx-mai__stroke" data-path="b" d="M 46 47.2 L 32 61 L 32 61" />
          <path class="fx-mai__extra" d="M 32 21.5 L 32 58.5" />
        </g>
        <g class="fx-mai__layer fx-mai__layer--theme" data-layer="theme">
          <g class="fx-mai__rays"><line x1="40" y1="12" x2="40" y2="18" /><line x1="40" y1="62" x2="40" y2="68" /><line x1="12" y1="40" x2="18" y2="40" /><line x1="62" y1="40" x2="68" y2="40" /><line x1="20.2" y1="20.2" x2="24.4" y2="24.4" /><line x1="55.6" y1="55.6" x2="59.8" y2="59.8" /><line x1="59.8" y1="20.2" x2="55.6" y2="24.4" /><line x1="24.4" y1="55.6" x2="20.2" y2="59.8" /></g>
          <circle class="fx-mai__disc" cx="40" cy="40" r="16" mask="url(#fx-mai-moon-mask)" />
          <circle class="fx-mai__moon-glow" cx="38" cy="41" r="16" />
        </g>
        <g class="fx-mai__layer fx-mai__layer--weather" data-layer="weather">
          <path class="fx-mai__cloud" d="M 20 49 C 13 49 9 43 10 37 C 11 32 15 29 20 29 C 22 22 28 18 35 18 C 44 18 50 24 51 31 C 58 31 64 35 64 41 C 64 46 59 49 53 49 Z" />
          <g class="fx-mai__drops"><line x1="26" y1="55" x2="22" y2="64" /><line x1="40" y1="55" x2="36" y2="64" /><line x1="54" y1="55" x2="50" y2="64" /></g>
        </g>
      </svg>
    </button>

    <div class="flex items-center gap-[5px] rounded-full border border-white/15 bg-white/5 p-[5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_10px_22px_rgba(0,0,0,0.24)] backdrop-blur-xl" role="group" aria-label="Icon family">
      <button class="fx-mai__mode is-on inline-flex cursor-pointer appearance-none items-center gap-1.5 rounded-full border border-white/50 bg-[radial-gradient(circle_at_22%_16%,#D9FFF3,#7EF2C6_38%,#5BCFEF_82%,#4B8BD8_100%)] px-3 py-2 text-[11px] font-semibold text-[#06131B] outline-none" type="button" data-mode="media" aria-pressed="true"><span class="text-[10px] leading-none" aria-hidden="true">▶</span>Media</button>
      <button class="fx-mai__mode inline-flex cursor-pointer appearance-none items-center gap-1.5 rounded-full border border-transparent bg-transparent px-3 py-2 text-[11px] font-medium text-[#B2BDD4] outline-none" type="button" data-mode="theme" aria-pressed="false"><span class="text-[10px] leading-none" aria-hidden="true">☀</span>Theme</button>
      <button class="fx-mai__mode inline-flex cursor-pointer appearance-none items-center gap-1.5 rounded-full border border-transparent bg-transparent px-3 py-2 text-[11px] font-medium text-[#B2BDD4] outline-none" type="button" data-mode="weather" aria-pressed="false"><span class="text-[10px] leading-none" aria-hidden="true">☁</span>Weather</button>
    </div>

    <div class="flex min-h-5 items-center gap-2.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.05em] text-[#8E99B2]">
      <span class="fx-mai__status inline-flex items-center gap-[7px] text-[#B9C3D7]"><i class="size-1.5 rounded-full bg-[#7EF2C6]" aria-hidden="true"></i><b class="font-normal" data-status>Playing · stroke-morphed play mark</b></span>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">CLICK THE DISC TO TOGGLE · MEDIA / THEME / WEATHER SWITCH THE MORPH</p>
</div>
`;

const twCss = `
.fx-mai__halo{transition:background 0.5s,opacity 0.4s}
.fx-mai.is-theme .fx-mai__halo{background:radial-gradient(circle at 42% 36%,rgba(183,164,255,0.45),rgba(255,178,143,0.2) 44%,rgba(103,212,255,0.1) 66%,transparent 78%)}
.fx-mai.is-weather .fx-mai__halo{background:radial-gradient(circle at 42% 36%,rgba(103,212,255,0.42),rgba(126,242,198,0.2) 44%,rgba(183,164,255,0.12) 66%,transparent 78%)}
.fx-mai__icon{box-shadow:inset 0 2px 0 rgba(255,255,255,0.46),inset 0 -8px 16px rgba(0,0,0,0.32),0 20px 38px rgba(0,0,0,0.42),0 0 34px rgba(103,212,255,0.16);backdrop-filter:blur(18px) saturate(150%);transition:transform 0.46s cubic-bezier(0.18,1.58,0.34,1),box-shadow 0.4s,border-color 0.3s,background 0.45s}
.fx-mai__icon:hover{transform:translateY(-4px) scale(1.055);border-color:rgba(255,255,255,0.56);box-shadow:inset 0 2px 0 rgba(255,255,255,0.56),inset 0 -8px 16px rgba(0,0,0,0.26),0 26px 46px rgba(0,0,0,0.48),0 0 42px rgba(126,242,198,0.26)}
.fx-mai__icon:hover .fx-mai__svg{transform:scale(1.06) rotate(-2deg)}
.fx-mai__icon:active{transform:scale(0.94);transition-duration:0.09s}
.fx-mai__icon:focus-visible{outline:2px solid #67D4FF;outline-offset:5px}
.fx-mai__svg{transition:transform 0.45s cubic-bezier(0.2,1.5,0.4,1)}
.fx-mai__layer{transform-box:fill-box;transform-origin:center;opacity:0;transform:scale(0.72);filter:blur(3px);transition:opacity 0.32s ease,transform 0.5s cubic-bezier(0.18,1.35,0.32,1),filter 0.35s ease}
.fx-mai.is-media .fx-mai__layer--media,.fx-mai.is-theme .fx-mai__layer--theme,.fx-mai.is-weather .fx-mai__layer--weather{opacity:1;transform:scale(1);filter:blur(0)}
.fx-mai__stroke{fill:none;stroke:currentColor;stroke-width:6.4;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 6px rgba(126,242,198,0.4))}
.fx-mai__extra{fill:none;stroke:currentColor;stroke-width:6.4;stroke-linecap:round;transform-box:fill-box;transform-origin:center;transition:opacity 0.2s ease,transform 0.36s cubic-bezier(0.2,1.4,0.35,1)}
.fx-mai.is-pause .fx-mai__extra{opacity:0;transform:scaleY(0.45)}
.fx-mai__rays line{stroke:#EAF8FF;stroke-width:4.2;stroke-linecap:round;transform-box:fill-box;transform-origin:center;transition:opacity 0.38s,transform 0.52s cubic-bezier(0.18,1.35,0.32,1)}
.fx-mai__disc{fill:#EAF8FF;transition:fill 0.4s}
.fx-mai__moon-glow{fill:none;stroke:rgba(183,164,255,0.6);stroke-width:1.5;opacity:0;transition:opacity 0.4s}
.fx-mai__cut{transition:transform 0.62s cubic-bezier(0.18,1.18,0.3,1)}
.fx-mai.is-moon .fx-mai__cut{transform:translateX(-14px)}
.fx-mai.is-moon .fx-mai__rays line{opacity:0;transform:scale(0.2)}
.fx-mai.is-moon .fx-mai__disc{fill:#D9CEFF}
.fx-mai.is-moon .fx-mai__moon-glow{opacity:0.8}
.fx-mai__cloud{fill:rgba(234,248,255,0.12);stroke:#EAF8FF;stroke-width:4.4;stroke-linecap:round;stroke-linejoin:round;transform-box:fill-box;transform-origin:center;transition:transform 0.5s cubic-bezier(0.2,1.3,0.35,1)}
.fx-mai__drops line{stroke:#67D4FF;stroke-width:4.4;stroke-linecap:round;opacity:0;transform:translateY(-5px);transition:opacity 0.28s ease,transform 0.45s cubic-bezier(0.2,1.25,0.35,1)}
.fx-mai.is-rain .fx-mai__cloud{transform:translateY(-3px);stroke:#D3F2FF}
.fx-mai.is-rain .fx-mai__drops line{opacity:1;transform:translateY(0);animation:fx-mai-rain 1.05s cubic-bezier(0.4,0,0.7,1) infinite}
.fx-mai.is-rain .fx-mai__drops line:nth-child(2){animation-delay:0.16s}
.fx-mai.is-rain .fx-mai__drops line:nth-child(3){animation-delay:0.32s}
.fx-mai.is-cloud .fx-mai__drops line{opacity:0;transform:translateY(-5px);animation:none}
.fx-mai__mode{transition:transform 0.32s cubic-bezier(0.2,1.55,0.4,1),background 0.25s,color 0.25s,border-color 0.25s,box-shadow 0.3s}
.fx-mai__mode:hover{transform:translateY(-2px);background:rgba(246,248,253,0.09);color:#F6F8FD;border-color:rgba(246,248,253,0.15)}
.fx-mai__mode:active{transform:scale(0.94)}
.fx-mai__mode:focus-visible{outline:2px solid #67D4FF;outline-offset:2px}
.fx-mai__mode.is-on{color:#06131B;background:radial-gradient(circle at 22% 16%,#D9FFF3,#7EF2C6 38%,#5BCFEF 82%,#4B8BD8 100%);border-color:rgba(255,255,255,0.5);font-weight:600;box-shadow:inset 0 1px 0 rgba(255,255,255,0.7),0 8px 18px rgba(0,0,0,0.24)}
.fx-mai__status i{transition:background 0.3s}
@keyframes fx-mai-rain{0%{transform:translateY(-2px);opacity:0.2}35%{opacity:1}100%{transform:translateY(7px);opacity:0}}
@media (prefers-reduced-motion:reduce){.fx-mai__icon,.fx-mai__svg,.fx-mai__layer,.fx-mai__rays line,.fx-mai__disc,.fx-mai__moon-glow,.fx-mai__cut,.fx-mai__cloud,.fx-mai__drops line,.fx-mai__mode,.fx-mai__halo{transition:none !important}.fx-mai.is-rain .fx-mai__drops line{animation:none;opacity:1;transform:none}}
`;

function setup(root) {
  const icon = root.querySelector('[data-icon]');
  const modes = Array.from(root.querySelectorAll('[data-mode]'));
  const pathA = root.querySelector('[data-path="a"]');
  const pathB = root.querySelector('[data-path="b"]');
  const read = root.querySelector('[data-read]');
  const status = root.querySelector('[data-status]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SHAPES = {
    play: { a: [32, 19, 58, 40, 46, 47.2], b: [46, 47.2, 32, 61, 32, 61] },
    pause: { a: [31, 20, 31, 40, 31, 60], b: [49, 20, 49, 40, 49, 60] }
  };

  let mode = 'media';
  let states = { media: 'play', theme: 'sun', weather: 'cloud' };
  let current = SHAPES.play.a.slice();
  let currentB = SHAPES.play.b.slice();
  let raf = 0;

  function toD(coords, coordsB) {
    return 'M ' + coords[0] + ' ' + coords[1] + ' L ' + coords[2] + ' ' + coords[3] + ' L ' + coords[4] + ' ' + coords[5];
  }

  function paintPaths(c, d) {
    pathA.setAttribute('d', toD(c));
    pathB.setAttribute('d', toD(d));
  }

  function morphMedia(next) {
    window.cancelAnimationFrame(raf);
    const target = SHAPES[next];
    if (reduce) {
      current = target.a.slice();
      currentB = target.b.slice();
      paintPaths(current, currentB);
      return;
    }
    const from = current.slice();
    const fromB = currentB.slice();
    const start = performance.now();
    const dur = 430;
    function tick(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      current = from.map((v, i) => v + (target.a[i] - v) * eased);
      currentB = fromB.map((v, i) => v + (target.b[i] - v) * eased);
      paintPaths(current, currentB);
      if (t < 1) raf = window.requestAnimationFrame(tick);
      else {
        current = target.a.slice();
        currentB = target.b.slice();
        paintPaths(current, currentB);
      }
    }
    raf = window.requestAnimationFrame(tick);
  }

  function paint() {
    root.classList.toggle('is-media', mode === 'media');
    root.classList.toggle('is-theme', mode === 'theme');
    root.classList.toggle('is-weather', mode === 'weather');
    root.classList.toggle('is-play', states.media === 'play');
    root.classList.toggle('is-pause', states.media === 'pause');
    root.classList.toggle('is-sun', states.theme === 'sun');
    root.classList.toggle('is-moon', states.theme === 'moon');
    root.classList.toggle('is-cloud', states.weather === 'cloud');
    root.classList.toggle('is-rain', states.weather === 'rain');
    modes.forEach((btn) => {
      const on = btn.dataset.mode === mode;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (mode === 'media') {
      const s = states.media;
      read.textContent = 'MEDIA · ' + s.toUpperCase();
      status.textContent = s === 'play' ? 'Playing · stroke-morphed play mark' : 'Paused · two vertical bars';
      icon.setAttribute('aria-label', s === 'play' ? 'Pause media' : 'Play media');
      icon.setAttribute('aria-pressed', s === 'pause' ? 'true' : 'false');
    } else if (mode === 'theme') {
      const s = states.theme;
      read.textContent = 'THEME · ' + s.toUpperCase();
      status.textContent = s === 'sun' ? 'Sun · eight rays, full disc' : 'Moon · mask-cut crescent';
      icon.setAttribute('aria-label', s === 'sun' ? 'Switch to moon' : 'Switch to sun');
      icon.setAttribute('aria-pressed', s === 'moon' ? 'true' : 'false');
    } else {
      const s = states.weather;
      read.textContent = 'WEATHER · ' + s.toUpperCase();
      status.textContent = s === 'cloud' ? 'Cloud · still air' : 'Rain · three falling drops';
      icon.setAttribute('aria-label', s === 'cloud' ? 'Make it rain' : 'Clear the rain');
      icon.setAttribute('aria-pressed', s === 'rain' ? 'true' : 'false');
    }
    icon.dataset.state = states[mode];
    icon.dataset.mode = mode;
  }

  function toggleState() {
    if (mode === 'media') {
      states.media = states.media === 'play' ? 'pause' : 'play';
      morphMedia(states.media);
    } else if (mode === 'theme') {
      states.theme = states.theme === 'sun' ? 'moon' : 'sun';
    } else {
      states.weather = states.weather === 'cloud' ? 'rain' : 'cloud';
    }
    paint();
  }

  function setMode(next) {
    if (next === mode) return;
    mode = next;
    if (mode === 'media') {
      current = SHAPES[states.media].a.slice();
      currentB = SHAPES[states.media].b.slice();
      paintPaths(current, currentB);
    }
    paint();
  }

  function onModeClick(event) { setMode(event.currentTarget.dataset.mode); }
  function onModeKey(event) {
    if (!modes.includes(document.activeElement)) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const i = modes.indexOf(document.activeElement);
      const step = event.key === 'ArrowRight' ? 1 : -1;
      const next = modes[(i + step + modes.length) % modes.length];
      next.focus({ preventScroll: true });
      setMode(next.dataset.mode);
    }
  }

  icon.addEventListener('click', toggleState);
  modes.forEach((btn) => btn.addEventListener('click', onModeClick));
  root.addEventListener('keydown', onModeKey);
  paintPaths(current, currentB);
  paint();

  return () => {
    window.cancelAnimationFrame(raf);
    icon.removeEventListener('click', toggleState);
    modes.forEach((btn) => btn.removeEventListener('click', onModeClick));
    root.removeEventListener('keydown', onModeKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-mai',
  componentName: 'MorphAnimatedIcon'
});

export const mount = component.mount;
export const code = component.code;
export default component;
