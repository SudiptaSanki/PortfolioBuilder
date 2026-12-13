import { define } from '../_kit.js';

/* 08 — Sticky plate stack
   Three programme plates live in one scroll well. Each pins to the top of
   the well while the next slides over it, so the set reads as a stack of
   printed sheets. The index follows the sheet on top. */

export const meta = {
  slug: 'sticky-plate-stack',
  name: 'Sticky plate stack',
  group: 'Layout, Grids & Accordions',
  blurb: 'Three programme plates in one scroll well. Each pins while the next slides over it, so the set reads as printed sheets. The index tracks the sheet on top and the rail marks the depth.',
  hint: 'scroll the well'
};

const html = `
<div class="gx-sps__stage" data-stage>
  <div class="gx-sps__meta"><span>PROGRAMME / 08</span><span data-read>PLATE 01 / 03</span></div>
  <div class="gx-sps__scroll" data-scroll tabindex="0" role="region" aria-label="Programme plates, scroll for the next sheet">
    <section class="gx-sps__sec">
      <article class="gx-sps__plate gx-sps__plate--a" data-plate="1">
        <div class="gx-sps__row"><span>01</span><span>KEYNOTE</span></div>
        <h3>Type is a<br />place, not a<br />label.</h3>
        <p>Doors 09:30 · Main hall · 45 min</p>
        <span class="gx-sps__pin">PINNED</span>
      </article>
    </section>
    <section class="gx-sps__sec">
      <article class="gx-sps__plate gx-sps__plate--b" data-plate="2">
        <div class="gx-sps__row"><span>02</span><span>WORKSHOP</span></div>
        <h3>Masks,<br />clips and<br />reveals.</h3>
        <p>11:00 · Studio B · bring a laptop</p>
        <span class="gx-sps__pin">PINNED</span>
      </article>
    </section>
    <section class="gx-sps__sec">
      <article class="gx-sps__plate gx-sps__plate--c" data-plate="3">
        <div class="gx-sps__row"><span>03</span><span>SCREENING</span></div>
        <h3>Canvas<br />weather,<br />after dark.</h3>
        <p>20:30 · Courtyard · 60 min loop</p>
        <span class="gx-sps__pin">PINNED</span>
      </article>
    </section>
  </div>
  <div class="gx-sps__rail" aria-hidden="true"><i data-rail></i></div>
</div>
`;

