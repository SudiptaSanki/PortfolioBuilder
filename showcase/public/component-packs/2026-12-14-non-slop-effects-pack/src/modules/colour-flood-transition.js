import { define } from '../_kit.js';

/* 09 — Colour flood transition
   Two full-frame photographs, the second one flooded in by an expanding
   clip-path circle. Both carry their own headline, and the type swaps to the
   colour that survives on whichever frame is underneath. */

export const meta = {
  slug: 'colour-flood-transition',
  name: 'Colour flood transition',
  group: 'Non-Slop Website Effects',
  blurb: 'Two full-frame photographs where the second floods in through an expanding clip-path circle, with both headlines swapping to the type colour that survives on each frame.',
  hint: 'move across the frame to flood'
};

const BLUE = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&amp;fit=crop&amp;w=900&amp;h=620&q=76';
const RED = 'https://images.unsplash.com/photo-1595142571206-88f8c64a9845?auto=format&amp;fit=crop&w=900&amp;h=620&q=76';

const html = `
<div class="fx-cf" data-root>
  <div class="fx-cf__stage" data-stage tabindex="0" role="img" aria-label="Two photographs: a portrait in blue light, and a red arcade panel. The second floods in through a growing circle as you move across the frame.">
    <div class="fx-cf__layer fx-cf__layer--a">
      <img loading="lazy" decoding="async" src="${BLUE}" alt="A portrait lit in deep blue light" />
      <span class="fx-cf__grade" aria-hidden="true"></span>
      <div class="fx-cf__copy fx-cf__copy--a">
        <span class="fx-cf__eyebrow">01 · AFTER HOURS</span>
        <h3 class="fx-cf__title">Cold<br />signal</h3>
        <span class="fx-cf__meta">ISO 800 · 1/60 · T2</span>
      </div>
    </div>

    <div class="fx-cf__layer fx-cf__layer--b" data-layer-b>
      <img loading="lazy" decoding="async" src="${RED}" alt="A row of red arcade buttons and switches" />
      <span class="fx-cf__grade fx-cf__grade--b" aria-hidden="true"></span>
      <div class="fx-cf__copy fx-cf__copy--b" data-copy-b>
        <span class="fx-cf__eyebrow">02 · PLAYER ONE</span>
        <h3 class="fx-cf__title">Warm<br />contact</h3>
        <span class="fx-cf__meta">ISO 400 · 1/125 · T1.8</span>
      </div>
    </div>

    <div class="fx-cf__ring" data-ring aria-hidden="true"></div>
    <div class="fx-cf__ticks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
  </div>

  <div class="fx-cf__hud">
    <span class="fx-cf__tag">CLIP-PATH · RADIAL</span>
    <span class="fx-cf__read" data-read>FLOOD 000</span>
  </div>
  <p class="fx-cf__hint">MOVE ACROSS TO FLOOD · ARROWS · AUTO EVERY 5S</p>
</div>
`;

