import { define } from '../_kit.js';

/* 13 — Parallax photo stack
   Four planes of one scene: a full-bleed plate, a framed mid-ground print,
   a transparent mountain cutout and floating extruded type. Page scroll
   pulls each plane a different distance; the pointer adds a second axis. */

export const meta = {
  slug: 'parallax-photo-stack',
  name: 'Parallax photo stack',
  group: 'Photo Depth',
  blurb: 'Four planes of one scene — full-bleed plate, framed print, ridge cutout and floating 3D type — pulled apart by page scroll and pointer.',
  hint: 'scroll the page, then move the pointer'
};

const html = `
<div class="fx-ps" data-root>
  <div class="fx-ps__sky" aria-hidden="true"></div>

  <div class="fx-ps__stage" data-stage>
    <div class="fx-ps__plane fx-ps__plane--a" data-depth="-0.14">
      <img loading="lazy" src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&amp;fit=crop&amp;w=860&amp;h=600&amp;q=72" alt="" decoding="async" />
    </div>

    <div class="fx-ps__plane fx-ps__plane--b" data-depth="-0.34">
      <figure class="fx-ps__print">
        <img loading="lazy" src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&amp;fit=crop&amp;w=520&amp;h=350&amp;q=74" alt="A lake under a mountain ridge" decoding="async" />
        <figcaption>MID · 02</figcaption>
      </figure>
    </div>

    <svg class="fx-ps__ridge" data-depth="-0.72" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="fx-ps-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0C2430" />
          <stop offset="1" stop-color="#05090D" />
        </linearGradient>
      </defs>
      <path d="M0 300 L0 214 L86 186 L168 224 L250 164 L336 206 L420 150 L506 202 L596 168 L688 214 L776 176 L868 222 L956 170 L1046 210 L1128 180 L1200 202 L1200 300 Z" fill="url(#fx-ps-fill)" />
      <path d="M0 214 L86 186 L168 224 L250 164 L336 206 L420 150 L506 202 L596 168 L688 214 L776 176 L868 222 L956 170 L1046 210 L1128 180 L1200 202" fill="none" stroke="rgba(165,243,252,.42)" stroke-width="1.2" />
    </svg>

    <div class="fx-ps__type" data-depth="-1.1" aria-hidden="true">
      <span class="fx-ps__echo">DEPTH</span>
      <span class="fx-ps__face">DEPTH</span>
    </div>

    <div class="fx-ps__vignette" aria-hidden="true"></div>
    <div class="fx-ps__grain" aria-hidden="true"></div>
  </div>

  <div class="fx-ps__hud">
    <span class="fx-ps__tag">4 PLANES · SCROLL + POINTER</span>
    <span class="fx-ps__read" data-read>Y 0.00</span>
  </div>
  <div class="fx-ps__legend" aria-hidden="true">
    <span><i>L1</i>PLATE</span><span><i>L2</i>PRINT</span><span><i>L3</i>RIDGE</span><span><i>L4</i>TYPE</span>
  </div>
  <p class="fx-ps__hint">SCROLL THE PAGE · MOVE THE POINTER</p>
</div>
`;

