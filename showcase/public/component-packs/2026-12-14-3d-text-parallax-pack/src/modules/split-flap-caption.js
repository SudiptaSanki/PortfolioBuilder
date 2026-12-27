import { define } from '../_kit.js';

/* 24 — Parallax split-flap caption
   A photograph with a split-flap board across its lower third. Each glyph
   is a two-faced card, so the caption turns over letter by letter; the
   pointer slides the board against the picture. */

export const meta = {
  slug: 'split-flap-caption',
  name: 'Parallax split-flap caption',
  group: 'Cutout Heroes',
  blurb: 'A photograph with a split-flap board across its lower third: the caption turns over letter by letter while the pointer slides board against picture.',
  hint: 'click the board to turn the caption'
};

const CAPTIONS = ['A STUDY IN DEPTH', 'FOUR PLANES · ONE', 'SLOW PARALLAX'];
const CELLS = 18;

const cells = Array.from({ length: CELLS }, () =>
  `        <span class="fx-sf__cell"><span class="fx-sf__card"><span class="fx-sf__face fx-sf__face--front" data-front>A</span><span class="fx-sf__face fx-sf__face--back" data-back>A</span></span></span>`
).join('\n');

const html = `
<div class="fx-sf" data-root>
  <div class="fx-sf__stage" data-stage tabindex="0" role="img" aria-label="Photograph with a split-flap caption board that turns letter by letter">
    <div class="fx-sf__photo" data-photo>
      <img loading="lazy" src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&amp;fit=crop&amp;w=860&amp;h=600&amp;q=74" alt="A modern building facade with a steel stair" decoding="async" />
      <span class="fx-sf__grade" aria-hidden="true"></span>
    </div>

    <div class="fx-sf__board" data-board>
      <div class="fx-sf__label" aria-hidden="true"><b>CAPTION</b><span data-index>01 / 03</span></div>
      <div class="fx-sf__row" data-row aria-hidden="true">
${cells}
      </div>
      <button class="fx-sf__next" type="button" data-next aria-label="Next caption">NEXT →</button>
    </div>

    <div class="fx-sf__vignette" aria-hidden="true"></div>
  </div>

  <div class="fx-sf__hud">
    <span class="fx-sf__tag">SPLIT-FLAP · PARALLAX</span>
    <span class="fx-sf__read" data-read>01 / 03</span>
  </div>
  <p class="fx-sf__hint">CLICK THE BOARD · MOVE TO SLIDE · AUTO EVERY 4S</p>
</div>
`;

