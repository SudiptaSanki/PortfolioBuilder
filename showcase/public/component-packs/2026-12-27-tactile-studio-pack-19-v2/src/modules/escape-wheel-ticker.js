import { define } from '../_kit.js';

/* 10 — Escape wheel ticker
   A watchmaker's escape wheel that advances exactly one tooth each second.
   Start it and the wheel snaps 24° per tick with a spring while the pallet
   forks rock left-right and the 60-second scale fills smoothly behind it.
   Tap the wheel to step one tick by hand; Reset returns it to zero. */

export const meta = {
  slug: 'escape-wheel-ticker',
  name: 'Escape wheel ticker',
  group: 'Analog Print, Fabric & Lab Controls',
  use: 'Sync / countdown ticker',
  pairing: 'A 1 Hz progress indicator for uploads, renders and sync states, styled as a watchmaker’s escape wheel that steps one tooth per second.',
  blurb: 'A watchmaker’s escape wheel that advances one tooth every second. Start it and the wheel snaps 24° per tick with a spring, the pallet fork rocks in time and the 60-second scale fills in real seconds; tap the wheel to step a tick by hand.',
  hint: 'press Start · tap the wheel to step a single tick',
  keyboard: 'Tab to the wheel and press Space / Enter to advance one tick; Start / Pause and Reset are native buttons; state is in root[data-ticks].',
  recipe: 'Drive ticks from your own job progress or call the wheel click(); the 60-second scale wraps with ticks % 60. Root[data-run] and root[data-ticks] are the hooks.'
};

const html = `
<div class="fx-tsew__inner" data-root>
  <div class="fx-tsew__top">
    <p class="fx-tsew__read" data-read aria-live="polite">T + 00.0 s · stopped</p>
    <span class="fx-tsew__tag">Escapement · 1 Hz</span>
  </div>
  <div class="fx-tsew__mech">
    <button class="fx-tsew__wheel" type="button" data-step aria-label="Advance the escape wheel one tick">
      <span class="fx-tsew__teeth" aria-hidden="true"></span>
      <span class="fx-tsew__disc" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <span class="fx-tsew__hub" aria-hidden="true"></span>
    </button>
    <span class="fx-tsew__pallet" aria-hidden="true"><i></i></span>
  </div>
  <div class="fx-tsew__track" aria-hidden="true">
    <span class="fx-tsew__ticks"></span>
    <span class="fx-tsew__fill" data-fill></span>
    <span class="fx-tsew__dot" data-dot></span>
  </div>
  <div class="fx-tsew__bar">
    <button class="fx-tsew__act fx-tsew__act--go" type="button" data-go aria-pressed="false">Start</button>
    <button class="fx-tsew__act" type="button" data-reset>Reset</button>
  </div>
</div>
`;

