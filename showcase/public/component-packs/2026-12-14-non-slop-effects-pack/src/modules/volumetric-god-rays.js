import { define } from '../_kit.js';

/* 14 — Volumetric god rays
   Angled shafts of light driven through a forest frame, with dust motes
   drifting in them. The pointer tips the shafts and the motes hold their own
   slow fall. */

export const meta = {
  slug: 'volumetric-god-rays',
  name: 'Volumetric god rays',
  group: 'Cinematic Lighting & Cutout Presets',
  blurb: 'Angled shafts of light driven through a real forest frame with dust motes drifting in them; the pointer tips the shafts and the motes keep their slow fall.',
  hint: 'move to tip the shafts'
};

const IMG = 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&amp;fit=crop&amp;w=900&amp;h=620&q=78';

const motes = Array.from({ length: 14 }, () => '<i class="fx-gr__mote"></i>').join('');

const html = `
<div class="fx-gr" data-root>
  <div class="fx-gr__stage" data-stage tabindex="0" role="img" aria-label="A forest photograph with angled shafts of light and drifting dust. Move the pointer to tip the shafts.">
    <img class="fx-gr__photo" loading="lazy" decoding="async" src="${IMG}" alt="Sunlight coming through tall trees in a forest" />
    <span class="fx-gr__grade" aria-hidden="true"></span>
    <div class="fx-gr__shafts" data-shafts aria-hidden="true">
      <span class="fx-gr__shaft"></span>
      <span class="fx-gr__shaft"></span>
      <span class="fx-gr__shaft"></span>
      <span class="fx-gr__shaft"></span>
      <span class="fx-gr__shaft"></span>
      <span class="fx-gr__shaft"></span>
    </div>
    <div class="fx-gr__motes" aria-hidden="true">${motes}</div>
    <span class="fx-gr__bloom" aria-hidden="true"></span>
    <span class="fx-gr__vig" aria-hidden="true"></span>
  </div>

  <div class="fx-gr__hud">
    <span class="fx-gr__tag">SHAFTS · 6 · DUST 14</span>
    <span class="fx-gr__read" data-read>TILT 26°</span>
  </div>
  <p class="fx-gr__hint">MOVE TO TIP THE SHAFTS · ARROWS</p>
</div>
`;