const css = `
.fx-sf{position:relative;width:100%;height:100%;overflow:hidden;background:#070B10;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-sf *,.fx-sf *::before,.fx-sf *::after{box-sizing:border-box}
.fx-sf__stage{position:absolute;inset:0;overflow:hidden;outline:none;cursor:pointer;touch-action:pan-y}
.fx-sf__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-sf__photo{position:absolute;inset:-6%;will-change:transform}
.fx-sf__photo img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(.7) contrast(1.08) brightness(.82)}
.fx-sf__grade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,10,16,.55) 0%,transparent 40%,rgba(4,10,16,.8) 100%),radial-gradient(80% 60% at 50% 30%,rgba(6,182,212,.18),transparent 70%)}
.fx-sf__board{position:absolute;left:16px;right:16px;bottom:34px;padding:10px 12px 11px;border-radius:6px;
  background:rgba(6,12,17,.82);border:1px solid rgba(165,243,252,.2);backdrop-filter:blur(8px);
  box-shadow:0 20px 40px rgba(0,0,0,.5);will-change:transform}
.fx-sf__label{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:7px;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#6A7C8C}
.fx-sf__label b{color:#06B6D4;font-weight:400}
.fx-sf__row{display:flex;gap:2px;justify-content:space-between;align-items:stretch}
.fx-sf__cell{position:relative;flex:1 1 0;min-width:0;height:clamp(20px,4.4cqw,30px);perspective:340px;
  background:#0A1118;border:1px solid rgba(241,245,249,.1);border-radius:2px}
.fx-sf__cell::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(6,182,212,.22);z-index:3}
.fx-sf__card{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .4s cubic-bezier(.5,0,.3,1)}
.fx-sf__cell.is-flip .fx-sf__card{transform:rotateX(180deg)}
.fx-sf__cell.is-instant .fx-sf__card{transition:none}
.fx-sf__face{position:absolute;inset:0;display:grid;place-items:center;backface-visibility:hidden;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:clamp(8px,1.9cqw,14px);font-weight:500;color:#E7F2F8;
  letter-spacing:.02em}
.fx-sf__face--back{transform:rotateX(180deg);color:#A5F3FC}
.fx-sf__next{position:absolute;right:12px;bottom:-30px;appearance:none;border:1px solid rgba(6,182,212,.5);background:rgba(6,12,17,.8);
  color:#A5F3FC;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.16em;padding:5px 9px;border-radius:2px;cursor:pointer}
.fx-sf__next:hover{background:rgba(6,182,212,.16);color:#F1F5F9}
.fx-sf__next:focus-visible{outline:2px solid #06B6D4;outline-offset:2px}
.fx-sf__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 100% at 50% 40%,transparent 44%,rgba(3,6,9,.7) 100%)}
.fx-sf__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none;z-index:4}
.fx-sf__tag,.fx-sf__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-sf__tag{color:#A5F3FC}
.fx-sf__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-sf__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#6A7C8C;pointer-events:none;z-index:4}
@media (prefers-reduced-motion:reduce){.fx-sf__card{transition:none}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#070B10] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="absolute inset-0 cursor-pointer overflow-hidden outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Photograph with a split-flap caption board that turns letter by letter">
    <div class="fx-sf__photo absolute -inset-[6%] will-change-transform" data-photo>
      <img loading="lazy" src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&amp;fit=crop&amp;w=860&amp;h=600&amp;q=74" alt="A modern building facade with a steel stair" decoding="async" />
      <span class="fx-sf__grade" aria-hidden="true"></span>
    </div>

    <div class="fx-sf__board" data-board>
      <div class="fx-sf__label" aria-hidden="true"><b>CAPTION</b><span data-index>01 / 03</span></div>
      <div class="fx-sf__row" data-row aria-hidden="true">
${cells}
      </div>
      <button class="fx-sf__next" type="button" data-next aria-label="Next caption">NEXT →</button>
    </div>

    <div class="fx-sf__vignette" aria-hidden="true"></div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[4] flex items-baseline justify-between gap-2.5">
    <span class="fx-sf__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">SPLIT-FLAP · PARALLAX</span>
    <span class="fx-sf__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>01 / 03</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#6A7C8C]">CLICK THE BOARD · MOVE TO SLIDE · AUTO EVERY 4S</p>
</div>
`;

const twCss = `
.fx-sf__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-sf__photo img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(0.7) contrast(1.08) brightness(0.82)}
.fx-sf__grade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,10,16,0.55)_0%,transparent_40%,rgba(4,10,16,0.8)_100%),radial-gradient(80%_60%_at_50%_30%,rgba(6,182,212,0.18),transparent_70%)}
.fx-sf__board{position:absolute;left:16px;right:16px;bottom:34px;padding:10px 12px 11px;border-radius:6px;background:rgba(6,12,17,0.82);border:1px solid rgba(165,243,252,0.2);backdrop-filter:blur(8px);box-shadow:0 20px 40px rgba(0,0,0,0.5);will-change:transform}
.fx-sf__label{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:7px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.18em;color:#6A7C8C}
.fx-sf__label b{color:#06B6D4;font-weight:400}
.fx-sf__row{display:flex;gap:2px;justify-content:space-between;align-items:stretch}
.fx-sf__cell{position:relative;flex:1 1 0;min-width:0;height:clamp(20px,4.4cqw,30px);perspective:340px;background:#0A1118;border:1px solid rgba(241,245,249,0.1);border-radius:2px}
.fx-sf__cell::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(6,182,212,0.22);z-index:3}
.fx-sf__card{position:absolute;inset:0;transform-style:preserve-3d;transition:transform 0.4s cubic-bezier(0.5,0,0.3,1)}
.fx-sf__cell.is-flip .fx-sf__card{transform:rotateX(180deg)}
.fx-sf__cell.is-instant .fx-sf__card{transition:none}
.fx-sf__face{position:absolute;inset:0;display:grid;place-items:center;backface-visibility:hidden;font-family:ui-monospace,Menlo,monospace;font-size:clamp(8px,1.9cqw,14px);font-weight:500;color:#E7F2F8;letter-spacing:0.02em}
.fx-sf__face--back{transform:rotateX(180deg);color:#A5F3FC}
.fx-sf__next{position:absolute;right:12px;bottom:-30px;appearance:none;border:1px solid rgba(6,182,212,0.5);background:rgba(6,12,17,0.8);color:#A5F3FC;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.16em;padding:5px 9px;border-radius:2px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.fx-sf__card{transition:none}}
`;