const css = `
.fx-cf{position:relative;width:100%;height:100%;overflow:hidden;background:#0A0E1A;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-cf *,.fx-cf *::before,.fx-cf *::after{box-sizing:border-box}
.fx-cf__stage{position:absolute;inset:0;outline:none;overflow:hidden;cursor:ew-resize;touch-action:pan-y}
.fx-cf__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-cf__layer{position:absolute;inset:0}
.fx-cf__layer img{display:block;width:100%;height:100%;object-fit:cover}
.fx-cf__layer--a img{filter:saturate(1.05) contrast(1.05) brightness(.72);object-position:50% 34%}
.fx-cf__layer--b{clip-path:circle(0% at 50% 50%);will-change:clip-path}
.fx-cf__layer--b img{filter:saturate(1.1) contrast(1.04) brightness(.9)}
.fx-cf__grade{position:absolute;inset:0;
  background:linear-gradient(120deg,rgba(6,9,20,.86) 0%,rgba(6,9,20,.4) 46%,transparent 78%),
    radial-gradient(70% 60% at 78% 20%,rgba(6,182,212,.24),transparent 70%)}
.fx-cf__grade--b{background:linear-gradient(120deg,rgba(20,4,6,.82) 0%,rgba(20,4,6,.34) 46%,transparent 78%),
  radial-gradient(66% 60% at 76% 22%,rgba(255,196,120,.22),transparent 70%)}
.fx-cf__copy{position:absolute;left:18px;bottom:44px;max-width:64%}
.fx-cf__copy--a{color:#F1F5F9}
.fx-cf__copy--b{color:#0A0E1A}
.fx-cf__eyebrow{display:block;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.2em;color:#C4B5FD;margin-bottom:5px}
.fx-cf__copy--b .fx-cf__eyebrow{color:#3B1206}
.fx-cf__title{margin:0;font-size:clamp(20px,5.4cqw,34px);font-weight:600;line-height:.92;letter-spacing:-.03em}
.fx-cf__meta{display:block;margin-top:7px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:7px;letter-spacing:.16em;opacity:.72}
.fx-cf__ring{position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;
  border:1px solid rgba(241,245,249,.5);pointer-events:none;opacity:0}
.fx-cf__ticks{position:absolute;right:16px;top:44%;display:flex;flex-direction:column;gap:5px;pointer-events:none}
.fx-cf__ticks i{width:14px;height:1px;background:rgba(241,245,249,.35)}
.fx-cf__ticks i:nth-child(2n){width:22px;background:rgba(196,181,253,.8)}
.fx-cf__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-cf__tag,.fx-cf__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-cf__tag{color:#C4B5FD}
.fx-cf__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-cf__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:6}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0A0E1A] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-cf__stage absolute inset-0 cursor-ew-resize overflow-hidden outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Two photographs: a portrait in blue light, and a red arcade panel. The second floods in through a growing circle as you move across the frame.">
    <div class="fx-cf__layer fx-cf__layer--a absolute inset-0">
      <img loading="lazy" decoding="async" src="${BLUE}" alt="A portrait lit in deep blue light" />
      <span class="fx-cf__grade" aria-hidden="true"></span>
      <div class="fx-cf__copy fx-cf__copy--a">
        <span class="fx-cf__eyebrow">01 · AFTER HOURS</span>
        <h3 class="fx-cf__title">Cold<br />signal</h3>
        <span class="fx-cf__meta">ISO 800 · 1/60 · T2</span>
      </div>
    </div>

    <div class="fx-cf__layer fx-cf__layer--b absolute inset-0" data-layer-b>
      <img loading="lazy" decoding="async" src="${RED}" alt="A row of red arcade buttons and switches" />
      <span class="fx-cf__grade fx-cf__grade--b" aria-hidden="true"></span>
      <div class="fx-cf__copy fx-cf__copy--b" data-copy-b>
        <span class="fx-cf__eyebrow">02 · PLAYER ONE</span>
        <h3 class="fx-cf__title">Warm<br />contact</h3>
        <span class="fx-cf__meta">ISO 400 · 1/125 · T1.8</span>
      </div>
    </div>

    <div class="fx-cf__ring" data-ring aria-hidden="true"></div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-cf__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#C4B5FD]">CLIP-PATH · RADIAL</span>
    <span class="fx-cf__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>FLOOD 000</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">MOVE ACROSS TO FLOOD · ARROWS · AUTO EVERY 5S</p>
</div>
`;

