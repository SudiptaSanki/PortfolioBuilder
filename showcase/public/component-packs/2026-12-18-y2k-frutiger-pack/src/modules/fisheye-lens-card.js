import { define } from '../_kit.js';

/* 16 — Y2K fish-eye lens hover card
   A reef frame with a fish-eye element that follows the pointer: the glass is a
   second copy of the photograph scaled inside a clipped circle, with a
   spherical shade, a chromatic rim and its own focal ring. The zoom control
   moves the focal length, not just the size. */

export const meta = {
  slug: 'fisheye-lens-card',
  name: 'Y2K fish-eye lens card',
  group: '3D Photo & Cutout Stages',
  blurb: 'A reef frame with a fish-eye element that follows the pointer — a second copy of the photograph scaled inside a clipped circle, with spherical shading and a chromatic rim. The zoom moves the focal length.',
  hint: 'move the pointer · zoom control'
};

const IMG = 'https://images.pexels.com/photos/17100727/pexels-photo-17100727.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1100&amp;h=800&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-fe" data-root>
  <img class="fx-fe__photo" src="${IMG}" alt="A coral reef with tropical fish" loading="lazy" decoding="async" />
  <span class="fx-fe__grade" aria-hidden="true"></span>

  <div class="fx-fe__lens" data-lens aria-hidden="true">
    <img class="fx-fe__zoom" data-zoom-img src="${IMG}" alt="" loading="lazy" decoding="async" />
    <span class="fx-fe__shade"></span>
    <span class="fx-fe__rim"></span>
    <span class="fx-fe__cross"><i></i><i></i></span>
  </div>

  <div class="fx-fe__hud">
    <span class="fx-fe__tag"><i aria-hidden="true"></i>FISH-EYE 8 MM</span>
    <span class="fx-fe__read" data-read>1.8× · f/2.8</span>
  </div>

  <div class="fx-fe__ctrl">
    <label class="fx-fe__label" for="fx-fe-range">FOCAL</label>
    <input id="fx-fe-range" class="fx-fe__range" type="range" min="12" max="30" value="18" step="1" data-range
      aria-label="Focal length" />
    <span class="fx-fe__scale" data-scale>18 mm</span>
  </div>

  <p class="fx-fe__hint">MOVE THE POINTER TO SWING THE LENS · DRAG THE FOCAL RANGE</p>
</div>
`;

const css = `
.fx-fe{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#062730;color:#EAFEFF;font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-fe,.fx-fe *,.fx-fe *::before,.fx-fe *::after{box-sizing:border-box}
.fx-fe__photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;
  filter:saturate(1.04) brightness(.97)}
.fx-fe__grade{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(120% 100% at 50% 50%,transparent 46%,rgba(2,20,28,.55) 100%),
    linear-gradient(180deg,rgba(2,24,34,.32),transparent 34%,rgba(2,20,28,.42))}
.fx-fe__lens{position:absolute;left:50%;top:50%;width:clamp(120px,30cqw,172px);aspect-ratio:1;margin:0;
  transform:translate(-50%,-50%);border-radius:50%;overflow:hidden;pointer-events:none;
  box-shadow:0 14px 30px rgba(0,20,30,.55),0 0 0 2px rgba(255,255,255,.85),0 0 0 5px rgba(120,235,255,.35),
    0 0 0 6px rgba(6,60,80,.5);
  transition:width .22s cubic-bezier(.16,1,.3,1)}
.fx-fe__zoom{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;
  filter:saturate(1.14) contrast(1.05) brightness(1.04);transform-origin:0 0}
.fx-fe__shade{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.06) 34%,rgba(0,20,30,.16) 62%,rgba(0,16,24,.55) 88%);
  mix-blend-mode:multiply}
.fx-fe__rim{position:absolute;inset:0;border-radius:50%;pointer-events:none;
  box-shadow:inset 0 0 12px rgba(0,30,44,.6),inset 0 0 0 1px rgba(255,255,255,.5),
    inset 3px 0 8px rgba(120,235,255,.4),inset -3px 0 8px rgba(255,120,200,.34)}
.fx-fe__cross{position:absolute;inset:0;pointer-events:none;opacity:.55}
.fx-fe__cross i{position:absolute;left:50%;top:50%;background:rgba(255,255,255,.6)}
.fx-fe__cross i:nth-child(1){width:26%;height:1px;transform:translate(-50%,-50%)}
.fx-fe__cross i:nth-child(2){height:26%;width:1px;transform:translate(-50%,-50%)}
.fx-fe__hud{position:absolute;left:12px;right:12px;top:11px;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;text-transform:uppercase;
  pointer-events:none}
.fx-fe__tag{display:inline-flex;align-items:center;gap:5px;padding:4px 7px 3px;border-radius:999px;
  background:rgba(4,36,48,.44);border:1px solid rgba(255,255,255,.4);color:#EAFEFF;
  box-shadow:0 1px 0 rgba(255,255,255,.3) inset;backdrop-filter:blur(8px)}
