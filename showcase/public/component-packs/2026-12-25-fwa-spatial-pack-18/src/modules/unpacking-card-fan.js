import { define } from '../_kit.js';

/* 09 — Unpacking card fan
   Five cards sit stacked in a folder pocket. Unpack fans them into a
   staggered arc with different rotations and lifts; clicking a fanned card
   brings it to the front and names it in the readout; Restack folds them back. */

export const meta = {
  slug: 'unpacking-card-fan',
  name: 'Unpacking card fan',
  group: 'Unzip & Desktop Metaphors',
  blurb: 'Five archive cards start stacked in a folder pocket and fan out into a staggered arc when unpacked. Each card is a button: clicking one lifts it to the front and updates the readout; Restack folds the fan back into the pocket.',
  hint: 'press Unpack · click a fanned card · Restack'
};

const CARDS = [
  { label: 'Polaroid · 2021', note: 'Afterglow Tapes release day', hue: 'amber' },
  { label: 'Ticket · 2022', note: 'Glass Orchard live, balcony row', hue: 'ice' },
  { label: 'Postcard · 2023', note: 'Low Tide Radio cassette insert', hue: 'amber' },
  { label: 'Film strip · 2024', note: 'Night Ferry mastering session', hue: 'ice' },
  { label: 'Stamp sheet · 2025', note: 'Paper Satellites postal run', hue: 'amber' }
];

const cardHtml = CARDS.map(function (c, i) {
  return '<button class="fx-ucf__card fx-ucf__card--' + c.hue + '" type="button" data-card="' + i + '" aria-pressed="false" aria-label="' + c.label + '">' +
    '<span class="fx-ucf__art" aria-hidden="true"><i></i></span>' +
    '<b>' + c.label + '</b>' +
    '<em>' + c.note + '</em>' +
  '</button>';
}).join('');

const html = `
<div class="fx-ucf__inner" data-root>
  <div class="fx-ucf__bar">
    <p class="fx-ucf__read" data-read>Stacked · 5 cards in the pocket</p>
    <button class="fx-ucf__toggle" type="button" data-toggle aria-pressed="false">Unpack</button>
  </div>
  <div class="fx-ucf__stage" data-stage>
    <div class="fx-ucf__pocket" aria-hidden="true"></div>
    <div class="fx-ucf__fan" data-fan>
${cardHtml}
    </div>
  </div>
  <p class="fx-ucf__hint">Unpack fans the five cards · pick one to lift it forward</p>
</div>
`;

const css = `
.fx-ucf{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-ucf,.fx-ucf *,.fx-ucf *::before,.fx-ucf *::after{box-sizing:border-box}
.fx-ucf__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:16px;background:radial-gradient(86% 80% at 50% 40%,#172332 0%,#0C0F14 60%,#080B10 100%)}
.fx-ucf__bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:none}
.fx-ucf__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#7DD3FC;font-variant-numeric:tabular-nums}
.fx-ucf__toggle{appearance:none;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid rgba(245,158,11,.5);background:rgba(245,158,11,.14);color:#FDE68A;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-ucf__toggle:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-ucf__toggle:active{transform:scale(.95)}
@media (hover:hover){.fx-ucf__toggle:hover{background:#F59E0B;border-color:#F59E0B;color:#1A1206}}
.fx-ucf[data-fan="on"] .fx-ucf__toggle{background:#7DD3FC;border-color:#7DD3FC;color:#082F49}
.fx-ucf__stage{position:relative;flex:1;min-height:0;perspective:900px;overflow:hidden;border-radius:18px;border:1px solid rgba(234,240,246,.08);background:repeating-linear-gradient(0deg,rgba(234,240,246,.03) 0 1px,transparent 1px 30px),repeating-linear-gradient(90deg,rgba(234,240,246,.03) 0 1px,transparent 1px 30px)}
.fx-ucf__pocket{position:absolute;left:50%;bottom:16px;width:132px;height:44px;margin-left:-66px;border-radius:6px 6px 14px 14px;background:linear-gradient(180deg,#26374B,#101923);border:1px solid rgba(125,211,252,.34);box-shadow:0 -3px 0 rgba(125,211,252,.16),0 12px 20px rgba(0,0,0,.44);z-index:20}
.fx-ucf__fan{position:absolute;left:50%;bottom:56px;width:0;height:0}
.fx-ucf__card{appearance:none;position:absolute;left:-52px;top:-136px;width:104px;height:136px;padding:8px;border-radius:12px;border:1px solid rgba(234,240,246,.26);background:linear-gradient(170deg,#1D2B3C,#101824 70%);color:#EAF0F6;font-family:inherit;text-align:left;cursor:pointer;outline:none;touch-action:manipulation;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;box-shadow:0 14px 26px rgba(0,0,0,.44);transform:translate(0,0) rotate(calc((var(--i) - 2) * 1.6deg));z-index:calc(10 - var(--i));transition:transform .58s cubic-bezier(.2,1.05,.3,1),box-shadow .34s,border-color .3s,z-index 0s}
.fx-ucf__card:nth-child(1){--i:0}
.fx-ucf__card:nth-child(2){--i:1}
.fx-ucf__card:nth-child(3){--i:2}
.fx-ucf__card:nth-child(4){--i:3}
.fx-ucf__card:nth-child(5){--i:4}
.fx-ucf__card:focus-visible{outline:2px solid #F59E0B;outline-offset:3px}
.fx-ucf__card:active{transition-duration:.12s}
.fx-ucf__art{position:absolute;left:8px;right:8px;top:8px;height:62px;border-radius:8px;overflow:hidden;background:linear-gradient(140deg,#3D2B0C,#1B2430 68%)}
.fx-ucf__card--ice .fx-ucf__art{background:linear-gradient(140deg,#0C3449,#14202E 68%)}
.fx-ucf__art i{position:absolute;right:-14px;top:-10px;width:52px;height:52px;border-radius:50%;background:conic-gradient(from 200deg,#7DD3FC,#F59E0B,#FDE68A,#7DD3FC)}
.fx-ucf__card b{font-size:9px;font-weight:700;letter-spacing:-.01em;line-height:1.15;color:#F6F8FB}
.fx-ucf__card em{font-style:normal;font-size:7.5px;line-height:1.35;color:#B7C2CF}
.fx-ucf[data-fan="on"] .fx-ucf__card{transform:translate(calc((var(--i) - 2) * 68px),calc(-22px + var(--i) * 6px)) rotate(calc((var(--i) - 2) * 11deg))}
.fx-ucf[data-fan="on"] .fx-ucf__card:nth-child(1){--spread:-1}
.fx-ucf__card.is-picked{z-index:40 !important;box-shadow:0 22px 36px rgba(0,0,0,.56),0 0 0 1px rgba(245,158,11,.6)}
.fx-ucf[data-fan="on"] .fx-ucf__card.is-picked{transform:translate(calc((var(--i) - 2) * 68px),calc(-52px + var(--i) * 6px)) rotate(calc((var(--i) - 2) * 4deg)) scale(1.12)}
.fx-ucf__card--ice.is-picked{box-shadow:0 22px 36px rgba(0,0,0,.56),0 0 0 1px rgba(125,211,252,.7)}
.fx-ucf__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(183,194,207,.62);text-transform:uppercase}
@container (max-width:390px){
  .fx-ucf__inner{padding:10px;gap:6px}
  .fx-ucf__card{width:86px;height:116px;left:-43px;top:-118px;padding:6px}
  .fx-ucf__art{height:48px}
  .fx-ucf[data-fan="on"] .fx-ucf__card{transform:translate(calc((var(--i) - 2) * 52px),calc(-14px + var(--i) * 4px)) rotate(calc((var(--i) - 2) * 11deg))}
  .fx-ucf[data-fan="on"] .fx-ucf__card.is-picked{transform:translate(calc((var(--i) - 2) * 52px),calc(-40px + var(--i) * 4px)) rotate(calc((var(--i) - 2) * 4deg)) scale(1.08)}
  .fx-ucf__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-ucf__card,.fx-ucf__toggle{transition:none !important}
}
`;

