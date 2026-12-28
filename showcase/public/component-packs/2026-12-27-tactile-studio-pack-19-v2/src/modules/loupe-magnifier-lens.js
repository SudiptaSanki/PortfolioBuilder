import { define } from '../_kit.js';

/* 03 — Loupe magnifier lens
   A 2.5× optical loupe you steer across a pressed leaf plate. The lens is a
   real circular window onto a scaled duplicate of the engraving, so the
   venation, hairlines and micro labels all sharpen as it passes. Pointer,
   arrow keys and the Centre button all move the glass. */

export const meta = {
  slug: 'loupe-magnifier-lens',
  name: 'Loupe magnifier lens',
  group: 'Studio Instruments & Switches',
  use: 'Image QA / map tile inspector',
  pairing: 'Inspect a design proof, map tile or photo at 2.5× without leaving the page — drag or arrow-key the loupe across the plate.',
  blurb: 'A 2.5× circular loupe that slides across a pressed-leaf plate and reveals a truly magnified copy of the engraving beneath it. Move the pointer, drag, step with arrow keys or press Centre lens — the readout tracks the glass in plate coordinates.',
  hint: 'move across the plate · drag or use arrow keys · Centre lens resets',
  keyboard: 'Arrow keys pan 3.5% per press (Shift ×3); Centre lens resets to the midpoint. Root[data-x] and root[data-y] expose the normalised position.',
  recipe: 'Swap the inline SVG for any <img> or canvas: duplicate it inside [data-lensinner] and the scale(2.5) magnifier works on your content. Root exposes data-x / data-y (0–1).'
};

const SPEC = (function () {
  var g = '';
  var i;
  for (i = 1; i < 16; i += 1) g += '<path d="M' + i * 32 + ' 0V300" class="fx-tsll__grid"/>';
  for (i = 1; i < 10; i += 1) g += '<path d="M0 ' + i * 32 + 'H480" class="fx-tsll__grid"/>';
  return (
    '<svg class="fx-tsll__svg" viewBox="0 0 480 300" aria-hidden="true">' +
    g +
    '<g class="fx-tsll__ink" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M72 252 C 150 232, 240 176, 396 74" stroke-width="2.6"/>' +
    '<path d="M120 232 C 112 196, 136 160, 176 148 C 196 142, 214 152, 216 168 C 250 150, 296 128, 300 96 C 302 78, 286 66, 266 72 C 282 54, 312 42, 340 50 C 356 54, 366 66, 364 80 C 380 70, 400 68, 414 78 C 428 90, 420 112, 400 120 C 376 130, 344 126, 318 136 C 292 148, 268 168, 246 180 C 220 194, 190 212, 150 230 C 140 234, 130 234, 120 232 Z" stroke-width="1.8"/>' +
    '<path d="M176 148 C 200 150, 226 146, 252 132 M216 168 C 244 166, 270 152, 292 128 M300 96 C 318 104, 340 104, 360 92 M266 72 C 272 88, 290 98, 312 98 M364 80 C 372 94, 388 104, 406 104 M340 50 C 330 66, 330 84, 342 98 M150 230 C 160 212, 172 198, 190 188 M246 180 C 258 166, 264 150, 270 136" stroke-width="1"/>' +
    '<circle cx="404" cy="232" r="34" stroke-width="1.4"/>' +
    '<circle cx="404" cy="232" r="26" stroke-width="1" stroke-dasharray="2 4"/>' +
    '<path d="M24 270H104 M24 264V276 M64 266V274 M104 264V276" stroke-width="1.2"/>' +
    '<path d="M330 262 h84 M330 256 v12 M372 258 v8 M414 256 v12" stroke-width="1"/>' +
    '</g>' +
    '<g class="fx-tsll__labels">' +
    '<text x="24" y="27" font-size="11">QUERCUS ROBUR — LEAF VENATION</text>' +
    '<text x="404" y="236" font-size="10" text-anchor="middle">PL. 03</text>' +
    '<text x="24" y="296" font-size="8">SCALE 1:2.5 · SHEET 04 · PRESSED 1908</text>' +
    '<text x="330" y="252" font-size="8">0 — 20 mm</text>' +
    '</g>' +
    '</svg>'
  );
})();

