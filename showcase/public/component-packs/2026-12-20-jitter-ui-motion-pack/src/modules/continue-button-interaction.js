import { define } from '../_kit.js';

/* 12 — Continue button interaction
   A pill whose label slides over on hover, then fills with a mint progress
   sweep on click before landing a checkmark and resetting cleanly. */

export const meta = {
  slug: 'continue-button-interaction',
  name: 'Continue button interaction',
  group: 'Prompt, Glow & Trace Buttons',
  blurb: 'A continue pill with a stacked label swap and sliding arrow on hover, a real progress fill on click, and a spring checkmark completion that resets on its own.',
  hint: 'hover to swap the label · click Continue · watch the fill reach 100%'
};

const html = `
<div class="fx-cbi__inner" data-root>
  <div class="fx-cbi__wash" aria-hidden="true"></div>
  <div class="fx-cbi__top">
    <span class="fx-cbi__tag"><i aria-hidden="true"></i>CONTINUE INTERACTION</span>
    <span class="fx-cbi__read" data-read>IDLE · STEP 3 OF 3</span>
  </div>

  <div class="fx-cbi__center">
    <div class="fx-cbi__brief">
      <span class="fx-cbi__kicker">BUILD PASS</span>
      <div class="fx-cbi__steps" aria-hidden="true">
        <span class="is-done"><i></i>Details</span><b>·</b><span class="is-done"><i></i>Shipping</span><b>·</b><span class="is-now"><i></i>Payment</span>
      </div>
    </div>

    <button class="fx-cbi__btn" type="button" data-continue aria-live="polite">
      <span class="fx-cbi__fill" data-fill aria-hidden="true"></span>
      <span class="fx-cbi__glint" aria-hidden="true"></span>
      <span class="fx-cbi__labels" aria-hidden="true">
        <span class="fx-cbi__label fx-cbi__label--idle">Continue</span>
        <span class="fx-cbi__label fx-cbi__label--hover">Let’s go</span>
        <span class="fx-cbi__label fx-cbi__label--state" data-state-label>Processing…</span>
      </span>
      <span class="fx-cbi__arrow" aria-hidden="true">
        <svg class="fx-cbi__arrow-go" viewBox="0 0 18 18" width="16" height="16" fill="none"><path d="M3.6 9h10M9.8 4.8 14 9l-4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <svg class="fx-cbi__arrow-check" viewBox="0 0 18 18" width="16" height="16" fill="none"><path d="m3.8 9.4 3.2 3.2 7.2-7.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
    </button>

    <div class="fx-cbi__progress">
      <span class="fx-cbi__track" aria-hidden="true"><i data-bar></i></span>
      <div class="fx-cbi__meta">
        <span data-sub>No charge until you confirm</span>
        <span class="fx-cbi__pct" data-pct>0%</span>
      </div>
    </div>
  </div>

  <p class="fx-cbi__hint">HOVER TO SWAP THE LABEL · CLICK CONTINUE · FILLS TO 100%</p>
</div>
`;

