import { define } from '../_kit.js';

/* 10 — Masonry filter shuffle
   Eight plates in a true masonry column flow, filtered by kind and
   reshuffled in place. Both motions run through a FLIP pass, so plates
   travel to their new slots instead of blinking there. */

export const meta = {
  slug: 'masonry-filter-shuffle',
  name: 'Masonry filter shuffle',
  group: 'Layout, Grids & Accordions',
  blurb: 'Eight plates in a masonry flow, filtered by kind and reshuffled in place. Both moves run through a FLIP pass so every plate travels to its new slot instead of blinking there.',
  hint: 'filter · shuffle'
};

const cards = [
  ['01', 'Display grotesk', 'type', 'tall'],
  ['02', 'Dune contact sheet', 'image', 'short'],
  ['03', 'Ease family', 'motion', 'mid'],
  ['04', 'Pull quote', 'type', 'mid'],
  ['05', 'Salt flat, 6am', 'image', 'tall'],
  ['06', 'Cursor trail study', 'motion', 'short'],
  ['07', 'Caption pair', 'type', 'short'],
  ['08', 'Rooftop grid', 'image', 'mid']
];

const html = `
<div class="gx-mfs__stage" data-stage>
  <div class="gx-mfs__meta"><span>MASONRY / 10</span><span data-read>SHOWING 08 / 08</span></div>
  <div class="gx-mfs__bar" role="group" aria-label="Filter plates">
    <button class="gx-mfs__chip is-on" type="button" data-filter="all" aria-pressed="true">ALL</button>
    <button class="gx-mfs__chip" type="button" data-filter="type" aria-pressed="false">TYPE</button>
    <button class="gx-mfs__chip" type="button" data-filter="image" aria-pressed="false">IMAGE</button>
    <button class="gx-mfs__chip" type="button" data-filter="motion" aria-pressed="false">MOTION</button>
    <button class="gx-mfs__shuffle" type="button" data-shuffle>SHUFFLE</button>
  </div>
  <div class="gx-mfs__grid" data-grid>
${cards.map(([n, title, kind, size]) => `    <article class="gx-mfs__card gx-mfs__card--${size} gx-mfs__card--${kind}" data-card data-kind="${kind}">
      <span class="gx-mfs__swatch" aria-hidden="true"></span>
      <span class="gx-mfs__kind">${kind}</span>
      <span class="gx-mfs__title">${title}</span>
      <span class="gx-mfs__num">${n}</span>
    </article>`).join('\n')}
  </div>
</div>
`;

const css = `
.gx-mfs{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:#0B0B0B;container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-mfs *,.gx-mfs *::before,.gx-mfs *::after{box-sizing:border-box}
.gx-mfs__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:30px 14px 12px;gap:8px}
.gx-mfs__meta{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;
  letter-spacing:.15em;color:#5D5E58}
.gx-mfs__meta [data-read]{color:#FF5C39;font-variant-numeric:tabular-nums}
.gx-mfs__bar{display:flex;flex-wrap:wrap;gap:4px;align-items:center}
.gx-mfs__chip,.gx-mfs__shuffle{appearance:none;border:1px solid rgba(242,239,233,.16);background:transparent;color:#8A8B84;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;padding:4px 6px;cursor:pointer;transition:.22s}
.gx-mfs__chip:hover,.gx-mfs__shuffle:hover{color:#F2EFE9;border-color:rgba(242,239,233,.4)}
.gx-mfs__chip:focus-visible,.gx-mfs__shuffle:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-mfs__chip.is-on{background:#F2EFE9;border-color:#F2EFE9;color:#0E0E0E}
.gx-mfs__shuffle{margin-left:auto;color:#FF5C39;border-color:rgba(255,92,57,.36)}
.gx-mfs__shuffle:hover{background:#FF5C39;color:#1A0A06;border-color:#FF5C39}
.gx-mfs__grid{flex:1;min-height:0;overflow-y:auto;column-count:2;column-gap:6px;scrollbar-width:none}
.gx-mfs__grid::-webkit-scrollbar{display:none}
.gx-mfs__card{position:relative;break-inside:avoid;display:block;width:100%;margin:0 0 6px;padding:7px;background:#131313;
  border:1px solid rgba(242,239,233,.1);overflow:hidden}
.gx-mfs__card.is-hidden{display:none}
.gx-mfs__swatch{display:block;margin-bottom:6px;background:linear-gradient(135deg,#2A2A28,#111)}
.gx-mfs__card--tall .gx-mfs__swatch{height:64px}
.gx-mfs__card--mid .gx-mfs__swatch{height:40px}
.gx-mfs__card--short .gx-mfs__swatch{height:24px}
.gx-mfs__card--type .gx-mfs__swatch{background:linear-gradient(135deg,#F2EFE9,#B6B1A6)}
.gx-mfs__card--image .gx-mfs__swatch{background:linear-gradient(135deg,#FF5C39,#7C2413)}
.gx-mfs__card--motion .gx-mfs__swatch{background:linear-gradient(135deg,#C8F065,#5E7624)}
.gx-mfs__kind{position:absolute;top:7px;right:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;
  letter-spacing:.16em;color:rgba(14,14,14,.6);background:rgba(242,239,233,.72);padding:1px 3px;text-transform:uppercase}
.gx-mfs__title{display:block;font-size:9.5px;font-weight:500;line-height:1.2;letter-spacing:0}
.gx-mfs__num{display:block;margin-top:2px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.14em;color:#5D5E58}
@media (max-width:520px){.gx-mfs__stage{padding:28px 10px 10px}.gx-mfs__title{font-size:9px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col gap-2 overflow-hidden bg-[#0B0B0B] px-3.5 pb-3 pt-[30px] text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>MASONRY / 10</span><span class="tabular-nums text-[#FF5C39]" data-read>SHOWING 08 / 08</span>
  </div>
  <div class="flex flex-wrap items-center gap-1" role="group" aria-label="Filter plates">
    <button class="border border-[#F2EFE9] bg-[#F2EFE9] px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#0E0E0E]" type="button" data-filter="all" aria-pressed="true">ALL</button>
    <button class="border border-[rgba(242,239,233,0.16)] bg-transparent px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#8A8B84]" type="button" data-filter="type" aria-pressed="false">TYPE</button>
    <button class="border border-[rgba(242,239,233,0.16)] bg-transparent px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#8A8B84]" type="button" data-filter="image" aria-pressed="false">IMAGE</button>
    <button class="border border-[rgba(242,239,233,0.16)] bg-transparent px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#8A8B84]" type="button" data-filter="motion" aria-pressed="false">MOTION</button>
    <button class="ml-auto border border-[rgba(255,92,57,0.36)] bg-transparent px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#FF5C39]" type="button" data-shuffle>SHUFFLE</button>
  </div>
  <div class="min-h-0 flex-1 columns-2 gap-1.5 overflow-y-auto [scrollbar-width:none]" data-grid>
${cards.map(([n, title, kind, size]) => `    <article class="relative mb-1.5 block w-full break-inside-avoid overflow-hidden border border-[rgba(242,239,233,0.1)] bg-[#131313] p-1.5" data-card data-kind="${kind}">
      <span class="mb-1.5 block bg-[linear-gradient(135deg,#2A2A28,#111)] ${size === 'tall' ? 'h-16' : size === 'mid' ? 'h-10' : 'h-6'}" aria-hidden="true"></span>
      <span class="absolute right-1.5 top-1.5 bg-[rgba(242,239,233,0.72)] px-0.5 py-px font-mono text-[6.5px] uppercase tracking-[0.16em] text-[rgba(14,14,14,0.6)]">${kind}</span>
      <span class="block text-[9.5px] font-medium leading-[1.2]">${title}</span>
      <span class="mt-0.5 block font-mono text-[7px] tracking-[0.14em] text-[#5D5E58]">${n}</span>
    </article>`).join('\n')}
  </div>
</div>
`;

