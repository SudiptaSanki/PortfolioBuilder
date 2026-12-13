import { define } from '../_kit.js';

/* 07 — Scroll-spin card deck
   A true 3D ring: perspective(1200px), eight neon cards placed with
   rotateY + translateZ, a 5px #F6BC3E ridge frame, turned by a scrub
   slider, a drag, or the arrow keys. */

export const meta = {
  slug: 'scroll-spin-card-deck',
  name: 'Scroll-spin card deck',
  group: 'Scroll & Motion',
  blurb: 'Eight neon cards on a real perspective(1200px) ring, each with a 23px radius and 5px ridge frame, turned by scrub or drag.',
  hint: 'drag the deck or move the scrub slider'
};

const CARDS = [
  { n: '01', label: 'LINE-UP', meta: '48 acts', tone: 'pink' },
  { n: '02', label: 'HEADLINERS', meta: 'main stage', tone: 'lime' },
  { n: '03', label: 'AFTER DARK', meta: '02:00 close', tone: 'violet' },
  { n: '04', label: 'ATTIC STAGE', meta: 'acoustic', tone: 'cyan' },
  { n: '05', label: 'KILN YARD', meta: 'DJ sets', tone: 'amber' },
  { n: '06', label: 'RIVERSIDE', meta: 'open air', tone: 'coral' },
  { n: '07', label: 'GATES', meta: '17:00', tone: 'blue' },
  { n: '08', label: 'ENCORE', meta: '23:30', tone: 'bone' }
];

const cards = CARDS.map(
  (card) => `      <article class="fx-sd__card fx-sd__card--${card.tone}">
        <span class="fx-sd__num">${card.n}</span>
        <span class="fx-sd__label">${card.label}</span>
        <span class="fx-sd__meta">${card.meta}</span>
      </article>`
).join('\n');

const html = `
<div class="fx-sd">
  <div class="fx-sd__stage" data-stage tabindex="0" role="slider" aria-label="Card deck rotation" aria-valuemin="0" aria-valuemax="7" aria-valuenow="0">
    <div class="fx-sd__floor" aria-hidden="true"></div>
    <div class="fx-sd__ring" data-ring>
${cards}
    </div>
  </div>

  <div class="fx-sd__hud">
    <div class="fx-sd__read">
      <span class="fx-sd__idx" data-index>01</span>
      <span class="fx-sd__name" data-name>LINE-UP</span>
    </div>
    <p class="fx-sd__hint">DRAG · SCRUB · ← →</p>
  </div>

  <label class="fx-sd__scrub">
    <span class="fx-sd__scrubLabel">DECK</span>
    <input type="range" min="0" max="7" step="0.01" value="0" data-scrub aria-label="Rotate the card deck" />
  </label>
</div>
`;

