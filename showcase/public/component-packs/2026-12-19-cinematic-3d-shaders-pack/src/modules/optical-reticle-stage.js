import { define } from '../_kit.js';

/* 01 — Optical reticle stage
   Four real Pexels photographs sit on four Z depths of one editorial stage.
   A camera reticle tracks the pointer across them while each plane slides
   against its own depth; click (or Enter) locks focus and the ring tightens.
   Arrows nudge the reticle for keyboard users. */

export const meta = {
  slug: 'optical-reticle-stage',
  name: 'Optical reticle stage',
  group: '4-Plane Depth & Cutout Stages',
  blurb: 'Four stacked Pexels plates on four depths with a tracking camera reticle. The pointer drags every plane by its own depth and click locks focus, tightening the ring and sharpening the frame.',
  hint: 'move pointer · click to lock focus · arrows nudge'
};

const P1 = 'https://images.pexels.com/photos/23234956/pexels-photo-23234956.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1200&amp;h=800&amp;fit=crop&amp;fm=jpg';
const P2 = 'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1200&amp;h=800&amp;fit=crop&amp;fm=jpg';
const P3 = 'https://images.pexels.com/photos/28525399/pexels-photo-28525399.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=900&amp;h=700&amp;fit=crop&amp;fm=jpg';
const P4 = 'https://images.pexels.com/photos/12785137/pexels-photo-12785137.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=700&amp;h=700&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-or__stage" data-stage tabindex="0" role="application" aria-label="Optical reticle stage — move the pointer or arrow keys to aim, Enter to lock focus">
  <figure class="fx-or__plane fx-or__plane--sky" data-depth="9">
    <img src="${P1}" alt="Cumulus clouds over a blue sky" loading="lazy" decoding="async" />
  </figure>
  <figure class="fx-or__plane fx-or__plane--peak" data-depth="20">
    <img src="${P2}" alt="The Matterhorn rising above cloud" loading="lazy" decoding="async" />
  </figure>
  <figure class="fx-or__plane fx-or__plane--lake" data-depth="36">
    <img src="${P3}" alt="An alpine lake under green mountains" loading="lazy" decoding="async" />
  </figure>
  <figure class="fx-or__plane fx-or__plane--frond" data-depth="62">
    <img src="${P4}" alt="Palm fronds against a clear sky" loading="lazy" decoding="async" />
  </figure>

  <span class="fx-or__grade" aria-hidden="true"></span>
  <span class="fx-or__bars" aria-hidden="true"><i></i><i></i></span>

  <div class="fx-or__reticle" data-reticle aria-hidden="true">
    <span class="fx-or__ring"></span>
    <span class="fx-or__dash"></span>
    <span class="fx-or__cross"><i></i><i></i></span>
    <span class="fx-or__dot"></span>
    <span class="fx-or__tick fx-or__tick--n"></span>
    <span class="fx-or__tick fx-or__tick--e"></span>
    <span class="fx-or__tick fx-or__tick--s"></span>
    <span class="fx-or__tick fx-or__tick--w"></span>
  </div>

  <div class="fx-or__hud">
    <span class="fx-or__tag"><i aria-hidden="true"></i><b data-tag>OPTICAL RETICLE · 40MM</b></span>
    <span class="fx-or__read" data-read>AF SEARCH · 4.2 m</span>
  </div>

  <p class="fx-or__hint">MOVE TO AIM · CLICK OR ENTER LOCKS FOCUS · ARROWS NUDGE 4 %</p>