const css = `
.fx-cbi{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0D16;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-cbi,.fx-cbi *,.fx-cbi *::before,.fx-cbi *::after{box-sizing:border-box}
.fx-cbi__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 20px 22px}
.fx-cbi__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(62% 58% at 22% 20%,rgba(103,212,255,.14),transparent 66%),radial-gradient(64% 58% at 80% 82%,rgba(126,242,198,.14),transparent 66%),radial-gradient(42% 42% at 50% 52%,rgba(183,164,255,.08),transparent 72%)}
.fx-cbi__wash::after{content:"";position:absolute;inset:0;opacity:.24;background-image:radial-gradient(rgba(246,248,253,.18) 1px,transparent 1px);background-size:24px 24px;mask-image:radial-gradient(68% 68% at 50% 50%,#000,transparent 80%)}
.fx-cbi__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:5;pointer-events:none}
.fx-cbi__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-cbi__tag i{width:5px;height:5px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 10px #7EF2C6}
.fx-cbi__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7EF2C6;font-variant-numeric:tabular-nums}

.fx-cbi__center{position:relative;z-index:3;width:min(100%,420px);display:flex;flex-direction:column;align-items:center;gap:18px}
.fx-cbi__brief{width:100%;display:flex;flex-direction:column;align-items:center;gap:8px}
.fx-cbi__kicker{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#67D4FF}
.fx-cbi__steps{display:flex;align-items:center;gap:8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.04em;color:#6E7A94}
.fx-cbi__steps span{display:inline-flex;align-items:center;gap:5px}
.fx-cbi__steps i{width:5px;height:5px;border-radius:50%;background:currentColor}
.fx-cbi__steps .is-done{color:#7EF2C6}
.fx-cbi__steps .is-now{color:#F6F8FD}
.fx-cbi__steps .is-now i{box-shadow:0 0 8px rgba(103,212,255,.9);background:#67D4FF}

.fx-cbi__btn{position:relative;display:inline-flex;align-items:center;justify-content:center;width:min(100%,296px);height:66px;padding:0 16px 0 26px;border-radius:999px;appearance:none;cursor:pointer;outline:none;overflow:hidden;
  color:#F6F8FD;font:600 15px 'Switzer',system-ui,sans-serif;letter-spacing:-.015em;
  border:1px solid rgba(246,248,253,.24);background:linear-gradient(135deg,rgba(255,255,255,.15),rgba(255,255,255,.045) 50%,rgba(126,242,198,.07));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 16px 32px rgba(0,0,0,.36);
  backdrop-filter:blur(18px) saturate(150%);-webkit-backdrop-filter:blur(18px) saturate(150%);
  transition:transform .38s cubic-bezier(.2,1.45,.4,1),border-color .3s,box-shadow .35s}
.fx-cbi__btn:hover{transform:translateY(-3px);border-color:rgba(126,242,198,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.38),0 22px 40px rgba(0,0,0,.44),0 0 30px rgba(126,242,198,.18)}
.fx-cbi__btn:active{transform:translateY(-1px) scale(.97);transition-duration:.09s}
.fx-cbi__btn:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-cbi__fill{position:absolute;left:0;top:0;bottom:0;width:0%;border-radius:inherit;pointer-events:none;
  background:linear-gradient(90deg,rgba(126,242,198,.78),rgba(103,212,255,.74) 58%,rgba(183,164,255,.78));opacity:.92;
  box-shadow:0 0 24px rgba(103,212,255,.35);transition:width .16s linear,opacity .3s}
.fx-cbi.is-done .fx-cbi__fill{background:linear-gradient(90deg,rgba(126,242,198,.92),rgba(103,212,255,.86));opacity:1}
.fx-cbi__glint{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none}
.fx-cbi__glint::after{content:"";position:absolute;inset:-10% -45%;background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.26) 50%,transparent 60%);transform:translateX(-110%);transition:transform .8s cubic-bezier(.2,.7,.3,1)}
.fx-cbi__btn:hover .fx-cbi__glint::after{transform:translateX(110%)}
.fx-cbi.is-running .fx-cbi__glint::after{animation:fx-cbi-shimmer 1.3s linear infinite}
.fx-cbi__labels{position:relative;z-index:2;display:grid;place-items:center;overflow:hidden;height:22px;margin-right:auto;padding-left:10px}
.fx-cbi__label{grid-area:1/1;display:inline-flex;align-items:center;gap:7px;white-space:nowrap;
  transition:transform .44s cubic-bezier(.2,1.35,.35,1),opacity .28s,color .3s}
.fx-cbi__label--idle{transform:translateY(0);opacity:1}
.fx-cbi__label--hover{transform:translateY(118%);opacity:0}
.fx-cbi__label--state{transform:translateY(-118%);opacity:0}
.fx-cbi__btn:hover .fx-cbi__label--idle{transform:translateY(-118%);opacity:0}
.fx-cbi__btn:hover .fx-cbi__label--hover{transform:translateY(0);opacity:1}
.fx-cbi.is-running .fx-cbi__label--idle,.fx-cbi.is-running .fx-cbi__label--hover,
.fx-cbi.is-done .fx-cbi__label--idle,.fx-cbi.is-done .fx-cbi__label--hover{transform:translateY(-118%);opacity:0}
.fx-cbi.is-running .fx-cbi__label--state,.fx-cbi.is-done .fx-cbi__label--state{transform:translateY(0);opacity:1}
.fx-cbi.is-running .fx-cbi__label--state,.fx-cbi.is-done .fx-cbi__label--state{color:#06131B;font-weight:700}
.fx-cbi__arrow{position:relative;z-index:2;display:grid;place-items:center;width:40px;height:40px;flex:none;border-radius:50%;overflow:hidden;
  background:rgba(246,248,253,.1);border:1px solid rgba(246,248,253,.18);color:#7EF2C6;
  transition:transform .42s cubic-bezier(.2,1.55,.4,1),background .3s,color .3s,border-color .3s,box-shadow .3s}
.fx-cbi__btn:hover .fx-cbi__arrow{transform:translateX(4px) rotate(-4deg);background:linear-gradient(135deg,#7EF2C6,#67D4FF);color:#06131B;border-color:transparent;box-shadow:0 0 22px rgba(126,242,198,.34)}
.fx-cbi.is-running .fx-cbi__arrow{background:rgba(7,19,26,.2);border-color:rgba(7,19,26,.2);color:#06131B}
.fx-cbi.is-done .fx-cbi__arrow{background:linear-gradient(135deg,#7EF2C6,#67D4FF);border-color:transparent;color:#06131B;transform:translateX(0) rotate(0)}
.fx-cbi__arrow-go,.fx-cbi__arrow-check{position:absolute;inset:0;margin:auto;transition:transform .42s cubic-bezier(.2,1.55,.4,1),opacity .25s}
.fx-cbi__arrow-check{opacity:0;transform:scale(.4) rotate(-20deg)}
.fx-cbi.is-done .fx-cbi__arrow-go{opacity:0;transform:translateX(12px)}
.fx-cbi.is-done .fx-cbi__arrow-check{opacity:1;transform:scale(1) rotate(0)}

.fx-cbi__progress{width:min(100%,296px);display:grid;gap:7px}
.fx-cbi__track{height:4px;border-radius:99px;background:rgba(246,248,253,.1);overflow:hidden}
.fx-cbi__track i{display:block;height:100%;width:0%;border-radius:inherit;background:linear-gradient(90deg,#7EF2C6,#67D4FF,#B7A4FF);box-shadow:0 0 12px rgba(103,212,255,.5)}
.fx-cbi__meta{display:flex;align-items:center;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.05em;color:#8E99B2}
.fx-cbi__pct{color:#7EF2C6;font-variant-numeric:tabular-nums}
.fx-cbi__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.36)}
@keyframes fx-cbi-shimmer{0%{transform:translateX(-110%)}100%{transform:translateX(110%)}}
@container (max-width:420px){
  .fx-cbi__inner{padding:44px 13px 18px}
  .fx-cbi__btn{width:min(100%,274px);height:62px;font-size:14px}
  .fx-cbi__progress{width:min(100%,274px)}
  .fx-cbi__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-cbi__btn,.fx-cbi__label,.fx-cbi__arrow,.fx-cbi__arrow-go,.fx-cbi__arrow-check,.fx-cbi__glint::after,.fx-cbi__fill{transition:none !important}
  .fx-cbi.is-running .fx-cbi__glint::after{animation:none}
}
`;