const css = `
.fx-gr{position:relative;width:100%;height:100%;overflow:hidden;background:#070B0A;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-gr *,.fx-gr *::before,.fx-gr *::after{box-sizing:border-box}
.fx-gr__stage{position:absolute;inset:0;overflow:hidden;outline:none;cursor:ew-resize;touch-action:pan-y}
.fx-gr__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-gr__photo{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;
  filter:saturate(.72) contrast(1.06) brightness(.62)}
.fx-gr__grade{position:absolute;inset:0;
  background:linear-gradient(160deg,rgba(20,30,24,.28) 0%,rgba(6,10,12,.5) 58%,rgba(3,6,8,.9) 100%)}
.fx-gr__shafts{position:absolute;inset:-24% -16%;transform:rotate(26deg);will-change:transform;
  mix-blend-mode:screen;filter:blur(10px)}
.fx-gr__shaft{position:absolute;top:-10%;bottom:-10%;width:12%;
  background:linear-gradient(90deg,transparent,rgba(255,244,206,.78) 38%,rgba(210,255,238,.3) 72%,transparent);
  animation:fx-gr-breathe 9s ease-in-out infinite}
.fx-gr__shaft:nth-child(1){left:6%;width:9%;animation-delay:-1s}
.fx-gr__shaft:nth-child(2){left:22%;width:14%;animation-delay:-3.4s;opacity:.8}
.fx-gr__shaft:nth-child(3){left:41%;width:7%;animation-delay:-5.6s;opacity:.6}
.fx-gr__shaft:nth-child(4){left:56%;width:16%;animation-delay:-2.1s}
.fx-gr__shaft:nth-child(5){left:74%;width:10%;animation-delay:-6.8s;opacity:.7}
.fx-gr__shaft:nth-child(6){left:87%;width:8%;animation-delay:-4.2s;opacity:.5}
@keyframes fx-gr-breathe{0%,100%{opacity:.42}50%{opacity:.95}}
.fx-gr__motes{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
.fx-gr__mote{position:absolute;width:2px;height:2px;border-radius:50%;background:rgba(255,248,220,.9);
  box-shadow:0 0 6px rgba(255,240,200,.8);animation:fx-gr-fall 16s linear infinite}
.fx-gr__mote:nth-child(1){left:14%;top:12%;animation-duration:17s}
.fx-gr__mote:nth-child(2){left:26%;top:64%;animation-duration:22s;animation-delay:-4s}
.fx-gr__mote:nth-child(3){left:33%;top:34%;animation-duration:19s;animation-delay:-9s}
.fx-gr__mote:nth-child(4){left:44%;top:72%;animation-duration:24s;animation-delay:-2s}
.fx-gr__mote:nth-child(5){left:52%;top:22%;animation-duration:20s;animation-delay:-13s}
.fx-gr__mote:nth-child(6){left:61%;top:52%;animation-duration:18s;animation-delay:-6s}
.fx-gr__mote:nth-child(7){left:68%;top:16%;animation-duration:26s;animation-delay:-11s}
.fx-gr__mote:nth-child(8){left:74%;top:66%;animation-duration:21s;animation-delay:-3s}
.fx-gr__mote:nth-child(9){left:82%;top:38%;animation-duration:23s;animation-delay:-15s}
.fx-gr__mote:nth-child(10){left:20%;top:44%;animation-duration:19s;animation-delay:-7s}
.fx-gr__mote:nth-child(11){left:38%;top:82%;animation-duration:25s;animation-delay:-5s}
.fx-gr__mote:nth-child(12){left:57%;top:8%;animation-duration:18s;animation-delay:-12s}
.fx-gr__mote:nth-child(13){left:88%;top:58%;animation-duration:22s;animation-delay:-8s}
.fx-gr__mote:nth-child(14){left:48%;top:46%;animation-duration:27s;animation-delay:-1s}
@keyframes fx-gr-fall{
  0%{transform:translate3d(0,-10%,0);opacity:0}
  12%{opacity:.9}
  88%{opacity:.7}
  100%{transform:translate3d(26px,140%,0);opacity:0}
}
.fx-gr__bloom{position:absolute;left:24%;top:-6%;width:52%;height:52%;pointer-events:none;
  background:radial-gradient(circle,rgba(255,246,214,.4),transparent 66%);filter:blur(18px)}
.fx-gr__vig{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(84% 74% at 46% 40%,transparent 38%,rgba(3,6,8,.82) 100%)}
.fx-gr__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-gr__tag,.fx-gr__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-gr__tag{color:#FDE9B8}
.fx-gr__read{color:#A5F3FC;font-variant-numeric:tabular-nums}
.fx-gr__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:6}
@media (prefers-reduced-motion:reduce){
  .fx-gr__shaft{animation:none;opacity:.7}
  .fx-gr__mote{animation:none;opacity:.5}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#070B0A] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-gr__stage absolute inset-0 cursor-ew-resize overflow-hidden outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="A forest photograph with angled shafts of light and drifting dust. Move the pointer to tip the shafts.">
    <img class="fx-gr__photo absolute inset-0 block h-full w-full object-cover" loading="lazy" decoding="async" src="${IMG}" alt="Sunlight coming through tall trees in a forest" />
    <span class="fx-gr__grade absolute inset-0" aria-hidden="true"></span>
    <div class="fx-gr__shafts absolute -inset-y-1/4 -inset-x-1/6 rotate-[26deg] mix-blend-screen blur-[10px]" data-shafts aria-hidden="true">
      <span class="fx-gr__shaft"></span>
      <span class="fx-gr__shaft"></span>
      <span class="fx-gr__shaft"></span>
      <span class="fx-gr__shaft"></span>
      <span class="fx-gr__shaft"></span>
      <span class="fx-gr__shaft"></span>
    </div>
    <div class="fx-gr__motes absolute inset-0 mix-blend-screen" aria-hidden="true">${motes}</div>
    <span class="fx-gr__bloom absolute -top-[6%] left-[24%] h-[52%] w-[52%] blur-[18px]" aria-hidden="true"></span>
    <span class="fx-gr__vig absolute inset-0" aria-hidden="true"></span>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-gr__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#FDE9B8]">SHAFTS · 6 · DUST 14</span>
    <span class="fx-gr__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]" data-read>TILT 26°</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">MOVE TO TIP THE SHAFTS · ARROWS</p>
</div>
`;

