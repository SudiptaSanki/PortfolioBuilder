import { define } from '../_kit.js';

/* 19 — Counter progress ring
   A gradient SVG ring and a tabular number counter animate together from 0 to
   68% on mount, then leap between 25 / 68 / 100 presets on an eased rAF ramp. */

export const meta = {
  slug: 'counter-progress-ring',
  name: 'Counter progress ring',
  group: 'Counters, Vault & Loaders',
  blurb: 'An animated gradient SVG progress ring paired with a rolling tabular number counter. Three presets ease the ring and digits to 25, 68 or 100 without a pixel of layout shift.',
  hint: 'click 25 / 68 / 100 presets · ring and number ease together'
};

const html = `
<div class="fx-cpr__inner" data-root>
  <div class="fx-cpr__wash" aria-hidden="true"></div>
  <div class="fx-cpr__top">
    <span class="fx-cpr__tag"><i aria-hidden="true"></i>COUNTER · RING</span>
    <span class="fx-cpr__read" data-read>REACH · 68%</span>
  </div>

  <div class="fx-cpr__center">
    <div class="fx-cpr__dial" data-dial>
      <span class="fx-cpr__glow" aria-hidden="true"></span>
      <svg class="fx-cpr__svg" viewBox="0 0 200 200" width="200" height="200" aria-hidden="true">
        <defs>
          <linearGradient id="fx-cpr-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#7EF2C6" />
            <stop offset="0.52" stop-color="#67D4FF" />
            <stop offset="1" stop-color="#B7A4FF" />
          </linearGradient>
        </defs>
        <circle class="fx-cpr__track" cx="100" cy="100" r="80" pathLength="100" />
        <circle class="fx-cpr__ring" cx="100" cy="100" r="80" pathLength="100" data-ring />
        <circle class="fx-cpr__tip" cx="100" cy="100" r="80" pathLength="100" data-tip />
      </svg>
      <div class="fx-cpr__face" aria-live="polite">
        <span class="fx-cpr__num"><b data-value>0</b><i>%</i></span>
        <span class="fx-cpr__label">REACH</span>
      </div>
    </div>

    <div class="fx-cpr__stats">
      <div class="fx-cpr__stat"><span>SPOTS FILLED</span><b data-count>82 / 120</b></div>
      <div class="fx-cpr__stat"><span>STEP</span><b data-step>+14 this week</b></div>
    </div>

    <div class="fx-cpr__presets" role="group" aria-label="Set progress">
      <button class="fx-cpr__preset" type="button" data-preset="25" aria-pressed="false">25<span>%</span></button>
      <button class="fx-cpr__preset is-on" type="button" data-preset="68" aria-pressed="true">68<span>%</span></button>
      <button class="fx-cpr__preset" type="button" data-preset="100" aria-pressed="false">100<span>%</span></button>
    </div>
  </div>

  <p class="fx-cpr__hint">CLICK A PRESET · RING AND TABULAR COUNTER EASE TOGETHER</p>
</div>
`;

