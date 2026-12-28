import { define } from '../_kit.js';

/* 06 — Kitchen timer crown
   A brushed-brass kitchen timer with a knurled crown you twist by hand.
   Drag around the crown, roll the wheel or step with the arrow keys to set
   zero to sixty minutes; Start counts the ring down in real seconds, Reset
   snaps it back to fifteen. The bezel turns, the ring depletes, the face ticks. */

export const meta = {
  slug: 'kitchen-timer-crown',
  name: 'Kitchen timer crown',
  group: 'Studio Instruments & Switches',
  use: 'Focus / darkroom timer',
  pairing: 'A minute-accurate countdown for pomodoro trays, darkroom sessions and lab benches, set by twisting the crown or stepping the keys.',
  blurb: 'A brushed-brass kitchen timer with a knurled crown you twist by hand. Drag around the crown, scroll the wheel or step with arrow keys to set zero to sixty minutes; Start counts the ring down in real seconds and the bezel turns as the minutes move.',
  hint: 'drag around the crown · press Start and watch the ring run down',
  keyboard: 'Arrow keys ±1 min (Shift ±5); Home / End 0 / 60; mouse wheel ±1; Start / Pause toggles the countdown.',
  recipe: 'The crown exposes the set length through aria-valuetext (“N minutes”). Mirror [data-time] or watch root[data-run=\"on\"] and root[data-done=\"on\"] to wire a real timer.'
};

const html = `
<div class="fx-tskt__inner" data-root>
  <div class="fx-tskt__crown" data-crown role="slider" tabindex="0" aria-label="Timer length in minutes" aria-valuemin="0" aria-valuemax="60" aria-valuenow="15">
    <span class="fx-tskt__knurl" aria-hidden="true"><i></i></span>
    <span class="fx-tskt__face">
      <span class="fx-tskt__ring" aria-hidden="true"></span>
      <span class="fx-tskt__marks" aria-hidden="true"><i>00</i><i>15</i><i>30</i><i>45</i></span>
      <span class="fx-tskt__time" data-time>15:00</span>
      <span class="fx-tskt__unit">min : sec</span>
    </span>
  </div>
  <p class="fx-tskt__read" data-read aria-live="polite">Crown set · 15:00</p>
  <div class="fx-tskt__bar">
    <button class="fx-tskt__act fx-tskt__act--go" type="button" data-go aria-pressed="false">Start</button>
    <button class="fx-tskt__act" type="button" data-reset>Reset</button>
  </div>
</div>
`;

