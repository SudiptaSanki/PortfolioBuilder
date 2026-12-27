import { define } from '../_kit.js';

/* 21 — Depth-of-field on scroll
   The same frame twice: a blurred plate underneath and a sharp plate on
   top, held open by a radial mask. Scrolling racks the focus; the pointer
   moves the plane of focus.
   */

export const meta = {
  slug: 'depth-of-field-scroll',
  name: 'Depth-of-field on scroll',
  group: 'Cutout Heroes',
  blurb: 'A blurred plate under a sharp one, joined by a radial mask. Scroll racks focus from f/16 to f/1.4 and the pointer moves the plane.',
  hint: 'scroll to rack focus, move to aim it'
};

const html = `
<div class="fx-dof" data-root>
  <div class="fx-dof__stage" data-stage tabindex="0" role="img" aria-label="Portrait with a depth-of-field effect: a sharp focus plane over a blurred plate">
    <img loading="lazy" class="fx-dof__plate fx-dof__plate--blur" data-base src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&amp;fit=crop&amp;w=860&amp;h=600&amp;q=74" alt="" decoding="async" />
    <img loading="lazy" class="fx-dof__plate fx-dof__plate--sharp" data-sharp src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&amp;fit=crop&amp;w=860&amp;h=600&amp;q=74" alt="Portrait of a woman in low blue light" decoding="async" />

    <div class="fx-dof__bokeh" aria-hidden="true">
      <i></i><i></i><i></i><i></i><i></i><i></i>
    </div>

    <div class="fx-dof__frame" aria-hidden="true">
      <span class="fx-dof__corner fx-dof__corner--tl"></span>
      <span class="fx-dof__corner fx-dof__corner--tr"></span>
      <span class="fx-dof__corner fx-dof__corner--bl"></span>
      <span class="fx-dof__corner fx-dof__corner--br"></span>
      <span class="fx-dof__focus" data-focus></span>
    </div>

    <div class="fx-dof__vignette" aria-hidden="true"></div>
  </div>

  <div class="fx-dof__hud">
    <span class="fx-dof__tag">FOCUS PLANE · MASK</span>
    <span class="fx-dof__read" data-read>f/1.4 · BLUR 12</span>
  </div>

  <div class="fx-dof__meter" aria-hidden="true">
    <span>f/16</span>
    <span class="fx-dof__rail"><i data-rail></i></span>
    <span>f/1.4</span>
  </div>
  <p class="fx-dof__hint">SCROLL TO RACK FOCUS · MOVE TO AIM IT</p>
</div>
`;

