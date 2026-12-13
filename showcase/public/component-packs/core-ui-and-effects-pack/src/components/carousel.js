import { define } from '../_kit.js';

/* 13 — Carousel
   A snap-scrolling deck with arrows, dots, pointer drag and arrow-key
   paging. The index is read back from the scroll position, not kept
   in a parallel variable that can drift. */

export const meta = {
  slug: 'carousel',
  name: 'Carousel',
  group: 'Controls & Feedback',
  blurb: 'A snap deck you can drag, page with arrows or jump through with the dots. The counter follows the real scroll position.',
  hint: 'drag a card, then press the arrows'
};

const slides = [
  ['01', 'Kerning pass', 'Eight spreads, two weights.'],
  ['02', 'Riso plates', 'Three colours, one pass.'],
  ['03', 'Imposition', 'Ninety-six pages, sixteen up.'],
  ['04', 'Proof set', 'Four copies for the table.'],
  ['05', 'Binding test', 'Section-sewn, 120 gsm.']
];

const html = `
<div class="gx-cr__stage" data-stage>
  <div class="gx-cr__bar">
    <span class="gx-cr__brand">PROOF DECK</span>
    <span class="gx-cr__read" data-read>SLIDE 1 / 5</span>
  </div>

  <div class="gx-cr__viewport" data-viewport>
    <div class="gx-cr__track" data-track tabindex="0" role="region" aria-label="Proof deck">
${slides.map(([num, title, note]) => `      <article class="gx-cr__card" data-card>
        <span class="gx-cr__num">${num}</span>
        <span class="gx-cr__water" aria-hidden="true">${num}</span>
        <span class="gx-cr__title">${title}</span>
        <span class="gx-cr__note">${note}</span>
      </article>`).join('\n')}
    </div>
  </div>

  <div class="gx-cr__ctrl">
    <button class="gx-cr__arrow" type="button" data-prev aria-label="Previous slide">←</button>
    <div class="gx-cr__dots" data-dots>
${slides.map((s, i) => `      <button class="gx-cr__dot${i === 0 ? ' is-on' : ''}" type="button" data-dot="${i}" aria-label="Go to slide ${i + 1}"></button>`).join('\n')}
    </div>
    <button class="gx-cr__arrow" type="button" data-next aria-label="Next slide">→</button>
  </div>
</div>
`;