const twCss = `
.fx-cf__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-cf__layer img{display:block;width:100%;height:100%;object-fit:cover}
.fx-cf__layer--a img{filter:saturate(1.05) contrast(1.05) brightness(0.72);object-position:50% 34%}
.fx-cf__layer--b{clip-path:circle(0%_at_50%_50%);will-change:clip-path}
.fx-cf__layer--b img{filter:saturate(1.1) contrast(1.04) brightness(0.9)}
.fx-cf__grade{position:absolute;inset:0;background:linear-gradient(120deg,rgba(6,9,20,0.86)_0%,rgba(6,9,20,0.4)_46%,transparent_78%),radial-gradient(70%_60%_at_78%_20%,rgba(6,182,212,0.24),transparent_70%)}
.fx-cf__grade--b{background:linear-gradient(120deg,rgba(20,4,6,0.82)_0%,rgba(20,4,6,0.34)_46%,transparent_78%),radial-gradient(66%_60%_at_76%_22%,rgba(255,196,120,0.22),transparent_70%)}
.fx-cf__copy{position:absolute;left:18px;bottom:44px;max-width:64%}
.fx-cf__copy--a{color:#F1F5F9}
.fx-cf__copy--b{color:#0A0E1A}
.fx-cf__eyebrow{display:block;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.2em;color:#C4B5FD;margin-bottom:5px}
.fx-cf__copy--b .fx-cf__eyebrow{color:#3B1206}
.fx-cf__title{margin:0;font-size:clamp(20px,5.4cqw,34px);font-weight:600;line-height:0.92;letter-spacing:-0.03em}
.fx-cf__meta{display:block;margin-top:7px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.16em;opacity:0.72}
.fx-cf__ring{position:absolute;left:0;top:0;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;border:1px solid rgba(241,245,249,0.5);pointer-events:none;opacity:0}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const layerB = root.querySelector('[data-layer-b]');
  const copyB = root.querySelector('[data-copy-b]');
  const ring = root.querySelector('[data-ring]');
  const read = root.querySelector('[data-read]');
  const copyA = root.querySelector('.fx-cf__copy--a');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = stage.clientWidth || 660;
  let height = stage.clientHeight || 432;
  let progress = 0;
  let target = 0;
  let px = 0.5;
  let py = 0.5;
  let idle = true;
  let cycle = 0;
  let raf = 0;

  function paint() {
    const radius = Math.max(0, progress) * 165;
    layerB.style.clipPath = 'circle(' + radius.toFixed(2) + '% at ' + (px * 100).toFixed(1) + '% ' + (py * 100).toFixed(1) + '%)';
    const blend = Math.min(1, Math.max(0, (progress - 0.42) / 0.3));
    copyB.style.opacity = blend.toFixed(2);
    copyA.style.opacity = (1 - Math.min(1, Math.max(0, (progress - 0.2) / 0.42))).toFixed(2);
    read.textContent = 'FLOOD ' + String(Math.round(progress * 100)).padStart(3, '0');
    ring.style.transform = 'translate3d(' + (px * width).toFixed(1) + 'px,' + (py * height).toFixed(1) + 'px,0)';
    ring.style.opacity = progress > 0.02 && progress < 0.99 ? '0.55' : '0';
  }

  function measure() {
    width = stage.clientWidth || width;
    height = stage.clientHeight || height;
    paint();
  }

  function aim(clientX, clientY) {
    const rect = stage.getBoundingClientRect();
    px = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    py = Math.max(0, Math.min(1, (clientY - rect.top) / Math.max(1, rect.height)));
    target = Math.max(0.02, px);
    idle = false;
    cycle = 0;
    paint();
  }

  stage.addEventListener('pointermove', (event) => aim(event.clientX, event.clientY), { signal });
  stage.addEventListener('pointerdown', (event) => aim(event.clientX, event.clientY), { signal });
  stage.addEventListener('pointerleave', () => { idle = true; }, { signal });

  stage.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 0.16 : 0.06;
    let used = true;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') target = Math.min(1, target + step);
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') target = Math.max(0, target - step);
    else if (event.key === 'Enter' || event.key === ' ') target = target > 0.5 ? 0 : 1;
    else used = false;
    if (!used) return;
    event.preventDefault();
    idle = false;
    cycle = 0;
    px = Math.max(px, 0.34);
    paint();
  }, { signal });

  function tick() {
    if (idle && !reduce) {
      cycle += 1;
      if (cycle > 220) {
        target = target > 0.5 ? 0 : 1;
        cycle = 0;
        px = 0.5 + Math.cos(cycle * 0.01) * 0.1;
      }
    }
    progress += (target - progress) * 0.06;
    if (Math.abs(target - progress) < 0.0008) progress = target;
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  if (window.ResizeObserver) {
    const observer = new window.ResizeObserver(measure);
    observer.observe(stage);
    ac.signal.addEventListener('abort', () => observer.disconnect());
  } else {
    window.addEventListener('resize', measure, { signal });
  }

  paint();
  if (!reduce) {
    raf = window.requestAnimationFrame(tick);
    ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  }
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cf',
  componentName: 'ColourFlood'
});

export const mount = component.mount;
export const code = component.code;
export default component;
