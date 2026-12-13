import { define } from '../_kit.js';

/* 13 — Midnight flip countdown
   A flip clock counting to the next midnight in the visitor's own timezone.
   Each digit folds on change; a demo button runs the last ten seconds. */

export const meta = {
  slug: 'midnight-flip-countdown',
  name: 'Midnight flip countdown',
  group: 'New Year Countdown & Celebration',
  blurb: 'A three-unit flip clock counting to the next midnight in the visitor timezone. Every changed digit folds over; the demo button drops it to the last ten seconds.',
  hint: 'run the demo'
};

const html = `
<div class="wf-mfc__glow" aria-hidden="true"></div>
<div class="wf-mfc__board" role="timer" aria-live="off">
  <div class="wf-mfc__unit">
    <span class="wf-mfc__label">HOURS</span>
    <div class="wf-mfc__pair"><b data-digit="h1">0</b><b data-digit="h2">0</b></div>
  </div>
  <span class="wf-mfc__colon" aria-hidden="true">:</span>
  <div class="wf-mfc__unit">
    <span class="wf-mfc__label">MINUTES</span>
    <div class="wf-mfc__pair"><b data-digit="m1">0</b><b data-digit="m2">0</b></div>
  </div>
  <span class="wf-mfc__colon" aria-hidden="true">:</span>
  <div class="wf-mfc__unit">
    <span class="wf-mfc__label">SECONDS</span>
    <div class="wf-mfc__pair"><b data-digit="s1">0</b><b data-digit="s2">0</b></div>
  </div>
</div>
<p class="wf-mfc__line" data-line>TO MIDNIGHT · LOCAL TIME</p>
<div class="wf-mfc__hud">
  <span>COUNTDOWN / FLIP 13</span>
  <span class="wf-mfc__read" data-read>T-00:00:00 · LIVE</span>
</div>
<div class="wf-mfc__foot">
  <button type="button" class="wf-mfc__btn" data-demo>Demo · 10s</button>
  <button type="button" class="wf-mfc__btn wf-mfc__btn--ghost" data-live>Set live</button>
</div>
`;

const css = `
.wf-mfc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F2EFE6;
  background:radial-gradient(120% 110% at 50% -20%,#1B1B26 0%,#101017 48%,#070709 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.wf-mfc *,.wf-mfc *::before,.wf-mfc *::after{box-sizing:border-box}
.wf-mfc__glow{position:absolute;left:50%;top:22%;width:64%;height:46%;transform:translateX(-50%);
  background:radial-gradient(50% 50% at 50% 50%,rgba(228,194,123,.16),transparent 70%);filter:blur(18px)}
.wf-mfc__board{position:absolute;left:0;right:0;top:50%;transform:translateY(-54%);
  display:flex;align-items:flex-start;justify-content:center;gap:7px;padding:0 14px}
.wf-mfc__unit{display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0}
.wf-mfc__label{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.18em;color:#7A7466}
.wf-mfc__pair{display:flex;gap:3px}
.wf-mfc__pair b{position:relative;display:grid;place-items:center;width:clamp(30px,4.6vw,42px);height:clamp(46px,6.6vw,60px);
  background:linear-gradient(180deg,#24242C 0%,#1A1A21 48%,#141419 50%,#1C1C23 100%);
  border:1px solid rgba(228,194,123,.16);border-radius:3px;overflow:hidden;
  font-weight:500;font-size:clamp(24px,3.8vw,34px);color:#F4EFE2;font-variant-numeric:tabular-nums;
  box-shadow:0 10px 18px -12px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.05)}
.wf-mfc__pair b::after{content:'';position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(0,0,0,.55)}
.wf-mfc__pair b.is-flip{animation:wf-mfc-fold .42s cubic-bezier(.3,.9,.3,1)}
@keyframes wf-mfc-fold{
  0%{transform:rotateX(0deg);filter:brightness(1)}
  42%{transform:rotateX(-86deg);filter:brightness(1.7)}
  43%{transform:rotateX(84deg)}
  100%{transform:rotateX(0deg);filter:brightness(1)}}
.wf-mfc__colon{align-self:center;margin-top:18px;font-size:20px;color:#8E7B50;font-weight:300;opacity:.8}
.wf-mfc__line{position:absolute;left:0;right:0;top:calc(50% + 54px);margin:0;text-align:center;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.24em;color:#8A8375}
.wf-mfc__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#77726A;pointer-events:none}
.wf-mfc__read{color:#E4C27B;font-variant-numeric:tabular-nums}
.wf-mfc__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;gap:7px}
.wf-mfc__btn{appearance:none;cursor:pointer;min-height:28px;padding:5px 10px;border:1px solid rgba(228,194,123,.36);
  background:rgba(10,10,14,.6);color:#E4C27B;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.14em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-mfc__btn:hover{background:#E4C27B;color:#171307}
.wf-mfc__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
.wf-mfc__btn--ghost{border-color:rgba(200,204,196,.22);color:#A9A79C}
.wf-mfc.is-zero .wf-mfc__pair b{background:linear-gradient(180deg,#3A2F16,#241B08);border-color:rgba(228,194,123,.6);
  color:#FFE9B8}
.wf-mfc.is-zero .wf-mfc__line{color:#E4C27B;letter-spacing:.3em}
@media (max-width:480px){.wf-mfc__board{gap:3px}.wf-mfc__colon{margin-top:12px;font-size:15px}
  .wf-mfc__line{top:calc(50% + 46px)}}
`;

