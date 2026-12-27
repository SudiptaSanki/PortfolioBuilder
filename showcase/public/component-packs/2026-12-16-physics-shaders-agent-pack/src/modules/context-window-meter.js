import { define } from '../_kit.js';

/* 22 — Context window meter
   The meter is the arithmetic: four segments measured against a hard limit,
   an 80 % compaction threshold drawn on the scale, and a Compact action that
   really does drop history and reflow every segment. */

export const meta = {
  slug: 'context-window-meter',
  name: 'Context window meter',
  group: 'Agent & Telemetry UI',
  blurb: 'Four segments measured against a hard 200k limit with the compaction threshold drawn on the scale. Adding a turn grows history, and Compact really drops it and reflows every segment.',
  hint: 'add a turn · compact drops history'
};

const html = `
<div class="fx-cm" data-root>
  <div class="fx-cm__head">
    <p class="fx-cm__title">Context <em>200k</em></p>
    <p class="fx-cm__read" data-read>148K / 200K · 74%</p>
  </div>

  <div class="fx-cm__meter" data-meter>
    <span class="fx-cm__seg fx-cm__seg--system" data-seg="system"><b>sys</b></span>
    <span class="fx-cm__seg fx-cm__seg--tools" data-seg="tools"><b>tools</b></span>
    <span class="fx-cm__seg fx-cm__seg--history" data-seg="history"><b>history</b></span>
    <span class="fx-cm__seg fx-cm__seg--output" data-seg="output"><b>out</b></span>
    <span class="fx-cm__thresh" aria-hidden="true"></span>
  </div>

  <div class="fx-cm__scale" aria-hidden="true">
    <span>0</span><span>80K</span><span>160K</span><span>200K</span>
  </div>

  <ul class="fx-cm__legend">
    <li><i class="is-system" aria-hidden="true"></i>System<b data-tok="system">4K</b></li>
    <li><i class="is-tools" aria-hidden="true"></i>Tools<b data-tok="tools">18K</b></li>
    <li><i class="is-history" aria-hidden="true"></i>History<b data-tok="history">96K</b></li>
    <li><i class="is-output" aria-hidden="true"></i>Reserve<b data-tok="output">30K</b></li>
  </ul>

  <div class="fx-cm__bar">
    <button class="fx-cm__act" type="button" data-turn>Add turn</button>
    <button class="fx-cm__act fx-cm__act--compact" type="button" data-compact>Compact</button>
    <span class="fx-cm__flag" data-flag>HEADROOM OK</span>
  </div>

  <p class="fx-cm__hint">ADD TURN GROWS HISTORY · COMPACT DROPS IT TO 45% · THRESHOLD AT 80%</p>
</div>
`;

