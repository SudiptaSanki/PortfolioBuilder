import { define } from '../_kit.js';

/* 19 — Badges
   Six badge shapes in one panel: a live dot, a quiet dot, a counter
   pill that clamps at 99+, a corner badge on an avatar, a tag, and a
   pulsing alert. */

export const meta = {
  slug: 'badges',
  name: 'Badges',
  group: 'Controls & Feedback',
  blurb: 'Status dots, a counter that clamps at 99+, a corner badge on an avatar, a tag and a pulsing alert — all sized so they never nudge the layout.',
  hint: 'press +50 until the counter clamps'
};

const html = `
<div class="gx-bd__stage" data-stage data-count="12">
  <div class="gx-bd__bar">
    <span class="gx-bd__brand">BADGES</span>
    <span class="gx-bd__read" data-read>COUNTER 12</span>
  </div>

  <div class="gx-bd__grid">
    <div class="gx-bd__spec">
      <span class="gx-bd__status"><i class="gx-bd__dot gx-bd__dot--live" aria-hidden="true"></i>Live</span>
      <span class="gx-bd__cap">status dot</span>
    </div>

    <div class="gx-bd__spec">
      <span class="gx-bd__status"><i class="gx-bd__dot" aria-hidden="true"></i>Idle</span>
      <span class="gx-bd__cap">quiet state</span>
    </div>

    <div class="gx-bd__spec">
      <span class="gx-bd__count">
        <span class="gx-bd__pill" data-pill>12</span>
        <button class="gx-bd__mini" type="button" data-inc="1" aria-label="Add one">+1</button>
        <button class="gx-bd__mini" type="button" data-inc="50" aria-label="Add fifty">+50</button>
      </span>
      <span class="gx-bd__cap">counter pill</span>
    </div>

    <div class="gx-bd__spec">
      <span class="gx-bd__avatar">MV<span class="gx-bd__corner" data-corner>9</span></span>
      <span class="gx-bd__cap">corner badge</span>
    </div>

    <div class="gx-bd__spec">
      <span class="gx-bd__tag">New</span>
      <span class="gx-bd__cap">tag</span>
    </div>

    <div class="gx-bd__spec">
      <span class="gx-bd__status"><i class="gx-bd__dot gx-bd__dot--alert" aria-hidden="true"></i>3 alerts</span>
      <span class="gx-bd__cap">pulse alert</span>
    </div>
  </div>
</div>
`;