const css = `
.fx-tsew{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tsew,.fx-tsew *,.fx-tsew *::before,.fx-tsew *::after{box-sizing:border-box}
.fx-tsew__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:stretch;justify-content:center;gap:11px;padding:14px 22px 14px;background:radial-gradient(86% 82% at 50% 36%,#1F262D 0%,#13171C 60%,#0B0E12 100%)}
.fx-tsew__top{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.fx-tsew__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tsew[data-run="on"] .fx-tsew__read{color:#F4A261}
.fx-tsew__tag{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;color:rgba(196,207,216,.54);white-space:nowrap}
.fx-tsew__mech{position:relative;align-self:center;width:124px;height:124px;flex:none}
.fx-tsew__wheel{--turn:0deg;appearance:none;position:relative;width:112px;height:112px;margin:6px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;outline:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent;box-shadow:0 14px 28px rgba(0,0,0,.5);transition:transform .26s cubic-bezier(.2,1.5,.4,1)}
.fx-tsew__wheel:focus-visible{outline:2px solid #2DD4BF;outline-offset:5px}
.fx-tsew__wheel:active{transform:scale(.95)}
@media (hover:hover){.fx-tsew__wheel:hover .fx-tsew__disc{filter:brightness(1.18)}}
.fx-tsew__teeth{position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(#F4A261 0 6deg,#8A5226 6deg 9deg,transparent 9deg 22deg);-webkit-mask:radial-gradient(circle,transparent 68%,#000 69% 100%);mask:radial-gradient(circle,transparent 68%,#000 69% 100%);transform:rotate(var(--turn));transition:transform .34s cubic-bezier(.2,1.7,.35,1)}
.fx-tsew__disc{position:absolute;inset:16px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#39434D 0%,#1E252D 56%,#0E1216 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),inset 0 -4px 8px rgba(0,0,0,.6),0 0 0 1px rgba(230,237,243,.14);transform:rotate(var(--turn));transition:transform .34s cubic-bezier(.2,1.7,.35,1)}
.fx-tsew__disc i{position:absolute;left:50%;top:50%;width:5px;height:42%;margin-left:-2.5px;margin-top:-42%;border-radius:3px;background:linear-gradient(180deg,#2DD4BF,#0E7C72);transform-origin:50% 100%}
.fx-tsew__disc i:nth-child(2){transform:rotate(90deg)}
.fx-tsew__disc i:nth-child(3){transform:rotate(180deg)}
.fx-tsew__disc i:nth-child(4){transform:rotate(270deg)}
.fx-tsew__hub{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#FBD3A8,#F4A261 50%,#8A5226);box-shadow:0 1px 3px rgba(0,0,0,.7)}
.fx-tsew__pallet{position:absolute;right:-10px;top:20px;width:34px;height:52px;transform-origin:50% 50%;transform:rotate(calc(var(--rock,0) * 1deg));transition:transform .3s cubic-bezier(.3,1.6,.4,1)}
.fx-tsew__pallet i{position:absolute;inset:0;border-radius:10px;border:3px solid #F4A261;border-top-color:transparent;border-bottom-color:transparent;background:linear-gradient(180deg,transparent 30%,rgba(244,162,97,.2) 50%,transparent 70%);box-shadow:0 4px 10px rgba(0,0,0,.4)}
.fx-tsew__track{position:relative;height:26px;flex:none}
.fx-tsew__ticks{position:absolute;left:0;right:0;top:11px;height:5px;background:repeating-linear-gradient(90deg,rgba(230,237,243,.32) 0 1px,transparent 1px 10px)}
.fx-tsew__fill{position:absolute;left:0;top:12px;height:3px;width:0%;border-radius:2px;background:linear-gradient(90deg,#2DD4BF,#F4A261);transition:width .96s linear}
.fx-tsew__dot{position:absolute;left:0%;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#F4A261;box-shadow:0 0 0 3px rgba(244,162,97,.2),0 0 10px rgba(244,162,97,.7);transition:left .96s linear}
.fx-tsew[data-run="on"] .fx-tsew__dot{background:#2DD4BF;box-shadow:0 0 0 3px rgba(45,212,191,.2),0 0 10px rgba(45,212,191,.7)}
.fx-tsew__bar{display:flex;justify-content:center;gap:8px}
.fx-tsew__act{appearance:none;min-height:44px;min-width:96px;padding:0 20px;border-radius:999px;border:1px solid rgba(230,237,243,.18);background:rgba(230,237,243,.05);color:#D6DEE4;font-family:inherit;font-size:12px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1),box-shadow .24s}
.fx-tsew__act--go{background:linear-gradient(135deg,#9BF3E7,#2DD4BF 58%,#0F766E);border-color:transparent;color:#06201D;box-shadow:0 8px 18px rgba(45,212,191,.26),inset 0 1px 0 rgba(255,255,255,.5)}
.fx-tsew__act:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsew__act:active{transform:scale(.95)}
@media (hover:hover){
  .fx-tsew__act:hover{transform:translateY(-1px);background:rgba(230,237,243,.12);color:#F4F7F8}
  .fx-tsew__act--go:hover{background:linear-gradient(135deg,#C4F8F0,#2DD4BF 60%);color:#06201D}
}
.fx-tsew[data-run="on"] .fx-tsew__act--go{background:linear-gradient(135deg,#FBD3A8,#F4A261 58%,#B4652E);color:#26170B;box-shadow:0 8px 18px rgba(244,162,97,.26),inset 0 1px 0 rgba(255,255,255,.5)}
@container (max-width:390px){
  .fx-tsew__inner{padding:10px 14px;gap:8px}
  .fx-tsew__read{font-size:7.5px}
  .fx-tsew__tag{display:none}
  .fx-tsew__mech{width:104px;height:104px}
  .fx-tsew__wheel{width:94px;height:94px;margin:5px}
  .fx-tsew__pallet{right:-8px;top:16px;width:28px;height:44px}
  .fx-tsew__act{min-width:84px;padding:0 15px;font-size:11px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tsew__teeth,.fx-tsew__disc,.fx-tsew__pallet,.fx-tsew__fill,.fx-tsew__dot,.fx-tsew__act,.fx-tsew__wheel{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tsew__inner absolute inset-0 flex flex-col justify-center gap-[11px] px-[22px] py-3.5" data-root>
  <div class="fx-tsew__top flex items-baseline justify-between gap-2.5">
    <p class="fx-tsew__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">T + 00.0 s · stopped</p>
    <span class="fx-tsew__tag font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.12em]">Escapement · 1 Hz</span>
  </div>
  <div class="fx-tsew__mech relative h-[124px] w-[124px] flex-none self-center">
    <button class="fx-tsew__wheel relative m-1.5 size-[112px] cursor-pointer touch-manipulation rounded-full border-0 bg-transparent p-0" type="button" data-step aria-label="Advance the escape wheel one tick">
      <span class="fx-tsew__teeth absolute inset-0 rounded-full" aria-hidden="true"></span>
      <span class="fx-tsew__disc absolute inset-4 rounded-full" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <span class="fx-tsew__hub absolute left-1/2 top-1/2 rounded-full" aria-hidden="true"></span>
    </button>
    <span class="fx-tsew__pallet absolute" aria-hidden="true"><i></i></span>
  </div>
  <div class="fx-tsew__track relative h-[26px] flex-none" aria-hidden="true">
    <span class="fx-tsew__ticks absolute"></span>
    <span class="fx-tsew__fill absolute" data-fill></span>
    <span class="fx-tsew__dot absolute" data-dot></span>
  </div>
  <div class="fx-tsew__bar flex justify-center gap-2">
    <button class="fx-tsew__act fx-tsew__act--go min-h-11 min-w-24 cursor-pointer touch-manipulation rounded-full px-5 text-xs font-semibold" type="button" data-go aria-pressed="false">Start</button>
    <button class="fx-tsew__act min-h-11 min-w-24 cursor-pointer touch-manipulation rounded-full px-5 text-xs font-semibold" type="button" data-reset>Reset</button>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const wheel = root.querySelector('[data-step]');
  const fill = root.querySelector('[data-fill]');
  const dot = root.querySelector('[data-dot]');
  const readEl = root.querySelector('[data-read]');
  const goBtn = root.querySelector('[data-go]');
  const resetBtn = root.querySelector('[data-reset]');
  let ticks = 0;
  let running = false;
  let timer = 0;

  function paint() {
    const turn = ticks * 24;
    wheel.style.setProperty('--turn', turn + 'deg');
    wheel.style.setProperty('--rock', String(ticks % 2 === 0 ? -5 : 5));
    const pct = ((ticks % 60) / 60) * 100;
    fill.style.width = pct + '%';
    dot.style.left = pct + '%';
    root.setAttribute('data-run', running ? 'on' : 'off');
    root.setAttribute('data-ticks', String(ticks));
    goBtn.setAttribute('aria-pressed', running ? 'true' : 'false');
    goBtn.textContent = running ? 'Pause' : 'Start';
    readEl.textContent = 'T + ' + (ticks < 10 ? '0' : '') + ticks + '.0 s · ' + (running ? 'running' : ticks === 0 ? 'stopped' : 'paused');
  }
  function step() { ticks += 1; paint(); }
  function stopTick() { if (timer) { window.clearInterval(timer); timer = 0; } }
  function startTick() {
    stopTick();
    timer = window.setInterval(function () { if (running) step(); }, 1000);
  }
  function onGo() {
    if (running) { running = false; stopTick(); paint(); return; }
    running = true;
    paint();
    startTick();
  }
  function onStep() { step(); }
  function onReset() { stopTick(); running = false; ticks = 0; paint(); }

  goBtn.addEventListener('click', onGo);
  resetBtn.addEventListener('click', onReset);
  wheel.addEventListener('click', onStep);
  paint();

  return function () {
    stopTick();
    goBtn.removeEventListener('click', onGo);
    resetBtn.removeEventListener('click', onReset);
    wheel.removeEventListener('click', onStep);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tsew',
  componentName: 'EscapeWheelTicker'
});

export const mount = component.mount;
export const code = component.code;
export default component;
