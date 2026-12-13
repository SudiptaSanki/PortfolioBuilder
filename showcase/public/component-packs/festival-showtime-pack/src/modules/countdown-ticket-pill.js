import { define } from '../_kit.js';

/* 16 — Countdown ticket pill
   A rounded ticket with perforated notches, a generated barcode and a
   live day/hour/minute/second countdown to the gates. */

export const meta = {
  slug: 'countdown-ticket-pill',
  name: 'Countdown ticket pill',
  group: 'Schedule & Rules',
  blurb: 'A perforated ticket pill with a generated barcode and a live day/hour/minute/second countdown that flips to LIVE at zero.',
  hint: 'watch the seconds; set a reminder'
};

const GATES = '2026-12-12T17:00:00+05:30';

const bars = (() => {
  let x = 0;
  const out = [];
  let seed = 991;
  while (x < 96) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    const width = 1 + (seed % 3);
    const gap = 1 + ((seed >> 3) % 2);
    out.push(`<rect x="${x}" y="0" width="${width}" height="20" fill="#E9EFF6"/>`);
    x += width + gap;
  }
  return out.join('');
})();

const html = `
<div class="fx-ct">
  <div class="fx-ct__head">
    <p class="fx-ct__kicker">GATES IN</p>
    <p class="fx-ct__status" data-status>ON SALE</p>
  </div>

  <div class="fx-ct__ticket" data-ticket>
    <div class="fx-ct__stub">
      <p class="fx-ct__admit">ADMIT ONE</p>
      <p class="fx-ct__date">12<br/><em>DEC</em></p>
      <p class="fx-ct__place">RIVERSIDE WALK · 17:00</p>
      <svg class="fx-ct__code" viewBox="0 0 96 20" aria-hidden="true">${bars}</svg>
    </div>

    <span class="fx-ct__perf" aria-hidden="true"></span>

    <div class="fx-ct__clock" data-clock aria-live="off">
      <div class="fx-ct__unit"><b data-d>00</b><span>DAYS</span></div>
      <div class="fx-ct__unit"><b data-h>00</b><span>HRS</span></div>
      <div class="fx-ct__unit"><b data-m>00</b><span>MIN</span></div>
      <div class="fx-ct__unit"><b data-s>00</b><span>SEC</span></div>
    </div>

    <span class="fx-ct__shine" aria-hidden="true"></span>
  </div>

  <div class="fx-ct__foot">
    <p class="fx-ct__event">NOCTURNE 26 · FIVE NIGHTS</p>
    <button class="fx-ct__remind" type="button" data-remind aria-pressed="false">Remind me</button>
  </div>
</div>
`;

