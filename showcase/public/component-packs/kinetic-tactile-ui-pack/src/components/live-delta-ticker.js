import { define } from '../_kit.js';

/* 21 — Live delta ticker
   A sampled counter that steps every 900ms, prints the signed delta beside the
   value and pushes a bar onto a 24-slot history. Pause freezes both. */

export const meta = {
  slug: 'live-delta-ticker',
  name: 'Live delta ticker',
  group: 'Data & Telemetry Micro-UI',
  blurb: 'A sampled counter that steps every 900ms, prints the signed delta beside the value and pushes a bar onto a 24-slot history. Pause freezes both.',
  hint: 'pause the stream'
};

const bars = Array.from({ length: 24 }, (_, i) => 40 + ((i * 37) % 58));

const html = `
<div class="gx-ldt__stage" data-stage>
  <div class="gx-ldt__hud"><span>STREAM / 21</span><span data-read>LIVE · 900MS</span></div>
  <div class="gx-ldt__read">
    <span class="gx-ldt__value" data-value>4,218</span>
    <i class="gx-ldt__delta" data-delta>+0</i>
  </div>
  <span class="gx-ldt__unit">REQUESTS / MIN · SAMPLED EVERY 900MS</span>
  <div class="gx-ldt__bars" data-bars aria-hidden="true">
${bars.map((h, i) => `    <span data-bar><i></i></span>`).join('\n')}
  </div>
  <div class="gx-ldt__foot">
    <span>WINDOW 24 · <b data-avg>—</b> AVG</span>
    <button type="button" data-toggle aria-pressed="false">PAUSE</button>
    <button type="button" data-reset>RESET</button>
  </div>
</div>
`;

const css = `
.gx-ldt{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(90% 100% at 0% 0%,#171717 0%,#101010 58%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ldt *,.gx-ldt *::before,.gx-ldt *::after{box-sizing:border-box}
.gx-ldt__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:36px 20px 16px}
.gx-ldt__hud{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.15em;color:#767771}
.gx-ldt__hud [data-read]{color:#FF6A3D}
.gx-ldt.is-paused .gx-ldt__hud [data-read]{color:#8A8B85}
.gx-ldt__read{display:flex;align-items:baseline;gap:10px;margin-top:10px}
.gx-ldt__value{font-size:clamp(34px,10cqi,48px);font-weight:500;line-height:1;letter-spacing:-.055em;font-variant-numeric:tabular-nums}
.gx-ldt__delta{font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;letter-spacing:.06em;font-style:normal;
  padding:2px 5px;border:1px solid rgba(236,234,227,.14);color:#767771;transition:color .2s,border-color .2s}
.gx-ldt__delta.is-up{color:#A9E8C4;border-color:rgba(169,232,196,.45)}
.gx-ldt__delta.is-down{color:#FF6A3D;border-color:rgba(255,106,61,.5)}
.gx-ldt__unit{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.16em;color:#5F605B;margin-top:6px}
.gx-ldt__bars{flex:1;display:flex;align-items:flex-end;gap:3px;min-height:60px;margin-top:10px;
  border-bottom:1px solid rgba(236,234,227,.12);padding-bottom:1px}
.gx-ldt__bars span{flex:1;display:flex;align-items:flex-end;height:100%}
.gx-ldt__bars i{display:block;width:100%;background:rgba(236,234,227,.16);transition:height .45s cubic-bezier(.16,1,.3,1),background .3s}
.gx-ldt__bars span:nth-last-child(-n+3) i{background:rgba(255,106,61,.6)}
.gx-ldt__foot{display:flex;align-items:center;gap:8px;padding-top:10px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7px;letter-spacing:.12em;color:#767771}
.gx-ldt__foot span{flex:1}
.gx-ldt__foot b{font-weight:400;color:#ECEAE3}
.gx-ldt__foot button{border:1px solid rgba(236,234,227,.18);background:transparent;color:#ECEAE3;border-radius:999px;
  padding:5px 9px;font:inherit;font-size:7px;letter-spacing:.14em;cursor:pointer;transition:background .25s,color .25s,border-color .25s}
.gx-ldt__foot button:hover{background:#ECEAE3;color:#0E0E0E;border-color:#ECEAE3}
.gx-ldt__foot button:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(255,106,61,.4)}
.gx-ldt.is-paused [data-toggle]{border-color:rgba(255,106,61,.55);color:#FF6A3D}
@media (max-width:480px){.gx-ldt__value{font-size:36px}.gx-ldt__bars{gap:2px}}
`;

