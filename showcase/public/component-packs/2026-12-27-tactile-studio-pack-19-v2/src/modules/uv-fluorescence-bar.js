import { define } from '../_kit.js';

/* 09 — UV fluorescence bar
   An entomology card with two exposures printed on the same specimen: daylight
   ink and a 365 nm UV glow layer. A draggable lamp bar wipes between them —
   drag it, click the plate or step with the arrow keys, and everything to the
   right of the bar fluoresces mint, gold and violet. */

export const meta = {
  slug: 'uv-fluorescence-bar',
  name: 'UV fluorescence bar',
  group: 'Analog Print, Fabric & Lab Controls',
  use: 'Before / after comparison wipe',
  pairing: 'Compare daylight vs UV, original vs edited or draft vs final with a draggable divider that wipes between two layers.',
  blurb: 'An entomology card printed in two exposures: daylight ink on the left and a 365 nm UV glow layer on the right. Drag the lamp bar, click the plate or press arrow keys to slide the reveal — everything past the bar fluoresces mint, gold and violet.',
  hint: 'drag the lamp bar across the plate · arrow keys nudge it',
  keyboard: 'Arrow keys move the divider ±5%; Home / End jump to 0% / 100%; click or drag anywhere on the plate.',
  recipe: 'The [data-uv] layer is clipped with inset(0 0 0 P%); swap its contents for your “after” image and the same wipe works. Root[data-uv] mirrors the percentage.'
};

const SPEC = (
  '<svg class="fx-tsuv__spec" viewBox="0 0 460 240" aria-hidden="true">' +
  '<g class="fx-tsuv__wing">' +
  '<path d="M214 104 C 176 58, 116 44, 84 66 C 60 84, 70 120, 104 138 C 140 156, 190 140, 214 122 Z"/>' +
  '<path d="M246 104 C 284 58, 344 44, 376 66 C 400 84, 390 120, 356 138 C 320 156, 270 140, 246 122 Z"/>' +
  '<path d="M212 126 C 184 150, 150 176, 158 200 C 168 218, 204 204, 222 170 Z"/>' +
  '<path d="M248 126 C 276 150, 310 176, 302 200 C 292 218, 256 204, 238 170 Z"/>' +
  '</g>' +
  '<g class="fx-tsuv__body">' +
  '<ellipse cx="230" cy="120" rx="9" ry="30"/><circle cx="230" cy="88" r="7"/>' +
  '<path d="M226 82 C 218 68, 208 58, 198 50 M234 82 C 242 68, 252 58, 262 50" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
  '</g>' +
  '<g class="fx-tsuv__sprig" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
  '<path d="M56 214 C 84 178, 108 150, 140 132 M84 184 C 76 168, 62 160, 48 158 M104 162 C 110 144, 122 134, 136 128 M72 198 C 90 196, 106 200, 118 210"/>' +
  '</g>' +
  '<g class="fx-tsuv__bits"><circle cx="388" cy="186" r="9"/><circle cx="410" cy="204" r="5"/><circle cx="370" cy="210" r="4"/><circle cx="408" cy="168" r="3"/></g>' +
  '</svg>'
);

const html = `
<div class="fx-tsuv__inner" data-root>
  <div class="fx-tsuv__top">
    <p class="fx-tsuv__read" data-read aria-live="polite">UV 365 nm · 58% reveal</p>
    <span class="fx-tsuv__tag">Exposure A / B</span>
  </div>
  <div class="fx-tsuv__stage" data-stage>
    <div class="fx-tsuv__layer fx-tsuv__layer--day" aria-hidden="true">
      ${SPEC}
      <span class="fx-tsuv__caption">Specimen 12 · daylight 5600 K</span>
    </div>
    <div class="fx-tsuv__layer fx-tsuv__layer--uv" data-uv aria-hidden="true">
      ${SPEC}
      <span class="fx-tsuv__caption fx-tsuv__caption--uv">Specimen 12 · UV 365 nm</span>
    </div>
    <div class="fx-tsuv__bar" data-bar role="slider" tabindex="0" aria-label="UV reveal split position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="58">
      <span class="fx-tsuv__grip" aria-hidden="true"><i></i><i></i><i></i></span>
    </div>
  </div>
  <p class="fx-tsuv__hint">Drag the lamp bar · the right side glows under UV</p>
</div>
`;