const css = `
.fx-sd{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.fx-sd *,.fx-sd *::before,.fx-sd *::after{box-sizing:border-box}
.fx-sd__stage{position:absolute;inset:0;perspective:1200px;perspective-origin:50% 44%;overflow:hidden;
  cursor:grab;touch-action:pan-y;outline:none}
.fx-sd__stage:focus-visible{outline:2px solid #C8FF00;outline-offset:-4px}
.fx-sd__stage.is-drag{cursor:grabbing}
.fx-sd__floor{position:absolute;left:50%;top:56%;width:320px;height:130px;margin-left:-160px;
  background:radial-gradient(ellipse at center,rgba(236,72,153,.16),transparent 68%);filter:blur(2px)}
.fx-sd__ring{position:absolute;left:50%;top:47%;width:0;height:0;transform-style:preserve-3d;
  transform:rotateX(-6deg) rotateY(0deg);will-change:transform}
.fx-sd__card{position:absolute;left:-62px;top:-82px;width:124px;height:164px;border-radius:23px;
  border:5px solid #F6BC3E;padding:11px 12px 12px;display:flex;flex-direction:column;
  justify-content:space-between;background:#141B24;transform-style:preserve-3d;
  backface-visibility:hidden;box-shadow:0 22px 40px rgba(0,0,0,.55),inset 0 0 0 1px rgba(13,17,23,.7)}
.fx-sd__card:nth-child(1){transform:rotateY(0deg) translateZ(212px)}
.fx-sd__card:nth-child(2){transform:rotateY(45deg) translateZ(212px)}
.fx-sd__card:nth-child(3){transform:rotateY(90deg) translateZ(212px)}
.fx-sd__card:nth-child(4){transform:rotateY(135deg) translateZ(212px)}
.fx-sd__card:nth-child(5){transform:rotateY(180deg) translateZ(212px)}
.fx-sd__card:nth-child(6){transform:rotateY(225deg) translateZ(212px)}
.fx-sd__card:nth-child(7){transform:rotateY(270deg) translateZ(212px)}
.fx-sd__card:nth-child(8){transform:rotateY(315deg) translateZ(212px)}
.fx-sd__card--pink{background:#2A0A1C;box-shadow:0 22px 40px rgba(0,0,0,.55),inset 0 0 26px rgba(236,72,153,.45)}
.fx-sd__card--lime{background:#141F03;box-shadow:0 22px 40px rgba(0,0,0,.55),inset 0 0 26px rgba(200,255,0,.35)}
.fx-sd__card--violet{background:#180F2C;box-shadow:0 22px 40px rgba(0,0,0,.55),inset 0 0 26px rgba(139,108,255,.45)}
.fx-sd__card--cyan{background:#04201E;box-shadow:0 22px 40px rgba(0,0,0,.55),inset 0 0 26px rgba(55,230,210,.4)}
.fx-sd__card--amber{background:#291804;box-shadow:0 22px 40px rgba(0,0,0,.55),inset 0 0 26px rgba(255,179,71,.4)}
.fx-sd__card--coral{background:#2B0E10;box-shadow:0 22px 40px rgba(0,0,0,.55),inset 0 0 26px rgba(255,107,107,.4)}
.fx-sd__card--blue{background:#08152E;box-shadow:0 22px 40px rgba(0,0,0,.55),inset 0 0 26px rgba(77,124,254,.45)}
.fx-sd__card--bone{background:#221E16;box-shadow:0 22px 40px rgba(0,0,0,.55),inset 0 0 26px rgba(242,233,255,.28)}
.fx-sd__num{font-family:'Commit Mono',ui-monospace,monospace;font-size:28px;letter-spacing:-.04em;
  line-height:1;color:#F6BC3E}
.fx-sd__label{font-size:13px;font-weight:600;letter-spacing:.04em;line-height:1.1}
.fx-sd__meta{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;
  color:#8492A2;text-transform:uppercase}
.fx-sd__hud{position:absolute;left:20px;top:16px;right:20px;display:flex;justify-content:space-between;
  align-items:baseline;pointer-events:none}
.fx-sd__read{display:flex;align-items:baseline;gap:8px}
.fx-sd__idx{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.14em;color:#C8FF00}
.fx-sd__name{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.2em;color:#8492A2}
.fx-sd__hint{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;
  color:#5B6878}
.fx-sd__scrub{position:absolute;left:20px;right:20px;bottom:16px;display:flex;align-items:center;gap:10px}
.fx-sd__scrubLabel{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.18em;
  color:#5B6878}
.fx-sd__scrub input{flex:1;height:18px;accent-color:#C8FF00;cursor:pointer}
.fx-sd__scrub input:focus-visible{outline:2px solid #C8FF00;outline-offset:3px}
@media (prefers-reduced-motion:reduce){
  .fx-sd__stage{scroll-behavior:auto}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#E9EFF6] font-sans">
  <div class="fx-sd__stage absolute inset-0 cursor-grab overflow-hidden outline-none [perspective:1200px] [perspective-origin:50%_44%] [touch-action:pan-y]" data-stage tabindex="0" role="slider" aria-label="Card deck rotation" aria-valuemin="0" aria-valuemax="7" aria-valuenow="0">
    <div class="pointer-events-none absolute left-1/2 top-[56%] -ml-40 h-[130px] w-[320px] bg-[radial-gradient(ellipse_at_center,rgba(236,72,153,0.16),transparent_68%)] blur-[2px]" aria-hidden="true"></div>
    <div class="fx-sd__ring absolute left-1/2 top-[47%] h-0 w-0 [transform-style:preserve-3d] [transform:rotateX(-6deg)_rotateY(0deg)] will-change-transform" data-ring>
${cards}
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-5 top-4 flex items-baseline justify-between">
    <div class="flex items-baseline gap-2">
      <span class="font-mono text-[9px] tracking-[0.14em] text-[#C8FF00]" data-index>01</span>
      <span class="font-mono text-[8px] tracking-[0.2em] text-[#8492A2]" data-name>LINE-UP</span>
    </div>
    <p class="m-0 font-mono text-[7px] tracking-[0.16em] text-[#5B6878]">DRAG · SCRUB · ← →</p>
  </div>

  <label class="absolute inset-x-5 bottom-4 flex items-center gap-2.5">
    <span class="font-mono text-[7px] tracking-[0.18em] text-[#5B6878]">DECK</span>
    <input class="h-[18px] flex-1 cursor-pointer accent-[#C8FF00]" type="range" min="0" max="7" step="0.01" value="0" data-scrub aria-label="Rotate the card deck" />
  </label>
</div>
`;

