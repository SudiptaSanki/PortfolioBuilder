import { define } from '../_kit.js';

/* 17 — Sticky header compress
   A pane whose header pins to the top and folds down after 40px: the subtitle
   collapses, the mark shrinks and a hairline starts reporting progress. */

export const meta = {
  slug: 'sticky-header-compress',
  name: 'Sticky header compress',
  group: 'Scroll & Progress Mechanics',
  blurb: 'A pane whose header pins to the top and folds after 40px — subtitle gone, mark shrunk, hairline reporting progress — then opens again on the way up.',
  hint: 'scroll the pane'
};

const html = `
<div class="gx-shc__stage" data-stage>
  <div class="gx-shc__pane" data-pane>
    <header class="gx-shc__head" data-head>
      <span class="gx-shc__mark" aria-hidden="true">17</span>
      <div class="gx-shc__title">
        <h4>Sticky header</h4>
        <p>Compresses after 40px of scroll</p>
      </div>
      <span class="gx-shc__state" data-read>EXPANDED</span>
      <span class="gx-shc__bar" aria-hidden="true"><i data-bar></i></span>
    </header>
    <div class="gx-shc__content">
      <section><span>01 / FIELD NOTE</span><h5>Pin, then fold</h5><p>The header keeps its place in the flow while everything under it moves, which means the compression can be a change of height rather than a second layer.</p></section>
      <section><span>02 / FIELD NOTE</span><h5>Two heights, one element</h5><p>Padding and type size animate on the same curve, so the fold reads as one movement instead of several. The mark rotates a few degrees for weight.</p></section>
      <section><span>03 / FIELD NOTE</span><h5>A hairline of progress</h5><p>The bar under the header is the only thing that keeps growing. It is drawn from scrollTop over the pane's own range, so it finishes exactly at the bottom.</p></section>
      <section><span>04 / FIELD NOTE</span><h5>Pay the scroll back</h5><p>Scroll up and the header opens again at the same threshold. Nothing latches, nothing needs a second tap to reset.</p></section>
    </div>
  </div>
</div>
`;

const css = `
.gx-shc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:linear-gradient(180deg,#101010 0%,#0D0D0D 60%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-shc *,.gx-shc *::before,.gx-shc *::after{box-sizing:border-box}
.gx-shc__stage{position:absolute;inset:0;padding:20px 18px}
.gx-shc__pane{position:relative;height:100%;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;
  border:1px solid rgba(236,234,227,.12);border-radius:8px;background:#111111}
.gx-shc__pane::-webkit-scrollbar{width:0}
.gx-shc__head{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:16px 14px;
  background:rgba(17,17,17,.94);backdrop-filter:blur(8px);border-bottom:1px solid rgba(236,234,227,.1);
  transition:padding .42s cubic-bezier(.16,1,.3,1),background .3s,border-color .3s}
.gx-shc__mark{display:grid;place-items:center;width:30px;height:30px;flex:none;border:1px solid rgba(236,234,227,.18);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.06em;color:#FF6A3D;
  transition:all .42s cubic-bezier(.16,1,.3,1)}
.gx-shc__title{flex:1;min-width:0}
.gx-shc__title h4{margin:0;font-size:13.5px;font-weight:500;letter-spacing:-.025em;transition:font-size .4s}
.gx-shc__title p{margin:2px 0 0;font-size:9px;line-height:1.3;color:#767771;overflow:hidden;max-height:14px;
  transition:max-height .4s cubic-bezier(.16,1,.3,1),opacity .3s,margin .4s;opacity:1}
.gx-shc__state{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;color:#A9E8C4;flex:none;
  transition:color .3s}
.gx-shc__bar{position:absolute;left:0;right:0;bottom:-1px;height:1px;background:rgba(236,234,227,.08)}
.gx-shc__bar i{display:block;height:1px;width:0;background:#FF6A3D;box-shadow:0 0 8px rgba(255,106,61,.6)}
.gx-shc__content{padding:14px}
.gx-shc__content section{padding:0 0 14px;margin-bottom:14px;border-bottom:1px solid rgba(236,234,227,.07)}
.gx-shc__content section:last-child{border-bottom:0;margin-bottom:0}
.gx-shc__content span{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.16em;color:#5F605B}
.gx-shc__content h5{margin:5px 0 4px;font-size:13px;font-weight:500;letter-spacing:-.02em}
.gx-shc__content p{margin:0;font-size:10.5px;line-height:1.6;color:#8A8B85;max-width:40ch}
.gx-shc.is-compact .gx-shc__head{padding:8px 12px;background:rgba(15,15,15,.97);border-bottom-color:rgba(255,106,61,.32)}
.gx-shc.is-compact .gx-shc__mark{width:22px;height:22px;font-size:7.5px;transform:rotate(-8deg);border-color:rgba(255,106,61,.45)}
.gx-shc.is-compact .gx-shc__title h4{font-size:11.5px}
.gx-shc.is-compact .gx-shc__title p{max-height:0;opacity:0;margin-top:0}
.gx-shc.is-compact .gx-shc__state{color:#FF6A3D}
`;

