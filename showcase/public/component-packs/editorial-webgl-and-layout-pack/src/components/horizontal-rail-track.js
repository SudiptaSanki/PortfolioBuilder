import { define } from '../_kit.js';

/* 09 — Horizontal rail track
   A snap rail of six plates, moved by drag, wheel, buttons or arrow keys.
   The index derives from scroll position, so every input route agrees on
   which card is leading. */

export const meta = {
  slug: 'horizontal-rail-track',
  name: 'Horizontal rail track',
  group: 'Layout, Grids & Accordions',
  blurb: 'Six plates on a snapping horizontal rail. Drag it, wheel it, or step it with the arrows and keys; the index reads the leading card and the track bar fills as you travel.',
  hint: 'drag · wheel · arrows'
};

const cards = [
  ['01', 'SPREAD', 'A four-page opener', 'linear-gradient(135deg,#FF5C39,#B8321A)'],
  ['02', 'GRID', 'A modular index', 'linear-gradient(135deg,#F2EFE9,#B9B4A9)'],
  ['03', 'PLATE', 'A full-bleed crop', 'linear-gradient(135deg,#2A2A28,#101010)'],
  ['04', 'NOTE', 'A margin essay', 'linear-gradient(135deg,#C8F065,#6E8A2C)'],
  ['05', 'FOLD', 'A gatefold map', 'linear-gradient(135deg,#1F2A2C,#0E1416)'],
  ['06', 'COLOPHON', 'The credit line', 'linear-gradient(135deg,#3A2A24,#161010)']
];

const html = `
<div class="gx-hrt__stage" data-stage>
  <div class="gx-hrt__meta"><span>RAIL / 09</span><span data-read>CARD 01 / 06</span></div>
  <div class="gx-hrt__rail" data-rail tabindex="0" role="region" aria-label="Horizontal plate rail">
${cards.map(([n, name, copy, bg]) => `    <article class="gx-hrt__card" data-card>
      <span class="gx-hrt__num">${n}</span>
      <span class="gx-hrt__plate gx-hrt__plate--${n}" aria-hidden="true"></span>
      <span class="gx-hrt__name">${name}</span>
      <span class="gx-hrt__copy">${copy}</span>
    </article>`).join('\n')}
  </div>
  <div class="gx-hrt__foot">
    <button class="gx-hrt__btn" type="button" data-prev aria-label="Previous card">&#8592;</button>
    <span class="gx-hrt__track" aria-hidden="true"><i data-fill></i></span>
    <button class="gx-hrt__btn" type="button" data-next aria-label="Next card">&#8594;</button>
  </div>
</div>
`;

