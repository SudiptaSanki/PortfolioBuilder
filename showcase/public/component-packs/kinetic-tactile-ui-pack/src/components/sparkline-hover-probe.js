import { define } from '../_kit.js';

/* 19 — Sparkline hover probe
   A 24-point series with a crosshair that snaps to the nearest sample under
   the pointer, a dot on the line and a tooltip that reports the reading. */

export const meta = {
  slug: 'sparkline-hover-probe',
  name: 'Sparkline hover probe',
  group: 'Data & Telemetry Micro-UI',
  blurb: 'A 24-point series with a crosshair that snaps to the nearest sample under the pointer, a dot on the line and a tooltip reporting the reading.',
  hint: 'probe the series'
};

const DATA = [22, 28, 25, 34, 31, 42, 38, 47, 44, 52, 49, 58, 61, 55, 64, 60, 68, 72, 66, 74, 71, 79, 76, 84];
const W = 300;
const H = 100;
const P = 8;
const MIN = Math.min(...DATA);
const MAX = Math.max(...DATA);

const project = (value, index) => [
  P + (index * (W - P * 2)) / (DATA.length - 1),
  H - P - ((value - MIN) / (MAX - MIN)) * (H - P * 2)
];

const points = DATA.map(project);
const line = points.map((point, index) => (index ? 'L' : 'M') + point[0].toFixed(1) + ' ' + point[1].toFixed(1)).join(' ');
const area = line + ' L ' + (W - P) + ' ' + (H - P) + ' L ' + P + ' ' + (H - P) + ' Z';

const html = `
<div class="gx-shp__stage" data-stage>
  <div class="gx-shp__hud"><span>SERIES / 19</span><span data-read>PROBE 84 · 24 / 24</span></div>
  <div class="gx-shp__head">
    <span class="gx-shp__value">84.0<em>ms</em></span>
    <span class="gx-shp__delta">+6.2% · LAST 24H</span>
  </div>
  <div class="gx-shp__chart">
    <svg class="gx-shp__svg" data-chart viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="24-point latency series">
      <path class="gx-shp__area" d="${area}"></path>
      <path class="gx-shp__line" data-line d="${line}"></path>
      <line class="gx-shp__probe" data-probe x1="0" x2="0" y1="4" y2="96"></line>
      <circle class="gx-shp__dot" data-dot cx="0" cy="0" r="3.4"></circle>
    </svg>
    <span class="gx-shp__tip" data-tip><b data-tip-value>84.0</b><i>MS · 24</i></span>
  </div>
  <div class="gx-shp__axis"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>NOW</span></div>
</div>
`;

const css = `
.gx-shp{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:linear-gradient(180deg,#131313 0%,#0E0E0E 58%,#0A0A0A 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-shp *,.gx-shp *::before,.gx-shp *::after{box-sizing:border-box}
.gx-shp__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:36px 20px 30px}
.gx-shp__hud{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.15em;color:#767771}
.gx-shp__hud [data-read]{color:#FF6A3D;font-variant-numeric:tabular-nums}
.gx-shp__head{display:flex;align-items:baseline;gap:10px;margin-top:12px}
.gx-shp__value{font-size:clamp(30px,8.4cqi,40px);font-weight:500;line-height:1;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
.gx-shp__value em{font-style:normal;font-size:.36em;color:#767771;letter-spacing:0;margin-left:2px}
.gx-shp__delta{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:#A9E8C4}
.gx-shp__chart{position:relative;flex:1;min-height:90px;margin-top:10px}
.gx-shp__svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;cursor:crosshair;touch-action:none}
.gx-shp__area{fill:rgba(255,106,61,.1)}
.gx-shp__line{fill:none;stroke:#FF6A3D;stroke-width:1.4;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.gx-shp__probe{stroke:rgba(236,234,227,.35);stroke-width:1;stroke-dasharray:2 3;opacity:0;transition:opacity .2s}
.gx-shp__dot{fill:#FF6A3D;stroke:#0E0E0E;stroke-width:1.5;opacity:0;transition:opacity .2s}
.gx-shp__tip{position:absolute;left:0;top:0;transform:translate(-50%,-125%);display:flex;align-items:baseline;gap:4px;
  padding:4px 7px;border:1px solid rgba(236,234,227,.2);border-radius:3px;background:rgba(12,12,12,.94);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#ECEAE3;
  pointer-events:none;opacity:0;transition:opacity .2s;white-space:nowrap}
.gx-shp__tip b{font-weight:400;color:#FF6A3D;font-size:9px}
.gx-shp__tip i{font-style:normal;color:#767771;font-size:7px}
.gx-shp.is-live .gx-shp__tip,.gx-shp.is-live .gx-shp__probe,.gx-shp.is-live .gx-shp__dot{opacity:1}
.gx-shp__axis{display:flex;justify-content:space-between;margin-top:8px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7px;letter-spacing:.12em;color:#4E4F4A}
@media (max-width:480px){.gx-shp__value{font-size:30px}}
`;

