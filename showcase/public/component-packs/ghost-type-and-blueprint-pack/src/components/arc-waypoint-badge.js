import { define } from '../_kit.js';

/* 20 — Arc waypoint badge
   A courier badge with a one-way arc. Each press walks the marker one
   waypoint along the path and rolls the count up with it. */

export const meta = {
  slug: 'arc-waypoint-badge',
  name: 'Arc waypoint badge',
  group: 'Interactive Controls & Micro-UI',
  blurb: 'A courier badge with a one-way arc. Each press walks the marker one waypoint along the path and rolls the count up with it.',
  hint: 'press to advance'
};

const html = `
<div class="gx-aw__stage">
  <div class="gx-aw__top"><span>WAYPOINT / 20</span><span>6 STOPS · 1 PATH</span></div>
  <div class="gx-aw__card">
    <svg class="gx-aw__arc" viewBox="0 0 240 120" aria-hidden="true">
      <path class="gx-aw__track" d="M18 96 Q120 2 222 96" />
      <path class="gx-aw__trail" data-trail d="M18 96 Q120 2 222 96" />
      <g data-ticks></g>
      <circle class="gx-aw__dot" data-dot cx="18" cy="96" r="4" />
    </svg>
    <div class="gx-aw__meta">
      <span class="gx-aw__num" data-num>01</span>
      <span class="gx-aw__of">/ 06</span>
      <span class="gx-aw__state" data-state>PICKUP</span>
    </div>
    <button class="gx-aw__btn" type="button" data-next aria-label="Advance to the next waypoint">Next waypoint <b>&#8594;</b></button>
  </div>
  <div class="gx-aw__foot"><span>24H WINDOW</span><span data-read>01 / 06</span></div>
</div>
`;

const css = `
.gx-aw{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(130% 120% at 50% 0%,#16181A 0%,#0E0F10 58%,#080909 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-aw *,.gx-aw *::before,.gx-aw *::after{box-sizing:border-box}
.gx-aw__stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:40px 20px 36px}
.gx-aw__top,.gx-aw__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873}
.gx-aw__top{top:16px}
.gx-aw__foot{bottom:16px}
.gx-aw__foot [data-read]{color:#7FD8E8}
.gx-aw__card{position:relative;width:100%;max-width:360px;border:1px solid rgba(237,235,230,.16);border-radius:2px;
  background:rgba(237,235,230,.02);padding:14px 16px 12px}
.gx-aw__arc{display:block;width:100%;height:auto;overflow:visible}
.gx-aw__track{fill:none;stroke:rgba(237,235,230,.16);stroke-width:1;stroke-dasharray:3 5}
.gx-aw__trail{fill:none;stroke:#7FD8E8;stroke-width:1.4;stroke-dasharray:340;stroke-dashoffset:340;
  transition:stroke-dashoffset .62s cubic-bezier(.16,1,.3,1)}
.gx-aw__ticks circle{fill:#0E0F10;stroke:rgba(237,235,230,.35);stroke-width:1;transition:stroke .3s,fill .3s}
.gx-aw__ticks circle.is-on{fill:#7FD8E8;stroke:#7FD8E8}
.gx-aw__dot{fill:#E3A65C;filter:drop-shadow(0 0 6px rgba(227,166,92,.8))}
.gx-aw__meta{display:flex;align-items:baseline;gap:6px;margin:6px 0 10px}
.gx-aw__num{font-size:clamp(34px,11cqi,50px);font-weight:500;letter-spacing:-.04em;line-height:1;color:#EDEBE6;
  font-variant-numeric:tabular-nums}
.gx-aw__of{font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;color:#777873}
.gx-aw__state{flex:1;text-align:right;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;color:#7FD8E8}
.gx-aw__btn{display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:8px 12px;border:1px solid rgba(237,235,230,.22);
  border-radius:2px;background:transparent;color:#C9CAC4;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase;cursor:pointer;transition:background .3s,color .3s,border-color .3s}
.gx-aw__btn b{font-size:11px;line-height:1;transition:transform .3s}
.gx-aw__btn:hover{background:#EDEBE6;color:#0E0E0E;border-color:#EDEBE6}
.gx-aw__btn:hover b{transform:translateX(3px)}
.gx-aw__btn:active{transform:translateY(1px)}
.gx-aw__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #7FD8E8}
@media (max-width:520px){.gx-aw__card{max-width:100%}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full items-center justify-center overflow-hidden bg-[#0E0E0E] px-5 pb-9 pt-10 text-[#EDEBE6]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>WAYPOINT / 20</span><span>6 STOPS · 1 PATH</span>
  </div>
  <div class="relative w-full max-w-[360px] rounded-[2px] border border-[rgba(237,235,230,0.16)] bg-[rgba(237,235,230,0.02)] px-4 pb-3 pt-3.5">
    <svg class="block h-auto w-full overflow-visible" viewBox="0 0 240 120" aria-hidden="true">
      <path class="stroke-[rgba(237,235,230,0.16)]" d="M18 96 Q120 2 222 96" fill="none" stroke-width="1" stroke-dasharray="3 5" />
      <path class="stroke-[#7FD8E8] [stroke-dasharray:340] [stroke-dashoffset:340] transition-[stroke-dashoffset] duration-[620ms] ease-[cubic-bezier(.16,1,.3,1)]" data-trail d="M18 96 Q120 2 222 96" fill="none" stroke-width="1.4" />
      <g data-ticks></g>
      <circle class="fill-[#E3A65C] drop-shadow-[0_0_6px_rgba(227,166,92,0.8)]" data-dot cx="18" cy="96" r="4" />
    </svg>
    <div class="mb-2.5 mt-1.5 flex items-baseline gap-1.5">
      <span class="text-[clamp(34px,11cqi,50px)] font-medium leading-none tracking-[-0.04em] tabular-nums" data-num>01</span>
      <span class="font-mono text-[10px] text-[#777873]">/ 06</span>
      <span class="flex-1 text-right font-mono text-[8px] tracking-[0.16em] text-[#7FD8E8]" data-state>PICKUP</span>
    </div>
    <button class="inline-flex min-h-[36px] items-center gap-2 rounded-[2px] border border-[rgba(237,235,230,0.22)] bg-transparent px-3 py-2 font-mono text-[8px] uppercase tracking-[0.16em] text-[#C9CAC4] transition-colors hover:bg-[#EDEBE6] hover:text-[#0E0E0E]" type="button" data-next aria-label="Advance to the next waypoint">Next waypoint <b class="text-[11px] leading-none">&#8594;</b></button>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>24H WINDOW</span><span class="text-[#7FD8E8]" data-read>01 / 06</span>
  </div>
</div>
`;

