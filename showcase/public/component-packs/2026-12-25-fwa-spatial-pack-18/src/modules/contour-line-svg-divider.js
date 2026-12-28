import { define } from '../_kit.js';

/* 17 — Contour line SVG divider
   A topographic divider of seven live SVG contour lines. The pointer raises
   a swell under itself, the lines roll slowly when idle, and the Depth
   button cycles Low / Mid / High amplitude. Reduced motion paints one frame. */

export const meta = {
  slug: 'contour-line-svg-divider',
  name: 'Contour line SVG divider',
  group: 'ASCII & Generative Type',
  blurb: 'A topographic SVG divider of seven contour lines that swell under the pointer and roll slowly while idle. The Depth button cycles Low, Mid and High amplitude, and the divider sits between two tidy section labels.',
  hint: 'move the pointer along the lines · press Depth to raise them'
};

const LINES = 7;

let paths = '';
for (let i = 0; i < LINES; i += 1) {
  paths += '<path class="fx-cld__line" data-line="' + i + '" d="M 0 ' + (40 + i * 22) + ' L 720 ' + (40 + i * 22) + '" fill="none" stroke-width="' + (i === 3 ? 2 : 1.25) + '" stroke-linecap="round"/>';
}

const html = `
<div class="fx-cld__inner" data-root>
  <div class="fx-cld__head">
    <span class="fx-cld__label">Chapter 03</span>
    <button class="fx-cld__depth" type="button" data-depth>Depth · Mid</button>
  </div>
  <div class="fx-cld__stage" data-stage>
    <svg class="fx-cld__svg" viewBox="0 0 720 200" preserveAspectRatio="none" aria-hidden="true">
${paths}
    </svg>
    <span class="fx-cld__marker" data-marker aria-hidden="true"></span>
  </div>
  <div class="fx-cld__foot">
    <span class="fx-cld__read" data-read>Depth · Mid · swell 0.00</span>
    <span class="fx-cld__label fx-cld__label--right">Archive terrain</span>
  </div>
</div>
`;

const css = `
.fx-cld{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-cld,.fx-cld *,.fx-cld *::before,.fx-cld *::after{box-sizing:border-box}
.fx-cld__inner{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;gap:8px;padding:18px 18px 14px;background:radial-gradient(88% 82% at 50% 40%,#162432 0%,#0C0F14 62%,#080B10 100%)}
.fx-cld__head,.fx-cld__foot{display:flex;align-items:center;justify-content:space-between;gap:12px}
.fx-cld__label{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:#B7C2CF}
.fx-cld__label--right{color:rgba(183,194,207,.6)}
.fx-cld__depth{appearance:none;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(245,158,11,.5);background:rgba(245,158,11,.14);color:#FDE68A;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-cld__depth:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-cld__depth:active{transform:scale(.95)}
@media (hover:hover){.fx-cld__depth:hover{background:#F59E0B;border-color:#F59E0B;color:#1A1206}}
.fx-cld__stage{position:relative;flex:1;min-height:0;border-radius:18px;border:1px solid rgba(234,240,246,.1);overflow:hidden;background:#0A0E15;cursor:crosshair;touch-action:none}
.fx-cld__svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-cld__line{stroke:#7DD3FC;opacity:.62;transition:stroke .3s,opacity .3s}
.fx-cld__line[data-line="3"]{stroke:#F59E0B;opacity:.9}
.fx-cld__line[data-line="1"],.fx-cld__line[data-line="5"]{stroke:#FDE68A;opacity:.7}
.fx-cld__marker{position:absolute;top:0;bottom:0;left:0;width:1px;background:linear-gradient(180deg,transparent,rgba(245,158,11,.8),transparent);opacity:0;transition:opacity .24s;pointer-events:none}
.fx-cld__stage.is-live .fx-cld__marker{opacity:1}
.fx-cld__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7DD3FC;font-variant-numeric:tabular-nums;white-space:nowrap}
@container (max-width:390px){
  .fx-cld__inner{padding:12px 12px 10px}
  .fx-cld__label--right{display:none}
  .fx-cld__depth{padding:0 12px;font-size:10.5px}
}
@media (prefers-reduced-motion:reduce){
  .fx-cld__depth,.fx-cld__line,.fx-cld__marker{transition:none !important}
}
`;

