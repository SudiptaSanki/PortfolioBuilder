import { define } from '../_kit.js';

/* 17 — Elastic scroll skew
   A small scroll frame whose contents shear with scroll velocity and settle
   back to true. The rail shows where you are; the skew is the rubber band. */

export const meta = {
  slug: 'elastic-scroll-skew',
  name: 'Elastic scroll skew',
  group: 'Surface Warp & Paper Physics',
  blurb: 'A scroll frame whose contents shear with scroll velocity and settle back to true. The rail tracks where you are; the skew is the rubber band.',
  hint: 'scroll inside the frame'
};

const row = (n, title, year, tag) => `
        <div class="gx-es__row"><span class="gx-es__n">${n}</span><span class="gx-es__t">${title}</span><span class="gx-es__y">${year}</span><span class="gx-es__g">${tag}</span></div>`;

const html = `
<div class="gx-es__stage">
  <div class="gx-es__top"><span>SCROLL / 17</span><span>VELOCITY SKEW</span></div>
  <div class="gx-es__frame">
    <div class="gx-es__scroll" data-scroll tabindex="0">
      <div class="gx-es__content" data-content>${row('01', 'Pier foundation', '2024', 'CIVIL')}${row('02', 'Retaining wall', '2024', 'STRUCTURE')}${row('03', 'Roof lantern', '2023', 'ENVELOPE')}${row('04', 'Stair core', '2023', 'CORE')}${row('05', 'Sill detail', '2022', 'DETAIL')}${row('06', 'Threshold', '2022', 'DETAIL')}${row('07', 'Courtyard wall', '2021', 'LANDSCAPE')}${row('08', 'Entry canopy', '2021', 'ENVELOPE')}
      </div>
    </div>
    <div class="gx-es__rail" aria-hidden="true"><i data-bar></i></div>
    <div class="gx-es__shade" aria-hidden="true"></div>
  </div>
  <div class="gx-es__foot"><span>SCROLL INSIDE THE FRAME</span><span data-read>SKEW 0.0&#176;</span></div>
</div>
`;

