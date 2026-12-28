import { define } from '../_kit.js';

/* 14 — Soft shadow elevation slider
   A brass medallion that rises off a slate floor as you drag the elevation
   slider. All four box-shadow layers are computed live — offset and blur grow
   with height, the contact shadow beneath tightens as the disc lands — and the
   layer ledger lists the real pixel values on every frame. */

export const meta = {
  slug: 'soft-shadow-elev-slider',
  name: 'Soft shadow elevation slider',
  group: '7-FX Rendering Inspector Controls',
  use: 'Design-system elevation inspector',
  pairing: 'A live elevation-token inspector that shows the real four-layer shadow values at every height — for design systems, density scales and design hand-off.',
  blurb: 'A brass medallion that rises off a slate floor as you drag the elevation slider. Four soft shadow layers compute live — offset and blur spread with height, the contact shadow tightens as it lands — and the ledger lists the real pixel values for each layer.',
  hint: 'drag the elevation slider · or press Seat / Lift / Hover',
  keyboard: 'Arrow keys step ±4; Home / End jump to 0 / 100; drag the slider or the scene; preset buttons set Seat (0), Lift (50) and Hover (100).',
  recipe: 'Read [data-disc].style.boxShadow after moving the slider to lift exact elevation tokens into your CSS. Root[data-v] exposes the current step.'
};

const html = `
<div class="fx-tsse__inner" data-root>
  <div class="fx-tsse__scene" data-scene>
    <span class="fx-tsse__horizon" aria-hidden="true"></span>
    <span class="fx-tsse__contact" data-contact aria-hidden="true"></span>
    <span class="fx-tsse__disc" data-disc aria-hidden="true"><i>19</i></span>
  </div>
  <div class="fx-tsse__layers" aria-hidden="true">
    <span data-l1>L1 · y 1 · blur 2</span>
    <span data-l2>L2 · y 3 · blur 5</span>
    <span data-l3>L3 · y 9 · blur 18</span>
    <span data-l4>L4 · y 21 · blur 42</span>
  </div>
  <div class="fx-tsse__slider" data-slider role="slider" tabindex="0" aria-label="Elevation level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="62">
    <span class="fx-tsse__track" aria-hidden="true"></span>
    <span class="fx-tsse__fill" aria-hidden="true"></span>
    <span class="fx-tsse__thumb" aria-hidden="true"></span>
  </div>
  <div class="fx-tsse__bar">
    <p class="fx-tsse__read" data-read aria-live="polite">Elevation 62 · spread 42px</p>
    <div class="fx-tsse__presets">
      <button class="fx-tsse__preset" type="button" data-preset="0" aria-pressed="false">Seat</button>
      <button class="fx-tsse__preset" type="button" data-preset="50" aria-pressed="false">Lift</button>
      <button class="fx-tsse__preset" type="button" data-preset="100" aria-pressed="false">Hover</button>
    </div>
  </div>
</div>
`;