const twCss = `
.gx-aw{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-aw [data-ticks] circle{fill:#0E0F10;stroke:rgba(237,235,230,.35);stroke-width:1;transition:stroke .3s,fill .3s}
.gx-aw [data-ticks] circle.is-on{fill:#7FD8E8;stroke:#7FD8E8}
`;

function setup(root) {
  const states = ['PICKUP', 'IN TRANSIT', 'AT HUB', 'CUSTOMS', 'ON TRUCK', 'DELIVERED'];
  const path = root.querySelector('.gx-aw__track');
  const trail = root.querySelector('[data-trail]');
  const dot = root.querySelector('[data-dot]');
  const ticks = root.querySelector('[data-ticks]');
  const next = root.querySelector('[data-next]');
  const num = root.querySelector('[data-num]');
  const state = root.querySelector('[data-state]');
  const read = root.querySelector('[data-read]');
  if (!path || !dot || !next) return () => {};
  const ac = new AbortController();
  const total = path.getTotalLength();
  const STOPS = 6;
  const points = [];
  const marks = [];
  for (let i = 0; i < STOPS; i += 1) {
    const length = (i / (STOPS - 1)) * total;
    const point = path.getPointAtLength(length);
    points.push({ length, x: point.x, y: point.y });
    if (ticks) {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', point.x.toFixed(1));
      circle.setAttribute('cy', point.y.toFixed(1));
      circle.setAttribute('r', '2.4');
      circle.setAttribute('data-mark', String(i));
      ticks.appendChild(circle);
      marks.push(circle);
    }
  }

  let index = 0;
  let raf = 0;

  const place = (progress) => {
    const length = Math.max(0, Math.min(total, progress * total));
    const point = path.getPointAtLength(length);
    dot.setAttribute('cx', point.x.toFixed(1));
    dot.setAttribute('cy', point.y.toFixed(1));
    if (trail) trail.style.strokeDashoffset = String(Math.max(0, 340 - (length / total) * 340));
  };

  const paint = () => {
    if (num) num.textContent = String(index + 1).padStart(2, '0');
    if (state) state.textContent = states[index];
    if (read) read.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(STOPS).padStart(2, '0');
    marks.forEach((mark, i) => mark.classList.toggle('is-on', i <= index));
  };

  const moveTo = (origin, target) => {
    const from = points[origin].length;
    const to = points[target].length;
    const start = performance.now();
    if (raf) cancelAnimationFrame(raf);
    const step = (now) => {
      const t = Math.min(1, (now - start) / 560);
      const eased = 1 - Math.pow(1 - t, 3);
      place((from + (to - from) * eased) / total);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };

  const advance = () => {
    const origin = index;
    index = (index + 1) % STOPS;
    paint();
    moveTo(origin, index);
  };

  next.addEventListener('click', advance, { signal: ac.signal });
  place(0);
  paint();

  return () => {
    ac.abort();
    if (raf) cancelAnimationFrame(raf);
    marks.forEach((mark) => mark.remove());
    place(0);
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-aw',
  componentName: 'ArcWaypointBadge'
});

export const mount = component.mount;
export const code = component.code;
export default component;
