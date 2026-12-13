import { define } from '../_kit.js';

/* 13 — Chapter spine scrubber
   A scroll pane with a chapter spine on its left. Scrolling fills the rail,
   lights every tick it has passed and reports the chapter you are inside. */

export const meta = {
  slug: 'chapter-spine-scrubber',
  name: 'Chapter spine scrubber',
  group: 'Scroll & Progress Mechanics',
  blurb: 'A reading pane with a chapter spine on its left. Scrolling fills the rail, lights the ticks it has passed and names the chapter you are in.',
  hint: 'scroll the pane'
};

const chapters = [
  ['Origin', 'The spine begins as a single hairline at the edge of the page, then thickens as the argument does.', 'Each chapter is measured against the whole, not against the last one.'],
  ['Method', 'Notes are kept in the margin at the size of the note itself, never larger than the thought they carry.', 'A tick appears once; afterwards it only brightens.'],
  ['Material', 'Paper grain, ink weight and the width of the column all move together when the chapter changes.', 'The rail follows the text, not the scrollbar.'],
  ['Measure', 'Reading position is a proportion, so the same pane behaves the same way on a phone and a desk.', 'Chapter four is deliberately longer than the rest.'],
  ['Close', 'The last chapter keeps the rail full until the final line leaves the pane, then releases it.', 'Scrub back up and every tick dims in order.']
];

const html = `
<div class="gx-css__stage" data-stage>
  <div class="gx-css__hud"><span>SPINE / 13</span><span data-read>CH 01 / 05</span></div>
  <div class="gx-css__body">
    <nav class="gx-css__spine" data-spine aria-label="Chapters">
      <span class="gx-css__rail" aria-hidden="true"><i data-fill></i></span>
${chapters.map(([name], i) => `      <button class="gx-css__tick" type="button" data-tick data-ch="${i}"><b>${String(i + 1).padStart(2, '0')}</b><i>${name}</i></button>`).join('\n')}
    </nav>
    <div class="gx-css__scroll" data-scroll tabindex="0" aria-label="Chapter text">
${chapters.map(([name, a, b], i) => `      <section class="gx-css__chapter" data-chapter="${i}">
        <span class="gx-css__num">${String(i + 1).padStart(2, '0')}</span>
        <h4>${name}</h4>
        <p>${a}</p>
        <p>${b}</p>
      </section>`).join('\n')}
    </div>
  </div>
</div>
`;

const css = `
.gx-css{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:linear-gradient(180deg,#121212 0%,#0E0E0E 60%,#0A0A0A 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-css *,.gx-css *::before,.gx-css *::after{box-sizing:border-box}
.gx-css__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:36px 18px 30px}
.gx-css__hud{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.16em;color:#767771;margin-bottom:10px}
.gx-css__hud [data-read]{color:#FF6A3D}
.gx-css__body{flex:1;display:flex;gap:14px;min-height:0}
.gx-css__spine{position:relative;width:74px;flex:none;display:flex;flex-direction:column;justify-content:space-between;padding-left:12px}
.gx-css__rail{position:absolute;left:0;top:4px;bottom:4px;width:1px;background:rgba(236,234,227,.12)}
.gx-css__rail i{position:absolute;left:0;top:0;width:1px;height:0;background:#FF6A3D;box-shadow:0 0 10px rgba(255,106,61,.6);
  transition:height .2s linear}
.gx-css__tick{display:flex;flex-direction:column;gap:1px;padding:2px 0 2px 0;border:0;background:transparent;
  text-align:left;cursor:pointer;color:#5F605B;font:inherit;transition:color .3s}
.gx-css__tick b{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;font-weight:400;transition:color .3s}
.gx-css__tick i{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;font-style:normal;
  opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:62px}
.gx-css__tick:hover{color:#ECEAE3}
.gx-css__tick:focus-visible{outline:none;color:#FF6A3D}
.gx-css__tick.is-on{color:#ECEAE3}
.gx-css__tick.is-on b{color:#FF6A3D}
.gx-css__scroll{position:relative;flex:1;min-width:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;outline:none;
  border-left:1px solid rgba(236,234,227,.08);padding:0 2px 0 14px}
.gx-css__scroll::-webkit-scrollbar{width:0}
.gx-css__chapter{position:relative;min-height:86px;padding:10px 0 18px;border-bottom:1px solid rgba(236,234,227,.07)}
.gx-css__chapter h4{margin:0 0 5px;font-size:14px;font-weight:500;letter-spacing:-.02em}
.gx-css__chapter p{margin:0 0 6px;font-size:11.5px;line-height:1.62;color:#8A8B85;max-width:64ch}
.gx-css__num{position:absolute;right:0;top:8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.12em;color:#3E3F3B}
@media (max-width:480px){.gx-css__spine{width:56px}.gx-css__tick i{display:none}}
`;