const css = `
.fx-tsuv{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tsuv,.fx-tsuv *,.fx-tsuv *::before,.fx-tsuv *::after{box-sizing:border-box}
.fx-tsuv__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:14px 16px 12px;background:radial-gradient(86% 80% at 50% 36%,#1C232A 0%,#13171C 60%,#0C0F13 100%)}
.fx-tsuv__top{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.fx-tsuv__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tsuv__tag{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;color:rgba(196,207,216,.54);white-space:nowrap}
.fx-tsuv__stage{position:relative;flex:1;min-height:0;border-radius:14px;overflow:hidden;cursor:ew-resize;touch-action:none;border:1px solid rgba(230,237,243,.14);box-shadow:0 20px 36px rgba(0,0,0,.44)}
.fx-tsuv__layer{position:absolute;inset:0;overflow:hidden}
.fx-tsuv__layer--day{background:linear-gradient(170deg,#EBE9E0 0%,#DCD9CE 100%);color:#232E2C}
.fx-tsuv__layer--uv{background:radial-gradient(90% 80% at 62% 42%,#2A1C63 0%,#191143 46%,#0B0820 100%);color:#5BFFD9;clip-path:inset(0 0 0 58%)}
.fx-tsuv__spec{position:absolute;left:50%;top:50%;width:88%;height:88%;transform:translate(-50%,-50%);display:block}
.fx-tsuv__layer--day .fx-tsuv__wing{fill:#5D5240}
.fx-tsuv__layer--day .fx-tsuv__wing path:nth-child(2n){fill:#7A6B52}
.fx-tsuv__layer--day .fx-tsuv__body{fill:#2F2B24;color:#2F2B24}
.fx-tsuv__layer--day .fx-tsuv__sprig{color:#4B5A4B}
.fx-tsuv__layer--day .fx-tsuv__bits{fill:#8A7A5C}
.fx-tsuv__layer--uv .fx-tsuv__wing{fill:#3FF0CC;filter:drop-shadow(0 0 9px rgba(63,240,204,.85))}
.fx-tsuv__layer--uv .fx-tsuv__wing path:nth-child(2n){fill:#7CFFE0}
.fx-tsuv__layer--uv .fx-tsuv__body{fill:#FFD166;color:#FFD166;filter:drop-shadow(0 0 8px rgba(255,209,102,.8))}
.fx-tsuv__layer--uv .fx-tsuv__sprig{color:#8E7BFF;filter:drop-shadow(0 0 6px rgba(142,123,255,.8))}
.fx-tsuv__layer--uv .fx-tsuv__bits{fill:#C9A7FF;filter:drop-shadow(0 0 8px rgba(201,167,255,.85))}
.fx-tsuv__caption{position:absolute;left:12px;bottom:10px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.1em;color:#5B6663}
.fx-tsuv__caption--uv{left:auto;right:12px;color:#9D8BFF;text-shadow:0 0 8px rgba(120,98,255,.6)}
.fx-tsuv__bar{position:absolute;top:0;bottom:0;left:58%;width:44px;margin-left:-22px;cursor:ew-resize;outline:none;touch-action:none;z-index:4}
.fx-tsuv__bar::before{content:"";position:absolute;left:50%;top:0;bottom:0;width:2px;margin-left:-1px;background:linear-gradient(180deg,transparent,#F4A261 10%,#F4A261 90%,transparent);box-shadow:0 0 12px rgba(244,162,97,.8)}
.fx-tsuv__bar:focus-visible{outline:none}
.fx-tsuv__bar:focus-visible .fx-tsuv__grip{outline:2px solid #2DD4BF;outline-offset:3px}
.fx-tsuv__grip{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;display:flex;align-items:center;justify-content:center;gap:3px;background:radial-gradient(circle at 36% 30%,#FBD3A8 0%,#F4A261 44%,#9A5526 100%);box-shadow:0 8px 16px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,244,228,.75);transition:transform .26s cubic-bezier(.2,1.5,.4,1)}
.fx-tsuv__bar:active .fx-tsuv__grip{transform:scale(1.08)}
.fx-tsuv__grip i{display:block;width:2px;height:14px;border-radius:1px;background:rgba(60,30,10,.62)}
.fx-tsuv__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:rgba(196,207,216,.56)}
@container (max-width:390px){
  .fx-tsuv__inner{padding:10px;gap:6px}
  .fx-tsuv__read{font-size:7.5px}
  .fx-tsuv__tag{display:none}
  .fx-tsuv__caption{font-size:5.5px;bottom:7px;left:8px}
  .fx-tsuv__caption--uv{left:auto;right:8px}
  .fx-tsuv__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-tsuv__grip{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tsuv__inner absolute inset-0 flex flex-col gap-2 px-4 pb-3 pt-3.5" data-root>
  <div class="fx-tsuv__top flex items-baseline justify-between gap-2.5">
    <p class="fx-tsuv__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">UV 365 nm · 58% reveal</p>
    <span class="fx-tsuv__tag font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.12em]">Exposure A / B</span>
  </div>
  <div class="fx-tsuv__stage relative min-h-0 flex-1 cursor-ew-resize touch-none overflow-hidden rounded-[14px]" data-stage>
    <div class="fx-tsuv__layer fx-tsuv__layer--day absolute inset-0 overflow-hidden" aria-hidden="true">
      ${SPEC}
      <span class="fx-tsuv__caption absolute font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.1em]">Specimen 12 · daylight 5600 K</span>
    </div>
    <div class="fx-tsuv__layer fx-tsuv__layer--uv absolute inset-0 overflow-hidden" data-uv aria-hidden="true">
      ${SPEC}
      <span class="fx-tsuv__caption fx-tsuv__caption--uv absolute font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.1em]">Specimen 12 · UV 365 nm</span>
    </div>
    <div class="fx-tsuv__bar absolute bottom-0 top-0 z-[4] w-11 cursor-ew-resize touch-none" data-bar role="slider" tabindex="0" aria-label="UV reveal split position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="58">
      <span class="fx-tsuv__grip absolute flex size-11 items-center justify-center gap-[3px] rounded-full" aria-hidden="true"><i></i><i></i><i></i></span>
    </div>
  </div>
  <p class="fx-tsuv__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]">Drag the lamp bar · the right side glows under UV</p>
</div>
`;

