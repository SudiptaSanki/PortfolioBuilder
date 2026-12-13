import { define } from '../_kit.js';

/* 08 — Scroll word highlight
   A paragraph that reads itself as you scroll: each word lights in
   sequence, the current word holds magenta, and a rail reports progress. */

export const meta = {
  slug: 'scroll-word-highlight',
  name: 'Scroll word highlight',
  group: 'Scroll & Motion',
  blurb: 'Scroll-linked word reveal: dim type lights word by word, the current word holds an accent, and a rail tracks progress.',
  hint: 'scroll inside the panel'
};

const TEXT =
  'Five nights is not a long time until the lights go down. The river stage opens at dusk with brass and low fog; the kiln yard answers at ten with bass you feel in the floor; the attic keeps going until the last train, acoustic and close enough to hear the strings. Come for one set, stay for the whole night, leave when the gates close at half past eleven.'

const words = TEXT.split(' ');

const html = `
<div class="fx-sw">
  <div class="fx-sw__scroller" data-scroller tabindex="0" aria-label="Scrolling story">
    <div class="fx-sw__intro">
      <p class="fx-sw__kicker">A NOTE ON THE WEEK</p>
      <h2 class="fx-sw__title">Read it<br/>in the dark.</h2>
    </div>

    <p class="fx-sw__para" data-para>
${words.map((word, i) => `<span class="fx-sw__w" data-w="${i}">${word}</span>`).join('\n')}
    </p>

    <div class="fx-sw__after">
      <p class="fx-sw__afterKicker">KEEP SCROLLING</p>
      <p class="fx-sw__afterCopy">The rail on the right is the only progress bar you get. No percentages, no dots.</p>
      <div class="fx-sw__end">END OF NOTE · NOCTURNE 26</div>
    </div>
  </div>

  <div class="fx-sw__rail" aria-hidden="true"><span class="fx-sw__fill" data-fill></span></div>
  <span class="fx-sw__count" data-count>00 / 00</span>
</div>
`;

const css = `
.fx-sw{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.fx-sw *,.fx-sw *::before,.fx-sw *::after{box-sizing:border-box}
.fx-sw__scroller{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;
  padding:30px 42px 90px 24px;scrollbar-width:none;outline:none}
.fx-sw__scroller::-webkit-scrollbar{display:none}
.fx-sw__scroller:focus-visible{outline:2px solid #C8FF00;outline-offset:-4px}
.fx-sw__kicker{margin:0 0 10px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.26em;color:#EC4899}
.fx-sw__title{margin:0 0 34px;font-size:32px;line-height:.95;letter-spacing:-.045em;font-weight:500}
.fx-sw__para{margin:0;font-size:19px;line-height:1.5;letter-spacing:-.02em;font-weight:500;
  max-width:330px}
.fx-sw__w{color:#39485A;transition:color .18s ease-out}
.fx-sw__w.is-on{color:#D7E2EE}
.fx-sw__w.is-now{color:#EC4899}
.fx-sw__after{padding-top:80px}
.fx-sw__afterKicker{margin:0 0 8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.2em;color:#C8FF00}
.fx-sw__afterCopy{margin:0 0 26px;max-width:300px;font-size:11px;line-height:1.6;color:#8492A2}
.fx-sw__end{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.18em;
  color:#5B6878;padding-top:14px;border-top:1px solid rgba(233,239,246,.1)}
.fx-sw__rail{position:absolute;right:18px;top:30px;bottom:30px;width:2px;background:rgba(233,239,246,.12)}
.fx-sw__fill{display:block;width:100%;height:0;background:#C8FF00;transition:height .08s linear}
.fx-sw__count{position:absolute;right:10px;bottom:10px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.1em;color:#5B6878;writing-mode:vertical-rl}
@media (prefers-reduced-motion:reduce){.fx-sw__w,.fx-sw__fill{transition:none}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#E9EFF6] font-sans">
  <div class="fx-sw__scroller absolute inset-0 overflow-y-auto overscroll-contain pb-[90px] pl-6 pr-[42px] pt-[30px]" data-scroller tabindex="0" aria-label="Scrolling story">
    <div>
      <p class="mb-2.5 font-mono text-[8px] tracking-[0.26em] text-[#EC4899]">A NOTE ON THE WEEK</p>
      <h2 class="mb-[34px] mt-0 text-[32px] font-medium leading-[0.95] tracking-[-0.045em]">Read it<br/>in the dark.</h2>
    </div>

    <p class="m-0 max-w-[330px] text-[19px] font-medium leading-[1.5] tracking-[-0.02em]" data-para>
${words.map((word, i) => `<span class="fx-sw__w" data-w="${i}">${word}</span>`).join('\n')}
    </p>

    <div class="pt-20">
      <p class="mb-2 font-mono text-[8px] tracking-[0.2em] text-[#C8FF00]">KEEP SCROLLING</p>
      <p class="mb-6 mt-0 max-w-[300px] text-[11px] leading-relaxed text-[#8492A2]">The rail on the right is the only progress bar you get. No percentages, no dots.</p>
      <div class="border-t border-[rgba(233,239,246,0.1)] pt-3.5 font-mono text-[7.5px] tracking-[0.18em] text-[#5B6878]">END OF NOTE · NOCTURNE 26</div>
    </div>
  </div>

  <div class="fx-sw__rail absolute bottom-[30px] right-[18px] top-[30px] w-0.5 bg-[rgba(233,239,246,0.12)]" aria-hidden="true"><span class="fx-sw__fill block h-0 w-full bg-[#C8FF00]" data-fill></span></div>
  <span class="absolute bottom-2.5 right-2.5 font-mono text-[6.5px] tracking-[0.1em] text-[#5B6878] [writing-mode:vertical-rl]" data-count>00 / 00</span>
</div>
`;

