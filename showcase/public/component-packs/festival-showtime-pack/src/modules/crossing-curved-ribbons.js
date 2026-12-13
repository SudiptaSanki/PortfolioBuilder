import { define } from '../_kit.js';

/* 02 — Crossing curved ribbons
   Two ribbons on true cubic Bézier curves cross the frame, each carrying
   running <textPath> type whose startOffset is animated. The curve data
   spans a 2050-unit artboard, cropped to the middle of the crossing. */

export const meta = {
  slug: 'crossing-curved-ribbons',
  name: 'Crossing curved ribbons',
  group: 'Hero & Framing',
  blurb: 'Two cubic-Bézier ribbons intersect across a cropped 2050-unit artboard, with animated textPath type running along each band.',
  hint: 'watch the ribbon type travel; move the pointer'
};

const PATH_A = 'M -250 218 C 180 95, 520 90, 880 166 S 1490 265, 2050 92';
const PATH_B = 'M -250 53 C 240 222, 565 231, 925 171 S 1550 53, 2050 220';

const html = `
<div class="fx-cr">
  <div class="fx-cr__board" data-board>
    <svg class="fx-cr__art" viewBox="0 0 2050 340" width="2050" height="340" aria-hidden="true">
      <path id="fx-cr-a" d="${PATH_A}" fill="none"/>
      <path id="fx-cr-b" d="${PATH_B}" fill="none"/>
      <g class="fx-cr__band" data-depth="1">
        <use href="#fx-cr-a" stroke="#EC4899" stroke-width="46" stroke-linecap="round" opacity=".92"/>
        <use href="#fx-cr-a" stroke="#0D1117" stroke-width="34" stroke-linecap="round" opacity=".28"/>
        <text class="fx-cr__type fx-cr__type--a" fill="#12030B">
          <textPath href="#fx-cr-a" startOffset="0%" data-run="a" textLength="1880" lengthAdjust="spacing">NOCTURNE 26 · FIVE NIGHTS · THREE STAGES · RIVERSIDE · NOCTURNE 26 · FIVE NIGHTS ·</textPath>
        </text>
      </g>
      <g class="fx-cr__band" data-depth="1.8">
        <use href="#fx-cr-b" stroke="#C8FF00" stroke-width="30" stroke-linecap="round" opacity=".95"/>
        <use href="#fx-cr-b" stroke="#0D1117" stroke-width="2" stroke-linecap="round" opacity=".35"/>
        <text class="fx-cr__type fx-cr__type--b" fill="#0D1117">
          <textPath href="#fx-cr-b" startOffset="0%" data-run="b" textLength="2300" lengthAdjust="spacing">GATES 17:00 · LAST ACT 23:30 · 48 ACTS · ALL AGES · GATES 17:00 · LAST ACT 23:30 ·</textPath>
        </text>
      </g>
      <circle class="fx-cr__dot" cx="880" cy="166" r="4.5" fill="#0D1117" stroke="#E9EFF6" stroke-width="1.4"/>
      <circle class="fx-cr__dot" cx="925" cy="171" r="4.5" fill="#0D1117" stroke="#E9EFF6" stroke-width="1.4"/>
    </svg>
  </div>

  <div class="fx-cr__copy">
    <p class="fx-cr__kicker">THE CROSSING</p>
    <h2 class="fx-cr__title">Two rivers,<br/>one night.</h2>
    <p class="fx-cr__meta">Riverside stage · gates 17:00</p>
  </div>
  <span class="fx-cr__tag">STAGE 02 — RIVERBEND</span>
</div>
`;