const css = `
.fx-tskt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tskt,.fx-tskt *,.fx-tskt *::before,.fx-tskt *::after{box-sizing:border-box}
.fx-tskt__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:14px;background:radial-gradient(86% 82% at 50% 36%,#222931 0%,#13171C 60%,#0B0E12 100%)}
.fx-tskt__crown{--rot:90deg;--frac:.25;position:relative;width:188px;height:188px;flex:none;border-radius:50%;cursor:grab;outline:none;touch-action:none;box-shadow:0 26px 44px rgba(0,0,0,.55)}
.fx-tskt__crown:focus-visible{outline:2px solid #2DD4BF;outline-offset:6px}
.fx-tskt__crown:active{cursor:grabbing}
.fx-tskt__knurl{position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(#F4A261 0 2.4deg,#7E4A22 2.4deg 5deg,#C17B3E 5deg 7.4deg,#5E3417 7.4deg 10deg);transform:rotate(var(--rot));transition:transform .2s cubic-bezier(.2,1.3,.35,1);box-shadow:inset 0 2px 0 rgba(255,230,200,.4),inset 0 -3px 6px rgba(40,20,6,.55)}
.fx-tskt__crown.is-drag .fx-tskt__knurl{transition:none}
.fx-tskt__knurl i{position:absolute;left:50%;top:5px;width:5px;height:16px;margin-left:-2.5px;border-radius:3px;background:#2DD4BF;box-shadow:0 0 8px rgba(45,212,191,.7)}
.fx-tskt__face{position:absolute;inset:17px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;background:radial-gradient(circle at 50% 30%,#2B333D 0%,#181E25 56%,#0C1014 100%);box-shadow:inset 0 2px 0 rgba(255,255,255,.14),inset 0 -8px 16px rgba(0,0,0,.6),0 0 0 2px rgba(18,21,26,.9)}
.fx-tskt__ring{position:absolute;inset:5px;border-radius:50%;background:conic-gradient(#2DD4BF calc(var(--frac) * 1turn),rgba(230,237,243,.12) 0);-webkit-mask:radial-gradient(circle,transparent 78%,#000 79% 93%,transparent 94%);mask:radial-gradient(circle,transparent 78%,#000 79% 93%,transparent 94%);transition:background .2s linear}
.fx-tskt[data-done="on"] .fx-tskt__ring{background:conic-gradient(#F4A261 1turn,rgba(230,237,243,.12) 0);animation:fx-tskt-pulse .9s ease-in-out infinite}
@keyframes fx-tskt-pulse{0%,100%{opacity:1}50%{opacity:.35}}
.fx-tskt[data-run="on"] .fx-tskt__ring{background:conic-gradient(#F4A261 calc(var(--frac) * 1turn),rgba(230,237,243,.12) 0)}
.fx-tskt__marks{position:absolute;inset:0;pointer-events:none}
.fx-tskt__marks i{position:absolute;font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.04em;color:rgba(196,207,216,.62);font-variant-numeric:tabular-nums}
.fx-tskt__marks i:nth-child(1){left:50%;top:9px;transform:translateX(-50%)}
.fx-tskt__marks i:nth-child(2){right:11px;top:50%;transform:translateY(-50%)}
.fx-tskt__marks i:nth-child(3){left:50%;bottom:9px;transform:translateX(-50%)}
.fx-tskt__marks i:nth-child(4){left:11px;top:50%;transform:translateY(-50%)}
.fx-tskt__time{position:relative;font-family:'Commit Mono',ui-monospace,monospace;font-size:30px;font-weight:700;letter-spacing:-.04em;line-height:1;color:#E6EDF3;font-variant-numeric:tabular-nums}
.fx-tskt[data-run="on"] .fx-tskt__time{color:#FBD3A8}
.fx-tskt[data-done="on"] .fx-tskt__time{color:#F4A261}
.fx-tskt__unit{position:relative;margin-top:3px;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.18em;color:rgba(196,207,216,.54)}
.fx-tskt__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.07em;color:#2DD4BF;font-variant-numeric:tabular-nums;text-align:center}
.fx-tskt[data-run="on"] .fx-tskt__read{color:#F4A261}
.fx-tskt__bar{display:flex;gap:8px}
.fx-tskt__act{appearance:none;min-height:44px;min-width:96px;padding:0 20px;border-radius:999px;border:1px solid rgba(230,237,243,.18);background:rgba(230,237,243,.05);color:#D6DEE4;font-family:inherit;font-size:12px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1),box-shadow .24s}
.fx-tskt__act--go{background:linear-gradient(135deg,#9BF3E7,#2DD4BF 58%,#0F766E);border-color:transparent;color:#06201D;box-shadow:0 8px 18px rgba(45,212,191,.26),inset 0 1px 0 rgba(255,255,255,.5)}
.fx-tskt__act:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tskt__act:active{transform:scale(.95)}
@media (hover:hover){
  .fx-tskt__act:hover{transform:translateY(-1px);background:rgba(230,237,243,.12);color:#F4F7F8}
  .fx-tskt__act--go:hover{background:linear-gradient(135deg,#C4F8F0,#2DD4BF 60%);color:#06201D}
}
.fx-tskt[data-run="on"] .fx-tskt__act--go{background:linear-gradient(135deg,#FBD3A8,#F4A261 58%,#B4652E);color:#26170B;box-shadow:0 8px 18px rgba(244,162,97,.26),inset 0 1px 0 rgba(255,255,255,.5)}
@container (max-width:390px){
  .fx-tskt__inner{padding:10px;gap:7px}
  .fx-tskt__crown{width:158px;height:158px}
  .fx-tskt__face{inset:14px}
  .fx-tskt__time{font-size:26px}
  .fx-tskt__marks i:nth-child(1){top:12px}
  .fx-tskt__marks i:nth-child(2){right:12px}
  .fx-tskt__marks i:nth-child(3){bottom:12px}
  .fx-tskt__marks i:nth-child(4){left:12px}
  .fx-tskt__act{min-width:84px;padding:0 15px;font-size:11px}
  .fx-tskt__read{font-size:7.5px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tskt__knurl,.fx-tskt__ring,.fx-tskt__act{transition:none !important}
  .fx-tskt[data-done="on"] .fx-tskt__ring{animation:none}
}
`;

