import { define } from '../_kit.js';

/* 17 — Scroll-zoom portal
   A framed window whose scale follows the page scroll while the photograph
   inside counter-scales, so the frame closes in and the picture opens up at
   the same time. Corner brackets keep the measurement readable. */

export const meta = {
  slug: 'scroll-zoom-portal',
  name: 'Scroll-zoom portal',
  group: 'Photo Depth',
  blurb: 'A portal frame that scales with page scroll while the photograph inside counter-scales — the window closes in and the picture opens up.',
  hint: 'scroll the page past the portal'
};

const html = `
<div class="fx-zp" data-root>
  <div class="fx-zp__bg" aria-hidden="true"></div>

  <div class="fx-zp__stage">
    <div class="fx-zp__portal" data-portal>
      <div class="fx-zp__inner" data-inner>
        <img loading="lazy" src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&amp;fit=crop&amp;w=860&amp;h=640&amp;q=76" alt="Snow-covered mountains under the Milky Way" decoding="async" />
      </div>

      <span class="fx-zp__corner fx-zp__corner--tl" aria-hidden="true"></span>
      <span class="fx-zp__corner fx-zp__corner--tr" aria-hidden="true"></span>
      <span class="fx-zp__corner fx-zp__corner--bl" aria-hidden="true"></span>
      <span class="fx-zp__corner fx-zp__corner--br" aria-hidden="true"></span>

      <div class="fx-zp__plate" aria-hidden="true">
        <span>PORTAL · 04</span>
        <span data-cap>SCALE 0.86</span>
      </div>
    </div>
  </div>

  <div class="fx-zp__hud">
    <span class="fx-zp__tag">SCROLL-ZOOM · COUNTER-SCALE</span>
    <span class="fx-zp__read" data-read>SCALE 0.86</span>
  </div>
  <p class="fx-zp__hint">SCROLL TO CLOSE IN · THE PICTURE OPENS UP</p>
</div>
`;

const css = `
.fx-zp{position:relative;width:100%;height:100%;overflow:hidden;background:#070B10;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;--s:.86}
.fx-zp *,.fx-zp *::before,.fx-zp *::after{box-sizing:border-box}
.fx-zp__bg{position:absolute;inset:0;background:
  radial-gradient(70% 60% at 50% 40%,rgba(6,182,212,.14),transparent 70%),
  repeating-linear-gradient(0deg,rgba(241,245,249,.035) 0 1px,transparent 1px 44px),
  repeating-linear-gradient(90deg,rgba(241,245,249,.035) 0 1px,transparent 1px 44px),
  #070B10}
.fx-zp__stage{position:absolute;inset:0;display:grid;place-items:center;perspective:1400px}
.fx-zp__portal{position:relative;width:min(70cqw,470px);aspect-ratio:16/10;border-radius:14px;overflow:hidden;
  transform:scale(var(--s));box-shadow:0 30px 60px rgba(0,0,0,.6),0 0 0 1px rgba(165,243,252,.3);
  will-change:transform;transition:transform .1s linear}
.fx-zp__inner{position:absolute;inset:0;will-change:transform;transform:scale(1.2)}
.fx-zp__inner img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(.9) contrast(1.05)}
.fx-zp__portal::after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:14px;
  background:radial-gradient(120% 100% at 50% 40%,transparent 48%,rgba(4,8,12,.62) 100%)}
.fx-zp__corner{position:absolute;width:18px;height:18px;border:1px solid #A5F3FC;z-index:3;pointer-events:none;opacity:.85}
.fx-zp__corner--tl{left:12px;top:12px;border-right:0;border-bottom:0}
.fx-zp__corner--tr{right:12px;top:12px;border-left:0;border-bottom:0}
.fx-zp__corner--bl{left:12px;bottom:12px;border-right:0;border-top:0}
.fx-zp__corner--br{right:12px;bottom:12px;border-left:0;border-top:0}
.fx-zp__plate{position:absolute;left:0;right:0;bottom:0;z-index:2;display:flex;justify-content:space-between;gap:10px;
  padding:9px 14px;background:linear-gradient(to top,rgba(4,8,12,.86),transparent);
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.16em;color:#A5F3FC}
.fx-zp__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-zp__tag,.fx-zp__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-zp__tag{color:#A5F3FC}
.fx-zp__read{color:#5F6E7F;font-variant-numeric:tabular-nums}
.fx-zp__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){.fx-zp__portal{transition:none}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#070B10] text-[#F1F5F9] [container-type:inline-size] [--s:0.86]" data-root>
  <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_40%,rgba(6,182,212,0.14),transparent_70%),repeating-linear-gradient(0deg,rgba(241,245,249,0.035)_0_1px,transparent_1px_44px),repeating-linear-gradient(90deg,rgba(241,245,249,0.035)_0_1px,transparent_1px_44px)]" aria-hidden="true"></div>

  <div class="absolute inset-0 grid place-items-center [perspective:1400px]">
    <div class="fx-zp__portal relative aspect-[16/10] w-[min(70cqw,470px)] overflow-hidden rounded-[14px] [transform:scale(var(--s))] will-change-transform" data-portal>
      <div class="fx-zp__inner" data-inner>
        <img loading="lazy" src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&amp;fit=crop&amp;w=860&amp;h=640&amp;q=76" alt="Snow-covered mountains under the Milky Way" decoding="async" />
      </div>

      <span class="fx-zp__corner fx-zp__corner--tl" aria-hidden="true"></span>
      <span class="fx-zp__corner fx-zp__corner--tr" aria-hidden="true"></span>
      <span class="fx-zp__corner fx-zp__corner--bl" aria-hidden="true"></span>
      <span class="fx-zp__corner fx-zp__corner--br" aria-hidden="true"></span>

      <div class="fx-zp__plate" aria-hidden="true">
        <span>PORTAL · 04</span>
        <span data-cap>SCALE 0.86</span>
      </div>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-zp__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">SCROLL-ZOOM · COUNTER-SCALE</span>
    <span class="fx-zp__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#5F6E7F]" data-read>SCALE 0.86</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">SCROLL TO CLOSE IN · THE PICTURE OPENS UP</p>
</div>
`;

