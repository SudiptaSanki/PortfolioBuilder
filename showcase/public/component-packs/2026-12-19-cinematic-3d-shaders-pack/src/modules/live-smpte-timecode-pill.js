import { define } from '../_kit.js';

/* 19 — Live SMPTE timecode pill
   A running SMPTE 12M timecode readout in a pill: real elapsed time
   converted to frames at 24, 25 or 30 fps, a blinking record lamp, a
   per-frame strip of lit cells and Run / Pause, Reset and FPS keys. */

export const meta = {
  slug: 'live-smpte-timecode-pill',
  name: 'Live SMPTE timecode pill',
  group: 'Editorial & Telemetry Micro-UI',
  blurb: 'A running SMPTE timecode pill: real elapsed time counted in frames at 24, 25 or 30 fps with a blinking record lamp, a lit frame strip and Run / Pause, Reset and FPS keys. Click or Space pauses; aria-pressed reports the run state.',
  hint: 'click pill or press Space to pause · Reset · FPS'
};

const html = `
<div class="fx-tc" data-root>
  <span class="fx-tc__grid" aria-hidden="true"></span>

  <div class="fx-tc__stack">
    <div class="fx-tc__pill" data-pill tabindex="0" role="button" aria-pressed="true" aria-label="Timecode running — press to pause">
      <span class="fx-tc__rec" data-rec aria-hidden="true"></span>
      <span class="fx-tc__label">TC</span>
      <span class="fx-tc__digits" data-digits>01:00:00:00</span>
      <span class="fx-tc__fps" data-fpsbadge>24P</span>
    </div>

    <div class="fx-tc__strip" data-strip aria-hidden="true"></div>

    <div class="fx-tc__row">
      <span class="fx-tc__meta"><i>START</i> 01:00:00:00</span>
      <span class="fx-tc__read" data-read>FRAME 0000 · 24 FPS</span>
    </div>
  </div>

  <div class="fx-tc__hud">
    <span class="fx-tc__tag"><i aria-hidden="true"></i>SMPTE 12M · TIMECODE</span>
    <span class="fx-tc__hudread" data-hudread>RUNNING · 24 FPS</span>
  </div>

  <div class="fx-tc__keys">
    <button class="fx-tc__key" type="button" data-run aria-pressed="true">Pause</button>
    <button class="fx-tc__key" type="button" data-reset>Reset</button>
    <button class="fx-tc__key" type="button" data-fps>FPS · 24</button>
    <span class="fx-tc__note" data-note>SPACE TOGGLES · R RESETS · F CYCLES FPS</span>
  </div>
</div>
`;