const css = `
.fx-ct{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;
  justify-content:center;padding:18px}
.fx-ct *,.fx-ct *::before,.fx-ct *::after{box-sizing:border-box}
.fx-ct__head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:9px;padding:0 4px}
.fx-ct__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.3em;
  color:#EC4899}
.fx-ct__status{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;
  color:#C8FF00;display:flex;align-items:center;gap:5px}
.fx-ct__status::before{content:'';width:5px;height:5px;border-radius:50%;background:#C8FF00;
  animation:fx-ct-blink 1.6s ease-in-out infinite}
.fx-ct__status.is-live{color:#EC4899}
.fx-ct__status.is-live::before{background:#EC4899}
.fx-ct__ticket{position:relative;display:flex;align-items:stretch;border-radius:22px;overflow:hidden;
  background:#141B24;border:1px solid rgba(233,239,246,.16);
  box-shadow:0 22px 50px rgba(0,0,0,.45);min-height:148px}
.fx-ct__stub{position:relative;flex:0 0 38%;padding:14px 12px 12px;display:flex;flex-direction:column;
  justify-content:space-between;background:#1B2430;border-right:1px dashed rgba(233,239,246,.25)}
.fx-ct__admit{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.24em;
  color:#8492A2}
.fx-ct__date{margin:0;font-size:33px;line-height:.82;letter-spacing:-.06em;font-weight:500}
.fx-ct__date em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.22em;color:#C8FF00;display:block;margin-top:5px}
.fx-ct__place{margin:6px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;
  letter-spacing:.1em;color:#8492A2;line-height:1.5}
.fx-ct__code{width:76px;height:16px;margin-top:8px;opacity:.75}
.fx-ct__perf{position:absolute;left:38%;top:0;bottom:0;width:14px;margin-left:-7px;z-index:2;
  background:radial-gradient(circle at 50% 0,#0D1117 6px,transparent 6.5px) top/100% 14px no-repeat,
    radial-gradient(circle at 50% 100%,#0D1117 6px,transparent 6.5px) bottom/100% 14px no-repeat}
.fx-ct__clock{flex:1;display:grid;grid-template-columns:repeat(2,1fr);gap:2px;align-content:center;
  padding:12px 10px}
.fx-ct__unit{display:flex;flex-direction:column;align-items:center;gap:1px;padding:3px 0}
.fx-ct__unit b{font-family:'Commit Mono',ui-monospace,monospace;font-size:22px;line-height:1;
  letter-spacing:-.03em;font-weight:500;color:#E9EFF6;font-variant-numeric:tabular-nums}
.fx-ct__unit span{font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;letter-spacing:.18em;
  color:#5B6878}
.fx-ct__unit:first-child b{color:#C8FF00}
.fx-ct__clock.is-live b{color:#EC4899}
.fx-ct__shine{position:absolute;top:-60%;bottom:-60%;left:-40%;width:26%;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.13),transparent);transform:rotate(12deg);
  animation:fx-ct-sweep 6.5s ease-in-out infinite}
.fx-ct__foot{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding:0 4px}
.fx-ct__event{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.14em;
  color:#5B6878}
.fx-ct__remind{appearance:none;cursor:pointer;border:1px solid rgba(233,239,246,.22);border-radius:999px;
  background:transparent;color:#C7D3E0;padding:5px 11px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7px;letter-spacing:.1em;transition:border-color .2s,color .2s}
.fx-ct__remind:hover{border-color:#C8FF00;color:#C8FF00}
.fx-ct__remind:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-ct__remind.is-on{border-color:#C8FF00;color:#0D1117;background:#C8FF00}
@keyframes fx-ct-blink{0%,100%{opacity:.4}50%{opacity:1}}
@keyframes fx-ct-sweep{0%,72%{left:-40%}100%{left:120%}}
@media (prefers-reduced-motion:reduce){
  .fx-ct__shine{animation:none;opacity:0}
  .fx-ct__status::before{animation:none}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col justify-center overflow-hidden bg-[#0D1117] px-[18px] py-4 text-[#E9EFF6] font-sans">
  <div class="mb-2.5 flex items-baseline justify-between px-1">
    <p class="m-0 font-mono text-[8px] tracking-[0.3em] text-[#EC4899]">GATES IN</p>
    <p class="fx-ct__status m-0 flex items-center gap-1.5 font-mono text-[7px] tracking-[0.16em] text-[#C8FF00]" data-status>ON SALE</p>
  </div>

  <div class="relative flex min-h-[148px] items-stretch overflow-hidden rounded-[22px] border border-[rgba(233,239,246,0.16)] bg-[#141B24] shadow-[0_22px_50px_rgba(0,0,0,0.45)]">
    <div class="relative flex flex-[0_0_38%] flex-col justify-between border-r border-dashed border-[rgba(233,239,246,0.25)] bg-[#1B2430] px-3 pb-3 pt-3.5">
      <p class="m-0 font-mono text-[6px] tracking-[0.24em] text-[#8492A2]">ADMIT ONE</p>
      <p class="m-0 text-[33px] font-medium leading-[0.82] tracking-[-0.06em]">12<br/><em class="mt-1.5 block font-mono text-[8px] not-italic tracking-[0.22em] text-[#C8FF00]">DEC</em></p>
      <p class="mb-0 mt-1.5 font-mono text-[5.5px] leading-relaxed tracking-[0.1em] text-[#8492A2]">RIVERSIDE WALK · 17:00</p>
      <svg class="mt-2 h-4 w-[76px] opacity-75" viewBox="0 0 96 20" aria-hidden="true">${bars}</svg>
    </div>
    <span class="fx-ct__perf absolute bottom-0 left-[38%] top-0 z-[2] -ml-[7px] w-3.5" aria-hidden="true"></span>
    <div class="fx-ct__clock grid flex-1 grid-cols-2 content-center gap-0.5 px-2.5 py-3" data-clock aria-live="off">
      <div class="flex flex-col items-center gap-px py-[3px]"><b class="font-mono text-[22px] font-medium leading-none tracking-[-0.03em] text-[#C8FF00]" data-d>00</b><span class="font-mono text-[5.5px] tracking-[0.18em] text-[#5B6878]">DAYS</span></div>
      <div class="flex flex-col items-center gap-px py-[3px]"><b class="font-mono text-[22px] font-medium leading-none tracking-[-0.03em]" data-h>00</b><span class="font-mono text-[5.5px] tracking-[0.18em] text-[#5B6878]">HRS</span></div>
      <div class="flex flex-col items-center gap-px py-[3px]"><b class="font-mono text-[22px] font-medium leading-none tracking-[-0.03em]" data-m>00</b><span class="font-mono text-[5.5px] tracking-[0.18em] text-[#5B6878]">MIN</span></div>
      <div class="flex flex-col items-center gap-px py-[3px]"><b class="font-mono text-[22px] font-medium leading-none tracking-[-0.03em]" data-s>00</b><span class="font-mono text-[5.5px] tracking-[0.18em] text-[#5B6878]">SEC</span></div>
    </div>
    <span class="fx-ct__shine pointer-events-none absolute -bottom-[60%] -top-[60%] left-[-40%] w-[26%]" aria-hidden="true"></span>
  </div>

  <div class="mt-3 flex items-center justify-between px-1">
    <p class="m-0 font-mono text-[6.5px] tracking-[0.14em] text-[#5B6878]">NOCTURNE 26 · FIVE NIGHTS</p>
    <button class="cursor-pointer appearance-none rounded-full border border-[rgba(233,239,246,0.22)] bg-transparent px-[11px] py-[5px] font-mono text-[7px] tracking-[0.1em] text-[#C7D3E0] hover:border-[#C8FF00] hover:text-[#C8FF00]" type="button" data-remind aria-pressed="false">Remind me</button>
  </div>
</div>
`;

