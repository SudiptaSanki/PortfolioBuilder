import { define } from '../_kit.js';

/* 26 — Holiday shipping cutoff bar
   A live cutoff clock with a draining bar. Standard, express and overnight each
   move the order-by date closer; the readout names the promise you are buying. */

export const meta = {
  slug: 'holiday-shipping-cutoff-bar',
  name: 'Holiday shipping cutoff bar',
  group: 'Seasonal Commerce & RSVP Micro-UI',
  blurb: 'A delivery promise with a real countdown: pick standard, express or overnight and the clock, the bar and the arrival date all move together. When the window closes it says so.',
  hint: 'choose a method'
};

const html = `
<div class="wf-hsc__head">
  <span class="wf-hsc__brand">HOLIDAY DELIVERY</span>
  <span class="wf-hsc__read" data-read>ON TIME · STANDARD · DEC 24</span>
</div>
<div class="wf-hsc__clock">
  <span class="wf-hsc__time" data-time>02:14:09</span>
  <span class="wf-hsc__sub" data-sub>LEFT TO ORDER FOR DEC 24</span>
</div>
<div class="wf-hsc__bar"><span class="wf-hsc__fill" data-bar></span></div>
<div class="wf-hsc__methods" role="group" aria-label="Delivery method">
  <button type="button" class="wf-hsc__method" data-method="standard" aria-pressed="true">
    <b>Standard</b><i>Dec 24 · free</i>
  </button>
  <button type="button" class="wf-hsc__method" data-method="express" aria-pressed="false">
    <b>Express</b><i>Dec 23 · ₹240</i>
  </button>
  <button type="button" class="wf-hsc__method" data-method="overnight" aria-pressed="false">
    <b>Overnight</b><i>Dec 22 · ₹680</i>
  </button>
</div>
<div class="wf-hsc__detail">
  <span>CUTOFF 18:00 · TODAY</span>
  <span>PACKED IN 24H</span>
  <span>TRACKED · SIGNED</span>
</div>
<p class="wf-hsc__note">FREE OVER ₹2,000 · CUTOFFS IN LOCAL TIME</p>
`;

const css = `
.wf-hsc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F4F0E6;
  background:radial-gradient(120% 110% at 90% 0%,#181A1E 0%,#0F1114 50%,#070809 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;
  padding:14px 18px 12px}
.wf-hsc *,.wf-hsc *::before,.wf-hsc *::after{box-sizing:border-box}
.wf-hsc__head{display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding-bottom:10px;border-bottom:1px solid rgba(228,194,123,.16)}
.wf-hsc__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.2em;color:#B79A60}
.wf-hsc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:#C9D3C6}
.wf-hsc__clock{padding:12px 0 8px}
.wf-hsc__time{display:block;font-size:clamp(30px,5.4vw,42px);font-weight:400;letter-spacing:-.03em;
  line-height:1;color:#F7F2E6;font-variant-numeric:tabular-nums}
.wf-hsc__sub{display:block;margin-top:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.16em;color:#8A9188}
.wf-hsc__bar{position:relative;height:3px;background:rgba(220,226,214,.12);overflow:hidden;margin-bottom:12px}
.wf-hsc__fill{position:absolute;left:0;top:0;bottom:0;width:100%;background:linear-gradient(90deg,#3F6B4C,#A9E0B7);
  transition:width 1s linear,background .4s}
.wf-hsc__methods{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.wf-hsc__method{appearance:none;cursor:pointer;border:1px solid rgba(220,226,214,.16);background:rgba(12,14,13,.4);
  padding:7px 8px;text-align:left;display:flex;flex-direction:column;gap:3px;
  transition:border-color .25s,background .25s}
.wf-hsc__method b{font-family:'Switzer',ui-sans-serif,sans-serif;font-size:9.5px;font-weight:500;color:#E8E4D8;letter-spacing:.01em}
.wf-hsc__method i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.08em;color:#7E857C}
.wf-hsc__method[aria-pressed="true"]{border-color:rgba(228,194,123,.55);background:rgba(228,194,123,.08)}
.wf-hsc__method[aria-pressed="true"] b{color:#F0DCA4}
.wf-hsc__method:hover{border-color:rgba(228,194,123,.35)}
.wf-hsc__method:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
.wf-hsc__detail{display:flex;justify-content:space-between;gap:8px;margin-top:auto;padding:9px 0;
  border-top:1px solid rgba(220,226,214,.1);font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;
  letter-spacing:.12em;color:#7E857C}
.wf-hsc__note{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;
  letter-spacing:.13em;color:#6E756C}
.wf-hsc.is-late .wf-hsc__time{color:#FF9C8A}
.wf-hsc.is-late .wf-hsc__fill{background:linear-gradient(90deg,#7A2E24,#D9584A)}
.wf-hsc.is-late .wf-hsc__read{color:#FF9C8A}
@media (max-width:520px){.wf-hsc{padding:12px 14px 10px}.wf-hsc__method{padding:6px 6px}
  .wf-hsc__method b{font-size:8.5px}.wf-hsc__method i{font-size:5.5px}}
`;

