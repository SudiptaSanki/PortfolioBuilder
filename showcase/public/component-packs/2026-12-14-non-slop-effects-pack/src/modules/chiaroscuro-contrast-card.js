import { define } from '../_kit.js';

/* 12 — Chiaroscuro contrast card
   A black-and-white portrait graded down to two tones, with the caption
   block sitting in the shadow. Pointer position slides the caption and the
   falloff against each other. */

export const meta = {
  slug: 'chiaroscuro-contrast-card',
  name: 'Chiaroscuro contrast card',
  group: 'Cinematic Lighting & Cutout Presets',
  blurb: 'A black-and-white portrait pulled down to two tones with a deep shadow falloff and an editorial caption that slides against the light as the pointer moves.',
  hint: 'move to slide the caption'
};

const IMG = 'https://images.unsplash.com/photo-1770894807527-c1d9ffbc0a09?auto=format&amp;fit=crop&amp;w=900&amp;h=620&q=80';

const html = `
<div class="fx-cc" data-root>
  <div class="fx-cc__stage" data-stage tabindex="0" role="img" aria-label="High contrast black and white portrait with an editorial caption that slides as the pointer moves.">
    <img class="fx-cc__photo" loading="lazy" decoding="async" src="${IMG}" alt="A young man in a wide-collar shirt, lit hard from one side" />
    <span class="fx-cc__crush" aria-hidden="true"></span>
    <span class="fx-cc__fall" data-fall aria-hidden="true"></span>
    <span class="fx-cc__edge" aria-hidden="true"></span>

    <div class="fx-cc__copy" data-copy>
      <span class="fx-cc__num">03</span>
      <span class="fx-cc__rule" aria-hidden="true"></span>
      <h3 class="fx-cc__title">Two<br />tones</h3>
      <p class="fx-cc__body">One light, one wall, nothing else in the frame. Everything above the shoulder is held, everything below goes to zero.</p>
    </div>

    <span class="fx-cc__mark fx-cc__mark--a" aria-hidden="true">HIGHLIGHT 92</span>
    <span class="fx-cc__mark fx-cc__mark--b" aria-hidden="true">SHADOW 04</span>
  </div>

  <div class="fx-cc__hud">
    <span class="fx-cc__tag">CONTRAST · TWO TONE</span>
    <span class="fx-cc__read" data-read>FALLOFF 34%</span>
  </div>
  <p class="fx-cc__hint">MOVE TO SLIDE · ARROWS NUDGE · ENTER</p>
</div>
`;

const css = `
.fx-cc{position:relative;width:100%;height:100%;overflow:hidden;background:#07070A;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-cc *,.fx-cc *::before,.fx-cc *::after{box-sizing:border-box}
.fx-cc__stage{position:absolute;inset:0;overflow:hidden;isolation:isolate;outline:none;cursor:ew-resize;touch-action:pan-y}
.fx-cc__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-cc__photo{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;
  object-position:52% 24%;filter:grayscale(1) contrast(1.5) brightness(.82)}
.fx-cc__crush{position:absolute;inset:0;mix-blend-mode:multiply;
  background:linear-gradient(180deg,rgba(4,4,6,.1) 0%,rgba(4,4,6,.42) 52%,rgba(2,2,4,.96) 100%)}
.fx-cc__fall{position:absolute;inset:0;will-change:background;
  background:linear-gradient(100deg,rgba(0,0,0,0) 30%,rgba(2,2,4,.6) 62%,rgba(2,2,4,.97) 100%)}
.fx-cc__edge{position:absolute;inset:10px;border:1px solid rgba(241,245,249,.1);pointer-events:none}
.fx-cc__copy{position:absolute;left:20px;bottom:46px;max-width:58%;will-change:transform}
.fx-cc__num{display:block;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.24em;color:#8B5CF6}
.fx-cc__rule{display:block;width:26px;height:1px;margin:7px 0 9px;background:rgba(241,245,249,.5)}
.fx-cc__title{margin:0;font-size:clamp(24px,6.6cqw,42px);font-weight:600;line-height:.86;letter-spacing:-.045em;
  color:#F8FAFC;text-shadow:0 2px 24px rgba(0,0,0,.9)}
.fx-cc__body{margin:9px 0 0;max-width:30ch;font-size:9.5px;line-height:1.5;color:#A6AEBC;
  text-shadow:0 1px 12px rgba(0,0,0,.9)}
.fx-cc__mark{position:absolute;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.18em;color:rgba(241,245,249,.75)}
.fx-cc__mark--a{right:16px;top:38%}
.fx-cc__mark--b{right:16px;top:46%;color:rgba(241,245,249,.35)}
.fx-cc__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-cc__tag,.fx-cc__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-cc__tag{color:#C4B5FD}
.fx-cc__read{color:#8B5CF6;font-variant-numeric:tabular-nums}
.fx-cc__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:6}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#07070A] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-cc__stage absolute inset-0 cursor-ew-resize overflow-hidden outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="High contrast black and white portrait with an editorial caption that slides as the pointer moves.">
    <img class="fx-cc__photo absolute inset-0 block h-full w-full object-cover" loading="lazy" decoding="async" src="${IMG}" alt="A young man in a wide-collar shirt, lit hard from one side" />
    <span class="fx-cc__crush absolute inset-0 mix-blend-multiply" aria-hidden="true"></span>
    <span class="fx-cc__fall absolute inset-0" data-fall aria-hidden="true"></span>
    <span class="pointer-events-none absolute inset-2.5 border border-[rgba(241,245,249,0.1)]" aria-hidden="true"></span>

    <div class="fx-cc__copy absolute bottom-11 left-5 max-w-[58%]" data-copy>
      <span class="fx-cc__num">03</span>
      <span class="fx-cc__rule" aria-hidden="true"></span>
      <h3 class="fx-cc__title">Two<br />tones</h3>
      <p class="fx-cc__body">One light, one wall, nothing else in the frame. Everything above the shoulder is held, everything below goes to zero.</p>
    </div>

    <span class="pointer-events-none absolute right-4 top-[38%] font-mono text-[7px] tracking-[0.18em] text-[rgba(241,245,249,0.75)]" aria-hidden="true">HIGHLIGHT 92</span>
    <span class="pointer-events-none absolute right-4 top-[46%] font-mono text-[7px] tracking-[0.18em] text-[rgba(241,245,249,0.35)]" aria-hidden="true">SHADOW 04</span>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-cc__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#C4B5FD]">CONTRAST · TWO TONE</span>
    <span class="fx-cc__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#8B5CF6]" data-read>FALLOFF 34%</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">MOVE TO SLIDE · ARROWS NUDGE · ENTER</p>
</div>
`;

