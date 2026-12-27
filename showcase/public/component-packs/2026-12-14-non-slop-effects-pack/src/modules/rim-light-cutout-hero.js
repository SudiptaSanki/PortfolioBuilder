import { define } from '../_kit.js';

/* 13 — Rim light cutout hero
   The subject is lifted off its background by a soft alpha falloff, with a
   backlit halo standing behind the silhouette and a hard rim tracing one
   shoulder. The pointer decides which side the light comes from. */

export const meta = {
  slug: 'rim-light-cutout-hero',
  name: 'Rim light cutout hero',
  group: 'Cinematic Lighting & Cutout Presets',
  blurb: 'A subject lifted off its own background by an alpha falloff, a backlit halo behind the silhouette and a hard rim on one shoulder that follows the pointer.',
  hint: 'move to swing the backlight'
};

const IMG = 'https://images.unsplash.com/photo-1783543918700-dee295d5d1ac?auto=format&amp;fit=crop&amp;w=900&amp;h=620&q=80';

const html = `
<div class="fx-rl" data-root>
  <div class="fx-rl__stage" data-stage tabindex="0" role="img" aria-label="A portrait cut out of its background with a backlit halo and a hard rim light that follows the pointer. Press Enter to swap the gel.">
    <div class="fx-rl__halo" data-halo aria-hidden="true"></div>
    <div class="fx-rl__glow" data-glow aria-hidden="true"></div>
    <img class="fx-rl__photo" loading="lazy" decoding="async" src="${IMG}" alt="A young man in a plaid shirt, lit from behind" />
    <span class="fx-rl__alpha" aria-hidden="true"></span>
    <span class="fx-rl__rim" data-rim aria-hidden="true"></span>
    <span class="fx-rl__floor" aria-hidden="true"></span>
    <div class="fx-rl__copy">
      <span class="fx-rl__kick">CUTOUT · RIM</span>
      <h3 class="fx-rl__title">Backlit<br />figure</h3>
    </div>
  </div>

  <div class="fx-rl__hud">
    <span class="fx-rl__tag">RIM · BACKLIGHT</span>
    <span class="fx-rl__read" data-read>RIM L · CYAN</span>
  </div>
  <p class="fx-rl__hint">MOVE TO SWING THE LIGHT · ENTER SWAPS THE GEL</p>
</div>
`;

const css = `
.fx-rl{position:relative;width:100%;height:100%;overflow:hidden;background:#05060C;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-rl *,.fx-rl *::before,.fx-rl *::after{box-sizing:border-box}
.fx-rl__stage{position:absolute;inset:0;overflow:hidden;isolation:isolate;outline:none;cursor:ew-resize;touch-action:pan-y}
.fx-rl__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-rl__halo{position:absolute;left:50%;top:44%;width:62%;height:70%;margin:-35% 0 0 -31%;border-radius:50%;
  background:radial-gradient(circle,rgba(6,182,212,.55),rgba(139,92,246,.2) 48%,transparent 72%);
  filter:blur(26px);will-change:transform,background;opacity:.9}
.fx-rl__glow{position:absolute;inset:0;pointer-events:none;will-change:background;
  background:radial-gradient(38% 46% at 46% 40%,rgba(6,182,212,.26),transparent 70%)}
.fx-rl__photo{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;
  object-position:50% 26%;filter:saturate(.72) contrast(1.08) brightness(.98);
  -webkit-mask-image:radial-gradient(62% 80% at 50% 44%,#000 56%,rgba(0,0,0,.8) 76%,transparent 94%);
  mask-image:radial-gradient(62% 80% at 50% 44%,#000 56%,rgba(0,0,0,.8) 76%,transparent 94%)}
.fx-rl__alpha{position:absolute;inset:0;
  background:radial-gradient(66% 80% at 50% 46%,transparent 52%,rgba(4,5,12,.5) 80%,rgba(4,5,12,.94) 100%)}
.fx-rl__rim{position:absolute;top:6%;bottom:8%;width:22%;pointer-events:none;will-change:background;
  background:linear-gradient(90deg,rgba(6,182,212,.62),rgba(6,182,212,0) 74%);
  mix-blend-mode:screen;filter:blur(9px)}
.fx-rl__floor{position:absolute;left:0;right:0;bottom:0;height:26%;
  background:linear-gradient(180deg,transparent,rgba(3,4,10,.92))}
.fx-rl__copy{position:absolute;left:18px;bottom:44px}
.fx-rl__kick{display:block;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.22em;color:#A5F3FC}
.fx-rl__title{margin:5px 0 0;font-size:clamp(20px,5.2cqw,32px);font-weight:600;line-height:.9;letter-spacing:-.035em}
.fx-rl__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-rl__tag,.fx-rl__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-rl__tag{color:#A5F3FC}
.fx-rl__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-rl__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:6}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#05060C] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-rl__stage absolute inset-0 cursor-ew-resize overflow-hidden outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="A portrait cut out of its background with a backlit halo and a hard rim light that follows the pointer. Press Enter to swap the gel.">
    <div class="fx-rl__halo" data-halo aria-hidden="true"></div>
    <div class="absolute inset-0 bg-[radial-gradient(38%_46%_at_46%_40%,rgba(6,182,212,0.26),transparent_70%)]" data-glow aria-hidden="true"></div>
    <img class="fx-rl__photo absolute inset-0 block h-full w-full object-cover" loading="lazy" decoding="async" src="${IMG}" alt="A young man in a plaid shirt, lit from behind" />
    <span class="fx-rl__alpha absolute inset-0" aria-hidden="true"></span>
    <span class="fx-rl__rim absolute bottom-[8%] top-[6%] w-[22%] mix-blend-screen" data-rim aria-hidden="true"></span>
    <span class="fx-rl__floor absolute inset-x-0 bottom-0 h-[26%]" aria-hidden="true"></span>
    <div class="fx-rl__copy absolute bottom-11 left-4.5">
      <span class="fx-rl__kick">CUTOUT · RIM</span>
      <h3 class="fx-rl__title">Backlit<br />figure</h3>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-rl__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">RIM · BACKLIGHT</span>
    <span class="fx-rl__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>RIM L · CYAN</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">MOVE TO SWING THE LIGHT · ENTER SWAPS THE GEL</p>
</div>
`;

