import { define } from '../_kit.js';

/* 01 — Stained-glass frame
   A leaded rose-window hero: flat glass panes, dark lead, and a light
   that follows the pointer across the glass. Panes drift in parallax. */

export const meta = {
  slug: 'stained-glass-frame',
  name: 'Stained-glass frame',
  group: 'Hero & Framing',
  blurb: 'Leaded glass hero built from flat SVG panes, with a pointer-held light and a slow parallax drift.',
  hint: 'move the pointer across the window'
};

const XS = [108, 140, 172, 204, 236, 268, 312];
const ROWS = [
  [170, 206],
  [206, 240],
  [240, 274],
  [274, 310],
  [310, 330]
];
const TONES = ['#EC4899', '#C8FF00', '#8B6CFF', '#37E6D2', '#FFB347', '#1F4FD8', '#EC4899', '#8B6CFF'];

const panes = [];
for (let c = 0; c < XS.length - 1; c += 1) {
  for (let r = 0; r < ROWS.length; r += 1) {
    const x1 = XS[c];
    const x2 = XS[c + 1];
    const y1 = ROWS[r][0];
    const y2 = ROWS[r][1];
    const tone = TONES[(c * 3 + r) % TONES.length];
    const depth = (0.25 + ((c + r) % 4) * 0.22).toFixed(2);
    panes.push(`<polygon points="${x1},${y1} ${x2},${y1} ${x2},${y2} ${x1},${y2}" fill="${tone}" data-d="${depth}"/>`);
  }
}

const CENTER = [210, 170];
const ARC = [
  [108, 170],
  [122, 119],
  [159, 82],
  [210, 68],
  [261, 82],
  [298, 119],
  [312, 170]
];
for (let i = 0; i < ARC.length - 1; i += 1) {
  const a = ARC[i];
  const b = ARC[i + 1];
  const tone = TONES[(i * 2 + 1) % TONES.length];
  panes.push(`<polygon points="${CENTER[0]},${CENTER[1]} ${a[0]},${a[1]} ${b[0]},${b[1]}" fill="${tone}" data-d="0.8"/>`);
}

const leads = [];
XS.forEach((x) => leads.push(`M${x} 170V330`));
ROWS.forEach((row) => leads.push(`M108 ${row[0]}H312`));
leads.push(`M210 68V170`);

const html = `
<div class="fx-sg">
  <div class="fx-sg__glass">
    <svg class="fx-sg__art" viewBox="0 0 420 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="420" height="340" fill="#070B10"/>
      <g class="fx-sg__panes">
${panes.join('\n')}
      </g>
      <g class="fx-sg__leads" fill="none" stroke="#05080C" stroke-width="3">
${leads.map((d) => `        <path d="${d}"/>`).join('\n')}
      </g>
      <path class="fx-sg__rim" d="M108 330V170a102 102 0 0 1 204 0v160" fill="none" stroke="#05080C" stroke-width="8"/>
    </svg>
    <span class="fx-sg__light" data-light></span>
    <span class="fx-sg__sheen"></span>
  </div>
  <div class="fx-sg__copy">
    <p class="fx-sg__kicker">NIGHT ONE · 12 DEC</p>
    <h2 class="fx-sg__title">NOCTURNE<em>twenty-six</em></h2>
    <p class="fx-sg__meta">Three stages · five nights · one city block</p>
  </div>
</div>
`;

