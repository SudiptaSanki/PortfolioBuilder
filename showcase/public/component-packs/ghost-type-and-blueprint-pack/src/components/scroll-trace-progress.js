import { define } from '../_kit.js';

/* 24 — Scroll trace progress
   A hand-drawn trace down the side of a scroll frame. The line draws itself
   with the scroll, the marker rides the path, and the tick names the section. */

export const meta = {
  slug: 'scroll-trace-progress',
  name: 'Scroll trace progress',
  group: 'Interactive Controls & Micro-UI',
  blurb: 'A hand-drawn trace down the side of a scroll frame. The line draws with the scroll, the marker rides the path, and the tick names the section you are in.',
  hint: 'scroll the frame'
};

const section = (n, title, copy) => `
        <section class="gx-tr__sec" data-sec>
          <span class="gx-tr__sn">${n}</span>
          <h4>${title}</h4>
          <p>${copy}</p>
        </section>`;

const html = `
<div class="gx-tr__stage">
  <div class="gx-tr__top"><span>TRACE / 24</span><span>4 SECTIONS · 1 PATH</span></div>
  <div class="gx-tr__frame">
    <div class="gx-tr__scroll" data-scroll tabindex="0">
      <div class="gx-tr__content">${section('01', 'Survey', 'Levels taken from the datum wall, cross-checked twice before a single peg went in.')}${section('02', 'Set-out', 'The grid arrives on site as string and chalk. Nothing is trusted until it closes.')}${section('03', 'Build', 'Poured in two lifts with a cold joint at the shadow line, so the seam reads as a detail.')}${section('04', 'Handover', 'Drawings, model and the printed index. The trace ends where the keys begin.')}
      </div>
    </div>
    <svg class="gx-tr__trace" viewBox="0 0 44 300" preserveAspectRatio="none" aria-hidden="true">
      <path class="gx-tr__path" d="M22 8 C 8 58, 36 96, 22 148 C 8 200, 36 244, 22 292" />
      <path class="gx-tr__drawn" data-drawn d="M22 8 C 8 58, 36 96, 22 148 C 8 200, 36 244, 22 292" />
      <circle class="gx-tr__dot" data-dot cx="22" cy="8" r="3.2" />
    </svg>
  </div>
  <div class="gx-tr__foot"><span data-sec>SECTION 01 · SURVEY</span><span data-read>0%</span></div>
</div>
`;

const css = `
.gx-tr{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(130% 120% at 20% 0%,#15181A 0%,#0E0F10 58%,#080909 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-tr *,.gx-tr *::before,.gx-tr *::after{box-sizing:border-box}
.gx-tr__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:36px 18px 34px}
.gx-tr__top,.gx-tr__foot{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:9px;letter-spacing:.16em;color:#777873}
.gx-tr__top{margin-bottom:8px}
.gx-tr__foot{margin-top:8px}
.gx-tr__foot [data-read]{color:#7FD8E8}
.gx-tr__frame{position:relative;flex:1;min-height:0;border:1px solid rgba(237,235,230,.14);border-radius:2px;overflow:hidden;
  background:rgba(237,235,230,.012)}
.gx-tr__scroll{position:absolute;inset:0 40px 0 0;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;outline:none;
  padding:10px 12px 10px 14px;overscroll-behavior:contain}
.gx-tr__scroll::-webkit-scrollbar{display:none;width:0;height:0}
.gx-tr__scroll:focus-visible{box-shadow:inset 0 0 0 1px #7FD8E8}
.gx-tr__sec{padding:10px 0 14px;border-bottom:1px solid rgba(237,235,230,.08)}
.gx-tr__sec:last-child{border-bottom:0;padding-bottom:30px}
.gx-tr__sn{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;color:#7FD8E8}
.gx-tr__sec h4{margin:4px 0 5px;font-size:clamp(17px,5cqi,22px);font-weight:500;letter-spacing:-.03em}
.gx-tr__sec p{margin:0;font-size:10.5px;line-height:1.55;color:#9A9B95;max-width:36ch}
.gx-tr__trace{position:absolute;right:8px;top:8px;bottom:8px;width:28px;height:calc(100% - 16px);overflow:visible}
.gx-tr__path{fill:none;stroke:rgba(237,235,230,.14);stroke-width:1;vector-effect:non-scaling-stroke}
.gx-tr__drawn{fill:none;stroke:#7FD8E8;stroke-width:1.4;stroke-linecap:round;vector-effect:non-scaling-stroke}
.gx-tr__dot{fill:#E3A65C;filter:drop-shadow(0 0 5px rgba(227,166,92,.85))}
.gx-tr__frame::after{content:"";position:absolute;left:0;right:0;bottom:0;height:16px;pointer-events:none;
  background:linear-gradient(transparent,#0E0F10)}
@media (max-width:480px){.gx-tr__scroll{inset:0 34px 0 0}.gx-tr__trace{right:4px;width:24px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col overflow-hidden bg-[#0E0E0E] px-[18px] pb-[34px] pt-9 text-[#EDEBE6]" data-stage>
  <div class="mb-2 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>TRACE / 24</span><span>4 SECTIONS · 1 PATH</span>
  </div>
  <div class="relative min-h-0 flex-1 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.14)] bg-[rgba(237,235,230,0.012)]">
    <div class="absolute bottom-0 left-0 right-[34px] top-0 overflow-y-auto overflow-x-hidden px-3 py-2.5 [scrollbar-width:none] focus-visible:outline-none" data-scroll tabindex="0">
      <div>
        <section class="border-b border-[rgba(237,235,230,0.08)] py-2.5 pb-3.5" data-sec><span class="font-mono text-[8px] tracking-[0.16em] text-[#7FD8E8]">01</span><h4 class="mb-1 mt-1 text-[clamp(17px,5cqi,22px)] font-medium tracking-[-0.03em]">Survey</h4><p class="m-0 max-w-[36ch] text-[10.5px] leading-[1.55] text-[#9A9B95]">Levels taken from the datum wall, cross-checked twice before a single peg went in.</p></section>
        <section class="border-b border-[rgba(237,235,230,0.08)] py-2.5 pb-3.5" data-sec><span class="font-mono text-[8px] tracking-[0.16em] text-[#7FD8E8]">02</span><h4 class="mb-1 mt-1 text-[clamp(17px,5cqi,22px)] font-medium tracking-[-0.03em]">Set-out</h4><p class="m-0 max-w-[36ch] text-[10.5px] leading-[1.55] text-[#9A9B95]">The grid arrives on site as string and chalk. Nothing is trusted until it closes.</p></section>
        <section class="border-b border-[rgba(237,235,230,0.08)] py-2.5 pb-3.5" data-sec><span class="font-mono text-[8px] tracking-[0.16em] text-[#7FD8E8]">03</span><h4 class="mb-1 mt-1 text-[clamp(17px,5cqi,22px)] font-medium tracking-[-0.03em]">Build</h4><p class="m-0 max-w-[36ch] text-[10.5px] leading-[1.55] text-[#9A9B95]">Poured in two lifts with a cold joint at the shadow line, so the seam reads as a detail.</p></section>
        <section class="border-b-0 py-2.5 pb-8" data-sec><span class="font-mono text-[8px] tracking-[0.16em] text-[#7FD8E8]">04</span><h4 class="mb-1 mt-1 text-[clamp(17px,5cqi,22px)] font-medium tracking-[-0.03em]">Handover</h4><p class="m-0 max-w-[36ch] text-[10.5px] leading-[1.55] text-[#9A9B95]">Drawings, model and the printed index. The trace ends where the keys begin.</p></section>
      </div>
    </div>
    <svg class="absolute bottom-2 right-1 top-2 h-[calc(100%-16px)] w-6 overflow-visible" viewBox="0 0 44 300" preserveAspectRatio="none" aria-hidden="true">
      <path class="fill-none stroke-[rgba(237,235,230,0.14)]" d="M22 8 C 8 58, 36 96, 22 148 C 8 200, 36 244, 22 292" stroke-width="1" />
      <path class="fill-none stroke-[#7FD8E8] [stroke-linecap:round]" data-drawn d="M22 8 C 8 58, 36 96, 22 148 C 8 200, 36 244, 22 292" stroke-width="1.4" />
      <circle class="fill-[#E3A65C] drop-shadow-[0_0_5px_rgba(227,166,92,0.85)]" data-dot cx="22" cy="8" r="3.2" />
    </svg>
  </div>
  <div class="mt-2 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span data-sec>SECTION 01 · SURVEY</span><span class="text-[#7FD8E8]" data-read>0%</span>
  </div>
</div>
`;

