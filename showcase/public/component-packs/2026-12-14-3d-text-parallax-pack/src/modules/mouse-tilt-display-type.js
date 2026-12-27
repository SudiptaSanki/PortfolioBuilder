import { define } from '../_kit.js';

/* 02 — Mouse-tilt display type
   The wordmark sits on a perspective stage; pointer position drives
   rotateX/rotateY, each letter carries its own translateZ, and a specular
   highlight tracks the cursor across a mirrored reflection. */

export const meta = {
  slug: 'mouse-tilt-display-type',
  name: 'Mouse-tilt display type',
  group: 'Extruded Type',
  blurb: 'A pointer-driven perspective wordmark: eight letters at staggered Z depth, a cursor-tracked specular sweep and a masked reflection.',
  hint: 'move the pointer across the stage'
};

const WORD = ['P', 'A', 'R', 'A', 'L', 'L', 'A', 'X'];
const letters = WORD.map((ch) => `        <span class="fx-mt__ch">${ch}</span>`).join('\n');

const html = `
<div class="fx-mt" data-root>
  <div class="fx-mt__grid" aria-hidden="true"></div>
  <div class="fx-mt__stage" data-stage tabindex="0" role="img" aria-label="Display wordmark PARALLAX that tilts with the pointer">
    <div class="fx-mt__scene" data-scene>
      <div class="fx-mt__word" aria-hidden="true">
${letters}
      </div>
      <div class="fx-mt__reflection" aria-hidden="true">
${letters}
      </div>
      <div class="fx-mt__floor" aria-hidden="true"></div>
      <div class="fx-mt__spec" data-spec aria-hidden="true"></div>
    </div>
  </div>

  <div class="fx-mt__hud">
    <span class="fx-mt__tag">POINTER TILT · 8 LAYERS</span>
    <span class="fx-mt__read" data-read>X 0° · Y 0°</span>
  </div>
  <p class="fx-mt__hint">MOVE TO TILT · ARROWS TO NUDGE · ENTER TO CENTRE</p>
</div>
`;

const css = `
.fx-mt{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(120% 120% at 50% 0%,#101C26 0%,#0D1117 52%,#070B10 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;perspective:1000px}
.fx-mt *,.fx-mt *::before,.fx-mt *::after{box-sizing:border-box}
.fx-mt__grid{position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(to right,rgba(165,243,252,.055) 1px,transparent 1px),linear-gradient(to bottom,rgba(165,243,252,.055) 1px,transparent 1px);
  background-size:38px 38px;mask-image:linear-gradient(to bottom,#000,transparent 72%)}
.fx-mt__stage{position:absolute;inset:0;display:grid;place-items:center;outline:none;touch-action:pan-y;cursor:crosshair;
  perspective:900px;perspective-origin:50% 42%}
.fx-mt__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-mt__scene{position:relative;transform-style:preserve-3d;will-change:transform;transform:rotateX(0deg) rotateY(0deg)}
.fx-mt__word,.fx-mt__reflection{display:flex;justify-content:center;transform-style:preserve-3d}
.fx-mt__ch{display:block;font-size:92px;font-size:clamp(44px,14.4cqw,112px);font-weight:600;line-height:.9;letter-spacing:-.035em;
  color:#F1F5F9;text-shadow:0 1px 0 #7DD3E8,0 2px 0 #38BDF8,0 3px 0 #0E7490,0 4px 0 #0B5F76,0 12px 26px rgba(0,0,0,.55);
  transform-style:preserve-3d;will-change:transform}
.fx-mt__ch:nth-child(1){transform:translateZ(-24px)}
.fx-mt__ch:nth-child(2){transform:translateZ(6px)}
.fx-mt__ch:nth-child(3){transform:translateZ(-12px)}
.fx-mt__ch:nth-child(4){transform:translateZ(18px)}
.fx-mt__ch:nth-child(5){transform:translateZ(-18px)}
.fx-mt__ch:nth-child(6){transform:translateZ(12px)}
.fx-mt__ch:nth-child(7){transform:translateZ(-6px)}
.fx-mt__ch:nth-child(8){transform:translateZ(22px)}
.fx-mt__reflection{position:absolute;left:0;right:0;top:100%;margin-top:10px;transform:scaleY(-1) translateZ(-40px);
  opacity:.22;filter:blur(.6px);mask-image:linear-gradient(to top,rgba(0,0,0,.9),transparent 62%);pointer-events:none}
.fx-mt__reflection .fx-mt__ch{text-shadow:none;color:#8ED9EA}
.fx-mt__floor{position:absolute;left:50%;top:calc(100% + 6px);width:74cqw;height:8px;margin-left:-37cqw;border-radius:50%;
  background:radial-gradient(ellipse at center,rgba(6,182,212,.4),transparent 70%);filter:blur(4px)}
.fx-mt__spec{position:absolute;inset:-30% -12%;pointer-events:none;opacity:0;transition:opacity .3s;
  background:radial-gradient(220px 160px at var(--mx,50%) var(--my,50%),rgba(255,255,255,.26),rgba(165,243,252,.1) 38%,transparent 66%);
  mix-blend-mode:soft-light}
.fx-mt:hover .fx-mt__spec,.fx-mt__stage:focus-visible .fx-mt__spec{opacity:1}
.fx-mt__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-mt__tag,.fx-mt__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-mt__tag{color:#A5F3FC}
.fx-mt__read{color:#5F6E7F;font-variant-numeric:tabular-nums}
.fx-mt__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){
  .fx-mt__spec{display:none}
  .fx-mt__scene{transition:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size] [perspective:1000px]" data-root>
  <div class="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(165,243,252,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(165,243,252,0.055)_1px,transparent_1px)] [background-size:38px_38px] [mask-image:linear-gradient(to_bottom,#000,transparent_72%)]" aria-hidden="true"></div>

  <div class="fx-mt__stage absolute inset-0 grid cursor-crosshair place-items-center outline-none [perspective:900px] [perspective-origin:50%_42%] [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Display wordmark PARALLAX that tilts with the pointer">
    <div class="fx-mt__scene relative [transform-style:preserve-3d] will-change-transform" data-scene>
      <div class="fx-mt__word flex justify-center [transform-style:preserve-3d]" aria-hidden="true">
${letters}
      </div>
      <div class="fx-mt__reflection flex justify-center [transform-style:preserve-3d]" aria-hidden="true">
${letters}
      </div>
      <div class="fx-mt__floor" aria-hidden="true"></div>
      <div class="fx-mt__spec" data-spec aria-hidden="true"></div>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-mt__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">POINTER TILT · 8 LAYERS</span>
    <span class="fx-mt__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#5F6E7F]" data-read>X 0° · Y 0°</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">MOVE TO TILT · ARROWS TO NUDGE · ENTER TO CENTRE</p>
</div>
`;