const twHtml = `
<div class="wf-mfc relative h-full min-h-[300px] w-full overflow-hidden bg-[#09090C] font-sans text-[#F2EFE6]">
  <div class="pointer-events-none absolute left-1/2 top-[22%] h-[46%] w-[64%] -translate-x-1/2 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(228,194,123,0.16),transparent_70%)] blur-[18px]" aria-hidden="true"></div>
  <div class="absolute inset-x-0 top-1/2 flex -translate-y-[54%] items-start justify-center gap-1 px-3.5 sm:gap-[7px]" role="timer" aria-live="off">
    <div class="flex min-w-0 flex-col items-center gap-1.5">
      <span class="font-mono text-[6.5px] tracking-[0.18em] text-[#7A7466]">HOURS</span>
      <div class="flex gap-[3px]">
        <b class="grid h-[clamp(46px,6.6vw,60px)] w-[clamp(30px,4.6vw,42px)] place-items-center rounded-sm border border-[rgba(228,194,123,0.16)] bg-[linear-gradient(180deg,#24242C_0%,#1A1A21_48%,#141419_50%,#1C1C23_100%)] text-[clamp(24px,3.8vw,34px)] font-medium tabular-nums text-[#F4EFE2] shadow-[0_10px_18px_-12px_rgba(0,0,0,0.9)]" data-digit="h1">0</b>
        <b class="grid h-[clamp(46px,6.6vw,60px)] w-[clamp(30px,4.6vw,42px)] place-items-center rounded-sm border border-[rgba(228,194,123,0.16)] bg-[linear-gradient(180deg,#24242C_0%,#1A1A21_48%,#141419_50%,#1C1C23_100%)] text-[clamp(24px,3.8vw,34px)] font-medium tabular-nums text-[#F4EFE2] shadow-[0_10px_18px_-12px_rgba(0,0,0,0.9)]" data-digit="h2">0</b>
      </div>
    </div>
    <span class="mt-[18px] self-center text-[20px] font-light text-[#8E7B50] opacity-80" aria-hidden="true">:</span>
    <div class="flex min-w-0 flex-col items-center gap-1.5">
      <span class="font-mono text-[6.5px] tracking-[0.18em] text-[#7A7466]">MINUTES</span>
      <div class="flex gap-[3px]">
        <b class="grid h-[clamp(46px,6.6vw,60px)] w-[clamp(30px,4.6vw,42px)] place-items-center rounded-sm border border-[rgba(228,194,123,0.16)] bg-[linear-gradient(180deg,#24242C_0%,#1A1A21_48%,#141419_50%,#1C1C23_100%)] text-[clamp(24px,3.8vw,34px)] font-medium tabular-nums text-[#F4EFE2] shadow-[0_10px_18px_-12px_rgba(0,0,0,0.9)]" data-digit="m1">0</b>
        <b class="grid h-[clamp(46px,6.6vw,60px)] w-[clamp(30px,4.6vw,42px)] place-items-center rounded-sm border border-[rgba(228,194,123,0.16)] bg-[linear-gradient(180deg,#24242C_0%,#1A1A21_48%,#141419_50%,#1C1C23_100%)] text-[clamp(24px,3.8vw,34px)] font-medium tabular-nums text-[#F4EFE2] shadow-[0_10px_18px_-12px_rgba(0,0,0,0.9)]" data-digit="m2">0</b>
      </div>
    </div>
    <span class="mt-[18px] self-center text-[20px] font-light text-[#8E7B50] opacity-80" aria-hidden="true">:</span>
    <div class="flex min-w-0 flex-col items-center gap-1.5">
      <span class="font-mono text-[6.5px] tracking-[0.18em] text-[#7A7466]">SECONDS</span>
      <div class="flex gap-[3px]">
        <b class="grid h-[clamp(46px,6.6vw,60px)] w-[clamp(30px,4.6vw,42px)] place-items-center rounded-sm border border-[rgba(228,194,123,0.16)] bg-[linear-gradient(180deg,#24242C_0%,#1A1A21_48%,#141419_50%,#1C1C23_100%)] text-[clamp(24px,3.8vw,34px)] font-medium tabular-nums text-[#F4EFE2] shadow-[0_10px_18px_-12px_rgba(0,0,0,0.9)]" data-digit="s1">0</b>
        <b class="grid h-[clamp(46px,6.6vw,60px)] w-[clamp(30px,4.6vw,42px)] place-items-center rounded-sm border border-[rgba(228,194,123,0.16)] bg-[linear-gradient(180deg,#24242C_0%,#1A1A21_48%,#141419_50%,#1C1C23_100%)] text-[clamp(24px,3.8vw,34px)] font-medium tabular-nums text-[#F4EFE2] shadow-[0_10px_18px_-12px_rgba(0,0,0,0.9)]" data-digit="s2">0</b>
      </div>
    </div>
  </div>
  <p class="absolute inset-x-0 top-[calc(50%+54px)] m-0 text-center font-mono text-[7px] tracking-[0.24em] text-[#8A8375]" data-line>TO MIDNIGHT · LOCAL TIME</p>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#77726A]">
    <span>COUNTDOWN / FLIP 13</span><span class="tabular-nums text-[#E4C27B]" data-read>T-00:00:00 · LIVE</span>
  </div>
  <div class="absolute inset-x-5 bottom-3.5 flex gap-[7px]">
    <button type="button" class="min-h-[28px] cursor-pointer border border-[rgba(228,194,123,0.36)] bg-[rgba(10,10,14,0.6)] px-2.5 py-[5px] font-mono text-[7.5px] uppercase tracking-[0.14em] text-[#E4C27B]" data-demo>Demo · 10s</button>
    <button type="button" class="min-h-[28px] cursor-pointer border border-[rgba(200,204,196,0.22)] bg-[rgba(10,10,14,0.6)] px-2.5 py-[5px] font-mono text-[7.5px] uppercase tracking-[0.14em] text-[#A9A79C]" data-live>Set live</button>
  </div>
</div>
`;