const twCss = `
.fx-rl__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-rl__halo{position:absolute;left:50%;top:44%;width:62%;height:70%;margin:-35% 0 0 -31%;border-radius:50%;background:radial-gradient(circle,rgba(6,182,212,0.55),rgba(139,92,246,0.2)_48%,transparent_72%);filter:blur(26px);will-change:transform,background;opacity:0.9}
.fx-rl__photo{object-position:50% 26%;filter:saturate(0.72) contrast(1.08) brightness(0.98);-webkit-mask-image:radial-gradient(62%_80%_at_50%_44%,#000_56%,rgba(0,0,0,0.8)_76%,transparent_94%);mask-image:radial-gradient(62%_80%_at_50%_44%,#000_56%,rgba(0,0,0,0.8)_76%,transparent_94%)}
.fx-rl__alpha{background:radial-gradient(66%_80%_at_50%_46%,transparent_52%,rgba(4,5,12,0.5)_80%,rgba(4,5,12,0.94)_100%)}
.fx-rl__rim{will-change:background;background:linear-gradient(90deg,rgba(6,182,212,0.62),rgba(6,182,212,0)_74%);filter:blur(9px)}
.fx-rl__floor{background:linear-gradient(180deg,transparent,rgba(3,4,10,0.92))}
.fx-rl__kick{display:block;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.22em;color:#A5F3FC}
.fx-rl__title{margin:5px 0 0;font-size:clamp(20px,5.2cqw,32px);font-weight:600;line-height:0.9;letter-spacing:-0.035em}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const halo = root.querySelector('[data-halo]');
  const rim = root.querySelector('[data-rim]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;

  let width = stage.clientWidth || 660;
  let side = 0.32;
  let goal = 0.32;
  let gel = 0;
  let raf = 0;
  let phase = 0;

  const GELS = [
    { name: 'CYAN', color: '6,182,212', halo: 'rgba(6,182,212,.55)' },
    { name: 'VIOLET', color: '139,92,246', halo: 'rgba(139,92,246,.58)' }
  ];

  function paint() {
    const gelNow = GELS[gel];
    halo.style.background = 'radial-gradient(circle,' + gelNow.halo + ',rgba(139,92,246,.18) 48%,transparent 72%)';
    halo.style.transform = 'translate3d(' + ((side - 0.5) * width * 0.22).toFixed(1) + 'px,0,0)';
    const fromLeft = side < 0.5;
    rim.style.left = fromLeft ? '2%' : 'auto';
    rim.style.right = fromLeft ? 'auto' : '2%';
    rim.style.background = fromLeft
      ? 'linear-gradient(90deg,rgba(' + gelNow.color + ',.66),rgba(' + gelNow.color + ',0) 74%)'
      : 'linear-gradient(270deg,rgba(' + gelNow.color + ',.66),rgba(' + gelNow.color + ',0) 74%)';
    read.textContent = 'RIM ' + (fromLeft ? 'L' : 'R') + ' · ' + gelNow.name;
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    goal = Math.max(0.05, Math.min(0.95, (event.clientX - rect.left) / Math.max(1, rect.width)));
  }, { signal });

  stage.addEventListener('pointerdown', (event) => {
    const rect = stage.getBoundingClientRect();
    goal = Math.max(0.05, Math.min(0.95, (event.clientX - rect.left) / Math.max(1, rect.width)));
  }, { signal });

  stage.addEventListener('keydown', (event) => {
    let used = true;
    if (event.key === 'ArrowLeft') goal = Math.max(0.05, goal - 0.06);
    else if (event.key === 'ArrowRight') goal = Math.min(0.95, goal + 0.06);
    else if (event.key === 'Enter' || event.key === ' ') { gel = (gel + 1) % GELS.length; paint(); }
    else used = false;
    if (!used) return;
    event.preventDefault();
  }, { signal });

  function tick() {
    phase += 0.012;
    const drift = Math.sin(phase) * 0.04;
    side += (goal + drift - side) * 0.08;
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
  rootClass: 'fx-rl',
  componentName: 'RimLightHero'
});

export const mount = component.mount;
export const code = component.code;
export default component;