const css = `
.fx-tc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(72% 64% at 50% 46%,#17141A,#0A090C 76%);color:#F5F0E6;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-tc,.fx-tc *,.fx-tc *::before,.fx-tc *::after{box-sizing:border-box}
.fx-tc [data-root]{position:absolute;inset:0}
.fx-tc__grid{position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(rgba(245,240,230,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(245,240,230,.035) 1px,transparent 1px);
  background-size:36px 36px;-webkit-mask-image:radial-gradient(76% 76% at 50% 46%,#000 30%,transparent 100%);
  mask-image:radial-gradient(76% 76% at 50% 46%,#000 30%,transparent 100%)}
.fx-tc__stack{position:absolute;left:8%;right:8%;top:50%;transform:translateY(-52%);display:grid;gap:14px}
.fx-tc__pill{display:flex;align-items:center;gap:12px;padding:16px 20px 14px;border-radius:999px;
  background:linear-gradient(180deg,#17131A,#0C0A0E);border:1px solid rgba(245,240,230,.2);
  box-shadow:0 22px 44px rgba(0,0,0,.6),inset 0 1px 0 rgba(245,240,230,.16),inset 0 -2px 8px rgba(0,0,0,.6);
  cursor:pointer;outline:none;transition:border-color .3s,box-shadow .3s,transform .25s cubic-bezier(.22,1,.36,1)}
.fx-tc__pill:hover{border-color:rgba(244,184,96,.7);box-shadow:0 26px 50px rgba(0,0,0,.64),0 0 28px rgba(244,184,96,.22),inset 0 1px 0 rgba(245,240,230,.2);
  transform:translateY(-2px)}
.fx-tc__pill:focus-visible{box-shadow:0 0 0 2px #6FE3F2,0 22px 44px rgba(0,0,0,.6)}
.fx-tc__rec{width:10px;height:10px;border-radius:50%;flex:none;background:#FB7185;box-shadow:0 0 12px #FB7185;
  animation:fx-tc-pulse 1s steps(2,end) infinite}
.fx-tc.is-paused .fx-tc__rec{background:#6E6659;box-shadow:none;animation:none}
.fx-tc__label{font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.14em;color:#F4B860;
  padding-right:12px;border-right:1px solid rgba(245,240,230,.16);align-self:stretch;display:flex;align-items:center}
.fx-tc__digits{flex:1;font-family:'Commit Mono',ui-monospace,monospace;font-size:clamp(22px,5.6cqw,40px);line-height:1;
  letter-spacing:.02em;color:#F5F0E6;font-variant-numeric:tabular-nums;text-shadow:0 0 22px rgba(244,184,96,.25);white-space:nowrap}
.fx-tc.is-paused .fx-tc__digits{color:#A69F92;text-shadow:none}
.fx-tc__pill:hover .fx-tc__digits{letter-spacing:.045em}
.fx-tc__digits{transition:letter-spacing .3s}
.fx-tc__fps{font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;color:#1A1206;
  background:#F4B860;border-radius:2px;padding:4px 6px 3px;flex:none}
.fx-tc.is-paused .fx-tc__fps{background:#3A363F;color:#A69F92}
.fx-tc__strip{display:flex;gap:3px;height:22px;padding:0 4px}
.fx-tc__strip i{flex:1;border-radius:2px;background:rgba(245,240,230,.1);transition:background .12s,box-shadow .12s,transform .12s}
.fx-tc__strip i.is-lit{background:#F4B860;box-shadow:0 0 10px rgba(244,184,96,.6);transform:scaleY(1.15)}
.fx-tc__strip i.is-past{background:rgba(244,184,96,.32)}
.fx-tc__row{display:flex;align-items:baseline;justify-content:space-between;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.08em;color:rgba(245,240,230,.56)}
.fx-tc__meta i{font-style:normal;color:rgba(245,240,230,.36);margin-right:5px}
.fx-tc__read{color:#6FE3F2;font-variant-numeric:tabular-nums}
.fx-tc__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-tc__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.62);border:1px solid rgba(245,240,230,.2)}
.fx-tc__tag i{width:5px;height:5px;border-radius:50%;background:#FB7185;box-shadow:0 0 7px #FB7185}
.fx-tc__hudread{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
.fx-tc__keys{position:absolute;left:8%;right:8%;bottom:22px;display:flex;align-items:center;gap:8px}
.fx-tc__key{appearance:none;cursor:pointer;padding:6px 11px 5px;border-radius:2px;
  border:1px solid rgba(245,240,230,.26);background:rgba(10,9,12,.66);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.07em;text-transform:uppercase;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-tc__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.12);transform:translateY(-1px)}
.fx-tc__key[aria-pressed="true"]{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.14)}
.fx-tc__note{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.5)}
@keyframes fx-tc-pulse{0%{opacity:1}50%{opacity:.25}100%{opacity:1}}
@container (max-width:460px){
  .fx-tc__note{display:none}
  .fx-tc__pill{padding:13px 14px 11px;gap:9px}
  .fx-tc__stack{gap:11px}
  .fx-tc__row{font-size:5.5px}
  .fx-tc__keys{bottom:26px}
}
@media (prefers-reduced-motion: reduce){
  .fx-tc__rec{animation:none}
  .fx-tc__pill,.fx-tc__key,.fx-tc__strip i,.fx-tc__digits{transition:none}
}
`;

