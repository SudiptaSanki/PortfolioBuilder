import { define } from '../_kit.js';

/* 09 — Horizontal story strip
   A pinned horizontal track of story panels: snap points, drag-to-scroll,
   wheel translated to the x axis, arrow buttons and a progress rail. */

export const meta = {
  slug: 'horizontal-story-strip',
  name: 'Horizontal story strip',
  group: 'Scroll & Motion',
  blurb: 'A pinned horizontal track of story panels with snap points, drag and wheel-to-x scrolling, arrows and a progress rail.',
  hint: 'drag sideways or use the arrows'
};

const PANELS = [
  { n: '01', t: 'The river stage', d: 'Open air, low fog, brass at dusk.', tone: 'pink' },
  { n: '02', t: 'The kiln yard', d: 'Bass in the floor until ten.', tone: 'lime' },
  { n: '03', t: 'The attic', d: 'Acoustic, close, last train friendly.', tone: 'violet' },
  { n: '04', t: 'The market', d: 'Twelve kitchens, one queue.', tone: 'cyan' },
  { n: '05', t: 'The dark room', d: 'Film, flash-free, 40 seats.', tone: 'amber' },
  { n: '06', t: 'The encore', d: 'One song more, every night.', tone: 'coral' }
];

const panels = PANELS.map(
  (p) => `    <article class="fx-st__panel fx-st__panel--${p.tone}">
      <span class="fx-st__art" aria-hidden="true"></span>
      <div class="fx-st__body">
        <p class="fx-st__num">${p.n}</p>
        <h3 class="fx-st__name">${p.t}</h3>
        <p class="fx-st__copy">${p.d}</p>
      </div>
    </article>`
).join('\n');

const html = `
<div class="fx-st">
  <div class="fx-st__head">
    <span class="fx-st__kicker">SIX PLACES</span>
    <span class="fx-st__count" data-index>01 / 06</span>
  </div>

  <div class="fx-st__track" data-track tabindex="0" aria-label="Story panels, scroll sideways">
${panels}
  </div>

  <div class="fx-st__foot">
    <div class="fx-st__rail"><span class="fx-st__fill" data-fill></span></div>
    <div class="fx-st__arrows">
      <button class="fx-st__arrow" type="button" data-prev aria-label="Previous panel">←</button>
      <button class="fx-st__arrow" type="button" data-next aria-label="Next panel">→</button>
    </div>
  </div>
</div>
`;

