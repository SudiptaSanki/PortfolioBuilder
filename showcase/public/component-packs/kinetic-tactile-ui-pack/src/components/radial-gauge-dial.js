import { define } from '../_kit.js';

/* 23 — Radial gauge dial
   A 260° gauge you can drag around. The arc redraws from the same maths the
   needle uses, so the fill and the pointer can never disagree. */

export const meta = {
  slug: 'radial-gauge-dial',
  name: 'Radial gauge dial',
  group: 'Data & Telemetry Micro-UI',
  blurb: 'A 260-degree gauge you can drag around. The arc is redrawn from the same maths as the needle, so the fill and the pointer never disagree.',
  hint: 'drag the dial'
};

const CX = 100;
const CY = 100;
const R = 74;
const START = -130;
const SWEEP = 260;

const polar = (deg, radius) => {
  const angle = ((deg - 90) * Math.PI) / 180;
  return [CX + Math.cos(angle) * radius, CY + Math.sin(angle) * radius];
};

const arcPath = (value, radius) => {
  const sweep = (SWEEP * value) / 100;
  const a = polar(START, radius);
  const b = polar(START + sweep, radius);
  const large = sweep > 180 ? 1 : 0;
  return 'M ' + a[0].toFixed(2) + ' ' + a[1].toFixed(2) + ' A ' + radius + ' ' + radius + ' 0 ' + large + ' 1 ' + b[0].toFixed(2) + ' ' + b[1].toFixed(2);
};

const ticks = Array.from({ length: 27 }, (_, i) => {
  const deg = START + i * 10;
  const inner = i % 5 === 0 ? 62 : 67;
  const a = polar(deg, inner);
  const b = polar(deg, 72);
  return `<line class="gx-rgd__tick${i % 5 === 0 ? ' gx-rgd__tick--major' : ''}" x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"></line>`;
}).join('\n        ');

const html = `
<div class="gx-rgd__stage" data-stage>
  <div class="gx-rgd__hud"><span>DIAL / 23</span><span data-read>VALUE 64</span></div>
  <div class="gx-rgd__wrap">
    <svg class="gx-rgd__svg" data-dial viewBox="0 0 200 200" role="slider" tabindex="0" aria-label="Gauge dial" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64">
      <g class="gx-rgd__ticks" aria-hidden="true">
        ${ticks}
      </g>
      <path class="gx-rgd__track" d="${arcPath(100, R)}"></path>
      <path class="gx-rgd__arc" data-arc d="${arcPath(64, R)}"></path>
      <line class="gx-rgd__needle" data-needle x1="100" y1="100" x2="100" y2="38" transform="rotate(${(START + (SWEEP * 64) / 100).toFixed(2)} 100 100)"></line>
      <circle class="gx-rgd__hubRing" cx="100" cy="100" r="9"></circle>
      <circle class="gx-rgd__hubDot" cx="100" cy="100" r="2.6"></circle>
    </svg>
    <div class="gx-rgd__center"><b data-value>64</b><i>LOAD %</i></div>
  </div>
  <div class="gx-rgd__foot"><span>DRAG AROUND THE DIAL</span><span data-state>SET</span></div>
</div>
`;

const css = `
.gx-rgd{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(80% 80% at 50% 30%,#181818 0%,#101010 56%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-rgd *,.gx-rgd *::before,.gx-rgd *::after{box-sizing:border-box}
.gx-rgd__stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:38px 20px 32px}
.gx-rgd__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#767771}
.gx-rgd__hud [data-read]{color:#FF6A3D}
.gx-rgd__wrap{position:relative;width:min(276px,80%);aspect-ratio:1}
.gx-rgd__svg{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:none;outline:none}
.gx-rgd__svg:active{cursor:grabbing}
.gx-rgd__svg:focus-visible{filter:drop-shadow(0 0 6px rgba(255,106,61,.6))}
.gx-rgd__tick{stroke:rgba(236,234,227,.16);stroke-width:1}
.gx-rgd__tick--major{stroke:rgba(236,234,227,.4);stroke-width:1.4}
.gx-rgd__track{fill:none;stroke:rgba(236,234,227,.09);stroke-width:3;stroke-linecap:round}
.gx-rgd__arc{fill:none;stroke:#FF6A3D;stroke-width:3;stroke-linecap:round;transition:stroke .3s}
.gx-rgd.is-peak .gx-rgd__arc{stroke:#A9E8C4}
.gx-rgd__needle{stroke:#ECEAE3;stroke-width:1.6;stroke-linecap:round;transition:transform .12s linear}
.gx-rgd__hubRing{fill:#111111;stroke:rgba(236,234,227,.3);stroke-width:1}
.gx-rgd__hubDot{fill:#FF6A3D}
.gx-rgd__center{position:absolute;left:0;right:0;top:62%;display:flex;flex-direction:column;align-items:center;gap:2px;pointer-events:none}
.gx-rgd__center b{font-size:clamp(24px,7cqi,32px);font-weight:500;letter-spacing:-.05em;font-variant-numeric:tabular-nums;line-height:1}
.gx-rgd__center i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.2em;color:#767771}
.gx-rgd__foot{position:absolute;left:20px;right:20px;bottom:13px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.15em;color:#5F605B}
.gx-rgd__foot [data-state]{color:#A9E8C4}
.gx-rgd.is-peak .gx-rgd__foot [data-state]{color:#FF6A3D}
`;

