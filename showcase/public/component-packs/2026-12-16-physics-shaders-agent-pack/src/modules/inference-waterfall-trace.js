import { define } from '../_kit.js';

/* 20 — Inference waterfall trace
   A trace, not a bar chart: every span is placed by its real offset and
   duration, a playhead sweeps the run, and clicking a span pins it so the
   rest dims and the readout carries that span's cost. */

export const meta = {
  slug: 'inference-waterfall-trace',
  name: 'Inference waterfall trace',
  group: 'Agent & Telemetry UI',
  blurb: 'A waterfall placed from real offsets and durations — tokenise, prefill, four attention blocks, decode and sample. A playhead sweeps the run and clicking a span pins it so the rest dim out.',
  hint: 'click a span to pin it · run replays the trace'
};

const SPANS = [
  { id: 'tokenise', label: 'tokenise', start: 0, dur: 18, depth: 0 },
  { id: 'prefill', label: 'prefill', start: 18, dur: 84, depth: 0 },
  { id: 'attn-1', label: 'attn L1', start: 26, dur: 26, depth: 1 },
  { id: 'attn-2', label: 'attn L2', start: 54, dur: 22, depth: 1 },
  { id: 'attn-3', label: 'attn L3', start: 78, dur: 20, depth: 1 },
  { id: 'attn-4', label: 'attn L4', start: 102, dur: 18, depth: 1 },
  { id: 'kv', label: 'kv cache write', start: 120, dur: 34, depth: 1 },
  { id: 'decode', label: 'decode ×32', start: 154, dur: 196, depth: 0 },
  { id: 'sample', label: 'sample', start: 350, dur: 44, depth: 0 },
  { id: 'stream', label: 'stream out', start: 394, dur: 22, depth: 0 }
];

const TOTAL = 416;

const rowsHtml = SPANS.map((span) => `
      <li class="fx-wf__row" data-row>
        <button class="fx-wf__span${span.depth ? ' is-child' : ''}" type="button" data-span="${span.id}" aria-label="${span.label}, ${span.dur} milliseconds">
          <span class="fx-wf__label">${span.label}</span>
          <i class="fx-wf__bar" data-bar aria-hidden="true"></i>
        </button>
      </li>`).join('');

const html = `
<div class="fx-wf" data-root>
  <div class="fx-wf__head">
    <p class="fx-wf__title">Run <em>8f2a</em></p>
    <p class="fx-wf__read" data-read>416 MS · 10 SPANS</p>
  </div>

  <div class="fx-wf__track" data-track>
    <span class="fx-wf__grid" aria-hidden="true"></span>
    <span class="fx-wf__playhead" data-playhead aria-hidden="true"></span>
    <ul class="fx-wf__rows" data-rows>${rowsHtml}
    </ul>
  </div>

  <div class="fx-wf__foot">
    <button class="fx-wf__run" type="button" data-run>Replay</button>
    <span class="fx-wf__pinned" data-pinned>Critical path · decode ×32</span>
  </div>

  <p class="fx-wf__hint">CLICK A SPAN TO PIN IT · REPLAY SWEEPS THE PLAYHEAD · ESCAPE RELEASES</p>
</div>
`;