const css = `
.gx-cr{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-cr *,.gx-cr *::before,.gx-cr *::after{box-sizing:border-box}
.gx-cr__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-cr__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-cr__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-cr__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#9E8CFF}
.gx-cr__viewport{flex:1;min-height:0;overflow:hidden;padding:14px 14px 0}
.gx-cr__track{display:flex;gap:9px;height:100%;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;
  scrollbar-width:none;cursor:grab;padding-bottom:2px}
.gx-cr__track::-webkit-scrollbar{display:none}
.gx-cr__track:active{cursor:grabbing}
.gx-cr__track:focus-visible{outline:1px solid #9E8CFF;outline-offset:2px}
.gx-cr__card{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always;min-width:0;height:100%;
  display:flex;flex-direction:column;justify-content:flex-end;gap:3px;padding:12px;position:relative;
  border:1px solid rgba(226,238,250,.12);border-radius:3px;overflow:hidden;
  background:linear-gradient(155deg,#1A2130,#10161D 58%,#0E1319)}
.gx-cr__card:nth-child(2){background:linear-gradient(155deg,#1B2433,#121924 58%,#0E1319)}
.gx-cr__card:nth-child(3){background:linear-gradient(155deg,#182630,#101820 58%,#0E1319)}
.gx-cr__card:nth-child(4){background:linear-gradient(155deg,#221E30,#141020 58%,#0E1319)}
.gx-cr__card:nth-child(5){background:linear-gradient(155deg,#1C2630,#0F151C 58%,#0E1319)}
.gx-cr__card:before{content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(120px 120px at 76% 18%,rgba(158,140,255,.28),transparent 70%)}
.gx-cr__num{position:absolute;top:10px;left:12px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.14em;color:#9E8CFF}
.gx-cr__water{position:absolute;right:8px;top:50%;transform:translateY(-50%);font-size:72px;line-height:.8;
  letter-spacing:-.07em;font-weight:600;color:transparent;-webkit-text-stroke:1px rgba(158,140,255,.2);
  pointer-events:none}
.gx-cr__title{font-size:16px;letter-spacing:-.03em;line-height:1.1;font-weight:500}
.gx-cr__note{font-size:10px;color:#8593A3;line-height:1.45}
.gx-cr__ctrl{display:flex;align-items:center;gap:10px;padding:11px 14px 13px}
.gx-cr__arrow{appearance:none;width:26px;height:26px;display:grid;place-items:center;flex:none;
  border:1px solid rgba(226,238,250,.18);background:transparent;color:#C6D1DC;border-radius:2px;cursor:pointer;
  font-size:12px;transition:border-color .2s,color .2s}
.gx-cr__arrow:hover{border-color:rgba(158,140,255,.7);color:#C9BFFF}
.gx-cr__arrow:disabled{opacity:.3;cursor:not-allowed}
.gx-cr__dots{display:flex;align-items:center;gap:5px;margin:0 auto}
.gx-cr__dot{appearance:none;width:5px;height:5px;padding:0;border:0;border-radius:50%;background:#2E3A47;
  cursor:pointer;transition:width .3s,background .3s}
.gx-cr__dot.is-on{width:16px;border-radius:3px;background:#9E8CFF}
.gx-cr__water{position:absolute;right:8px;top:50%;transform:translateY(-50%);font-size:72px;line-height:.8;letter-spacing:-0.07em;font-weight:600;color:transparent;-webkit-text-stroke:1px rgba(158,140,255,0.2);pointer-events:none}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">PROOF DECK</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#9E8CFF]" data-read>SLIDE 1 / 5</span>
  </div>
  <div class="min-h-0 flex-1 overflow-hidden px-3.5 pt-3.5">
    <div class="gx-cr__track flex h-full cursor-grab gap-2 overflow-x-auto overflow-y-hidden pb-0.5" data-track tabindex="0" role="region" aria-label="Proof deck">
${slides.map(([num, title, note], i) => `      <article class="gx-cr__card relative flex h-full min-w-0 flex-[0_0_100%] flex-col justify-end gap-1 overflow-hidden rounded-sm border border-[rgba(226,238,250,0.12)] bg-gradient-to-br from-[#1A2130] via-[#10161D] to-[#0E1319] p-3${i % 2 ? ' gx-cr__alt' : ''}" data-card>
        <span class="absolute left-3 top-2.5 font-mono text-[8px] tracking-[0.14em] text-[#9E8CFF]">${num}</span>
        <span class="gx-cr__water" aria-hidden="true">${num}</span>
        <span class="text-base font-medium leading-tight tracking-[-0.03em]">${title}</span>
        <span class="text-[10px] leading-snug text-[#8593A3]">${note}</span>
      </article>`).join('\n')}
    </div>
  </div>
  <div class="flex items-center gap-2.5 px-3.5 pb-3 pt-2.5">
    <button class="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-sm border border-[rgba(226,238,250,0.18)] text-xs text-[#C6D1DC] hover:border-[rgba(158,140,255,0.7)]" type="button" data-prev aria-label="Previous slide">←</button>
    <div class="mx-auto flex items-center gap-1" data-dots>
${slides.map((s, i) => `      <button class="gx-cr__dot${i === 0 ? ' is-on' : ''}" type="button" data-dot="${i}" aria-label="Go to slide ${i + 1}"></button>`).join('\n')}
    </div>
    <button class="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-sm border border-[rgba(226,238,250,0.18)] text-xs text-[#C6D1DC] hover:border-[rgba(158,140,255,0.7)]" type="button" data-next aria-label="Next slide">→</button>
  </div>
</div>
`;

