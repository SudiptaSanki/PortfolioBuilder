import { define } from '../_kit.js';

/* 25 — Hold to confirm ring
   A destructive action that arms only under a real press: the ring fills over
   1.2s, releasing early drains it, and finishing turns the whole ring mint. */

export const meta = {
  slug: 'hold-to-confirm-ring',
  name: 'Hold to confirm ring',
  group: 'Tactile & Interactive Controls',
  blurb: 'The ring fills over 1.2 seconds of real press. Let go early and it drains; hold to the end and the whole control turns mint and commits.',
  hint: 'press and hold'
};

const html = `
<div class="gx-htc__stage" data-stage>
  <div class="gx-htc__hud"><span>CONFIRM / 25</span><span data-read>HOLD TO CONFIRM</span></div>
  <button class="gx-htc__button" type="button" data-btn aria-label="Hold to confirm">
    <svg class="gx-htc__ring" viewBox="0 0 100 100" aria-hidden="true">
      <circle class="gx-htc__track" cx="50" cy="50" r="46"></circle>
      <circle class="gx-htc__arc" data-ring cx="50" cy="50" r="46"></circle>
    </svg>
    <span class="gx-htc__inner">
      <span class="gx-htc__label" data-label>HOLD</span>
      <i class="gx-htc__sub" data-sub>1.2S</i>
    </span>
  </button>
  <span class="gx-htc__hint">PRESS AND HOLD · RELEASE TO CANCEL</span>
</div>
`;

const css = `
.gx-htc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(80% 80% at 50% 20%,#181818 0%,#101010 58%,#080808 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-htc *,.gx-htc *::before,.gx-htc *::after{box-sizing:border-box}
.gx-htc__stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:38px 20px 32px}
.gx-htc__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#767771}
.gx-htc__hud [data-read]{color:#FF6A3D}
.gx-htc__button{position:relative;width:132px;height:132px;border:0;background:transparent;padding:0;cursor:pointer;
  border-radius:50%;-webkit-user-select:none;user-select:none;touch-action:none;outline:none}
.gx-htc__ring{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}
.gx-htc__track{fill:none;stroke:rgba(236,234,227,.12);stroke-width:2}
.gx-htc__arc{fill:none;stroke:#FF6A3D;stroke-width:2;stroke-linecap:round;
  stroke-dasharray:289.03;stroke-dashoffset:289.03;transition:stroke-dashoffset .1s linear,stroke .4s}
.gx-htc__inner{position:absolute;inset:9px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;
  background:radial-gradient(120% 120% at 34% 24%,#232323,#101010 72%);border:1px solid rgba(236,234,227,.14);
  box-shadow:inset 0 1px 0 rgba(236,234,227,.08);transition:background .4s,border-color .4s,transform .2s}
.gx-htc__label{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.2em;color:#ECEAE3;transition:color .3s}
.gx-htc__sub{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;color:#5F605B}
.gx-htc__button:active .gx-htc__inner{transform:scale(.975)}
.gx-htc__button:focus-visible .gx-htc__inner{box-shadow:0 0 0 2px rgba(255,106,61,.5)}
.gx-htc.is-holding .gx-htc__inner{border-color:rgba(255,106,61,.4)}
.gx-htc.is-holding .gx-htc__label{color:#FF6A3D}
.gx-htc.is-done .gx-htc__arc{stroke:#A9E8C4}
.gx-htc.is-done .gx-htc__inner{background:radial-gradient(120% 120% at 34% 24%,#12251C,#0B1510 74%);border-color:rgba(169,232,196,.5)}
.gx-htc.is-done .gx-htc__label{color:#A9E8C4}
.gx-htc.is-cancelled .gx-htc__inner{border-color:rgba(216,65,47,.5)}
.gx-htc.is-cancelled .gx-htc__label{color:#FF7A5C}
.gx-htc__hint{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;color:#5F605B;text-align:center}
@media (max-width:480px){.gx-htc__button{width:112px;height:112px}}
`;

const twHtml = `
<div class="gx-htc relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>CONFIRM / 25</span><span class="text-[#FF6A3D]" data-read>HOLD TO CONFIRM</span></div>
  <div class="absolute inset-0 flex flex-col items-center justify-center gap-5 px-5 pb-8 pt-10">
    <button class="gx-htc__btn relative h-[132px] w-[132px] touch-none select-none rounded-full border-0 bg-transparent p-0 outline-none" type="button" data-btn aria-label="Hold to confirm">
      <svg class="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
        <circle class="fill-none stroke-[rgba(236,234,227,0.12)] [stroke-width:2]" cx="50" cy="50" r="46"></circle>
        <circle class="gx-htc__arc fill-none stroke-[#FF6A3D] [stroke-width:2] [stroke-linecap:round] [stroke-dasharray:289.03] [stroke-dashoffset:289.03]" data-ring cx="50" cy="50" r="46"></circle>
      </svg>
      <span class="gx-htc__inner absolute inset-[9px] flex flex-col items-center justify-center gap-1 rounded-full border border-[rgba(236,234,227,0.14)] bg-[radial-gradient(120%_120%_at_34%_24%,#232323,#101010_72%)]"><span class="gx-htc__label font-mono text-[9px] tracking-[0.2em] text-[#ECEAE3]" data-label>HOLD</span><i class="gx-htc__sub font-mono text-[7px] not-italic tracking-[0.14em] text-[#5F605B]" data-sub>1.2S</i></span>
    </button>
    <span class="text-center font-mono text-[7px] tracking-[0.16em] text-[#5F605B]">PRESS AND HOLD · RELEASE TO CANCEL</span>
  </div>
</div>
`;