const css = `
.fx-cpr{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#090C15;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-cpr,.fx-cpr *,.fx-cpr *::before,.fx-cpr *::after{box-sizing:border-box}
.fx-cpr__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 20px 22px}
.fx-cpr__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(62% 58% at 24% 20%,rgba(103,212,255,.14),transparent 66%),radial-gradient(64% 58% at 80% 82%,rgba(126,242,198,.14),transparent 66%),radial-gradient(46% 44% at 50% 48%,rgba(183,164,255,.1),transparent 72%)}
.fx-cpr__wash::after{content:"";position:absolute;inset:0;opacity:.24;background-image:radial-gradient(rgba(246,248,253,.18) 1px,transparent 1px);background-size:24px 24px;mask-image:radial-gradient(68% 68% at 50% 48%,#000,transparent 80%)}
.fx-cpr__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:5;pointer-events:none}
.fx-cpr__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-cpr__tag i{width:5px;height:5px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 10px #7EF2C6}
.fx-cpr__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7EF2C6;font-variant-numeric:tabular-nums}

.fx-cpr__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:14px}
.fx-cpr__dial{position:relative;width:min(58cqw,190px);aspect-ratio:1;display:grid;place-items:center;transition:transform .5s cubic-bezier(.2,1.4,.4,1)}
.fx-cpr__dial:hover{transform:translateY(-2px) scale(1.015)}
.fx-cpr__glow{position:absolute;inset:8%;border-radius:50%;pointer-events:none;filter:blur(20px);opacity:.55;
  background:radial-gradient(circle at 46% 42%,rgba(126,242,198,.42),rgba(103,212,255,.24) 44%,rgba(183,164,255,.14) 68%,transparent 78%);
  transition:opacity .4s,transform .5s cubic-bezier(.2,1.4,.4,1)}
.fx-cpr__dial:hover .fx-cpr__glow{opacity:.9;transform:scale(1.08)}
.fx-cpr__svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);overflow:visible}
.fx-cpr__track{fill:none;stroke:rgba(246,248,253,.1);stroke-width:11}
.fx-cpr__ring{fill:none;stroke:url(#fx-cpr-grad);stroke-width:11;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100;
  filter:drop-shadow(0 0 8px rgba(103,212,255,.46))}
.fx-cpr__tip{fill:none;stroke:#FFFFFF;stroke-width:5;stroke-linecap:round;stroke-dasharray:0.1 100;stroke-dashoffset:0;opacity:0;transition:opacity .3s}
.fx-cpr__dial:hover .fx-cpr__tip{opacity:.85}
.fx-cpr__face{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;z-index:2;pointer-events:none}
.fx-cpr__num{display:flex;align-items:baseline;gap:1px;font-variant-numeric:tabular-nums;font-feature-settings:'tnum'}
.fx-cpr__num b{font-size:clamp(36px,8cqw,50px);line-height:0.95;letter-spacing:-.055em;font-weight:600;color:#F6F8FD}
.fx-cpr__num i{font-size:clamp(15px,3cqw,19px);font-style:normal;font-weight:500;color:#7EF2C6;letter-spacing:-.02em}
.fx-cpr__label{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;color:#8E99B2}

.fx-cpr__stats{display:flex;align-items:center;gap:8px}
.fx-cpr__stat{display:flex;align-items:center;gap:7px;padding:7px 10px;border-radius:999px;border:1px solid rgba(246,248,253,.12);background:rgba(246,248,253,.045);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.05em;color:#7E8AA4}
.fx-cpr__stat b{font-weight:500;color:#DCE6F8;font-variant-numeric:tabular-nums}
.fx-cpr__presets{display:flex;align-items:center;gap:7px;padding:5px;border-radius:999px;border:1px solid rgba(246,248,253,.14);background:rgba(246,248,253,.045);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 10px 22px rgba(0,0,0,.24);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.fx-cpr__preset{display:inline-flex;align-items:baseline;gap:1px;appearance:none;cursor:pointer;outline:none;padding:8px 15px;border-radius:999px;border:1px solid transparent;background:transparent;
  color:#B5C0D6;font:600 12.5px 'Switzer',system-ui,sans-serif;letter-spacing:-.01em;font-variant-numeric:tabular-nums;
  transition:transform .34s cubic-bezier(.2,1.55,.4,1),background .25s,color .25s,border-color .25s,box-shadow .28s}
.fx-cpr__preset span{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;font-weight:400;opacity:.7}
.fx-cpr__preset:hover{transform:translateY(-2px);background:rgba(246,248,253,.09);color:#F6F8FD;border-color:rgba(246,248,253,.16)}
.fx-cpr__preset:active{transform:scale(.94)}
.fx-cpr__preset:focus-visible{outline:2px solid #67D4FF;outline-offset:2px}
.fx-cpr__preset.is-on{color:#06131B;background:radial-gradient(circle at 22% 16%,#D9FFF3,#7EF2C6 38%,#5BCFEF 82%,#4B8BD8 100%);border-color:rgba(255,255,255,.5);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 8px 18px rgba(0,0,0,.24),0 0 18px rgba(126,242,198,.24)}
.fx-cpr__preset.is-on span{opacity:.8}
.fx-cpr__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.36)}
@container (max-width:420px){
  .fx-cpr__inner{padding:44px 13px 18px}
  .fx-cpr__dial{width:min(52cqw,166px)}
  .fx-cpr__num b{font-size:36px}
  .fx-cpr__stats{gap:6px}
  .fx-cpr__stat{padding:6px 8px;font-size:6.5px}
  .fx-cpr__preset{padding:7px 13px;font-size:11.5px}
  .fx-cpr__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-cpr__dial,.fx-cpr__glow,.fx-cpr__tip,.fx-cpr__preset{transition:none !important}
}
`;

