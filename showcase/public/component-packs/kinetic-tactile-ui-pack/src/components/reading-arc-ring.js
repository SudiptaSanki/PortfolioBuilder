import { define } from '../_kit.js';

/* 16 — Reading arc ring
   A scrollable column inside a card, with a ring that fills as you read.
   The arc uses stroke-dashoffset, so the percentage and the drawing never drift. */

export const meta = {
  slug: 'reading-arc-ring',
  name: 'Reading arc ring',
  group: 'Scroll & Progress Mechanics',
  blurb: 'A compact reading pane whose ring draws itself as you scroll. Stroke-dashoffset drives the arc, so the number and the drawing never drift.',
  hint: 'scroll to read'
};

const paragraphs = [
  'The arc is a proportion, not a decoration: it is computed from the same scroll height the browser already reports, so it cannot disagree with the text.',
  'A ring is harder to read at small sizes than a bar, which is why the number sits in the middle at 20px and the label underneath stays at seven.',
  'The stroke is drawn clockwise from the top. Six degrees of rounding at either end leaves the arc looking deliberate rather than clipped.',
  'When the column is shorter than the pane, the ring holds at zero rather than dividing by a negative number. That case is the whole reason for the max().',
  'At the end of the text the arc closes, the label changes to done and the ring keeps its final state until you scroll back up.'
];

const html = `
<div class="gx-rar__stage" data-stage>
  <div class="gx-rar__hud"><span>ARC / 16</span><span data-read>0% READ</span></div>
  <div class="gx-rar__body">
    <div class="gx-rar__scroll" data-scroll tabindex="0" aria-label="Reading pane">
      <article>
        <span class="gx-rar__kicker">LONGFORM / 16</span>
        <h4>Reading arc</h4>
${paragraphs.map((text) => `        <p>${text}</p>`).join('\n')}
      </article>
    </div>
    <div class="gx-rar__dial">
      <svg class="gx-rar__ring" viewBox="0 0 100 100" aria-hidden="true">
        <circle class="gx-rar__track" cx="50" cy="50" r="42"></circle>
        <circle class="gx-rar__arc" data-arc cx="50" cy="50" r="42"></circle>
      </svg>
      <div class="gx-rar__pct"><b data-pct>0</b><i>%</i></div>
      <span class="gx-rar__label" data-label>READ</span>
    </div>
  </div>
</div>
`;

const css = `
.gx-rar{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:linear-gradient(170deg,#141414 0%,#0F0F0F 55%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-rar *,.gx-rar *::before,.gx-rar *::after{box-sizing:border-box}
.gx-rar__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:34px 18px 18px}
.gx-rar__hud{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.15em;color:#767771;margin-bottom:12px}
.gx-rar__hud [data-read]{color:#FF6A3D}
.gx-rar__body{flex:1;display:flex;gap:14px;min-height:0}
.gx-rar__scroll{flex:1;min-width:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;outline:none;
  padding-right:4px;mask-image:linear-gradient(180deg,transparent,#000 12px,#000 calc(100% - 16px),transparent)}
.gx-rar__scroll::-webkit-scrollbar{width:0}
.gx-rar__kicker{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.18em;color:#767771}
.gx-rar__scroll h4{margin:5px 0 8px;font-size:16px;font-weight:500;letter-spacing:-.03em}
.gx-rar__scroll p{margin:0 0 10px;font-size:11px;line-height:1.62;color:#9A9B95;max-width:58ch}
.gx-rar__dial{position:relative;width:96px;flex:none;align-self:center;aspect-ratio:1;display:grid;place-items:center}
.gx-rar__ring{position:absolute;inset:0;transform:rotate(-90deg)}
.gx-rar__track{fill:none;stroke:rgba(236,234,227,.1);stroke-width:2}
.gx-rar__arc{fill:none;stroke:#FF6A3D;stroke-width:2;stroke-linecap:round;
  stroke-dasharray:263.894;stroke-dashoffset:263.894;transition:stroke-dashoffset .16s linear,stroke .4s}
.gx-rar.is-done .gx-rar__arc{stroke:#A9E8C4}
.gx-rar__pct{display:flex;align-items:baseline;gap:1px;font-variant-numeric:tabular-nums}
.gx-rar__pct b{font-size:22px;font-weight:500;letter-spacing:-.04em}
.gx-rar__pct i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;color:#767771}
.gx-rar__label{position:absolute;bottom:14px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.18em;color:#767771}
@media (max-width:480px){.gx-rar__dial{width:76px}.gx-rar__pct b{font-size:18px}}
`;