const twCss = `
.fx-mt__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-mt__ch{display:block;font-size:92px;font-size:clamp(44px,14.4cqw,112px);font-weight:600;line-height:0.9;letter-spacing:-0.035em;color:#F1F5F9;text-shadow:0 1px 0 #7DD3E8,0 2px 0 #38BDF8,0 3px 0 #0E7490,0 4px 0 #0B5F76,0 12px 26px rgba(0,0,0,0.55);transform-style:preserve-3d;will-change:transform}
.fx-mt__ch:nth-child(1){transform:translateZ(-24px)}
.fx-mt__ch:nth-child(2){transform:translateZ(6px)}
.fx-mt__ch:nth-child(3){transform:translateZ(-12px)}
.fx-mt__ch:nth-child(4){transform:translateZ(18px)}
.fx-mt__ch:nth-child(5){transform:translateZ(-18px)}
.fx-mt__ch:nth-child(6){transform:translateZ(12px)}
.fx-mt__ch:nth-child(7){transform:translateZ(-6px)}
.fx-mt__ch:nth-child(8){transform:translateZ(22px)}
.fx-mt__reflection{position:absolute;left:0;right:0;top:100%;margin-top:10px;transform:scaleY(-1) translateZ(-40px);opacity:0.22;filter:blur(0.6px);mask-image:linear-gradient(to top,rgba(0,0,0,0.9),transparent 62%);pointer-events:none}
.fx-mt__reflection .fx-mt__ch{text-shadow:none;color:#8ED9EA}
.fx-mt__floor{position:absolute;left:50%;top:calc(100% + 6px);width:74cqw;height:8px;margin-left:-37cqw;border-radius:50%;background:radial-gradient(ellipse at center,rgba(6,182,212,0.4),transparent 70%);filter:blur(4px)}
.fx-mt__spec{position:absolute;inset:-30% -12%;pointer-events:none;opacity:0;transition:opacity 0.3s;background:radial-gradient(220px 160px at var(--mx,50%) var(--my,50%),rgba(255,255,255,0.26),rgba(165,243,252,0.1) 38%,transparent 66%);mix-blend-mode:soft-light}
.fx-mt:hover .fx-mt__spec,.fx-mt__stage:focus-visible .fx-mt__spec{opacity:1}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const scene = root.querySelector('[data-scene]');
  const spec = root.querySelector('[data-spec]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;
  let raf = 0;
  let phase = 0;

  function paint() {
    scene.style.transform = 'rotateX(' + cx.toFixed(2) + 'deg) rotateY(' + cy.toFixed(2) + 'deg)';
    read.textContent = 'X ' + Math.round(cx) + '° · Y ' + Math.round(cy) + '°';
  }

  function loop() {
    phase += 0.008;
    if (!ty && !tx && !reduce) {
      tx = Math.sin(phase * 0.8) * 4;
      ty = Math.cos(phase) * 6;
    }
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    paint();
    raf = window.requestAnimationFrame(loop);
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    ty = (px - 0.5) * 34;
    tx = -(py - 0.5) * 26;
    spec.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
    spec.style.setProperty('--my', (py * 100).toFixed(1) + '%');
  }, { signal });

  stage.addEventListener('pointerleave', () => {
    tx = 0;
    ty = 0;
  }, { signal });

  stage.addEventListener('keydown', (event) => {
    let used = true;
    if (event.key === 'ArrowLeft') ty -= 4;
    else if (event.key === 'ArrowRight') ty += 4;
    else if (event.key === 'ArrowUp') tx = Math.max(-26, tx - 4);
    else if (event.key === 'ArrowDown') tx = Math.min(26, tx + 4);
    else if (event.key === 'Enter') { tx = 0; ty = 0; }
    else used = false;
    if (!used) return;
    event.preventDefault();
    ty = Math.max(-17, Math.min(17, ty));
  }, { signal });

  raf = window.requestAnimationFrame(loop);
  ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  paint();

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-mt',
  componentName: 'MouseTiltDisplayType'
});

export const mount = component.mount;
export const code = component.code;
export default component;