const twHtml = `
<div class="gx-shc relative h-full min-h-[300px] w-full overflow-hidden bg-[#0D0D0D] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 px-4 py-5">
    <div class="relative h-full overflow-y-auto overflow-x-hidden rounded-lg border border-[rgba(236,234,227,0.12)] bg-[#111111]" data-pane>
      <header class="sticky top-0 z-[2] flex items-center gap-2.5 border-b border-[rgba(236,234,227,0.1)] bg-[rgba(17,17,17,0.94)] px-3.5 py-4 backdrop-blur transition-[padding] duration-500" data-head>
        <span class="grid h-[30px] w-[30px] flex-none place-items-center border border-[rgba(236,234,227,0.18)] font-mono text-[9px] tracking-[0.06em] text-[#FF6A3D] transition-all duration-500" aria-hidden="true">17</span>
        <div class="min-w-0 flex-1">
          <h4 class="m-0 text-[13.5px] font-medium tracking-[-0.025em] transition-[font-size] duration-500">Sticky header</h4>
          <p class="m-0 mt-0.5 overflow-hidden text-[9px] leading-tight text-[#767771] transition-all duration-500" data-sub>Compresses after 40px of scroll</p>
        </div>
        <span class="flex-none font-mono text-[7px] tracking-[0.14em] text-[#A9E8C4] transition-colors" data-read>EXPANDED</span>
        <span class="absolute inset-x-0 -bottom-px h-px bg-[rgba(236,234,227,0.08)]" aria-hidden="true"><i class="block h-px w-0 bg-[#FF6A3D]" data-bar></i></span>
      </header>
      <div class="p-3.5">
        <section class="mb-3.5 border-b border-[rgba(236,234,227,0.07)] pb-3.5"><span class="font-mono text-[6.5px] tracking-[0.16em] text-[#5F605B]">01 / FIELD NOTE</span><h5 class="mb-1 mt-1 text-[13px] font-medium tracking-[-0.02em]">Pin, then fold</h5><p class="m-0 max-w-[40ch] text-[10.5px] leading-relaxed text-[#8A8B85]">The header keeps its place in the flow while everything under it moves, which means the compression can be a change of height rather than a second layer.</p></section>
        <section class="mb-3.5 border-b border-[rgba(236,234,227,0.07)] pb-3.5"><span class="font-mono text-[6.5px] tracking-[0.16em] text-[#5F605B]">02 / FIELD NOTE</span><h5 class="mb-1 mt-1 text-[13px] font-medium tracking-[-0.02em]">Two heights, one element</h5><p class="m-0 max-w-[40ch] text-[10.5px] leading-relaxed text-[#8A8B85]">Padding and type size animate on the same curve, so the fold reads as one movement instead of several. The mark rotates a few degrees for weight.</p></section>
        <section class="mb-3.5 border-b border-[rgba(236,234,227,0.07)] pb-3.5"><span class="font-mono text-[6.5px] tracking-[0.16em] text-[#5F605B]">03 / FIELD NOTE</span><h5 class="mb-1 mt-1 text-[13px] font-medium tracking-[-0.02em]">A hairline of progress</h5><p class="m-0 max-w-[40ch] text-[10.5px] leading-relaxed text-[#8A8B85]">The bar under the header is the only thing that keeps growing. It is drawn from scrollTop over the pane's own range, so it finishes exactly at the bottom.</p></section>
        <section class="mb-0 border-0 pb-0"><span class="font-mono text-[6.5px] tracking-[0.16em] text-[#5F605B]">04 / FIELD NOTE</span><h5 class="mb-1 mt-1 text-[13px] font-medium tracking-[-0.02em]">Pay the scroll back</h5><p class="m-0 max-w-[40ch] text-[10.5px] leading-relaxed text-[#8A8B85]">Scroll up and the header opens again at the same threshold. Nothing latches, nothing needs a second tap to reset.</p></section>
      </div>
    </div>
  </div>
</div>
`;

const twCss = `
.gx-shc [data-pane]{scrollbar-width:none}
.gx-shc [data-pane]::-webkit-scrollbar{width:0}
.gx-shc.is-compact [data-head]{padding:.5rem .75rem;background:rgba(15,15,15,0.97);border-bottom-color:rgba(255,106,61,0.32)}
.gx-shc.is-compact [data-head] > span:first-child{width:22px;height:22px;font-size:7.5px;transform:rotate(-8deg);border-color:rgba(255,106,61,0.45)}
.gx-shc.is-compact [data-head] h4{font-size:11.5px}
.gx-shc.is-compact [data-sub]{max-height:0;opacity:0;margin-top:0}
.gx-shc.is-compact [data-read]{color:#FF6A3D}
`;

function setup(root) {
  const pane = root.querySelector('[data-pane]');
  const bar = root.querySelector('[data-bar]');
  const read = root.querySelector('[data-read]');
  if (!pane) return () => {};
  const ac = new AbortController();

  const paint = () => {
    const compact = pane.scrollTop > 40;
    root.classList.toggle('is-compact', compact);
    const max = Math.max(1, pane.scrollHeight - pane.clientHeight);
    if (bar) bar.style.width = Math.min(100, (pane.scrollTop / max) * 100).toFixed(1) + '%';
    if (read) read.textContent = compact ? 'COMPACT' : 'EXPANDED';
  };

  pane.addEventListener('scroll', paint, { signal: ac.signal, passive: true });
  paint();

  return () => {
    ac.abort();
    root.classList.remove('is-compact');
    if (bar) bar.style.width = '';
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-shc',
  componentName: 'StickyHeaderCompress'
});

export const mount = component.mount;
export const code = component.code;
export default component;