const twHtml = `
<div class="fx-cpr__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-cpr__wash pointer-events-none absolute inset-0 bg-[radial-gradient(62%_58%_at_24%_20%,rgba(103,212,255,0.14),transparent_66%),radial-gradient(64%_58%_at_80%_82%,rgba(126,242,198,0.14),transparent_66%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[5] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#7EF2C6] shadow-[0_0_10px_#7EF2C6]" aria-hidden="true"></i>COUNTER · RING</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#7EF2C6]" data-read>REACH · 68%</span>
  </div>

  <div class="relative z-[3] flex flex-col items-center gap-3.5">
    <div class="fx-cpr__dial relative grid aspect-square w-[min(58cqw,190px)] place-items-center" data-dial>
      <span class="fx-cpr__glow pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_46%_42%,rgba(126,242,198,0.42),rgba(103,212,255,0.24)_44%,rgba(183,164,255,0.14)_68%,transparent_78%)] opacity-55 blur-[20px]" aria-hidden="true"></span>
      <svg class="fx-cpr__svg absolute inset-0 h-full w-full -rotate-90 overflow-visible" viewBox="0 0 200 200" aria-hidden="true">
        <defs><linearGradient id="fx-cpr-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7EF2C6" /><stop offset="0.52" stop-color="#67D4FF" /><stop offset="1" stop-color="#B7A4FF" /></linearGradient></defs>
        <circle class="fx-cpr__track" cx="100" cy="100" r="80" pathLength="100" />
        <circle class="fx-cpr__ring" cx="100" cy="100" r="80" pathLength="100" data-ring />
        <circle class="fx-cpr__tip" cx="100" cy="100" r="80" pathLength="100" data-tip />
      </svg>
      <div class="relative z-[2] flex flex-col items-center gap-0.5" aria-live="polite">
        <span class="flex items-baseline gap-px tabular-nums"><b class="text-[clamp(36px,8cqw,50px)] font-semibold leading-none tracking-[-0.055em] text-[#F6F8FD]" data-value>0</b><i class="text-[clamp(15px,3cqw,19px)] font-medium not-italic text-[#7EF2C6]">%</i></span>
        <span class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.16em] text-[#8E99B2]">REACH</span>
      </div>
    </div>

    <div class="flex items-center gap-2">
      <div class="flex items-center gap-[7px] rounded-full border border-white/10 bg-white/5 px-2.5 py-[7px] font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.05em] text-[#7E8AA4]"><span>SPOTS FILLED</span><b class="font-medium text-[#DCE6F8]" data-count>82 / 120</b></div>
      <div class="flex items-center gap-[7px] rounded-full border border-white/10 bg-white/5 px-2.5 py-[7px] font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.05em] text-[#7E8AA4]"><span>STEP</span><b class="font-medium text-[#DCE6F8]" data-step>+14 this week</b></div>
    </div>

    <div class="flex items-center gap-[7px] rounded-full border border-white/15 bg-white/5 p-[5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_10px_22px_rgba(0,0,0,0.24)] backdrop-blur-xl" role="group" aria-label="Set progress">
      <button class="fx-cpr__preset inline-flex cursor-pointer appearance-none items-baseline gap-px rounded-full border border-transparent bg-transparent px-[15px] py-2 text-[12.5px] font-semibold text-[#B5C0D6] outline-none" type="button" data-preset="25" aria-pressed="false">25<span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] font-normal opacity-70">%</span></button>
      <button class="fx-cpr__preset is-on inline-flex cursor-pointer appearance-none items-baseline gap-px rounded-full border border-white/50 bg-[radial-gradient(circle_at_22%_16%,#D9FFF3,#7EF2C6_38%,#5BCFEF_82%,#4B8BD8_100%)] px-[15px] py-2 text-[12.5px] font-semibold text-[#06131B] outline-none" type="button" data-preset="68" aria-pressed="true">68<span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] font-normal opacity-70">%</span></button>
      <button class="fx-cpr__preset inline-flex cursor-pointer appearance-none items-baseline gap-px rounded-full border border-transparent bg-transparent px-[15px] py-2 text-[12.5px] font-semibold text-[#B5C0D6] outline-none" type="button" data-preset="100" aria-pressed="false">100<span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] font-normal opacity-70">%</span></button>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">CLICK A PRESET · RING AND TABULAR COUNTER EASE TOGETHER</p>
</div>
`;

