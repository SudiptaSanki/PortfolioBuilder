import { define } from '../_kit.js';

/* 13 — PBR foil tilt card
   A holographic foil card rendered in CSS 3D. The pointer tilts it on X and Y,
   drags a specular glare across the lacquer, and slides the conic diffraction
   spectrum through its hue range. Three real finishes — Holo, Gold and Silver —
   swap the foil stack; click the card or press the finish pill to cycle. */

export const meta = {
  slug: 'pbr-foil-tilt-card',
  name: 'PBR foil tilt card',
  group: '7-FX Rendering Inspector Controls',
  use: 'Collector / membership card preview',
  pairing: 'Preview a holographic, gold or silver foil card that tilts toward the pointer — loyalty tiers, collector editions and membership cards.',
  blurb: 'A holographic foil card in CSS 3D that tilts toward the pointer, drags a specular glare across the lacquer and slides its conic diffraction through the hue range. Cycle three finishes — Holo, Gold and Silver — with the finish button or by pressing the card.',
  hint: 'move the pointer over the card to tilt it · press or Space / Enter to cycle finish',
  keyboard: 'The card is a focusable button: Space or Enter cycles Holo → Gold → Silver. The Finish button does the same and states the current finish.',
  recipe: 'Each finish is a [data-finish] rule on the root. Point --mx / --my / --hue at your pointer or an animation loop, and swap the emblem for your card artwork.'
};

const html = `
<div class="fx-tspf__inner" data-root>
  <div class="fx-tspf__scene" data-scene>
    <div class="fx-tspf__card" data-card role="button" tabindex="0" aria-label="Holographic foil card. Press to change finish.">
      <span class="fx-tspf__foil" aria-hidden="true"></span>
      <span class="fx-tspf__groove" aria-hidden="true"></span>
      <span class="fx-tspf__emblem" aria-hidden="true"><i></i><b>19</b></span>
      <span class="fx-tspf__glare" aria-hidden="true"></span>
      <span class="fx-tspf__edge" aria-hidden="true"></span>
      <span class="fx-tspf__meta"><em>Holographic foil · 1.0 IOR</em><b>Tactile Studio</b></span>
    </div>
  </div>
  <div class="fx-tspf__bar">
    <p class="fx-tspf__read" data-read aria-live="polite">Tilt X 0.0° · Y 0.0°</p>
    <button class="fx-tspf__finish" type="button" data-finish aria-pressed="false">Finish · Holo</button>
  </div>
</div>
`;