const twCss = `
.fx-cc__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-cc__photo{object-position:52% 24%;filter:grayscale(1) contrast(1.5) brightness(0.82)}
.fx-cc__crush{background:linear-gradient(180deg,rgba(4,4,6,0.1)_0%,rgba(4,4,6,0.42)_52%,rgba(2,2,4,0.96)_100%)}
.fx-cc__fall{will-change:background;background:linear-gradient(100deg,rgba(0,0,0,0)_30%,rgba(2,2,4,0.6)_62%,rgba(2,2,4,0.97)_100%)}
.fx-cc__num{display:block;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.24em;color:#8B5CF6}
.fx-cc__rule{display:block;width:26px;height:1px;margin:7px 0 9px;background:rgba(241,245,249,0.5)}
.fx-cc__title{margin:0;font-size:clamp(24px,6.6cqw,42px);font-weight:600;line-height:0.86;letter-spacing:-0.045em;color:#F8FAFC;text-shadow:0 2px 24px rgba(0,0,0,0.9)}
.fx-cc__body{margin:9px 0 0;max-width:30ch;font-size:9.5px;line-height:1.5;color:#A6AEBC;text-shadow:0 1px 12px rgba(0,0,0,0.9)}
.fx-cc__copy{will-change:transform}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const copy = root.querySelector('[data-copy]');
  const fall = root.querySelector('[data-fall]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;

  let width = stage.clientWidth || 660;
  let px = 0.5;
  let goal = 0.5;
  let raf = 0;
  let idle = true;
  let phase = 0;

  function paint() {
    fall.style.background = 'linear-gradient(' + (72 + px * 56).toFixed(0) + 'deg, rgba(0,0,0,0) ' +
      (18 + px * 26).toFixed(0) + '%, rgba(2,2,4,.62) ' + (54 + px * 12).toFixed(0) + '%, rgba(2,2,4,.97) 100%)';
    copy.style.transform = 'translate3d(' + ((px - 0.5) * -18).toFixed(1) + 'px,0,0)';
    read.textContent = 'FALLOFF ' + Math.round(24 + px * 46) + '%';
  }

  function measure() {
    width = stage.clientWidth || width;
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    goal = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
    idle = false;
  }, { signal });
  stage.addEventListener('pointerleave', () => { idle = true; }, { signal });

  stage.addEventListener('keydown', (event) => {
    let used = true;
    if (event.key === 'ArrowRight') goal = Math.min(1, goal + 0.06);
    else if (event.key === 'ArrowLeft') goal = Math.max(0, goal - 0.06);
    else if (event.key === 'Enter' || event.key === ' ') goal = 0.5;
    else used = false;
    if (!used) return;
    event.preventDefault();
    idle = false;
  }, { signal });

  function tick() {
    if (idle) {
      phase += 0.01;
      goal = 0.5 + Math.cos(phase) * 0.3;
    }
    px += (goal - px) * 0.08;
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  if (window.ResizeObserver) {
    const observer = new window.ResizeObserver(measure);
    observer.observe(stage);
    ac.signal.addEventListener('abort', () => observer.disconnect());
  }

  paint();
  raf = window.requestAnimationFrame(tick);
  ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cc',
  componentName: 'ChiaroscuroCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