const twHtml = `
<div class="wf-hsc relative flex h-full min-h-[300px] w-full flex-col overflow-hidden bg-[#090B0C] px-3.5 pb-3 pt-3 font-sans text-[#F4F0E6] sm:px-[18px]">
  <div class="flex items-center justify-between gap-2.5 border-b border-[rgba(228,194,123,0.16)] pb-2.5">
    <span class="font-mono text-[7.5px] tracking-[0.2em] text-[#B79A60]">HOLIDAY DELIVERY</span>
    <span class="font-mono text-[7.5px] tracking-[0.12em] text-[#C9D3C6]" data-read>ON TIME · STANDARD · DEC 24</span>
  </div>
  <div class="pb-2 pt-3">
    <span class="block text-[clamp(30px,5.4vw,42px)] font-normal leading-none tracking-[-0.03em] text-[#F7F2E6] tabular-nums" data-time>02:14:09</span>
    <span class="mt-1.5 block font-mono text-[7px] tracking-[0.16em] text-[#8A9188]" data-sub>LEFT TO ORDER FOR DEC 24</span>
  </div>
  <div class="relative mb-3 h-[3px] overflow-hidden bg-[rgba(220,226,214,0.12)]"><span class="absolute inset-y-0 left-0 w-full bg-[linear-gradient(90deg,#3F6B4C,#A9E0B7)]" data-bar></span></div>
  <div class="grid grid-cols-3 gap-1.5" role="group" aria-label="Delivery method">
    <button type="button" class="wf-hsc__method flex cursor-pointer flex-col gap-[3px] border border-[rgba(228,194,123,0.55)] bg-[rgba(228,194,123,0.08)] px-2 py-[7px] text-left" data-method="standard" aria-pressed="true"><b class="text-[9.5px] font-medium text-[#F0DCA4]">Standard</b><i class="font-mono text-[6px] not-italic tracking-[0.08em] text-[#7E857C]">Dec 24 · free</i></button>
    <button type="button" class="wf-hsc__method flex cursor-pointer flex-col gap-[3px] border border-[rgba(220,226,214,0.16)] bg-[rgba(12,14,13,0.4)] px-2 py-[7px] text-left" data-method="express" aria-pressed="false"><b class="text-[9.5px] font-medium text-[#E8E4D8]">Express</b><i class="font-mono text-[6px] not-italic tracking-[0.08em] text-[#7E857C]">Dec 23 · ₹240</i></button>
    <button type="button" class="wf-hsc__method flex cursor-pointer flex-col gap-[3px] border border-[rgba(220,226,214,0.16)] bg-[rgba(12,14,13,0.4)] px-2 py-[7px] text-left" data-method="overnight" aria-pressed="false"><b class="text-[9.5px] font-medium text-[#E8E4D8]">Overnight</b><i class="font-mono text-[6px] not-italic tracking-[0.08em] text-[#7E857C]">Dec 22 · ₹680</i></button>
  </div>
  <div class="mt-auto flex justify-between gap-2 border-t border-[rgba(220,226,214,0.1)] py-[9px] font-mono text-[6px] tracking-[0.12em] text-[#7E857C]">
    <span>CUTOFF 18:00 · TODAY</span><span>PACKED IN 24H</span><span>TRACKED · SIGNED</span>
  </div>
  <p class="mb-0 mt-0 font-mono text-[6.5px] tracking-[0.13em] text-[#6E756C]">FREE OVER ₹2,000 · CUTOFFS IN LOCAL TIME</p>
</div>
`;