const css = `
.gx-hrt{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:#0B0B0B;container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-hrt *,.gx-hrt *::before,.gx-hrt *::after{box-sizing:border-box}
.gx-hrt__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:34px 0 40px}
.gx-hrt__meta{position:absolute;top:13px;left:18px;right:18px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58;z-index:2}
.gx-hrt__meta [data-read]{color:#C8F065;font-variant-numeric:tabular-nums}
.gx-hrt__rail{flex:1;min-height:0;display:flex;gap:8px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;
  scrollbar-width:none;-ms-overflow-style:none;padding:0 18px;cursor:grab;outline:none;touch-action:pan-x}
.gx-hrt__rail::-webkit-scrollbar{display:none}
.gx-hrt__rail.is-drag{cursor:grabbing;scroll-snap-type:none}
.gx-hrt__rail:focus-visible{box-shadow:inset 0 0 0 1px #FF5C39}
.gx-hrt__card{position:relative;flex:0 0 52%;scroll-snap-align:start;display:flex;flex-direction:column;justify-content:flex-end;
  gap:2px;padding:10px;border:1px solid rgba(242,239,233,.12);overflow:hidden;background:#121212}
.gx-hrt__card:nth-child(1) .gx-hrt__plate--01{background:linear-gradient(135deg,#FF5C39,#8F2614)}
.gx-hrt__card:nth-child(2) .gx-hrt__plate--02{background:linear-gradient(135deg,#F2EFE9,#A9A49A)}
.gx-hrt__card:nth-child(3) .gx-hrt__plate--03{background:linear-gradient(135deg,#2C2C29,#0D0D0D)}
.gx-hrt__card:nth-child(4) .gx-hrt__plate--04{background:linear-gradient(135deg,#C8F065,#5E7624)}
.gx-hrt__card:nth-child(5) .gx-hrt__plate--05{background:linear-gradient(135deg,#22302F,#0B1112)}
.gx-hrt__card:nth-child(6) .gx-hrt__plate--06{background:linear-gradient(135deg,#3E2C25,#140E0C)}
.gx-hrt__plate{position:absolute;inset:0;opacity:.4;transition:opacity .4s,transform .6s cubic-bezier(.16,1,.3,1)}
.gx-hrt__card:hover .gx-hrt__plate{opacity:.62;transform:scale(1.03)}
.gx-hrt__plate:after{content:"";position:absolute;inset:0;
  background-image:repeating-linear-gradient(90deg,rgba(0,0,0,.22) 0 1px,transparent 1px 14px);mix-blend-mode:multiply}
.gx-hrt__num{position:relative;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.16em;color:rgba(242,239,233,.7)}
.gx-hrt__name{position:relative;font-size:clamp(13px,3.4cqi,18px);font-weight:500;letter-spacing:-.02em;
  text-shadow:0 1px 12px rgba(0,0,0,.5)}
.gx-hrt__copy{position:relative;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;
  color:rgba(242,239,233,.66)}
.gx-hrt__foot{position:absolute;left:18px;right:18px;bottom:12px;display:flex;align-items:center;gap:8px}
.gx-hrt__btn{appearance:none;border:1px solid rgba(242,239,233,.18);background:transparent;color:#B7B6B0;width:26px;height:24px;
  font-size:11px;line-height:1;cursor:pointer;transition:.22s}
.gx-hrt__btn:hover{background:#F2EFE9;color:#0E0E0E;border-color:#F2EFE9}
.gx-hrt__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-hrt__track{position:relative;flex:1;height:2px;background:rgba(242,239,233,.14)}
.gx-hrt__track i{position:absolute;left:0;top:0;bottom:0;width:33%;background:#FF5C39;transition:width .2s linear}
@media (max-width:520px){.gx-hrt__card{flex-basis:64%}.gx-hrt__rail{padding:0 14px}.gx-hrt__foot{left:14px;right:14px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col overflow-hidden bg-[#0B0B0B] pb-10 pt-[34px] text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-[18px] top-3 z-[2] flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>RAIL / 09</span><span class="tabular-nums text-[#C8F065]" data-read>CARD 01 / 06</span>
  </div>
  <div class="flex min-h-0 flex-1 cursor-grab snap-x snap-mandatory gap-2 overflow-x-auto overflow-y-hidden px-[18px] [scrollbar-width:none] [touch-action:pan-x]" data-rail tabindex="0" role="region" aria-label="Horizontal plate rail">
${cards.map(([n, name, copy]) => `    <article class="relative flex min-w-0 flex-[0_0_52%] snap-start flex-col justify-end gap-0.5 overflow-hidden border border-[rgba(242,239,233,0.12)] bg-[#121212] p-2.5" data-card>
      <span class="absolute inset-0 bg-[linear-gradient(135deg,#2C2C29,#0D0D0D)] opacity-40 transition-opacity duration-300 hover:opacity-60" aria-hidden="true"></span>
      <span class="relative font-mono text-[7.5px] tracking-[0.16em] text-[rgba(242,239,233,0.7)]">${n}</span>
      <span class="relative text-[clamp(13px,3.4cqi,18px)] font-medium tracking-[-0.02em] [text-shadow:0_1px_12px_rgba(0,0,0,0.5)]">${name}</span>
      <span class="relative font-mono text-[8px] tracking-[0.1em] text-[rgba(242,239,233,0.66)]">${copy}</span>
    </article>`).join('\n')}
  </div>
  <div class="absolute inset-x-[18px] bottom-3 flex items-center gap-2">
    <button class="h-6 w-[26px] border border-[rgba(242,239,233,0.18)] bg-transparent text-[11px] text-[#B7B6B0] transition hover:bg-[#F2EFE9] hover:text-[#0E0E0E]" type="button" data-prev aria-label="Previous card">&#8592;</button>
    <span class="relative h-0.5 flex-1 bg-[rgba(242,239,233,0.14)]" aria-hidden="true"><i class="absolute inset-y-0 left-0 w-1/3 bg-[#FF5C39] transition-[width] duration-200" data-fill></i></span>
    <button class="h-6 w-[26px] border border-[rgba(242,239,233,0.18)] bg-transparent text-[11px] text-[#B7B6B0] transition hover:bg-[#F2EFE9] hover:text-[#0E0E0E]" type="button" data-next aria-label="Next card">&#8594;</button>
  </div>
</div>
`;