const twHtml = `
<div class="fx-cbi__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-cbi__wash pointer-events-none absolute inset-0 bg-[radial-gradient(62%_58%_at_22%_20%,rgba(103,212,255,0.14),transparent_66%),radial-gradient(64%_58%_at_80%_82%,rgba(126,242,198,0.14),transparent_66%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[5] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#7EF2C6] shadow-[0_0_10px_#7EF2C6]" aria-hidden="true"></i>CONTINUE INTERACTION</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#7EF2C6]" data-read>IDLE · STEP 3 OF 3</span>
  </div>

  <div class="relative z-[3] flex w-[min(100%,420px)] flex-col items-center gap-[18px]">
    <div class="flex w-full flex-col items-center gap-2">
      <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.15em] text-[#67D4FF]">BUILD PASS</span>
      <div class="flex items-center gap-2 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.04em] text-[#6E7A94]" aria-hidden="true">
        <span class="inline-flex items-center gap-1.5 text-[#7EF2C6]"><i class="size-[5px] rounded-full bg-current"></i>Details</span><b>·</b>
        <span class="inline-flex items-center gap-1.5 text-[#7EF2C6]"><i class="size-[5px] rounded-full bg-current"></i>Shipping</span><b>·</b>
        <span class="inline-flex items-center gap-1.5 text-[#F6F8FD]"><i class="size-[5px] rounded-full bg-[#67D4FF]"></i>Payment</span>
      </div>
    </div>

    <button class="fx-cbi__btn relative inline-flex h-[66px] w-[min(100%,296px)] cursor-pointer appearance-none items-center justify-center overflow-hidden rounded-full border border-white/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.15),rgba(255,255,255,0.045)_50%,rgba(126,242,198,0.07))] pl-[26px] pr-4 text-[15px] font-semibold text-[#F6F8FD] outline-none backdrop-blur-xl" type="button" data-continue aria-live="polite">
      <span class="fx-cbi__fill pointer-events-none absolute bottom-0 left-0 top-0 w-0 rounded-full" data-fill aria-hidden="true"></span>
      <span class="fx-cbi__glint pointer-events-none absolute inset-0 overflow-hidden rounded-full" aria-hidden="true"></span>
      <span class="fx-cbi__labels relative z-[2] mr-auto grid h-[22px] place-items-center overflow-hidden pl-2.5" aria-hidden="true">
        <span class="fx-cbi__label fx-cbi__label--idle col-start-1 row-start-1 inline-flex items-center gap-[7px] whitespace-nowrap">Continue</span>
        <span class="fx-cbi__label fx-cbi__label--hover col-start-1 row-start-1 inline-flex translate-y-[118%] items-center gap-[7px] whitespace-nowrap opacity-0">Let’s go</span>
        <span class="fx-cbi__label fx-cbi__label--state col-start-1 row-start-1 inline-flex -translate-y-[118%] items-center gap-[7px] whitespace-nowrap opacity-0" data-state-label>Processing…</span>
      </span>
      <span class="fx-cbi__arrow relative z-[2] grid size-10 flex-none place-items-center overflow-hidden rounded-full border border-white/20 bg-white/10 text-[#7EF2C6]" aria-hidden="true">
        <svg class="fx-cbi__arrow-go absolute inset-0 m-auto" viewBox="0 0 18 18" width="16" height="16" fill="none"><path d="M3.6 9h10M9.8 4.8 14 9l-4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <svg class="fx-cbi__arrow-check absolute inset-0 m-auto opacity-0" viewBox="0 0 18 18" width="16" height="16" fill="none"><path d="m3.8 9.4 3.2 3.2 7.2-7.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
    </button>

    <div class="grid w-[min(100%,296px)] gap-[7px]">
      <span class="h-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true"><i class="block h-full w-0 rounded-full bg-[linear-gradient(90deg,#7EF2C6,#67D4FF,#B7A4FF)]" data-bar></i></span>
      <div class="flex items-center justify-between font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.05em] text-[#8E99B2]">
        <span data-sub>No charge until you confirm</span>
        <span class="text-[#7EF2C6]" data-pct>0%</span>
      </div>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">HOVER TO SWAP THE LABEL · CLICK CONTINUE · FILLS TO 100%</p>
</div>
`;