const css = `
.fx-st{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column}
.fx-st *,.fx-st *::before,.fx-st *::after{box-sizing:border-box}
.fx-st__head{display:flex;justify-content:space-between;align-items:baseline;padding:14px 20px 10px}
.fx-st__kicker{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.26em;color:#EC4899}
.fx-st__count{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#8492A2}
.fx-st__track{display:flex;gap:12px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;
  padding:0 20px 4px;flex:1;cursor:grab;scrollbar-width:none;outline:none;touch-action:pan-x;
  align-items:stretch}
.fx-st__track::-webkit-scrollbar{display:none}
.fx-st__track:focus-visible{outline:2px solid #C8FF00;outline-offset:-4px}
.fx-st__track.is-drag{cursor:grabbing;scroll-snap-type:none}
.fx-st__panel{position:relative;flex:0 0 76%;scroll-snap-align:center;border-radius:14px;
  overflow:hidden;border:1px solid rgba(233,239,246,.14);background:#141B24;
  display:flex;align-items:flex-end;padding:16px;min-height:190px}
.fx-st__art{position:absolute;inset:0;opacity:.9}
.fx-st__panel--pink .fx-st__art{background:
  radial-gradient(circle at 70% 20%,rgba(236,72,153,.55),transparent 55%),
  repeating-linear-gradient(115deg,rgba(236,72,153,.18) 0 2px,transparent 2px 16px),#1A0A14}
.fx-st__panel--lime .fx-st__art{background:
  radial-gradient(circle at 30% 30%,rgba(200,255,0,.4),transparent 52%),
  repeating-linear-gradient(0deg,rgba(200,255,0,.12) 0 2px,transparent 2px 14px),#121A06}
.fx-st__panel--violet .fx-st__art{background:
  radial-gradient(circle at 60% 70%,rgba(139,108,255,.55),transparent 55%),
  repeating-linear-gradient(45deg,rgba(139,108,255,.16) 0 1px,transparent 1px 12px),#150F2A}
.fx-st__panel--cyan .fx-st__art{background:
  radial-gradient(circle at 40% 20%,rgba(55,230,210,.42),transparent 55%),
  repeating-linear-gradient(90deg,rgba(55,230,210,.14) 0 2px,transparent 2px 18px),#061C1B}
.fx-st__panel--amber .fx-st__art{background:
  radial-gradient(circle at 70% 60%,rgba(255,179,71,.45),transparent 55%),
  repeating-linear-gradient(160deg,rgba(255,179,71,.14) 0 2px,transparent 2px 15px),#241605}
.fx-st__panel--coral .fx-st__art{background:
  radial-gradient(circle at 30% 60%,rgba(255,107,107,.5),transparent 55%),
  repeating-linear-gradient(20deg,rgba(255,107,107,.16) 0 2px,transparent 2px 14px),#250C0E}
.fx-st__body{position:relative;z-index:1}
.fx-st__num{margin:0 0 6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.18em;color:#C8FF00}
.fx-st__name{margin:0 0 4px;font-size:20px;line-height:1;letter-spacing:-.035em;font-weight:500}
.fx-st__copy{margin:0;font-size:10.5px;line-height:1.5;color:#B3C0CF;max-width:210px}
.fx-st__foot{display:flex;align-items:center;gap:12px;padding:12px 20px 16px}
.fx-st__rail{flex:1;height:2px;background:rgba(233,239,246,.14);overflow:hidden}
.fx-st__fill{display:block;height:100%;width:0;background:#C8FF00;transition:width .1s linear}
.fx-st__arrows{display:flex;gap:6px}
.fx-st__arrow{appearance:none;width:26px;height:26px;border-radius:50%;cursor:pointer;
  border:1px solid rgba(233,239,246,.22);background:transparent;color:#C7D3E0;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:12px;line-height:1;
  display:grid;place-items:center;transition:border-color .2s,color .2s}
.fx-st__arrow:hover{border-color:#C8FF00;color:#C8FF00}
.fx-st__arrow:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.fx-st__fill{transition:none}}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0D1117] text-[#E9EFF6] font-sans">
  <div class="flex items-baseline justify-between px-5 pb-2.5 pt-3.5">
    <span class="font-mono text-[8px] tracking-[0.26em] text-[#EC4899]">SIX PLACES</span>
    <span class="font-mono text-[8px] tracking-[0.14em] text-[#8492A2]" data-index>01 / 06</span>
  </div>

  <div class="fx-st__track flex flex-1 cursor-grab items-stretch gap-3 overflow-x-auto overflow-y-hidden px-5 pb-1 outline-none [scroll-snap-type:x_mandatory] [scrollbar-width:none] [touch-action:pan-x]" data-track tabindex="0" aria-label="Story panels, scroll sideways">
${panels}
  </div>

  <div class="flex items-center gap-3 px-5 pb-4 pt-3">
    <div class="h-0.5 flex-1 overflow-hidden bg-[rgba(233,239,246,0.14)]"><span class="fx-st__fill block h-full w-0 bg-[#C8FF00]" data-fill></span></div>
    <div class="flex gap-1.5">
      <button class="grid h-[26px] w-[26px] cursor-pointer place-items-center rounded-full border border-[rgba(233,239,246,0.22)] bg-transparent font-mono text-[12px] leading-none text-[#C7D3E0] hover:border-[#C8FF00] hover:text-[#C8FF00]" type="button" data-prev aria-label="Previous panel">←</button>
      <button class="grid h-[26px] w-[26px] cursor-pointer place-items-center rounded-full border border-[rgba(233,239,246,0.22)] bg-transparent font-mono text-[12px] leading-none text-[#C7D3E0] hover:border-[#C8FF00] hover:text-[#C8FF00]" type="button" data-next aria-label="Next panel">→</button>
    </div>
  </div>
</div>
`;

