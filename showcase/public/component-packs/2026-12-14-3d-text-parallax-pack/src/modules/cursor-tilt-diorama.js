import { define } from '../_kit.js';

/* 14 — Cursor-tilt diorama card
   A photograph built up as a diorama: the print, its frame, the title and a
   circular badge sit at four different Z heights inside one tilted card.
   The pointer turns the whole thing and drags a glare across it. */

export const meta = {
  slug: 'cursor-tilt-diorama',
  name: 'Cursor-tilt diorama card',
  group: 'Photo Depth',
  blurb: 'One card, four Z heights: photo, frame, title and a floating badge tilt together with the pointer while a glare tracks the cursor.',
  hint: 'move the pointer over the card'
};

const html = `
<div class="fx-dt" data-root>
  <div class="fx-dt__grid" aria-hidden="true"></div>
  <div class="fx-dt__stage" data-stage tabindex="0" role="img" aria-label="Tiltable diorama card with a photograph, a frame, a title and a floating badge at different depths">
    <div class="fx-dt__card" data-card>
      <div class="fx-dt__photo">
        <img loading="lazy" src="https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?auto=format&amp;fit=crop&amp;w=560&amp;h=690&amp;q=74" alt="White architectural geometry seen from below" decoding="async" />
      </div>

      <div class="fx-dt__frame" aria-hidden="true">
        <span></span><span></span><span></span><span></span>
      </div>

      <div class="fx-dt__title" aria-hidden="true">DIORAMA</div>
      <div class="fx-dt__meta" aria-hidden="true">OBJECT 014 · 35MM</div>

      <figure class="fx-dt__badge" aria-hidden="true">
        <img loading="lazy" src="https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&amp;fit=crop&amp;w=240&amp;h=240&amp;q=72" alt="" decoding="async" />
      </figure>

      <div class="fx-dt__sheen" data-sheen aria-hidden="true"></div>
    </div>
  </div>

  <div class="fx-dt__hud">
    <span class="fx-dt__tag">DIORAMA · 4 Z-HEIGHTS</span>
    <span class="fx-dt__read" data-read>RX 0° · RY 0°</span>
  </div>
  <p class="fx-dt__hint">MOVE TO TILT · PRESS TO PIN · DOUBLE-CLICK TO FLATTEN</p>
</div>
`;