const twCss = `
.gx-htc [data-ring]{transition:stroke-dashoffset .1s linear,stroke .4s}
.gx-htc.is-holding .gx-htc__inner{border-color:rgba(255,106,61,0.4)}
.gx-htc.is-holding .gx-htc__label{color:#FF6A3D}
.gx-htc.is-done [data-ring]{stroke:#A9E8C4}
.gx-htc.is-done .gx-htc__inner{background:radial-gradient(120%_120%_at_34%_24%,#12251C,#0B1510_74%);border-color:rgba(169,232,196,0.5)}
.gx-htc.is-done .gx-htc__label{color:#A9E8C4}
.gx-htc.is-cancelled .gx-htc__inner{border-color:rgba(216,65,47,0.5)}
.gx-htc.is-cancelled .gx-htc__label{color:#FF7A5C}
`;

function setup(root) {
  const button = root.querySelector('[data-btn]');
  const ring = root.querySelector('[data-ring]');
  const label = root.querySelector('[data-label]');
  const sub = root.querySelector('[data-sub]');
  const read = root.querySelector('[data-read]');
  if (!button || !ring) return () => {};
  const ac = new AbortController();
  const CIRC = 2 * Math.PI * 46;
  const HOLD = 1200;
  let raf = 0;
  let timer = 0;
  let start = 0;
  let holding = false;
  let done = false;

  const setRing = (progress) => {
    ring.style.strokeDashoffset = (CIRC * (1 - Math.max(0, Math.min(1, progress)))).toFixed(2);
  };

  const reset = (note) => {
    holding = false;
    done = false;
    root.classList.remove('is-holding', 'is-cancelled');
    setRing(0);
    if (label) label.textContent = 'HOLD';
    if (sub) sub.textContent = '1.2S';
    if (read) read.textContent = note || 'HOLD TO CONFIRM';
  };

  const finish = () => {
    holding = false;
    done = true;
    setRing(1);
    root.classList.remove('is-holding');
    root.classList.add('is-done');
    if (label) label.textContent = 'DONE';
    if (sub) sub.textContent = 'CONFIRMED';
    if (read) read.textContent = 'CONFIRMED · RELEASED';
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { root.classList.remove('is-done'); reset('HOLD TO CONFIRM'); }, 1700);
  };

  const frame = (now) => {
    if (!holding) return;
    const progress = Math.min(1, (now - start) / HOLD);
    setRing(progress);
    if (read) read.textContent = 'HOLDING ' + Math.round(progress * 100) + '%';
    if (progress >= 1) { finish(); return; }
    raf = requestAnimationFrame(frame);
  };

  const begin = (event) => {
    if (done || holding) return;
    if (event && event.button !== undefined && event.button !== 0) return;
    holding = true;
    root.classList.remove('is-cancelled');
    root.classList.add('is-holding');
    if (label) label.textContent = 'HOLDING';
    start = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const end = () => {
    if (!holding) return;
    holding = false;
    cancelAnimationFrame(raf);
    setRing(0);
    root.classList.remove('is-holding');
    root.classList.add('is-cancelled');
    if (label) label.textContent = 'CANCELLED';
    if (sub) sub.textContent = 'RELEASE';
    if (read) read.textContent = 'CANCELLED · 0% HELD';
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { root.classList.remove('is-cancelled'); reset('HOLD TO CONFIRM'); }, 1100);
  };

  button.addEventListener('pointerdown', (event) => {
    try { button.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    begin(event);
  }, { signal: ac.signal });
  button.addEventListener('pointerup', end, { signal: ac.signal });
  button.addEventListener('pointercancel', end, { signal: ac.signal });
  button.addEventListener('pointerleave', () => { if (holding) end(); }, { signal: ac.signal });

  button.addEventListener('keydown', (event) => {
    if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) { event.preventDefault(); begin(); }
  }, { signal: ac.signal });
  button.addEventListener('keyup', (event) => {
    if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); end(); }
  }, { signal: ac.signal });

  return () => {
    cancelAnimationFrame(raf);
    window.clearTimeout(timer);
    ac.abort();
    root.classList.remove('is-holding', 'is-done', 'is-cancelled');
    setRing(0);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-htc',
  componentName: 'HoldToConfirmRing'
});

export const mount = component.mount;
export const code = component.code;
export default component;
