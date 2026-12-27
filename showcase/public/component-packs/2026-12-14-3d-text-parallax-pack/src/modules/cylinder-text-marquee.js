import { define } from '../_kit.js';

/* 04 — Cylinder text marquee
   Two rings of characters placed around a Y axis (rotateY + translateZ),
   counter-rotating on preserve-3d. Drag to spin, release to keep the
   momentum, hover to slow it down. */

export const meta = {
  slug: 'cylinder-text-marquee',
  name: 'Cylinder text marquee',
  group: 'Extruded Type',
  blurb: 'A real 3D type cylinder: forty-eight characters seated around a Y axis, counter-rotating with drag momentum and a hover brake.',
  hint: 'drag the drum to spin it'
};

const RING_A = Array.from({ length: 48 }, (_, i) => 'DEPTH IN ORBIT · '[i % 16]);
const RING_B = Array.from({ length: 26 }, (_, i) => 'TYPE · LAYER · '[i % 13]);

const ringA = RING_A.map((ch, i) =>
  `        <span class="fx-cy__ch" data-ch>${ch === ' ' ? '&nbsp;' : ch}</span>`
).join('\n');
const ringB = RING_B.map((ch) =>
  `        <span class="fx-cy__ch fx-cy__ch--b" data-ch>${ch === ' ' ? '&nbsp;' : ch}</span>`
).join('\n');

const angleCss = (count, prefix, radius) => {
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const a = (360 / count) * i;
    out += `.${prefix} .fx-cy__ch:nth-child(${i + 1}){transform:rotateY(${a.toFixed(2)}deg) translateZ(${radius})}\n`;
  }
  return out;
};

const html = `
<div class="fx-cy" data-root>
  <div class="fx-cy__glow" aria-hidden="true"></div>
  <div class="fx-cy__stage" data-stage tabindex="0" role="img" aria-label="Revolving three-dimensional cylinder of text reading MULTI LAYER DEPTH">
    <div class="fx-cy__scene" data-scene>
      <div class="fx-cy__ring fx-cy__ring--a" data-ring-a aria-hidden="true">
${ringA}
      </div>
      <div class="fx-cy__ring fx-cy__ring--b" data-ring-b aria-hidden="true">
${ringB}
      </div>
      <div class="fx-cy__rail fx-cy__rail--top" aria-hidden="true"></div>
      <div class="fx-cy__rail fx-cy__rail--bottom" aria-hidden="true"></div>
      <div class="fx-cy__floor" aria-hidden="true"></div>
    </div>
  </div>

  <div class="fx-cy__hud">
    <span class="fx-cy__tag">CYLINDER · 48 + 26 GLYPHS</span>
    <span class="fx-cy__read" data-read>9.0 °/f</span>
  </div>
  <p class="fx-cy__hint">DRAG TO SPIN · RELEASE FOR MOMENTUM · HOVER TO BRAKE</p>
</div>
`;

