import { define } from '../_kit.js';

/* 05 — Split-depth wordmark
   One wordmark, twice. A full copy sits behind a tall portrait arch, a
   clipped copy is drawn over its right half, and the pointer slides the
   three planes at different rates. */

export const meta = {
  slug: 'split-depth-wordmark',
  name: 'Split-depth wordmark',
  group: 'Extruded Type',
  blurb: 'The same wordmark twice — one copy behind a portrait arch, one clipped copy in front of it, with the pointer sliding each plane at its own rate.',
  hint: 'move the pointer to slide the layers'
};

const html = `
<div class="fx-sw" data-root>
  <div class="fx-sw__wash" aria-hidden="true"></div>
  <div class="fx-sw__stage" data-stage tabindex="0" role="img" aria-label="Hero wordmark LAYERS split around a portrait arch, with the front half of the word crossing over the subject">
    <h2 class="fx-sw__sr">LAYERS</h2>

    <div class="fx-sw__word fx-sw__word--back" aria-hidden="true">LAYERS</div>

    <figure class="fx-sw__portrait" data-portrait>
      <img loading="lazy"
        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&amp;fit=crop&amp;w=460&amp;h=620&amp;q=78"
        alt=""
        decoding="async"
      />
      <span class="fx-sw__scan" aria-hidden="true"></span>
    </figure>

    <div class="fx-sw__word fx-sw__word--front" aria-hidden="true">LAYERS</div>
    <div class="fx-sw__light" data-light aria-hidden="true"></div>
  </div>

  <div class="fx-sw__hud">
    <span class="fx-sw__tag">SUBJECT / TYPE · 3 PLANES</span>
    <span class="fx-sw__read" data-read>DX 0.0</span>
  </div>
  <p class="fx-sw__hint">MOVE TO SLIDE · ARROWS TO OFFSET · DOUBLE-CLICK TO RESET</p>
</div>
`;

const css = `
.fx-sw{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(120% 110% at 50% 100%,#122430 0%,#0D1117 52%,#070B10 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-sw *,.fx-sw *::before,.fx-sw *::after{box-sizing:border-box}
.fx-sw__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(58% 48% at 50% 26%,rgba(6,182,212,.2),transparent 70%),radial-gradient(40% 40% at 82% 82%,rgba(99,102,241,.16),transparent 70%)}
.fx-sw__stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;outline:none;cursor:ew-resize;touch-action:pan-y}
.fx-sw__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-sw__sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.fx-sw__word{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);
  font-size:96px;font-size:clamp(50px,20.5cqw,150px);font-weight:600;letter-spacing:-.045em;line-height:.8;white-space:nowrap;
  color:#F1F5F9;will-change:transform}
.fx-sw__word--back{z-index:1;color:#6E8FA3;text-shadow:0 0 46px rgba(6,182,212,.4);opacity:.92}
.fx-sw__word--front{z-index:3;clip-path:inset(-24% 0 -24% 50%);
  color:#F1F5F9;text-shadow:0 2px 0 #0E7490,0 3px 0 #0B5F76,0 18px 40px rgba(0,0,0,.6)}
.fx-sw__portrait{position:absolute;left:50%;bottom:0;z-index:2;margin:0;width:min(30cqw,220px);height:78%;
  transform:translateX(-50%);border-radius:120px 120px 6px 6px;overflow:hidden;
  border:1px solid rgba(165,243,252,.28);background:#0B141C;
  box-shadow:0 30px 60px rgba(0,0,0,.55),inset 0 0 0 1px rgba(6,182,212,.14);
  will-change:transform}
.fx-sw__portrait img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 22%;
  filter:saturate(.88) contrast(1.06) brightness(.97)}
.fx-sw__portrait::after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;
  background:linear-gradient(180deg,rgba(6,182,212,.14),transparent 28%,transparent 64%,rgba(7,11,16,.72))}
.fx-sw__scan{position:absolute;left:0;right:0;top:0;height:36%;pointer-events:none;z-index:2;
  background:linear-gradient(180deg,rgba(165,243,252,.16),transparent);
  animation:fx-sw-scan 7s ease-in-out infinite}
@keyframes fx-sw-scan{0%,100%{transform:translateY(-10%)}50%{transform:translateY(190%)}}
.fx-sw__light{position:absolute;inset:0;z-index:4;pointer-events:none;mix-blend-mode:screen;opacity:.9;
  background:radial-gradient(38% 46% at var(--lx,50%) var(--ly,30%),rgba(125,211,232,.2),transparent 70%)}
.fx-sw__hud{position:absolute;left:16px;top:14px;right:16px;z-index:5;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-sw__tag,.fx-sw__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-sw__tag{color:#A5F3FC}
.fx-sw__read{color:#5F6E7F;font-variant-numeric:tabular-nums}
.fx-sw__hint{position:absolute;left:16px;right:16px;bottom:12px;z-index:5;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (max-width:520px){
  .fx-sw__portrait{width:38cqw;height:72%;border-radius:80px 80px 4px 4px}
}
@media (prefers-reduced-motion:reduce){.fx-sw__scan{animation:none;opacity:.3}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(58%_48%_at_50%_26%,rgba(6,182,212,0.2),transparent_70%),radial-gradient(40%_40%_at_82%_82%,rgba(99,102,241,0.16),transparent_70%)]" aria-hidden="true"></div>

  <div class="fx-sw__stage absolute inset-0 flex cursor-ew-resize items-center justify-center outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Hero wordmark LAYERS split around a portrait arch, with the front half of the word crossing over the subject">
    <h2 class="fx-sw__sr">LAYERS</h2>

    <div class="fx-sw__word fx-sw__word--back" aria-hidden="true">LAYERS</div>

    <figure class="fx-sw__portrait" data-portrait>
      <img loading="lazy" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&amp;fit=crop&amp;w=460&amp;h=620&amp;q=78" alt="" decoding="async" />
      <span class="fx-sw__scan" aria-hidden="true"></span>
    </figure>

    <div class="fx-sw__word fx-sw__word--front" aria-hidden="true">LAYERS</div>
    <div class="fx-sw__light" data-light aria-hidden="true"></div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[5] flex items-baseline justify-between gap-2.5">
    <span class="fx-sw__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">SUBJECT / TYPE · 3 PLANES</span>
    <span class="fx-sw__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#5F6E7F]" data-read>DX 0.0</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[5] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">MOVE TO SLIDE · ARROWS TO OFFSET · DOUBLE-CLICK TO RESET</p>
</div>
`;