const css = `
.fx-cm{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate;
  display:flex;flex-direction:column;padding:38px 16px 34px}
.fx-cm,.fx-cm *,.fx-cm *::before,.fx-cm *::after{box-sizing:border-box}
.fx-cm__head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:10px}
.fx-cm__title{margin:0;font-size:15px;font-weight:500;letter-spacing:-.03em}
.fx-cm__title em{font-style:normal;color:#22D3EE;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:11px}
.fx-cm__read{margin:0;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.14em;color:#52525B;text-transform:uppercase;font-variant-numeric:tabular-nums}
.fx-cm__meter{position:relative;display:flex;height:32px;border:1px solid rgba(244,244,245,.14);
  border-radius:3px;overflow:hidden;background:rgba(17,17,20,.7)}
.fx-cm__seg{position:relative;display:flex;align-items:center;padding-left:6px;min-width:0;
  height:100%;transition:width .42s cubic-bezier(.16,1,.3,1);overflow:hidden}
.fx-cm__seg b{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6.5px;
  font-weight:400;letter-spacing:.12em;text-transform:uppercase;color:rgba(9,9,11,.75);
  white-space:nowrap;opacity:0;transition:opacity .3s}
.fx-cm__seg.is-wide b{opacity:1}
.fx-cm__seg--system{background:#F4F4F5}
.fx-cm__seg--tools{background:#22D3EE}
.fx-cm__seg--history{background:linear-gradient(90deg,#22D3EE,#818CF8)}
.fx-cm__seg--output{background:repeating-linear-gradient(135deg,rgba(168,85,247,.9) 0 4px,rgba(168,85,247,.45) 4px 8px)}
.fx-cm__seg--system b{color:rgba(9,9,11,.7)}
.fx-cm__seg--output b{color:#F4F4F5}
.fx-cm__thresh{position:absolute;top:-2px;bottom:-2px;left:80%;width:1px;background:#A855F7;
  box-shadow:0 0 8px rgba(168,85,247,.8);z-index:2}
.fx-cm__scale{display:flex;justify-content:space-between;margin-top:5px;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6px;letter-spacing:.14em;
  color:#52525B}
.fx-cm__legend{list-style:none;margin:14px 0 0;padding:0;display:grid;
  grid-template-columns:1fr 1fr;gap:5px 12px}
.fx-cm__legend li{display:flex;align-items:center;gap:6px;font-size:9.5px;color:#A1A1AA}
.fx-cm__legend i{width:5px;height:5px;border-radius:1px;flex:none}
.fx-cm__legend i.is-system{background:#F4F4F5}
.fx-cm__legend i.is-tools{background:#22D3EE}
.fx-cm__legend i.is-history{background:#818CF8}
.fx-cm__legend i.is-output{background:#A855F7}
.fx-cm__legend b{margin-left:auto;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:8px;font-weight:400;color:#F4F4F5;font-variant-numeric:tabular-nums}
.fx-cm__bar{display:flex;align-items:center;gap:6px;margin-top:auto;padding-top:12px;
  border-top:1px solid rgba(244,244,245,.08)}
.fx-cm__act{appearance:none;border:1px solid rgba(244,244,245,.18);background:transparent;
  color:#A1A1AA;font-family:inherit;font-size:10px;padding:5px 9px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s,transform .14s}
.fx-cm__act:hover{color:#F4F4F5;border-color:rgba(34,211,238,.6);background:rgba(34,211,238,.1)}
.fx-cm__act:active{transform:scale(.96)}
.fx-cm__act:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-cm__act--compact{border-color:rgba(168,85,247,.7);color:#EDE9FE;background:rgba(168,85,247,.16)}
.fx-cm__act--compact:hover{background:rgba(168,85,247,.3);border-color:#A855F7;color:#F4F4F5}
.fx-cm__flag{margin-left:auto;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6.5px;
  letter-spacing:.16em;color:#22D3EE;text-transform:uppercase;transition:color .25s}
.fx-cm__flag.is-tight{color:#A855F7}
.fx-cm__meter.is-compacted{animation:fx-cm-compact .5s ease-out}
@keyframes fx-cm-compact{
  0%{box-shadow:0 0 0 0 rgba(168,85,247,.5)}
  100%{box-shadow:0 0 0 10px rgba(168,85,247,0)}
}
.fx-cm__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none}
@container (max-width:430px){
  .fx-cm{padding:36px 12px 30px}
  .fx-cm__hint{display:none}
  .fx-cm__legend{grid-template-columns:1fr;gap:4px}
  .fx-cm__flag{display:none}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#09090B] px-4 pb-[34px] pt-[38px] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="mb-2.5 flex items-baseline justify-between gap-2.5">
    <p class="m-0 text-[15px] font-medium tracking-[-0.03em]">Context <em class="not-italic text-[#22D3EE] [font-family:ui-monospace,Menlo,monospace] text-[11px]">200k</em></p>
    <p class="m-0 text-[7px] uppercase tracking-[0.14em] text-[#52525B] [font-variant-numeric:tabular-nums]" data-read>148K / 200K · 74%</p>
  </div>

  <div class="fx-cm__meter relative flex h-8 overflow-hidden rounded-sm border border-[#F4F4F524] bg-[#111114B3]" data-meter>
    <span class="fx-cm__seg fx-cm__seg--system" data-seg="system"><b>sys</b></span>
    <span class="fx-cm__seg fx-cm__seg--tools" data-seg="tools"><b>tools</b></span>
    <span class="fx-cm__seg fx-cm__seg--history" data-seg="history"><b>history</b></span>
    <span class="fx-cm__seg fx-cm__seg--output" data-seg="output"><b>out</b></span>
    <span class="fx-cm__thresh absolute -top-0.5 bottom-0 left-[80%] z-[2] w-px" aria-hidden="true"></span>
  </div>

  <div class="mt-[5px] flex justify-between text-[6px] tracking-[0.14em] text-[#52525B]" aria-hidden="true">
    <span>0</span><span>80K</span><span>160K</span><span>200K</span>
  </div>

  <ul class="mb-0 mt-3.5 grid list-none grid-cols-2 gap-x-3 gap-y-1 p-0">
    <li class="flex items-center gap-1.5 text-[9.5px] text-[#A1A1AA]"><i class="h-[5px] w-[5px] flex-none rounded-[1px] bg-[#F4F4F5]" aria-hidden="true"></i>System<b class="ml-auto text-[8px] font-normal text-[#F4F4F5] [font-variant-numeric:tabular-nums]" data-tok="system">4K</b></li>
    <li class="flex items-center gap-1.5 text-[9.5px] text-[#A1A1AA]"><i class="h-[5px] w-[5px] flex-none rounded-[1px] bg-[#22D3EE]" aria-hidden="true"></i>Tools<b class="ml-auto text-[8px] font-normal text-[#F4F4F5] [font-variant-numeric:tabular-nums]" data-tok="tools">18K</b></li>
    <li class="flex items-center gap-1.5 text-[9.5px] text-[#A1A1AA]"><i class="h-[5px] w-[5px] flex-none rounded-[1px] bg-[#818CF8]" aria-hidden="true"></i>History<b class="ml-auto text-[8px] font-normal text-[#F4F4F5] [font-variant-numeric:tabular-nums]" data-tok="history">96K</b></li>
    <li class="flex items-center gap-1.5 text-[9.5px] text-[#A1A1AA]"><i class="h-[5px] w-[5px] flex-none rounded-[1px] bg-[#A855F7]" aria-hidden="true"></i>Reserve<b class="ml-auto text-[8px] font-normal text-[#F4F4F5] [font-variant-numeric:tabular-nums]" data-tok="output">30K</b></li>
  </ul>

  <div class="mt-auto flex items-center gap-1.5 border-t border-[#F4F4F514] pt-3">
    <button class="cursor-pointer appearance-none rounded-sm border border-[#F4F4F52E] bg-transparent px-2.5 py-1 text-[10px] text-[#A1A1AA] transition hover:border-[#22D3EE99] hover:bg-[#22D3EE1A] hover:text-[#F4F4F5] active:scale-[0.96]" type="button" data-turn>Add turn</button>
    <button class="cursor-pointer appearance-none rounded-sm border border-[#A855F7B3] bg-[#A855F729] px-2.5 py-1 text-[10px] text-[#EDE9FE] transition hover:border-[#A855F7] hover:bg-[#A855F74D] active:scale-[0.96]" type="button" data-compact>Compact</button>
    <span class="ml-auto text-[6.5px] uppercase tracking-[0.16em] text-[#22D3EE] transition-colors" data-flag>HEADROOM OK</span>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">ADD TURN GROWS HISTORY · COMPACT DROPS IT TO 45% · THRESHOLD AT 80%</p>
</div>
`;