const twHtml = `
<div class="gx-rar relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 flex flex-col px-4 pb-4 pt-8">
    <div class="mb-3 flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>ARC / 16</span><span class="text-[#FF6A3D]" data-read>0% READ</span></div>
    <div class="flex min-h-0 flex-1 gap-3.5">
      <div class="min-w-0 flex-1 overflow-y-auto pr-1" data-scroll tabindex="0" aria-label="Reading pane">
        <span class="font-mono text-[7px] tracking-[0.18em] text-[#767771]">LONGFORM / 16</span>
        <h4 class="mb-2 mt-1.5 text-base font-medium tracking-[-0.03em]">Reading arc</h4>
        <p class="m-0 mb-2.5 max-w-[58ch] text-[11px] leading-[1.62] text-[#9A9B95]">The arc is a proportion, not a decoration: it is computed from the same scroll height the browser already reports, so it cannot disagree with the text.</p>
        <p class="m-0 mb-2.5 max-w-[58ch] text-[11px] leading-[1.62] text-[#9A9B95]">A ring is harder to read at small sizes than a bar, which is why the number sits in the middle at 20px and the label underneath stays at seven.</p>
        <p class="m-0 mb-2.5 max-w-[58ch] text-[11px] leading-[1.62] text-[#9A9B95]">The stroke is drawn clockwise from the top. Six degrees of rounding at either end leaves the arc looking deliberate rather than clipped.</p>
        <p class="m-0 mb-2.5 max-w-[58ch] text-[11px] leading-[1.62] text-[#9A9B95]">When the column is shorter than the pane, the ring holds at zero rather than dividing by a negative number. That case is the whole reason for the max().</p>
        <p class="m-0 mb-2.5 max-w-[58ch] text-[11px] leading-[1.62] text-[#9A9B95]">At the end of the text the arc closes, the label changes to done and the ring keeps its final state until you scroll back up.</p>
      </div>
      <div class="relative grid w-24 flex-none place-items-center self-center aspect-square">
        <svg class="absolute inset-0 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
          <circle class="fill-none stroke-[rgba(236,234,227,0.1)] [stroke-width:2]" cx="50" cy="50" r="42"></circle>
          <circle class="fill-none stroke-[#FF6A3D] [stroke-width:2] [stroke-linecap:round] [stroke-dasharray:263.894] [stroke-dashoffset:263.894]" data-arc cx="50" cy="50" r="42"></circle>
        </svg>
        <div class="flex items-baseline gap-px tabular-nums"><b class="text-[22px] font-medium tracking-[-0.04em]" data-pct>0</b><i class="font-mono text-[8px] not-italic text-[#767771]">%</i></div>
        <span class="absolute bottom-3.5 font-mono text-[6.5px] tracking-[0.18em] text-[#767771]" data-label>READ</span>
      </div>
    </div>
  </div>
</div>
`;

const twCss = `
.gx-rar [data-scroll]{scrollbar-width:none;outline:none}
.gx-rar [data-scroll]::-webkit-scrollbar{width:0}
.gx-rar [data-arc]{transition:stroke-dashoffset .16s linear,stroke .4s}
.gx-rar.is-done [data-arc]{stroke:#A9E8C4}
`;

function setup(root) {
  const scroll = root.querySelector('[data-scroll]');
  const arc = root.querySelector('[data-arc]');
  const pct = root.querySelector('[data-pct]');
  const label = root.querySelector('[data-label]');
  const read = root.querySelector('[data-read]');
  if (!scroll) return () => {};
  const ac = new AbortController();
  const CIRC = 2 * Math.PI * 42;

  const paint = () => {
    const max = Math.max(1, scroll.scrollHeight - scroll.clientHeight);
    const progress = Math.max(0, Math.min(1, scroll.scrollTop / max));
    if (arc) arc.style.strokeDashoffset = (CIRC * (1 - progress)).toFixed(2);
    const value = Math.round(progress * 100);
    if (pct) pct.textContent = String(value);
    if (read) read.textContent = value + '% READ';
    const done = progress > 0.985;
    root.classList.toggle('is-done', done);
    if (label) label.textContent = done ? 'DONE' : 'READ';
  };

  scroll.addEventListener('scroll', paint, { signal: ac.signal, passive: true });
  const onResize = () => paint();
  window.addEventListener('resize', onResize, { signal: ac.signal });

  paint();

  return () => {
    ac.abort();
    if (arc) arc.style.strokeDashoffset = '';
    root.classList.remove('is-done');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-rar',
  componentName: 'ReadingArcRing'
});

export const mount = component.mount;
export const code = component.code;
export default component;