const twCss = `
.fx-zp__portal{transform:scale(var(--s));box-shadow:0 30px 60px rgba(0,0,0,0.6),0 0 0 1px rgba(165,243,252,0.3);will-change:transform;transition:transform 0.1s linear}
.fx-zp__inner{position:absolute;inset:0;will-change:transform;transform:scale(1.2)}
.fx-zp__inner img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(0.9) contrast(1.05)}
.fx-zp__portal::after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:14px;background:radial-gradient(120%_100%_at_50%_40%,transparent_48%,rgba(4,8,12,0.62)_100%)}
.fx-zp__corner{position:absolute;width:18px;height:18px;border:1px solid #A5F3FC;z-index:3;pointer-events:none;opacity:0.85}
.fx-zp__corner--tl{left:12px;top:12px;border-right:0;border-bottom:0}
.fx-zp__corner--tr{right:12px;top:12px;border-left:0;border-bottom:0}
.fx-zp__corner--bl{left:12px;bottom:12px;border-right:0;border-top:0}
.fx-zp__corner--br{right:12px;bottom:12px;border-left:0;border-top:0}
.fx-zp__plate{position:absolute;left:0;right:0;bottom:0;z-index:2;display:flex;justify-content:space-between;gap:10px;padding:9px 14px;background:linear-gradient(to_top,rgba(4,8,12,0.86),transparent);font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.16em;color:#A5F3FC}
@media (prefers-reduced-motion:reduce){.fx-zp__portal{transition:none}}
`;

function setup(root) {
  const portal = root.querySelector('[data-portal]');
  const inner = root.querySelector('[data-inner]');
  const read = root.querySelector('[data-read]');
  const cap = root.querySelector('[data-cap]');
  const ac = new AbortController();
  const signal = ac.signal;
  let queued = false;

  function compute() {
    const rect = root.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const raw = (vh - rect.top) / (vh + rect.height);
    const p = Math.min(1, Math.max(0, raw * 1.25 - 0.12));
    const scale = 0.82 + p * 0.28;
    root.style.setProperty('--s', scale.toFixed(3));
    inner.style.transform = 'scale(' + (1.24 - p * 0.26).toFixed(3) + ')';
    const label = 'SCALE ' + scale.toFixed(2);
    read.textContent = label;
    cap.textContent = label;
  }

  function schedule() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(() => { queued = false; compute(); });
  }

  window.addEventListener('scroll', schedule, { passive: true, signal });
  window.addEventListener('resize', schedule, { signal });
  compute();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-zp',
  componentName: 'ScrollZoomPortal'
});

export const mount = component.mount;
export const code = component.code;
export default component;