const css = `
.gx-bd{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-bd *,.gx-bd *::before,.gx-bd *::after{box-sizing:border-box}
.gx-bd__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-bd__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-bd__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-bd__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#FF7BA8}
.gx-bd__grid{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:1px;background:rgba(226,238,250,.06);
  margin:12px;border:1px solid rgba(226,238,250,.08)}
.gx-bd__spec{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:8px;
  background:#0E1319;padding:12px 11px;min-width:0}
.gx-bd__cap{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;
  text-transform:uppercase;color:#3F4C5A}
.gx-bd__status{display:inline-flex;align-items:center;gap:6px;font-size:10.5px;color:#C6D1DC}
.gx-bd__dot{width:6px;height:6px;border-radius:50%;background:#3F4C5A;display:inline-block}
.gx-bd__dot--live{background:#57D98A;box-shadow:0 0 0 3px rgba(87,217,138,.18)}
.gx-bd__dot--alert{background:#FF7BA8;position:relative}
.gx-bd__dot--alert:after{content:"";position:absolute;inset:-3px;border-radius:50%;border:1px solid #FF7BA8;
  animation:gx-bd-pulse 1.8s ease-out infinite}
@keyframes gx-bd-pulse{0%{transform:scale(.7);opacity:.9}70%{transform:scale(1.9);opacity:0}100%{opacity:0}}
.gx-bd__count{display:inline-flex;align-items:center;gap:5px}
.gx-bd__pill{display:inline-grid;place-items:center;min-width:24px;height:18px;padding:0 6px;
  background:#FF7BA8;color:#2A0713;border-radius:999px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8.5px;font-weight:600;letter-spacing:.02em}
.gx-bd__pill.is-hot{background:#FF5C8E}
.gx-bd__mini{appearance:none;border:1px solid rgba(226,238,250,.16);background:transparent;color:#8593A3;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7pt;padding:2px 5px;border-radius:2px;cursor:pointer;
  line-height:1.4}
.gx-bd__mini:hover{color:#E9EFF6;border-color:rgba(255,123,168,.6)}
.gx-bd__avatar{position:relative;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;
  background:#1B232C;border:1px solid rgba(226,238,250,.18);font-family:'Commit Mono',ui-monospace,monospace;
  font-size:9px;color:#C6D1DC}
.gx-bd__corner{position:absolute;top:-3px;right:-4px;display:grid;place-items:center;min-width:14px;height:14px;
  padding:0 3px;border-radius:999px;background:#FF7BA8;color:#2A0713;font-size:7.5px;font-weight:600;
  border:2px solid #0E1319;box-sizing:content-box}
.gx-bd__tag{display:inline-block;padding:3px 7px;border-radius:2px;background:rgba(53,224,208,.14);
  border:1px solid rgba(53,224,208,.45);color:#8FF3E9;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.12em;text-transform:uppercase}
@media (prefers-reduced-motion:reduce){.gx-bd__dot--alert:after{animation:none}}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage data-count="12">
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">BADGES</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#FF7BA8]" data-read>COUNTER 12</span>
  </div>
  <div class="gx-bd__grid m-3 grid flex-1 grid-cols-2 gap-px border border-[rgba(226,238,250,0.08)] bg-[rgba(226,238,250,0.06)]">
    <div class="flex flex-col items-start justify-center gap-2 bg-[#0E1319] px-3 py-3">
      <span class="inline-flex items-center gap-1.5 text-[10.5px] text-[#C6D1DC]"><i class="gx-bd__dot--live block h-1.5 w-1.5 rounded-full bg-[#57D98A]" aria-hidden="true"></i>Live</span>
      <span class="font-mono text-[7px] uppercase tracking-[0.14em] text-[#3F4C5A]">status dot</span>
    </div>
    <div class="flex flex-col items-start justify-center gap-2 bg-[#0E1319] px-3 py-3">
      <span class="inline-flex items-center gap-1.5 text-[10.5px] text-[#C6D1DC]"><i class="block h-1.5 w-1.5 rounded-full bg-[#3F4C5A]" aria-hidden="true"></i>Idle</span>
      <span class="font-mono text-[7px] uppercase tracking-[0.14em] text-[#3F4C5A]">quiet state</span>
    </div>
    <div class="flex flex-col items-start justify-center gap-2 bg-[#0E1319] px-3 py-3">
      <span class="inline-flex items-center gap-1.5">
        <span class="inline-grid h-[18px] min-w-6 place-items-center rounded-full bg-[#FF7BA8] px-1.5 font-mono text-[8.5px] font-semibold text-[#2A0713]" data-pill>12</span>
        <button class="rounded-sm border border-[rgba(226,238,250,0.16)] px-1.5 py-0.5 font-mono text-[7pt] text-[#8593A3] hover:text-[#E9EFF6]" type="button" data-inc="1" aria-label="Add one">+1</button>
        <button class="rounded-sm border border-[rgba(226,238,250,0.16)] px-1.5 py-0.5 font-mono text-[7pt] text-[#8593A3] hover:text-[#E9EFF6]" type="button" data-inc="50" aria-label="Add fifty">+50</button>
      </span>
      <span class="font-mono text-[7px] uppercase tracking-[0.14em] text-[#3F4C5A]">counter pill</span>
    </div>
    <div class="flex flex-col items-start justify-center gap-2 bg-[#0E1319] px-3 py-3">
      <span class="relative grid h-[34px] w-[34px] place-items-center rounded-full border border-[rgba(226,238,250,0.18)] bg-[#1B232C] font-mono text-[9px] text-[#C6D1DC]">MV<span class="absolute -right-1 -top-1 grid h-3.5 min-w-3.5 place-items-center rounded-full border-2 border-[#0E1319] bg-[#FF7BA8] px-0.5 text-[7.5px] font-semibold text-[#2A0713]" data-corner>9</span></span>
      <span class="font-mono text-[7px] uppercase tracking-[0.14em] text-[#3F4C5A]">corner badge</span>
    </div>
    <div class="flex flex-col items-start justify-center gap-2 bg-[#0E1319] px-3 py-3">
      <span class="inline-block rounded-sm border border-[rgba(53,224,208,0.45)] bg-[rgba(53,224,208,0.14)] px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-[#8FF3E9]">New</span>
      <span class="font-mono text-[7px] uppercase tracking-[0.14em] text-[#3F4C5A]">tag</span>
    </div>
    <div class="flex flex-col items-start justify-center gap-2 bg-[#0E1319] px-3 py-3">
      <span class="inline-flex items-center gap-1.5 text-[10.5px] text-[#C6D1DC]"><i class="gx-bd__dot--alert block h-1.5 w-1.5 rounded-full bg-[#FF7BA8]" aria-hidden="true"></i>3 alerts</span>
      <span class="font-mono text-[7px] uppercase tracking-[0.14em] text-[#3F4C5A]">pulse alert</span>
    </div>
  </div>
</div>
`;

const twCss = `
div[data-gx="badges"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-bd__dot--live{box-shadow:0 0 0 3px rgba(87,217,138,0.18)}
.gx-bd__dot--alert{position:relative}
.gx-bd__dot--alert:after{content:"";position:absolute;inset:-3px;border-radius:50%;border:1px solid #FF7BA8;animation:gx-bd-pulse 1.8s ease-out infinite}
@keyframes gx-bd-pulse{0%{transform:scale(.7);opacity:.9}70%{transform:scale(1.9);opacity:0}100%{opacity:0}}
.gx-bd__pill.is-hot{background:#FF5C8E}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const pill = root.querySelector('[data-pill]');
  const corner = root.querySelector('[data-corner]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  let count = 12;

  function paint() {
    const label = count > 99 ? '99+' : String(count);
    pill.textContent = label;
    pill.classList.toggle('is-hot', count > 99);
    corner.textContent = count > 99 ? '99+' : String(Math.min(99, count));
    read.textContent = 'COUNTER ' + label;
    stage.dataset.count = label;
  }

  root.querySelectorAll('[data-inc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      count += Number(btn.dataset.inc);
      paint();
    }, { signal });
  });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-bd',
  componentName: 'Badges'
});

export const mount = component.mount;
export const code = component.code;
export default component;