const twHtml = `
<div class="fx-tc relative h-full w-full overflow-hidden bg-[radial-gradient(72%_64%_at_50%_46%,#17141A,#0A090C_76%)] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(245,240,230,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(245,240,230,0.035)_1px,transparent_1px)] bg-[length:36px_36px] [mask-image:radial-gradient(76%_76%_at_50%_46%,#000_30%,transparent_100%)]" aria-hidden="true"></span>

  <div class="absolute inset-x-[8%] top-1/2 grid -translate-y-[52%] gap-3.5">
    <div class="fx-tc__pill flex cursor-pointer items-center gap-3 rounded-full border border-white/20 bg-[linear-gradient(180deg,#17131A,#0C0A0E)] px-5 pb-[14px] pt-4 shadow-[0_22px_44px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(245,240,230,0.16)] outline-none" data-pill tabindex="0" role="button" aria-pressed="true" aria-label="Timecode running — press to pause">
      <span class="fx-tc__rec size-2.5 flex-none rounded-full bg-[#FB7185] shadow-[0_0_12px_#FB7185]" data-rec aria-hidden="true"></span>
      <span class="flex items-center self-stretch border-r border-white/15 pr-3 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] tracking-[0.14em] text-[#F4B860]">TC</span>
      <span class="fx-tc__digits flex-1 whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[clamp(22px,5.6cqw,40px)] leading-none tracking-[0.02em] tabular-nums" data-digits>01:00:00:00</span>
      <span class="flex-none rounded-sm bg-[#F4B860] px-1.5 pb-[3px] pt-1 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] tracking-[0.08em] text-[#1A1206]" data-fpsbadge>24P</span>
    </div>

    <div class="fx-tc__strip flex h-[22px] gap-[3px] px-1" data-strip aria-hidden="true"></div>

    <div class="flex items-baseline justify-between font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.08em] text-white/55">
      <span><i class="mr-1 not-italic text-white/35">START</i> 01:00:00:00</span>
      <span class="tabular-nums text-[#6FE3F2]" data-read>FRAME 0000 · 24 FPS</span>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.62)] px-2 pb-[3px] pt-1"><i class="size-[5px] rounded-full bg-[#FB7185] shadow-[0_0_7px_#FB7185]" aria-hidden="true"></i>SMPTE 12M · TIMECODE</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-hudread>RUNNING · 24 FPS</span>
  </div>

  <div class="absolute inset-x-[8%] bottom-[22px] flex items-center gap-2">
    <button class="fx-tc__key cursor-pointer rounded-sm border border-[#F4B860] bg-[rgba(244,184,96,0.14)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em] text-[#F4B860]" type="button" data-run aria-pressed="true">Pause</button>
    <button class="fx-tc__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-reset>Reset</button>
    <button class="fx-tc__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-fps>FPS · 24</button>
    <span class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/50" data-note>SPACE TOGGLES · R RESETS · F CYCLES FPS</span>
  </div>
</div>
`;

const twCss = `
.fx-tc__pill{transition:border-color_0.3s,box-shadow_0.3s,transform_0.25s_cubic-bezier(0.22,1,0.36,1)}
.fx-tc__pill:hover{border-color:rgba(244,184,96,0.7);box-shadow:0_26px_50px_rgba(0,0,0,0.64),0_0_28px_rgba(244,184,96,0.22);transform:translateY(-2px)}
.fx-tc__pill:focus-visible{box-shadow:0_0_0_2px_#6FE3F2,0_22px_44px_rgba(0,0,0,0.6)}
.fx-tc__rec{animation:fx-tc-pulse_1s_steps(2,end)_infinite}
.fx-tc.is-paused .fx-tc__rec{background:#6E6659;box-shadow:none;animation:none}
.fx-tc.is-paused .fx-tc__digits{color:#A69F92;text-shadow:none}
.fx-tc__digits{transition:letter-spacing_0.3s}
.fx-tc__pill:hover .fx-tc__digits{letter-spacing:0.045em}
.fx-tc.is-paused .fx-tc__fps{background:#3A363F;color:#A69F92}
.fx-tc__strip i{flex:1;border-radius:2px;background:rgba(245,240,230,0.1);transition:background_0.12s,box-shadow_0.12s,transform_0.12s}
.fx-tc__strip i.is-lit{background:#F4B860;box-shadow:0_0_10px_rgba(244,184,96,0.6);transform:scaleY(1.15)}
.fx-tc__strip i.is-past{background:rgba(244,184,96,0.32)}
.fx-tc__key{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-tc__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.12);transform:translateY(-1px)}
.fx-tc__key[aria-pressed="true"]{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.14)}
@keyframes fx-tc-pulse{0%{opacity:1}50%{opacity:0.25}100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.fx-tc__rec{animation:none}.fx-tc__pill,.fx-tc__key,.fx-tc__strip i,.fx-tc__digits{transition:none}}
`;