const css = `
.fx-ps{position:relative;width:100%;height:100%;overflow:hidden;background:#070B10;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-ps *,.fx-ps *::before,.fx-ps *::after{box-sizing:border-box}
.fx-ps__sky{position:absolute;inset:0;background:radial-gradient(120% 120% at 50% 10%,#0F2230,#070B10 70%)}
.fx-ps__stage{position:absolute;inset:0;overflow:hidden}
.fx-ps__plane{position:absolute;inset:-8%;will-change:transform}
.fx-ps__plane img{display:block;width:100%;height:100%;object-fit:cover}
.fx-ps__plane--a{opacity:.92;filter:saturate(.8) contrast(1.05) brightness(.86)}
.fx-ps__plane--a::after{content:"";position:absolute;inset:0;background:linear-gradient(200deg,rgba(6,182,212,.18),transparent 40%,rgba(7,11,16,.55))}
.fx-ps__plane--b{display:grid;place-items:center;pointer-events:none}
.fx-ps__print{position:relative;margin:0;width:min(38cqw,248px);border-radius:4px;overflow:hidden;
  border:1px solid rgba(241,245,249,.28);box-shadow:0 26px 50px rgba(0,0,0,.6);transform:rotate(-3deg)}
.fx-ps__print img{display:block;width:100%;aspect-ratio:3/2;object-fit:cover}
.fx-ps__print figcaption{position:absolute;left:8px;bottom:7px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:7px;letter-spacing:.16em;color:#A5F3FC;text-shadow:0 1px 4px #000}
.fx-ps__ridge{position:absolute;left:-6%;right:-6%;bottom:-4%;width:112%;height:34%;will-change:transform;filter:drop-shadow(0 -6px 24px rgba(0,0,0,.5))}
.fx-ps__type{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);will-change:transform;text-align:center}
.fx-ps__echo,.fx-ps__face{display:block;font-size:78px;font-size:clamp(40px,14cqw,104px);font-weight:700;letter-spacing:.04em;line-height:.9;white-space:nowrap}
.fx-ps__echo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  color:#0B2F3A;filter:blur(1px);text-shadow:0 1px 0 #12596B,0 2px 0 #0F4B5A,0 3px 0 #0C3D49,0 4px 0 #093039}
.fx-ps__face{position:relative;color:#F1F5F9;text-shadow:0 1px 0 rgba(255,255,255,.6),0 12px 34px rgba(0,0,0,.7)}
.fx-ps__vignette{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(120% 100% at 50% 40%,transparent 40%,rgba(3,6,9,.72) 100%)}
.fx-ps__grain{position:absolute;inset:0;pointer-events:none;opacity:.14;mix-blend-mode:overlay;
  background-image:radial-gradient(rgba(241,245,249,.5) 1px,transparent 1px);background-size:3px 3px}
.fx-ps__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none;z-index:5}
.fx-ps__tag,.fx-ps__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-ps__tag{color:#A5F3FC}
.fx-ps__read{color:#5F6E7F;font-variant-numeric:tabular-nums}
.fx-ps__legend{position:absolute;left:16px;bottom:26px;z-index:5;display:flex;gap:12px;pointer-events:none}
.fx-ps__legend span{display:inline-flex;align-items:center;gap:5px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:7px;letter-spacing:.14em;color:#6A7C8C}
.fx-ps__legend i{font-style:normal;color:#06B6D4}
.fx-ps__hint{position:absolute;left:16px;right:16px;bottom:11px;z-index:5;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#070B10] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_10%,#0F2230,#070B10_70%)]" aria-hidden="true"></div>

  <div class="absolute inset-0 overflow-hidden" data-stage>
    <div class="fx-ps__plane fx-ps__plane--a absolute -inset-[8%] will-change-transform" data-depth="-0.14">
      <img loading="lazy" src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&amp;fit=crop&amp;w=860&amp;h=600&amp;q=72" alt="" decoding="async" />
    </div>

    <div class="fx-ps__plane fx-ps__plane--b absolute -inset-[8%] grid place-items-center will-change-transform" data-depth="-0.34">
      <figure class="fx-ps__print">
        <img loading="lazy" src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&amp;fit=crop&amp;w=520&amp;h=350&amp;q=74" alt="A lake under a mountain ridge" decoding="async" />
        <figcaption>MID · 02</figcaption>
      </figure>
    </div>

    <svg class="fx-ps__ridge" data-depth="-0.72" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="fx-ps-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0C2430" />
          <stop offset="1" stop-color="#05090D" />
        </linearGradient>
      </defs>
      <path d="M0 300 L0 214 L86 186 L168 224 L250 164 L336 206 L420 150 L506 202 L596 168 L688 214 L776 176 L868 222 L956 170 L1046 210 L1128 180 L1200 202 L1200 300 Z" fill="url(#fx-ps-fill)" />
      <path d="M0 214 L86 186 L168 224 L250 164 L336 206 L420 150 L506 202 L596 168 L688 214 L776 176 L868 222 L956 170 L1046 210 L1128 180 L1200 202" fill="none" stroke="rgba(165,243,252,0.42)" stroke-width="1.2" />
    </svg>

    <div class="fx-ps__type absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 will-change-transform" data-depth="-1.1" aria-hidden="true">
      <span class="fx-ps__echo">DEPTH</span>
      <span class="fx-ps__face">DEPTH</span>
    </div>

    <div class="fx-ps__vignette" aria-hidden="true"></div>
    <div class="fx-ps__grain" aria-hidden="true"></div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[5] flex items-baseline justify-between gap-2.5">
    <span class="fx-ps__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">4 PLANES · SCROLL + POINTER</span>
    <span class="fx-ps__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#5F6E7F]" data-read>Y 0.00</span>
  </div>

  <div class="fx-ps__legend" aria-hidden="true">
    <span><i>L1</i>PLATE</span><span><i>L2</i>PRINT</span><span><i>L3</i>RIDGE</span><span><i>L4</i>TYPE</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[5] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">SCROLL THE PAGE · MOVE THE POINTER</p>
</div>
`;