const twHtml = `
<div class="gx-css relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 flex flex-col px-4 pb-7 pt-9">
    <div class="mb-2.5 flex justify-between font-mono text-[8px] tracking-[0.16em] text-[#767771]"><span>SPINE / 13</span><span class="text-[#FF6A3D]" data-read>CH 01 / 05</span></div>
    <div class="flex min-h-0 flex-1 gap-3.5">
      <nav class="relative flex w-[74px] flex-none flex-col justify-between pl-3" data-spine aria-label="Chapters">
        <span class="absolute inset-y-1 left-0 w-px bg-[rgba(236,234,227,0.12)]" aria-hidden="true"><i class="absolute left-0 top-0 block h-0 w-px bg-[#FF6A3D]" data-fill></i></span>
        <button class="flex flex-col gap-px border-0 bg-transparent py-0.5 text-left font-mono text-[7px] tracking-[0.12em] text-[#5F605B] hover:text-[#ECEAE3]" type="button" data-tick data-ch="0"><b class="font-normal">01</b><i class="truncate text-[6.5px] not-italic opacity-75">Origin</i></button>
        <button class="flex flex-col gap-px border-0 bg-transparent py-0.5 text-left font-mono text-[7px] tracking-[0.12em] text-[#5F605B] hover:text-[#ECEAE3]" type="button" data-tick data-ch="1"><b class="font-normal">02</b><i class="truncate text-[6.5px] not-italic opacity-75">Method</i></button>
        <button class="flex flex-col gap-px border-0 bg-transparent py-0.5 text-left font-mono text-[7px] tracking-[0.12em] text-[#5F605B] hover:text-[#ECEAE3]" type="button" data-tick data-ch="2"><b class="font-normal">03</b><i class="truncate text-[6.5px] not-italic opacity-75">Material</i></button>
        <button class="flex flex-col gap-px border-0 bg-transparent py-0.5 text-left font-mono text-[7px] tracking-[0.12em] text-[#5F605B] hover:text-[#ECEAE3]" type="button" data-tick data-ch="3"><b class="font-normal">04</b><i class="truncate text-[6.5px] not-italic opacity-75">Measure</i></button>
        <button class="flex flex-col gap-px border-0 bg-transparent py-0.5 text-left font-mono text-[7px] tracking-[0.12em] text-[#5F605B] hover:text-[#ECEAE3]" type="button" data-tick data-ch="4"><b class="font-normal">05</b><i class="truncate text-[6.5px] not-italic opacity-75">Close</i></button>
      </nav>
      <div class="min-w-0 flex-1 overflow-y-auto border-l border-[rgba(236,234,227,0.08)] pl-3.5 pr-0.5" data-scroll tabindex="0" aria-label="Chapter text">
        <section class="relative min-h-[86px] border-b border-[rgba(236,234,227,0.07)] pb-4 pt-2.5" data-chapter="0"><span class="absolute right-0 top-2 font-mono text-[7px] tracking-[0.12em] text-[#3E3F3B]">01</span><h4 class="m-0 mb-1 text-sm font-medium tracking-[-0.02em]">Origin</h4><p class="m-0 mb-1.5 max-w-[64ch] text-[11.5px] leading-relaxed text-[#8A8B85]">The spine begins as a single hairline at the edge of the page, then thickens as the argument does.</p><p class="m-0 max-w-[64ch] text-[11.5px] leading-relaxed text-[#8A8B85]">Each chapter is measured against the whole, not against the last one.</p></section>
        <section class="relative min-h-[86px] border-b border-[rgba(236,234,227,0.07)] pb-4 pt-2.5" data-chapter="1"><span class="absolute right-0 top-2 font-mono text-[7px] tracking-[0.12em] text-[#3E3F3B]">02</span><h4 class="m-0 mb-1 text-sm font-medium tracking-[-0.02em]">Method</h4><p class="m-0 mb-1.5 max-w-[64ch] text-[11.5px] leading-relaxed text-[#8A8B85]">Notes are kept in the margin at the size of the note itself, never larger than the thought they carry.</p><p class="m-0 max-w-[64ch] text-[11.5px] leading-relaxed text-[#8A8B85]">A tick appears once; afterwards it only brightens.</p></section>
        <section class="relative min-h-[86px] border-b border-[rgba(236,234,227,0.07)] pb-4 pt-2.5" data-chapter="2"><span class="absolute right-0 top-2 font-mono text-[7px] tracking-[0.12em] text-[#3E3F3B]">03</span><h4 class="m-0 mb-1 text-sm font-medium tracking-[-0.02em]">Material</h4><p class="m-0 mb-1.5 max-w-[64ch] text-[11.5px] leading-relaxed text-[#8A8B85]">Paper grain, ink weight and the width of the column all move together when the chapter changes.</p><p class="m-0 max-w-[64ch] text-[11.5px] leading-relaxed text-[#8A8B85]">The rail follows the text, not the scrollbar.</p></section>
        <section class="relative min-h-[86px] border-b border-[rgba(236,234,227,0.07)] pb-4 pt-2.5" data-chapter="3"><span class="absolute right-0 top-2 font-mono text-[7px] tracking-[0.12em] text-[#3E3F3B]">04</span><h4 class="m-0 mb-1 text-sm font-medium tracking-[-0.02em]">Measure</h4><p class="m-0 mb-1.5 max-w-[64ch] text-[11.5px] leading-relaxed text-[#8A8B85]">Reading position is a proportion, so the same pane behaves the same way on a phone and a desk.</p><p class="m-0 max-w-[64ch] text-[11.5px] leading-relaxed text-[#8A8B85]">Chapter four is deliberately longer than the rest.</p></section>
        <section class="relative min-h-[86px] border-b border-[rgba(236,234,227,0.07)] pb-4 pt-2.5" data-chapter="4"><span class="absolute right-0 top-2 font-mono text-[7px] tracking-[0.12em] text-[#3E3F3B]">05</span><h4 class="m-0 mb-1 text-sm font-medium tracking-[-0.02em]">Close</h4><p class="m-0 mb-1.5 max-w-[64ch] text-[11.5px] leading-relaxed text-[#8A8B85]">The last chapter keeps the rail full until the final line leaves the pane, then releases it.</p><p class="m-0 max-w-[64ch] text-[11.5px] leading-relaxed text-[#8A8B85]">Scrub back up and every tick dims in order.</p></section>
      </div>
    </div>
  </div>
</div>
`;

