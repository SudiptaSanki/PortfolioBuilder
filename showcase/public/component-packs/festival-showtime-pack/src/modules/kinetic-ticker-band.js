import { define } from '../_kit.js';

/* 12 — Kinetic ticker band
   Two skewed ticker bands run against each other. Drag to throw the
   speed, pause to stop it, and the readout tells you the multiplier. */

export const meta = {
  slug: 'kinetic-ticker-band',
  name: 'Kinetic ticker band',
  group: 'Scroll & Motion',
  blurb: 'Two counter-running skewed ticker bands whose speed you can throw by dragging, with pause and a live multiplier readout.',
  hint: 'drag the bands, press pause'
};

const PHRASE = 'NOCTURNE 26 ✳ FIVE NIGHTS ✳ RIVERSIDE ✳ 48 ACTS ✳ ';

const repeat = (text, times) => new Array(times).fill(text).join('');

const html = `
<div class="fx-kt">
  <div class="fx-kt__bands" data-field>
    <div class="fx-kt__band fx-kt__band--lime">
      <div class="fx-kt__track" data-track-a><span>${repeat(PHRASE, 4)}</span><span>${repeat(PHRASE, 4)}</span></div>
    </div>
    <div class="fx-kt__band fx-kt__band--pink">
      <div class="fx-kt__track" data-track-b><span>${repeat(PHRASE, 4)}</span><span>${repeat(PHRASE, 4)}</span></div>
    </div>
    <div class="fx-kt__band fx-kt__band--ghost">
      <div class="fx-kt__track" data-track-c><span>${repeat('GATES 17:00 ✳ LAST ACT 23:30 ✳ ', 4)}</span><span>${repeat('GATES 17:00 ✳ LAST ACT 23:30 ✳ ', 4)}</span></div>
    </div>
  </div>

  <div class="fx-kt__hud">
    <p class="fx-kt__kicker">KINETIC TICKER</p>
    <div class="fx-kt__controls">
      <span class="fx-kt__read" data-read>1.0×</span>
      <button class="fx-kt__pause" type="button" data-pause aria-pressed="false">Pause</button>
    </div>
  </div>
  <p class="fx-kt__hint">DRAG TO THROW · CLICK PAUSE TO STOP</p>
</div>
`;

const css = `
.fx-kt{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;cursor:grab;touch-action:pan-y}
.fx-kt.is-drag{cursor:grabbing}
.fx-kt *,.fx-kt *::before,.fx-kt *::after{box-sizing:border-box}
.fx-kt__bands{position:absolute;left:-12%;right:-12%;top:50%;transform:translateY(-50%) rotate(-7deg);
  display:flex;flex-direction:column;gap:8px}
.fx-kt__band{overflow:hidden;padding:8px 0;white-space:nowrap}
.fx-kt__band--lime{background:#C8FF00;transform:rotate(3.5deg)}
.fx-kt__band--pink{background:#EC4899;z-index:2;box-shadow:0 18px 40px rgba(0,0,0,.45)}
.fx-kt__band--ghost{background:#141B24;border-top:1px solid rgba(233,239,246,.16);
  border-bottom:1px solid rgba(233,239,246,.16);transform:rotate(-2deg)}
.fx-kt__track{display:flex;width:max-content;will-change:transform}
.fx-kt__track span{display:block;font-size:24px;line-height:1;letter-spacing:.06em;font-weight:600;
  text-transform:uppercase;color:#0D1117;padding-right:10px}
.fx-kt__band--pink .fx-kt__track span{color:#20060F}
.fx-kt__band--ghost .fx-kt__track span{font-family:'Commit Mono',ui-monospace,monospace;font-size:12px;
  letter-spacing:.2em;color:#8492A2;font-weight:400}
.fx-kt__hud{position:absolute;left:18px;top:14px;right:18px;display:flex;align-items:center;
  justify-content:space-between;gap:10px}
.fx-kt__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.24em;color:#8492A2}
.fx-kt__controls{display:flex;align-items:center;gap:8px}
.fx-kt__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#C8FF00;
  min-width:34px;text-align:right}
.fx-kt__pause{appearance:none;cursor:pointer;border:1px solid rgba(233,239,246,.24);border-radius:999px;
  background:rgba(13,17,23,.6);color:#C7D3E0;padding:5px 11px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7.5px;letter-spacing:.1em;transition:border-color .2s,color .2s}
.fx-kt__pause:hover{border-color:#C8FF00;color:#C8FF00}
.fx-kt__pause:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-kt__pause.is-on{border-color:#EC4899;color:#EC4899}
.fx-kt__hint{position:absolute;left:18px;bottom:14px;margin:0;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7px;letter-spacing:.16em;color:#5B6878}
@media (prefers-reduced-motion:reduce){.fx-kt__track{will-change:auto}}
`;