const twCss = `
.wf-mfc__pair b::after{content:'';position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(0,0,0,0.55)}
[data-digit].is-flip{animation:wf-mfc-fold .42s cubic-bezier(.3,.9,.3,1)}
@keyframes wf-mfc-fold{
  0%{transform:rotateX(0deg);filter:brightness(1)}
  42%{transform:rotateX(-86deg);filter:brightness(1.7)}
  43%{transform:rotateX(84deg)}
  100%{transform:rotateX(0deg);filter:brightness(1)}}
.wf-mfc.is-zero [data-digit]{background:linear-gradient(180deg,#3A2F16,#241B08);border-color:rgba(228,194,123,0.6);color:#FFE9B8}
.wf-mfc.is-zero [data-line]{color:#E4C27B;letter-spacing:.3em}
.wf-mfc__btn{transition:background .25s,color .25s}
.wf-mfc__btn:hover{background:#E4C27B;color:#171307}
.wf-mfc__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
`;

function setup(root) {
  const read = root.querySelector('[data-read]');
  const line = root.querySelector('[data-line]');
  const demo = root.querySelector('[data-demo]');
  const live = root.querySelector('[data-live]');
  const digits = {
    h1: root.querySelector('[data-digit="h1"]'),
    h2: root.querySelector('[data-digit="h2"]'),
    m1: root.querySelector('[data-digit="m1"]'),
    m2: root.querySelector('[data-digit="m2"]'),
    s1: root.querySelector('[data-digit="s1"]'),
    s2: root.querySelector('[data-digit="s2"]')
  };
  if (!digits.h1) return () => {};
  const ac = new AbortController();
  let remaining = 0;
  let mode = 'live';
  let timer = 0;

  const nextMidnight = () => {
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
    return Math.max(0, Math.round((midnight.getTime() - now.getTime()) / 1000));
  };

  const setDigit = (el, value) => {
    if (!el) return;
    if (el.textContent === value) return;
    el.textContent = value;
    el.classList.remove('is-flip');
    void el.offsetWidth;
    el.classList.add('is-flip');
  };

  const paint = () => {
    const total = Math.max(0, remaining);
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    const ss = String(seconds).padStart(2, '0');
    setDigit(digits.h1, hh[0]);
    setDigit(digits.h2, hh[1]);
    setDigit(digits.m1, mm[0]);
    setDigit(digits.m2, mm[1]);
    setDigit(digits.s1, ss[0]);
    setDigit(digits.s2, ss[1]);
    if (read) read.textContent = 'T-' + hh + ':' + mm + ':' + ss + ' · ' + (mode === 'demo' ? 'DEMO' : 'LIVE');
    root.dataset.remaining = String(total);
    const zero = total === 0;
    root.classList.toggle('is-zero', zero);
    if (line) line.textContent = zero ? 'HAPPY NEW YEAR · 00:00:00' : 'TO MIDNIGHT · ' + (mode === 'demo' ? 'DEMO RUN' : 'LOCAL TIME');
  };

  const tick = () => {
    remaining = Math.max(0, remaining - 1);
    paint();
    if (remaining === 0) {
      window.clearInterval(timer);
      timer = 0;
    }
  };

  const start = () => {
    window.clearInterval(timer);
    timer = window.setInterval(tick, 1000);
  };

  if (demo) {
    demo.addEventListener('click', () => {
      mode = 'demo';
      remaining = 10;
      paint();
      start();
    }, { signal: ac.signal });
  }
  if (live) {
    live.addEventListener('click', () => {
      mode = 'live';
      remaining = nextMidnight();
      root.classList.remove('is-zero');
      paint();
      start();
    }, { signal: ac.signal });
  }

  remaining = nextMidnight();
  paint();
  start();

  return () => {
    window.clearInterval(timer);
    timer = 0;
    ac.abort();
    Object.keys(digits).forEach((key) => {
      if (digits[key]) digits[key].classList.remove('is-flip');
    });
    root.classList.remove('is-zero');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-mfc',
  componentName: 'MidnightFlipCountdown'
});

export const mount = component.mount;
export const code = component.code;
export default component;