const twCss = `
.fx-cm__seg{position:relative;display:flex;align-items:center;padding-left:6px;min-width:0;height:100%;transition:width_0.42s_cubic-bezier(0.16,1,0.3,1);overflow:hidden}
.fx-cm__seg b{font-family:ui-monospace,Menlo,monospace;font-size:6.5px;font-weight:400;letter-spacing:0.12em;text-transform:uppercase;color:rgba(9,9,11,0.75);white-space:nowrap;opacity:0;transition:opacity_0.3s}
.fx-cm__seg.is-wide b{opacity:1}
.fx-cm__seg--system{background:#F4F4F5}
.fx-cm__seg--tools{background:#22D3EE}
.fx-cm__seg--history{background:linear-gradient(90deg,#22D3EE,#818CF8)}
.fx-cm__seg--output{background:repeating-linear-gradient(135deg,rgba(168,85,247,0.9)_0_4px,rgba(168,85,247,0.45)_4px_8px)}
.fx-cm__seg--output b{color:#F4F4F5}
.fx-cm__thresh{background:#A855F7;box-shadow:0_0_8px_rgba(168,85,247,0.8)}
.fx-cm__flag.is-tight{color:#A855F7}
.fx-cm__meter.is-compacted{animation:fx-cm-compact_0.5s_ease-out}
@keyframes fx-cm-compact{0%{box-shadow:0_0_0_0_rgba(168,85,247,0.5)}100%{box-shadow:0_0_0_10px_rgba(168,85,247,0)}}
`;

function setup(root) {
  const meter = root.querySelector('[data-meter]');
  const read = root.querySelector('[data-read]');
  const flag = root.querySelector('[data-flag]');
  const turnBtn = root.querySelector('[data-turn]');
  const compactBtn = root.querySelector('[data-compact]');
  const ac = new AbortController();
  const signal = ac.signal;
  const LIMIT = 200000;
  const usage = { system: 4000, tools: 18000, history: 96000, output: 30000 };

  function fmt(value) {
    return Math.round(value / 1000) + 'K';
  }

  function paint() {
    const total = usage.system + usage.tools + usage.history + usage.output;
    Object.keys(usage).forEach((key) => {
      const seg = root.querySelector('[data-seg="' + key + '"]');
      const share = (usage[key] / LIMIT) * 100;
      seg.style.width = Math.max(0, share).toFixed(2) + '%';
      seg.classList.toggle('is-wide', share > 9);
      const tok = root.querySelector('[data-tok="' + key + '"]');
      if (tok) tok.textContent = fmt(usage[key]);
    });
    const pct = Math.round((total / LIMIT) * 100);
    read.textContent = fmt(total) + ' / 200K · ' + pct + '%';
    const tight = total > LIMIT * 0.8;
    flag.textContent = tight ? 'COMPACT SOON' : 'HEADROOM OK';
    flag.classList.toggle('is-tight', tight);
  }

  turnBtn.addEventListener('click', () => {
    usage.history = Math.min(LIMIT * 0.9, usage.history + 12000);
    paint();
  }, { signal });

  compactBtn.addEventListener('click', () => {
    usage.history = Math.max(12000, Math.round(usage.history * 0.45));
    meter.classList.remove('is-compacted');
    void meter.offsetWidth;
    meter.classList.add('is-compacted');
    paint();
  }, { signal });

  root.addEventListener('keydown', (event) => {
    if (event.key === 'c' || event.key === 'C') {
      event.preventDefault();
      compactBtn.click();
    } else if (event.key === 'a' || event.key === 'A') {
      event.preventDefault();
      turnBtn.click();
    }
  });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cm',
  componentName: 'ContextWindowMeter'
});

export const mount = component.mount;
export const code = component.code;
export default component;