const css = `
.fx-sg{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.fx-sg *,.fx-sg *::before,.fx-sg *::after{box-sizing:border-box}
.fx-sg__glass{position:absolute;inset:0;overflow:hidden;--lx:50%;--ly:42%}
.fx-sg__art{position:absolute;inset:-3%;width:106%;height:106%;transform:translate3d(0,0,0);
  transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.fx-sg__panes polygon{mix-blend-mode:screen;opacity:.86}
.fx-sg__leads path{opacity:.9}
.fx-sg__rim{filter:drop-shadow(0 0 18px rgba(236,72,153,.18))}
.fx-sg__light{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;
  background:radial-gradient(circle 150px at var(--lx) var(--ly),rgba(255,255,255,.5),rgba(255,255,255,.12) 42%,transparent 72%)}
.fx-sg__sheen{position:absolute;top:-40%;bottom:-40%;left:-60%;width:38%;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.14),transparent);
  transform:rotate(14deg);animation:fx-sg-sweep 9s ease-in-out infinite}
@keyframes fx-sg-sweep{0%,70%{left:-60%}100%{left:130%}}
.fx-sg__copy{position:absolute;left:24px;right:24px;bottom:22px;pointer-events:none}
.fx-sg__kicker{margin:0 0 8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;
  letter-spacing:.24em;color:#C8FF00}
.fx-sg__title{margin:0;font-size:38px;line-height:.86;letter-spacing:-.05em;font-weight:500;
  text-shadow:0 2px 26px rgba(5,8,12,.75)}
.fx-sg__title em{display:block;font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:10px;letter-spacing:.36em;color:#EC4899;margin-top:9px;text-transform:uppercase}
.fx-sg__meta{margin:10px 0 0;font-size:10.5px;letter-spacing:.02em;color:#A9B6C6}
@media (prefers-reduced-motion:reduce){
  .fx-sg__art{transition:none}
  .fx-sg__sheen{animation:none;opacity:0}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#E9EFF6] font-sans">
  <div class="fx-sg__glass absolute inset-0 overflow-hidden">
    <svg class="fx-sg__art absolute -inset-[3%] h-[106%] w-[106%]" viewBox="0 0 420 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="420" height="340" fill="#070B10"/>
      <g class="fx-sg__panes">
${panes.join('\n')}
      </g>
      <g class="fx-sg__leads" fill="none" stroke="#05080C" stroke-width="3">
${leads.map((d) => `        <path d="${d}"/>`).join('\n')}
      </g>
      <path class="fx-sg__rim" d="M108 330V170a102 102 0 0 1 204 0v160" fill="none" stroke="#05080C" stroke-width="8"/>
    </svg>
    <span class="fx-sg__light pointer-events-none absolute inset-0" data-light></span>
    <span class="fx-sg__sheen pointer-events-none absolute -top-[40%] -bottom-[40%] left-[-60%] w-[38%]"></span>
  </div>
  <div class="pointer-events-none absolute inset-x-6 bottom-5">
    <p class="mb-2 font-mono text-[8.5px] tracking-[0.24em] text-[#C8FF00]">NIGHT ONE · 12 DEC</p>
    <h2 class="m-0 text-[38px] font-medium leading-[0.86] tracking-[-0.05em]">NOCTURNE<em class="mt-2 block font-mono text-[10px] not-italic uppercase tracking-[0.36em] text-[#EC4899]">twenty-six</em></h2>
    <p class="mt-2.5 text-[10.5px] text-[#A9B6C6]">Three stages · five nights · one city block</p>
  </div>
</div>
`;

const twCss = `
.fx-sg__glass{--lx:50%;--ly:42%}
.fx-sg__art{transform:translate3d(0,0,0);transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.fx-sg__panes polygon{mix-blend-mode:screen;opacity:.86}
.fx-sg__light{mix-blend-mode:screen;background:radial-gradient(circle 150px at var(--lx) var(--ly),rgba(255,255,255,.5),rgba(255,255,255,.12) 42%,transparent 72%)}
.fx-sg__sheen{background:linear-gradient(90deg,transparent,rgba(255,255,255,.14),transparent);transform:rotate(14deg);animation:fx-sg-sweep 9s ease-in-out infinite}
@keyframes fx-sg-sweep{0%,70%{left:-60%}100%{left:130%}}
@media (prefers-reduced-motion:reduce){.fx-sg__art{transition:none}.fx-sg__sheen{animation:none;opacity:0}}
`;

function setup(root) {
  const glass = root.querySelector('.fx-sg__glass');
  const art = root.querySelector('.fx-sg__art');
  const panesEls = Array.from(root.querySelectorAll('.fx-sg__panes polygon'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ac = new AbortController();
  const signal = ac.signal;

  let targetX = 0;
  let targetY = 0;
  let frame = 0;
  let raf = 0;

  function render() {
    raf = 0;
    const tilt = 'translate3d(' + targetX.toFixed(2) + 'px,' + targetY.toFixed(2) + 'px,0)';
    art.style.transform = tilt;
    panesEls.forEach((pane) => {
      const depth = parseFloat(pane.dataset.d) || 0.3;
      pane.style.transform = 'translate(' + (targetX * depth).toFixed(2) + 'px,' +
        (targetY * depth).toFixed(2) + 'px)';
    });
  }

  function onMove(event) {
    const box = root.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    const y = Math.min(1, Math.max(0, (event.clientY - box.top) / box.height));
    glass.style.setProperty('--lx', (x * 100).toFixed(1) + '%');
    glass.style.setProperty('--ly', (y * 100).toFixed(1) + '%');
    if (reduce) return;
    targetX = (0.5 - x) * 16;
    targetY = (0.5 - y) * 12;
    if (!raf) raf = window.requestAnimationFrame(render);
  }

  function onLeave() {
    targetX = 0;
    targetY = 0;
    glass.style.setProperty('--lx', '50%');
    glass.style.setProperty('--ly', '42%');
    if (!raf) raf = window.requestAnimationFrame(render);
  }

  frame = root;
  frame.addEventListener('pointermove', onMove, { signal });
  frame.addEventListener('pointerleave', onLeave, { signal });

  return () => {
    ac.abort();
    if (raf) window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sg',
  componentName: 'StainedGlassFrame'
});

export const mount = component.mount;
export const code = component.code;
export default component;
