import { define } from '../_kit.js';

/* 16 — Planar reflection curtain
   A bottle standing on a slate floor with a planar mirror beneath it. One
   scrubber travels from matte to polished: the reflection fades up out of blur,
   the anisotropic sheen sweeps down the glass, the floor pool brightens and a
   soft curtain of light rides the scrubber across the scene. Drag the slider,
   drag across the scene or tap Matte / Gloss presets with the arrow keys. */

export const meta = {
  slug: 'planar-reflect-curtain',
  name: 'Planar reflection curtain',
  group: '7-FX Rendering Inspector Controls',
  use: 'Material gloss / roughness scrubber',
  pairing: 'A matte ↔ gloss scrubber for material libraries, product renders and photo presets — reflection strength, blur and sheen respond together.',
  blurb: 'A bottle on a slate floor with a planar mirror beneath it. One gloss scrubber travels from matte to polished — the reflection fades up out of blur, an anisotropic sheen sweeps the glass, the floor pool brightens and a soft curtain of light rides the handle across the scene.',
  hint: 'drag the gloss slider · or scrub across the scene',
  keyboard: 'Arrow keys step ±5; Home / End jump to 0 / 100; dragging across the scene sets gloss from pointer X; root[data-gloss] exposes 0–100.',
  recipe: 'The reflection, sheen and pool all read one data-gloss value (0–100). Map it to your PBR roughness = 1 − gloss/100 and reuse the same markup.'
};

const html = `
<div class="fx-tspr__inner" data-root>
  <div class="fx-tspr__top">
    <p class="fx-tspr__read" data-read aria-live="polite">Gloss 82 · reflect 0.71</p>
    <span class="fx-tspr__tag">Planar floor · slate</span>
  </div>
  <div class="fx-tspr__scene" data-scene>
    <span class="fx-tspr__horizon" aria-hidden="true"></span>
    <span class="fx-tspr__pool" data-pool aria-hidden="true"></span>
    <span class="fx-tspr__refl" data-refl aria-hidden="true"><i class="fx-tspr__body"></i><i class="fx-tspr__shoulder"></i><i class="fx-tspr__neck"></i><i class="fx-tspr__cap"></i></span>
    <span class="fx-tspr__bottle" aria-hidden="true">
      <i class="fx-tspr__body"></i><i class="fx-tspr__shoulder"></i><i class="fx-tspr__neck"></i><i class="fx-tspr__cap"></i><i class="fx-tspr__sheen" data-sheen></i>
    </span>
    <span class="fx-tspr__curtain" aria-hidden="true"></span>
  </div>
  <div class="fx-tspr__slider" data-slider role="slider" tabindex="0" aria-label="Surface gloss from matte to polished" aria-valuemin="0" aria-valuemax="100" aria-valuenow="82">
    <span class="fx-tspr__track" aria-hidden="true"></span>
    <span class="fx-tspr__fill" aria-hidden="true"></span>
    <span class="fx-tspr__thumb" aria-hidden="true"></span>
    <span class="fx-tspr__end fx-tspr__end--l" aria-hidden="true">Matte</span>
    <span class="fx-tspr__end fx-tspr__end--r" aria-hidden="true">Gloss</span>
  </div>
</div>
`;