const css = `
.fx-tspf{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tspf,.fx-tspf *,.fx-tspf *::before,.fx-tspf *::after{box-sizing:border-box}
.fx-tspf__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:14px 16px 12px;background:radial-gradient(86% 82% at 50% 40%,#1E252C 0%,#13171C 60%,#0B0E12 100%)}
.fx-tspf__scene{--rx:0deg;--ry:0deg;--mx:50%;--my:34%;--hue:190deg;position:relative;flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;perspective:1000px}
.fx-tspf__card{position:relative;width:228px;height:270px;border-radius:18px;cursor:pointer;outline:none;transform-style:preserve-3d;transform:rotateX(var(--rx)) rotateY(var(--ry));transition:transform .5s cubic-bezier(.2,1.1,.3,1);box-shadow:0 30px 50px rgba(0,0,0,.6),0 6px 0 -2px #0A0C0F;background:linear-gradient(152deg,#2C343E 0%,#161B22 46%,#0B0E12 100%);overflow:hidden;will-change:transform}
.fx-tspf__card.is-live{transition:transform .09s linear}
.fx-tspf__card:focus-visible{outline:2px solid #2DD4BF;outline-offset:6px}
.fx-tspf__card:active{filter:brightness(1.08)}
.fx-tspf__foil{position:absolute;inset:0;background:conic-gradient(from var(--hue) at var(--mx) var(--my),#FF6FAE,#FFB35C,#FFF08A,#5BFFC4,#4FD1FF,#8B7BFF,#FF6FAE);mix-blend-mode:color-dodge;opacity:.62;pointer-events:none}
.fx-tspf__groove{position:absolute;inset:0;background:repeating-linear-gradient(118deg,rgba(255,255,255,.22) 0 1px,transparent 1px 5px);mix-blend-mode:overlay;opacity:.5;pointer-events:none}
.fx-tspf__emblem{position:absolute;left:50%;top:44%;width:126px;height:126px;margin:-63px 0 0 -63px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 36% 30%,rgba(255,255,255,.4) 0%,rgba(255,255,255,.05) 36%,rgba(10,14,18,.6) 100%);box-shadow:inset 0 0 0 2px rgba(255,255,255,.35),inset 0 0 0 8px rgba(10,14,18,.28),inset 0 0 0 9px rgba(255,255,255,.2),0 10px 20px rgba(0,0,0,.42);pointer-events:none}
.fx-tspf__emblem i{position:absolute;inset:14px;border-radius:50%;border:1px dashed rgba(255,255,255,.4)}
.fx-tspf__emblem b{font-size:46px;font-weight:800;letter-spacing:-.05em;color:rgba(255,255,255,.94);text-shadow:0 1px 0 rgba(0,0,0,.5),0 -1px 0 rgba(255,255,255,.5),0 6px 14px rgba(0,0,0,.4)}
.fx-tspf__glare{position:absolute;inset:0;background:radial-gradient(circle at var(--mx) var(--my),rgba(255,255,255,.7) 0 2%,rgba(255,255,255,.22) 12%,rgba(255,255,255,.05) 28%,transparent 52%);mix-blend-mode:screen;pointer-events:none;transition:background .12s linear}
.fx-tspf__edge{position:absolute;inset:0;border-radius:18px;border:1px solid rgba(255,255,255,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),inset 0 0 30px rgba(0,0,0,.3);pointer-events:none}
.fx-tspf__meta{position:absolute;left:16px;right:16px;bottom:14px;display:flex;justify-content:space-between;align-items:baseline;gap:8px;pointer-events:none}
.fx-tspf__meta em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.14em;color:rgba(230,237,243,.82)}
.fx-tspf__meta b{font-size:9.5px;font-weight:700;letter-spacing:.01em;color:rgba(230,237,243,.94)}
.fx-tspf[data-finish="gold"] .fx-tspf__foil{background:linear-gradient(118deg,#6B3E12 0%,#C8802F 22%,#F4A261 38%,#FFEAC2 50%,#F4A261 62%,#B4652E 78%,#6B3E12 100%);mix-blend-mode:overlay;opacity:.9}
.fx-tspf[data-finish="silver"] .fx-tspf__foil{background:linear-gradient(118deg,#3C4753 0%,#8E9CAA 24%,#E9F1F7 42%,#FFFFFF 50%,#C4D0DB 60%,#76838F 78%,#333D48 100%);mix-blend-mode:overlay;opacity:.92}
.fx-tspf[data-finish="gold"] .fx-tspf__card{background:linear-gradient(152deg,#3A2B1A 0%,#1E160E 46%,#0D0A06 100%)}
.fx-tspf[data-finish="silver"] .fx-tspf__card{background:linear-gradient(152deg,#343E49 0%,#1A2128 46%,#0B0E12 100%)}
.fx-tspf__bar{display:flex;align-items:center;justify-content:space-between;gap:10px;width:min(100%,340px)}
.fx-tspf__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tspf__finish{appearance:none;flex:none;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,162,97,.5);background:rgba(244,162,97,.13);color:#FBD3A8;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1)}
.fx-tspf__finish:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tspf__finish:active{transform:scale(.95)}
@media (hover:hover){.fx-tspf__finish:hover{background:#F4A261;border-color:#F4A261;color:#26170B}}
@container (max-width:390px){
  .fx-tspf__inner{padding:10px 10px 9px;gap:6px}
  .fx-tspf__card{width:196px;height:232px;border-radius:16px}
  .fx-tspf__emblem{width:106px;height:106px;margin:-53px 0 0 -53px}
  .fx-tspf__emblem b{font-size:38px}
  .fx-tspf__read{font-size:7.5px}
  .fx-tspf__finish{padding:0 12px;font-size:10.5px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tspf__card{transform:none !important;transition:none !important}
  .fx-tspf__finish{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tspf__inner absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 pb-3 pt-3.5" data-root>
  <div class="fx-tspf__scene relative flex min-h-0 w-full flex-1 items-center justify-center" data-scene>
    <div class="fx-tspf__card relative h-[270px] w-[228px] cursor-pointer overflow-hidden rounded-[18px]" data-card role="button" tabindex="0" aria-label="Holographic foil card. Press to change finish.">
      <span class="fx-tspf__foil absolute inset-0" aria-hidden="true"></span>
      <span class="fx-tspf__groove absolute inset-0" aria-hidden="true"></span>
      <span class="fx-tspf__emblem absolute left-1/2 top-[44%] grid size-[126px] place-items-center rounded-full" aria-hidden="true"><i></i><b class="text-[46px] font-extrabold">19</b></span>
      <span class="fx-tspf__glare absolute inset-0" aria-hidden="true"></span>
      <span class="fx-tspf__edge absolute inset-0 rounded-[18px]" aria-hidden="true"></span>
      <span class="fx-tspf__meta absolute bottom-3.5 flex items-baseline justify-between gap-2" aria-hidden="true"><em class="font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] not-italic tracking-[0.14em]">Holographic foil · 1.0 IOR</em><b class="text-[9.5px] font-bold">Tactile Studio</b></span>
    </div>
  </div>
  <div class="fx-tspf__bar flex w-full max-w-[340px] items-center justify-between gap-2.5">
    <p class="fx-tspf__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">Tilt X 0.0° · Y 0.0°</p>
    <button class="fx-tspf__finish min-h-11 flex-none cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-finish aria-pressed="false">Finish · Holo</button>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const scene = root.querySelector('[data-scene]');
  const card = root.querySelector('[data-card]');
  const finishBtn = root.querySelector('[data-finish]');
  const readEl = root.querySelector('[data-read]');
  const FINISHES = [
    { key: 'holo', label: 'Holo' },
    { key: 'gold', label: 'Gold' },
    { key: 'silver', label: 'Silver' }
  ];
  let fin = 0;

  function paintFinish() {
    root.setAttribute('data-finish', FINISHES[fin].key);
    finishBtn.textContent = 'Finish · ' + FINISHES[fin].label;
    finishBtn.setAttribute('aria-pressed', FINISHES[fin].key !== 'holo' ? 'true' : 'false');
  }
  function setTilt(rx, ry) {
    scene.style.setProperty('--rx', rx.toFixed(1) + 'deg');
    scene.style.setProperty('--ry', ry.toFixed(1) + 'deg');
    readEl.textContent = 'Tilt X ' + rx.toFixed(1) + '° · Y ' + ry.toFixed(1) + '°';
    root.setAttribute('data-tilt', Math.round(ry) + ',' + Math.round(rx));
  }
  function onMove(e) {
    const r = scene.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    const ny = Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(1, r.height)));
    card.classList.add('is-live');
    setTilt(-(ny - 0.5) * 18, (nx - 0.5) * 24);
    scene.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
    scene.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
    scene.style.setProperty('--hue', (150 + nx * 200).toFixed(0) + 'deg');
  }
  function onLeave() {
    card.classList.remove('is-live');
    setTilt(0, 0);
    scene.style.setProperty('--mx', '50%');
    scene.style.setProperty('--my', '34%');
    root.setAttribute('data-tilt', '0,0');
  }
  function cycle() { fin = (fin + 1) % FINISHES.length; paintFinish(); }
  function onCardKey(e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cycle(); }
  }

  scene.addEventListener('pointermove', onMove);
  scene.addEventListener('pointerleave', onLeave);
  card.addEventListener('click', cycle);
  card.addEventListener('keydown', onCardKey);
  finishBtn.addEventListener('click', cycle);
  paintFinish();
  onLeave();

  return function () {
    scene.removeEventListener('pointermove', onMove);
    scene.removeEventListener('pointerleave', onLeave);
    card.removeEventListener('click', cycle);
    card.removeEventListener('keydown', onCardKey);
    finishBtn.removeEventListener('click', cycle);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tspf',
  componentName: 'PbrFoilTiltCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
