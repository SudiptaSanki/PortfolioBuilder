import { define } from '../_kit.js';

/* 07 — Tooltip
   Four directions, a 260 ms hover delay, immediate showing on
   keyboard focus, a caret aimed at the trigger, and Escape to hide. */

export const meta = {
  slug: 'tooltip',
  name: 'Tooltip',
  group: 'Overlays & Navigation',
  blurb: 'Hover waits 260 ms, keyboard focus shows at once, and the caret points back at the trigger. Four directions, wired through aria-describedby.',
  hint: 'hover one, then tab through them'
};

const html = `
<div class="gx-tp__stage" data-stage>
  <div class="gx-tp__bar">
    <span class="gx-tp__brand">TOOLTIPS</span>
    <span class="gx-tp__read" data-read>NO TIP</span>
  </div>

  <div class="gx-tp__grid">
    <span class="gx-tp__cell">
      <span class="gx-tp__wrap">
        <button class="gx-tp__trig" type="button" data-trigger="top">Above</button>
        <span class="gx-tp__tip" data-tip="top" role="tooltip" data-side="top">Panel opens above the trigger</span>
      </span>
    </span>

    <span class="gx-tp__cell">
      <span class="gx-tp__wrap">
        <button class="gx-tp__trig" type="button" data-trigger="right">Right</button>
        <span class="gx-tp__tip" data-tip="right" role="tooltip" data-side="right">A short note to the right</span>
      </span>
    </span>

    <span class="gx-tp__cell">
      <span class="gx-tp__wrap">
        <button class="gx-tp__trig" type="button" data-trigger="left">Left</button>
        <span class="gx-tp__tip" data-tip="left" role="tooltip" data-side="left">A short note to the left</span>
      </span>
    </span>

    <span class="gx-tp__cell">
      <span class="gx-tp__wrap">
        <button class="gx-tp__trig" type="button" data-trigger="bottom">Below</button>
        <span class="gx-tp__tip" data-tip="bottom" role="tooltip" data-side="bottom">Panel opens below the trigger</span>
      </span>
    </span>
  </div>

  <p class="gx-tp__hint">Focus is instant. Hover takes a beat.</p>
</div>
`;

const css = `
.gx-tp{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-tp *,.gx-tp *::before,.gx-tp *::after{box-sizing:border-box}
.gx-tp__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-tp__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-tp__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-tp__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#35E0D0}
.gx-tp__grid{flex:1;display:grid;grid-template-columns:1fr 1fr;place-items:center;gap:4px;padding:18px 22px}
.gx-tp__cell{display:grid;place-items:center}
.gx-tp__wrap{position:relative;display:inline-flex}
.gx-tp__trig{appearance:none;border:1px solid rgba(226,238,250,.2);background:#0F141A;color:#C6D1DC;
  font-size:10.5px;padding:7px 12px;border-radius:2px;cursor:pointer;transition:border-color .2s,color .2s}
.gx-tp__trig:hover{border-color:rgba(53,224,208,.6);color:#E9EFF6}
.gx-tp__tip{position:absolute;z-index:6;width:max-content;max-width:150px;padding:6px 8px;
  background:#E9EFF6;color:#0B0E12;font-size:9.5px;line-height:1.35;border-radius:3px;
  box-shadow:0 10px 24px rgba(0,0,0,.45);opacity:0;visibility:hidden;
  transform:translateY(2px);transition:opacity .18s,transform .18s,visibility .18s;pointer-events:none}
.gx-tp__tip.is-on{opacity:1;visibility:visible;transform:none}
.gx-tp__tip:before{content:"";position:absolute;width:0;height:0;border:5px solid transparent}
.gx-tp__tip[data-side="top"]{bottom:calc(100% + 7px);left:50%;transform:translate(-50%,2px)}
.gx-tp__tip[data-side="top"].is-on{transform:translate(-50%,0)}
.gx-tp__tip[data-side="top"]:before{top:100%;left:50%;margin-left:-5px;border-top-color:#E9EFF6}
.gx-tp__tip[data-side="bottom"]{top:calc(100% + 7px);left:50%;transform:translate(-50%,-2px)}
.gx-tp__tip[data-side="bottom"].is-on{transform:translate(-50%,0)}
.gx-tp__tip[data-side="bottom"]:before{bottom:100%;left:50%;margin-left:-5px;border-bottom-color:#E9EFF6}
.gx-tp__tip[data-side="right"]{left:calc(100% + 7px);top:50%;transform:translate(-2px,-50%)}
.gx-tp__tip[data-side="right"].is-on{transform:translate(0,-50%)}
.gx-tp__tip[data-side="right"]:before{right:100%;top:50%;margin-top:-5px;border-right-color:#E9EFF6}
.gx-tp__tip[data-side="left"]{right:calc(100% + 7px);top:50%;transform:translate(2px,-50%)}
.gx-tp__tip[data-side="left"].is-on{transform:translate(0,-50%)}
.gx-tp__tip[data-side="left"]:before{left:100%;top:50%;margin-top:-5px;border-left-color:#E9EFF6}
.gx-tp__hint{margin:0;padding:0 14px 14px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.12em;color:#5C6B7C;text-transform:uppercase}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">TOOLTIPS</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#35E0D0]" data-read>NO TIP</span>
  </div>
  <div class="grid flex-1 grid-cols-2 place-items-center gap-1 px-[22px] py-[18px]">
    <span class="grid place-items-center"><span class="relative inline-flex">
      <button class="rounded-sm border border-[rgba(226,238,250,0.2)] bg-[#0F141A] px-3 py-1.5 text-[10.5px] text-[#C6D1DC] hover:border-[rgba(53,224,208,0.6)]" type="button" data-trigger="top">Above</button>
      <span class="gx-tp__tip" data-tip="top" role="tooltip" data-side="top">Panel opens above the trigger</span>
    </span></span>
    <span class="grid place-items-center"><span class="relative inline-flex">
      <button class="rounded-sm border border-[rgba(226,238,250,0.2)] bg-[#0F141A] px-3 py-1.5 text-[10.5px] text-[#C6D1DC] hover:border-[rgba(53,224,208,0.6)]" type="button" data-trigger="right">Right</button>
      <span class="gx-tp__tip" data-tip="right" role="tooltip" data-side="right">A short note to the right</span>
    </span></span>
    <span class="grid place-items-center"><span class="relative inline-flex">
      <button class="rounded-sm border border-[rgba(226,238,250,0.2)] bg-[#0F141A] px-3 py-1.5 text-[10.5px] text-[#C6D1DC] hover:border-[rgba(53,224,208,0.6)]" type="button" data-trigger="left">Left</button>
      <span class="gx-tp__tip" data-tip="left" role="tooltip" data-side="left">A short note to the left</span>
    </span></span>
    <span class="grid place-items-center"><span class="relative inline-flex">
      <button class="rounded-sm border border-[rgba(226,238,250,0.2)] bg-[#0F141A] px-3 py-1.5 text-[10.5px] text-[#C6D1DC] hover:border-[rgba(53,224,208,0.6)]" type="button" data-trigger="bottom">Below</button>
      <span class="gx-tp__tip" data-tip="bottom" role="tooltip" data-side="bottom">Panel opens below the trigger</span>
    </span></span>
  </div>
  <p class="m-0 px-3.5 pb-3.5 font-mono text-[8px] uppercase tracking-[0.12em] text-[#5C6B7C]">Focus is instant. Hover takes a beat.</p>
</div>
`;