const css = `
.gx-es{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(130% 120% at 20% 0%,#15181A 0%,#0E0F10 58%,#080909 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-es *,.gx-es *::before,.gx-es *::after{box-sizing:border-box}
.gx-es__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:36px 18px 34px}
.gx-es__top,.gx-es__foot{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:9px;letter-spacing:.16em;color:#777873}
.gx-es__top{margin-bottom:8px}
.gx-es__foot{margin-top:8px}
.gx-es__foot [data-read]{color:#7FD8E8}
.gx-es__frame{position:relative;flex:1;min-height:0;border:1px solid rgba(237,235,230,.15);border-radius:2px;overflow:hidden;
  background:rgba(237,235,230,.012)}
.gx-es__scroll{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;outline:none;
  padding:6px 26px 6px 10px;overscroll-behavior:contain}
.gx-es__scroll::-webkit-scrollbar{display:none;width:0;height:0}
.gx-es__scroll:focus-visible{box-shadow:inset 0 0 0 1px #7FD8E8}
.gx-es__content{will-change:transform;transform-origin:center left}
.gx-es__row{display:flex;align-items:baseline;gap:10px;padding:9px 4px;border-bottom:1px solid rgba(237,235,230,.08);will-change:transform}
.gx-es__n{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.12em;color:#6E6F6A;width:18px}
.gx-es__t{flex:1;font-size:clamp(14px,4cqi,17px);font-weight:500;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gx-es__y{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;color:#8C8D87}
.gx-es__g{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:#7FD8E8;opacity:.75;width:58px;text-align:right}
.gx-es__rail{position:absolute;right:8px;top:10px;bottom:10px;width:2px;background:rgba(237,235,230,.08);border-radius:2px;overflow:hidden}
.gx-es__rail i{position:absolute;left:0;top:0;width:100%;height:22%;background:#7FD8E8;border-radius:2px;transform:translateY(0);
  box-shadow:0 0 8px rgba(127,216,232,.5)}
.gx-es__shade{position:absolute;left:0;right:0;top:0;height:18px;pointer-events:none;
  background:linear-gradient(#0E0F10,transparent)}
.gx-es__shade::after{content:"";position:absolute;left:0;right:0;bottom:-18px;height:18px;top:auto;
  background:linear-gradient(transparent,#0E0F10)}
@media (max-width:480px){.gx-es__g{display:none}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col overflow-hidden bg-[#0E0E0E] px-[18px] pb-[34px] pt-9 text-[#EDEBE6]" data-stage>
  <div class="mb-2 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>SCROLL / 17</span><span>VELOCITY SKEW</span>
  </div>
  <div class="relative min-h-0 flex-1 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.15)] bg-[rgba(237,235,230,0.012)]">
    <div class="absolute inset-0 overflow-y-auto overflow-x-hidden px-2.5 pb-1.5 pr-[26px] pt-1.5 [scrollbar-width:none] focus-visible:outline-none" data-scroll tabindex="0">
      <div class="origin-left will-change-transform" data-content>
        <div class="flex items-baseline gap-2.5 border-b border-[rgba(237,235,230,0.08)] px-1 py-2.5"><span class="w-[18px] font-mono text-[8px] tracking-[0.12em] text-[#6E6F6A]">01</span><span class="flex-1 truncate text-[clamp(14px,4cqi,17px)] font-medium tracking-[-0.02em]">Pier foundation</span><span class="font-mono text-[8px] text-[#8C8D87]">2024</span><span class="w-[58px] text-right font-mono text-[7.5px] tracking-[0.12em] text-[#7FD8E8] opacity-75">CIVIL</span></div>
        <div class="flex items-baseline gap-2.5 border-b border-[rgba(237,235,230,0.08)] px-1 py-2.5"><span class="w-[18px] font-mono text-[8px] tracking-[0.12em] text-[#6E6F6A]">02</span><span class="flex-1 truncate text-[clamp(14px,4cqi,17px)] font-medium tracking-[-0.02em]">Retaining wall</span><span class="font-mono text-[8px] text-[#8C8D87]">2024</span><span class="w-[58px] text-right font-mono text-[7.5px] tracking-[0.12em] text-[#7FD8E8] opacity-75">STRUCTURE</span></div>
        <div class="flex items-baseline gap-2.5 border-b border-[rgba(237,235,230,0.08)] px-1 py-2.5"><span class="w-[18px] font-mono text-[8px] tracking-[0.12em] text-[#6E6F6A]">03</span><span class="flex-1 truncate text-[clamp(14px,4cqi,17px)] font-medium tracking-[-0.02em]">Roof lantern</span><span class="font-mono text-[8px] text-[#8C8D87]">2023</span><span class="w-[58px] text-right font-mono text-[7.5px] tracking-[0.12em] text-[#7FD8E8] opacity-75">ENVELOPE</span></div>
        <div class="flex items-baseline gap-2.5 border-b border-[rgba(237,235,230,0.08)] px-1 py-2.5"><span class="w-[18px] font-mono text-[8px] tracking-[0.12em] text-[#6E6F6A]">04</span><span class="flex-1 truncate text-[clamp(14px,4cqi,17px)] font-medium tracking-[-0.02em]">Stair core</span><span class="font-mono text-[8px] text-[#8C8D87]">2023</span><span class="w-[58px] text-right font-mono text-[7.5px] tracking-[0.12em] text-[#7FD8E8] opacity-75">CORE</span></div>
        <div class="flex items-baseline gap-2.5 border-b border-[rgba(237,235,230,0.08)] px-1 py-2.5"><span class="w-[18px] font-mono text-[8px] tracking-[0.12em] text-[#6E6F6A]">05</span><span class="flex-1 truncate text-[clamp(14px,4cqi,17px)] font-medium tracking-[-0.02em]">Sill detail</span><span class="font-mono text-[8px] text-[#8C8D87]">2022</span><span class="w-[58px] text-right font-mono text-[7.5px] tracking-[0.12em] text-[#7FD8E8] opacity-75">DETAIL</span></div>
        <div class="flex items-baseline gap-2.5 border-b border-[rgba(237,235,230,0.08)] px-1 py-2.5"><span class="w-[18px] font-mono text-[8px] tracking-[0.12em] text-[#6E6F6A]">06</span><span class="flex-1 truncate text-[clamp(14px,4cqi,17px)] font-medium tracking-[-0.02em]">Threshold</span><span class="font-mono text-[8px] text-[#8C8D87]">2022</span><span class="w-[58px] text-right font-mono text-[7.5px] tracking-[0.12em] text-[#7FD8E8] opacity-75">DETAIL</span></div>
        <div class="flex items-baseline gap-2.5 border-b border-[rgba(237,235,230,0.08)] px-1 py-2.5"><span class="w-[18px] font-mono text-[8px] tracking-[0.12em] text-[#6E6F6A]">07</span><span class="flex-1 truncate text-[clamp(14px,4cqi,17px)] font-medium tracking-[-0.02em]">Courtyard wall</span><span class="font-mono text-[8px] text-[#8C8D87]">2021</span><span class="w-[58px] text-right font-mono text-[7.5px] tracking-[0.12em] text-[#7FD8E8] opacity-75">LANDSCAPE</span></div>
        <div class="flex items-baseline gap-2.5 border-b border-[rgba(237,235,230,0.08)] px-1 py-2.5"><span class="w-[18px] font-mono text-[8px] tracking-[0.12em] text-[#6E6F6A]">08</span><span class="flex-1 truncate text-[clamp(14px,4cqi,17px)] font-medium tracking-[-0.02em]">Entry canopy</span><span class="font-mono text-[8px] text-[#8C8D87]">2021</span><span class="w-[58px] text-right font-mono text-[7.5px] tracking-[0.12em] text-[#7FD8E8] opacity-75">ENVELOPE</span></div>
      </div>
    </div>
    <div class="absolute bottom-2.5 right-2 top-2.5 w-0.5 overflow-hidden rounded-full bg-[rgba(237,235,230,0.08)]" aria-hidden="true"><i class="absolute left-0 top-0 block h-[22%] w-full rounded-full bg-[#7FD8E8]" data-bar></i></div>
  </div>
  <div class="mt-2 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>SCROLL INSIDE THE FRAME</span><span class="text-[#7FD8E8]" data-read>SKEW 0.0&#176;</span>
  </div>
</div>
`;