const twCss = `
.fx-cbi__btn{box-shadow:inset 0 1px 0 rgba(255,255,255,0.3),0 16px 32px rgba(0,0,0,0.36);backdrop-filter:blur(18px) saturate(150%);transition:transform 0.38s cubic-bezier(0.2,1.45,0.4,1),border-color 0.3s,box-shadow 0.35s}
.fx-cbi__btn:hover{transform:translateY(-3px);border-color:rgba(126,242,198,0.55);box-shadow:inset 0 1px 0 rgba(255,255,255,0.38),0 22px 40px rgba(0,0,0,0.44),0 0 30px rgba(126,242,198,0.18)}
.fx-cbi__btn:active{transform:translateY(-1px) scale(0.97);transition-duration:0.09s}
.fx-cbi__btn:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-cbi__fill{background:linear-gradient(90deg,rgba(126,242,198,0.78),rgba(103,212,255,0.74) 58%,rgba(183,164,255,0.78));opacity:0.92;box-shadow:0 0 24px rgba(103,212,255,0.35);transition:width 0.16s linear,opacity 0.3s}
.fx-cbi.is-done .fx-cbi__fill{background:linear-gradient(90deg,rgba(126,242,198,0.92),rgba(103,212,255,0.86));opacity:1}
.fx-cbi__glint::after{content:"";position:absolute;inset:-10% -45%;background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,0.26) 50%,transparent 60%);transform:translateX(-110%);transition:transform 0.8s cubic-bezier(0.2,0.7,0.3,1)}
.fx-cbi__btn:hover .fx-cbi__glint::after{transform:translateX(110%)}
.fx-cbi.is-running .fx-cbi__glint::after{animation:fx-cbi-shimmer 1.3s linear infinite}
.fx-cbi__label{transition:transform 0.44s cubic-bezier(0.2,1.35,0.35,1),opacity 0.28s,color 0.3s}
.fx-cbi__btn:hover .fx-cbi__label--idle{transform:translateY(-118%);opacity:0}
.fx-cbi__btn:hover .fx-cbi__label--hover{transform:translateY(0);opacity:1}
.fx-cbi.is-running .fx-cbi__label--idle,.fx-cbi.is-running .fx-cbi__label--hover,.fx-cbi.is-done .fx-cbi__label--idle,.fx-cbi.is-done .fx-cbi__label--hover{transform:translateY(-118%);opacity:0}
.fx-cbi.is-running .fx-cbi__label--state,.fx-cbi.is-done .fx-cbi__label--state{transform:translateY(0);opacity:1;color:#06131B;font-weight:700}
.fx-cbi__arrow{transition:transform 0.42s cubic-bezier(0.2,1.55,0.4,1),background 0.3s,color 0.3s,border-color 0.3s,box-shadow 0.3s}
.fx-cbi__btn:hover .fx-cbi__arrow{transform:translateX(4px) rotate(-4deg);background:linear-gradient(135deg,#7EF2C6,#67D4FF);color:#06131B;border-color:transparent;box-shadow:0 0 22px rgba(126,242,198,0.34)}
.fx-cbi.is-running .fx-cbi__arrow{background:rgba(7,19,26,0.2);border-color:rgba(7,19,26,0.2);color:#06131B}
.fx-cbi.is-done .fx-cbi__arrow{background:linear-gradient(135deg,#7EF2C6,#67D4FF);border-color:transparent;color:#06131B;transform:translateX(0) rotate(0)}
.fx-cbi__arrow-go,.fx-cbi__arrow-check{transition:transform 0.42s cubic-bezier(0.2,1.55,0.4,1),opacity 0.25s}
.fx-cbi__arrow-check{transform:scale(0.4) rotate(-20deg)}
.fx-cbi.is-done .fx-cbi__arrow-go{opacity:0;transform:translateX(12px)}
.fx-cbi.is-done .fx-cbi__arrow-check{opacity:1;transform:scale(1) rotate(0)}
@keyframes fx-cbi-shimmer{0%{transform:translateX(-110%)}100%{transform:translateX(110%)}}
@media (prefers-reduced-motion:reduce){.fx-cbi__btn,.fx-cbi__label,.fx-cbi__arrow,.fx-cbi__arrow-go,.fx-cbi__arrow-check,.fx-cbi__glint::after,.fx-cbi__fill{transition:none !important}.fx-cbi.is-running .fx-cbi__glint::after{animation:none}}
`;

