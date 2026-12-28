import { define } from '../_kit.js';

/* 21 — Vellum fan deck
   Four frosted vellum specimen cards stacked in a pile. Hovering the
   deck on a pointer device (or pressing Fan out) fans them into an arc
   with staggered rotation; tapping a card lifts it forward and updates
   the specimen readout. Arrow keys cycle cards, Escape collapses. */

export const meta = {
  slug: 'vellum-fan-deck',
  name: 'Vellum fan deck',
  group: 'Surface & Signature Controls',
  blurb: 'Four frosted vellum specimen cards stacked in a tight pile that fans open on hover or tap into a staggered arc. Each card is glassy, backlit and slightly translucent; picking one lifts it forward and updates the specimen readout, and arrow keys cycle picks while Escape collapses the fan.',
  hint: 'hover the pile to fan it out · click a card to pick it · press Fan out for touch · arrow keys cycle'
};

const html = `
<div class="fx-vfd__inner" data-root>
  <div class="fx-vfd__glow" aria-hidden="true"></div>

  <div class="fx-vfd__hud">
    <span class="fx-vfd__tag"><i aria-hidden="true"></i>VELLUM · FAN DECK</span>
    <span class="fx-vfd__read" data-read>FAN CLOSED · PICK SALT · 01 / 04</span>
  </div>

  <div class="fx-vfd__center">
    <div class="fx-vfd__deck" data-deck role="group" aria-label="Specimen cards">
      <button class="fx-vfd__card fx-vfd__card--salt" type="button" data-card="0" aria-pressed="true">
        <span class="fx-vfd__num">01</span>
        <span class="fx-vfd__chip"></span>
        <span class="fx-vfd__name">Salt</span>
        <span class="fx-vfd__note">Bone white · 84% opaque</span>
      </button>
      <button class="fx-vfd__card fx-vfd__card--amber" type="button" data-card="1" aria-pressed="false">
        <span class="fx-vfd__num">02</span>
        <span class="fx-vfd__chip"></span>
        <span class="fx-vfd__name">Amber</span>
        <span class="fx-vfd__note">Warm glaze · fired 812 °C</span>
      </button>
      <button class="fx-vfd__card fx-vfd__card--frost" type="button" data-card="2" aria-pressed="false">
        <span class="fx-vfd__num">03</span>
        <span class="fx-vfd__chip"></span>
        <span class="fx-vfd__name">Frost</span>
        <span class="fx-vfd__note">Cool cyan · etched 0.2 mm</span>
      </button>
      <button class="fx-vfd__card fx-vfd__card--ink" type="button" data-card="3" aria-pressed="false">
        <span class="fx-vfd__num">04</span>
        <span class="fx-vfd__chip"></span>
        <span class="fx-vfd__name">Ink</span>
        <span class="fx-vfd__note">Deep slate · matte back</span>
      </button>
    </div>

    <p class="fx-vfd__caption" data-caption>Salt — bone white vellum, 84% opaque, the base sheet for every print.</p>

    <div class="fx-vfd__row">
      <button class="fx-vfd__toggle" type="button" data-toggle aria-pressed="false">Fan out</button>
      <button class="fx-vfd__prev" type="button" data-prev aria-label="Previous specimen">←</button>
      <button class="fx-vfd__next" type="button" data-next aria-label="Next specimen">→</button>
    </div>
  </div>

  <p class="fx-vfd__hint">HOVER FANS THE DECK · STAGGER 45 MS · ESCAPE COLLAPSES · ARROW KEYS CYCLE</p>
</div>
`;