const twCss = `
.wf-hsc__fill{transition:width 1s linear,background .4s}
.wf-hsc__method{transition:border-color .25s,background .25s}
.wf-hsc__method[aria-pressed="true"]{border-color:rgba(228,194,123,0.55);background:rgba(228,194,123,0.08)}
.wf-hsc__method[aria-pressed="true"] b{color:#F0DCA4}
.wf-hsc__method:hover{border-color:rgba(228,194,123,0.35)}
.wf-hsc__method:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
.wf-hsc.is-late [data-time]{color:#FF9C8A}
.wf-hsc.is-late [data-bar]{background:linear-gradient(90deg,#7A2E24,#D9584A)}
.wf-hsc.is-late [data-read]{color:#FF9C8A}
`;

function setup(root) {
  const read = root.querySelector('[data-read]');
  const time = root.querySelector('[data-time]');
  const sub = root.querySelector('[data-sub]');
  const bar = root.querySelector('[data-bar]');
  const buttons = Array.from(root.querySelectorAll('[data-method]'));
  if (!time) return () => {};
  const ac = new AbortController();
  const METHODS = {
    standard: { seconds: 2 * 3600 + 14 * 60 + 9, date: 'DEC 24', label: 'STANDARD' },
    express: { seconds: 46 * 60 + 12, date: 'DEC 23', label: 'EXPRESS' },
    overnight: { seconds: 21 * 60 + 40, date: 'DEC 22', label: 'OVERNIGHT' }
  };
  let method = 'standard';
  let remaining = METHODS.standard.seconds;
  let total = METHODS.standard.seconds;
  let timer = 0;

  const paint = () => {
    const safe = Math.max(0, remaining);
    const hh = String(Math.floor(safe / 3600)).padStart(2, '0');
    const mm = String(Math.floor((safe % 3600) / 60)).padStart(2, '0');
    const ss = String(safe % 60).padStart(2, '0');
    const config = METHODS[method];
    const late = safe === 0;
    if (time) time.textContent = hh + ':' + mm + ':' + ss;
    if (sub) sub.textContent = late ? 'THIS CUTOFF HAS PASSED FOR ' + config.date : 'LEFT TO ORDER FOR ' + config.date;
    if (bar) bar.style.width = Math.max(0, Math.min(100, (safe / total) * 100)).toFixed(1) + '%';
    if (read) read.textContent = late ? 'CUTOFF PASSED · ' + config.label + ' · ' + config.date : 'ON TIME · ' + config.label + ' · ' + config.date;
    root.dataset.methodActive = method;
    root.dataset.remaining = String(safe);
    root.classList.toggle('is-late', late);
  };

  const start = () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => {
      remaining = Math.max(0, remaining - 1);
      paint();
      if (remaining === 0) window.clearInterval(timer);
    }, 1000);
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      method = button.dataset.method;
      remaining = METHODS[method].seconds;
      total = METHODS[method].seconds;
      buttons.forEach((item) => item.setAttribute('aria-pressed', item === button ? 'true' : 'false'));
      root.classList.remove('is-late');
      paint();
      start();
    }, { signal: ac.signal });
  });

  paint();
  start();

  return () => {
    window.clearInterval(timer);
    timer = 0;
    ac.abort();
    root.classList.remove('is-late');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-hsc',
  componentName: 'HolidayShippingCutoffBar'
});

export const mount = component.mount;
export const code = component.code;
export default component;