const twCss = `
.fx-gr__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-gr__photo{filter:saturate(0.72) contrast(1.06) brightness(0.62)}
.fx-gr__grade{background:linear-gradient(160deg,rgba(20,30,24,0.28)_0%,rgba(6,10,12,0.5)_58%,rgba(3,6,8,0.9)_100%)}
.fx-gr__shafts{will-change:transform;filter:blur(10px)}
.fx-gr__shaft{position:absolute;top:-10%;bottom:-10%;width:12%;background:linear-gradient(90deg,transparent,rgba(255,244,206,0.78)_38%,rgba(210,255,238,0.3)_72%,transparent);animation:fx-gr-breathe 9s ease-in-out infinite}
.fx-gr__shaft:nth-child(1){left:6%;width:9%;animation-delay:-1s}
.fx-gr__shaft:nth-child(2){left:22%;width:14%;animation-delay:-3.4s;opacity:0.8}
.fx-gr__shaft:nth-child(3){left:41%;width:7%;animation-delay:-5.6s;opacity:0.6}
.fx-gr__shaft:nth-child(4){left:56%;width:16%;animation-delay:-2.1s}
.fx-gr__shaft:nth-child(5){left:74%;width:10%;animation-delay:-6.8s;opacity:0.7}
.fx-gr__shaft:nth-child(6){left:87%;width:8%;animation-delay:-4.2s;opacity:0.5}
@keyframes fx-gr-breathe{0%,100%{opacity:0.42}50%{opacity:0.95}}
.fx-gr__mote{position:absolute;width:2px;height:2px;border-radius:50%;background:rgba(255,248,220,0.9);box-shadow:0_0_6px_rgba(255,240,200,0.8);animation:fx-gr-fall 16s linear infinite}
@keyframes fx-gr-fall{0%{transform:translate3d(0,-10%,0);opacity:0}12%{opacity:0.9}88%{opacity:0.7}100%{transform:translate3d(26px,140%,0);opacity:0}}
.fx-gr__bloom{background:radial-gradient(circle,rgba(255,246,214,0.4),transparent_66%);pointer-events:none}
.fx-gr__vig{pointer-events:none;background:radial-gradient(84%_74%_at_46%_40%,transparent_38%,rgba(3,6,8,0.82)_100%)}
@media (prefers-reduced-motion:reduce){.fx-gr__shaft{animation:none;opacity:0.7}.fx-gr__mote{animation:none;opacity:0.5}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const shafts = root.querySelector('[data-shafts]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;

  let width = stage.clientWidth || 660;
  let tilt = 26;
  let goal = 26;
  let shift = 0;
  let shiftGoal = 0;
  let raf = 0;

  function paint() {
    shafts.style.transform = 'rotate(' + tilt.toFixed(2) + 'deg) translate3d(' + shift.toFixed(1) + 'px,0,0)';
    read.textContent = 'TILT ' + Math.round(tilt) + '°';
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / Math.max(1, rect.width);
    const y = (event.clientY - rect.top) / Math.max(1, rect.height);
    goal = 12 + x * 30;
    shiftGoal = (y - 0.5) * 40;
  }, { signal });
  stage.addEventListener('pointerleave', () => { goal = 26; shiftGoal = 0; }, { signal });

  stage.addEventListener('keydown', (event) => {
    let used = true;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') goal = Math.min(56, goal + 3);
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') goal = Math.max(6, goal - 3);
    else used = false;
    if (!used) return;
    event.preventDefault();
  }, { signal });

  function tick() {
    tilt += (goal - tilt) * 0.07;
    shift += (shiftGoal - shift) * 0.07;
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  if (window.ResizeObserver) {
    const observer = new window.ResizeObserver(() => { width = stage.clientWidth || width; });
    observer.observe(stage);
    ac.signal.addEventListener('abort', () => observer.disconnect());
  }

  paint();
  raf = window.requestAnimationFrame(tick);
  ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-gr',
  componentName: 'GodRays'
});

export const mount = component.mount;
export const code = component.code;
export default component;
