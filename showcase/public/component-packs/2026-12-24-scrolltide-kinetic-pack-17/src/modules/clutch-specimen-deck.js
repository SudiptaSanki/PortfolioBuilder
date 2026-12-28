import { define } from '../_kit.js';

/* 17 — Clutch specimen deck
   Five archive specimen cards stacked in 3D perspective. Clicking the top
   card, pressing Flip top, or swiping it sideways swings it out on rotateY
   and sends it to the back of the deck; the rest fan back into place on a
   soft spring. Each card carries its own inline SVG specimen drawing. */

export const meta = {
  slug: 'clutch-specimen-deck',
  name: 'Clutch specimen deck',
  group: 'Tactile Cards & Media Controls',
  blurb: 'A stacked 3D specimen card deck that flips the top card to the back. Click the top card, press Flip top, or swipe it sideways and it swings out on rotateY and settles behind the stack while the rest fan forward on a soft spring; drag less than 46 px and the card snaps back. Five archive specimens — birch leaf, cowrie shell, quartz point, moth wing, river stone — each with its own inline SVG drawing.',
  hint: 'click the top card or swipe it sideways · or press Flip top · drag a little to peek'
};

const SPECIMENS = [
  {
    name: 'Birch leaf', code: 'BOT · 014', tint: 'violet',
    svg: '<svg viewBox="0 0 120 120" fill="none"><path d="M60 108C58 76 60 44 78 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M62 91C30 84 22 56 37 34 56 30 79 49 78 78Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M62 84 44 44M62 72 76 52M60 62 40 60M62 82 74 74" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>'
  },
  {
    name: 'Cowrie shell', code: 'ZOO · 027', tint: 'lime',
    svg: '<svg viewBox="0 0 120 120" fill="none"><path d="M26 60C26 38 42 26 60 26S94 38 94 60 78 94 60 94 26 82 26 60Z" stroke="currentColor" stroke-width="2"/><path d="M42 60h36M46 74c8-6 20-6 28 0M46 46c8 6 20 6 28 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M60 34v52" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 4" stroke-linecap="round"/></svg>'
  },
  {
    name: 'Quartz point', code: 'GEO · 031', tint: 'violet',
    svg: '<svg viewBox="0 0 120 120" fill="none"><path d="M60 12 86 52 74 102 46 102 34 52Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M60 12 60 102M34 52h52M34 52l26 10 26-10" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>'
  },
  {
    name: 'Moth wing', code: 'ENT · 008', tint: 'lime',
    svg: '<svg viewBox="0 0 120 120" fill="none"><path d="M58 60C42 26 18 22 14 44c-4 22 18 32 44 24" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M62 60c16-34 40-38 44-16 4 22-18 32-44 24" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M56 70c-12 18-28 28-30 20 0-12 12-22 30-20ZM64 70c12 18 28 28 30 20 0-12-12-22-30-20Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="40" cy="44" r="4" stroke="currentColor" stroke-width="1.4"/><circle cx="80" cy="44" r="4" stroke="currentColor" stroke-width="1.4"/></svg>'
  },
  {
    name: 'River stone', code: 'MIN · 052', tint: 'violet',
    svg: '<svg viewBox="0 0 120 120" fill="none"><path d="M18 68C18 46 40 32 62 32s42 14 40 36-24 24-48 22S18 86 18 68Z" stroke="currentColor" stroke-width="2"/><path d="M34 56c10-10 26-14 40-8M42 76c12 4 26 2 34-6M52 42c8-2 18 0 24 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>'
  }
];

const cardHtml = SPECIMENS.map(function (s, i) {
  return '<article class="fx-csd__card fx-csd__card--' + s.tint + '" data-card data-index="' + i + '">' +
    '<div class="fx-csd__art">' + s.svg + '</div>' +
    '<div class="fx-csd__meta">' +
      '<p class="fx-csd__code">' + s.code + '</p>' +
      '<h3 class="fx-csd__name">' + s.name + '</h3>' +
      '<p class="fx-csd__note">' + (i + 1) + ' of 5 · archive drawer C</p>' +
    '</div>' +
  '</article>';
}).join('');