const html = `
<div class="fx-tsll__inner" data-root>
  <div class="fx-tsll__bar">
    <p class="fx-tsll__read" data-read aria-live="polite">2.5× · X 240 · Y 150</p>
    <button class="fx-tsll__reset" type="button" data-reset>Centre lens</button>
  </div>
  <div class="fx-tsll__board" data-board tabindex="0" role="application" aria-label="Pressed leaf plate. Move the loupe with the pointer, drag, or arrow keys.">
    ${SPEC}
    <div class="fx-tsll__lens" data-lens aria-hidden="true">
      <div class="fx-tsll__lensinner" data-lensinner>${SPEC}</div>
      <span class="fx-tsll__glare"></span>
      <span class="fx-tsll__ring"></span>
    </div>
  </div>
  <p class="fx-tsll__hint">Circular window · 2.5× optical scale · drag or arrow keys</p>
</div>
`;

const css = `
.fx-tsll{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tsll,.fx-tsll *,.fx-tsll *::before,.fx-tsll *::after{box-sizing:border-box}
.fx-tsll__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:9px;padding:15px 16px 13px;background:radial-gradient(86% 80% at 50% 40%,#1B2229 0%,#13171C 62%,#0C0F13 100%)}
.fx-tsll__bar{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fx-tsll__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tsll__reset{appearance:none;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,162,97,.5);background:rgba(244,162,97,.13);color:#FBD3A8;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1)}
.fx-tsll__reset:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsll__reset:active{transform:scale(.95)}
@media (hover:hover){.fx-tsll__reset:hover{background:#F4A261;border-color:#F4A261;color:#26170B}}
.fx-tsll__board{position:relative;flex:1;min-height:0;border-radius:16px;overflow:hidden;border:1px solid rgba(230,237,243,.14);background:linear-gradient(165deg,#E6E4DB 0%,#DAD8CD 100%);color:#1E2A28;cursor:crosshair;outline:none;touch-action:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.4),0 18px 34px rgba(0,0,0,.4)}
.fx-tsll__board:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsll__svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-tsll__grid{stroke:rgba(30,42,40,.10);stroke-width:0.8;fill:none}
.fx-tsll__ink{color:#1E2A28}
.fx-tsll__labels text{font-family:'Commit Mono',ui-monospace,monospace;letter-spacing:.06em;fill:#26332F}
.fx-tsll__lens{position:absolute;left:0;top:0;width:148px;height:148px;border-radius:50%;overflow:hidden;pointer-events:none;background:#DAD8CD;box-shadow:0 18px 30px rgba(0,0,0,.5),0 0 0 3px #F4A261,0 0 0 6px rgba(18,21,26,.7),0 0 0 7px rgba(244,162,97,.35);will-change:transform}
.fx-tsll__lensinner{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform}
.fx-tsll__lensinner .fx-tsll__grid{stroke:rgba(30,42,40,.16);stroke-width:0.5}
.fx-tsll__lensinner .fx-tsll__svg{position:absolute;left:0;top:0;width:100%;height:100%}
.fx-tsll__glare{position:absolute;inset:0;border-radius:50%;pointer-events:none;background:radial-gradient(120% 90% at 26% 18%,rgba(255,255,255,.42) 0%,rgba(255,255,255,.06) 34%,transparent 52%),radial-gradient(120% 120% at 80% 88%,rgba(0,0,0,.22),transparent 60%);box-shadow:inset 0 0 0 2px rgba(255,255,255,.35),inset 0 0 22px rgba(10,20,18,.42)}
.fx-tsll__ring{position:absolute;inset:10px;border-radius:50%;border:1px dashed rgba(30,42,40,.28);pointer-events:none}
.fx-tsll__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:rgba(196,207,216,.6)}
@container (max-width:390px){
  .fx-tsll__inner{padding:10px;gap:7px}
  .fx-tsll__read{font-size:7.5px}
  .fx-tsll__reset{min-height:44px;padding:0 12px;font-size:10.5px}
  .fx-tsll__lens{width:122px;height:122px}
  .fx-tsll__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-tsll__reset{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tsll__inner absolute inset-0 flex flex-col gap-2 px-4 pb-3 pt-[15px]" data-root>
  <div class="fx-tsll__bar flex items-center justify-between gap-2.5">
    <p class="fx-tsll__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">2.5× · X 240 · Y 150</p>
    <button class="fx-tsll__reset min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-reset>Centre lens</button>
  </div>
  <div class="fx-tsll__board relative min-h-0 flex-1 cursor-crosshair touch-none overflow-hidden rounded-2xl" data-board tabindex="0" role="application" aria-label="Pressed leaf plate. Move the loupe with the pointer, drag, or arrow keys.">
    ${SPEC}
    <div class="fx-tsll__lens absolute left-0 top-0 overflow-hidden rounded-full" data-lens aria-hidden="true">
      <div class="fx-tsll__lensinner absolute left-0 top-0" data-lensinner>${SPEC}</div>
      <span class="fx-tsll__glare absolute inset-0 rounded-full"></span>
      <span class="fx-tsll__ring absolute rounded-full"></span>
    </div>
  </div>
  <p class="fx-tsll__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]">Circular window · 2.5× optical scale · drag or arrow keys</p>
</div>
`;