function setup(root) {
  const pill = root.querySelector('[data-pill]');
  const digits = root.querySelector('[data-digits]');
  const badge = root.querySelector('[data-fpsbadge]');
  const strip = root.querySelector('[data-strip]');
  const read = root.querySelector('[data-read]');
  const hudread = root.querySelector('[data-hudread]');
  const runBtn = root.querySelector('[data-run]');
  const resetBtn = root.querySelector('[data-reset]');
  const fpsBtn = root.querySelector('[data-fps]');
  const note = root.querySelector('[data-note]');
  const FPS = [24, 25, 30];
  let fps = 24;
  let running = true;
  let elapsed = 0; // ms accumulated
  let stamp = 0;
  let raf = 0;
  let cells = [];
  let lastShown = '';

  function buildStrip() {
    strip.innerHTML = '';
    cells = [];
    for (let i = 0; i < fps; i += 1) {
      const cell = document.createElement('i');
      if (i === 0) cell.className = 'is-lit';
      strip.appendChild(cell);
      cells.push(cell);
    }
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function render() {
    const totalFrames = Math.floor((elapsed / 1000) * fps);
    const ff = totalFrames % fps;
    const totalSec = Math.floor(totalFrames / fps);
    const ss = totalSec % 60;
    const mm = Math.floor(totalSec / 60) % 60;
    const hh = Math.floor(totalSec / 3600) % 24;
    const text = pad((hh + 1) % 24) + ':' + pad(mm) + ':' + pad(ss) + ':' + pad(ff);
    if (text !== lastShown) {
      lastShown = text;
      digits.textContent = text;
    }
    cells.forEach((cell, i) => {
      cell.classList.toggle('is-lit', i === ff);
      cell.classList.toggle('is-past', i < ff);
      if (i === 0 && ff !== 0) cell.classList.remove('is-lit');
    });
    read.textContent = 'FRAME ' + String(totalFrames).padStart(4, '0') + ' · ' + fps + ' FPS';
  }

  function loop(now) {
    raf = 0;
    if (!running) return;
    if (!stamp) stamp = now;
    elapsed += now - stamp;
    stamp = now;
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function startLoop() {
    stamp = 0;
    if (!raf) raf = window.requestAnimationFrame(loop);
  }

  function setRunning(next) {
    running = next;
    root.classList.toggle('is-paused', !running);
    pill.setAttribute('aria-pressed', running ? 'true' : 'false');
    pill.setAttribute('aria-label', running ? 'Timecode running — press to pause' : 'Timecode paused — press to run');
    runBtn.setAttribute('aria-pressed', running ? 'true' : 'false');
    runBtn.textContent = running ? 'Pause' : 'Run';
    hudread.textContent = (running ? 'RUNNING' : 'PAUSED') + ' · ' + fps + ' FPS';
    if (running) startLoop();
    else if (raf) { window.cancelAnimationFrame(raf); raf = 0; }
  }

  function toggle() { setRunning(!running); }

  function reset() {
    elapsed = 0;
    stamp = 0;
    lastShown = '';
    render();
    note.textContent = 'RESET TO 01:00:00:00';
  }

  function cycleFps() {
    fps = FPS[(FPS.indexOf(fps) + 1) % FPS.length];
    badge.textContent = fps + 'P';
    fpsBtn.textContent = 'FPS · ' + fps;
    hudread.textContent = (running ? 'RUNNING' : 'PAUSED') + ' · ' + fps + ' FPS';
    buildStrip();
    lastShown = '';
    render();
  }

  function onPillClick() { toggle(); }
  function onPillKey(event) {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); }
  }
  function onRun() { toggle(); }
  function onReset() { reset(); }
  function onFps() { cycleFps(); }
  function onDocKey(event) {
    const tag = document.activeElement ? document.activeElement.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (event.key === ' ' && document.activeElement === document.body) toggle();
  }

  pill.addEventListener('click', onPillClick);
  pill.addEventListener('keydown', onPillKey);
  runBtn.addEventListener('click', onRun);
  resetBtn.addEventListener('click', onReset);
  fpsBtn.addEventListener('click', onFps);
  root.addEventListener('keydown', onDocKey);

  buildStrip();
  render();
  startLoop();

  return () => {
    window.cancelAnimationFrame(raf);
    pill.removeEventListener('click', onPillClick);
    pill.removeEventListener('keydown', onPillKey);
    runBtn.removeEventListener('click', onRun);
    resetBtn.removeEventListener('click', onReset);
    fpsBtn.removeEventListener('click', onFps);
    root.removeEventListener('keydown', onDocKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tc',
  componentName: 'LiveSmpteTimecodePill'
});

export const mount = component.mount;
export const code = component.code;
export default component;