const twCss = `
.fx-ct__status::before{content:'';width:5px;height:5px;border-radius:50%;background:#C8FF00;animation:fx-ct-blink 1.6s ease-in-out infinite}
.fx-ct__status.is-live{color:#EC4899}
.fx-ct__status.is-live::before{background:#EC4899}
.fx-ct__perf{background:radial-gradient(circle at 50% 0,#0D1117 6px,transparent 6.5px) top/100% 14px no-repeat,radial-gradient(circle at 50% 100%,#0D1117 6px,transparent 6.5px) bottom/100% 14px no-repeat}
.fx-ct__clock.is-live b{color:#EC4899}
.fx-ct__shine{background:linear-gradient(90deg,transparent,rgba(255,255,255,0.13),transparent);transform:rotate(12deg);animation:fx-ct-sweep 6.5s ease-in-out infinite}
.fx-ct__remind.is-on{border-color:#C8FF00;color:#0D1117;background:#C8FF00}
.fx-ct__remind:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
@keyframes fx-ct-blink{0%,100%{opacity:.4}50%{opacity:1}}
@keyframes fx-ct-sweep{0%,72%{left:-40%}100%{left:120%}}
@media (prefers-reduced-motion:reduce){.fx-ct__shine{animation:none;opacity:0}.fx-ct__status::before{animation:none}}
`;

function setup(root) {
  const target = new Date('2026-12-12T17:00:00+05:30').getTime();
  const d = root.querySelector('[data-d]');
  const h = root.querySelector('[data-h]');
  const m = root.querySelector('[data-m]');
  const s = root.querySelector('[data-s]');
  const status = root.querySelector('[data-status]');
  const clock = root.querySelector('[data-clock]');
  const remind = root.querySelector('[data-remind]');
  const ac = new AbortController();
  let timer = 0;
  let live = false;

  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      live = true;
      d.textContent = '00';
      h.textContent = '00';
      m.textContent = '00';
      s.textContent = '00';
      status.textContent = 'LIVE NOW';
      status.classList.add('is-live');
      clock.classList.add('is-live');
      window.clearInterval(timer);
      timer = 0;
      return;
    }
    const totalSeconds = Math.floor(diff / 1000);
    d.textContent = pad(Math.floor(totalSeconds / 86400));
    h.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
    m.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
    s.textContent = pad(totalSeconds % 60);
  }

  tick();
  if (!live) timer = window.setInterval(tick, 1000);

  remind.addEventListener('click', () => {
    const on = remind.classList.toggle('is-on');
    remind.setAttribute('aria-pressed', on ? 'true' : 'false');
    remind.textContent = on ? 'Reminder set ✓' : 'Remind me';
  }, { signal: ac.signal });

  return () => {
    ac.abort();
    if (timer) window.clearInterval(timer);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ct',
  componentName: 'CountdownTicketPill'
});

export const mount = component.mount;
export const code = component.code;
export default component;