const css = `
.fx-tspr{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tspr,.fx-tspr *,.fx-tspr *::before,.fx-tspr *::after{box-sizing:border-box}
.fx-tspr__inner{--g:.82;position:absolute;inset:0;display:flex;flex-direction:column;gap:7px;padding:13px 16px 10px;background:radial-gradient(86% 82% at 50% 36%,#1E252C 0%,#13171C 60%,#0B0E12 100%)}
.fx-tspr__top{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.fx-tspr__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tspr__tag{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;color:rgba(196,207,216,.54);white-space:nowrap}
.fx-tspr__scene{position:relative;flex:1;min-height:0;border-radius:14px;overflow:hidden;border:1px solid rgba(230,237,243,.12);background:linear-gradient(180deg,#28313A 0%,#1C232B 60%,#161C22 60.2%,#0E1217 100%);cursor:ew-resize;touch-action:none}
.fx-tspr__horizon{position:absolute;left:0;right:0;top:60%;height:1px;background:linear-gradient(90deg,transparent,rgba(230,237,243,.3) 16%,rgba(230,237,243,.3) 84%,transparent);z-index:2}
.fx-tspr__pool{position:absolute;left:50%;top:60%;width:240px;height:70px;margin-left:-120px;border-radius:50%;background:radial-gradient(ellipse,rgba(244,162,97,.34) 0%,rgba(244,162,97,.08) 46%,transparent 72%);filter:blur(4px);z-index:1;opacity:calc(var(--g) * .9)}
.fx-tspr__bottle{position:absolute;left:50%;bottom:40%;width:76px;height:150px;margin-left:-38px;z-index:3;display:block}
.fx-tspr__body{position:absolute;left:0;right:0;bottom:0;height:100px;border-radius:14px 14px 10px 10px;background:linear-gradient(90deg,#1C3A38 0%,#2F7C77 22%,#7FD6CB 40%,#2A6E6A 58%,#17403E 82%,#0D2524 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.36),inset -8px 0 12px rgba(0,0,0,.42),0 6px 14px rgba(0,0,0,.42);overflow:hidden}
.fx-tspr__shoulder{position:absolute;left:50%;bottom:98px;width:44px;height:22px;margin-left:-22px;border-radius:12px 12px 0 0;background:linear-gradient(90deg,#1C3A38,#4FA9A1 44%,#1A4442)}
.fx-tspr__neck{position:absolute;left:50%;bottom:118px;width:22px;height:20px;margin-left:-11px;background:linear-gradient(90deg,#1C3A38,#4FA9A1 44%,#1A4442)}
.fx-tspr__cap{position:absolute;left:50%;bottom:136px;width:30px;height:14px;margin-left:-15px;border-radius:4px 4px 2px 2px;background:linear-gradient(180deg,#FBD3A8,#F4A261 46%,#8A5226);box-shadow:inset 0 1px 0 rgba(255,244,228,.7)}
.fx-tspr__sheen{position:absolute;left:14px;top:52px;width:18px;height:96px;border-radius:10px;background:linear-gradient(180deg,rgba(255,255,255,.75),rgba(255,255,255,.1));filter:blur(1px);transform:skewX(-9deg);opacity:calc(var(--g) * .9)}
.fx-tspr__refl{position:absolute;left:50%;bottom:40%;width:76px;height:150px;margin-left:-38px;transform:scaleY(-1);transform-origin:50% 100%;z-index:2;pointer-events:none;-webkit-mask-image:linear-gradient(to top,#000 0%,rgba(0,0,0,.55) 44%,transparent 82%);mask-image:linear-gradient(to top,#000 0%,rgba(0,0,0,.55) 44%,transparent 82%)}
.fx-tspr__refl .fx-tspr__body{background:linear-gradient(90deg,#14302F,#256460 24%,#63BDB3 42%,#215A57 60%,#123432 84%,#0A1C1B)}
.fx-tspr__refl .fx-tspr__cap{background:linear-gradient(180deg,#FBD3A8,#F4A261 46%,#8A5226)}
.fx-tspr__refl .fx-tspr__shoulder{background:linear-gradient(90deg,#14302F,#3C8C85 44%,#123432)}
.fx-tspr__refl .fx-tspr__neck{background:linear-gradient(90deg,#14302F,#3C8C85 44%,#123432)}
.fx-tspr__curtain{position:absolute;top:0;bottom:0;left:calc(var(--g) * 100%);width:86px;margin-left:-43px;pointer-events:none;z-index:4;background:linear-gradient(90deg,transparent,rgba(255,244,228,.16) 46%,rgba(255,255,255,.26) 50%,rgba(255,244,228,.16) 54%,transparent);mix-blend-mode:screen;opacity:calc(.35 + var(--g) * .55)}
.fx-tspr__slider{position:relative;height:52px;flex:none;cursor:pointer;outline:none;touch-action:none;border-radius:10px}
.fx-tspr__slider:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tspr__track,.fx-tspr__fill{position:absolute;left:0;top:16px;height:4px;border-radius:2px}
.fx-tspr__track{right:0;background:rgba(230,237,243,.14)}
.fx-tspr__fill{width:calc(var(--v,82) * 1%);background:linear-gradient(90deg,#46525E,#2DD4BF 60%,#F4A261)}
.fx-tspr__thumb{position:absolute;left:calc(var(--v,82) * 1%);top:16px;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;background:radial-gradient(circle at 34% 30%,#FFFFFF,#C9D4DC 42%,#7B8894 100%);box-shadow:0 8px 14px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.8);transition:transform .22s cubic-bezier(.2,1.5,.4,1)}
.fx-tspr__slider:active .fx-tspr__thumb{transform:scale(1.14)}
@media (hover:hover){.fx-tspr__slider:hover .fx-tspr__thumb{transform:scale(1.1)}}
.fx-tspr__end{position:absolute;top:34px;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.02em;color:rgba(196,207,216,.62)}
.fx-tspr__end--l{left:2px}
.fx-tspr__end--r{right:2px}
@container (max-width:390px){
  .fx-tspr__inner{padding:10px 10px 8px;gap:4px}
  .fx-tspr__read{font-size:7.5px}
  .fx-tspr__tag{display:none}
  .fx-tspr__bottle,.fx-tspr__refl{width:62px;margin-left:-31px}
  .fx-tspr__refl{height:122px;bottom:40%}
  .fx-tspr__bottle{height:122px}
  .fx-tspr__body{height:82px}
  .fx-tspr__shoulder{bottom:80px;width:36px;margin-left:-18px;height:18px}
  .fx-tspr__neck{bottom:96px;height:18px;width:18px;margin-left:-9px}
  .fx-tspr__cap{bottom:112px}
  .fx-tspr__sheen{left:11px;top:44px;height:76px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tspr__thumb{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tspr__inner absolute inset-0 flex flex-col gap-[7px] px-4 pb-2.5 pt-[13px]" data-root>
  <div class="fx-tspr__top flex items-baseline justify-between gap-2.5">
    <p class="fx-tspr__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">Gloss 82 · reflect 0.71</p>
    <span class="fx-tspr__tag font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.12em]">Planar floor · slate</span>
  </div>
  <div class="fx-tspr__scene relative min-h-0 flex-1 cursor-ew-resize touch-none overflow-hidden rounded-[14px]" data-scene>
    <span class="fx-tspr__horizon absolute" aria-hidden="true"></span>
    <span class="fx-tspr__pool absolute" data-pool aria-hidden="true"></span>
    <span class="fx-tspr__refl absolute" data-refl aria-hidden="true"><i class="fx-tspr__body"></i><i class="fx-tspr__shoulder"></i><i class="fx-tspr__neck"></i><i class="fx-tspr__cap"></i></span>
    <span class="fx-tspr__bottle absolute" aria-hidden="true">
      <i class="fx-tspr__body"></i><i class="fx-tspr__shoulder"></i><i class="fx-tspr__neck"></i><i class="fx-tspr__cap"></i><i class="fx-tspr__sheen" data-sheen></i>
    </span>
    <span class="fx-tspr__curtain absolute" aria-hidden="true"></span>
  </div>
  <div class="fx-tspr__slider relative h-[52px] flex-none cursor-pointer touch-none rounded-[10px]" data-slider role="slider" tabindex="0" aria-label="Surface gloss from matte to polished" aria-valuemin="0" aria-valuemax="100" aria-valuenow="82">
    <span class="fx-tspr__track absolute" aria-hidden="true"></span>
    <span class="fx-tspr__fill absolute" aria-hidden="true"></span>
    <span class="fx-tspr__thumb absolute" aria-hidden="true"></span>
    <span class="fx-tspr__end fx-tspr__end--l absolute" aria-hidden="true">Matte</span>
    <span class="fx-tspr__end fx-tspr__end--r absolute" aria-hidden="true">Gloss</span>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const scene = root.querySelector('[data-scene]');
  const refl = root.querySelector('[data-refl]');
  const bottle = root.querySelector('.fx-tspr__scene > .fx-tspr__bottle');
  const sheen = root.querySelector('[data-sheen]');
  const slider = root.querySelector('[data-slider]');
  const readEl = root.querySelector('[data-read]');
  let g = 82;
  let dragging = false;
  let sceneDrag = false;

  function paint() {
    g = Math.max(0, Math.min(100, Math.round(g)));
    const t = g / 100;
    root.style.setProperty('--g', t.toFixed(3));
    refl.style.opacity = (0.05 + t * 0.72).toFixed(3);
    refl.style.filter = 'blur(' + ((1 - t) * 7).toFixed(2) + 'px) brightness(' + (0.72 + t * 0.5).toFixed(3) + ')';
    if (bottle) bottle.style.filter = 'saturate(' + (0.52 + t * 0.58).toFixed(3) + ') brightness(' + (0.82 + t * 0.24).toFixed(3) + ') contrast(' + (0.86 + t * 0.28).toFixed(3) + ')';
    if (sheen) sheen.style.opacity = (t * 0.92).toFixed(3);
    slider.style.setProperty('--v', String(g));
    slider.setAttribute('aria-valuenow', String(g));
    slider.setAttribute('aria-valuetext', 'Gloss ' + g + ' percent');
    readEl.textContent = 'Gloss ' + g + ' · reflect ' + (t * 0.86).toFixed(2);
    root.setAttribute('data-gloss', String(g));
  }
  function setFromX(clientX) {
    const r = slider.getBoundingClientRect();
    const usable = Math.max(1, r.width - 28);
    g = Math.round(Math.max(0, Math.min(1, (clientX - r.left - 14) / usable)) * 100);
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
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { g += 5; paint(); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { g -= 5; paint(); e.preventDefault(); }
    if (e.key === 'Home') { g = 0; paint(); e.preventDefault(); }
    if (e.key === 'End') { g = 100; paint(); e.preventDefault(); }
  }
  function setFromScene(e) {
    const r = scene.getBoundingClientRect();
    g = Math.round(Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width))) * 100);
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

  slider.addEventListener('pointerdown', onDown);
  slider.addEventListener('pointermove', onMove);
  slider.addEventListener('pointerup', onUp);
  slider.addEventListener('pointercancel', onUp);
  slider.addEventListener('keydown', onKey);
  scene.addEventListener('pointerdown', onSceneDown);
  scene.addEventListener('pointermove', onSceneMove);
  scene.addEventListener('pointerup', onSceneUp);
  scene.addEventListener('pointercancel', onSceneUp);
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
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tspr',
  componentName: 'PlanarReflectCurtain'
});

export const mount = component.mount;
export const code = component.code;
export default component;