const css = `
.fx-cy{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(130% 110% at 50% 40%,#101C27 0%,#0D1117 52%,#070B10 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-cy *,.fx-cy *::before,.fx-cy *::after{box-sizing:border-box}
.fx-cy__glow{position:absolute;left:50%;top:50%;width:80cqw;height:60cqw;margin:-30cqw 0 0 -40cqw;border-radius:50%;
  background:radial-gradient(ellipse at center,rgba(6,182,212,.16),transparent 64%);filter:blur(20px);pointer-events:none}
.fx-cy__stage{position:absolute;inset:0;display:grid;place-items:center;perspective:1000px;perspective-origin:50% 46%;
  cursor:grab;touch-action:pan-y;outline:none}
.fx-cy__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-cy__stage.is-drag{cursor:grabbing}
.fx-cy__scene{position:relative;width:1px;height:1px;transform-style:preserve-3d;transform:rotateX(-8deg)}
.fx-cy__ring{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d;will-change:transform}
.fx-cy__ch{position:absolute;left:0;top:0;display:block;transform-origin:50% 50%;
  font-size:36px;font-size:clamp(16px,5.4cqw,40px);font-weight:600;letter-spacing:.01em;line-height:1;
  color:#F1F5F9;text-shadow:0 2px 10px rgba(0,0,0,.6);
  transform-style:preserve-3d;backface-visibility:hidden;will-change:transform}
.fx-cy__ring--a .fx-cy__ch{margin:-16px 0 0 -11px}
.fx-cy__ring--b .fx-cy__ch{margin:-7px 0 0 -6px;font-size:17px;font-size:clamp(8px,2.4cqw,18px);font-weight:500;color:#7DD3E8}
.fx-cy__ring--a .fx-cy__ch:nth-child(3n){color:#A5F3FC}
.fx-cy__ring--a .fx-cy__ch:nth-child(4n){color:#67E8F9}
.fx-cy__ring--a .fx-cy__ch:nth-child(5n){color:#818CF8}
${angleCss(RING_A.length, 'fx-cy__ring--a', '27cqw')}${angleCss(RING_B.length, 'fx-cy__ring--b', '9cqw')}
.fx-cy__ring--b{transform:translateY(10.5cqw)}
.fx-cy__rail{position:absolute;left:0;top:0;width:54cqw;height:13cqw;border-radius:50%;
  border:1px solid rgba(165,243,252,.22);pointer-events:none;
  transform:translate(-50%,-50%) rotateX(74deg)}
.fx-cy__rail--top{margin-top:-2.2cqw;opacity:.55}
.fx-cy__rail--bottom{margin-top:2.4cqw;opacity:.35;border-color:rgba(6,182,212,.3)}
.fx-cy__floor{position:absolute;left:50%;top:9cqw;width:62cqw;height:10cqw;margin-left:-31cqw;border-radius:50%;
  background:radial-gradient(ellipse at center,rgba(6,182,212,.22),transparent 68%);filter:blur(6px);transform:rotateX(78deg)}
.fx-cy__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-cy__tag,.fx-cy__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-cy__tag{color:#A5F3FC}
.fx-cy__read{color:#5F6E7F;font-variant-numeric:tabular-nums}
.fx-cy__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){
  .fx-cy__ring{transition:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="pointer-events-none absolute left-1/2 top-1/2 h-[60cqw] w-[80cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.16),transparent_64%)] blur-[20px]" aria-hidden="true"></div>

  <div class="fx-cy__stage absolute inset-0 grid cursor-grab place-items-center outline-none [perspective:1000px] [perspective-origin:50%_46%] [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Revolving three-dimensional cylinder of text reading MULTI LAYER DEPTH">
    <div class="fx-cy__scene relative h-px w-px [transform-style:preserve-3d] [transform:rotateX(-8deg)]" data-scene>
      <div class="fx-cy__ring fx-cy__ring--a absolute left-0 top-0 h-0 w-0 [transform-style:preserve-3d] will-change-transform" data-ring-a aria-hidden="true">
${ringA}
      </div>
      <div class="fx-cy__ring fx-cy__ring--b absolute left-0 top-0 h-0 w-0 [transform-style:preserve-3d] will-change-transform" data-ring-b aria-hidden="true">
${ringB}
      </div>
      <div class="fx-cy__rail fx-cy__rail--top" aria-hidden="true"></div>
      <div class="fx-cy__rail fx-cy__rail--bottom" aria-hidden="true"></div>
      <div class="fx-cy__rail fx-cy__rail--top" aria-hidden="true"></div>
      <div class="fx-cy__rail fx-cy__rail--bottom" aria-hidden="true"></div>
      <div class="fx-cy__floor" aria-hidden="true"></div>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-cy__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">CYLINDER · 48 + 26 GLYPHS</span>
    <span class="fx-cy__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#5F6E7F]" data-read>9.0 °/f</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">DRAG TO SPIN · RELEASE FOR MOMENTUM · HOVER TO BRAKE</p>
</div>
`;

