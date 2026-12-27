import { define } from '../_kit.js';

/* 01 — Extruded headline plate
   A CSS `preserve-3d` plate: ten Z-stacked copies of the word carry the
   extrusion, one lit face sits at the front, and a pointer drag orbits the
   whole plate. No canvas, no images. */

export const meta = {
  slug: 'extruded-headline-plate',
  name: 'Extruded headline plate',
  group: 'Extruded Type',
  blurb: 'Ten Z-stacked copies of a headline on a preserve-3d plate, lit front face, drag or arrow-key orbit with a live angle readout.',
  hint: 'drag the plate, or use arrow keys'
};

const DEPTH = 10;
const layers = Array.from({ length: DEPTH }, (_, i) =>
  `      <span class="fx-xp__layer" aria-hidden="true">DEPTH</span>`
).join('\n');

const html = `
<div class="fx-xp">
  <div class="fx-xp__grid" aria-hidden="true"></div>
  <div class="fx-xp__glow" aria-hidden="true"></div>

  <div class="fx-xp__stage" data-stage tabindex="0" role="img" aria-label="Extruded three-dimensional headline reading DEPTH. Drag or use the arrow keys to orbit.">
    <div class="fx-xp__plate" data-plate>
      <div class="fx-xp__stack" aria-hidden="true">
${layers}
      </div>
      <div class="fx-xp__face" aria-hidden="true">DEPTH</div>
      <div class="fx-xp__plateLine" aria-hidden="true"></div>
    </div>
  </div>

  <div class="fx-xp__hud">
    <span class="fx-xp__tag">PRESERVE-3D · 10 LAYERS</span>
    <span class="fx-xp__read" data-read>RX 18° · RY −26°</span>
  </div>
  <p class="fx-xp__hint">DRAG TO ORBIT · ARROWS · DOUBLE-CLICK TO RESET</p>
</div>
`;