function setup(root) {
  const CAPTIONS = ['A STUDY IN DEPTH', 'FOUR PLANES · ONE', 'SLOW PARALLAX'];
  const CELLS = 18;
  const stage = root.querySelector('[data-stage]');
  const photo = root.querySelector('[data-photo]');
  const board = root.querySelector('[data-board]');
  const cells = Array.from(root.querySelectorAll('.fx-sf__cell'));
  const indexLabel = root.querySelector('[data-index]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0;
  let busy = false;
  let timer = 0;
  let px = 0;
  let cx = 0;
  let raf = 0;

  function text(word) {
    return (word + ' '.repeat(CELLS)).slice(0, CELLS).split('');
  }

  function show(word) {
    const chars = text(word);
    cells.forEach((cell, i) => {
      cell.querySelector('[data-front]').textContent = chars[i] === ' ' ? '\u00a0' : chars[i];
      cell.querySelector('[data-back]').textContent = chars[i] === ' ' ? '\u00a0' : chars[i];
      cell.classList.remove('is-flip', 'is-instant');
    });
  }

  function paintLabel() {
    const label = String(index + 1).padStart(2, '0') + ' / ' + String(CAPTIONS.length).padStart(2, '0');
    read.textContent = label;
    indexLabel.textContent = label;
  }

  function advance() {
    if (busy) return;
    index = (index + 1) % CAPTIONS.length;
    const chars = text(CAPTIONS[index]);
    paintLabel();
    if (reduce) { show(CAPTIONS[index]); return; }
    busy = true;
    cells.forEach((cell, i) => {
      window.setTimeout(() => {
        cell.classList.remove('is-instant');
        cell.querySelector('[data-back]').textContent = chars[i] === ' ' ? '\u00a0' : chars[i];
        cell.classList.add('is-flip');
        window.setTimeout(() => {
          cell.classList.add('is-instant');
          cell.querySelector('[data-front]').textContent = chars[i] === ' ' ? '\u00a0' : chars[i];
          cell.classList.remove('is-flip');
          window.setTimeout(() => cell.classList.remove('is-instant'), 40);
        }, 420);
      }, i * 55);
    });
    window.setTimeout(() => { busy = false; }, CELLS * 55 + 480);
  }

  function loop() {
    cx += (px - cx) * 0.06;
    photo.style.transform = 'translate3d(' + (cx * -12).toFixed(1) + 'px,0,0)';
    board.style.transform = 'translate3d(' + (cx * 18).toFixed(1) + 'px,0,0)';
    raf = window.requestAnimationFrame(loop);
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    px = (event.clientX - rect.left) / rect.width - 0.5;
    if (reduce) { cx = px; loop(); window.cancelAnimationFrame(raf); }
  }, { signal });
  stage.addEventListener('pointerleave', () => { px = 0; }, { signal });

  stage.addEventListener('click', () => advance(), { signal });
  root.querySelector('[data-next]').addEventListener('click', (event) => {
    event.stopPropagation();
    advance();
  }, { signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowRight') {
      event.preventDefault();
      advance();
    }
  }, { signal });

  root.addEventListener('pointerenter', () => window.clearInterval(timer), { signal });
  root.addEventListener('pointerleave', () => {
    window.clearInterval(timer);
    timer = window.setInterval(advance, 4000);
  }, { signal });
  ac.signal.addEventListener('abort', () => window.clearInterval(timer));

  show(CAPTIONS[0]);
  paintLabel();
  timer = window.setInterval(advance, 4000);
  if (!reduce) {
    raf = window.requestAnimationFrame(loop);
    ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  } else {
    loop();
    window.cancelAnimationFrame(raf);
  }
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sf',
  componentName: 'SplitFlapCaption'
});

export const mount = component.mount;
export const code = component.code;
export default component;