const css = `
.fx-vfd{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-vfd,.fx-vfd *,.fx-vfd *::before,.fx-vfd *::after{box-sizing:border-box}
.fx-vfd__inner{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;background:radial-gradient(80% 70% at 50% 32%,#132030 0%,#080B10 58%,#050608 100%)}
.fx-vfd__glow{position:absolute;left:50%;top:48%;width:min(90%,520px);height:240px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(34,211,238,.16),rgba(245,158,11,.07) 58%,transparent);filter:blur(16px);pointer-events:none}
.fx-vfd__hud{position:absolute;left:14px;right:14px;top:13px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-vfd__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.34);background:rgba(8,9,12,.66);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap}
.fx-vfd__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-vfd__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-vfd__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;width:100%;padding:50px 14px 34px}
.fx-vfd__deck{position:relative;width:min(100%,320px);height:224px;touch-action:manipulation}
.fx-vfd__card{appearance:none;position:absolute;left:50%;top:6px;width:138px;height:186px;margin-left:-69px;padding:13px 13px 12px;display:flex;flex-direction:column;align-items:flex-start;border-radius:20px;border:1px solid rgba(244,244,241,.28);background:linear-gradient(165deg,rgba(244,244,241,.16),rgba(244,244,241,.05) 46%,rgba(244,244,241,.1));backdrop-filter:blur(12px) saturate(130%);-webkit-backdrop-filter:blur(12px) saturate(130%);color:#F4F4F1;font-family:inherit;text-align:left;cursor:pointer;outline:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.34),0 18px 34px rgba(0,0,0,.45);transform:translate3d(var(--sx,0px),var(--sy,0px),0) rotate(var(--sr,0deg));z-index:var(--z,1);transition:transform .52s cubic-bezier(.2,1.25,.3,1),box-shadow .4s,border-color .3s,opacity .3s}
.fx-vfd__card:nth-child(1){--sx:0px;--sy:10px;--sr:-5deg;--z:1;--or:-15deg;--ox:-124px;--oy:16px}
.fx-vfd__card:nth-child(2){--sx:4px;--sy:5px;--sr:-1.5deg;--z:2;--or:-5deg;--ox:-42px;--oy:2px}
.fx-vfd__card:nth-child(3){--sx:-4px;--sy:1px;--sr:2deg;--z:3;--or:5.5deg;--ox:42px;--oy:2px}
.fx-vfd__card:nth-child(4){--sx:0px;--sy:-3px;--sr:5deg;--z:4;--or:15deg;--ox:124px;--oy:16px}
.fx-vfd__deck.is-open .fx-vfd__card{transform:translate3d(var(--ox),var(--oy),0) rotate(var(--or))}
.fx-vfd__deck.is-open .fx-vfd__card[aria-pressed="true"]{transform:translate3d(var(--ox),calc(var(--oy) - 14px),0) rotate(calc(var(--or) * .55)) scale(1.07);z-index:9;border-color:rgba(244,244,241,.62);box-shadow:inset 0 1px 0 rgba(255,255,255,.44),0 24px 44px rgba(0,0,0,.55),0 0 0 1px rgba(34,211,238,.34)}
.fx-vfd__deck:not(.is-open) .fx-vfd__card[aria-pressed="true"]{z-index:6;border-color:rgba(244,244,241,.5)}
.fx-vfd__card:active{filter:brightness(1.08)}
.fx-vfd__card:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-vfd__deck:hover .fx-vfd__card{transform:translate3d(var(--ox),var(--oy),0) rotate(var(--or))}
  .fx-vfd__deck:hover .fx-vfd__card[aria-pressed="true"]{transform:translate3d(var(--ox),calc(var(--oy) - 14px),0) rotate(calc(var(--or) * .55)) scale(1.07);border-color:rgba(244,244,241,.62)}
  .fx-vfd__card:hover{border-color:rgba(34,211,238,.62)}
}
.fx-vfd__num{position:relative;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.14em;color:rgba(244,244,241,.72)}
.fx-vfd__chip{position:relative;display:block;width:100%;height:68px;margin:10px 0 10px;border-radius:12px;border:1px solid rgba(244,244,241,.24);box-shadow:inset 0 1px 0 rgba(255,255,255,.4)}
.fx-vfd__card--salt .fx-vfd__chip{background:linear-gradient(160deg,#FFFFFF,#D9D6CC 58%,#A9A69C)}
.fx-vfd__card--amber .fx-vfd__chip{background:linear-gradient(160deg,#FDE68A,#F59E0B 54%,#9A5B06)}
.fx-vfd__card--frost .fx-vfd__chip{background:linear-gradient(160deg,#A5F3FC,#22D3EE 54%,#0E6F82)}
.fx-vfd__card--ink .fx-vfd__chip{background:linear-gradient(160deg,#3A4759,#1B2432 56%,#0A0F16)}
.fx-vfd__name{position:relative;font-size:19px;font-weight:700;letter-spacing:-.04em;line-height:1}
.fx-vfd__note{position:relative;margin-top:4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.8px;line-height:1.45;letter-spacing:.03em;color:rgba(244,244,241,.7)}
.fx-vfd__caption{margin:10px 0 0;min-height:2.9em;max-width:44ch;text-align:center;font-size:12px;line-height:1.5;color:#A9B1BF;text-wrap:pretty}
.fx-vfd__row{display:flex;align-items:center;gap:8px;margin-top:8px}
.fx-vfd__toggle,.fx-vfd__prev,.fx-vfd__next{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;border-radius:999px;border:1px solid rgba(244,244,241,.22);background:rgba(12,16,22,.84);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s}
.fx-vfd__toggle{padding:0 18px}
.fx-vfd__prev,.fx-vfd__next{width:44px;font-size:15px}
.fx-vfd__toggle:active,.fx-vfd__prev:active,.fx-vfd__next:active{transform:scale(.95)}
.fx-vfd__toggle[aria-pressed="true"]{background:#22D3EE;border-color:transparent;color:#06171C}
.fx-vfd__toggle:focus-visible,.fx-vfd__prev:focus-visible,.fx-vfd__next:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-vfd__toggle:hover,.fx-vfd__prev:hover,.fx-vfd__next:hover{transform:translateY(-2px);border-color:rgba(34,211,238,.58);background:rgba(18,32,42,.94);color:#F4F4F1}
  .fx-vfd__toggle[aria-pressed="true"]:hover{background:#67E8F9;color:#06171C}
}
.fx-vfd__hint{position:absolute;left:0;right:0;bottom:13px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.4px;letter-spacing:.12em;color:rgba(155,163,180,.6);pointer-events:none}
@container (max-width:440px){
  .fx-vfd__hint,.fx-vfd__read{display:none}
  .fx-vfd__card{width:118px;height:170px;margin-left:-59px}
  .fx-vfd__card:nth-child(1){--ox:-92px}
  .fx-vfd__card:nth-child(2){--ox:-31px}
  .fx-vfd__card:nth-child(3){--ox:31px}
  .fx-vfd__card:nth-child(4){--ox:92px}
  .fx-vfd__deck{height:206px}
}
@media (prefers-reduced-motion:reduce){
  .fx-vfd__card,.fx-vfd__toggle,.fx-vfd__prev,.fx-vfd__next{transition:none !important}
}
`;