</div>
`;

const css = `
.fx-or{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A090C;color:#F5F0E6;font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-or,.fx-or *,.fx-or *::before,.fx-or *::after{box-sizing:border-box}
.fx-or__stage{position:absolute;inset:0;overflow:hidden;cursor:crosshair;outline:none;touch-action:none}
.fx-or__stage:focus-visible{box-shadow:inset 0 0 0 2px #F4B860}
.fx-or__plane{position:absolute;margin:0;overflow:hidden;will-change:transform;transition:filter .45s ease,opacity .45s ease}
.fx-or__plane img{display:block;width:100%;height:100%;object-fit:cover}
.fx-or__plane--sky{inset:-4%;}
.fx-or__plane--sky img{filter:saturate(.75) brightness(.62) contrast(1.05)}
.fx-or__plane--peak{left:-4%;right:34%;bottom:-6%;top:30%;-webkit-mask-image:linear-gradient(to top,#000 58%,transparent 100%);
  mask-image:linear-gradient(to top,#000 58%,transparent 100%)}
.fx-or__plane--peak img{filter:saturate(.92) contrast(1.08) brightness(.82)}
.fx-or__plane--lake{left:34%;right:-6%;bottom:-8%;top:42%;-webkit-mask-image:linear-gradient(to top,#000 62%,transparent 100%);
  mask-image:linear-gradient(to top,#000 62%,transparent 100%)}
.fx-or__plane--lake img{filter:saturate(1.05) contrast(1.04) brightness(.88)}
.fx-or__plane--frond{right:-4%;top:-6%;width:34%;height:46%;border-radius:0 0 0 44px;overflow:hidden;
  clip-path:polygon(0 0,100% 0,100% 100%,18% 100%)}
.fx-or__plane--frond img{filter:saturate(1.08) contrast(1.06) brightness(.92)}
.fx-or__grade{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(80% 70% at 50% 46%,transparent 38%,rgba(10,9,12,.62) 100%),
    linear-gradient(180deg,rgba(10,9,12,.42),transparent 28%,transparent 66%,rgba(10,9,12,.72))}
.fx-or__bars{position:absolute;left:0;right:0;top:0;bottom:0;pointer-events:none;
  box-shadow:inset 0 0 0 1px rgba(245,240,230,.12)}
.fx-or__bars i{position:absolute;left:0;right:0;height:9%;background:#050407}
.fx-or__bars i:first-child{top:0;border-bottom:1px solid rgba(245,240,230,.14)}
.fx-or__bars i:last-child{bottom:0;border-top:1px solid rgba(245,240,230,.14)}
.fx-or__reticle{position:absolute;left:50%;top:48%;width:112px;height:112px;margin:-56px 0 0 -56px;pointer-events:none;
  transition:transform .34s cubic-bezier(.22,1,.36,1),opacity .3s;z-index:4}
.fx-or__ring,.fx-or__dash{position:absolute;inset:0;border-radius:50%}
.fx-or__ring{border:1px solid rgba(245,240,230,.66);box-shadow:0 0 0 1px rgba(10,9,12,.45),inset 0 0 22px rgba(10,9,12,.36);
  transition:border-color .3s,box-shadow .3s}
.fx-or__dash{inset:13px;border:1px dashed rgba(245,240,230,.42);animation:fx-or-spin 18s linear infinite}
.fx-or__cross{position:absolute;inset:-16%;pointer-events:none}
.fx-or__cross i{position:absolute;left:50%;top:50%;background:rgba(245,240,230,.5)}
.fx-or__cross i:first-child{width:1px;height:100%;transform:translate(-50%,-50%)}
.fx-or__cross i:last-child{width:100%;height:1px;transform:translate(-50%,-50%)}
.fx-or__cross::after{content:"";position:absolute;left:50%;top:50%;width:9%;height:9%;transform:translate(-50%,-50%);
  border:1px solid rgba(245,240,230,.5);border-radius:1px}
.fx-or__dot{position:absolute;left:50%;top:50%;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;
  background:#F4B860;box-shadow:0 0 10px #F4B860}
.fx-or__tick{position:absolute;background:rgba(245,240,230,.72)}
.fx-or__tick--n,.fx-or__tick--s{left:50%;width:1px;height:13px;margin-left:-.5px}
.fx-or__tick--e,.fx-or__tick--w{top:50%;height:1px;width:13px;margin-top:-.5px}
.fx-or__tick--n{top:-7px}.fx-or__tick--s{bottom:-7px}
.fx-or__tick--e{right:-7px}.fx-or__tick--w{left:-7px}
.fx-or:hover .fx-or__reticle{transform:scale(1.08)}
.fx-or:hover .fx-or__ring{border-color:#F4B860;box-shadow:0 0 0 1px rgba(10,9,12,.45),0 0 22px rgba(244,184,96,.35),inset 0 0 22px rgba(10,9,12,.36)}
.fx-or.is-locked .fx-or__reticle{transform:scale(.72)}
.fx-or.is-locked .fx-or__ring{border-color:#F4B860;border-width:2px;box-shadow:0 0 0 1px rgba(10,9,12,.5),0 0 26px rgba(244,184,96,.45)}
.fx-or.is-locked .fx-or__dash{border-color:rgba(244,184,96,.75);animation-play-state:paused}
.fx-or.is-locked .fx-or__plane img{filter:saturate(1.12) contrast(1.08) brightness(.98)}
.fx-or.is-locked .fx-or__tag i{background:#F4B860;box-shadow:0 0 8px #F4B860}
.fx-or__hud{position:absolute;left:14px;right:14px;top:14px;z-index:5;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-or__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.62);border:1px solid rgba(245,240,230,.2);color:#F5F0E6;backdrop-filter:blur(6px)}
.fx-or__tag b{font-weight:400}
.fx-or__tag i{width:5px;height:5px;border-radius:50%;background:#6FE3F2;box-shadow:0 0 7px #6FE3F2;transition:background .3s,box-shadow .3s}
.fx-or__read{margin-left:auto;padding:4px 8px 3px;color:#F4B860;background:rgba(10,9,12,.5);border:1px solid rgba(244,184,96,.3);border-radius:2px}
.fx-or__hint{position:absolute;left:0;right:0;bottom:12px;margin:0;text-align:center;z-index:5;pointer-events:none;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.66)}
@keyframes fx-or-spin{to{transform:rotate(360deg)}}
@container (max-width:460px){
  .fx-or__reticle{width:88px;height:88px;margin:-44px 0 0 -44px}
  .fx-or__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-or__dash{animation:none}
}
`;

const twHtml = `
<div class="fx-or__stage relative h-full w-full cursor-crosshair touch-none overflow-hidden outline-none" data-stage tabindex="0" role="application" aria-label="Optical reticle stage — move the pointer or arrow keys to aim, Enter to lock focus">
  <figure class="fx-or__plane fx-or__plane--sky absolute -inset-[4%] m-0 overflow-hidden" data-depth="9">
    <img class="block size-full object-cover brightness-[0.62] contrast-[1.05] saturate-[0.75]" src="${P1}" alt="Cumulus clouds over a blue sky" loading="lazy" decoding="async" />
  </figure>
  <figure class="fx-or__plane fx-or__plane--peak absolute -bottom-[6%] -left-[4%] right-[34%] top-[30%] m-0 overflow-hidden [mask-image:linear-gradient(to_top,#000_58%,transparent_100%)]" data-depth="20">
    <img class="block size-full object-cover brightness-[0.82] contrast-[1.08] saturate-[0.92]" src="${P2}" alt="The Matterhorn rising above cloud" loading="lazy" decoding="async" />
  </figure>
  <figure class="fx-or__plane fx-or__plane--lake absolute -bottom-[8%] -right-[6%] left-[34%] top-[42%] m-0 overflow-hidden [mask-image:linear-gradient(to_top,#000_62%,transparent_100%)]" data-depth="36">
    <img class="block size-full object-cover brightness-[0.88] contrast-[1.04] saturate-[1.05]" src="${P3}" alt="An alpine lake under green mountains" loading="lazy" decoding="async" />
  </figure>
  <figure class="fx-or__plane fx-or__plane--frond absolute -right-[4%] -top-[6%] m-0 h-[46%] w-[34%] overflow-hidden [clip-path:polygon(0_0,100%_0,100%_100%,18%_100%)]" data-depth="62">
    <img class="block size-full object-cover brightness-[0.92] contrast-[1.06] saturate-[1.08]" src="${P4}" alt="Palm fronds against a clear sky" loading="lazy" decoding="async" />
  </figure>

  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_46%,transparent_38%,rgba(10,9,12,0.62)_100%),linear-gradient(180deg,rgba(10,9,12,0.42),transparent_28%,transparent_66%,rgba(10,9,12,0.72))]" aria-hidden="true"></span>
  <span class="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(245,240,230,0.12)]" aria-hidden="true"></span>

  <div class="fx-or__reticle absolute left-1/2 top-[48%] z-[4] -ml-14 -mt-14 size-28" data-reticle aria-hidden="true">
    <span class="fx-or__ring absolute inset-0 rounded-full border border-[rgba(245,240,230,0.66)]"></span>
    <span class="fx-or__dash absolute inset-[13px] rounded-full border border-dashed border-[rgba(245,240,230,0.42)]"></span>
    <span class="fx-or__cross pointer-events-none absolute -inset-[16%]"><i class="absolute left-1/2 top-1/2 h-full w-px -translate-x-1/2 -translate-y-1/2 bg-[rgba(245,240,230,0.5)]"></i><i class="absolute left-1/2 top-1/2 h-px w-full -translate-x-1/2 -translate-y-1/2 bg-[rgba(245,240,230,0.5)]"></i></span>
    <span class="absolute left-1/2 top-1/2 size-[5px] -ml-[2.5px] -mt-[2.5px] rounded-full bg-[#F4B860] shadow-[0_0_10px_#F4B860]"></span>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-3.5 z-[5] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.62)] px-2 pb-[3px] pt-1 text-[#F5F0E6] backdrop-blur-[6px]"><i class="size-[5px] rounded-full bg-[#6FE3F2] shadow-[0_0_7px_#6FE3F2]" aria-hidden="true"></i><b class="font-normal" data-tag>OPTICAL RETICLE · 40MM</b></span>
    <span class="ml-auto rounded-sm border border-[rgba(244,184,96,0.3)] bg-[rgba(10,9,12,0.5)] px-2 pb-[3px] pt-1 text-[#F4B860]" data-read>AF SEARCH · 4.2 m</span>
  </div>

  <p class="pointer-events-none absolute inset-x-0 bottom-3 z-[5] m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-[rgba(245,240,230,0.66)]">MOVE TO AIM · CLICK OR ENTER LOCKS FOCUS · ARROWS NUDGE 4 %</p>
</div>
`;

const twCss = `
.fx-or__plane{will-change:transform;transition:filter_0.45s_ease,opacity_0.45s_ease}
.fx-or__reticle{transition:transform_0.34s_cubic-bezier(0.22,1,0.36,1),opacity_0.3s}
.fx-or__ring{box-shadow:0_0_0_1px_rgba(10,9,12,0.45),inset_0_0_22px_rgba(10,9,12,0.36);transition:border-color_0.3s,box-shadow_0.3s}
.fx-or__dash{animation:fx-or-spin_18s_linear_infinite}
.fx-or__cross::after{content:"";position:absolute;left:50%;top:50%;width:9%;height:9%;transform:translate(-50%,-50%);border:1px_solid_rgba(245,240,230,0.5);border-radius:1px}
.fx-or:hover .fx-or__reticle{transform:scale(1.08)}
.fx-or:hover .fx-or__ring{border-color:#F4B860;box-shadow:0_0_0_1px_rgba(10,9,12,0.45),0_0_22px_rgba(244,184,96,0.35),inset_0_0_22px_rgba(10,9,12,0.36)}
.fx-or.is-locked .fx-or__reticle{transform:scale(0.72)}
.fx-or.is-locked .fx-or__ring{border-color:#F4B860;border-width:2px}
.fx-or.is-locked .fx-or__dash{border-color:rgba(244,184,96,0.75);animation-play-state:paused}
@keyframes fx-or-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion: reduce){.fx-or__dash{animation:none}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const reticle = root.querySelector('[data-reticle]');
  const read = root.querySelector('[data-read]');
  const tag = root.querySelector('[data-tag]');
  const planes = Array.from(root.querySelectorAll('[data-depth]'));
  let x = 50;
  let y = 48;
  let tx = 0;
  let ty = 0;
  let raf = 0;
  let locked = false;

  function paint() {
    raf = 0;
    reticle.style.left = x + '%';
    reticle.style.top = y + '%';
    planes.forEach((plane) => {
      const depth = Number(plane.dataset.depth) || 10;
      plane.style.transform = 'translate3d(' + (-tx * depth).toFixed(2) + 'px,' + (-ty * depth).toFixed(2) + 'px,0)';
    });
  }

  function schedule() {
    if (!raf) raf = window.requestAnimationFrame(paint);
  }

  function aim(clientX, clientY) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (clientX - rect.left) / rect.width;
    const ny = (clientY - rect.top) / rect.height;
    x = Math.max(5, Math.min(95, nx * 100));
    y = Math.max(8, Math.min(92, ny * 100));
    tx = Math.max(-0.5, Math.min(0.5, nx - 0.5));
    ty = Math.max(-0.5, Math.min(0.5, ny - 0.5));
    schedule();
  }

  function onMove(event) {
    aim(event.clientX, event.clientY);
  }

  function onLeave() {
    tx = 0;
    ty = 0;
    schedule();
  }

  function toggleLock() {
    locked = !locked;
    root.classList.toggle('is-locked', locked);
    read.textContent = locked ? 'LOCK · 12.4 m · ƒ/1.8' : 'AF SEARCH · 4.2 m';
    tag.textContent = locked ? 'FOCUS LOCKED' : 'OPTICAL RETICLE · 40MM';
  }

  function onKey(event) {
    const step = 4;
    if (event.key === 'ArrowLeft') x = Math.max(5, x - step);
    else if (event.key === 'ArrowRight') x = Math.min(95, x + step);
    else if (event.key === 'ArrowUp') y = Math.max(8, y - step);
    else if (event.key === 'ArrowDown') y = Math.min(92, y + step);
    else if (event.key === 'Enter' || event.key === ' ') toggleLock();
    else return;
    event.preventDefault();
    tx = (x / 100 - 0.5) * 0.9;
    ty = (y / 100 - 0.5) * 0.9;
    schedule();
  }

  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerdown', onMove);
  stage.addEventListener('pointerleave', onLeave);
  stage.addEventListener('click', toggleLock);
  stage.addEventListener('keydown', onKey);

  paint();
  return () => {
    window.cancelAnimationFrame(raf);
    stage.removeEventListener('pointermove', onMove);
    stage.removeEventListener('pointerdown', onMove);
    stage.removeEventListener('pointerleave', onLeave);
    stage.removeEventListener('click', toggleLock);
    stage.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-or',
  componentName: 'OpticalReticleStage'
});

export const mount = component.mount;
export const code = component.code;
export default component;