const css = `
.fx-cr{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.fx-cr *,.fx-cr *::before,.fx-cr *::after{box-sizing:border-box}
.fx-cr__board{position:absolute;inset:0;overflow:hidden}
.fx-cr__board::after{content:'';position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(13,17,23,.35) 0%,transparent 34%,rgba(13,17,23,.82) 100%)}
.fx-cr__art{position:absolute;left:50%;top:50%;margin:-170px 0 0 -1025px;
  transition:transform .7s cubic-bezier(.2,.7,.2,1)}
.fx-cr__band use{filter:drop-shadow(0 8px 26px rgba(0,0,0,.45))}
.fx-cr__band use{transition:opacity .4s}
.fx-cr__type{font-family:'Commit Mono',ui-monospace,monospace;font-size:13px;font-weight:600;
  letter-spacing:.26em;text-transform:uppercase}
.fx-cr__type--a{opacity:.92}
.fx-cr__type--b{opacity:.95}
.fx-cr__dot{animation:fx-cr-pulse 2.4s ease-in-out infinite}
@keyframes fx-cr-pulse{0%,100%{opacity:.35}50%{opacity:1}}
.fx-cr__copy{position:absolute;left:24px;bottom:24px;max-width:250px}
.fx-cr__kicker{margin:0 0 9px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;
  letter-spacing:.28em;color:#C8FF00}
.fx-cr__title{margin:0;font-size:37px;line-height:.94;letter-spacing:-.045em;font-weight:500}
.fx-cr__meta{margin:10px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;
  letter-spacing:.1em;color:#8492A2}
.fx-cr__tag{position:absolute;right:20px;bottom:24px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.18em;color:#5B6878;writing-mode:vertical-rl}
@media (prefers-reduced-motion:reduce){
  .fx-cr__art{transition:none}
  .fx-cr__dot{animation:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#E9EFF6] font-sans">
  <div class="fx-cr__board absolute inset-0 overflow-hidden" data-board>
    <svg class="fx-cr__art absolute left-1/2 top-1/2 -ml-[1025px] -mt-[170px]" viewBox="0 0 2050 340" width="2050" height="340" aria-hidden="true">
      <path id="fx-cr-a-tw" d="${PATH_A}" fill="none"/>
      <path id="fx-cr-b-tw" d="${PATH_B}" fill="none"/>
      <g class="fx-cr__band" data-depth="1">
        <use href="#fx-cr-a-tw" stroke="#EC4899" stroke-width="46" stroke-linecap="round" opacity=".92"/>
        <use href="#fx-cr-a-tw" stroke="#0D1117" stroke-width="34" stroke-linecap="round" opacity=".28"/>
        <text class="fx-cr__type" fill="#12030B"><textPath href="#fx-cr-a-tw" startOffset="0%" data-run="a" textLength="1880" lengthAdjust="spacing">NOCTURNE 26 · FIVE NIGHTS · THREE STAGES · RIVERSIDE · NOCTURNE 26 · FIVE NIGHTS ·</textPath></text>
      </g>
      <g class="fx-cr__band" data-depth="1.8">
        <use href="#fx-cr-b-tw" stroke="#C8FF00" stroke-width="30" stroke-linecap="round" opacity=".95"/>
        <use href="#fx-cr-b-tw" stroke="#0D1117" stroke-width="2" stroke-linecap="round" opacity=".35"/>
        <text class="fx-cr__type" fill="#0D1117"><textPath href="#fx-cr-b-tw" startOffset="0%" data-run="b" textLength="2300" lengthAdjust="spacing">GATES 17:00 · LAST ACT 23:30 · 48 ACTS · ALL AGES · GATES 17:00 · LAST ACT 23:30 ·</textPath></text>
      </g>
      <circle class="fx-cr__dot" cx="880" cy="166" r="4.5" fill="#0D1117" stroke="#E9EFF6" stroke-width="1.4"/>
      <circle class="fx-cr__dot" cx="925" cy="171" r="4.5" fill="#0D1117" stroke="#E9EFF6" stroke-width="1.4"/>
    </svg>
  </div>
  <div class="absolute bottom-6 left-6 max-w-[250px]">
    <p class="mb-2 font-mono text-[8.5px] tracking-[0.28em] text-[#C8FF00]">THE CROSSING</p>
    <h2 class="m-0 text-[37px] font-medium leading-[0.94] tracking-[-0.045em]">Two rivers,<br/>one night.</h2>
    <p class="mt-2.5 font-mono text-[9px] tracking-[0.1em] text-[#8492A2]">Riverside stage · gates 17:00</p>
  </div>
  <span class="absolute bottom-6 right-5 font-mono text-[8px] tracking-[0.18em] text-[#5B6878] [writing-mode:vertical-rl]">STAGE 02 — RIVERBEND</span>
</div>
`;

const twCss = `
.fx-cr__board::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(13,17,23,0.35) 0%,transparent 34%,rgba(13,17,23,0.82) 100%)}
.fx-cr__art{transition:transform .7s cubic-bezier(.2,.7,.2,1)}
.fx-cr__band use{filter:drop-shadow(0 8px 26px rgba(0,0,0,.45))}
.fx-cr__type{font-family:'Commit Mono',ui-monospace,monospace;font-size:13px;font-weight:600;letter-spacing:.26em;text-transform:uppercase}
.fx-cr__dot{animation:fx-cr-pulse 2.4s ease-in-out infinite}
@keyframes fx-cr-pulse{0%,100%{opacity:.35}50%{opacity:1}}
@media (prefers-reduced-motion:reduce){.fx-cr__art{transition:none}.fx-cr__dot{animation:none}}
`;

function setup(root) {
  const art = root.querySelector('.fx-cr__art');
  const bands = Array.from(root.querySelectorAll('.fx-cr__band'));
  const paths = Array.from(root.querySelectorAll('textPath[data-run]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ac = new AbortController();
  const signal = ac.signal;

  let offsetA = 0;
  let offsetB = 0;
  let raf = 0;
  let last = 0;

  function tick(time) {
    if (!last) last = time;
    const delta = Math.min(64, time - last);
    last = time;
    offsetA = (offsetA + delta * 0.0045) % 100;
    offsetB = (offsetB - delta * 0.0032 + 100) % 100;
    paths.forEach((path) => {
      const value = path.dataset.run === 'a' ? offsetA : offsetB;
      path.setAttribute('startOffset', value.toFixed(2) + '%');
    });
    raf = window.requestAnimationFrame(tick);
  }

  if (!reduce && paths.length) {
    raf = window.requestAnimationFrame(tick);
  } else {
    offsetA = 38;
    offsetB = 62;
    paths.forEach((path, i) => path.setAttribute('startOffset', (i === 0 ? 38 : 62) + '%'));
  }

  function move(event) {
    if (reduce) return;
    const box = root.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    art.style.transform = 'translate3d(' + (x * -22).toFixed(2) + 'px,' + (y * -14).toFixed(2) + 'px,0)';
    bands.forEach((band) => {
      const depth = parseFloat(band.dataset.depth) || 1;
      band.style.transform = 'translate(' + (x * 12 * depth).toFixed(2) + 'px,' + (y * 8 * depth).toFixed(2) + 'px)';
    });
  }

  function leave() {
    art.style.transform = '';
    bands.forEach((band) => { band.style.transform = ''; });
  }

  root.addEventListener('pointermove', move, { signal });
  root.addEventListener('pointerleave', leave, { signal });

  return () => {
    ac.abort();
    if (raf) window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cr',
  componentName: 'CrossingCurvedRibbons'
});

export const mount = component.mount;
export const code = component.code;
export default component;