const css = `
.gx-sps{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:#0B0B0B;container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-sps *,.gx-sps *::before,.gx-sps *::after{box-sizing:border-box}
.gx-sps__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:34px 0 0}
.gx-sps__meta{position:absolute;top:13px;left:18px;right:18px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58;z-index:4}
.gx-sps__meta [data-read]{color:#FF5C39}
.gx-sps__scroll{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;scroll-snap-type:y mandatory;outline:none;
  scrollbar-width:none;-ms-overflow-style:none}
.gx-sps__scroll::-webkit-scrollbar{display:none}
.gx-sps__scroll:focus-visible{box-shadow:inset 0 0 0 1px #FF5C39}
.gx-sps__sec{height:100%;scroll-snap-align:start;position:relative}
.gx-sps__plate{position:sticky;top:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;gap:6px;
  padding:26px 20px 20px;border-top:1px solid rgba(0,0,0,.25);overflow:hidden}
.gx-sps__plate--a{background:#F2EFE9;color:#141414}
.gx-sps__plate--b{background:#FF5C39;color:#1A0A06}
.gx-sps__plate--c{background:#161616;color:#F2EFE9;border-top:1px solid rgba(242,239,233,.18)}
.gx-sps__row{position:absolute;top:12px;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.18em;opacity:.65}
.gx-sps__plate h3{margin:0;font-size:clamp(26px,9.6cqi,52px);font-weight:500;line-height:.98;letter-spacing:-.045em}
.gx-sps__plate p{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.12em;opacity:.7}
.gx-sps__pin{position:absolute;right:20px;bottom:20px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.2em;opacity:.4;border:1px solid currentColor;padding:3px 5px}
.gx-sps__rail{position:absolute;left:0;top:0;bottom:0;width:3px;background:rgba(242,239,233,.08);z-index:3}
.gx-sps__rail i{display:block;width:100%;height:33.4%;background:#C8F065;transition:transform .4s cubic-bezier(.16,1,.3,1)}
@media (max-width:520px){.gx-sps__plate{padding:24px 16px 16px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col overflow-hidden bg-[#0B0B0B] pt-[34px] text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-[18px] top-3 z-[4] flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>PROGRAMME / 08</span><span class="text-[#FF5C39]" data-read>PLATE 01 / 03</span>
  </div>
  <div class="min-h-0 flex-1 snap-y snap-mandatory overflow-y-auto overflow-x-hidden [scrollbar-width:none]" data-scroll tabindex="0" role="region" aria-label="Programme plates, scroll for the next sheet">
    <section class="relative h-full snap-start">
      <article class="sticky top-0 flex h-full flex-col justify-end gap-1.5 overflow-hidden border-t border-black/25 bg-[#F2EFE9] px-5 pb-5 pt-6 text-[#141414]" data-plate="1">
        <div class="absolute inset-x-5 top-3 flex justify-between font-mono text-[8px] tracking-[0.18em] opacity-65"><span>01</span><span>KEYNOTE</span></div>
        <h3 class="m-0 text-[clamp(26px,9.6cqi,52px)] font-medium leading-[0.98] tracking-[-0.045em]">Type is a<br />place, not a<br />label.</h3>
        <p class="m-0 font-mono text-[8.5px] tracking-[0.12em] opacity-70">Doors 09:30 · Main hall · 45 min</p>
        <span class="absolute bottom-5 right-5 border border-current px-1.5 py-0.5 font-mono text-[7.5px] tracking-[0.2em] opacity-40">PINNED</span>
      </article>
    </section>
    <section class="relative h-full snap-start">
      <article class="sticky top-0 flex h-full flex-col justify-end gap-1.5 overflow-hidden border-t border-black/25 bg-[#FF5C39] px-5 pb-5 pt-6 text-[#1A0A06]" data-plate="2">
        <div class="absolute inset-x-5 top-3 flex justify-between font-mono text-[8px] tracking-[0.18em] opacity-65"><span>02</span><span>WORKSHOP</span></div>
        <h3 class="m-0 text-[clamp(26px,9.6cqi,52px)] font-medium leading-[0.98] tracking-[-0.045em]">Masks,<br />clips and<br />reveals.</h3>
        <p class="m-0 font-mono text-[8.5px] tracking-[0.12em] opacity-70">11:00 · Studio B · bring a laptop</p>
        <span class="absolute bottom-5 right-5 border border-current px-1.5 py-0.5 font-mono text-[7.5px] tracking-[0.2em] opacity-40">PINNED</span>
      </article>
    </section>
    <section class="relative h-full snap-start">
      <article class="sticky top-0 flex h-full flex-col justify-end gap-1.5 overflow-hidden border-t border-[rgba(242,239,233,0.18)] bg-[#161616] px-5 pb-5 pt-6 text-[#F2EFE9]" data-plate="3">
        <div class="absolute inset-x-5 top-3 flex justify-between font-mono text-[8px] tracking-[0.18em] opacity-65"><span>03</span><span>SCREENING</span></div>
        <h3 class="m-0 text-[clamp(26px,9.6cqi,52px)] font-medium leading-[0.98] tracking-[-0.045em]">Canvas<br />weather,<br />after dark.</h3>
        <p class="m-0 font-mono text-[8.5px] tracking-[0.12em] opacity-70">20:30 · Courtyard · 60 min loop</p>
        <span class="absolute bottom-5 right-5 border border-current px-1.5 py-0.5 font-mono text-[7.5px] tracking-[0.2em] opacity-40">PINNED</span>
      </article>
    </section>
  </div>
  <div class="absolute inset-y-0 left-0 z-[3] w-[3px] bg-[rgba(242,239,233,0.08)]" aria-hidden="true"><i class="block h-1/3 w-full bg-[#C8F065] transition-transform duration-300" data-rail></i></div>
</div>
`;

const twCss = `
div[data-gx="sticky-plate-stack"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="sticky-plate-stack"] [data-scroll]::-webkit-scrollbar{display:none}
`;

function setup(root) {
  const scroll = root.querySelector('[data-scroll]');
  const read = root.querySelector('[data-read]');
  const rail = root.querySelector('[data-rail]');
  if (!scroll) return () => {};
  const ac = new AbortController();
  let raf = 0;

  const measure = () => {
    raf = 0;
    const step = scroll.clientHeight || 1;
    const index = Math.min(2, Math.max(0, Math.round(scroll.scrollTop / step)));
    read.textContent = 'PLATE 0' + (index + 1) + ' / 03';
    if (rail) rail.style.transform = 'translateY(' + (index * 100) + '%)';
  };

  const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };

  scroll.addEventListener('scroll', onScroll, { signal: ac.signal, passive: true });
  scroll.addEventListener('wheel', () => {}, { signal: ac.signal, passive: true });
  measure();

  // A gentle nudge on first mount so the stack announces itself.
  const hint = setTimeout(() => {
    if (scroll.scrollTop < 4) scroll.scrollTo({ top: scroll.clientHeight * 0.08, behavior: 'smooth' });
    setTimeout(() => { if (scroll.scrollTop < 40) scroll.scrollTo({ top: 0, behavior: 'smooth' }); }, 700);
  }, 900);

  return () => {
    ac.abort();
    clearTimeout(hint);
    if (raf) cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-sps',
  componentName: 'StickyPlateStack'
});

export const mount = component.mount;
export const code = component.code;
export default component;
