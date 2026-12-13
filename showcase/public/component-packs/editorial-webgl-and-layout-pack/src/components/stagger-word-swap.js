import { define } from '../_kit.js';

/* 04 — Stagger word swap
   Four lexicon words trade places one letter at a time. Each character
   leaves and arrives on its own beat, so the word folds over instead of
   cutting. Step or pause the cycle from the controls. */

export const meta = {
  slug: 'stagger-word-swap',
  name: 'Stagger word swap',
  group: 'Editorial Typography & Masks',
  blurb: 'A headline that folds from one lexicon word to the next, letter by letter, with an index that counts the swap. Step it manually or let it cycle and pause on command.',
  hint: 'click next · pause'
};

const html = `
<div class="gx-sws__stage" data-stage>
  <div class="gx-sws__meta"><span>LEXICON / 04</span><span data-read>01 / 04</span></div>
  <p class="gx-sws__label">Editorial needs</p>
  <div class="gx-sws__box" data-box aria-live="polite"><span class="gx-sws__word" data-word>RHYTHM</span></div>
  <div class="gx-sws__row">
    <span class="gx-sws__dots" data-dots><i class="is-on"></i><i></i><i></i><i></i></span>
    <span class="gx-sws__note" data-note>RHYTHM / TENSION / BREATH / EDGE</span>
  </div>
  <div class="gx-sws__controls">
    <button class="gx-sws__btn" type="button" data-prev aria-label="Previous word">PREV</button>
    <button class="gx-sws__btn gx-sws__btn--on" type="button" data-toggle aria-pressed="false">PAUSE</button>
    <button class="gx-sws__btn" type="button" data-next aria-label="Next word">NEXT</button>
  </div>
</div>
`;

const css = `
.gx-sws{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:radial-gradient(120% 130% at 20% 10%,#161616,#0E0E0E 62%,#090909);container-type:inline-size;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-sws *,.gx-sws *::before,.gx-sws *::after{box-sizing:border-box}
.gx-sws__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;
  padding:20px 24px 18px;outline:none}
.gx-sws__meta{position:absolute;top:14px;left:24px;right:24px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.15em;color:#5D5E58}
.gx-sws__meta [data-read]{color:#FF5C39;font-variant-numeric:tabular-nums}
.gx-sws__label{margin:0 0 6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.2em;
  text-transform:uppercase;color:#8A8B84}
.gx-sws__box{display:flex;flex-wrap:nowrap;align-items:baseline;height:1.05em;overflow:hidden;
  font-size:clamp(44px,15.5cqi,94px);font-weight:500;line-height:1;letter-spacing:-.045em}
.gx-sws__word{display:flex;white-space:nowrap}
.gx-sws__ch{display:inline-block;transition:transform .5s cubic-bezier(.5,0,.15,1),opacity .4s;will-change:transform}
.gx-sws__box.is-out .gx-sws__ch{transform:translateY(-112%);opacity:.2}
.gx-sws__box.is-pre .gx-sws__ch{transform:translateY(112%);opacity:0}
.gx-sws__row{display:flex;align-items:center;gap:12px;margin-top:16px}
.gx-sws__dots{display:flex;gap:5px}
.gx-sws__dots i{width:16px;height:2px;background:rgba(242,239,233,.18);transition:background .4s}
.gx-sws__dots i.is-on{background:#C8F065}
.gx-sws__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#4A4B46;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gx-sws__controls{position:absolute;right:24px;bottom:15px;display:flex;gap:4px}
.gx-sws__btn{appearance:none;border:1px solid rgba(242,239,233,.16);background:transparent;color:#8A8B84;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.14em;padding:5px 7px;min-height:26px;
  cursor:pointer;transition:.22s}
.gx-sws__btn:hover{color:#F2EFE9;border-color:rgba(242,239,233,.4)}
.gx-sws__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-sws__btn--on{border-color:rgba(255,92,57,.5);color:#FF5C39}
.gx-sws__btn--on:hover{background:#FF5C39;color:#1A0A06}
@media (max-width:520px){.gx-sws__stage{padding:18px 16px 14px}.gx-sws__meta{left:16px;right:16px}
  .gx-sws__note{display:none}.gx-sws__controls{right:16px}}
@media (prefers-reduced-motion:reduce){.gx-sws__ch{transition-duration:.01s}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center overflow-hidden bg-[#0E0E0E] px-6 py-5 text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-6 top-3.5 flex justify-between font-mono text-[9px] tracking-[0.15em] text-[#5D5E58]">
    <span>LEXICON / 04</span><span class="tabular-nums text-[#FF5C39]" data-read>01 / 04</span>
  </div>
  <p class="mb-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#8A8B84]">Editorial needs</p>
  <div class="flex h-[1.05em] items-baseline overflow-hidden text-[clamp(44px,15.5cqi,94px)] font-medium leading-none tracking-[-0.045em]" data-box aria-live="polite"><span class="flex whitespace-nowrap" data-word>RHYTHM</span></div>
  <div class="mt-4 flex items-center gap-3">
    <span class="flex gap-1.5" data-dots><i class="h-0.5 w-4 bg-[#C8F065]"></i><i class="h-0.5 w-4 bg-[rgba(242,239,233,0.18)]"></i><i class="h-0.5 w-4 bg-[rgba(242,239,233,0.18)]"></i><i class="h-0.5 w-4 bg-[rgba(242,239,233,0.18)]"></i></span>
    <span class="truncate font-mono text-[8px] tracking-[0.14em] text-[#4A4B46]" data-note>RHYTHM / TENSION / BREATH / EDGE</span>
  </div>
  <div class="absolute bottom-3.5 right-6 flex gap-1">
    <button class="border border-[rgba(242,239,233,0.16)] bg-transparent px-1.5 py-1 font-mono text-[8.5px] tracking-[0.14em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-prev aria-label="Previous word">PREV</button>
    <button class="border border-[rgba(255,92,57,0.5)] bg-transparent px-1.5 py-1 font-mono text-[8.5px] tracking-[0.14em] text-[#FF5C39] transition hover:bg-[#FF5C39] hover:text-[#1A0A06]" type="button" data-toggle aria-pressed="false">PAUSE</button>
    <button class="border border-[rgba(242,239,233,0.16)] bg-transparent px-1.5 py-1 font-mono text-[8.5px] tracking-[0.14em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-next aria-label="Next word">NEXT</button>
  </div>
</div>
`;

