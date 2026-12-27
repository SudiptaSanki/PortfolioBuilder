import { define } from '../_kit.js';

/* 11 — Flip-card type ticker
   Five split-flap cells spell a rotating list of words. Each glyph is a
   card with a front and a back; the tick flips them in sequence, then
   swaps the front face without a transition so the next tick is clean. */

export const meta = {
  slug: 'flip-card-type-ticker',
  name: 'Flip-card type ticker',
  group: 'Kinetic Type',
  blurb: 'Five split-flap cells flip in sequence through a five-word rotation, each glyph a two-faced card with an auto tick, arrows and a pause.',
  hint: 'press next, or let the auto tick run'
};

const WORDS = ['DEPTH', 'TYPE', 'LAYER', 'FORM', 'EDGE'];
const CELLS = 5;

const cells = Array.from({ length: CELLS }, () =>
  `        <span class="fx-ft__cell">
          <span class="fx-ft__card" data-card>
            <span class="fx-ft__face fx-ft__face--front" data-front>D</span>
            <span class="fx-ft__face fx-ft__face--back" data-back>D</span>
          </span>
        </span>`
).join('\n');

const html = `
<div class="fx-ft" data-root>
  <div class="fx-ft__glow" aria-hidden="true"></div>
  <div class="fx-ft__stage">
    <div class="fx-ft__row" data-row aria-hidden="true">
${cells}
    </div>
    <p class="fx-ft__caption">SPLIT-FLAP · FIVE CELLS</p>
  </div>

  <div class="fx-ft__hud">
    <span class="fx-ft__tag">FLIP TICKER</span>
    <span class="fx-ft__read" data-read>WORD 01 / 05</span>
  </div>

  <div class="fx-ft__controls">
    <button class="fx-ft__btn" type="button" data-prev aria-label="Previous word">←</button>
    <button class="fx-ft__btn fx-ft__btn--auto" type="button" data-auto aria-pressed="true">AUTO</button>
    <button class="fx-ft__btn" type="button" data-next aria-label="Next word">→</button>
  </div>
  <p class="fx-ft__hint">FLIP ON A TICK · HOVER TO HOLD · CLICK A CELL</p>
</div>
`;

const css = `
.fx-ft{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(120% 110% at 50% 30%,#111E28 0%,#0D1117 50%,#070B10 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;perspective:1000px}
.fx-ft *,.fx-ft *::before,.fx-ft *::after{box-sizing:border-box}
.fx-ft__glow{position:absolute;left:50%;top:42%;width:70cqw;height:30cqw;margin:-15cqw 0 0 -35cqw;border-radius:50%;
  background:radial-gradient(ellipse at center,rgba(6,182,212,.2),transparent 68%);filter:blur(14px);pointer-events:none}
.fx-ft__stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px}
.fx-ft__row{display:flex;gap:8px;transform-style:preserve-3d}
.fx-ft__cell{position:relative;display:block;width:74px;width:clamp(38px,10.4cqw,78px);height:104px;height:clamp(56px,15cqw,110px);
  perspective:520px;background:#0A1118;border:1px solid rgba(241,245,249,.16);border-radius:5px;
  box-shadow:0 14px 26px rgba(0,0,0,.5),inset 0 0 22px rgba(6,182,212,.1)}
.fx-ft__cell::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(6,182,212,.35);z-index:3;pointer-events:none}
.fx-ft__cell::before{content:"";position:absolute;left:6%;right:6%;top:50%;height:10px;margin-top:-5px;z-index:2;pointer-events:none;
  background:linear-gradient(180deg,rgba(0,0,0,.35),transparent 40%,rgba(0,0,0,.35))}
.fx-ft__card{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .46s cubic-bezier(.5,0,.3,1);will-change:transform}
.fx-ft__cell.is-flip .fx-ft__card{transform:rotateX(180deg)}
.fx-ft__cell.is-instant .fx-ft__card{transition:none}
.fx-ft__face{position:absolute;inset:0;display:grid;place-items:center;backface-visibility:hidden;
  font-size:56px;font-size:clamp(28px,7.8cqw,60px);font-weight:600;line-height:1;letter-spacing:-.02em;
  color:#F1F5F9;text-shadow:0 1px 0 rgba(165,243,252,.5),0 8px 18px rgba(0,0,0,.5)}
.fx-ft__face--back{transform:rotateX(180deg);color:#A5F3FC}
.fx-ft__caption{margin:0;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.22em;color:#44515F}
.fx-ft__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-ft__tag,.fx-ft__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-ft__tag{color:#A5F3FC}
.fx-ft__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-ft__controls{position:absolute;left:16px;right:16px;bottom:28px;display:flex;justify-content:center;gap:6px}
.fx-ft__btn{appearance:none;border:1px solid rgba(241,245,249,.2);background:rgba(8,13,19,.7);color:#93A3B5;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:9px;letter-spacing:.14em;padding:6px 12px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s}
.fx-ft__btn:hover{color:#F1F5F9;border-color:rgba(6,182,212,.5)}
.fx-ft__btn[aria-pressed="true"]{background:#06B6D4;border-color:#06B6D4;color:#04171C;font-weight:600}
.fx-ft__btn:focus-visible{outline:2px solid #06B6D4;outline-offset:2px}
.fx-ft__hint{position:absolute;left:16px;right:16px;bottom:10px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){
  .fx-ft__card{transition:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size] [perspective:1000px]" data-root>
  <div class="pointer-events-none absolute left-1/2 top-[42%] h-[30cqw] w-[70cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.2),transparent_68%)] blur-[14px]" aria-hidden="true"></div>

  <div class="absolute inset-0 flex flex-col items-center justify-center gap-[22px]">
    <div class="flex gap-2 [transform-style:preserve-3d]" data-row aria-hidden="true">
${cells}
    </div>
    <p class="m-0 font-mono text-[7px] tracking-[0.22em] text-[#44515F]">SPLIT-FLAP · FIVE CELLS</p>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-ft__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">FLIP TICKER</span>
    <span class="fx-ft__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>WORD 01 / 05</span>
  </div>

  <div class="absolute inset-x-4 bottom-7 flex justify-center gap-1.5">
    <button class="fx-ft__btn" type="button" data-prev aria-label="Previous word">←</button>
    <button class="fx-ft__btn fx-ft__btn--auto" type="button" data-auto aria-pressed="true">AUTO</button>
    <button class="fx-ft__btn" type="button" data-next aria-label="Next word">→</button>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-2.5 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">FLIP ON A TICK · HOVER TO HOLD · CLICK A CELL</p>
</div>
`;

