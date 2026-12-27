import { define } from '../_kit.js';

/* 18 — Neon split lighting
   Two gels on one subject: cyan on one side, magenta on the other, with the
   split held on a movable seam. Click swaps which gel is which. */

export const meta = {
  slug: 'neon-split-lighting',
  name: 'Neon split lighting',
  group: 'Cinematic Lighting & Cutout Presets',
  blurb: 'Cyan and magenta gels on one subject with the split held on a seam that tracks the pointer; clicking swaps which gel takes which side.',
  hint: 'move the seam · click to swap the gels'
};

const IMG = 'https://images.unsplash.com/photo-1664309389073-72bf57cbb8f1?auto=format&amp;fit=crop&amp;w=900&amp;h=620&q=80';

const html = `
<div class="fx-ns" data-root>
  <div class="fx-ns__stage" data-stage tabindex="0" role="img" aria-label="A portrait under two neon gels, cyan on one side and magenta on the other, with the split on a movable seam.">
    <img class="fx-ns__photo" loading="lazy" decoding="async" src="${IMG}" alt="A person with pink hair in green smoke, lit from one side" />
    <span class="fx-ns__grade" aria-hidden="true"></span>
    <span class="fx-ns__gel fx-ns__gel--l" data-gel-l aria-hidden="true"></span>
    <span class="fx-ns__gel fx-ns__gel--r" data-gel-r aria-hidden="true"></span>
    <span class="fx-ns__seam" data-seam aria-hidden="true"></span>
    <span class="fx-ns__bloom" data-bloom aria-hidden="true"></span>
    <div class="fx-ns__copy">
      <span class="fx-ns__kick">DUAL GEL · 2 SOURCES</span>
      <h3 class="fx-ns__title">Split<br />portrait</h3>
    </div>
  </div>

  <div class="fx-ns__hud">
    <span class="fx-ns__tag" data-tag>CYAN L · MAGENTA R</span>
    <span class="fx-ns__read" data-read>SEAM 50%</span>
  </div>
  <p class="fx-ns__hint">MOVE THE SEAM · CLICK SWAPS THE GELS · ENTER</p>
</div>
`;

const css = `
.fx-ns{position:relative;width:100%;height:100%;overflow:hidden;background:#05060C;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-ns *,.fx-ns *::before,.fx-ns *::after{box-sizing:border-box}
.fx-ns__stage{position:absolute;inset:0;overflow:hidden;isolation:isolate;outline:none;cursor:ew-resize;touch-action:pan-y}
.fx-ns__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-ns__photo{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;
  object-position:48% 30%;filter:saturate(.5) contrast(1.14) brightness(.62)}
.fx-ns__grade{position:absolute;inset:0;mix-blend-mode:multiply;
  background:radial-gradient(80% 70% at 50% 34%,rgba(255,255,255,.05),rgba(5,6,12,.66) 58%,rgba(3,4,9,.96) 100%)}
.fx-ns__gel{position:absolute;top:-8%;bottom:-8%;width:78%;mix-blend-mode:screen;will-change:transform,background;
  filter:blur(16px)}
.fx-ns__gel--l{left:-14%}
.fx-ns__gel--r{right:-14%}
.fx-ns__seam{position:absolute;top:0;bottom:0;width:1px;pointer-events:none;will-change:transform;
  background:linear-gradient(180deg,transparent,rgba(241,245,249,.34) 18%,rgba(241,245,249,.34) 82%,transparent);
  box-shadow:0 0 18px rgba(241,245,249,.4)}
.fx-ns__bloom{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:.5;
  background:radial-gradient(46% 40% at 22% 32%,rgba(6,182,212,.2),transparent 70%),
    radial-gradient(46% 40% at 78% 34%,rgba(217,70,239,.2),transparent 70%)}
.fx-ns__copy{position:absolute;left:18px;bottom:44px}
.fx-ns__kick{display:block;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.2em;color:#F0ABFC}
.fx-ns__title{margin:6px 0 0;font-size:clamp(20px,5.4cqw,34px);font-weight:600;line-height:.9;letter-spacing:-.035em;
  text-shadow:0 2px 24px rgba(0,0,0,.9)}
.fx-ns__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-ns__tag,.fx-ns__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-ns__tag{color:#A5F3FC}
.fx-ns__read{color:#F0ABFC;font-variant-numeric:tabular-nums}
.fx-ns__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:6}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#05060C] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-ns__stage absolute inset-0 cursor-ew-resize overflow-hidden outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="A portrait under two neon gels, cyan on one side and magenta on the other, with the split on a movable seam.">
    <img class="fx-ns__photo absolute inset-0 block h-full w-full object-cover" loading="lazy" decoding="async" src="${IMG}" alt="A person with pink hair in green smoke, lit from one side" />
    <span class="fx-ns__grade absolute inset-0 mix-blend-multiply" aria-hidden="true"></span>
    <span class="fx-ns__gel fx-ns__gel--l absolute -top-[8%] -bottom-[8%] -left-[14%] w-[78%] mix-blend-screen blur-[16px]" data-gel-l aria-hidden="true"></span>
    <span class="fx-ns__gel fx-ns__gel--r absolute -top-[8%] -bottom-[8%] -right-[14%] w-[78%] mix-blend-screen blur-[16px]" data-gel-r aria-hidden="true"></span>
    <span class="fx-ns__seam absolute inset-y-0 w-px" data-seam aria-hidden="true"></span>
    <span class="pointer-events-none absolute inset-0 opacity-50 mix-blend-screen bg-[radial-gradient(46%_40%_at_22%_32%,rgba(6,182,212,0.2),transparent_70%),radial-gradient(46%_40%_at_78%_34%,rgba(217,70,239,0.2),transparent_70%)]" aria-hidden="true"></span>
    <div class="fx-ns__copy absolute bottom-11 left-4.5">
      <span class="fx-ns__kick">DUAL GEL · 2 SOURCES</span>
      <h3 class="fx-ns__title">Split<br />portrait</h3>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-ns__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]" data-tag>CYAN L · MAGENTA R</span>
    <span class="fx-ns__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#F0ABFC]" data-read>SEAM 50%</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">MOVE THE SEAM · CLICK SWAPS THE GELS · ENTER</p>
</div>
`;