const twCss = `
div[data-gx="stagger-word-swap"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="stagger-word-swap"] [data-word]{display:flex;white-space:nowrap}
div[data-gx="stagger-word-swap"] .gx-sws__ch{display:inline-block;transition:transform .5s cubic-bezier(.5,0,.15,1),opacity .4s;will-change:transform}
div[data-gx="stagger-word-swap"] [data-box].is-out .gx-sws__ch{transform:translateY(-112%);opacity:.2}
div[data-gx="stagger-word-swap"] [data-box].is-pre .gx-sws__ch{transform:translateY(112%);opacity:0}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const box = root.querySelector('[data-box]');
  const read = root.querySelector('[data-read]');
  const dots = Array.from(root.querySelectorAll('[data-dots] i'));
  const nextBtn = root.querySelector('[data-next]');
  const prevBtn = root.querySelector('[data-prev]');
  const toggle = root.querySelector('[data-toggle]');
  if (!stage || !box) return () => {};
  const ac = new AbortController();
  const words = ['RHYTHM', 'TENSION', 'BREATH', 'EDGE'];
  let index = 0;
  let paused = false;
  let timer = 0;
  let pending = 0;

  const split = (word) => {
    box.textContent = '';
    const line = document.createElement('span');
    line.className = 'gx-sws__word';
    Array.from(word).forEach((character, i) => {
      const span = document.createElement('span');
      span.className = 'gx-sws__ch';
      span.textContent = character;
      span.style.transitionDelay = i * 26 + 'ms';
      line.appendChild(span);
    });
    box.appendChild(line);
  };

  const paint = () => {
    read.textContent = '0' + (index + 1) + ' / 0' + words.length;
    dots.forEach((dot, i) => dot.classList.toggle('is-on', i === index));
  };

  const swap = (direction) => {
    clearTimeout(pending);
    box.classList.remove('is-pre');
    box.classList.add('is-out');
    pending = setTimeout(() => {
      index = (index + direction + words.length) % words.length;
      split(words[index]);
      box.classList.remove('is-out');
      box.classList.add('is-pre');
      void box.offsetWidth;
      box.classList.remove('is-pre');
      paint();
    }, 360);
  };

  const cycle = () => {
    timer = setTimeout(() => {
      if (!paused) swap(1);
      cycle();
    }, 2500);
  };

  const press = (event) => {
    paused = true;
    toggle.textContent = 'PLAY';
    toggle.setAttribute('aria-pressed', 'true');
    swap(event.__dir || 1);
  };

  nextBtn.addEventListener('click', () => press({ __dir: 1 }), { signal: ac.signal });
  prevBtn.addEventListener('click', () => press({ __dir: -1 }), { signal: ac.signal });
  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.textContent = paused ? 'PLAY' : 'PAUSE';
    toggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
  }, { signal: ac.signal });
  stage.addEventListener('click', (event) => {
    if (event.target.closest('button')) return;
    press({ __dir: 1 });
  }, { signal: ac.signal });

  split(words[0]);
  paint();
  cycle();

  return () => {
    ac.abort();
    clearTimeout(timer);
    clearTimeout(pending);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-sws',
  componentName: 'StaggerWordSwap'
});

export const mount = component.mount;
export const code = component.code;
export default component;