const twCss = `
.fx-sd__stage:focus-visible{outline:2px solid #C8FF00;outline-offset:-4px}
.fx-sd__stage.is-drag{cursor:grabbing}
.fx-sd__card{position:absolute;left:-62px;top:-82px;width:124px;height:164px;border-radius:23px;border:5px solid #F6BC3E;padding:11px 12px 12px;display:flex;flex-direction:column;justify-content:space-between;background:#141B24;transform-style:preserve-3d;backface-visibility:hidden;box-shadow:0 22px 40px rgba(0,0,0,0.55)}
.fx-sd__card:nth-child(1){transform:rotateY(0deg) translateZ(212px)}
.fx-sd__card:nth-child(2){transform:rotateY(45deg) translateZ(212px)}
.fx-sd__card:nth-child(3){transform:rotateY(90deg) translateZ(212px)}
.fx-sd__card:nth-child(4){transform:rotateY(135deg) translateZ(212px)}
.fx-sd__card:nth-child(5){transform:rotateY(180deg) translateZ(212px)}
.fx-sd__card:nth-child(6){transform:rotateY(225deg) translateZ(212px)}
.fx-sd__card:nth-child(7){transform:rotateY(270deg) translateZ(212px)}
.fx-sd__card:nth-child(8){transform:rotateY(315deg) translateZ(212px)}
.fx-sd__card--pink{background:#2A0A1C;box-shadow:0 22px 40px rgba(0,0,0,0.55),inset 0 0 26px rgba(236,72,153,0.45)}
.fx-sd__card--lime{background:#141F03;box-shadow:0 22px 40px rgba(0,0,0,0.55),inset 0 0 26px rgba(200,255,0,0.35)}
.fx-sd__card--violet{background:#180F2C;box-shadow:0 22px 40px rgba(0,0,0,0.55),inset 0 0 26px rgba(139,108,255,0.45)}
.fx-sd__card--cyan{background:#04201E;box-shadow:0 22px 40px rgba(0,0,0,0.55),inset 0 0 26px rgba(55,230,210,0.4)}
.fx-sd__card--amber{background:#291804;box-shadow:0 22px 40px rgba(0,0,0,0.55),inset 0 0 26px rgba(255,179,71,0.4)}
.fx-sd__card--coral{background:#2B0E10;box-shadow:0 22px 40px rgba(0,0,0,0.55),inset 0 0 26px rgba(255,107,107,0.4)}
.fx-sd__card--blue{background:#08152E;box-shadow:0 22px 40px rgba(0,0,0,0.55),inset 0 0 26px rgba(77,124,254,0.45)}
.fx-sd__card--bone{background:#221E16;box-shadow:0 22px 40px rgba(0,0,0,0.55),inset 0 0 26px rgba(242,233,255,0.28)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const ring = root.querySelector('[data-ring]');
  const scrub = root.querySelector('[data-scrub]');
  const indexEl = root.querySelector('[data-index]');
  const nameEl = root.querySelector('[data-name]');
  const ac = new AbortController();
  const signal = ac.signal;
  const names = Array.from(root.querySelectorAll('.fx-sd__label')).map((el) => el.textContent);
  const nums = Array.from(root.querySelectorAll('.fx-sd__num')).map((el) => el.textContent);
  let turn = 0;
  let drag = false;
  let startX = 0;
  let startTurn = 0;

  function paint() {
    ring.style.transform = 'rotateX(-6deg) rotateY(' + (-turn * 45).toFixed(2) + 'deg)';
    const i = Math.round(turn) % 8;
    const slot = (i + 8) % 8;
    indexEl.textContent = nums[slot];
    nameEl.textContent = names[slot];
    stage.setAttribute('aria-valuenow', String(slot));
    scrub.value = String(turn % 8);
  }

  scrub.addEventListener('input', () => {
    turn = Number(scrub.value);
    paint();
  }, { signal });

  stage.addEventListener('pointerdown', (event) => {
    drag = true;
    startX = event.clientX;
    startTurn = turn;
    stage.classList.add('is-drag');
    if (stage.setPointerCapture) {
      try { stage.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    }
  }, { signal });

  stage.addEventListener('pointermove', (event) => {
    if (!drag) return;
    turn = startTurn + (event.clientX - startX) / 46;
    paint();
  }, { signal });

  function endDrag() {
    if (!drag) return;
    drag = false;
    stage.classList.remove('is-drag');
    turn = Math.round(turn);
    paint();
  }

  stage.addEventListener('pointerup', endDrag, { signal });
  stage.addEventListener('pointercancel', endDrag, { signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    turn = Math.round(turn) + (event.key === 'ArrowRight' ? 1 : -1);
    paint();
  }, { signal });

  paint();

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sd',
  componentName: 'ScrollSpinCardDeck'
});

export const mount = component.mount;
export const code = component.code;
export default component;
