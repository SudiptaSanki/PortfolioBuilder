import { define } from '../_kit.js';

/* 11 — Segmented control
   A pill that slides between four ranges, driven by clicks and by
   the arrow keys, with a tiny bar chart that answers the choice. */

export const meta = {
  slug: 'segmented-control',
  name: 'Segmented control',
  group: 'Controls & Feedback',
  blurb: 'Four ranges on one track with a pill that slides between them. Clicks, arrows, Home and End all move it; a bar chart answers the pick.',
  hint: 'click a range, then use the arrow keys'
};

const items = [
  ['Day', [30, 52, 41, 68, 44, 72, 58]],
  ['Week', [42, 61, 38, 74, 55, 66, 49]],
  ['Month', [58, 44, 71, 52, 63, 41, 76]],
  ['Year', [38, 66, 49, 57, 71, 45, 62]]
];

const html = `
<div class="gx-sg__stage" data-stage>
  <div class="gx-sg__bar">
    <span class="gx-sg__brand">TRAFFIC</span>
    <span class="gx-sg__read" data-read>RANGE · DAY</span>
  </div>

  <div class="gx-sg__control" role="radiogroup" aria-label="Traffic range" data-control>
    <span class="gx-sg__pill" data-pill aria-hidden="true"></span>
${items.map(([label], index) => `    <button class="gx-sg__opt${index === 0 ? ' is-on' : ''}" type="button" role="radio" aria-checked="${index === 0 ? 'true' : 'false'}" data-opt="${label}" tabindex="${index === 0 ? '0' : '-1'}">${label}</button>`).join('\n')}
  </div>

  <div class="gx-sg__chart" data-chart aria-hidden="true">
${items[0][1].map((value) => `    <i data-bar="${value}"></i>`).join('\n')}
  </div>

  <div class="gx-sg__foot">
    <span class="gx-sg__num" data-total>3,184</span>
    <span class="gx-sg__note">sessions · <em data-span>today</em></span>
  </div>
</div>
`;

const css = `
.gx-sg{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-sg *,.gx-sg *::before,.gx-sg *::after{box-sizing:border-box}
.gx-sg__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-sg__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-sg__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-sg__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#9E8CFF}
.gx-sg__control{position:relative;display:grid;grid-template-columns:repeat(4,1fr);margin:18px 14px 0;
  padding:3px;background:#10161D;border:1px solid rgba(226,238,250,.12);border-radius:999px}
.gx-sg__pill{position:absolute;top:3px;left:3px;height:calc(100% - 6px);width:calc((100% - 6px) / 4);
  background:#9E8CFF;border-radius:999px;transform:translateX(0);
  transition:transform .38s cubic-bezier(.16,1,.3,1);z-index:0}
.gx-sg__opt{position:relative;z-index:1;appearance:none;border:0;background:transparent;color:#8593A3;
  font-family:inherit;font-size:10.5px;padding:7px 4px;border-radius:999px;cursor:pointer;
  transition:color .28s}
.gx-sg__opt:hover{color:#E9EFF6}
.gx-sg__opt.is-on{color:#160F2B;font-weight:600}
.gx-sg__chart{display:flex;align-items:flex-end;gap:4px;height:92px;margin:20px 14px 0;padding-bottom:1px;
  border-bottom:1px solid rgba(226,238,250,.12)}
.gx-sg__chart i{flex:1;background:linear-gradient(to top,rgba(158,140,255,.25),rgba(158,140,255,.75));
  border-top:1px solid #9E8CFF;min-height:4px;transition:height .42s cubic-bezier(.16,1,.3,1)}
.gx-sg__foot{display:flex;align-items:baseline;gap:7px;padding:14px}
.gx-sg__num{font-size:26px;letter-spacing:-.04em;font-weight:500}
.gx-sg__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#5C6B7C;
  text-transform:uppercase}
.gx-sg__note em{font-style:normal;color:#9E8CFF}
@media (prefers-reduced-motion:reduce){.gx-sg__pill,.gx-sg__chart i{transition:none}}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">TRAFFIC</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#9E8CFF]" data-read>RANGE · DAY</span>
  </div>
  <div class="relative mx-3.5 mt-4 grid grid-cols-4 rounded-full border border-[rgba(226,238,250,0.12)] bg-[#10161D] p-[3px]" role="radiogroup" aria-label="Traffic range" data-control>
    <span class="gx-sg__pill absolute left-[3px] top-[3px] h-[calc(100%-6px)] w-[calc((100%-6px)/4)] rounded-full bg-[#9E8CFF]" data-pill aria-hidden="true"></span>
${items.map(([label], index) => `    <button class="relative z-[1] rounded-full border-0 bg-transparent py-1.5 text-[10.5px] text-[#8593A3] hover:text-[#E9EFF6]${index === 0 ? ' is-on text-[#160F2B]' : ''}" type="button" role="radio" aria-checked="${index === 0 ? 'true' : 'false'}" data-opt="${label}" tabindex="${index === 0 ? '0' : '-1'}">${label}</button>`).join('\n')}
  </div>
  <div class="gx-sg__chart mx-3.5 mt-5 flex h-[92px] items-end gap-1 border-b border-[rgba(226,238,250,0.12)] pb-px" data-chart aria-hidden="true">
${items[0][1].map((value) => `    <i data-bar="${value}"></i>`).join('\n')}
  </div>
  <div class="flex items-baseline gap-2 px-3.5 py-3.5">
    <span class="text-[26px] font-medium tracking-[-0.04em]" data-total>3,184</span>
    <span class="font-mono text-[8px] uppercase tracking-[0.1em] text-[#5C6B7C]">sessions · <em class="not-italic text-[#9E8CFF]" data-span>today</em></span>
  </div>
</div>
`;