const twHtml = `
<div class="fx-kt relative h-full w-full cursor-grab overflow-hidden bg-[#0D1117] text-[#E9EFF6] font-sans [touch-action:pan-y]">
  <div class="absolute inset-x-[-12%] top-1/2 flex -translate-y-1/2 rotate-[-7deg] flex-col gap-2" data-field>
    <div class="fx-kt__band overflow-hidden whitespace-nowrap bg-[#C8FF00] py-2 [transform:rotate(3.5deg)]">
      <div class="fx-kt__track flex w-max will-change-transform" data-track-a><span>${repeat(PHRASE, 4)}</span><span>${repeat(PHRASE, 4)}</span></div>
    </div>
    <div class="fx-kt__band z-[2] overflow-hidden whitespace-nowrap bg-[#EC4899] py-2 shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
      <div class="fx-kt__track flex w-max will-change-transform" data-track-b><span>${repeat(PHRASE, 4)}</span><span>${repeat(PHRASE, 4)}</span></div>
    </div>
    <div class="fx-kt__band overflow-hidden whitespace-nowrap border-y border-[rgba(233,239,246,0.16)] bg-[#141B24] py-2 [transform:rotate(-2deg)]">
      <div class="fx-kt__track flex w-max will-change-transform" data-track-c><span>${repeat('GATES 17:00 ✳ LAST ACT 23:30 ✳ ', 4)}</span><span>${repeat('GATES 17:00 ✳ LAST ACT 23:30 ✳ ', 4)}</span></div>
    </div>
  </div>

  <div class="absolute inset-x-[18px] top-3.5 flex items-center justify-between gap-2.5">
    <p class="m-0 font-mono text-[7.5px] tracking-[0.24em] text-[#8492A2]">KINETIC TICKER</p>
    <div class="flex items-center gap-2">
      <span class="min-w-[34px] text-right font-mono text-[8px] tracking-[0.1em] text-[#C8FF00]" data-read>1.0×</span>
      <button class="cursor-pointer appearance-none rounded-full border border-[rgba(233,239,246,0.24)] bg-[rgba(13,17,23,0.6)] px-[11px] py-[5px] font-mono text-[7.5px] tracking-[0.1em] text-[#C7D3E0] hover:border-[#C8FF00] hover:text-[#C8FF00]" type="button" data-pause aria-pressed="false">Pause</button>
    </div>
  </div>
  <p class="absolute bottom-3.5 left-[18px] m-0 font-mono text-[7px] tracking-[0.16em] text-[#5B6878]">DRAG TO THROW · CLICK PAUSE TO STOP</p>
</div>
`;

const twCss = `
.fx-kt.is-drag{cursor:grabbing}
.fx-kt__track span{display:block;padding-right:10px;font-size:24px;line-height:1;letter-spacing:.06em;font-weight:600;text-transform:uppercase;color:#0D1117}
.fx-kt__band:nth-child(2) .fx-kt__track span{color:#20060F}
.fx-kt__band:nth-child(3) .fx-kt__track span{font-family:'Commit Mono',ui-monospace,monospace;font-size:12px;letter-spacing:.2em;color:#8492A2;font-weight:400}
.fx-kt__pause.is-on{border-color:#EC4899;color:#EC4899}
.fx-kt__pause:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
`;

function setup(root) {
  const tracks = ['a', 'b', 'c'].map((key) => root.querySelector('[data-track-' + key + ']'));
  const read = root.querySelector('[data-read]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ac = new AbortController();
  const signal = ac.signal;
  const offsets = [0, 0, 0];
  const dirs = [1, -1, 1];
  const widths = [0, 0, 0];
  let speed = 1;
  let paused = reduce;
  let raf = 0;
  let last = 0;
  let dragging = false;
  let dragStart = 0;
  let dragSpeed = 1;

  function measure() {
    tracks.forEach((track, i) => {
      widths[i] = track.scrollWidth / 2 || 1;
    });
  }

  function paint() {
    tracks.forEach((track, i) => {
      track.style.transform = 'translate3d(' + (-offsets[i]).toFixed(2) + 'px,0,0)';
    });
    read.textContent = paused ? 'HOLD' : speed.toFixed(1) + '×';
  }

  function tick(time) {
    if (!last) last = time;
    const dt = Math.min(64, time - last) / 1000;
    last = time;
    if (!paused) {
      tracks.forEach((track, i) => {
        offsets[i] += dirs[i] * 62 * speed * dt;
        const w = widths[i] || 1;
        if (offsets[i] >= w) offsets[i] -= w;
        if (offsets[i] < 0) offsets[i] += w;
      });
      paint();
    }
    raf = window.requestAnimationFrame(tick);
  }

  function pointerDown(event) {
    dragging = true;
    dragStart = event.clientX;
    dragSpeed = speed;
    root.classList.add('is-drag');
  }

  function pointerMove(event) {
    if (!dragging) return;
    const delta = (event.clientX - dragStart) / 90;
    speed = Math.max(0.2, Math.min(6, dragSpeed + delta));
    if (paused) {
      paused = false;
      pauseBtn.classList.remove('is-on');
      pauseBtn.textContent = 'Pause';
      pauseBtn.setAttribute('aria-pressed', 'false');
    }
    paint();
  }

  function pointerUp() {
    if (!dragging) return;
    dragging = false;
    root.classList.remove('is-drag');
  }

  pauseBtn.addEventListener('click', () => {
    paused = !paused;
    pauseBtn.classList.toggle('is-on', paused);
    pauseBtn.textContent = paused ? 'Play' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    paint();
  }, { signal });

  root.addEventListener('pointerdown', pointerDown, { signal });
  root.addEventListener('pointermove', pointerMove, { signal });
  root.addEventListener('pointerup', pointerUp, { signal });
  root.addEventListener('pointercancel', pointerUp, { signal });
  window.addEventListener('resize', measure, { signal });

  measure();
  paint();
  if (!reduce) raf = window.requestAnimationFrame(tick);
  else pauseBtn.classList.add('is-on');

  return () => {
    ac.abort();
    if (raf) window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-kt',
  componentName: 'KineticTickerBand'
});

export const mount = component.mount;
export const code = component.code;
export default component;
