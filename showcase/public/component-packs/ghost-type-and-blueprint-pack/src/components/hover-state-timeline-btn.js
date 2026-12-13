import { define } from '../_kit.js';

/* 23 — Hover state timeline button
   A button that publishes its own state timeline: hovering arms it over
   900ms, the fill tracks the timer, and a press while armed commits. */

export const meta = {
  slug: 'hover-state-timeline-btn',
  name: 'Hover state timeline button',
  group: 'Interactive Controls & Micro-UI',
  blurb: 'A button that publishes its own timeline. Hovering arms it over 900ms while the fill tracks the timer, and a press while armed commits.',
  hint: 'hover, hold, then press'
};

const html = `
<div class="gx-ht__stage">
  <div class="gx-ht__top"><span>TIMELINE / 23</span><span>900MS ARM</span></div>
  <button class="gx-ht__btn" type="button" data-btn>
    <span class="gx-ht__fill" data-fill aria-hidden="true"></span>
    <span class="gx-ht__label" data-label>Hover to arm</span>
    <span class="gx-ht__timer"><b data-pct>0</b><i>%</i></span>
  </button>
  <div class="gx-ht__steps">
    <span data-step="0"><i></i>Hover</span>
    <span data-step="1"><i></i>Arm</span>
    <span data-step="2"><i></i>Commit</span>
  </div>
  <div class="gx-ht__foot"><span>STATE PUBLISHED IN THE LABEL</span><span data-read>IDLE</span></div>
</div>
`;

const css = `
.gx-ht{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(130% 120% at 50% 10%,#16181A 0%,#0E0F10 58%,#080909 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ht *,.gx-ht *::before,.gx-ht *::after{box-sizing:border-box}
.gx-ht__stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:40px 22px 36px}
.gx-ht__top,.gx-ht__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873}
.gx-ht__top{top:16px}
.gx-ht__foot{bottom:16px}
.gx-ht__foot [data-read]{color:#7FD8E8}
.gx-ht__btn{position:relative;display:flex;align-items:center;gap:14px;width:min(100%,320px);padding:0 18px;height:56px;
  border:1px solid rgba(237,235,230,.28);border-radius:2px;background:rgba(237,235,230,.03);color:#EDEBE6;
  font:inherit;cursor:pointer;overflow:hidden;isolation:isolate;transition:border-color .3s,color .3s}
.gx-ht__btn:hover{border-color:rgba(127,216,232,.6)}
.gx-ht__btn:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(127,216,232,.35)}
.gx-ht__fill{position:absolute;inset:0;z-index:-1;transform-origin:left center;transform:scaleX(0);
  background:linear-gradient(90deg,rgba(127,216,232,.30),rgba(127,216,232,.12));transition:background .3s}
.gx-ht__label{flex:1;text-align:left;font-size:clamp(15px,4.6cqi,18px);font-weight:500;letter-spacing:-.02em}
.gx-ht__timer{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.1em;color:#8C8D87}
.gx-ht__timer b{font-weight:400;color:#EDEBE6;font-variant-numeric:tabular-nums}
.gx-ht__timer i{font-style:normal;margin-left:1px}
.gx-ht__steps{display:flex;gap:14px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.16em;color:#5F605B;text-transform:uppercase}
.gx-ht__steps span{display:inline-flex;align-items:center;gap:5px;transition:color .3s}
.gx-ht__steps i{width:5px;height:5px;border-radius:50%;background:currentColor;transition:background .3s,box-shadow .3s}
.gx-ht__steps span.is-on{color:#7FD8E8}
.gx-ht__steps span.is-armed{color:#E3A65C}
.gx-ht__btn.is-armed{border-color:#7FD8E8;color:#081315}
.gx-ht__btn.is-armed .gx-ht__fill{background:#7FD8E8}
.gx-ht__btn.is-armed .gx-ht__timer{color:#0B1416}
.gx-ht__btn.is-armed .gx-ht__timer b{color:#0B1416}
.gx-ht__btn.is-done{border-color:#E3A65C;background:rgba(227,166,92,.14)}
.gx-ht__btn.is-done .gx-ht__fill{background:rgba(227,166,92,.85);transform:scaleX(1)}
.gx-ht__btn.is-done .gx-ht__label{color:#0B1416}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col items-center justify-center gap-4 overflow-hidden bg-[#0E0E0E] px-5 pb-9 pt-10 text-[#EDEBE6]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>TIMELINE / 23</span><span>900MS ARM</span>
  </div>
  <button class="relative isolate flex h-14 w-full max-w-[320px] items-center gap-3.5 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.28)] bg-[rgba(237,235,230,0.03)] px-4 text-left text-[#EDEBE6] hover:border-[rgba(127,216,232,0.6)]" type="button" data-btn>
    <span class="absolute inset-0 origin-left scale-x-0 bg-[linear-gradient(90deg,rgba(127,216,232,0.3),rgba(127,216,232,0.12))]" data-fill aria-hidden="true"></span>
    <span class="relative flex-1 text-[clamp(15px,4.6cqi,18px)] font-medium tracking-[-0.02em]" data-label>Hover to arm</span>
    <span class="relative font-mono text-[9px] tracking-[0.1em] text-[#8C8D87]"><b class="font-normal tabular-nums text-[#EDEBE6]" data-pct>0</b><i class="not-italic">%</i></span>
  </button>
  <div class="flex gap-3.5 font-mono text-[8px] uppercase tracking-[0.16em] text-[#5F605B]" data-steps>
    <span class="inline-flex items-center gap-1.5" data-step="0"><i class="h-[5px] w-[5px] rounded-full bg-current"></i>Hover</span>
    <span class="inline-flex items-center gap-1.5" data-step="1"><i class="h-[5px] w-[5px] rounded-full bg-current"></i>Arm</span>
    <span class="inline-flex items-center gap-1.5" data-step="2"><i class="h-[5px] w-[5px] rounded-full bg-current"></i>Commit</span>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>STATE PUBLISHED IN THE LABEL</span><span class="text-[#7FD8E8]" data-read>IDLE</span>
  </div>
</div>
`;