const twCss = `
div[data-gx="segmented-control"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-sg__pill{transition:transform .38s cubic-bezier(.16,1,.3,1)}
.gx-sg__opt.is-on{color:#160F2B;font-weight:600}
.gx-sg__chart i{background:linear-gradient(to top,rgba(158,140,255,0.25),rgba(158,140,255,0.75));border-top:1px solid #9E8CFF;min-height:4px;transition:height .42s cubic-bezier(.16,1,.3,1)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const pill = root.querySelector('[data-pill]');
  const read = root.querySelector('[data-read]');
  const chart = root.querySelector('[data-chart]');
  const total = root.querySelector('[data-total]');
  const span = root.querySelector('[data-span]');
  const opts = Array.from(root.querySelectorAll('[data-opt]'));
  const ac = new AbortController();
  const signal = ac.signal;
  const SERIES = [
    [30, 52, 41, 68, 44, 72, 58],
    [42, 61, 38, 74, 55, 66, 49],
    [58, 44, 71, 52, 63, 41, 76],
    [38, 66, 49, 57, 71, 45, 62]
  ];
  let index = 0;

  const SPANS = ['today', 'this week', 'this month', 'this year'];
  const TOTALS = ['3,184', '21,906', '94,512', '1,142,880'];

  function select(next, focus) {
    index = (next + opts.length) % opts.length;
    opts.forEach((opt, i) => {
      opt.classList.toggle('is-on', i === index);
      opt.setAttribute('aria-checked', i === index ? 'true' : 'false');
      opt.tabIndex = i === index ? 0 : -1;
    });
    pill.style.transform = 'translateX(' + index * 100 + '%)';
    read.textContent = 'RANGE · ' + opts[index].dataset.opt.toUpperCase();
    span.textContent = SPANS[index];
    total.textContent = TOTALS[index];
    stage.dataset.index = String(index);
    const values = SERIES[index];
    Array.from(chart.children).forEach((bar, i) => { bar.style.height = values[i] + '%'; });
    if (focus) opts[index].focus();
  }

  opts.forEach((opt, i) => {
    opt.addEventListener('click', () => select(i, false), { signal });
    opt.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault();
        select(index + 1, true);
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault();
        select(index - 1, true);
      } else if (event.key === 'Home') {
        event.preventDefault();
        select(0, true);
      } else if (event.key === 'End') {
        event.preventDefault();
        select(opts.length - 1, true);
      }
    }, { signal });
  });

  select(0, false);
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-sg',
  componentName: 'SegmentedControl'
});

export const mount = component.mount;
export const code = component.code;
export default component;