const twCss = `
.fx-cpr__dial{transition:transform 0.5s cubic-bezier(0.2,1.4,0.4,1)}
.fx-cpr__dial:hover{transform:translateY(-2px) scale(1.015)}
.fx-cpr__glow{transition:opacity 0.4s,transform 0.5s cubic-bezier(0.2,1.4,0.4,1)}
.fx-cpr__dial:hover .fx-cpr__glow{opacity:0.9;transform:scale(1.08)}
.fx-cpr__track{fill:none;stroke:rgba(246,248,253,0.1);stroke-width:11}
.fx-cpr__ring{fill:none;stroke:url(#fx-cpr-grad);stroke-width:11;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100;filter:drop-shadow(0 0 8px rgba(103,212,255,0.46))}
.fx-cpr__tip{fill:none;stroke:#FFFFFF;stroke-width:5;stroke-linecap:round;stroke-dasharray:0.1 100;stroke-dashoffset:0;opacity:0;transition:opacity 0.3s}
.fx-cpr__dial:hover .fx-cpr__tip{opacity:0.85}
.fx-cpr__preset{transition:transform 0.34s cubic-bezier(0.2,1.55,0.4,1),background 0.25s,color 0.25s,border-color 0.25s,box-shadow 0.28s}
.fx-cpr__preset:hover{transform:translateY(-2px);background:rgba(246,248,253,0.09);color:#F6F8FD;border-color:rgba(246,248,253,0.16)}
.fx-cpr__preset:active{transform:scale(0.94)}
.fx-cpr__preset:focus-visible{outline:2px solid #67D4FF;outline-offset:2px}
.fx-cpr__preset.is-on{color:#06131B;background:radial-gradient(circle at 22% 16%,#D9FFF3,#7EF2C6 38%,#5BCFEF 82%,#4B8BD8 100%);border-color:rgba(255,255,255,0.5);box-shadow:inset 0 1px 0 rgba(255,255,255,0.7),0 8px 18px rgba(0,0,0,0.24),0 0 18px rgba(126,242,198,0.24)}
.fx-cpr__preset.is-on:hover{background:radial-gradient(circle at 22% 16%,#D9FFF3,#7EF2C6 38%,#5BCFEF 82%,#4B8BD8 100%);color:#06131B}
@media (prefers-reduced-motion:reduce){.fx-cpr__dial,.fx-cpr__glow,.fx-cpr__tip,.fx-cpr__preset{transition:none !important}}
`;

function setup(root) {
  const ring = root.querySelector('[data-ring]');
  const valueEl = root.querySelector('[data-value]');
  const read = root.querySelector('[data-read]');
  const count = root.querySelector('[data-count]');
  const step = root.querySelector('[data-step]');
  const presets = Array.from(root.querySelectorAll('[data-preset]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const meta = {
    25: { count: '30 / 120', step: '+4 this week' },
    68: { count: '82 / 120', step: '+14 this week' },
    100: { count: '120 / 120', step: 'Goal cleared' }
  };

  let current = 0;
  let target = 68;
  let raf = 0;

  function paint(value, nearestTarget) {
    const pct = Math.max(0, Math.min(100, value));
    ring.style.strokeDashoffset = (100 - pct).toFixed(2);
    valueEl.textContent = String(Math.round(pct));
    read.textContent = 'REACH · ' + Math.round(pct) + '%';
    presets.forEach((btn) => {
      const n = Number(btn.dataset.preset);
      const on = n === nearestTarget;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (nearestTarget && meta[nearestTarget]) {
      count.textContent = meta[nearestTarget].count;
      step.textContent = meta[nearestTarget].step;
    }
  }

  function animateTo(next) {
    window.cancelAnimationFrame(raf);
    target = next;
    const from = current;
    const diff = target - from;
    if (reduce || diff === 0) {
      current = target;
      paint(current, target);
      return;
    }
    const start = performance.now();
    const dur = 900;
    function tick(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      current = from + diff * eased;
      paint(current, target);
      if (t < 1) raf = window.requestAnimationFrame(tick);
      else { current = target; paint(current, target); }
    }
    raf = window.requestAnimationFrame(tick);
  }

  function onPreset(event) {
    animateTo(Number(event.currentTarget.dataset.preset));
  }

  presets.forEach((btn) => btn.addEventListener('click', onPreset));
  paint(0, 68);
  if (reduce) { current = 68; paint(68, 68); }
  else raf = window.requestAnimationFrame(() => animateTo(68));

  return () => {
    window.cancelAnimationFrame(raf);
    presets.forEach((btn) => btn.removeEventListener('click', onPreset));
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cpr',
  componentName: 'CounterProgressRing'
});

export const mount = component.mount;
export const code = component.code;
export default component;