const css = `
.fx-tsse{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tsse,.fx-tsse *,.fx-tsse *::before,.fx-tsse *::after{box-sizing:border-box}
.fx-tsse__inner{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:12px 22px 12px;background:radial-gradient(86% 82% at 50% 34%,#1E252C 0%,#13171C 60%,#0B0E12 100%)}
.fx-tsse__scene{position:relative;flex:1;min-height:0;border-radius:16px;overflow:hidden;border:1px solid rgba(230,237,243,.1);background:linear-gradient(180deg,#2E3843 0%,#242D37 58%,#2A333E 58.2%,#1B232C 100%);cursor:ns-resize;touch-action:none}
.fx-tsse__horizon{position:absolute;left:0;right:0;top:58%;height:1px;background:linear-gradient(90deg,transparent,rgba(230,237,243,.22) 20%,rgba(230,237,243,.22) 80%,transparent)}
.fx-tsse__contact{position:absolute;left:50%;bottom:15%;width:156px;height:28px;margin-left:-78px;border-radius:50%;background:radial-gradient(ellipse,rgba(4,6,9,.92) 0%,rgba(4,6,9,.46) 46%,transparent 72%);filter:blur(4px);will-change:transform,opacity}
.fx-tsse__disc{position:absolute;left:50%;top:56%;width:108px;height:108px;margin:-54px 0 0 -54px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 36% 28%,#FBD3A8 0%,#F4A261 34%,#C07437 62%,#7A4318 100%);box-shadow:inset 0 2px 0 rgba(255,244,228,.7),inset 0 -8px 14px rgba(70,34,12,.6);will-change:transform,box-shadow}
.fx-tsse__disc::before{content:"";position:absolute;inset:11px;border-radius:50%;border:1px dashed rgba(70,34,12,.44)}
.fx-tsse__disc i{position:relative;font-style:normal;font-size:34px;font-weight:800;letter-spacing:-.04em;color:#4A2410;text-shadow:0 1px 0 rgba(255,230,200,.5)}
.fx-tsse__layers{display:flex;justify-content:space-between;gap:6px;padding:0 2px}
.fx-tsse__layers span{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.03em;color:rgba(196,207,216,.72);font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tsse__slider{position:relative;height:44px;cursor:pointer;outline:none;touch-action:none;border-radius:10px}
.fx-tsse__slider:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsse__track,.fx-tsse__fill{position:absolute;left:0;top:50%;height:4px;margin-top:-2px;border-radius:2px}
.fx-tsse__track{right:0;background:rgba(230,237,243,.14)}
.fx-tsse__fill{width:calc(var(--v,62) * 1%);background:linear-gradient(90deg,#0F766E,#2DD4BF 55%,#F4A261)}
.fx-tsse__thumb{position:absolute;left:calc(var(--v,62) * 1%);top:50%;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#FFFFFF,#C9D4DC 44%,#7B8894 100%);box-shadow:0 8px 14px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.8);transition:transform .22s cubic-bezier(.2,1.5,.4,1)}
.fx-tsse__slider:active .fx-tsse__thumb{transform:scale(1.14)}
@media (hover:hover){.fx-tsse__slider:hover .fx-tsse__thumb{transform:scale(1.1)}}
.fx-tsse__bar{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fx-tsse__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tsse__presets{display:flex;gap:5px}
.fx-tsse__preset{appearance:none;min-height:44px;padding:0 12px;border-radius:999px;border:1px solid rgba(230,237,243,.16);background:rgba(230,237,243,.05);color:#C4CFD8;font-family:inherit;font-size:11px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1)}
.fx-tsse__preset:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tsse__preset:active{transform:scale(.95)}
.fx-tsse__preset[aria-pressed="true"]{background:linear-gradient(135deg,#FBD3A8,#F4A261 60%,#C07437);border-color:transparent;color:#26170B}
@media (hover:hover){.fx-tsse__preset:hover{transform:translateY(-1px);background:rgba(230,237,243,.12);color:#F4F7F8}.fx-tsse__preset[aria-pressed="true"]:hover{color:#26170B}}
@container (max-width:390px){
  .fx-tsse__inner{padding:10px 13px 9px;gap:6px}
  .fx-tsse__layers span:nth-child(3),.fx-tsse__layers span:nth-child(4){display:none}
  .fx-tsse__read{font-size:7.5px}
  .fx-tsse__preset{padding:0 10px;font-size:10px}
  .fx-tsse__disc{width:90px;height:90px;margin:-45px 0 0 -45px}
  .fx-tsse__disc i{font-size:28px}
  .fx-tsse__contact{width:124px;margin-left:-62px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tsse__thumb,.fx-tsse__preset{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tsse__inner absolute inset-0 flex flex-col justify-center gap-2 px-[22px] py-3" data-root>
  <div class="fx-tsse__scene relative min-h-0 flex-1 cursor-ns-resize touch-none overflow-hidden rounded-2xl" data-scene>
    <span class="fx-tsse__horizon absolute" aria-hidden="true"></span>
    <span class="fx-tsse__contact absolute" data-contact aria-hidden="true"></span>
    <span class="fx-tsse__disc absolute grid place-items-center rounded-full" data-disc aria-hidden="true"><i>19</i></span>
  </div>
  <div class="fx-tsse__layers flex justify-between gap-1.5" aria-hidden="true">
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.03em]" data-l1>L1 · y 1 · blur 2</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.03em]" data-l2>L2 · y 3 · blur 5</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.03em]" data-l3>L3 · y 9 · blur 18</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.03em]" data-l4>L4 · y 21 · blur 42</span>
  </div>
  <div class="fx-tsse__slider relative h-11 cursor-pointer touch-none rounded-[10px]" data-slider role="slider" tabindex="0" aria-label="Elevation level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="62">
    <span class="fx-tsse__track absolute" aria-hidden="true"></span>
    <span class="fx-tsse__fill absolute" aria-hidden="true"></span>
    <span class="fx-tsse__thumb absolute top-1/2 size-7 rounded-full" aria-hidden="true"></span>
  </div>
  <div class="fx-tsse__bar flex items-center justify-between gap-2.5">
    <p class="fx-tsse__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">Elevation 62 · spread 42px</p>
    <div class="fx-tsse__presets flex gap-[5px]">
      <button class="fx-tsse__preset min-h-11 cursor-pointer touch-manipulation rounded-full px-3 text-[11px] font-semibold" type="button" data-preset="0" aria-pressed="false">Seat</button>
      <button class="fx-tsse__preset min-h-11 cursor-pointer touch-manipulation rounded-full px-3 text-[11px] font-semibold" type="button" data-preset="50" aria-pressed="false">Lift</button>
      <button class="fx-tsse__preset min-h-11 cursor-pointer touch-manipulation rounded-full px-3 text-[11px] font-semibold" type="button" data-preset="100" aria-pressed="false">Hover</button>
    </div>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const scene = root.querySelector('[data-scene]');
  const disc = root.querySelector('[data-disc]');
  const contact = root.querySelector('[data-contact]');
  const slider = root.querySelector('[data-slider]');
  const readEl = root.querySelector('[data-read]');
  const l1 = root.querySelector('[data-l1]');
  const l2 = root.querySelector('[data-l2]');
  const l3 = root.querySelector('[data-l3]');
  const l4 = root.querySelector('[data-l4]');
  const presets = Array.from(root.querySelectorAll('[data-preset]'));
  let v = 62;
  let dragging = false;
  let sceneDrag = false;

  function paint() {
    v = Math.max(0, Math.min(100, Math.round(v)));
    const e = v / 100;
    const y2 = 2 + e * 5, b2 = 4 + e * 9;
    const y3 = 5 + e * 14, b3 = 10 + e * 26;
    const y4 = 10 + e * 30, b4 = 22 + e * 58;
    const rise = 8 + e * 78;
    disc.style.transform = 'translateY(' + (-rise).toFixed(1) + 'px)';
    disc.style.boxShadow = 'inset 0 2px 0 rgba(255,244,228,.7),inset 0 -8px 14px rgba(70,34,12,.6),0 1px 2px rgba(2,4,7,.7),0 ' + y2.toFixed(1) + 'px ' + b2.toFixed(1) + 'px rgba(2,4,7,.55),0 ' + y3.toFixed(1) + 'px ' + b3.toFixed(1) + 'px rgba(2,4,7,.48),0 ' + y4.toFixed(1) + 'px ' + b4.toFixed(1) + 'px rgba(2,4,7,.42),0 ' + (4 + e * 10).toFixed(1) + 'px ' + (12 + e * 22).toFixed(1) + 'px rgba(244,162,97,' + (0.08 + e * 0.2).toFixed(2) + ')';
    contact.style.transform = 'scaleX(' + (1 - e * 0.48).toFixed(3) + ') scaleY(' + (1 - e * 0.2).toFixed(3) + ')';
    contact.style.opacity = (0.92 - e * 0.62).toFixed(3);
    l1.textContent = 'L1 · y 1 · blur 2';
    l2.textContent = 'L2 · y ' + y2.toFixed(0) + ' · blur ' + b2.toFixed(0);
    l3.textContent = 'L3 · y ' + y3.toFixed(0) + ' · blur ' + b3.toFixed(0);
    l4.textContent = 'L4 · y ' + y4.toFixed(0) + ' · blur ' + b4.toFixed(0);
    slider.style.setProperty('--v', String(v));
    slider.setAttribute('aria-valuenow', String(v));
    slider.setAttribute('aria-valuetext', 'Elevation ' + v);
    readEl.textContent = 'Elevation ' + v + ' · spread ' + b4.toFixed(0) + 'px';
    root.setAttribute('data-v', String(v));
    presets.forEach(function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.preset) === v)); });
  }
  function setFromX(clientX) {
    const r = slider.getBoundingClientRect();
    const usable = Math.max(1, r.width - 28);
    v = Math.round(Math.max(0, Math.min(1, (clientX - r.left - 14) / usable)) * 100);
    paint();
  }
  function onDown(e) {
    dragging = true;
    if (slider.setPointerCapture) slider.setPointerCapture(e.pointerId);
    setFromX(e.clientX);
    e.preventDefault();
  }
  function onMove(e) { if (dragging) setFromX(e.clientX); }
  function onUp() { dragging = false; }
  function onKey(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { v += 4; paint(); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { v -= 4; paint(); e.preventDefault(); }
    if (e.key === 'Home') { v = 0; paint(); e.preventDefault(); }
    if (e.key === 'End') { v = 100; paint(); e.preventDefault(); }
  }
  function setFromScene(e) {
    const r = scene.getBoundingClientRect();
    v = Math.round((1 - Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(1, r.height)))) * 100);
    paint();
  }
  function onSceneDown(e) {
    sceneDrag = true;
    if (scene.setPointerCapture) scene.setPointerCapture(e.pointerId);
    setFromScene(e);
    e.preventDefault();
  }
  function onSceneMove(e) { if (sceneDrag) setFromScene(e); }
  function onSceneUp() { sceneDrag = false; }
  function onPreset(e) { v = Number(e.currentTarget.dataset.preset); paint(); }

  slider.addEventListener('pointerdown', onDown);
  slider.addEventListener('pointermove', onMove);
  slider.addEventListener('pointerup', onUp);
  slider.addEventListener('pointercancel', onUp);
  slider.addEventListener('keydown', onKey);
  scene.addEventListener('pointerdown', onSceneDown);
  scene.addEventListener('pointermove', onSceneMove);
  scene.addEventListener('pointerup', onSceneUp);
  scene.addEventListener('pointercancel', onSceneUp);
  presets.forEach(function (b) { b.addEventListener('click', onPreset); });
  paint();

  return function () {
    slider.removeEventListener('pointerdown', onDown);
    slider.removeEventListener('pointermove', onMove);
    slider.removeEventListener('pointerup', onUp);
    slider.removeEventListener('pointercancel', onUp);
    slider.removeEventListener('keydown', onKey);
    scene.removeEventListener('pointerdown', onSceneDown);
    scene.removeEventListener('pointermove', onSceneMove);
    scene.removeEventListener('pointerup', onSceneUp);
    scene.removeEventListener('pointercancel', onSceneUp);
    presets.forEach(function (b) { b.removeEventListener('click', onPreset); });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tsse',
  componentName: 'SoftShadowElevSlider'
});

export const mount = component.mount;
export const code = component.code;
export default component;