.fx-fe__tag i{width:5px;height:5px;border-radius:50%;background:#7BF0FF;box-shadow:0 0 7px #7BF0FF}
.fx-fe__read{margin-left:auto;color:rgba(234,254,255,.9);font-variant-numeric:tabular-nums;
  text-shadow:0 1px 2px rgba(0,20,30,.8)}
.fx-fe__ctrl{position:absolute;left:12px;right:12px;bottom:26px;display:flex;align-items:center;gap:8px;
  padding:7px 10px;border-radius:999px;
  background:linear-gradient(180deg,rgba(255,255,255,.24),rgba(255,255,255,.12));
  border:1px solid rgba(255,255,255,.5);backdrop-filter:blur(8px);
  box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 8px 18px rgba(0,20,30,.32)}
.fx-fe__label{font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.1em;color:rgba(234,254,255,.9)}
.fx-fe__range{flex:1;appearance:none;height:6px;border-radius:999px;
  background:linear-gradient(90deg,#7BF0FF,#38BEE6 60%,rgba(255,255,255,.4));
  box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 1px 3px rgba(0,20,30,.4) inset;cursor:pointer}
.fx-fe__range::-webkit-slider-thumb{appearance:none;width:16px;height:16px;border-radius:50%;
  background:radial-gradient(circle at 34% 28%,#FFFFFF,#CFE9F4 46%,#7E9CAC 100%);
  box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 2px 5px rgba(0,20,30,.6);border:1px solid rgba(255,255,255,.9)}
.fx-fe__range::-moz-range-thumb{width:16px;height:16px;border:1px solid #fff;border-radius:50%;
  background:radial-gradient(circle at 34% 28%,#FFFFFF,#CFE9F4 46%,#7E9CAC 100%)}
.fx-fe__range:focus-visible{outline:2px solid #EAFEFF;outline-offset:3px}
.fx-fe__scale{font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.04em;
  color:#EAFEFF;min-width:38px;text-align:right;font-variant-numeric:tabular-nums}
.fx-fe__hint{position:absolute;left:0;right:0;bottom:6px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:rgba(234,254,255,.78);
  text-shadow:0 1px 2px rgba(0,20,30,.8)}
@container (max-width:430px){
  .fx-fe__lens{width:clamp(104px,38cqw,140px)}
  .fx-fe__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#062730] text-[#EAFEFF] [container-type:inline-size] [isolation:isolate]" data-root>
  <img class="absolute inset-0 size-full object-cover brightness-[0.97] saturate-[1.04]" src="${IMG}" alt="A coral reef with tropical fish" loading="lazy" decoding="async" />
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_50%,transparent_46%,rgba(2,20,28,0.55)_100%),linear-gradient(180deg,rgba(2,24,34,0.32),transparent_34%,rgba(2,20,28,0.42))]" aria-hidden="true"></span>

  <div class="fx-fe__lens absolute left-1/2 top-1/2 aspect-square w-[clamp(120px,30cqw,172px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full" data-lens aria-hidden="true">
    <img class="fx-fe__zoom absolute left-0 top-0 size-full object-cover [transform-origin:0_0]" data-zoom-img src="${IMG}" alt="" loading="lazy" decoding="async" />
    <span class="pointer-events-none absolute inset-0 [mix-blend-mode:multiply]"></span>
    <span class="fx-fe__rim pointer-events-none absolute inset-0 rounded-full"></span>
    <span class="pointer-events-none absolute inset-0 opacity-55"><i class="absolute left-1/2 top-1/2 h-px w-[26%] -translate-x-1/2 -translate-y-1/2 bg-white/60"></i><i class="absolute left-1/2 top-1/2 h-[26%] w-px -translate-x-1/2 -translate-y-1/2 bg-white/60"></i></span>
  </div>

  <div class="pointer-events-none absolute inset-x-3 top-[11px] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.05em]">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-[rgba(4,36,48,0.44)] px-1.5 pb-[3px] pt-1 shadow-[0_1px_0_rgba(255,255,255,0.3)_inset] backdrop-blur-[8px]"><i class="size-[5px] rounded-full bg-[#7BF0FF] shadow-[0_0_7px_#7BF0FF]" aria-hidden="true"></i>FISH-EYE 8 MM</span>
    <span class="ml-auto tabular-nums text-white/90 [text-shadow:0_1px_2px_rgba(0,20,30,0.8)]" data-read>1.8× · f/2.8</span>
  </div>

  <div class="absolute inset-x-3 bottom-[26px] flex items-center gap-2 rounded-full border border-white/50 bg-white/20 px-2.5 py-[7px] shadow-[0_1px_0_rgba(255,255,255,0.5)_inset,0_8px_18px_rgba(0,20,30,0.32)] backdrop-blur-[8px]">
    <label class="font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.1em] text-white/90" for="fx-fe-range">FOCAL</label>
    <input id="fx-fe-range" class="fx-fe__range h-1.5 flex-1 cursor-pointer appearance-none rounded-full" type="range" min="12" max="30" value="18" step="1" data-range aria-label="Focal length" />
    <span class="min-w-[38px] text-right font-[Silkscreen,ui-monospace,monospace] text-[6px] tabular-nums tracking-[0.04em] text-[#EAFEFF]" data-scale>18 mm</span>
  </div>

  <p class="absolute inset-x-0 bottom-1.5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-white/80 [text-shadow:0_1px_2px_rgba(0,20,30,0.8)]">MOVE THE POINTER TO SWING THE LENS · DRAG THE FOCAL RANGE</p>
</div>
`;

const twCss = `
.fx-fe__lens{box-shadow:0_14px_30px_rgba(0,20,30,0.55),0_0_0_2px_rgba(255,255,255,0.85),0_0_0_5px_rgba(120,235,255,0.35),0_0_0_6px_rgba(6,60,80,0.5);transition:width_0.22s_cubic-bezier(0.16,1,0.3,1)}
.fx-fe__zoom{filter:saturate(1.14)_contrast(1.05)_brightness(1.04)}
.fx-fe__zoom + span{background:radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.06)_34%,rgba(0,20,30,0.16)_62%,rgba(0,16,24,0.55)_88%)}
.fx-fe__rim{box-shadow:inset_0_0_12px_rgba(0,30,44,0.6),inset_0_0_0_1px_rgba(255,255,255,0.5),inset_3px_0_8px_rgba(120,235,255,0.4),inset_-3px_0_8px_rgba(255,120,200,0.34)}
.fx-fe__range{background:linear-gradient(90deg,#7BF0FF,#38BEE6_60%,rgba(255,255,255,0.4));box-shadow:0_1px_0_rgba(255,255,255,0.5)_inset,0_1px_3px_rgba(0,20,30,0.4)_inset}
.fx-fe__range::-webkit-slider-thumb{appearance:none;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle_at_34%_28%,#FFFFFF,#CFE9F4_46%,#7E9CAC_100%);box-shadow:0_1px_0_rgba(255,255,255,0.9)_inset,0_2px_5px_rgba(0,20,30,0.6);border:1px_solid_rgba(255,255,255,0.9)}
.fx-fe__range::-moz-range-thumb{width:16px;height:16px;border:1px_solid_#fff;border-radius:50%;background:radial-gradient(circle_at_34%_28%,#FFFFFF,#CFE9F4_46%,#7E9CAC_100%)}
.fx-fe__range:focus-visible{outline:2px_solid_#EAFEFF;outline-offset:3px}
@container (max-width:430px){
  .fx-fe__lens{width:clamp(104px,38cqw,140px)}
}
`;

function setup(root) {
  const lens = root.querySelector('[data-lens]');
  const zoomImg = root.querySelector('[data-zoom-img]');
  const read = root.querySelector('[data-read]');
  const range = root.querySelector('[data-range]');
  const scale = root.querySelector('[data-scale]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let x = 0.5;
  let y = 0.5;
  let zoom = 1.8;
  let raf = 0;
  let cx = 0.5;
  let cy = 0.5;

  function paint() {
    raf = 0;
    cx += (x - cx) * (reduce ? 1 : 0.18);
    cy += (y - cy) * (reduce ? 1 : 0.18);
    const rect = root.getBoundingClientRect();
    const size = lens.offsetWidth || 150;
    lens.style.left = (cx * 100).toFixed(2) + '%';
    lens.style.top = (cy * 100).toFixed(2) + '%';
    const w = rect.width * zoom;
    const h = rect.height * zoom;
    zoomImg.style.width = w.toFixed(1) + 'px';
    zoomImg.style.height = h.toFixed(1) + 'px';
    zoomImg.style.left = (-(cx * rect.width * zoom - size / 2)).toFixed(1) + 'px';
    zoomImg.style.top = (-(cy * rect.height * zoom - size / 2)).toFixed(1) + 'px';
    if (Math.abs(x - cx) > 0.0008 || Math.abs(y - cy) > 0.0008) raf = window.requestAnimationFrame(paint);
  }

  function schedule() {
    if (!raf) raf = window.requestAnimationFrame(paint);
  }

  root.addEventListener('pointermove', (event) => {
    const rect = root.getBoundingClientRect();
    const pad = 0.14;
    x = Math.max(pad, Math.min(1 - pad, (event.clientX - rect.left) / Math.max(1, rect.width)));
    y = Math.max(pad, Math.min(1 - pad, (event.clientY - rect.top) / Math.max(1, rect.height)));
    schedule();
  });

  function fromRange() {
    const mm = Number(range.value);
    zoom = 0.9 + mm / 24;
    scale.textContent = mm + ' mm';
    read.textContent = zoom.toFixed(1) + '× · f/2.8';
    lens.style.width = '';
    schedule();
  }

  range.addEventListener('input', fromRange);

  if (window.ResizeObserver) {
    const ro = new window.ResizeObserver(paint);
    ro.observe(root);
    if (reduce) window.setTimeout(() => ro.disconnect(), 1500);
  } else {
    window.addEventListener('resize', paint);
  }

  fromRange();
  paint();
  return () => {
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-fe',
  componentName: 'FisheyeLensCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