const css = `
.fx-wf{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate;
  display:flex;flex-direction:column;padding:38px 14px 34px}
.fx-wf,.fx-wf *,.fx-wf *::before,.fx-wf *::after{box-sizing:border-box}
.fx-wf__head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:8px}
.fx-wf__title{margin:0;font-size:15px;font-weight:500;letter-spacing:-.03em}
.fx-wf__title em{font-style:normal;color:#22D3EE;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:11px;letter-spacing:.02em}
.fx-wf__read{margin:0;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.14em;color:#52525B;text-transform:uppercase;font-variant-numeric:tabular-nums}
.fx-wf__track{position:relative;flex:1;min-height:0;padding-left:var(--pad,86px);overflow:hidden;--pad:86px}
.fx-wf__grid{position:absolute;inset:0 0 0 86px;
  background:repeating-linear-gradient(90deg,rgba(244,244,245,.06) 0 1px,transparent 1px 25%)}
.fx-wf__playhead{position:absolute;top:0;bottom:0;left:var(--pad,86px);width:1px;background:#22D3EE;
  box-shadow:0 0 8px rgba(34,211,238,.8);z-index:3;transition:left .1s linear}
.fx-wf__rows{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:3px;
  position:relative;z-index:2}
.fx-wf__row{position:relative;height:13px}
.fx-wf__span{position:relative;appearance:none;display:block;width:100%;height:13px;padding:0;
  border:0;background:transparent;cursor:pointer;text-align:left}
.fx-wf__span:focus-visible{outline:2px solid #A855F7;outline-offset:1px}
.fx-wf__label{position:absolute;right:calc(100% + 8px);top:0;width:78px;text-align:right;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.06em;
  color:#A1A1AA;white-space:nowrap;line-height:13px;transition:color .2s}
.fx-wf__span.is-child .fx-wf__label{color:#52525B}
.fx-wf__span:hover .fx-wf__label{color:#F4F4F5}
.fx-wf__bar{position:absolute;top:3px;height:7px;border-radius:1px;left:0;width:0;
  background:linear-gradient(90deg,rgba(34,211,238,.85),rgba(34,211,238,.5));
  transition:opacity .25s,filter .25s,width .3s}
.fx-wf__span.is-child .fx-wf__bar{background:linear-gradient(90deg,rgba(168,85,247,.75),rgba(168,85,247,.4))}
.fx-wf__span:hover .fx-wf__bar{filter:brightness(1.35)}
.fx-wf__span.is-pinned .fx-wf__bar{background:linear-gradient(90deg,#22D3EE,#A855F7);
  box-shadow:0 0 12px rgba(34,211,238,.5)}
.fx-wf__span.is-dim{opacity:.32}
.fx-wf__foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;
  border-top:1px solid rgba(244,244,245,.08);padding-top:8px}
.fx-wf__run{appearance:none;border:1px solid #22D3EE;background:#22D3EE;color:#04181C;
  font-family:inherit;font-size:10.5px;font-weight:600;padding:4px 10px;border-radius:2px;
  cursor:pointer;transition:background .2s,transform .14s}
.fx-wf__run:hover{background:#67E8F9}
.fx-wf__run:active{transform:scale(.96)}
.fx-wf__run:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-wf__pinned{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.1em;color:#A1A1AA;text-transform:uppercase;text-align:right;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fx-wf__hint{position:absolute;left:14px;right:14px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none}
@container (max-width:430px){
  .fx-wf{padding:36px 10px 30px}
  .fx-wf__track{padding-left:64px;--pad:64px}
  .fx-wf__grid{left:64px}
  .fx-wf__playhead{left:64px}
  .fx-wf__label{width:58px;font-size:6.5px}
  .fx-wf__hint{display:none}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#09090B] px-3.5 pb-[34px] pt-[38px] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="mb-2 flex items-baseline justify-between gap-2.5">
    <p class="m-0 text-[15px] font-medium tracking-[-0.03em]">Run <em class="not-italic text-[#22D3EE] [font-family:ui-monospace,Menlo,monospace] text-[11px]" data-run-id>8f2a</em></p>
    <p class="m-0 text-[7px] uppercase tracking-[0.14em] text-[#52525B] [font-variant-numeric:tabular-nums]" data-read>416 MS · 10 SPANS</p>
  </div>

  <div class="fx-wf__track relative min-h-0 flex-1 overflow-hidden pl-[86px]" data-track>
    <span class="fx-wf__grid absolute inset-y-0 left-[86px] right-0" aria-hidden="true"></span>
    <span class="fx-wf__playhead absolute bottom-0 left-[86px] top-0 z-[3] w-px" data-playhead aria-hidden="true"></span>
    <ul class="fx-wf__rows relative z-[2] m-0 flex list-none flex-col gap-[3px] p-0" data-rows>${rowsHtml}
    </ul>
  </div>

  <div class="mt-2 flex items-center justify-between gap-2 border-t border-[#F4F4F514] pt-2">
    <button class="cursor-pointer appearance-none rounded-sm border border-[#22D3EE] bg-[#22D3EE] px-2.5 py-1 text-[10.5px] font-semibold text-[#04181C] transition hover:bg-[#67E8F9] active:scale-[0.96]" type="button" data-run>Replay</button>
    <span class="overflow-hidden text-ellipsis whitespace-nowrap text-right text-[7px] uppercase tracking-[0.1em] text-[#A1A1AA]" data-pinned>Critical path · decode ×32</span>
  </div>

  <p class="pointer-events-none absolute inset-x-3.5 bottom-3 m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">CLICK A SPAN TO PIN IT · REPLAY SWEEPS THE PLAYHEAD · ESCAPE RELEASES</p>
</div>
`;