const twHtml = `
<div class="gx-rgd relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>DIAL / 23</span><span class="text-[#FF6A3D]" data-read>VALUE 64</span></div>
  <div class="absolute inset-0 flex flex-col items-center justify-center px-5 pb-8 pt-10">
    <div class="relative w-[min(276px,80%)] aspect-square">
      <svg class="absolute inset-0 h-full w-full cursor-grab touch-none outline-none active:cursor-grabbing" data-dial viewBox="0 0 200 200" role="slider" tabindex="0" aria-label="Gauge dial" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64">
        <g class="gx-rgd__ticks" aria-hidden="true">${ticks}</g>
        <path class="fill-none stroke-[rgba(236,234,227,0.09)] [stroke-width:3] [stroke-linecap:round]" d="${arcPath(100, R)}"></path>
        <path class="gx-rgd__arc fill-none stroke-[#FF6A3D] [stroke-width:3] [stroke-linecap:round]" data-arc d="${arcPath(64, R)}"></path>
        <line class="gx-rgd__needle stroke-[#ECEAE3] [stroke-width:1.6] [stroke-linecap:round]" data-needle x1="100" y1="100" x2="100" y2="38" transform="rotate(${(START + (SWEEP * 64) / 100).toFixed(2)} 100 100)"></line>
        <circle class="fill-[#111111] stroke-[rgba(236,234,227,0.3)] [stroke-width:1]" cx="100" cy="100" r="9"></circle>
        <circle class="fill-[#FF6A3D]" cx="100" cy="100" r="2.6"></circle>
      </svg>
      <div class="pointer-events-none absolute inset-x-0 top-[62%] flex flex-col items-center gap-0.5"><b class="text-[clamp(24px,7cqi,32px)] font-medium leading-none tracking-[-0.05em] tabular-nums" data-value>64</b><i class="font-mono text-[6.5px] not-italic tracking-[0.2em] text-[#767771]">LOAD %</i></div>
    </div>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-3 flex justify-between font-mono text-[7px] tracking-[0.15em] text-[#5F605B]"><span>DRAG AROUND THE DIAL</span><span class="text-[#A9E8C4]" data-state>SET</span></div>
</div>
`;

const twCss = `
.gx-rgd .gx-rgd__tick{stroke:rgba(236,234,227,0.16);stroke-width:1}
.gx-rgd .gx-rgd__tick--major{stroke:rgba(236,234,227,0.4);stroke-width:1.4}
.gx-rgd [data-arc]{transition:stroke .3s}
.gx-rgd [data-needle]{transition:transform .12s linear}
.gx-rgd.is-peak [data-arc]{stroke:#A9E8C4}
.gx-rgd.is-peak [data-state]{color:#FF6A3D}
`;

function setup(root) {
  const dial = root.querySelector('[data-dial]');
  const arc = root.querySelector('[data-arc]');
  const needle = root.querySelector('[data-needle]');
  const valueEl = root.querySelector('[data-value]');
  const read = root.querySelector('[data-read]');
  const state = root.querySelector('[data-state]');
  if (!dial) return () => {};
  const ac = new AbortController();
  const START = -130;
  const SWEEP = 260;
  let value = 64;
  let dragging = false;

  const polar = (deg, radius) => {
    const angle = ((deg - 90) * Math.PI) / 180;
    return [100 + Math.cos(angle) * radius, 100 + Math.sin(angle) * radius];
  };

  const arcPath = (v) => {
    const sweep = (SWEEP * v) / 100;
    const a = polar(START, 74);
    const b = polar(START + sweep, 74);
    const large = sweep > 180 ? 1 : 0;
    return 'M ' + a[0].toFixed(2) + ' ' + a[1].toFixed(2) + ' A 74 74 0 ' + large + ' 1 ' + b[0].toFixed(2) + ' ' + b[1].toFixed(2);
  };

  const paint = () => {
    if (arc) arc.setAttribute('d', arcPath(value));
    if (needle) needle.setAttribute('transform', 'rotate(' + (START + (SWEEP * value) / 100).toFixed(2) + ' 100 100)');
    if (valueEl) valueEl.textContent = String(value);
    if (read) read.textContent = 'VALUE ' + value;
    dial.setAttribute('aria-valuenow', String(value));
    root.classList.toggle('is-peak', value > 82);
    if (state) state.textContent = value > 82 ? 'PEAK' : value < 25 ? 'IDLE' : 'SET';
  };

  const fromPointer = (event) => {
    const rect = dial.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const deg = (Math.atan2(event.clientX - cx, cy - event.clientY) * 180) / Math.PI;
    const clamped = Math.max(START, Math.min(-START, deg));
    value = Math.round(((clamped - START) / SWEEP) * 100);
    paint();
  };

  dial.addEventListener('pointerdown', (event) => {
    dragging = true;
    try { dial.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    fromPointer(event);
  }, { signal: ac.signal });
  dial.addEventListener('pointermove', (event) => {
    if (dragging) fromPointer(event);
  }, { signal: ac.signal });
  dial.addEventListener('pointerup', () => { dragging = false; }, { signal: ac.signal });
  dial.addEventListener('pointercancel', () => { dragging = false; }, { signal: ac.signal });

  dial.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') { event.preventDefault(); value = Math.min(100, value + 2); paint(); }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') { event.preventDefault(); value = Math.max(0, value - 2); paint(); }
    if (event.key === 'Home') { event.preventDefault(); value = 0; paint(); }
    if (event.key === 'End') { event.preventDefault(); value = 100; paint(); }
  }, { signal: ac.signal });

  paint();

  return () => {
    ac.abort();
    root.classList.remove('is-peak');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-rgd',
  componentName: 'RadialGaugeDial'
});

export const mount = component.mount;
export const code = component.code;
export default component;