const twCss = `
.fx-ns__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-ns__photo{object-position:48% 30%;filter:saturate(0.5) contrast(1.14) brightness(0.62)}
.fx-ns__grade{background:radial-gradient(80%_70%_at_50%_34%,rgba(255,255,255,0.05),rgba(5,6,12,0.66)_58%,rgba(3,4,9,0.96)_100%)}
.fx-ns__gel{will-change:transform,background;filter:blur(16px)}
.fx-ns__seam{pointer-events:none;will-change:transform;background:linear-gradient(180deg,transparent,rgba(241,245,249,0.34)_18%,rgba(241,245,249,0.34)_82%,transparent);box-shadow:0_0_18px_rgba(241,245,249,0.4)}
.fx-ns__kick{display:block;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.2em;color:#F0ABFC}
.fx-ns__title{margin:6px 0 0;font-size:clamp(20px,5.4cqw,34px);font-weight:600;line-height:0.9;letter-spacing:-0.035em;text-shadow:0_2px_24px_rgba(0,0,0,0.9)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const gelL = root.querySelector('[data-gel-l]');
  const gelR = root.querySelector('[data-gel-r]');
  const seam = root.querySelector('[data-seam]');
  const read = root.querySelector('[data-read]');
  const tag = root.querySelector('[data-tag]');
  const ac = new AbortController();
  const signal = ac.signal;

  const CYAN = '6,182,212';
  const MAGENTA = '217,70,239';
  let swapped = false;
  let seamX = 0.5;
  let goal = 0.5;
  let width = stage.clientWidth || 660;
  let raf = 0;

  function paint() {
    const left = swapped ? MAGENTA : CYAN;
    const right = swapped ? CYAN : MAGENTA;
    gelL.style.background = 'radial-gradient(circle at 62% 40%,rgba(' + left + ',.72),rgba(' + left + ',0) 62%)';
    gelR.style.background = 'radial-gradient(circle at 38% 42%,rgba(' + right + ',.72),rgba(' + right + ',0) 62%)';
    gelL.style.transform = 'translate3d(' + ((seamX - 0.5) * width * 0.25).toFixed(1) + 'px,0,0)';
    gelR.style.transform = 'translate3d(' + ((seamX - 0.5) * width * 0.25).toFixed(1) + 'px,0,0)';
    seam.style.transform = 'translate3d(' + (seamX * width).toFixed(1) + 'px,0,0)';
    read.textContent = 'SEAM ' + Math.round(seamX * 100) + '%';
    tag.textContent = (swapped ? 'MAGENTA L' : 'CYAN L') + ' · ' + (swapped ? 'CYAN R' : 'MAGENTA R');
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    goal = Math.max(0.12, Math.min(0.88, (event.clientX - rect.left) / Math.max(1, rect.width)));
  }, { signal });
  stage.addEventListener('pointerdown', (event) => {
    const rect = stage.getBoundingClientRect();
    goal = Math.max(0.12, Math.min(0.88, (event.clientX - rect.left) / Math.max(1, rect.width)));
    swapped = !swapped;
    paint();
  }, { signal });

  stage.addEventListener('keydown', (event) => {
    let used = true;
    if (event.key === 'ArrowRight') goal = Math.min(0.88, goal + 0.05);
    else if (event.key === 'ArrowLeft') goal = Math.max(0.12, goal - 0.05);
    else if (event.key === 'Enter' || event.key === ' ') { swapped = !swapped; paint(); }
    else used = false;
    if (!used) return;
    event.preventDefault();
  }, { signal });

  function tick() {
    seamX += (goal - seamX) * 0.09;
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
  rootClass: 'fx-ns',
  componentName: 'NeonSplit'
});

export const mount = component.mount;
export const code = component.code;
export default component;