function setup(root) {
  const btn = root.querySelector('[data-continue]');
  const fill = root.querySelector('[data-fill]');
  const bar = root.querySelector('[data-bar]');
  const read = root.querySelector('[data-read]');
  const sub = root.querySelector('[data-sub]');
  const pct = root.querySelector('[data-pct]');
  const stateLabel = root.querySelector('[data-state-label]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let state = 'idle';
  let raf = 0;
  let start = 0;
  let doneTimer = 0;
  let resetTimer = 0;
  const DURATION = 1300;

  function clearTimers() {
    window.cancelAnimationFrame(raf);
    window.clearTimeout(doneTimer);
    window.clearTimeout(resetTimer);
  }

  function setIdle() {
    state = 'idle';
    root.classList.remove('is-running', 'is-done');
    fill.style.width = '0%';
    bar.style.width = '0%';
    pct.textContent = '0%';
    read.textContent = 'IDLE · STEP 3 OF 3';
    sub.textContent = 'No charge until you confirm';
    stateLabel.textContent = 'Processing…';
  }

  function tick(now) {
    if (state !== 'running') return;
    const raw = Math.min(1, (now - start) / DURATION);
    const eased = 1 - Math.pow(1 - raw, 2.2);
    const value = Math.round(eased * 100);
    fill.style.width = (eased * 100).toFixed(1) + '%';
    bar.style.width = (eased * 100).toFixed(1) + '%';
    pct.textContent = value + '%';
    read.textContent = 'RUNNING · ' + value + '%';
    if (raw < 1) raf = window.requestAnimationFrame(tick);
    else finish();
  }

  function finish() {
    state = 'done';
    root.classList.remove('is-running');
    root.classList.add('is-done');
    fill.style.width = '100%';
    bar.style.width = '100%';
    pct.textContent = '100%';
    read.textContent = 'DONE · 100%';
    sub.textContent = 'Pass confirmed · resetting on its own';
    stateLabel.textContent = 'All set';
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      setIdle();
    }, 1900);
  }

  function startRun() {
    if (state === 'running') return;
    if (state === 'done') {
      clearTimers();
      setIdle();
      return;
    }
    state = 'running';
    root.classList.add('is-running');
    root.classList.remove('is-done');
    stateLabel.textContent = 'Processing…';
    fill.style.width = '0%';
    bar.style.width = '0%';
    pct.textContent = '0%';
    sub.textContent = 'Confirming your studio pass';
    read.textContent = 'RUNNING · 0%';
    if (reduce) {
      fill.style.width = '100%';
      bar.style.width = '100%';
      pct.textContent = '100%';
      doneTimer = window.setTimeout(finish, 420);
      return;
    }
    start = performance.now();
    raf = window.requestAnimationFrame(tick);
  }

  btn.addEventListener('click', startRun);
  setIdle();

  return () => {
    clearTimers();
    btn.removeEventListener('click', startRun);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cbi',
  componentName: 'ContinueButtonInteraction'
});

export const mount = component.mount;
export const code = component.code;
export default component;
