import { define } from '../_kit.js';

/* 12 — Reduced-motion depth heading
   The depth is built from static transforms, so the heading keeps its
   three dimensions with animation switched off. A toggle lets you see both
   states; the system preference decides the default. */

export const meta = {
  slug: 'reduced-motion-depth-heading',
  name: 'Reduced-motion depth heading',
  group: 'Kinetic Type',
  blurb: 'A depth heading that stays three-dimensional with motion off: static extrusion, one optional sheen, and a toggle that reads prefers-reduced-motion.',
  hint: 'switch MOTION off and on'
};

const html = `
<div class="fx-rm" data-root data-motion="on">
  <div class="fx-rm__field" aria-hidden="true"></div>
  <div class="fx-rm__stage" data-stage>
    <div class="fx-rm__head" data-head>
      <span class="fx-rm__line" data-line>STILL</span>
      <span class="fx-rm__line fx-rm__line--outline">DEPTH</span>
      <span class="fx-rm__sub">Three dimensions. No movement required.</span>
    </div>
    <span class="fx-rm__chip" data-chip aria-hidden="true">MOTION OFF · STILL</span>
  </div>

  <div class="fx-rm__hud">
    <span class="fx-rm__tag">REDUCED-MOTION SAFE</span>
    <span class="fx-rm__read" data-read>SYSTEM · NO PREFERENCE</span>
  </div>

  <div class="fx-rm__controls">
    <button class="fx-rm__btn" type="button" data-toggle aria-pressed="true">MOTION ON</button>
    <span class="fx-rm__note">Depth from transforms, not animation</span>
  </div>
  <p class="fx-rm__hint">TOGGLE MOTION · THE HEADING KEEPS ITS DEPTH EITHER WAY</p>
</div>
`;

const css = `
.fx-rm{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(120% 110% at 50% 20%,#111D27 0%,#0D1117 50%,#070B10 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-rm *,.fx-rm *::before,.fx-rm *::after{box-sizing:border-box}
.fx-rm__field{position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(to right,rgba(165,243,252,.05) 1px,transparent 1px),linear-gradient(to bottom,rgba(165,243,252,.05) 1px,transparent 1px);
  background-size:52px 52px;mask-image:radial-gradient(ellipse 75% 65% at 50% 42%,#000,transparent 80%)}
.fx-rm__stage{position:absolute;inset:0;display:grid;place-items:center;padding-bottom:18px;overflow:hidden}
.fx-rm__head{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;will-change:transform}
.fx-rm__line{display:block;font-size:80px;font-size:clamp(42px,14.6cqw,108px);font-weight:600;letter-spacing:-.05em;line-height:.86;
  color:#F1F5F9;text-shadow:1px 1px 0 #0E7490,2px 2px 0 #0C6A83,3px 3px 0 #0B5F76,4px 4px 0 #0A5468,5px 5px 0 #09495B,6px 6px 0 #083E4E,7px 7px 22px rgba(6,182,212,.4)}
.fx-rm__line--outline{color:transparent;-webkit-text-stroke:1px rgba(165,243,252,.55);text-shadow:none}
.fx-rm__sub{margin-top:14px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.22em;text-transform:uppercase;color:#5F6E7F}
.fx-rm__chip{position:absolute;right:8%;top:16%;padding:5px 9px;border:1px solid rgba(6,182,212,.45);border-radius:2px;
  background:rgba(8,13,19,.72);font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.14em;color:#A5F3FC;
  opacity:0;transform:translateY(6px);transition:opacity .3s,transform .3s}
.fx-rm[data-motion="off"] .fx-rm__chip{opacity:1;transform:none}
.fx-rm__sheen{display:none}
.fx-rm[data-motion="on"] .fx-rm__line{animation:fx-rm-breathe 6s ease-in-out infinite}
@keyframes fx-rm-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.fx-rm[data-motion="on"] .fx-rm__field{animation:fx-rm-drift 18s linear infinite}
@keyframes fx-rm-drift{0%{background-position:0 0,0 0}100%{background-position:52px 52px,52px 52px}}
.fx-rm__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-rm__tag,.fx-rm__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-rm__tag{color:#A5F3FC}
.fx-rm__read{color:#5F6E7F;font-variant-numeric:tabular-nums}
.fx-rm__controls{position:absolute;left:16px;right:16px;bottom:30px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.fx-rm__btn{appearance:none;border:1px solid #06B6D4;background:#06B6D4;color:#04171C;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;font-weight:600;padding:6px 11px;border-radius:2px;cursor:pointer;
  transition:background .2s,color .2s}
.fx-rm__btn[aria-pressed="false"]{background:transparent;color:#93A3B5;border-color:rgba(241,245,249,.24)}
.fx-rm__btn:focus-visible{outline:2px solid #06B6D4;outline-offset:2px}
.fx-rm__note{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.12em;color:#44515F}
.fx-rm__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){
  .fx-rm[data-motion="on"] .fx-rm__line,.fx-rm[data-motion="on"] .fx-rm__field{animation:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size]" data-root data-motion="on">
  <div class="fx-rm__field pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(165,243,252,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(165,243,252,0.05)_1px,transparent_1px)] [background-size:52px_52px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_42%,#000,transparent_80%)]" aria-hidden="true"></div>

  <div class="absolute inset-0 grid place-items-center overflow-hidden pb-[18px]" data-stage>
    <div class="fx-rm__head relative flex flex-col items-center gap-0.5 will-change-transform" data-head>
      <span class="fx-rm__line" data-line>STILL</span>
      <span class="fx-rm__line fx-rm__line--outline">DEPTH</span>
      <span class="fx-rm__sub">Three dimensions. No movement required.</span>
    </div>
    <span class="fx-rm__chip" data-chip aria-hidden="true">MOTION OFF · STILL</span>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-rm__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">REDUCED-MOTION SAFE</span>
    <span class="fx-rm__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#5F6E7F]" data-read>SYSTEM · NO PREFERENCE</span>
  </div>

  <div class="absolute inset-x-4 bottom-[30px] flex flex-wrap items-center gap-2.5">
    <button class="fx-rm__btn" type="button" data-toggle aria-pressed="true">MOTION ON</button>
    <span class="fx-rm__note font-mono text-[7px] tracking-[0.12em] text-[#44515F]">Depth from transforms, not animation</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">TOGGLE MOTION · THE HEADING KEEPS ITS DEPTH EITHER WAY</p>
</div>
`;