const css = `
.fx-dt{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(120% 110% at 50% 20%,#101C26 0%,#0D1117 52%,#070B10 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-dt *,.fx-dt *::before,.fx-dt *::after{box-sizing:border-box}
.fx-dt__grid{position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(to right,rgba(165,243,252,.05) 1px,transparent 1px),linear-gradient(to bottom,rgba(165,243,252,.05) 1px,transparent 1px);
  background-size:40px 40px;mask-image:radial-gradient(ellipse 70% 70% at 50% 50%,#000,transparent 82%)}
.fx-dt__stage{position:absolute;inset:0;display:grid;place-items:center;perspective:1100px;outline:none;cursor:crosshair;touch-action:pan-y}
.fx-dt__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-dt__card{position:relative;width:min(45cqw,264px);aspect-ratio:3/3.6;transform-style:preserve-3d;
  transform:rotateX(0deg) rotateY(0deg);transition:transform .5s cubic-bezier(.16,1,.3,1);will-change:transform}
.fx-dt__stage:not(.is-hover) .fx-dt__card{animation:fx-dt-breathe 9s ease-in-out infinite}
@keyframes fx-dt-breathe{0%,100%{transform:rotateX(2deg) rotateY(-3deg)}50%{transform:rotateX(-2deg) rotateY(4deg)}}
.fx-dt__photo{position:absolute;inset:0;border-radius:5px;overflow:hidden;background:#0B141C;
  box-shadow:0 34px 60px rgba(0,0,0,.6);transform:translateZ(0)}
.fx-dt__photo img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(.75) contrast(1.08) brightness(.9)}
.fx-dt__photo::after{content:"";position:absolute;inset:0;background:linear-gradient(200deg,rgba(6,182,212,.22),transparent 42%,rgba(5,9,13,.7))}
.fx-dt__frame{position:absolute;inset:12px;transform:translateZ(26px);pointer-events:none}
.fx-dt__frame span{position:absolute;width:16px;height:16px;border:1px solid rgba(165,243,252,.6)}
.fx-dt__frame span:nth-child(1){left:0;top:0;border-right:0;border-bottom:0}
.fx-dt__frame span:nth-child(2){right:0;top:0;border-left:0;border-bottom:0}
.fx-dt__frame span:nth-child(3){left:0;bottom:0;border-right:0;border-top:0}
.fx-dt__frame span:nth-child(4){right:0;bottom:0;border-left:0;border-top:0}
.fx-dt__title{position:absolute;left:24px;bottom:34px;transform:translateZ(52px);
  font-size:30px;font-size:clamp(20px,4.4cqw,32px);font-weight:600;letter-spacing:-.02em;line-height:1;
  color:#F1F5F9;text-shadow:0 2px 0 #0E7490,0 3px 0 #0B5F76,0 10px 24px rgba(0,0,0,.8)}
.fx-dt__meta{position:absolute;left:25px;bottom:20px;transform:translateZ(40px);
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.16em;color:#A5F3FC}
.fx-dt__badge{position:absolute;right:-16px;top:-18px;margin:0;width:74px;height:74px;border-radius:50%;
  padding:3px;background:#0B1118;border:1px solid rgba(165,243,252,.5);transform:translateZ(84px);
  box-shadow:0 16px 30px rgba(0,0,0,.6)}
.fx-dt__badge img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;filter:saturate(.85)}
.fx-dt__sheen{position:absolute;inset:0;border-radius:5px;pointer-events:none;transform:translateZ(90px);
  background:linear-gradient(115deg,transparent 34%,rgba(255,255,255,.2) 46%,rgba(165,243,252,.14) 52%,transparent 64%);
  opacity:.7;mix-blend-mode:soft-light}
.fx-dt__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-dt__tag,.fx-dt__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-dt__tag{color:#A5F3FC}
.fx-dt__read{color:#5F6E7F;font-variant-numeric:tabular-nums}
.fx-dt__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){
  .fx-dt__stage:not(.is-hover) .fx-dt__card{animation:none}
  .fx-dt__card{transition:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(165,243,252,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(165,243,252,0.05)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000,transparent_82%)]" aria-hidden="true"></div>

  <div class="absolute inset-0 grid cursor-crosshair place-items-center outline-none [perspective:1100px] [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Tiltable diorama card with a photograph, a frame, a title and a floating badge at different depths">
    <div class="fx-dt__card relative aspect-[3/3.6] w-[min(45cqw,264px)] [transform-style:preserve-3d] will-change-transform" data-card>
      <div class="fx-dt__photo">
        <img loading="lazy" src="https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?auto=format&amp;fit=crop&amp;w=560&amp;h=690&amp;q=74" alt="White architectural geometry seen from below" decoding="async" />
      </div>

      <div class="fx-dt__frame" aria-hidden="true">
        <span></span><span></span><span></span><span></span>
      </div>

      <div class="fx-dt__title" aria-hidden="true">DIORAMA</div>
      <div class="fx-dt__meta" aria-hidden="true">OBJECT 014 · 35MM</div>

      <figure class="fx-dt__badge" aria-hidden="true">
        <img loading="lazy" src="https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&amp;fit=crop&amp;w=240&amp;h=240&amp;q=72" alt="" decoding="async" />
      </figure>

      <div class="fx-dt__sheen" data-sheen aria-hidden="true"></div>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-dt__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">DIORAMA · 4 Z-HEIGHTS</span>
    <span class="fx-dt__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#5F6E7F]" data-read>RX 0° · RY 0°</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">MOVE TO TILT · PRESS TO PIN · DOUBLE-CLICK TO FLATTEN</p>
</div>
`;