const twHtml = `
<div class="fx-cld__inner absolute inset-0 flex flex-col justify-between gap-2 p-4" data-root>
  <div class="fx-cld__head flex items-center justify-between gap-3">
    <span class="fx-cld__label font-[Commit_Mono,ui-monospace,monospace] text-[8px] uppercase tracking-[0.14em]">Chapter 03</span>
    <button class="fx-cld__depth min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-depth>Depth · Mid</button>
  </div>
  <div class="fx-cld__stage relative min-h-0 flex-1 cursor-crosshair touch-none overflow-hidden rounded-2xl" data-stage>
    <svg class="fx-cld__svg absolute inset-0 block h-full w-full" viewBox="0 0 720 200" preserveAspectRatio="none" aria-hidden="true">
${paths}
    </svg>
    <span class="fx-cld__marker pointer-events-none absolute bottom-0 left-0 top-0 w-px" data-marker aria-hidden="true"></span>
  </div>
  <div class="fx-cld__foot flex items-center justify-between gap-3">
    <span class="fx-cld__read m-0 whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em]" data-read>Depth · Mid · swell 0.00</span>
    <span class="fx-cld__label fx-cld__label--right font-[Commit_Mono,ui-monospace,monospace] text-[8px] uppercase tracking-[0.14em]">Archive terrain</span>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const lines = Array.from(root.querySelectorAll('[data-line]'));
  const depthBtn = root.querySelector('[data-depth]');
  const readEl = root.querySelector('[data-read]');
  const marker = root.querySelector('[data-marker]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const DEPTHS = [
    { name: 'Low', amp: 10, next: 'Depth · Mid' },
    { name: 'Mid', amp: 22, next: 'Depth · High' },
    { name: 'High', amp: 38, next: 'Depth · Low' }
  ];
  let depth = 1;
  let px = 0.5;
  let tx = 0.5;
  let clock = 0;
  let swell = 0;
  let targetSwell = 0;
  let raf = 0;
  let last = 0;
  let alive = true;
  let visible = true;
  let token = 0;

  function lowerBound() { return 0; }

  function draw(t) {
    const amp = DEPTHS[depth].amp;
    for (let i = 0; i < lines.length; i += 1) {
      const base = 34 + i * 22;
      const phase = i * 0.62;
      let d = 'M 0 ' + base.toFixed(1);
      for (let x = 0; x <= 720; x += 24) {
        const u = x / 720;
        const idle = Math.sin(u * 7.2 + t * 1.25 + phase) * amp * 0.42 + Math.sin(u * 3.1 - t * 0.7 + phase * 0.5) * amp * 0.22;
        const dx = u - px;
        const bump = Math.exp(-(dx * dx) / 0.018) * swell * amp * (1.35 - i * 0.09);
        const y = base - idle - bump;
        d += ' L ' + x + ' ' + y.toFixed(1);
      }
      lines[i].setAttribute('d', d);
    }
    readEl.textContent = 'Depth · ' + DEPTHS[depth].name + ' · swell ' + swell.toFixed(2);
    root.setAttribute('data-swell', swell.toFixed(2));
  }

  function loop(now) {
    raf = 0;
    if (!alive || reduce) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    px += (tx - px) * Math.min(1, dt * 6);
    swell += (targetSwell - swell) * Math.min(1, dt * 5);
    if (visible) draw(clock);
    if (visible) raf = window.requestAnimationFrame(loop);
  }
  function start() {
    if (reduce || raf || !visible) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function onMove(e) {
    const r = stage.getBoundingClientRect();
    tx = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    targetSwell = 1;
    marker.style.left = (tx * 100).toFixed(2) + '%';
    stage.classList.add('is-live');
    if (reduce) { px = tx; swell = 1; draw(1.2); } else start();
  }
  function onLeave() {
    targetSwell = 0;
    stage.classList.remove('is-live');
    if (reduce) { swell = 0; draw(1.2); }
  }
  function onDepth() {
    depth = (depth + 1) % DEPTHS.length;
    depthBtn.textContent = DEPTHS[depth].next;
    if (reduce) draw(1.2); else start();
    draw(clock);
    readEl.textContent = 'Depth · ' + DEPTHS[depth].name + ' · swell ' + swell.toFixed(2);
  }

  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerleave', onLeave);
  depthBtn.addEventListener('click', onDepth);

  draw(1.2);
  if (reduce) draw(1.2); else start();

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      });
    }, { threshold: 0.01 });
    io.observe(stage);
  }

  return function () {
    alive = false;
    stop();
    if (io) io.disconnect();
    stage.removeEventListener('pointermove', onMove);
    stage.removeEventListener('pointerleave', onLeave);
    depthBtn.removeEventListener('click', onDepth);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cld',
  componentName: 'ContourLineSvgDivider'
});

export const mount = component.mount;
export const code = component.code;
export default component;