const twCss = css;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const uv = root.querySelector('[data-uv]');
  const bar = root.querySelector('[data-bar]');
  const readEl = root.querySelector('[data-read]');
  let p = 58;
  let dragging = false;

  function paint() {
    p = Math.max(0, Math.min(100, Math.round(p)));
    uv.style.clipPath = 'inset(0 0 0 ' + p + '%)';
    uv.style.webkitClipPath = 'inset(0 0 0 ' + p + '%)';
    bar.style.left = p + '%';
    bar.setAttribute('aria-valuenow', String(p));
    bar.setAttribute('aria-valuetext', p + '% UV reveal');
    readEl.textContent = 'UV 365 nm · ' + p + '% reveal';
    root.setAttribute('data-uv', String(p));
  }
  function setFromX(clientX) {
    const r = stage.getBoundingClientRect();
    p = Math.round(Math.max(0, Math.min(1, (clientX - r.left) / Math.max(1, r.width))) * 100);
    paint();
  }
  function onDown(e) {
    dragging = true;
    if (stage.setPointerCapture) stage.setPointerCapture(e.pointerId);
    setFromX(e.clientX);
    e.preventDefault();
  }
  function onMove(e) { if (dragging) setFromX(e.clientX); }
  function onUp() { dragging = false; }
  function onKey(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { p += 5; paint(); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { p -= 5; paint(); e.preventDefault(); }
    if (e.key === 'Home') { p = 0; paint(); e.preventDefault(); }
    if (e.key === 'End') { p = 100; paint(); e.preventDefault(); }
  }

  stage.addEventListener('pointerdown', onDown);
  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerup', onUp);
  stage.addEventListener('pointercancel', onUp);
  bar.addEventListener('keydown', onKey);
  paint();

  return function () {
    stage.removeEventListener('pointerdown', onDown);
    stage.removeEventListener('pointermove', onMove);
    stage.removeEventListener('pointerup', onUp);
    stage.removeEventListener('pointercancel', onUp);
    bar.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tsuv',
  componentName: 'UvFluorescenceBar'
});

export const mount = component.mount;
export const code = component.code;
export default component;