const twCss = `
div[data-gx="tooltip"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-tp__tip{position:absolute;z-index:6;width:max-content;max-width:150px;border-radius:3px;background:#E9EFF6;color:#0B0E12;
  padding:6px 8px;font-size:9.5px;line-height:1.35;box-shadow:0 10px 24px rgba(0,0,0,0.45);opacity:0;visibility:hidden;pointer-events:none;
  transition:opacity .18s,visibility .18s}
.gx-tp__tip.is-on{opacity:1;visibility:visible}
.gx-tp__tip:before{content:"";position:absolute;width:0;height:0;border:5px solid transparent}
.gx-tp__tip[data-side="top"]{bottom:calc(100% + 7px);left:50%;transform:translateX(-50%)}
.gx-tp__tip[data-side="top"]:before{top:100%;left:50%;margin-left:-5px;border-top-color:#E9EFF6}
.gx-tp__tip[data-side="bottom"]{top:calc(100% + 7px);left:50%;transform:translateX(-50%)}
.gx-tp__tip[data-side="bottom"]:before{bottom:100%;left:50%;margin-left:-5px;border-bottom-color:#E9EFF6}
.gx-tp__tip[data-side="right"]{left:calc(100% + 7px);top:50%;transform:translateY(-50%)}
.gx-tp__tip[data-side="right"]:before{right:100%;top:50%;margin-top:-5px;border-right-color:#E9EFF6}
.gx-tp__tip[data-side="left"]{right:calc(100% + 7px);top:50%;transform:translateY(-50%)}
.gx-tp__tip[data-side="left"]:before{left:100%;top:50%;margin-top:-5px;border-left-color:#E9EFF6}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const timers = new Map();
  let current = null;

  function show(tip, trigger) {
    if (current && current !== tip) hide(current.tip, current.trigger);
    current = { tip, trigger };
    window.clearTimeout(timers.get(trigger));
    tip.classList.add('is-on');
    trigger.dataset.tipOn = 'true';
    stage.dataset.tip = tip.dataset.side;
    read.textContent = 'TIP · ' + tip.dataset.side.toUpperCase() + ' · OPEN';
  }

  function hide(tip, trigger) {
    const t = tip || (current && current.tip);
    const g = trigger || (current && current.trigger);
    if (!t) return;
    window.clearTimeout(timers.get(g));
    t.classList.remove('is-on');
    if (g) g.dataset.tipOn = 'false';
    if (current && current.tip === t) current = null;
    if (!current) {
      stage.dataset.tip = '';
      read.textContent = 'NO TIP';
    }
  }

  root.querySelectorAll('[data-trigger]').forEach((trigger) => {
    const side = trigger.dataset.trigger;
    const wrap = trigger.parentElement;
    const tip = wrap.querySelector('[data-tip]');
    const id = 'gx-tip-' + Math.random().toString(36).slice(2, 8);
    tip.id = id;
    trigger.setAttribute('aria-describedby', id);
    trigger.dataset.tipOn = 'false';

    trigger.addEventListener('pointerenter', () => {
      window.clearTimeout(timers.get(trigger));
      timers.set(trigger, window.setTimeout(() => show(tip, trigger), 260));
    }, { signal });

    trigger.addEventListener('pointerleave', () => {
      window.clearTimeout(timers.get(trigger));
      hide(tip, trigger);
    }, { signal });

    trigger.addEventListener('focus', () => show(tip, trigger), { signal });
    trigger.addEventListener('blur', () => hide(tip, trigger), { signal });

    trigger.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') hide(tip, trigger);
    }, { signal });
  });

  return () => {
    ac.abort();
    timers.forEach((id) => window.clearTimeout(id));
    timers.clear();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-tp',
  componentName: 'Tooltip'
});

export const mount = component.mount;
export const code = component.code;
export default component;