const twCss = `
div[data-gx="carousel"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-cr__track{scroll-snap-type:x mandatory;scrollbar-width:none}
.gx-cr__track::-webkit-scrollbar{display:none}
.gx-cr__card{scroll-snap-align:start;scroll-snap-stop:always}
.gx-cr__card:before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(120px 120px at 76% 18%,rgba(158,140,255,0.28),transparent 70%)}
.gx-cr__card.gx-cr__alt{background:linear-gradient(155deg,#221E30,#141020 58%,#0E1319)}
.gx-cr__dot{width:5px;height:5px;padding:0;border:0;border-radius:50%;background:#2E3A47;transition:width .3s,background .3s}
.gx-cr__dot.is-on{width:16px;border-radius:3px;background:#9E8CFF}
.gx-cr__water{position:absolute;right:8px;top:50%;transform:translateY(-50%);font-size:72px;line-height:.8;letter-spacing:-0.07em;font-weight:600;color:transparent;-webkit-text-stroke:1px rgba(158,140,255,0.2);pointer-events:none}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const track = root.querySelector('[data-track]');
  const read = root.querySelector('[data-read]');
  const viewport = root.querySelector('[data-viewport]');
  const dots = Array.from(root.querySelectorAll('[data-dot]'));
  const prev = root.querySelector('[data-prev]');
  const next = root.querySelector('[data-next]');
  const ac = new AbortController();
  const signal = ac.signal;
  let index = 0;
  let raf = 0;

  const step = () => {
    const card = track.querySelector('[data-card]');
    if (!card) return track.clientWidth;
    const gap = parseFloat(getComputedStyle(track).columnGap || '9') || 9;
    return card.getBoundingClientRect().width + gap;
  };

  function paint(nextIndex) {
    index = Math.max(0, Math.min(dots.length - 1, nextIndex));
    dots.forEach((dot, i) => dot.classList.toggle('is-on', i === index));
    prev.disabled = index === 0;
    next.disabled = index === dots.length - 1;
    read.textContent = 'SLIDE ' + (index + 1) + ' / ' + dots.length;
    stage.dataset.index = String(index + 1);
  }

  function goTo(target, smooth) {
    paint(target);
    track.scrollTo({ left: index * step(), behavior: smooth === false ? 'auto' : 'smooth' });
  }

  next.addEventListener('click', () => goTo(index + 1), { signal });
  prev.addEventListener('click', () => goTo(index - 1), { signal });
  dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i), { signal }));

  track.addEventListener('scroll', () => {
    window.cancelAnimationFrame(raf);
    raf = window.requestAnimationFrame(() => {
      const width = step();
      if (!width) return;
      const i = Math.round(track.scrollLeft / width);
      if (i !== index) paint(i);
    });
  }, { signal, passive: true });

  track.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); goTo(index + 1); }
    else if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(index - 1); }
    else if (event.key === 'Home') { event.preventDefault(); goTo(0); }
    else if (event.key === 'End') { event.preventDefault(); goTo(dots.length - 1); }
  }, { signal });

  let dragging = false;
  let startX = 0;
  let startLeft = 0;
  let moved = 0;

  track.addEventListener('pointerdown', (event) => {
    dragging = true;
    startX = event.clientX;
    startLeft = track.scrollLeft;
    moved = 0;
  }, { signal });

  document.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const dx = event.clientX - startX;
    moved = Math.abs(dx);
    track.scrollLeft = startLeft - dx;
  }, { signal });

  document.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    if (moved > 6) goTo(Math.round(track.scrollLeft / step()), true);
    else goTo(index, true);
  }, { signal });

  paint(0);
  return () => {
    ac.abort();
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-cr',
  componentName: 'Carousel'
});

export const mount = component.mount;
export const code = component.code;
export default component;