const twHtml = `
<div class="fx-vfd__inner absolute inset-0 grid place-items-center overflow-hidden" data-root>
  <div class="fx-vfd__glow pointer-events-none absolute left-1/2 top-[48%] h-[240px] w-[min(90%,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden="true"></div>

  <div class="fx-vfd__hud pointer-events-none absolute inset-x-3.5 top-3 z-[8] flex items-center justify-between gap-2">
    <span class="fx-vfd__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>VELLUM · FAN DECK</span>
    <span class="fx-vfd__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>FAN CLOSED · PICK SALT · 01 / 04</span>
  </div>

  <div class="fx-vfd__center relative z-[3] flex w-full flex-col items-center">
    <div class="fx-vfd__deck relative h-[224px] w-[min(100%,320px)] touch-manipulation" data-deck role="group" aria-label="Specimen cards">
      <button class="fx-vfd__card fx-vfd__card--salt absolute left-1/2 top-1.5 flex h-[186px] w-[138px] -ml-[69px] cursor-pointer flex-col items-start rounded-[20px] p-3 text-left" type="button" data-card="0" aria-pressed="true">
        <span class="fx-vfd__num relative font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.14em]">01</span>
        <span class="fx-vfd__chip relative my-2.5 block h-[68px] w-full rounded-xl"></span>
        <span class="fx-vfd__name relative font-bold">Salt</span>
        <span class="fx-vfd__note relative mt-1 font-[Commit_Mono,ui-monospace,monospace] text-[6.8px]">Bone white · 84% opaque</span>
      </button>
      <button class="fx-vfd__card fx-vfd__card--amber absolute left-1/2 top-1.5 flex h-[186px] w-[138px] -ml-[69px] cursor-pointer flex-col items-start rounded-[20px] p-3 text-left" type="button" data-card="1" aria-pressed="false">
        <span class="fx-vfd__num relative font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.14em]">02</span>
        <span class="fx-vfd__chip relative my-2.5 block h-[68px] w-full rounded-xl"></span>
        <span class="fx-vfd__name relative font-bold">Amber</span>
        <span class="fx-vfd__note relative mt-1 font-[Commit_Mono,ui-monospace,monospace] text-[6.8px]">Warm glaze · fired 812 °C</span>
      </button>
      <button class="fx-vfd__card fx-vfd__card--frost absolute left-1/2 top-1.5 flex h-[186px] w-[138px] -ml-[69px] cursor-pointer flex-col items-start rounded-[20px] p-3 text-left" type="button" data-card="2" aria-pressed="false">
        <span class="fx-vfd__num relative font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.14em]">03</span>
        <span class="fx-vfd__chip relative my-2.5 block h-[68px] w-full rounded-xl"></span>
        <span class="fx-vfd__name relative font-bold">Frost</span>
        <span class="fx-vfd__note relative mt-1 font-[Commit_Mono,ui-monospace,monospace] text-[6.8px]">Cool cyan · etched 0.2 mm</span>
      </button>
      <button class="fx-vfd__card fx-vfd__card--ink absolute left-1/2 top-1.5 flex h-[186px] w-[138px] -ml-[69px] cursor-pointer flex-col items-start rounded-[20px] p-3 text-left" type="button" data-card="3" aria-pressed="false">
        <span class="fx-vfd__num relative font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.14em]">04</span>
        <span class="fx-vfd__chip relative my-2.5 block h-[68px] w-full rounded-xl"></span>
        <span class="fx-vfd__name relative font-bold">Ink</span>
        <span class="fx-vfd__note relative mt-1 font-[Commit_Mono,ui-monospace,monospace] text-[6.8px]">Deep slate · matte back</span>
      </button>
    </div>

    <p class="fx-vfd__caption mt-2.5 min-h-[2.9em] max-w-[44ch] text-center" data-caption>Salt — bone white vellum, 84% opaque, the base sheet for every print.</p>

    <div class="fx-vfd__row mt-2 flex items-center gap-2">
      <button class="fx-vfd__toggle inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-toggle aria-pressed="false">Fan out</button>
      <button class="fx-vfd__prev inline-flex size-11 cursor-pointer touch-manipulation items-center justify-center rounded-full" type="button" data-prev aria-label="Previous specimen">←</button>
      <button class="fx-vfd__next inline-flex size-11 cursor-pointer touch-manipulation items-center justify-center rounded-full" type="button" data-next aria-label="Next specimen">→</button>
    </div>
  </div>

  <p class="fx-vfd__hint pointer-events-none absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.4px] tracking-[0.12em]">HOVER FANS THE DECK · STAGGER 45 MS · ESCAPE COLLAPSES · ARROW KEYS CYCLE</p>
</div>
`;