const twCss = `
.fx-sw__scroller{scrollbar-width:none}
.fx-sw__scroller::-webkit-scrollbar{display:none}
.fx-sw__scroller:focus-visible{outline:2px solid #C8FF00;outline-offset:-4px}
.fx-sw__w{color:#39485A;transition:color .18s ease-out}
.fx-sw__w.is-on{color:#D7E2EE}
.fx-sw__w.is-now{color:#EC4899}
.fx-sw__fill{transition:height .08s linear}
@media (prefers-reduced-motion:reduce){.fx-sw__w,.fx-sw__fill{transition:none}}
`;

function setup(root) {
  const scroller = root.querySelector('[data-scroller]');
  const para = root.querySelector('[data-para]');
  const words = Array.from(root.querySelectorAll('[data-w]'));
  const fill = root.querySelector('[data-fill]');
  const count = root.querySelector('[data-count]');
  const ac = new AbortController();
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame = 0;

  function paint() {
    frame = 0;
    const view = scroller.clientHeight;
    const top = para.offsetTop;
    const height = para.offsetHeight;
    const start = top - view * 0.55;
    const span = height + view * 0.42;
    const raw = (scroller.scrollTop - start) / Math.max(1, span);
    const progress = Math.max(0, Math.min(1, raw));
    const lit = Math.round(progress * words.length);
    words.forEach((word, i) => {
      word.classList.toggle('is-on', i < lit);
      word.classList.toggle('is-now', i === lit - 1);
    });
    if (fill) fill.style.height = (progress * 100).toFixed(1) + '%';
    if (count) count.textContent = String(lit).padStart(2, '0') + ' / ' + String(words.length).padStart(2, '0');
  }

  function onScroll() {
    if (frame) return;
    frame = window.requestAnimationFrame(paint);
  }

  scroller.addEventListener('scroll', onScroll, { signal: ac.signal, passive: true });
  window.addEventListener('resize', onScroll, { signal: ac.signal });

  if (reduce) {
    words.forEach((word) => word.classList.add('is-on'));
    if (fill) fill.style.height = '100%';
  }

  window.setTimeout(paint, 20);

  return () => {
    ac.abort();
    if (frame) window.cancelAnimationFrame(frame);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sw',
  componentName: 'ScrollWordHighlight'
});

export const mount = component.mount;
export const code = component.code;
export default component;