const twCss = `
.gx-es{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-es [data-scroll]{scrollbar-width:none}
.gx-es [data-scroll]::-webkit-scrollbar{display:none;width:0;height:0}
`;

function setup(root) {
  const scroll = root.querySelector('[data-scroll]');
  const content = root.querySelector('[data-content]');
  const bar = root.querySelector('[data-bar]');
  const read = root.querySelector('[data-read]');
  if (!scroll || !content) return () => {};
  const ac = new AbortController();
  let last = 0;
  let skew = 0;
  let goal = 0;
  let raf = 0;

  const onScroll = () => {
    const top = scroll.scrollTop;
    const delta = top - last;
    last = top;
    goal = Math.max(-7, Math.min(7, delta * 0.42));
    const range = scroll.scrollHeight - scroll.clientHeight;
    const progress = range > 0 ? top / range : 0;
    if (bar) {
      const height = Math.max(14, (scroll.clientHeight / scroll.scrollHeight) * 100);
      bar.style.height = height.toFixed(1) + '%';
      bar.style.transform = 'translateY(' + (progress * (100 - height)).toFixed(2) + '%)';
    }
  };

  scroll.addEventListener('scroll', onScroll, { passive: true, signal: ac.signal });
  scroll.addEventListener('wheel', (event) => { event.stopPropagation(); }, { passive: true, signal: ac.signal });

  const frame = () => {
    goal *= 0.86;
    skew += (goal - skew) * 0.22;
    content.style.transform = 'skewY(' + skew.toFixed(2) + 'deg) translateY(' + (-Math.abs(skew) * 0.5).toFixed(2) + 'px)';
    if (read) read.textContent = 'SKEW ' + skew.toFixed(1) + '\u00b0';
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  onScroll();

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    content.style.transform = '';
    if (bar) { bar.style.height = ''; bar.style.transform = ''; }
    last = 0;
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-es',
  componentName: 'ElasticScrollSkew'
});

export const mount = component.mount;
export const code = component.code;
export default component;