const twCss = `
.gx-tr{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-tr [data-scroll]{scrollbar-width:none}
.gx-tr [data-scroll]::-webkit-scrollbar{display:none;width:0;height:0}
`;

function setup(root) {
  const scroll = root.querySelector('[data-scroll]');
  const drawn = root.querySelector('[data-drawn]');
  const path = root.querySelector('.gx-tr__path') || root.querySelector('path');
  const dot = root.querySelector('[data-dot]');
  const read = root.querySelector('[data-read]');
  const label = root.querySelector('[data-sec]');
  if (!scroll || !drawn || !path || !dot) return () => {};
  const ac = new AbortController();
  const total = path.getTotalLength();
  const names = ['SURVEY', 'SET-OUT', 'BUILD', 'HANDOVER'];
  const marks = [0, 0.34, 0.67, 1];
  drawn.style.strokeDasharray = String(total);
  let raf = 0;
  let smooth = 0;

  const paint = (progress) => {
    drawn.style.strokeDashoffset = String(Math.max(0, total * (1 - progress)));
    const point = path.getPointAtLength(Math.max(0, Math.min(total, total * progress)));
    dot.setAttribute('cx', point.x.toFixed(1));
    dot.setAttribute('cy', point.y.toFixed(1));
    if (read) read.textContent = Math.round(progress * 100) + '%';
    if (label) {
      let index = 0;
      marks.forEach((mark, i) => { if (progress >= mark - 0.02) index = i; });
      label.textContent = 'SECTION 0' + (index + 1) + ' · ' + names[index];
    }
  };

  let goal = 0;
  const onScroll = () => {
    const max = scroll.scrollHeight - scroll.clientHeight;
    goal = max > 0 ? scroll.scrollTop / max : 0;
    if (!raf) raf = requestAnimationFrame(loop);
  };

  const loop = () => {
    smooth += (goal - smooth) * 0.22;
    paint(smooth);
    if (Math.abs(goal - smooth) > 0.002) {
      raf = requestAnimationFrame(loop);
    } else {
      smooth = goal;
      paint(goal);
      raf = 0;
    }
  };

  scroll.addEventListener('scroll', onScroll, { passive: true, signal: ac.signal });
  scroll.addEventListener('wheel', (event) => event.stopPropagation(), { passive: true, signal: ac.signal });
  onScroll();
  paint(0);

  return () => {
    ac.abort();
    if (raf) cancelAnimationFrame(raf);
    drawn.style.strokeDasharray = '';
    drawn.style.strokeDashoffset = '';
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-tr',
  componentName: 'ScrollTraceProgress'
});

export const mount = component.mount;
export const code = component.code;
export default component;