const twCss = `
div[data-gx="horizontal-rail-track"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="horizontal-rail-track"] [data-rail]::-webkit-scrollbar{display:none}
div[data-gx="horizontal-rail-track"] [data-rail].is-drag{cursor:grabbing;scroll-snap-type:none}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const rail = root.querySelector('[data-rail]');
  const read = root.querySelector('[data-read]');
  const fill = root.querySelector('[data-fill]');
  const prev = root.querySelector('[data-prev]');
  const next = root.querySelector('[data-next]');
  if (!rail) return () => {};
  const ac = new AbortController();
  let dragging = false;
  let startX = 0;
  let startScroll = 0;
  let raf = 0;

  const step = () => {
    const card = rail.querySelector('[data-card]');
    return card ? card.getBoundingClientRect().width + 8 : rail.clientWidth * 0.5;
  };

  const measure = () => {
    raf = 0;
    const unit = step() || 1;
    const index = Math.min(5, Math.max(0, Math.round(rail.scrollLeft / unit)));
    read.textContent = 'CARD 0' + (index + 1) + ' / 06';
    const max = rail.scrollWidth - rail.clientWidth;
    const ratio = max > 0 ? rail.scrollLeft / max : 0;
    fill.style.width = (18 + ratio * 82).toFixed(1) + '%';
  };

  const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };

  const go = (direction) => {
    rail.scrollTo({ left: rail.scrollLeft + direction * step(), behavior: 'smooth' });
  };

  rail.addEventListener('scroll', onScroll, { signal: ac.signal, passive: true });
  prev.addEventListener('click', () => go(-1), { signal: ac.signal });
  next.addEventListener('click', () => go(1), { signal: ac.signal });

  rail.addEventListener('pointerdown', (event) => {
    dragging = true;
    startX = event.clientX;
    startScroll = rail.scrollLeft;
    rail.classList.add('is-drag');
    try { rail.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
  }, { signal: ac.signal });

  rail.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    rail.scrollLeft = startScroll - (event.clientX - startX);
  }, { signal: ac.signal });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    rail.classList.remove('is-drag');
  };
  rail.addEventListener('pointerup', endDrag, { signal: ac.signal });
  rail.addEventListener('pointercancel', endDrag, { signal: ac.signal });
  rail.addEventListener('pointerleave', endDrag, { signal: ac.signal });

  rail.addEventListener('wheel', (event) => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    event.preventDefault();
    rail.scrollLeft += event.deltaY;
  }, { signal: ac.signal, passive: false });

  rail.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); go(1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1); }
  }, { signal: ac.signal });

  measure();

  return () => {
    ac.abort();
    if (raf) cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-hrt',
  componentName: 'HorizontalRailTrack'
});

export const mount = component.mount;
export const code = component.code;
export default component;
