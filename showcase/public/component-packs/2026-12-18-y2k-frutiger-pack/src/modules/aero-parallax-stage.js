import { define } from '../_kit.js';

/* 13 — 4-plane Frutiger Aero parallax stage
   Four real photographs on four depths: cumulus sky, an alpine lake, the
   turquoise sea and a palm canopy feathered into the top corner. The pointer
   shifts each plane by its own depth; the depth key doubles the travel. */

export const meta = {
  slug: 'aero-parallax-stage',
  name: '4-plane aero parallax stage',
  group: '3D Photo & Cutout Stages',
  blurb: 'Four real photographs on four depths — cumulus, alpine lake, turquoise sea, palm canopy — each feathered into the next. The pointer shifts every plane by its own depth.',
  hint: 'move the pointer · depth key doubles it'
};

const IMG = {
  sky: 'https://images.pexels.com/photos/23234956/pexels-photo-23234956.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1200&amp;h=900&amp;fit=crop&amp;fm=jpg',
  alps: 'https://images.pexels.com/photos/28525399/pexels-photo-28525399.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1200&amp;h=760&amp;fit=crop&amp;fm=jpg',
  sea: 'https://images.pexels.com/photos/8278194/pexels-photo-8278194.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1200&amp;h=700&amp;fit=crop&amp;fm=jpg',
  palms: 'https://images.pexels.com/photos/12785137/pexels-photo-12785137.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=900&amp;h=900&amp;fit=crop&amp;fm=jpg'
};

const html = `
<div class="fx-pp" data-root>
  <div class="fx-pp__stage" data-stage>
    <figure class="fx-pp__plane fx-pp__plane--sky" data-depth="10">
      <img src="${IMG.sky}" alt="Cumulus clouds over a blue sky" loading="lazy" decoding="async" />
    </figure>
    <figure class="fx-pp__plane fx-pp__plane--mtn" data-depth="26">
      <img src="${IMG.alps}" alt="An alpine lake under green mountains" loading="lazy" decoding="async" />
    </figure>
    <figure class="fx-pp__plane fx-pp__plane--sea" data-depth="44">
      <img src="${IMG.sea}" alt="Turquoise sea surface from above" loading="lazy" decoding="async" />
    </figure>
    <figure class="fx-pp__plane fx-pp__plane--frond" data-depth="74">
      <img src="${IMG.palms}" alt="Palm fronds against a clear sky" loading="lazy" decoding="async" />
    </figure>

    <span class="fx-pp__haze" aria-hidden="true"></span>
    <span class="fx-pp__bubbles" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
  </div>

  <div class="fx-pp__hud">
    <span class="fx-pp__tag"><i aria-hidden="true"></i>04 PLANES · LIVE DEPTH</span>
    <span class="fx-pp__read" data-read>DEPTH 1.0×</span>
    <button class="fx-pp__key" type="button" data-key aria-pressed="false">Depth 2×</button>
  </div>

  <p class="fx-pp__hint">MOVE THE POINTER · DEPTH KEY DOUBLES THE TRAVEL</p>
</div>
`;