const twHtml = `
<div class="fx-ucf__inner absolute inset-0 flex flex-col gap-2 p-4" data-root>
  <div class="fx-ucf__bar flex flex-none items-center justify-between gap-2.5">
    <p class="fx-ucf__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read>Stacked · 5 cards in the pocket</p>
    <button class="fx-ucf__toggle min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-toggle aria-pressed="false">Unpack</button>
  </div>
  <div class="fx-ucf__stage relative min-h-0 flex-1 overflow-hidden rounded-2xl" data-stage>
    <div class="fx-ucf__pocket absolute" aria-hidden="true"></div>
    <div class="fx-ucf__fan absolute" data-fan>
${cardHtml}
    </div>
  </div>
  <p class="fx-ucf__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">Unpack fans the five cards · pick one to lift it forward</p>
</div>
`;

const twCss = css;

function setup(root) {
  const readEl = root.querySelector('[data-read]');
  const toggle = root.querySelector('[data-toggle]');
  const cards = Array.from(root.querySelectorAll('[data-card]'));
  const LABELS = cards.map(function (el) { return el.querySelector('b').textContent; });
  let fanned = false;
  let picked = -1;

  function paint() {
    root.setAttribute('data-fan', fanned ? 'on' : 'off');
    toggle.setAttribute('aria-pressed', fanned ? 'true' : 'false');
    toggle.textContent = fanned ? 'Restack' : 'Unpack';
    cards.forEach(function (el, i) {
      el.classList.toggle('is-picked', i === picked);
      el.setAttribute('aria-pressed', i === picked ? 'true' : 'false');
    });
    if (!fanned) readEl.textContent = 'Stacked · 5 cards in the pocket';
    else if (picked >= 0) readEl.textContent = 'Card · ' + LABELS[picked];
    else readEl.textContent = 'Unpacked · 5 cards fanned';
  }

  function onToggle() {
    fanned = !fanned;
    if (!fanned) picked = -1;
    paint();
  }
  const handlers = cards.map(function (el, i) {
    const fn = function () {
      if (!fanned) { fanned = true; picked = i; }
      else picked = picked === i ? -1 : i;
      paint();
    };
    el.addEventListener('click', fn);
    return { el: el, fn: fn };
  });
  toggle.addEventListener('click', onToggle);
  paint();

  return function () {
    toggle.removeEventListener('click', onToggle);
    handlers.forEach(function (h) { h.el.removeEventListener('click', h.fn); });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ucf',
  componentName: 'UnpackingCardFan'
});

export const mount = component.mount;
export const code = component.code;
export default component;