const html = `
<div class="fx-csd__inner" data-root>
  <div class="fx-csd__hud">
    <span class="fx-csd__tag"><i aria-hidden="true"></i>CLUTCH · SPECIMEN DECK</span>
    <span class="fx-csd__read" data-read>BIRCH LEAF · 1 / 5 · FLIPS 0</span>
  </div>

  <div class="fx-csd__stage">
    <div class="fx-csd__deck" data-deck tabindex="0" role="group" aria-label="Specimen deck — press Space or ArrowRight to flip the top card">
${cardHtml}
    </div>
  </div>

  <div class="fx-csd__controls">
    <button class="fx-csd__btn" type="button" data-flip>Flip top</button>
    <button class="fx-csd__btn" type="button" data-shuffle>Shuffle</button>
    <span class="fx-csd__hint">CLICK OR SWIPE THE TOP CARD · 3D PERSPECTIVE</span>
  </div>
</div>
`;

const css = `
.fx-csd{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-csd,.fx-csd *,.fx-csd *::before,.fx-csd *::after{box-sizing:border-box}
.fx-csd__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(90% 85% at 50% 38%,#17132B 0%,#08090C 58%,#05060A 100%)}
.fx-csd__hud{position:absolute;left:14px;right:14px;top:13px;z-index:30;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-csd__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.62);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-csd__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-csd__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-csd__stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:54px 18px 72px;perspective:1000px}
.fx-csd__deck{position:relative;width:min(100%,236px);height:270px;transform-style:preserve-3d;outline:none;cursor:pointer;touch-action:pan-y}
.fx-csd__deck:focus-visible{outline:2px solid #A3E635;outline-offset:8px;border-radius:20px}
.fx-csd__card{position:absolute;inset:0;display:flex;flex-direction:column;border-radius:20px;border:1px solid rgba(244,244,241,.16);background:linear-gradient(168deg,rgba(36,30,62,.97),rgba(12,11,20,.99));box-shadow:inset 0 1px 0 rgba(255,255,255,.11),0 20px 38px rgba(0,0,0,.5);overflow:hidden;transform-origin:50% 50%;transition:transform .46s cubic-bezier(.2,1.22,.32,1),opacity .4s linear;will-change:transform}
.fx-csd__card.is-top{border-color:rgba(167,139,250,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 26px 48px rgba(0,0,0,.56),0 0 32px rgba(167,139,250,.16)}
.fx-csd__card--lime.is-top{border-color:rgba(163,230,53,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 26px 48px rgba(0,0,0,.56),0 0 32px rgba(163,230,53,.14)}
.fx-csd__art{flex:1;display:flex;align-items:center;justify-content:center;padding:20px 20px 6px;color:#A78BFA}
.fx-csd__card--lime .fx-csd__art{color:#A3E635}
.fx-csd__art svg{width:132px;height:132px;display:block;filter:drop-shadow(0 6px 16px rgba(124,58,237,.35))}
.fx-csd__meta{padding:0 18px 16px}
.fx-csd__code{margin:0 0 5px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.16em;color:#A3E635}
.fx-csd__name{margin:0 0 4px;font-size:22px;font-weight:600;letter-spacing:-.04em;line-height:1.05;color:#F4F4F1}
.fx-csd__note{margin:0;font-size:11px;color:#9BA3B4}
.fx-csd__controls{position:absolute;left:14px;right:14px;bottom:18px;z-index:30;display:flex;align-items:center;gap:8px}
.fx-csd__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.76);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s}
.fx-csd__btn:active{transform:scale(.95)}
.fx-csd__btn:focus-visible{outline:2px solid #A3E635;outline-offset:3px}
@media (hover:hover){
  .fx-csd__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.58);background:rgba(167,139,250,.16);color:#F4F4F1}
}
.fx-csd__hint{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.6);text-align:right}
@container (max-width:420px){
  .fx-csd__hint,.fx-csd__read{display:none}
  .fx-csd__deck{width:204px;height:238px}
  .fx-csd__art svg{width:104px;height:104px}
  .fx-csd__name{font-size:19px}
}
@media (prefers-reduced-motion:reduce){
  .fx-csd__card,.fx-csd__btn{transition:none !important}
}
`;