const twCss = `
.gx-css [data-scroll]{scrollbar-width:none;outline:none}
.gx-css [data-scroll]::-webkit-scrollbar{width:0}
.gx-css [data-tick].is-on{color:#ECEAE3}
.gx-css [data-tick].is-on b{color:#FF6A3D}
.gx-css [data-fill]{transition:height .18s linear}
`;

function setup(root) {
  const scroll = root.querySelector('[data-scroll]');
  const fill = root.querySelector('[data-fill]');
  const ticks = Array.from(root.querySelectorAll('[data-tick]'));
  const sections = Array.from(root.querySelectorAll('[data-chapter]'));
  const read = root.querySelector('[data-read]');
  if (!scroll) return () => {};
  const ac = new AbortController();
  let active = 0;

  const paint = () => {
    const max = Math.max(1, scroll.scrollHeight - scroll.clientHeight);
    const progress = Math.max(0, Math.min(1, scroll.scrollTop / max));
    if (fill) fill.style.height = (progress * 100).toFixed(1) + '%';
    const index = Math.min(sections.length - 1, Math.round(progress * (sections.length - 1)));
    active = index;
    ticks.forEach((tick, i) => tick.classList.toggle('is-on', i <= index));
    if (read) read.textContent = 'CH ' + String(index + 1).padStart(2, '0') + ' / 05';
  };

  scroll.addEventListener('scroll', paint, { signal: ac.signal, passive: true });

  ticks.forEach((tick) => {
    tick.addEventListener('click', () => {
      const index = parseInt(tick.getAttribute('data-ch'), 10) || 0;
      const section = sections[index];
      if (section) {
        scroll.scrollTop = section.offsetTop + 1;
        paint();
      }
    }, { signal: ac.signal });
  });

  paint();

  return () => {
    ac.abort();
    if (fill) fill.style.height = '';
    ticks.forEach((tick) => tick.classList.remove('is-on'));
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-css',
  componentName: 'ChapterSpineScrubber'
});

export const mount = component.mount;
export const code = component.code;
export default component;