const twCss = `
.fx-ps__plane img{display:block;width:100%;height:100%;object-fit:cover}
.fx-ps__plane--a{opacity:0.92;filter:saturate(0.8) contrast(1.05) brightness(0.86)}
.fx-ps__plane--a::after{content:"";position:absolute;inset:0;background:linear-gradient(200deg,rgba(6,182,212,0.18),transparent_40%,rgba(7,11,16,0.55))}
.fx-ps__plane--b{pointer-events:none}
.fx-ps__print{position:relative;margin:0;width:min(38cqw,248px);border-radius:4px;overflow:hidden;border:1px solid rgba(241,245,249,0.28);box-shadow:0_26px_50px_rgba(0,0,0,0.6);transform:rotate(-3deg);box-shadow:0 26px 50px rgba(0,0,0,0.6)}
.fx-ps__print img{display:block;width:100%;aspect-ratio:3/2;object-fit:cover}
.fx-ps__print figcaption{position:absolute;left:8px;bottom:7px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.16em;color:#A5F3FC;text-shadow:0 1px 4px #000}
.fx-ps__ridge{position:absolute;left:-6%;right:-6%;bottom:-4%;width:112%;height:34%;will-change:transform;filter:drop-shadow(0 -6px 24px rgba(0,0,0,0.5))}
.fx-ps__echo,.fx-ps__face{display:block;font-size:78px;font-size:clamp(40px,14cqw,104px);font-weight:700;letter-spacing:0.04em;line-height:0.9;white-space:nowrap}
.fx-ps__echo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#0B2F3A;filter:blur(1px);text-shadow:0 1px 0 #12596B,0 2px 0 #0F4B5A,0 3px 0 #0C3D49,0 4px 0 #093039}
.fx-ps__face{position:relative;color:#F1F5F9;text-shadow:0 1px 0 rgba(255,255,255,0.6),0 12px 34px rgba(0,0,0,0.7)}
.fx-ps__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120%_100%_at_50%_40%,transparent_40%,rgba(3,6,9,0.72)_100%)}
.fx-ps__grain{position:absolute;inset:0;pointer-events:none;opacity:0.14;mix-blend-mode:overlay;background-image:radial-gradient(rgba(241,245,249,0.5)_1px,transparent_1px);background-size:3px_3px}
.fx-ps__legend span{display:inline-flex;align-items:center;gap:5px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.14em;color:#6A7C8C}
.fx-ps__legend i{font-style:normal;color:#06B6D4}
.fx-ps__legend{position:absolute;left:16px;bottom:26px;z-index:5;display:flex;gap:12px;pointer-events:none}
`;

function setup(root) {
  const planes = Array.from(root.querySelectorAll('[data-depth]'));
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  let scrollProgress = 0;
  let px = 0;
  let py = 0;
  let cx = 0;
  let cy = 0;
  let raf = 0;
  let queued = false;

  function measure() {
    const rect = root.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    scrollProgress = Math.min(1, Math.max(-1, (rect.top + rect.height / 2 - vh / 2) / vh));
  }

  function paint() {
    planes.forEach((plane) => {
      const depth = Number(plane.dataset.depth) || -0.3;
      const y = scrollProgress * depth * 128 + cy * depth * 26;
      const x = cx * depth * 22;
      plane.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0)';
    });
    read.textContent = 'Y ' + scrollProgress.toFixed(2) + ' · X ' + px.toFixed(2);
  }

  function loop() {
    cx += (px - cx) * 0.08;
    cy += (py - cy) * 0.08;
    paint();
    raf = window.requestAnimationFrame(loop);
  }

  function schedule() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(() => {
      queued = false;
      measure();
    });
  }

  root.addEventListener('pointermove', (event) => {
    const rect = root.getBoundingClientRect();
    px = (event.clientX - rect.left) / rect.width - 0.5;
    py = (event.clientY - rect.top) / rect.height - 0.5;
  }, { signal });
  root.addEventListener('pointerleave', () => { px = 0; py = 0; }, { signal });

  window.addEventListener('scroll', schedule, { passive: true, signal });
  window.addEventListener('resize', schedule, { signal });

  measure();
  paint();
  raf = window.requestAnimationFrame(loop);
  ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ps',
  componentName: 'ParallaxPhotoStack'
});

export const mount = component.mount;
export const code = component.code;
export default component;