const cardTw = SPECIMENS.map(function (s, i) {
  return '<article class="fx-csd__card fx-csd__card--' + s.tint + ' absolute inset-0 flex flex-col overflow-hidden rounded-[20px]" data-card data-index="' + i + '">' +
    '<div class="fx-csd__art flex flex-1 items-center justify-center px-5 pb-1.5 pt-5">' + s.svg + '</div>' +
    '<div class="fx-csd__meta px-[18px] pb-4">' +
      '<p class="fx-csd__code m-0 mb-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.16em]">' + s.code + '</p>' +
      '<h3 class="fx-csd__name m-0 mb-1 text-[22px] font-semibold">' + s.name + '</h3>' +
      '<p class="fx-csd__note m-0 text-[11px]">' + (i + 1) + ' of 5 · archive drawer C</p>' +
    '</div>' +
  '</article>';
}).join('\n      ');

const twHtml = `
<div class="fx-csd__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-csd__hud pointer-events-none absolute inset-x-3.5 top-3 z-[30] flex items-center justify-between gap-2">
    <span class="fx-csd__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>CLUTCH · SPECIMEN DECK</span>
    <span class="fx-csd__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>BIRCH LEAF · 1 / 5 · FLIPS 0</span>
  </div>

  <div class="fx-csd__stage absolute inset-0 flex items-center justify-center px-4 pb-[72px] pt-[54px]">
    <div class="fx-csd__deck relative h-[270px] w-[min(100%,236px)] cursor-pointer touch-pan-y" data-deck tabindex="0" role="group" aria-label="Specimen deck — press Space or ArrowRight to flip the top card">
      ${cardTw}
    </div>
  </div>

  <div class="fx-csd__controls absolute inset-x-3.5 bottom-[18px] z-[30] flex items-center gap-2">
    <button class="fx-csd__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-flip>Flip top</button>
    <button class="fx-csd__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-shuffle>Shuffle</button>
    <span class="fx-csd__hint ml-auto text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">CLICK OR SWIPE THE TOP CARD · 3D PERSPECTIVE</span>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const deck = root.querySelector('[data-deck]');
  const readEl = root.querySelector('[data-read]');
  const flipBtn = root.querySelector('[data-flip]');
  const shuffleBtn = root.querySelector('[data-shuffle]');
  const cards = Array.from(root.querySelectorAll('[data-card]'));
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const NAMES = Array.from(root.querySelectorAll('[data-card] .fx-csd__name')).map(function (el) { return el.textContent; });

  let order = [0, 1, 2, 3, 4];
  let flips = 0;
  let flipping = false;
  let drag = null;
  let suppressClick = false;

  function layout(instant) {
    order.forEach(function (cardIdx, pos) {
      const el = cards[cardIdx];
      if (instant) el.style.transition = 'none';
      else el.style.transition = '';
      el.style.transform = pos === 0
        ? 'translate3d(0,0,0) rotate(0deg)'
        : 'translate3d(0,' + (pos * 11) + 'px,' + (-pos * 44) + 'px) rotate(' + (pos % 2 === 0 ? 1 : -1) * pos * 0.9 + 'deg)';
      el.style.zIndex = String(40 - pos);
      el.style.opacity = pos > 2 ? String(1 - (pos - 2) * 0.15) : '1';
      el.classList.toggle('is-top', pos === 0);
      el.setAttribute('aria-hidden', pos === 0 ? 'false' : 'true');
    });
    if (instant) {
      /* force a reflow so the transition property resets cleanly */
      void deck.offsetWidth;
      order.forEach(function (cardIdx) { cards[cardIdx].style.transition = ''; });
    }
  }

  function paintRead() {
    const topIdx = order[0];
    readEl.textContent = NAMES[topIdx].toUpperCase() + ' · 1 / 5 · FLIPS ' + flips;
  }

  function flipTop() {
    if (flipping) return;
    flipping = true;
    flips += 1;
    const topEl = cards[order[0]];
    if (reduce) {
      order.push(order.shift());
      layout(true);
      flipping = false;
      paintRead();
      return;
    }
    topEl.style.transition = 'transform .24s cubic-bezier(.45,.05,.55,.95),opacity .24s linear';
    topEl.style.transform = 'translate3d(-46%,0,130px) rotateY(-104deg) scale(.84)';
    topEl.style.opacity = '0';
    window.setTimeout(function () {
      if (!topEl.isConnected) return;
      order.push(order.shift());
      layout(true);
      /* next frame: animate the moved card into its rest slot at the back */
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          topEl.style.transition = 'transform .54s cubic-bezier(.2,1.25,.32,1),opacity .4s linear';
          topEl.style.transform = 'translate3d(0,' + (4 * 11) + 'px,' + (-4 * 44) + 'px) rotate(' + (4 % 2 === 0 ? 1 : -1) * 4 * 0.9 + 'deg)';
          topEl.style.opacity = '0.4';
        });
      });
      flipping = false;
      paintRead();
    }, 240);
  }

  function shuffle() {
    if (flipping) return;
    const rest = order.slice(1);
    for (let i = rest.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = rest[i]; rest[i] = rest[j]; rest[j] = tmp;
    }
    order = [order[0]].concat(rest);
    layout(reduce);
    paintRead();
  }

  function onDeckClick(e) {
    if (suppressClick) { suppressClick = false; return; }
    const el = e.target.closest('[data-card]');
    if (el && Number(el.getAttribute('data-index')) !== order[0]) return;
    flipTop();
  }

  function onDown(e) {
    if (flipping) return;
    const el = e.target.closest('[data-card]');
    if (!el || Number(el.getAttribute('data-index')) !== order[0]) return;
    drag = { id: e.pointerId, startX: e.clientX, moved: 0, el: el };
    try { deck.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  }
  function onMove(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.startX;
    drag.moved = Math.max(drag.moved, Math.abs(dx));
    if (drag.moved < 4) return;
    drag.el.style.transition = 'none';
    drag.el.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,0,0) rotateY(' + (dx * 0.22).toFixed(1) + 'deg) rotateZ(' + (dx * 0.02).toFixed(2) + 'deg)';
  }
  function onUp(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    try { deck.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    if (d.moved > 6) suppressClick = true;
    if (Math.abs(e.clientX - d.startX) > 46) {
      d.el.style.transition = '';
      flipTop();
    } else {
      d.el.style.transition = '';
      layout(false);
    }
  }

  function onKey(e) {
    if (e.target !== deck) return;
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') { e.preventDefault(); flipTop(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); order.unshift(order.pop()); layout(false); paintRead(); }
  }

  deck.addEventListener('click', onDeckClick);
  deck.addEventListener('pointerdown', onDown);
  deck.addEventListener('pointermove', onMove);
  deck.addEventListener('pointerup', onUp);
  deck.addEventListener('pointercancel', onUp);
  deck.addEventListener('keydown', onKey);
  flipBtn.addEventListener('click', flipTop);
  shuffleBtn.addEventListener('click', shuffle);

  layout(true);
  paintRead();

  return function () {
    deck.removeEventListener('click', onDeckClick);
    deck.removeEventListener('pointerdown', onDown);
    deck.removeEventListener('pointermove', onMove);
    deck.removeEventListener('pointerup', onUp);
    deck.removeEventListener('pointercancel', onUp);
    deck.removeEventListener('keydown', onKey);
    flipBtn.removeEventListener('click', flipTop);
    shuffleBtn.removeEventListener('click', shuffle);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-csd',
  componentName: 'ClutchSpecimenDeck'
});

export const mount = component.mount;
export const code = component.code;
export default component;