const twCss = `
.fx-wf__grid{background:repeating-linear-gradient(90deg,rgba(244,244,245,0.06)_0_1px,transparent_1px_25%)}
.fx-wf__playhead{background:#22D3EE;box-shadow:0_0_8px_rgba(34,211,238,0.8);transition:left_0.1s_linear}
.fx-wf__row{position:relative;height:13px}
.fx-wf__span{position:relative;appearance:none;display:block;width:100%;height:13px;padding:0;border:0;background:transparent;cursor:pointer;text-align:left}
.fx-wf__span:focus-visible{outline:2px solid #A855F7;outline-offset:1px}
.fx-wf__label{position:absolute;right:calc(100%_+_8px);top:0;width:78px;text-align:right;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.06em;color:#A1A1AA;white-space:nowrap;line-height:13px;transition:color_0.2s}
.fx-wf__span.is-child .fx-wf__label{color:#52525B}
.fx-wf__span:hover .fx-wf__label{color:#F4F4F5}
.fx-wf__bar{position:absolute;top:3px;height:7px;border-radius:1px;left:0;width:0;background:linear-gradient(90deg,rgba(34,211,238,0.85),rgba(34,211,238,0.5));transition:opacity_0.25s,filter_0.25s,width_0.3s}
.fx-wf__span.is-child .fx-wf__bar{background:linear-gradient(90deg,rgba(168,85,247,0.75),rgba(168,85,247,0.4))}
.fx-wf__span.is-pinned .fx-wf__bar{background:linear-gradient(90deg,#22D3EE,#A855F7);box-shadow:0_0_12px_rgba(34,211,238,0.5)}
.fx-wf__span.is-dim{opacity:0.32}
.fx-wf__run:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
`;

function setup(root) {
  const rows = Array.prototype.slice.call(root.querySelectorAll('[data-row]'));
  const read = root.querySelector('[data-read]');
  const playhead = root.querySelector('[data-playhead]');
  const runBtn = root.querySelector('[data-run]');
  const pinnedEl = root.querySelector('[data-pinned]');
  const track = root.querySelector('[data-track]');
  /* Inside setup: setup is serialised into the drop-in snippets. */
  const SPANS = [
    { id: 'tokenise', label: 'tokenise', start: 0, dur: 18, depth: 0 },
    { id: 'prefill', label: 'prefill', start: 18, dur: 84, depth: 0 },
    { id: 'attn-1', label: 'attn L1', start: 26, dur: 26, depth: 1 },
    { id: 'attn-2', label: 'attn L2', start: 54, dur: 22, depth: 1 },
    { id: 'attn-3', label: 'attn L3', start: 78, dur: 20, depth: 1 },
    { id: 'attn-4', label: 'attn L4', start: 102, dur: 18, depth: 1 },
    { id: 'kv', label: 'kv cache write', start: 120, dur: 34, depth: 1 },
    { id: 'decode', label: 'decode ×32', start: 154, dur: 196, depth: 0 },
    { id: 'sample', label: 'sample', start: 350, dur: 44, depth: 0 },
    { id: 'stream', label: 'stream out', start: 394, dur: 22, depth: 0 }
  ];
  const TOTAL = 416;
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const spans = SPANS.map((span) => Object.assign({}, span));
  let pinned = 'decode';
  let playT = TOTAL;
  let raf = 0;

  const elements = rows.map((row, index) => {
    const span = spans[index];
    const button = row.querySelector('[data-span]');
    const bar = row.querySelector('[data-bar]');
    return { row, button, bar, span };
  });

  function paint() {
    elements.forEach((entry) => {
      const span = entry.span;
      const left = (span.start / TOTAL) * 100;
      const width = (span.dur / TOTAL) * 100;
      entry.bar.style.left = left.toFixed(3) + '%';
      entry.bar.style.width = width.toFixed(3) + '%';
      const dim = pinned && pinned !== span.id;
      entry.button.classList.toggle('is-dim', Boolean(dim));
      entry.button.classList.toggle('is-pinned', pinned === span.id);
    });
    playhead.style.left = 'calc(var(--pad) + (100% - var(--pad)) * ' + (playT / TOTAL).toFixed(4) + ')';
    const current = spans.find((span) => span.id === pinned);
    if (current) {
      pinnedEl.textContent = current.label + ' · ' + current.dur + ' MS · ' + ((current.dur / TOTAL) * 100).toFixed(0) + '%';
      read.textContent = TOTAL + ' MS · ' + spans.length + ' SPANS';
    } else {
      pinnedEl.textContent = 'Critical path · decode ×32';
    }
  }

  elements.forEach((entry) => {
    entry.button.addEventListener('click', () => {
      pinned = pinned === entry.span.id ? null : entry.span.id;
      paint();
    }, { signal });
    entry.button.addEventListener('pointerenter', () => {
      read.textContent = entry.span.label.toUpperCase() + ' · ' + entry.span.dur + ' MS';
    }, { signal });
    entry.button.addEventListener('pointerleave', () => {
      read.textContent = TOTAL + ' MS · ' + spans.length + ' SPANS';
    }, { signal });
  });

  root.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    pinned = null;
    paint();
  });

  function replay() {
    if (reduce) {
      playT = TOTAL;
      paint();
      return;
    }
    playT = 0;
  }

  runBtn.addEventListener('click', replay, { signal });

  function tick() {
    if (playT < TOTAL) {
      playT = Math.min(TOTAL, playT + 8);
      paint();
    }
    raf = window.requestAnimationFrame(tick);
  }

  paint();
  replay();
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-wf',
  componentName: 'InferenceWaterfall'
});

export const mount = component.mount;
export const code = component.code;
export default component;