const twCss = css;

function setup(root) {
  const deck = root.querySelector('[data-deck]');
  const cards = Array.from(root.querySelectorAll('[data-card]'));
  const toggleBtn = root.querySelector('[data-toggle]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const caption = root.querySelector('[data-caption]');
  const readEl = root.querySelector('[data-read]');

  const NOTES = [
    'Salt — bone white vellum, 84% opaque, the base sheet for every print.',
    'Amber — a warm glaze specimen fired to 812 °C, pooling at the edges.',
    'Frost — cool cyan sheet etched 0.2 mm deep, catches every grazing light.',
    'Ink — deep slate card with a matte back and a satin printed face.'
  ];
  const NAMES = ['SALT', 'AMBER', 'FROST', 'INK'];

  let picked = 0, open = false;

  function paint() {
    deck.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-pressed', open ? 'true' : 'false');
    toggleBtn.textContent = open ? 'Collapse' : 'Fan out';
    cards.forEach(function (card, i) { card.setAttribute('aria-pressed', i === picked ? 'true' : 'false'); });
    caption.textContent = NOTES[picked];
    readEl.textContent = 'FAN ' + (open ? 'OPEN' : 'CLOSED') + ' · PICK ' + NAMES[picked] + ' · ' + String(picked + 1).padStart(2, '0') + ' / 04';
  }

  cards.forEach(function (card, i) {
    card.addEventListener('click', function () {
      picked = i;
      open = true;
      paint();
    });
    card.addEventListener('pointerenter', function () {
      if (window.matchMedia && window.matchMedia('(hover: hover)').matches) { open = true; paint(); }
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        picked = (picked + (e.key === 'ArrowRight' ? 1 : cards.length - 1)) % cards.length;
        open = true;
        paint();
        cards[picked].focus();
      }
      if (e.key === 'Escape') { open = false; paint(); }
    });
  });

  deck.addEventListener('pointerleave', function () {
    if (!deck.matches(':focus-within')) { open = false; paint(); }
  });
  deck.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { open = false; paint(); }
  });

  toggleBtn.addEventListener('click', function () { open = !open; paint(); });
  prevBtn.addEventListener('click', function () { picked = (picked + cards.length - 1) % cards.length; open = true; paint(); });
  nextBtn.addEventListener('click', function () { picked = (picked + 1) % cards.length; open = true; paint(); });

  paint();

  return function () {
    void cards;
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-vfd',
  componentName: 'VellumFanDeck'
});

export const mount = component.mount;
export const code = component.code;
export default component;