const twHtml = `
<div class="gx-ldt relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 flex flex-col px-5 pb-4 pt-9">
    <div class="flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>STREAM / 21</span><span class="text-[#FF6A3D]" data-read>LIVE · 900MS</span></div>
    <div class="mt-2.5 flex items-baseline gap-2.5"><span class="text-[clamp(34px,10cqi,48px)] font-medium leading-none tracking-[-0.055em] tabular-nums" data-value>4,218</span><i class="border border-[rgba(236,234,227,0.14)] px-1.5 py-0.5 font-mono text-[10px] not-italic tracking-[0.06em] text-[#767771]" data-delta>+0</i></div>
    <span class="mt-1.5 font-mono text-[6.5px] tracking-[0.16em] text-[#5F605B]">REQUESTS / MIN · SAMPLED EVERY 900MS</span>
    <div class="mt-2.5 flex min-h-[60px] flex-1 items-end gap-[3px] border-b border-[rgba(236,234,227,0.12)] pb-px" data-bars aria-hidden="true">
${bars.map(() => `      <span class="flex h-full flex-1 items-end"><i class="block w-full bg-[rgba(236,234,227,0.16)] transition-[height] duration-500"></i></span>`).join('\n')}
    </div>
    <div class="flex items-center gap-2 border-t-0 pt-2.5 font-mono text-[7px] tracking-[0.12em] text-[#767771]">
      <span class="flex-1">WINDOW 24 · <b class="font-normal text-[#ECEAE3]" data-avg>—</b> AVG</span>
      <button class="rounded-full border border-[rgba(236,234,227,0.18)] bg-transparent px-2.5 py-1.5 text-[7px] tracking-[0.14em] text-[#ECEAE3] hover:bg-[#ECEAE3] hover:text-[#0E0E0E]" type="button" data-toggle aria-pressed="false">PAUSE</button>
      <button class="rounded-full border border-[rgba(236,234,227,0.18)] bg-transparent px-2.5 py-1.5 text-[7px] tracking-[0.14em] text-[#ECEAE3] hover:bg-[#ECEAE3] hover:text-[#0E0E0E]" type="button" data-reset>RESET</button>
    </div>
  </div>
</div>
`;

const twCss = `
.gx-ldt [data-delta].is-up{color:#A9E8C4;border-color:rgba(169,232,196,0.45)}
.gx-ldt [data-delta].is-down{color:#FF6A3D;border-color:rgba(255,106,61,0.5)}
.gx-ldt.is-paused [data-read]{color:#8A8B85}
.gx-ldt.is-paused [data-toggle]{border-color:rgba(255,106,61,0.55);color:#FF6A3D}
.gx-ldt [data-bars] span:nth-last-child(-n+3) i{background:rgba(255,106,61,0.6)}
`;

function setup(root) {
  const valueEl = root.querySelector('[data-value]');
  const deltaEl = root.querySelector('[data-delta]');
  const read = root.querySelector('[data-read]');
  const avg = root.querySelector('[data-avg]');
  const toggle = root.querySelector('[data-toggle]');
  const reset = root.querySelector('[data-reset]');
  const bars = Array.from(root.querySelectorAll('[data-bar]'));
  if (!valueEl || !bars.length) return () => {};
  const ac = new AbortController();
  let series = [];
  let value = 4218;
  let running = true;
  let timer = 0;

  const seed = () => {
    series = bars.map((_, i) => 40 + ((i * 37) % 58));
    value = 4218;
    sync();
  };

  const sync = () => {
    series.forEach((height, i) => {
      const bar = bars[i] && bars[i].querySelector('i');
      if (bar) bar.style.height = Math.max(6, Math.min(100, height)) + '%';
    });
    if (avg) avg.textContent = Math.round(series.reduce((sum, n) => sum + n, 0) / series.length) + '%';
  };

  const tick = () => {
    const delta = Math.round((Math.random() - 0.4) * 26);
    value = Math.max(0, value + delta);
    if (valueEl) valueEl.textContent = value.toLocaleString('en-US');
    if (deltaEl) {
      deltaEl.textContent = (delta >= 0 ? '+' : '') + delta;
      deltaEl.classList.remove('is-up', 'is-down');
      deltaEl.classList.add(delta >= 0 ? 'is-up' : 'is-down');
    }
    series.push(45 + Math.random() * 50);
    series.shift();
    sync();
    if (read) read.textContent = 'LIVE · ' + value.toLocaleString('en-US');
  };

  const start = () => {
    window.clearInterval(timer);
    timer = window.setInterval(tick, 900);
  };

  const stop = () => {
    window.clearInterval(timer);
    timer = 0;
  };

  if (toggle) {
    toggle.addEventListener('click', () => {
      running = !running;
      root.classList.toggle('is-paused', !running);
      toggle.setAttribute('aria-pressed', running ? 'false' : 'true');
      toggle.textContent = running ? 'PAUSE' : 'RESUME';
      if (read) read.textContent = running ? 'LIVE · ' + value.toLocaleString('en-US') : 'PAUSED · ' + value.toLocaleString('en-US');
      if (running) start(); else stop();
    }, { signal: ac.signal });
  }

  if (reset) {
    reset.addEventListener('click', () => {
      seed();
      running = true;
      root.classList.remove('is-paused');
      if (toggle) { toggle.setAttribute('aria-pressed', 'false'); toggle.textContent = 'PAUSE'; }
      if (deltaEl) { deltaEl.textContent = '+0'; deltaEl.classList.remove('is-up', 'is-down'); }
      if (valueEl) valueEl.textContent = value.toLocaleString('en-US');
      if (read) read.textContent = 'LIVE · 900MS';
      start();
    }, { signal: ac.signal });
  }

  seed();
  if (valueEl) valueEl.textContent = value.toLocaleString('en-US');
  start();

  return () => {
    if (timer) window.clearInterval(timer);
    ac.abort();
    root.classList.remove('is-paused');
    bars.forEach((bar) => {
      const fill = bar.querySelector('i');
      if (fill) fill.style.height = '';
    });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-ldt',
  componentName: 'LiveDeltaTicker'
});

export const mount = component.mount;
export const code = component.code;
export default component;