const twCss = `
.gx-ht{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ht [data-steps] span.is-on{color:#7FD8E8}
.gx-ht [data-steps] span.is-armed{color:#E3A65C}
.gx-ht [data-btn].is-armed{border-color:#7FD8E8;color:#081315}
.gx-ht [data-btn].is-armed [data-fill]{background:#7FD8E8}
.gx-ht [data-btn].is-armed [data-pct],.gx-ht [data-btn].is-armed [data-label]{color:#0B1416}
.gx-ht [data-btn].is-done{border-color:#E3A65C;background:rgba(227,166,92,.14)}
.gx-ht [data-btn].is-done [data-fill]{background:rgba(227,166,92,.85);transform:scaleX(1)}
.gx-ht [data-btn].is-done [data-label]{color:#0B1416}
`;

function setup(root) {
  const ARM_MS = 900;
  const button = root.querySelector('[data-btn]');
  const fill = root.querySelector('[data-fill]');
  const label = root.querySelector('[data-label]');
  const pct = root.querySelector('[data-pct]');
  const read = root.querySelector('[data-read]');
  const steps = Array.from(root.querySelectorAll('[data-step]'));
  if (!button || !fill) return () => {};
  const ac = new AbortController();
  let progress = 0;
  let hovering = false;
  let done = false;
  let raf = 0;
  let last = 0;
  let resetTimer = 0;

  const paintSteps = () => {
    steps.forEach((step, index) => {
      step.classList.remove('is-on', 'is-armed');
      if (index === 0 && progress > 0.02) step.classList.add('is-on');
      if (index === 1 && progress >= 0.55) step.classList.add('is-armed');
      if (index === 2 && progress >= 1) step.classList.add('is-armed');
    });
  };

  const paint = () => {
    fill.style.transform = 'scaleX(' + Math.min(1, progress).toFixed(3) + ')';
    if (pct) pct.textContent = String(Math.round(Math.min(1, progress) * 100));
    const armed = progress >= 1;
    button.classList.toggle('is-armed', armed && !done);
    button.classList.toggle('is-done', done);
    if (label) {
      label.textContent = done ? 'Committed' : armed ? 'Press to commit' : progress > 0.05 ? 'Arming\u2026' : 'Hover to arm';
    }
    if (read) read.textContent = done ? 'COMMITTED' : armed ? 'ARMED' : progress > 0.05 ? 'ARMING' : 'IDLE';
    paintSteps();
  };

  const loop = (now) => {
    const dt = Math.min(64, now - last);
    last = now;
    if (hovering && !done) progress = Math.min(1, progress + dt / ARM_MS);
    else if (!hovering && !done) progress = Math.max(0, progress - dt / 240);
    paint();
    raf = progress !== 0 || hovering ? requestAnimationFrame(loop) : 0;
  };
  const start = () => {
    hovering = true;
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
  };
  const stop = () => { hovering = false; if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  const commit = () => {
    if (progress < 1 || done) return;
    done = true;
    progress = 1;
    paint();
    if (resetTimer) clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      done = false;
      progress = 0;
      hovering = false;
      paint();
    }, 1600);
  };

  button.addEventListener('pointerenter', start, { signal: ac.signal });
  button.addEventListener('pointerleave', stop, { signal: ac.signal });
  button.addEventListener('focus', start, { signal: ac.signal });
  button.addEventListener('blur', stop, { signal: ac.signal });
  button.addEventListener('click', commit, { signal: ac.signal });

  paint();

  return () => {
    ac.abort();
    if (raf) cancelAnimationFrame(raf);
    if (resetTimer) clearTimeout(resetTimer);
    fill.style.transform = '';
    button.classList.remove('is-armed', 'is-done');
    steps.forEach((step) => step.classList.remove('is-on', 'is-armed'));
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-ht',
  componentName: 'HoverStateTimelineBtn'
});

export const mount = component.mount;
export const code = component.code;
export default component;