const css = `
.fx-xp{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(120% 100% at 30% 10%,#0E1822 0%,#0D1117 55%,#080C11 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-xp *,.fx-xp *::before,.fx-xp *::after{box-sizing:border-box}
.fx-xp__grid{position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(to right,rgba(241,245,249,.05) 1px,transparent 1px),linear-gradient(to bottom,rgba(241,245,249,.05) 1px,transparent 1px);
  background-size:44px 44px;mask-image:radial-gradient(ellipse 80% 70% at 50% 45%,#000 20%,transparent 78%)}
.fx-xp__glow{position:absolute;left:50%;top:52%;width:62cqw;height:34cqw;margin:-17cqw 0 0 -31cqw;border-radius:50%;
  background:radial-gradient(ellipse at center,rgba(6,182,212,.28),rgba(6,182,212,0) 66%);filter:blur(18px);pointer-events:none}
.fx-xp__stage{position:absolute;inset:0;display:grid;place-items:center;perspective:900px;perspective-origin:50% 46%;
  cursor:grab;touch-action:pan-y;outline:none}
.fx-xp__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-xp__stage.is-drag{cursor:grabbing}
.fx-xp__plate{position:relative;transform-style:preserve-3d;transform:rotateX(18deg) rotateY(-26deg);will-change:transform;
  display:grid;place-items:center;transition:transform .5s cubic-bezier(.16,1,.3,1)}
.fx-xp__stage.is-drag .fx-xp__plate{transition:none}
.fx-xp__stack{position:absolute;inset:0;display:grid;place-items:center;transform-style:preserve-3d}
.fx-xp__layer,.fx-xp__face{display:block;font-size:104px;font-size:clamp(56px,19cqw,132px);font-weight:600;letter-spacing:.015em;line-height:.82;
  white-space:nowrap;user-select:none}
.fx-xp__layer{position:absolute;left:50%;top:50%;color:#0A4E5E;transform:translate(-50%,-50%) translateZ(-2px)}
.fx-xp__layer:nth-child(2){transform:translate(-50%,-50%) translateZ(-4px);color:#095260}
.fx-xp__layer:nth-child(3){transform:translate(-50%,-50%) translateZ(-6px);color:#085765}
.fx-xp__layer:nth-child(4){transform:translate(-50%,-50%) translateZ(-8px);color:#075C6A}
.fx-xp__layer:nth-child(5){transform:translate(-50%,-50%) translateZ(-10px);color:#066170}
.fx-xp__layer:nth-child(6){transform:translate(-50%,-50%) translateZ(-12px);color:#056675}
.fx-xp__layer:nth-child(7){transform:translate(-50%,-50%) translateZ(-14px);color:#046B7A}
.fx-xp__layer:nth-child(8){transform:translate(-50%,-50%) translateZ(-16px);color:#037080}
.fx-xp__layer:nth-child(9){transform:translate(-50%,-50%) translateZ(-18px);color:#027585}
.fx-xp__layer:nth-child(10){transform:translate(-50%,-50%) translateZ(-20px);color:#0A2A33}
.fx-xp__face{position:relative;transform:translateZ(.5px);
  background:linear-gradient(100deg,#FFFFFF 0%,#A5F3FC 28%,#F1F5F9 52%,#E2E8F0 70%,#FFFFFF 100%);
  background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 2px 0 rgba(6,182,212,.5)) drop-shadow(0 0 22px rgba(6,182,212,.28));
  animation:fx-xp-sheen 9s ease-in-out infinite}
.fx-xp__plateLine{position:absolute;left:2%;right:2%;bottom:8%;height:1px;background:linear-gradient(90deg,transparent,rgba(6,182,212,.5),transparent);
  transform:translateZ(-21px)}
@keyframes fx-xp-sheen{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.fx-xp__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-xp__tag,.fx-xp__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-xp__tag{color:#A5F3FC}
.fx-xp__read{color:#5F6E7F;font-variant-numeric:tabular-nums}
.fx-xp__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){
  .fx-xp__face{animation:none;background-position:30% 50%}
  .fx-xp__plate{transition:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size]">
  <div class="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(241,245,249,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(241,245,249,0.05)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_45%,#000_20%,transparent_78%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute left-1/2 top-[52%] h-[34cqw] w-[62cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.28),rgba(6,182,212,0)_66%)] blur-[18px]" aria-hidden="true"></div>

  <div class="fx-xp__stage absolute inset-0 grid cursor-grab place-items-center outline-none [perspective:900px] [perspective-origin:50%_46%] [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Extruded three-dimensional headline reading DEPTH. Drag or use the arrow keys to orbit.">
    <div class="fx-xp__plate relative grid place-items-center [transform-style:preserve-3d] [transform:rotateX(18deg)_rotateY(-26deg)] will-change-transform" data-plate>
      <div class="fx-xp__stack absolute inset-0 grid place-items-center [transform-style:preserve-3d]" aria-hidden="true">
${layers}
      </div>
      <div class="fx-xp__face relative [transform:translateZ(0.5px)] font-semibold leading-[0.82] tracking-[0.015em] whitespace-nowrap [background:linear-gradient(100deg,#FFFFFF_0%,#A5F3FC_28%,#F1F5F9_52%,#E2E8F0_70%,#FFFFFF_100%)] bg-[length:220%_100%] bg-clip-text text-transparent [filter:drop-shadow(0_2px_0_rgba(6,182,212,0.5))_drop-shadow(0_0_22px_rgba(6,182,212,0.28))]" aria-hidden="true">DEPTH</div>
      <div class="fx-xp__plateLine absolute inset-x-[2%] bottom-[8%] h-px bg-[linear-gradient(90deg,transparent,rgba(6,182,212,0.5),transparent)] [transform:translateZ(-21px)]" aria-hidden="true"></div>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-xp__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">PRESERVE-3D · 10 LAYERS</span>
    <span class="fx-xp__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#5F6E7F]" data-read>RX 18° · RY −26°</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">DRAG TO ORBIT · ARROWS · DOUBLE-CLICK TO RESET</p>
</div>
`;