const twCss = `
.fx-cy__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-cy__stage.is-drag{cursor:grabbing}
.fx-cy__ch{position:absolute;left:0;top:0;display:block;transform-origin:50% 50%;font-size:38px;font-size:clamp(18px,5.6cqw,44px);font-weight:600;letter-spacing:-0.02em;line-height:1;color:#F1F5F9;text-shadow:0 2px 10px rgba(0,0,0,0.6);transform-style:preserve-3d;will-change:transform}
.fx-cy__ring--a .fx-cy__ch{margin:-16px 0 0 -11px}
.fx-cy__ring--b .fx-cy__ch{margin:-7px 0 0 -6px;font-size:17px;font-size:clamp(8px,2.4cqw,18px);font-weight:500;color:#7DD3E8}
.fx-cy__ring--a .fx-cy__ch:nth-child(3n){color:#A5F3FC}
.fx-cy__ring--a .fx-cy__ch:nth-child(4n){color:#67E8F9}
.fx-cy__ring--a .fx-cy__ch:nth-child(5n){color:#818CF8}
${angleCss(RING_A.length, 'fx-cy__ring--a', '27cqw')}${angleCss(RING_B.length, 'fx-cy__ring--b', '9cqw')}
.fx-cy__ring--b{transform:translateY(10.5cqw)}
.fx-cy__rail{position:absolute;left:0;top:0;width:54cqw;height:13cqw;border-radius:50%;
  border:1px solid rgba(165,243,252,.22);pointer-events:none;
  transform:translate(-50%,-50%) rotateX(74deg)}
.fx-cy__rail--top{margin-top:-2.2cqw;opacity:.55}
.fx-cy__rail--bottom{margin-top:2.4cqw;opacity:.35;border-color:rgba(6,182,212,.3)}
.fx-cy__rail{position:absolute;left:0;top:0;width:54cqw;height:13cqw;border-radius:50%;border:1px solid rgba(165,243,252,0.22);pointer-events:none;transform:translate(-50%,-50%) rotateX(74deg)}
.fx-cy__rail--top{margin-top:-2.2cqw;opacity:0.55}
.fx-cy__rail--bottom{margin-top:2.4cqw;opacity:0.35;border-color:rgba(6,182,212,0.3)}
.fx-cy__floor{position:absolute;left:50%;top:9cqw;width:62cqw;height:10cqw;margin-left:-31cqw;border-radius:50%;background:radial-gradient(ellipse at center,rgba(6,182,212,0.22),transparent 68%);filter:blur(6px);transform:rotateX(78deg)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const ringA = root.querySelector('[data-ring-a]');
  const ringB = root.querySelector('[data-ring-b]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let angleA = 0;
  let speed = reduce ? 0 : 0.24;
  let drag = false;
  let lastX = 0;
  let lastMove = 0;
  let hover = false;
  let raf = 0;
  let frames = 0;

  function paint() {
    ringA.style.transform = 'rotateY(' + angleA.toFixed(2) + 'deg)';
    ringB.style.transform = 'translateY(10.5cqw) rotateY(' + (-angleA * 1.3).toFixed(2) + 'deg)';
    if (frames % 6 === 0) read.textContent = Math.abs(speed * 60).toFixed(1) + ' °/s';
  }

  function loop() {
    frames += 1;
    if (!drag) {
      const brake = hover ? 0.25 : 1;
      angleA += speed * brake;
      speed += ((reduce ? 0 : 0.24) - speed) * 0.012;
    }
    paint();
    raf = window.requestAnimationFrame(loop);
  }

  stage.addEventListener('pointerdown', (event) => {
    drag = true;
    lastX = event.clientX;
    lastMove = performance.now();
    stage.classList.add('is-drag');
    if (stage.setPointerCapture) {
      try { stage.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    }
  }, { signal });

  stage.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const now = performance.now();
    const dx = event.clientX - lastX;
    angleA += dx * 0.45;
    const dt = Math.max(16, now - lastMove);
    speed = (dx * 0.45) / (dt / 16.67);
    lastX = event.clientX;
    lastMove = now;
    paint();
  }, { signal });

  function endDrag() {
    if (!drag) return;
    drag = false;
    stage.classList.remove('is-drag');
  }
  stage.addEventListener('pointerup', endDrag, { signal });
  stage.addEventListener('pointercancel', endDrag, { signal });
  stage.addEventListener('pointerenter', () => { hover = true; }, { signal });
  stage.addEventListener('pointerleave', () => { hover = false; }, { signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') angleA -= 18;
    else if (event.key === 'ArrowRight') angleA += 18;
    else if (event.key === ' ') { speed = speed === 0 ? 0.24 : 0; event.preventDefault(); }
    else return;
    event.preventDefault();
    paint();
  }, { signal });

  raf = window.requestAnimationFrame(loop);
  ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cy',
  componentName: 'CylinderTextMarquee'
});

export const mount = component.mount;
export const code = component.code;
export default component;