const twCss = `
div[data-gx="masonry-filter-shuffle"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="masonry-filter-shuffle"] [data-card].is-hidden{display:none}
div[data-gx="masonry-filter-shuffle"] [data-grid]::-webkit-scrollbar{display:none}
`;

function setup(root) {
  const grid = root.querySelector('[data-grid]');
  const read = root.querySelector('[data-read]');
  const chips = Array.from(root.querySelectorAll('[data-filter]'));
  const shuffle = root.querySelector('[data-shuffle]');
  const cards = Array.from(root.querySelectorAll('[data-card]'));
  if (!grid) return () => {};
  const ac = new AbortController();
  let filter = 'all';

  const visible = () => cards.filter((card) => !card.classList.contains('is-hidden'));

  const flipAround = (mutate) => {
    const before = new Map();
    cards.forEach((card) => { if (!card.classList.contains('is-hidden')) before.set(card, card.getBoundingClientRect()); });
    mutate();
    cards.forEach((card) => {
      if (card.classList.contains('is-hidden')) return;
      const from = before.get(card);
      if (!from) return;
      const to = card.getBoundingClientRect();
      const dx = from.left - to.left;
      const dy = from.top - to.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      card.style.transition = 'none';
      card.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
      card.style.zIndex = '2';
      requestAnimationFrame(() => {
        card.style.transition = 'transform .46s cubic-bezier(.16,1,.3,1)';
        card.style.transform = '';
        setTimeout(() => { card.style.zIndex = ''; }, 480);
      });
    });
  };

  const apply = (kind) => {
    filter = kind;
    chips.forEach((chip) => {
      const on = chip.dataset.filter === kind;
      chip.classList.toggle('is-on', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    flipAround(() => {
      cards.forEach((card) => {
        const show = kind === 'all' || card.dataset.kind === kind;
        card.classList.toggle('is-hidden', !show);
      });
    });
    const count = visible().length;
    read.textContent = 'SHOWING 0' + (count < 10 ? count : '') + ' / 08';
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => apply(chip.dataset.filter), { signal: ac.signal });
  });

  if (shuffle) {
    shuffle.addEventListener('click', () => {
      const order = visible();
      if (order.length < 2) return;
      const rotated = order.slice(1).concat(order.slice(0, 1));
      flipAround(() => {
        rotated.forEach((card) => grid.appendChild(card));
      });
    }, { signal: ac.signal });
  }

  return () => { ac.abort(); };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-mfs',
  componentName: 'MasonryFilterShuffle'
});

export const mount = component.mount;
export const code = component.code;
export default component;