const twCss = `
.fx-xp__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-xp__stage.is-drag{cursor:grabbing}
.fx-xp__plate{transition:transform 0.5s cubic-bezier(0.16,1,0.3,1)}
.fx-xp__stage.is-drag .fx-xp__plate{transition:none}
.fx-xp__layer,.fx-xp__face{font-size:104px;font-size:clamp(56px,19cqw,132px)}
.fx-xp__layer{position:absolute;left:50%;top:50%;display:block;color:#0A4E5E;transform:translate(-50%,-50%) translateZ(-2px)}
.fx-xp__layer:nth-child(2){transform:translate(-50%,-50%) translateZ(-4px);color:#095260}
.fx-xp__layer:nth-child(3){transform:translate(-50%,-50%) translateZ(-6px);color:#085765}
.fx-xp__layer:nth-child(4){transform:translate(-50%,-50%) translateZ(-8px);color:#075C6A}
.fx-xp__layer:nth-child(5){transform:translate(-50%,-50%) translateZ(-10px);color:#066170}
.fx-xp__layer:nth-child(6){transform:translate(-50%,-50%) translateZ(-12px);color:#056675}
.fx-xp__layer:nth-child(7){transform:translate(-50%,-50%) translateZ(-14px);color:#046B7A}
.fx-xp__layer:nth-child(8){transform:translate(-50%,-50%) translateZ(-16px);color:#037080}
.fx-xp__layer:nth-child(9){transform:translate(-50%,-50%) translateZ(-18px);color:#027585}
.fx-xp__layer:nth-child(10){transform:translate(-50%,-50%) translateZ(-20px);color:#0A2A33}
.fx-xp__face{animation:fx-xp-sheen 9s ease-in-out infinite}
@keyframes fx-xp-sheen{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const plate = root.querySelector('[data-plate]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rx = 18;
  let ry = -26;
  let drag = false;
  let sx = 0;
  let sy = 0;
  let brx = 0;
  let bry = 0;
  let touched = false;

  function paint() {
    plate.style.transform = 'rotateX(' + rx.toFixed(1) + 'deg) rotateY(' + ry.toFixed(1) + 'deg)';
    read.textContent = 'RX ' + Math.round(rx) + '° · RY ' + (ry < 0 ? '−' : '') + Math.abs(Math.round(ry)) + '°';
    stage.setAttribute('aria-label', 'Extruded headline DEPTH, rotated ' + Math.round(rx) + ' degrees on X and ' + Math.round(ry) + ' on Y. Drag or use the arrow keys.');
  }

  stage.addEventListener('pointerdown', (event) => {
    drag = true;
    touched = true;
    sx = event.clientX;
    sy = event.clientY;
    brx = rx;
    bry = ry;
    stage.classList.add('is-drag');
    if (stage.setPointerCapture) {
      try { stage.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    }
  }, { signal });

  stage.addEventListener('pointermove', (event) => {
    if (!drag) return;
    rx = Math.max(-42, Math.min(42, brx - (event.clientY - sy) * 0.28));
    ry = Math.max(-72, Math.min(72, bry + (event.clientX - sx) * 0.32));
    paint();
  }, { signal });

  function end() {
    if (!drag) return;
    drag = false;
    stage.classList.remove('is-drag');
  }
  stage.addEventListener('pointerup', end, { signal });
  stage.addEventListener('pointercancel', end, { signal });

  stage.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 8 : 3;
    let used = true;
    if (event.key === 'ArrowLeft') ry -= step;
    else if (event.key === 'ArrowRight') ry += step;
    else if (event.key === 'ArrowUp') rx = Math.max(-42, rx - step);
    else if (event.key === 'ArrowDown') rx = Math.min(42, rx + step);
    else used = false;
    if (!used) return;
    event.preventDefault();
    ry = Math.max(-72, Math.min(72, ry));
    paint();
  }, { signal });

  stage.addEventListener('dblclick', () => {
    touched = false;
    rx = 18;
    ry = -26;
    paint();
  }, { signal });

  if (!reduce) {
    let t = 0;
    let raf = 0;
    const drift = () => {
      t += 0.004;
      if (!drag && !touched) {
        ry = -26 + Math.sin(t) * 7;
        rx = 18 + Math.cos(t * 0.8) * 3;
        paint();
      }
      raf = window.requestAnimationFrame(drift);
    };
    raf = window.requestAnimationFrame(drift);
    ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  }

  paint();

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-xp',
  componentName: 'ExtrudedHeadlinePlate'
});

export const mount = component.mount;
export const code = component.code;
export default component;