const twHtml = `
<div class="gx-shp relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 flex flex-col px-5 pb-7 pt-9">
    <div class="flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>SERIES / 19</span><span class="tabular-nums text-[#FF6A3D]" data-read>PROBE 84 · 24 / 24</span></div>
    <div class="mt-3 flex items-baseline gap-2.5"><span class="text-[clamp(30px,8.4cqi,40px)] font-medium leading-none tracking-[-0.05em] tabular-nums">84.0<em class="ml-0.5 text-[0.36em] not-italic tracking-normal text-[#767771]">ms</em></span><span class="font-mono text-[7.5px] tracking-[0.12em] text-[#A9E8C4]">+6.2% · LAST 24H</span></div>
    <div class="relative mt-2.5 min-h-[90px] flex-1">
      <svg class="absolute inset-0 h-full w-full overflow-visible" data-chart viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="24-point latency series">
        <path class="fill-[rgba(255,106,61,0.1)]" d="${area}"></path>
        <path class="fill-none stroke-[#FF6A3D] [stroke-width:1.4] [vector-effect:non-scaling-stroke]" data-line d="${line}"></path>
        <line class="opacity-0 [stroke:rgba(236,234,227,0.35)] [stroke-width:1] [stroke-dasharray:2_3]" data-probe x1="0" x2="0" y1="4" y2="96"></line>
        <circle class="fill-[#FF6A3D] stroke-[#0E0E0E] opacity-0 [stroke-width:1.5]" data-dot cx="0" cy="0" r="3.4"></circle>
      </svg>
      <span class="pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-[125%] whitespace-nowrap rounded-sm border border-[rgba(236,234,227,0.2)] bg-[rgba(12,12,12,0.94)] px-1.5 py-1 font-mono text-[8px] tracking-[0.08em] opacity-0" data-tip><b class="text-[9px] font-normal text-[#FF6A3D]" data-tip-value>84.0</b><i class="ml-1 text-[7px] not-italic text-[#767771]">MS · 24</i></span>
    </div>
    <div class="mt-2 flex justify-between font-mono text-[7px] tracking-[0.12em] text-[#4E4F4A]"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>NOW</span></div>
  </div>
</div>
`;

const twCss = `
.gx-shp.is-live [data-tip],.gx-shp.is-live [data-probe],.gx-shp.is-live [data-dot]{opacity:1}
.gx-shp [data-tip],.gx-shp [data-probe],.gx-shp [data-dot]{transition:opacity .2s}
`;

function setup(root) {
  const chart = root.querySelector('[data-chart]');
  const probe = root.querySelector('[data-probe]');
  const dot = root.querySelector('[data-dot]');
  const tip = root.querySelector('[data-tip]');
  const tipValue = root.querySelector('[data-tip-value]');
  const read = root.querySelector('[data-read]');
  if (!chart) return () => {};
  const ac = new AbortController();
  const data = [22, 28, 25, 34, 31, 42, 38, 47, 44, 52, 49, 58, 61, 55, 64, 60, 68, 72, 66, 74, 71, 79, 76, 84];
  const W = 300;
  const H = 100;
  const P = 8;
  const min = Math.min.apply(null, data);
  const max = Math.max.apply(null, data);
  const project = (value, index) => [
    P + (index * (W - P * 2)) / (data.length - 1),
    H - P - ((value - min) / (max - min)) * (H - P * 2)
  ];

  const probeAt = (index) => {
    const value = data[index];
    const point = project(value, index);
    if (probe) {
      probe.setAttribute('x1', point[0].toFixed(1));
      probe.setAttribute('x2', point[0].toFixed(1));
    }
    if (dot) {
      dot.setAttribute('cx', point[0].toFixed(1));
      dot.setAttribute('cy', point[1].toFixed(1));
    }
    if (tip) {
      tip.style.left = (point[0] / W) * 100 + '%';
      tip.style.top = (point[1] / H) * 100 + '%';
    }
    if (tipValue) tipValue.textContent = value.toFixed(1);
    if (read) read.textContent = 'PROBE ' + value.toFixed(0) + ' · ' + (index + 1) + ' / ' + data.length;
    root.classList.add('is-live');
  };

  const move = (event) => {
    const rect = chart.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    probeAt(Math.round(ratio * (data.length - 1)));
  };

  chart.addEventListener('pointermove', move, { signal: ac.signal });
  chart.addEventListener('pointerdown', move, { signal: ac.signal });
  chart.addEventListener('pointerleave', () => {
    root.classList.remove('is-live');
  }, { signal: ac.signal });

  return () => {
    ac.abort();
    root.classList.remove('is-live');
    if (probe) { probe.setAttribute('x1', '0'); probe.setAttribute('x2', '0'); }
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-shp',
  componentName: 'SparklineHoverProbe'
});

export const mount = component.mount;
export const code = component.code;
export default component;