const twHtml = `
<div class="fx-tskt__inner absolute inset-0 flex flex-col items-center justify-center gap-2.5 p-3.5" data-root>
  <div class="fx-tskt__crown relative size-[188px] flex-none cursor-grab touch-none rounded-full" data-crown role="slider" tabindex="0" aria-label="Timer length in minutes" aria-valuemin="0" aria-valuemax="60" aria-valuenow="15">
    <span class="fx-tskt__knurl absolute inset-0 rounded-full" aria-hidden="true"><i></i></span>
    <span class="fx-tskt__face absolute inset-[17px] flex flex-col items-center justify-center gap-0.5 rounded-full">
      <span class="fx-tskt__ring absolute inset-[5px] rounded-full" aria-hidden="true"></span>
      <span class="fx-tskt__marks absolute inset-0" aria-hidden="true"><i>00</i><i>15</i><i>30</i><i>45</i></span>
      <span class="fx-tskt__time relative font-[Commit_Mono,ui-monospace,monospace] text-[36px] font-bold leading-none" data-time>15:00</span>
      <span class="fx-tskt__unit relative mt-[3px] font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.18em]">min : sec</span>
    </span>
  </div>
  <p class="fx-tskt__read m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.07em]" data-read aria-live="polite">Crown set · 15:00</p>
  <div class="fx-tskt__bar flex gap-2">
    <button class="fx-tskt__act fx-tskt__act--go min-h-11 min-w-24 cursor-pointer touch-manipulation rounded-full px-5 text-xs font-semibold" type="button" data-go aria-pressed="false">Start</button>
    <button class="fx-tskt__act min-h-11 min-w-24 cursor-pointer touch-manipulation rounded-full px-5 text-xs font-semibold" type="button" data-reset>Reset</button>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const crown = root.querySelector('[data-crown]');
  const timeEl = root.querySelector('[data-time]');
  const readEl = root.querySelector('[data-read]');
  const goBtn = root.querySelector('[data-go]');
  const resetBtn = root.querySelector('[data-reset]');
  const MIN_DEFAULT = 15;
  let minutes = 15;
  let total = 15 * 60;
  let running = false;
  let done = false;
  let tickTimer = 0;
  let dragging = false;
  let lastAngle = 0;

  function fmt(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }
  function paint() {
    const shown = total;
    timeEl.textContent = fmt(shown);
    crown.style.setProperty('--rot', (minutes * 6).toFixed(0) + 'deg');
    crown.style.setProperty('--frac', (Math.max(0, Math.min(60, minutes)) / 60).toFixed(4));
    crown.setAttribute('aria-valuenow', String(minutes));
    crown.setAttribute('aria-valuetext', minutes + ' minutes');
    root.setAttribute('data-run', running ? 'on' : 'off');
    root.setAttribute('data-done', done ? 'on' : 'off');
    goBtn.setAttribute('aria-pressed', running ? 'true' : 'false');
    goBtn.textContent = running ? 'Pause' : 'Start';
    if (done) readEl.textContent = 'Time’s up · twist the crown';
    else if (running) readEl.textContent = 'Running · ' + fmt(shown);
    else readEl.textContent = (total === minutes * 60 ? 'Crown set · ' : 'Paused · ') + fmt(shown);
  }
  function stopTick() {
    if (tickTimer) { window.clearInterval(tickTimer); tickTimer = 0; }
  }
  function startTick() {
    stopTick();
    tickTimer = window.setInterval(function () {
      if (!running) return;
      total = Math.max(0, total - 0.2);
      if (total <= 0) {
        total = 0;
        running = false;
        done = true;
        stopTick();
      }
      paint();
    }, 200);
  }
  function setMinutes(n, keepRun) {
    minutes = Math.max(0, Math.min(60, Math.round(n)));
    total = minutes * 60;
    done = false;
    if (!keepRun) { running = false; stopTick(); }
    paint();
  }
  function angleOf(e) {
    const r = crown.getBoundingClientRect();
    return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI;
  }
  function onDown(e) {
    dragging = true;
    crown.classList.add('is-drag');
    lastAngle = angleOf(e);
    if (crown.setPointerCapture) crown.setPointerCapture(e.pointerId);
    e.preventDefault();
  }
  function onMove(e) {
    if (!dragging) return;
    const a = angleOf(e);
    let diff = a - lastAngle;
    while (diff > 180) diff -= 360;
    while (diff < -180) diff += 360;
    lastAngle = a;
    setMinutes(minutes + diff / 6, false);
  }
  function onUp() { dragging = false; crown.classList.remove('is-drag'); }
  function onKey(e) {
    const step = e.shiftKey ? 5 : 1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setMinutes(minutes + step, false); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setMinutes(minutes - step, false); e.preventDefault(); }
    if (e.key === 'Home') { setMinutes(0, false); e.preventDefault(); }
    if (e.key === 'End') { setMinutes(60, false); e.preventDefault(); }
  }
  function onWheel(e) {
    e.preventDefault();
    setMinutes(minutes + (e.deltaY < 0 ? 1 : -1), false);
  }
  function onGo() {
    if (running) { running = false; stopTick(); paint(); return; }
    if (total <= 0) { setMinutes(minutes > 0 ? minutes : MIN_DEFAULT, false); }
    if (total <= 0) return;
    done = false;
    running = true;
    paint();
    startTick();
  }
  function onReset() {
    stopTick();
    running = false;
    done = false;
    minutes = MIN_DEFAULT;
    total = MIN_DEFAULT * 60;
    paint();
  }

  crown.addEventListener('pointerdown', onDown);
  crown.addEventListener('pointermove', onMove);
  crown.addEventListener('pointerup', onUp);
  crown.addEventListener('pointercancel', onUp);
  crown.addEventListener('keydown', onKey);
  crown.addEventListener('wheel', onWheel, { passive: false });
  goBtn.addEventListener('click', onGo);
  resetBtn.addEventListener('click', onReset);
  paint();

  return function () {
    stopTick();
    crown.removeEventListener('pointerdown', onDown);
    crown.removeEventListener('pointermove', onMove);
    crown.removeEventListener('pointerup', onUp);
    crown.removeEventListener('pointercancel', onUp);
    crown.removeEventListener('keydown', onKey);
    crown.removeEventListener('wheel', onWheel);
    goBtn.removeEventListener('click', onGo);
    resetBtn.removeEventListener('click', onReset);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tskt',
  componentName: 'KitchenTimerCrown'
});

export const mount = component.mount;
export const code = component.code;
export default component;