const css = `
.fx-pp{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#BFE6F7;color:#05313F;font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-pp,.fx-pp *,.fx-pp *::before,.fx-pp *::after{box-sizing:border-box}
.fx-pp__stage{position:absolute;inset:0;overflow:hidden}
.fx-pp__plane{position:absolute;margin:0;will-change:transform;transition:transform .45s cubic-bezier(.16,1,.3,1)}
.fx-pp__plane img{display:block;width:100%;height:100%;object-fit:cover}
.fx-pp__plane--sky{inset:-6% -6% 34% -6%;border-radius:0}
.fx-pp__plane--mtn{left:-8%;right:-8%;top:24%;bottom:16%;
  mask-image:linear-gradient(180deg,transparent 0%,#000 22%,#000 72%,transparent 100%);
  -webkit-mask-image:linear-gradient(180deg,transparent 0%,#000 22%,#000 72%,transparent 100%)}
.fx-pp__plane--mtn img{filter:saturate(1.1) contrast(1.02)}
.fx-pp__plane--sea{left:-8%;right:-8%;bottom:-8%;top:52%;border-radius:50% 50% 0 0/22% 22% 0 0;
  box-shadow:0 -14px 26px rgba(6,80,110,.34);
  mask-image:linear-gradient(180deg,transparent 0%,#000 18%,#000 100%);
  -webkit-mask-image:linear-gradient(180deg,transparent 0%,#000 18%,#000 100%)}
.fx-pp__plane--sea img{filter:hue-rotate(-6deg) saturate(1.16) brightness(1.04)}
.fx-pp__plane--frond{right:-10%;top:-10%;width:46%;height:62%;
  mask-image:radial-gradient(72% 68% at 74% 26%,#000 42%,rgba(0,0,0,.4) 66%,transparent 84%);
  -webkit-mask-image:radial-gradient(72% 68% at 74% 26%,#000 42%,rgba(0,0,0,.4) 66%,transparent 84%);
  mix-blend-mode:normal;opacity:.96}
.fx-pp__plane--frond img{filter:saturate(1.2) contrast(1.06)}
.fx-pp__haze{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 40% at 26% 22%,rgba(255,255,255,.5),transparent 66%),
    linear-gradient(180deg,rgba(255,255,255,.24),transparent 38%),
    radial-gradient(120% 90% at 50% 120%,rgba(0,80,110,.28),transparent 60%)}
.fx-pp__bubbles{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.fx-pp__bubbles i{position:absolute;border-radius:50%;border:1px solid rgba(255,255,255,.85);
  background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.95),rgba(255,255,255,.18) 52%,rgba(180,235,255,.28) 74%,rgba(255,255,255,.05));
  box-shadow:0 2px 6px rgba(10,90,120,.16);animation:fx-pp-bubble 13s ease-in-out infinite}
.fx-pp__bubbles i:nth-child(1){left:12%;top:58%;width:28px;height:28px;animation-duration:15s}
.fx-pp__bubbles i:nth-child(2){left:32%;top:26%;width:14px;height:14px;animation-duration:11s;animation-delay:-3s}
.fx-pp__bubbles i:nth-child(3){left:58%;top:70%;width:20px;height:20px;animation-duration:17s;animation-delay:-6s}
.fx-pp__bubbles i:nth-child(4){left:76%;top:44%;width:36px;height:36px;animation-duration:19s;animation-delay:-9s}
.fx-pp__bubbles i:nth-child(5){left:88%;top:76%;width:12px;height:12px;animation-duration:12s;animation-delay:-2s}
@keyframes fx-pp-bubble{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(5px,-16px,0)}}
.fx-pp__hud{position:absolute;left:12px;right:12px;top:11px;z-index:5;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;text-transform:uppercase}
.fx-pp__tag{display:inline-flex;align-items:center;gap:5px;padding:4px 7px 3px;border-radius:999px;
  background:rgba(4,36,48,.44);border:1px solid rgba(255,255,255,.42);color:#EAFEFF;
  box-shadow:0 1px 0 rgba(255,255,255,.3) inset;backdrop-filter:blur(8px)}
.fx-pp__tag i{width:5px;height:5px;border-radius:50%;background:#00AEEF;box-shadow:0 0 6px #00AEEF}
.fx-pp__read{margin-left:auto;color:#0B4A5E;text-shadow:0 1px 0 rgba(255,255,255,.9);font-variant-numeric:tabular-nums}
.fx-pp__key{appearance:none;cursor:pointer;padding:5px 9px 4px;border-radius:999px;
  border:1px solid rgba(255,255,255,.9);background:rgba(255,255,255,.68);color:#0B4A5E;
  font:inherit;font-size:6.5px;letter-spacing:.05em;text-transform:uppercase;
  box-shadow:0 1px 0 #fff inset,0 3px 8px rgba(6,80,110,.18);backdrop-filter:blur(6px);
  transition:background .2s,color .2s}
.fx-pp__key:hover{background:rgba(255,255,255,.9)}
.fx-pp__key[aria-pressed="true"]{background:linear-gradient(180deg,#CFF8FF,#38BEE6);border-color:#2C9BC4;color:#042A38}
.fx-pp__key:focus-visible{outline:2px solid #05313F;outline-offset:2px}
.fx-pp__hint{position:absolute;left:0;right:0;bottom:6px;z-index:5;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;
  color:rgba(255,255,255,.92);text-shadow:0 1px 2px rgba(0,50,70,.7)}
@container (max-width:430px){
  .fx-pp__plane--frond{width:64%;height:64%}
  .fx-pp__hint{display:none}
  .fx-pp__hud{font-size:6px}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#BFE6F7] text-[#05313F] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="absolute inset-0 overflow-hidden" data-stage>
    <figure class="fx-pp__plane fx-pp__plane--sky absolute -inset-x-[6%] -top-[6%] bottom-[34%]" data-depth="10">
      <img class="block size-full object-cover" src="${IMG.sky}" alt="Cumulus clouds over a blue sky" loading="lazy" decoding="async" />
    </figure>
    <figure class="fx-pp__plane fx-pp__plane--mtn absolute -inset-x-[8%] bottom-[16%] top-[24%]" data-depth="26">
      <img class="block size-full object-cover saturate-[1.1]" src="${IMG.alps}" alt="An alpine lake under green mountains" loading="lazy" decoding="async" />
    </figure>
    <figure class="fx-pp__plane fx-pp__plane--sea absolute -inset-x-[8%] -bottom-[8%] top-[52%]" data-depth="44">
      <img class="block size-full object-cover" src="${IMG.sea}" alt="Turquoise sea surface from above" loading="lazy" decoding="async" />
    </figure>
    <figure class="fx-pp__plane fx-pp__plane--frond absolute -right-[10%] -top-[10%] h-[62%] w-[46%]" data-depth="74">
      <img class="block size-full object-cover" src="${IMG.palms}" alt="Palm fronds against a clear sky" loading="lazy" decoding="async" />
    </figure>
    <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_40%_at_26%_22%,rgba(255,255,255,0.5),transparent_66%),linear-gradient(180deg,rgba(255,255,255,0.24),transparent_38%),radial-gradient(120%_90%_at_50%_120%,rgba(0,80,110,0.28),transparent_60%)]" aria-hidden="true"></span>
  </div>

  <div class="absolute inset-x-3 top-[11px] z-[5] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.05em]">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/70 px-1.5 pb-[3px] pt-1 text-[#0B4A5E] shadow-[0_1px_0_#fff_inset,0_3px_8px_rgba(6,80,110,0.2)] backdrop-blur-[6px]"><i class="size-[5px] rounded-full bg-[#00AEEF] shadow-[0_0_6px_#00AEEF]" aria-hidden="true"></i>04 PLANES · LIVE DEPTH</span>
    <span class="ml-auto text-[#0B4A5E] tabular-nums [text-shadow:0_1px_0_rgba(255,255,255,0.9)]" data-read>DEPTH 1.0×</span>
    <button class="fx-pp__key cursor-pointer rounded-full border border-white/90 bg-white/70 px-2 pb-1 pt-[5px] font-[inherit] text-[6.5px] uppercase tracking-[0.05em] text-[#0B4A5E] backdrop-blur-[6px]" type="button" data-key aria-pressed="false">Depth 2×</button>
  </div>

  <p class="absolute inset-x-0 bottom-[6px] z-[5] m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-white/90 [text-shadow:0_1px_2px_rgba(0,50,70,0.7)]">MOVE THE POINTER · DEPTH KEY DOUBLES THE TRAVEL</p>
</div>
`;