const twCss = `
.fx-st__track{scrollbar-width:none}
.fx-st__track::-webkit-scrollbar{display:none}
.fx-st__track:focus-visible{outline:2px solid #C8FF00;outline-offset:-4px}
.fx-st__track.is-drag{cursor:grabbing;scroll-snap-type:none}
.fx-st__panel{position:relative;flex:0 0 76%;scroll-snap-align:center;border-radius:14px;overflow:hidden;border:1px solid rgba(233,239,246,0.14);background:#141B24;display:flex;align-items:flex-end;padding:16px;min-height:190px}
.fx-st__art{position:absolute;inset:0;opacity:.9}
.fx-st__panel--pink .fx-st__art{background:radial-gradient(circle at 70% 20%,rgba(236,72,153,0.55),transparent 55%),repeating-linear-gradient(115deg,rgba(236,72,153,0.18) 0 2px,transparent 2px 16px),#1A0A14}
.fx-st__panel--lime .fx-st__art{background:radial-gradient(circle at 30% 30%,rgba(200,255,0,0.4),transparent 52%),repeating-linear-gradient(0deg,rgba(200,255,0,0.12) 0 2px,transparent 2px 14px),#121A06}
.fx-st__panel--violet .fx-st__art{background:radial-gradient(circle at 60% 70%,rgba(139,108,255,0.55),transparent 55%),repeating-linear-gradient(45deg,rgba(139,108,255,0.16) 0 1px,transparent 1px 12px),#150F2A}
.fx-st__panel--cyan .fx-st__art{background:radial-gradient(circle at 40% 20%,rgba(55,230,210,0.42),transparent 55%),repeating-linear-gradient(90deg,rgba(55,230,210,0.14) 0 2px,transparent 2px 18px),#061C1B}
.fx-st__panel--amber .fx-st__art{background:radial-gradient(circle at 70% 60%,rgba(255,179,71,0.45),transparent 55%),repeating-linear-gradient(160deg,rgba(255,179,71,0.14) 0 2px,transparent 2px 15px),#241605}
.fx-st__panel--coral .fx-st__art{background:radial-gradient(circle at 30% 60%,rgba(255,107,107,0.5),transparent 55%),repeating-linear-gradient(20deg,rgba(255,107,107,0.16) 0 2px,transparent 2px 14px),#250C0E}
.fx-st__fill{transition:width .1s linear}
@media (prefers-reduced-motion:reduce){.fx-st__fill{transition:none}}
`;

function setup(root) {
  const track = root.querySelector('[data-track]');
  const fill = root.querySelector('[data-fill]');
  const indexEl = root.querySelector('[data-index]');
  const panels = Array.from(root.querySelectorAll('.fx-st__panel'));
  const ac = new AbortController();
  const signal = ac.signal;
  let drag = false;
  let startX = 0;
  let startLeft = 0;
  let moved = 0;

  function panelStep() {
    if (panels.length < 2) return 0;
    return panels[1].offsetLeft - panels[0].offsetLeft;
  }

  function paint() {
    const max = track.scrollWidth - track.clientWidth;
    const progress = max > 0 ? track.scrollLeft / max : 0;
    fill.style.width = (progress * 100).toFixed(1) + '%';
    const step = panelStep();
    const index = step ? Math.round(track.scrollLeft / step) : 0;
    indexEl.textContent = String(Math.min(panels.length, Math.max(1, index + 1))).padStart(2, '0') +
      ' / ' + String(panels.length).padStart(2, '0');
  }

  track.addEventListener('scroll', paint, { signal, passive: true });

  track.addEventListener('pointerdown', (event) => {
    drag = true;
    moved = 0;
    startX = event.clientX;
    startLeft = track.scrollLeft;
    track.classList.add('is-drag');
  }, { signal });

  track.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const delta = event.clientX - startX;
    moved = Math.abs(delta);
    track.scrollLeft = startLeft - delta;
  }, { signal });

  function stop() {
    if (!drag) return;
    drag = false;
    track.classList.remove('is-drag');
  }

  track.addEventListener('pointerup', stop, { signal });
  track.addEventListener('pointercancel', stop, { signal });
  track.addEventListener('pointerleave', stop, { signal });

  track.addEventListener('click', (event) => {
    if (moved > 8) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, { signal, capture: true });

  track.addEventListener('wheel', (event) => {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    const max = track.scrollWidth - track.clientWidth;
    if (max <= 0) return;
    event.preventDefault();
    track.scrollLeft += event.deltaY;
  }, { signal, passive: false });

  function go(direction) {
    track.scrollBy({ left: panelStep() * direction, behavior: 'smooth' });
  }

  root.querySelector('[data-prev]').addEventListener('click', () => go(-1), { signal });
  root.querySelector('[data-next]').addEventListener('click', () => go(1), { signal });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-st',
  componentName: 'HorizontalStoryStrip'
});

export const mount = component.mount;
export const code = component.code;
export default component;