const css = `
.fx-dof{position:relative;width:100%;height:100%;overflow:hidden;background:#070B10;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;
  --blur:12px;--focus:44%;--fx:50%;--fy:46%}
.fx-dof *,.fx-dof *::before,.fx-dof *::after{box-sizing:border-box}
.fx-dof__stage{position:absolute;inset:0;overflow:hidden;outline:none;cursor:crosshair;touch-action:pan-y}
.fx-dof__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-dof__plate{position:absolute;inset:-4%;width:108%;height:108%;object-fit:cover;
  filter:saturate(.8) contrast(1.04) brightness(.88)}
.fx-dof__plate--blur{filter:blur(var(--blur)) saturate(.72) brightness(.8);transform:scale(1.02)}
.fx-dof__plate--sharp{
  -webkit-mask-image:radial-gradient(circle at var(--fx) var(--fy),#000 0%,#000 var(--focus),rgba(0,0,0,.35) calc(var(--focus) + 9%),transparent calc(var(--focus) + 20%));
  mask-image:radial-gradient(circle at var(--fx) var(--fy),#000 0%,#000 var(--focus),rgba(0,0,0,.35) calc(var(--focus) + 9%),transparent calc(var(--focus) + 20%))}
.fx-dof__bokeh{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
.fx-dof__bokeh i{position:absolute;display:block;border-radius:50%;background:radial-gradient(circle at 32% 30%,rgba(165,243,252,.5),rgba(6,182,212,.14) 62%,transparent 72%);
  filter:blur(3px);animation:fx-dof-drift 16s ease-in-out infinite}
.fx-dof__bokeh i:nth-child(1){left:8%;top:18%;width:54px;height:54px;animation-delay:-1s}
.fx-dof__bokeh i:nth-child(2){left:76%;top:12%;width:38px;height:38px;animation-delay:-4s}
.fx-dof__bokeh i:nth-child(3){left:62%;top:66%;width:76px;height:76px;animation-delay:-7s}
.fx-dof__bokeh i:nth-child(4){left:20%;top:72%;width:30px;height:30px;animation-delay:-9s}
.fx-dof__bokeh i:nth-child(5){left:88%;top:48%;width:44px;height:44px;animation-delay:-11s}
.fx-dof__bokeh i:nth-child(6){left:40%;top:8%;width:22px;height:22px;animation-delay:-13s}
@keyframes fx-dof-drift{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(-10px,8px,0)}}
.fx-dof__frame{position:absolute;inset:0;pointer-events:none}
.fx-dof__corner{position:absolute;width:16px;height:16px;border:1px solid rgba(165,243,252,.5)}
.fx-dof__corner--tl{left:14px;top:44px;border-right:0;border-bottom:0}
.fx-dof__corner--tr{right:14px;top:44px;border-left:0;border-bottom:0}
.fx-dof__corner--bl{left:14px;bottom:44px;border-right:0;border-top:0}
.fx-dof__corner--br{right:14px;bottom:44px;border-left:0;border-top:0}
.fx-dof__focus{position:absolute;left:var(--fx);top:var(--fy);width:34px;height:34px;margin:-17px 0 0 -17px;
  border:1px solid rgba(165,243,252,.8);border-radius:50%;box-shadow:0 0 16px rgba(6,182,212,.5)}
.fx-dof__focus::before,.fx-dof__focus::after{content:"";position:absolute;background:rgba(165,243,252,.8)}
.fx-dof__focus::before{left:50%;top:-6px;width:1px;height:6px}
.fx-dof__focus::after{top:50%;right:-6px;height:1px;width:6px}
.fx-dof__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 100% at 50% 45%,transparent 44%,rgba(3,6,9,.72) 100%)}
.fx-dof__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none;z-index:4}
.fx-dof__tag,.fx-dof__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-dof__tag{color:#A5F3FC}
.fx-dof__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-dof__meter{position:absolute;left:16px;right:16px;bottom:30px;display:flex;align-items:center;gap:10px;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.12em;color:#93A3B5;pointer-events:none;z-index:4}
.fx-dof__rail{position:relative;flex:1;height:1px;background:rgba(241,245,249,.24)}
.fx-dof__rail i{position:absolute;left:0;top:-2px;width:60%;height:5px;background:#06B6D4;box-shadow:0 0 10px rgba(6,182,212,.7);transition:width .1s linear}
.fx-dof__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#6A7C8C;pointer-events:none;z-index:4}
@media (prefers-reduced-motion:reduce){.fx-dof__bokeh i{animation:none}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#070B10] text-[#F1F5F9] [container-type:inline-size] [--blur:12px] [--focus:44%] [--fx:50%] [--fy:46%]" data-root>
  <div class="absolute inset-0 cursor-crosshair overflow-hidden outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Portrait with a depth-of-field effect: a sharp focus plane over a blurred plate">
    <img loading="lazy" class="fx-dof__plate fx-dof__plate--blur" data-base src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&amp;fit=crop&amp;w=860&amp;h=600&amp;q=74" alt="" decoding="async" />
    <img loading="lazy" class="fx-dof__plate fx-dof__plate--sharp" data-sharp src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&amp;fit=crop&amp;w=860&amp;h=600&amp;q=74" alt="Portrait of a woman in low blue light" decoding="async" />

    <div class="fx-dof__bokeh" aria-hidden="true">
      <i></i><i></i><i></i><i></i><i></i><i></i>
    </div>

    <div class="fx-dof__frame" aria-hidden="true">
      <span class="fx-dof__corner fx-dof__corner--tl"></span>
      <span class="fx-dof__corner fx-dof__corner--tr"></span>
      <span class="fx-dof__corner fx-dof__corner--bl"></span>
      <span class="fx-dof__corner fx-dof__corner--br"></span>
      <span class="fx-dof__focus" data-focus></span>
    </div>

    <div class="fx-dof__vignette" aria-hidden="true"></div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[4] flex items-baseline justify-between gap-2.5">
    <span class="fx-dof__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">FOCUS PLANE · MASK</span>
    <span class="fx-dof__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>f/1.4 · BLUR 12</span>
  </div>

  <div class="fx-dof__meter" aria-hidden="true">
    <span>f/16</span>
    <span class="fx-dof__rail"><i data-rail></i></span>
    <span>f/1.4</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#6A7C8C]">SCROLL TO RACK FOCUS · MOVE TO AIM IT</p>
</div>
`;