const twCss = css;

function setup(root) {
  const board = root.querySelector('[data-board]');
  const lens = root.querySelector('[data-lens]');
  const inner = root.querySelector('[data-lensinner]');
  const readEl = root.querySelector('[data-read]');
  const resetBtn = root.querySelector('[data-reset]');
  const ZOOM = 2.5;
  let W = 320;
  let H = 220;
  let nx = 0.5;
  let ny = 0.5;

  function paint() {
    const lr = lens.offsetWidth || 148;
    const half = lr / 2;
    const lx = Math.max(half, Math.min(W - half, nx * W));
    const ly = Math.max(half, Math.min(H - half, ny * H));
    lens.style.transform = 'translate(' + (lx - half).toFixed(1) + 'px,' + (ly - half).toFixed(1) + 'px)';
    inner.style.width = W + 'px';
    inner.style.height = H + 'px';
    inner.style.transform = 'translate(' + (half - nx * W * ZOOM).toFixed(1) + 'px,' + (half - ny * H * ZOOM).toFixed(1) + 'px) scale(' + ZOOM + ')';
    readEl.textContent = '2.5× · X ' + Math.round(nx * W) + ' · Y ' + Math.round(ny * H);
    root.setAttribute('data-x', nx.toFixed(2));
    root.setAttribute('data-y', ny.toFixed(2));
  }
  function measure() {
    const r = board.getBoundingClientRect();
    W = Math.max(60, r.width);
    H = Math.max(60, r.height);
    paint();
  }
  function setFromPointer(e) {
    const r = board.getBoundingClientRect();
    nx = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    ny = Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(1, r.height)));
    paint();
  }
  function onKey(e) {
    const step = e.shiftKey ? 0.1 : 0.035;
    if (e.key === 'ArrowRight') { nx = Math.min(1, nx + step); paint(); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { nx = Math.max(0, nx - step); paint(); e.preventDefault(); }
    if (e.key === 'ArrowDown') { ny = Math.min(1, ny + step); paint(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { ny = Math.max(0, ny - step); paint(); e.preventDefault(); }
  }
  function onReset() { nx = 0.5; ny = 0.5; paint(); }

  board.addEventListener('pointermove', setFromPointer);
  board.addEventListener('pointerdown', setFromPointer);
  board.addEventListener('keydown', onKey);
  resetBtn.addEventListener('click', onReset);

  measure();
  let ro = null;
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(measure);
    ro.observe(board);
  } else {
    window.addEventListener('resize', measure);
  }

  return function () {
    board.removeEventListener('pointermove', setFromPointer);
    board.removeEventListener('pointerdown', setFromPointer);
    board.removeEventListener('keydown', onKey);
    resetBtn.removeEventListener('click', onReset);
    if (ro) ro.disconnect(); else window.removeEventListener('resize', measure);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tsll',
  componentName: 'LoupeMagnifierLens'
});

export const mount = component.mount;
export const code = component.code;
export default component;