const twCss = `
.fx-ft__cell{position:relative;display:block;width:74px;width:clamp(38px,10.4cqw,78px);height:104px;height:clamp(56px,15cqw,110px);perspective:520px;background:#0A1118;border:1px solid rgba(241,245,249,0.16);border-radius:5px;box-shadow:0 14px 26px rgba(0,0,0,0.5),inset 0 0 22px rgba(6,182,212,0.1)}
.fx-ft__cell::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(6,182,212,0.35);z-index:3;pointer-events:none}
.fx-ft__cell::before{content:"";position:absolute;left:6%;right:6%;top:50%;height:10px;margin-top:-5px;z-index:2;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,0.35),transparent 40%,rgba(0,0,0,0.35))}
.fx-ft__card{position:absolute;inset:0;transform-style:preserve-3d;transition:transform 0.46s cubic-bezier(0.5,0,0.3,1);will-change:transform}
.fx-ft__cell.is-flip .fx-ft__card{transform:rotateX(180deg)}
.fx-ft__cell.is-instant .fx-ft__card{transition:none}
.fx-ft__face{position:absolute;inset:0;display:grid;place-items:center;backface-visibility:hidden;font-size:56px;font-size:clamp(28px,7.8cqw,60px);font-weight:600;line-height:1;letter-spacing:-0.02em;color:#F1F5F9;text-shadow:0 1px 0 rgba(165,243,252,0.5),0 8px 18px rgba(0,0,0,0.5)}
.fx-ft__face--back{transform:rotateX(180deg);color:#A5F3FC}
.fx-ft__btn{appearance:none;border:1px solid rgba(241,245,249,0.2);background:rgba(8,13,19,0.7);color:#93A3B5;font-family:ui-monospace,Menlo,monospace;font-size:9px;letter-spacing:0.14em;padding:6px 12px;border-radius:2px;cursor:pointer}
.fx-ft__btn[aria-pressed="true"]{background:#06B6D4;border-color:#06B6D4;color:#04171C;font-weight:600}
`;

function setup(root) {
  const WORDS = ['DEPTH', 'TYPE', 'LAYER', 'FORM', 'EDGE'];
  const cells = Array.from(root.querySelectorAll('.fx-ft__cell'));
  const read = root.querySelector('[data-read]');
  const autoBtn = root.querySelector('[data-auto]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0;
  let auto = !reduce;
  let timer = 0;
  let busy = false;

  function paint() {
    read.textContent = 'WORD ' + String(index + 1).padStart(2, '0') + ' / ' + String(WORDS.length).padStart(2, '0');
  }

  function show(word) {
    cells.forEach((cell, i) => {
      cell.querySelector('[data-front]').textContent = word[i] || '·';
      cell.querySelector('[data-back]').textContent = word[i] || '·';
      cell.classList.remove('is-flip', 'is-instant');
    });
  }

  function advance(direction) {
    if (busy) return;
    index = (index + direction + WORDS.length) % WORDS.length;
    const next = WORDS[index];
    paint();
    if (reduce) { show(next); return; }
    busy = true;
    cells.forEach((cell, i) => {
      const delay = i * 70;
      window.setTimeout(() => {
        cell.classList.remove('is-instant');
        cell.querySelector('[data-back]').textContent = next[i] || '·';
        cell.classList.add('is-flip');
        window.setTimeout(() => {
          cell.classList.add('is-instant');
          cell.querySelector('[data-front]').textContent = next[i] || '·';
          cell.classList.remove('is-flip');
          window.setTimeout(() => cell.classList.remove('is-instant'), 40);
        }, 480);
      }, delay);
    });
    window.setTimeout(() => { busy = false; }, cells.length * 70 + 560);
  }

  function schedule() {
    window.clearInterval(timer);
    if (!auto) return;
    timer = window.setInterval(() => advance(1), 2800);
  }

  root.querySelector('[data-next]').addEventListener('click', () => { advance(1); schedule(); }, { signal });
  root.querySelector('[data-prev]').addEventListener('click', () => { advance(-1); schedule(); }, { signal });
  autoBtn.addEventListener('click', () => {
    auto = !auto;
    autoBtn.setAttribute('aria-pressed', auto ? 'true' : 'false');
    schedule();
  }, { signal });

  cells.forEach((cell) => {
    cell.addEventListener('click', () => { advance(1); schedule(); }, { signal });
  });

  root.addEventListener('pointerenter', () => window.clearInterval(timer), { signal });
  root.addEventListener('pointerleave', schedule, { signal });
  ac.signal.addEventListener('abort', () => window.clearInterval(timer));

  show(WORDS[0]);
  autoBtn.setAttribute('aria-pressed', auto ? 'true' : 'false');
  paint();
  schedule();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ft',
  componentName: 'FlipCardTypeTicker'
});

export const mount = component.mount;
export const code = component.code;
export default component;