const twCss = `
.fx-dof__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-dof__plate{position:absolute;inset:-4%;width:108%;height:108%;object-fit:cover;filter:saturate(0.8) contrast(1.04) brightness(0.88)}
.fx-dof__plate--blur{filter:blur(var(--blur)) saturate(0.72) brightness(0.8);transform:scale(1.02)}
.fx-dof__plate--sharp{-webkit-mask-image:radial-gradient(circle at var(--fx) var(--fy),#000 0%,#000 var(--focus),rgba(0,0,0,0.35) calc(var(--focus) + 9%),transparent calc(var(--focus) + 20%));mask-image:radial-gradient(circle at var(--fx) var(--fy),#000 0%,#000 var(--focus),rgba(0,0,0,0.35) calc(var(--focus) + 9%),transparent calc(var(--focus) + 20%))}
.fx-dof__bokeh{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen}
.fx-dof__bokeh i{position:absolute;display:block;border-radius:50%;background:radial-gradient(circle at 32%_30%,rgba(165,243,252,0.5),rgba(6,182,212,0.14)_62%,transparent_72%);filter:blur(3px);animation:fx-dof-drift 16s ease-in-out infinite}
.fx-dof__bokeh i:nth-child(1){left:8%;top:18%;width:54px;height:54px;animation-delay:-1s}
.fx-dof__bokeh i:nth-child(2){left:76%;top:12%;width:38px;height:38px;animation-delay:-4s}
.fx-dof__bokeh i:nth-child(3){left:62%;top:66%;width:76px;height:76px;animation-delay:-7s}
.fx-dof__bokeh i:nth-child(4){left:20%;top:72%;width:30px;height:30px;animation-delay:-9s}
.fx-dof__bokeh i:nth-child(5){left:88%;top:48%;width:44px;height:44px;animation-delay:-11s}
.fx-dof__bokeh i:nth-child(6){left:40%;top:8%;width:22px;height:22px;animation-delay:-13s}
@keyframes fx-dof-drift{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(-10px,8px,0)}}
.fx-dof__frame{position:absolute;inset:0;pointer-events:none}
.fx-dof__corner{position:absolute;width:16px;height:16px;border:1px solid rgba(165,243,252,0.5)}
.fx-dof__corner--tl{left:14px;top:44px;border-right:0;border-bottom:0}
.fx-dof__corner--tr{right:14px;top:44px;border-left:0;border-bottom:0}
.fx-dof__corner--bl{left:14px;bottom:44px;border-right:0;border-top:0}
.fx-dof__corner--br{right:14px;bottom:44px;border-left:0;border-top:0}
.fx-dof__focus{position:absolute;left:var(--fx);top:var(--fy);width:34px;height:34px;margin:-17px 0 0 -17px;border:1px solid rgba(165,243,252,0.8);border-radius:50%;box-shadow:0 0 16px rgba(6,182,212,0.5)}
.fx-dof__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120%_100%_at_50%_45%,transparent_44%,rgba(3,6,9,0.72)_100%)}
.fx-dof__rail{position:relative;flex:1;height:1px;background:rgba(241,245,249,0.24)}
.fx-dof__rail i{position:absolute;left:0;top:-2px;width:60%;height:5px;background:#06B6D4;box-shadow:0 0 10px rgba(6,182,212,0.7);transition:width 0.1s linear}
@media (prefers-reduced-motion:reduce){.fx-dof__bokeh i{animation:none}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const read = root.querySelector('[data-read]');
  const rail = root.querySelector('[data-rail]');
  const ac = new AbortController();
  const signal = ac.signal;
  let queued = false;

  function compute() {
    const rect = root.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
    const blur = 16 - p * 13;
    const focus = 30 + p * 30;
    root.style.setProperty('--blur', blur.toFixed(1) + 'px');
    root.style.setProperty('--focus', focus.toFixed(0) + '%');
    read.textContent = 'f/' + (16 - p * 14.6).toFixed(1) + ' · BLUR ' + Math.round(blur);
    rail.style.width = (p * 100).toFixed(1) + '%';
  }

  function schedule() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(() => { queued = false; compute(); });
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    root.style.setProperty('--fx', (((event.clientX - rect.left) / rect.width) * 100).toFixed(1) + '%');
    root.style.setProperty('--fy', (((event.clientY - rect.top) / rect.height) * 100).toFixed(1) + '%');
  }, { signal });

  window.addEventListener('scroll', schedule, { passive: true, signal });
  window.addEventListener('resize', schedule, { signal });
  compute();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dof',
  componentName: 'DepthOfFieldScroll'
});

export const mount = component.mount;
export const code = component.code;
export default component;