const twCss = `
.fx-sw__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-sw__sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.fx-sw__word{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);font-size:96px;font-size:clamp(50px,20.5cqw,150px);font-weight:600;letter-spacing:-0.045em;line-height:0.8;white-space:nowrap;color:#F1F5F9;will-change:transform}
.fx-sw__word--back{z-index:1;color:#6E8FA3;text-shadow:0 0 46px rgba(6,182,212,0.4);opacity:0.92}
.fx-sw__word--front{z-index:3;clip-path:inset(-24% 0 -24% 50%);color:#F1F5F9;text-shadow:0 2px 0 #0E7490,0 3px 0 #0B5F76,0 18px 40px rgba(0,0,0,0.6)}
.fx-sw__portrait{position:absolute;left:50%;bottom:0;z-index:2;margin:0;width:min(30cqw,220px);height:78%;transform:translateX(-50%);border-radius:120px 120px 6px 6px;overflow:hidden;border:1px solid rgba(165,243,252,0.28);background:#0B141C;box-shadow:0 30px 60px rgba(0,0,0,0.55);will-change:transform}
.fx-sw__portrait img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 22%;filter:saturate(0.88) contrast(1.06) brightness(0.97)}
.fx-sw__portrait::after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:linear-gradient(180deg,rgba(6,182,212,0.14),transparent_28%,transparent_64%,rgba(7,11,16,0.72))}
.fx-sw__scan{position:absolute;left:0;right:0;top:0;height:36%;pointer-events:none;z-index:2;background:linear-gradient(180deg,rgba(165,243,252,0.16),transparent);animation:fx-sw-scan 7s ease-in-out infinite}
@keyframes fx-sw-scan{0%,100%{transform:translateY(-10%)}50%{transform:translateY(190%)}}
.fx-sw__light{position:absolute;inset:0;z-index:4;pointer-events:none;mix-blend-mode:screen;opacity:0.9;background:radial-gradient(38% 46% at var(--lx,50%) var(--ly,30%),rgba(125,211,232,0.2),transparent 70%)}
@media (max-width:520px){.fx-sw__portrait{width:38cqw;height:72%;border-radius:80px 80px 4px 4px}}
@media (prefers-reduced-motion:reduce){.fx-sw__scan{animation:none;opacity:0.3}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const portrait = root.querySelector('[data-portrait]');
  const back = root.querySelector('.fx-sw__word--back');
  const front = root.querySelector('.fx-sw__word--front');
  const light = root.querySelector('[data-light]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tx = 0;
  let cx = 0;
  let raf = 0;

  function paint(v) {
    portrait.style.transform = 'translateX(calc(-50% + ' + (v * 20).toFixed(2) + 'px))';
    back.style.transform = 'translate(calc(-50% + ' + (-v * 11).toFixed(2) + 'px),-50%)';
    front.style.transform = 'translate(calc(-50% + ' + (v * 15).toFixed(2) + 'px),-50%)';
    read.textContent = 'DX ' + (v * 20).toFixed(1);
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    tx = (px - 0.5) * 2;
    light.style.setProperty('--lx', (px * 100).toFixed(1) + '%');
    light.style.setProperty('--ly', (((event.clientY - rect.top) / rect.height) * 100).toFixed(1) + '%');
    if (reduce) paint(tx);
  }, { signal });

  stage.addEventListener('pointerleave', () => { tx = 0; if (reduce) paint(0); }, { signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') tx = Math.max(-1, tx - 0.1);
    else if (event.key === 'ArrowRight') tx = Math.min(1, tx + 0.1);
    else return;
    event.preventDefault();
    paint(tx);
  }, { signal });

  stage.addEventListener('dblclick', () => { tx = 0; paint(0); }, { signal });

  if (!reduce) {
    const loop = () => {
      cx += (tx - cx) * 0.09;
      paint(cx);
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  }

  paint(0);
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sw',
  componentName: 'SplitDepthWordmark'
});

export const mount = component.mount;
export const code = component.code;
export default component;