const twCss = `
.fx-dt__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-dt__card{transition:transform 0.5s cubic-bezier(0.16,1,0.3,1)}
.fx-dt__stage:not(.is-hover) .fx-dt__card{animation:fx-dt-breathe 9s ease-in-out infinite}
@keyframes fx-dt-breathe{0%,100%{transform:rotateX(2deg) rotateY(-3deg)}50%{transform:rotateX(-2deg) rotateY(4deg)}}
.fx-dt__photo{position:absolute;inset:0;border-radius:5px;overflow:hidden;background:#0B141C;box-shadow:0 34px 60px rgba(0,0,0,0.6)}
.fx-dt__photo img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(0.75) contrast(1.08) brightness(0.9)}
.fx-dt__photo::after{content:"";position:absolute;inset:0;background:linear-gradient(200deg,rgba(6,182,212,0.22),transparent_42%,rgba(5,9,13,0.7))}
.fx-dt__frame{position:absolute;inset:12px;transform:translateZ(26px);pointer-events:none}
.fx-dt__frame span{position:absolute;width:16px;height:16px;border:1px solid rgba(165,243,252,0.6)}
.fx-dt__frame span:nth-child(1){left:0;top:0;border-right:0;border-bottom:0}
.fx-dt__frame span:nth-child(2){right:0;top:0;border-left:0;border-bottom:0}
.fx-dt__frame span:nth-child(3){left:0;bottom:0;border-right:0;border-top:0}
.fx-dt__frame span:nth-child(4){right:0;bottom:0;border-left:0;border-top:0}
.fx-dt__title{position:absolute;left:24px;bottom:34px;transform:translateZ(52px);font-size:30px;font-size:clamp(20px,4.4cqw,32px);font-weight:600;letter-spacing:-0.02em;line-height:1;color:#F1F5F9;text-shadow:0 2px 0 #0E7490,0 3px 0 #0B5F76,0 10px 24px rgba(0,0,0,0.8)}
.fx-dt__meta{position:absolute;left:25px;bottom:20px;transform:translateZ(40px);font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.16em;color:#A5F3FC}
.fx-dt__badge{position:absolute;right:-16px;top:-18px;margin:0;width:74px;height:74px;border-radius:50%;padding:3px;background:#0B1118;border:1px solid rgba(165,243,252,0.5);transform:translateZ(84px);box-shadow:0 16px 30px rgba(0,0,0,0.6)}
.fx-dt__badge img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;filter:saturate(0.85)}
.fx-dt__sheen{position:absolute;inset:0;border-radius:5px;pointer-events:none;transform:translateZ(90px);background:linear-gradient(115deg,transparent_34%,rgba(255,255,255,0.2)_46%,rgba(165,243,252,0.14)_52%,transparent_64%);opacity:0.7;mix-blend-mode:soft-light}
@media (prefers-reduced-motion:reduce){.fx-dt__stage:not(.is-hover) .fx-dt__card{animation:none}.fx-dt__card{transition:none}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const card = root.querySelector('[data-card]');
  const sheen = root.querySelector('[data-sheen]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  let rx = 0;
  let ry = 0;
  let pinned = false;

  function paint() {
    card.style.transform = 'rotateX(' + rx.toFixed(1) + 'deg) rotateY(' + ry.toFixed(1) + 'deg)';
    read.textContent = 'RX ' + Math.round(rx) + '° · RY ' + Math.round(ry) + '°';
  }

  stage.addEventListener('pointerenter', () => stage.classList.add('is-hover'), { signal });
  stage.addEventListener('pointerleave', () => {
    stage.classList.remove('is-hover');
    if (!pinned) { rx = 0; ry = 0; paint(); }
  }, { signal });

  stage.addEventListener('pointermove', (event) => {
    if (!stage.classList.contains('is-hover')) stage.classList.add('is-hover');
    const rect = stage.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    ry = px * 26;
    rx = -py * 20;
    sheen.style.background = 'linear-gradient(' + (115 + px * 60).toFixed(0) + 'deg,transparent 32%,rgba(255,255,255,.24) 46%,rgba(165,243,252,.16) 52%,transparent 66%)';
    paint();
  }, { signal });

  stage.addEventListener('pointerdown', () => { pinned = true; }, { signal });
  stage.addEventListener('dblclick', () => { pinned = false; rx = 0; ry = 0; paint(); }, { signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') ry = Math.max(-13, ry - 3);
    else if (event.key === 'ArrowRight') ry = Math.min(13, ry + 3);
    else if (event.key === 'ArrowUp') rx = Math.max(-10, rx - 3);
    else if (event.key === 'ArrowDown') rx = Math.min(10, rx + 3);
    else return;
    event.preventDefault();
    paint();
  }, { signal });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dt',
  componentName: 'CursorTiltDiorama'
});

export const mount = component.mount;
export const code = component.code;
export default component;