const twCss = `
.fx-rm__line{display:block;font-size:80px;font-size:clamp(42px,14.6cqw,108px);font-weight:600;letter-spacing:-0.05em;line-height:0.86;color:#F1F5F9;text-shadow:1px 1px 0 #0E7490,2px 2px 0 #0C6A83,3px 3px 0 #0B5F76,4px 4px 0 #0A5468,5px 5px 0 #09495B,6px 6px 0 #083E4E,7px 7px 22px rgba(6,182,212,0.4)}
.fx-rm__line--outline{color:transparent;-webkit-text-stroke:1px rgba(165,243,252,0.55);text-shadow:none}
.fx-rm__sub{margin-top:14px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.22em;text-transform:uppercase;color:#5F6E7F}
.fx-rm__chip{position:absolute;right:8%;top:16%;padding:5px 9px;border:1px solid rgba(6,182,212,0.45);border-radius:2px;background:rgba(8,13,19,0.72);font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.14em;color:#A5F3FC;opacity:0;transform:translateY(6px);transition:opacity 0.3s,transform 0.3s}
.fx-rm[data-motion="off"] .fx-rm__chip{opacity:1;transform:none}
.fx-rm[data-motion="on"] .fx-rm__line{animation:fx-rm-breathe 6s ease-in-out infinite}
@keyframes fx-rm-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.fx-rm[data-motion="on"] .fx-rm__field{animation:fx-rm-drift 18s linear infinite}
@keyframes fx-rm-drift{0%{background-position:0 0,0 0}100%{background-position:52px 52px,52px 52px}}
.fx-rm__btn{appearance:none;border:1px solid #06B6D4;background:#06B6D4;color:#04171C;font-family:ui-monospace,Menlo,monospace;font-size:8px;letter-spacing:0.16em;font-weight:600;padding:6px 11px;border-radius:2px;cursor:pointer}
.fx-rm__btn[aria-pressed="false"]{background:transparent;color:#93A3B5;border-color:rgba(241,245,249,0.24)}
@media (prefers-reduced-motion:reduce){.fx-rm[data-motion="on"] .fx-rm__line,.fx-rm[data-motion="on"] .fx-rm__field{animation:none}}
`;

function setup(root) {
  const head = root.querySelector('[data-head]');
  const chip = root.querySelector('[data-chip]');
  const button = root.querySelector('[data-toggle]');
  const read = root.querySelector('[data-read]');
  const stage = root.querySelector('[data-stage]');
  const ac = new AbortController();
  const signal = ac.signal;
  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let systemReduce = !!(mq && mq.matches);
  let motion = !systemReduce;

  function paint() {
    root.dataset.motion = motion ? 'on' : 'off';
    button.setAttribute('aria-pressed', motion ? 'true' : 'false');
    button.textContent = motion ? 'MOTION ON' : 'MOTION OFF';
    chip.textContent = motion ? 'MOTION ON' : 'MOTION OFF · STILL';
    read.textContent = systemReduce ? 'SYSTEM · REDUCE' : 'SYSTEM · NO PREFERENCE';
    if (!motion) head.style.transform = '';
  }

  button.addEventListener('click', () => {
    motion = !motion;
    paint();
  }, { signal });

  stage.addEventListener('pointermove', (event) => {
    if (!motion) return;
    const rect = stage.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    head.style.transform = 'translate3d(' + (px * 14).toFixed(1) + 'px,' + (py * 10).toFixed(1) + 'px,0) rotateY(' + (px * 6).toFixed(1) + 'deg)';
  }, { signal });

  stage.addEventListener('pointerleave', () => {
    if (motion) head.style.transform = '';
  }, { signal });

  if (mq && mq.addEventListener) {
    mq.addEventListener('change', (event) => {
      systemReduce = event.matches;
      motion = !systemReduce;
      paint();
    }, { signal });
  }

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-rm',
  componentName: 'ReducedMotionDepthHeading'
});

export const mount = component.mount;
export const code = component.code;
export default component;