const twCss = `
.fx-pp__plane{transition:transform_0.45s_cubic-bezier(0.16,1,0.3,1)}
.fx-pp__plane--mtn{mask-image:linear-gradient(180deg,transparent_0%,#000_22%,#000_72%,transparent_100%);-webkit-mask-image:linear-gradient(180deg,transparent_0%,#000_22%,#000_72%,transparent_100%)}
.fx-pp__plane--sea{border-radius:50%_50%_0_0/22%_22%_0_0;box-shadow:0_-14px_26px_rgba(6,80,110,0.34);mask-image:linear-gradient(180deg,transparent_0%,#000_18%,#000_100%);-webkit-mask-image:linear-gradient(180deg,transparent_0%,#000_18%,#000_100%)}
.fx-pp__plane--frond{mask-image:radial-gradient(72%_68%_at_74%_26%,#000_42%,rgba(0,0,0,0.4)_66%,transparent_84%);-webkit-mask-image:radial-gradient(72%_68%_at_74%_26%,#000_42%,rgba(0,0,0,0.4)_66%,transparent_84%);mix-blend-mode:normal;opacity:0.96}
.fx-pp__key{appearance:none;box-shadow:0_1px_0_#fff_inset,0_3px_8px_rgba(6,80,110,0.18);transition:background_0.2s,color_0.2s}
.fx-pp__key:hover{background:rgba(255,255,255,0.9)}
.fx-pp__key[aria-pressed="true"]{background:linear-gradient(180deg,#CFF8FF,#38BEE6);border-color:#2C9BC4;color:#042A38}
.fx-pp__key:focus-visible{outline:2px_solid_#05313F;outline-offset:2px}
@container (max-width:430px){
  .fx-pp__plane--frond{width:64%;height:64%}
}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const planes = Array.prototype.slice.call(root.querySelectorAll('[data-depth]'));
  const read = root.querySelector('[data-read]');
  const key = root.querySelector('[data-key]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let depth = 1;
  let raf = 0;
  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;

  function paint() {
    raf = 0;
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    planes.forEach((plane) => {
      const d = Number(plane.dataset.depth) / 100;
      const x = (cx * d * depth).toFixed(2);
      const y = (cy * d * depth).toFixed(2);
      const s = (1 + d * 0.06 * depth).toFixed(3);
      plane.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + s + ')';
    });
    if (Math.abs(tx - cx) > 0.15 || Math.abs(ty - cy) > 0.15) raf = window.requestAnimationFrame(paint);
  }

  function schedule() {
    if (!raf) raf = window.requestAnimationFrame(paint);
  }

  stage.addEventListener('pointermove', (event) => {
    if (reduce) return;
    const rect = root.getBoundingClientRect();
    tx = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * -56;
    ty = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * -34;
    schedule();
  });

  stage.addEventListener('pointerleave', () => {
    tx = 0;
    ty = 0;
    schedule();
  });

  key.addEventListener('click', () => {
    const on = key.getAttribute('aria-pressed') !== 'true';
    key.setAttribute('aria-pressed', on ? 'true' : 'false');
    depth = on ? 2 : 1;
    read.textContent = 'DEPTH ' + depth.toFixed(1) + '×';
    schedule();
  });

  paint();
  return () => {
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pp',
  componentName: 'AeroParallaxStage'
});

export const mount = component.mount;
export const code = component.code;
export default component;
