import { define } from '../_kit.js';

/* 14 — Pointer-tilt chrome frame
   A photograph set in a machined chrome frame: the whole plate leans with the
   pointer, the specular sweeps the bevel opposite the tilt, and the glass
   carries a faint reflection of the frame edge. */

export const meta = {
  slug: 'chrome-tilt-frame',
  name: 'Pointer-tilt chrome frame',
  group: '3D Photo & Cutout Stages',
  blurb: 'A photograph in a machined chrome frame. The plate leans with the pointer, the specular sweeps the bevel opposite the tilt, and the glass carries the frame edge as a reflection.',
  hint: 'move the pointer · click to recentre'
};

const IMG = 'https://images.pexels.com/photos/28525399/pexels-photo-28525399.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1000&amp;h=760&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-ch" data-root>
  <span class="fx-ch__wall" aria-hidden="true"></span>

  <div class="fx-ch__stage" data-stage>
    <figure class="fx-ch__frame" data-frame>
      <span class="fx-ch__bevel" aria-hidden="true"></span>
      <span class="fx-ch__window"><img src="${IMG}" alt="An alpine lake under green mountains" loading="lazy" decoding="async" /></span>
      <span class="fx-ch__gloss" aria-hidden="true"></span>
      <figcaption class="fx-ch__plate"><b>ALPINE 04</b><i>56 mm · f/4 · 2001</i></figcaption>
    </figure>
    <span class="fx-ch__shadow" aria-hidden="true"></span>
  </div>

  <div class="fx-ch__hud">
    <span class="fx-ch__tag"><i aria-hidden="true"></i>AQUA CAM · CHROME SERIES</span>
    <span class="fx-ch__read" data-read>X 0° · Y 0°</span>
  </div>

  <p class="fx-ch__hint">MOVE THE POINTER TO LEAN THE PLATE · CLICK TO RECENTRE</p>
</div>
`;

const css = `
.fx-ch{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(72% 66% at 50% 28%,#E7F6FD,#B4D9EC 58%,#7FAFC6 100%);color:#05313F;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-ch,.fx-ch *,.fx-ch *::before,.fx-ch *::after{box-sizing:border-box}
.fx-ch__wall{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(36% 28% at 20% 12%,rgba(255,255,255,.9),transparent 70%),
    repeating-linear-gradient(102deg,rgba(255,255,255,.16) 0 1px,transparent 1px 9px)}
.fx-ch__stage{position:absolute;inset:0;display:grid;place-items:center;perspective:1100px;cursor:grab}
.fx-ch__stage:active{cursor:grabbing}
.fx-ch__frame{position:relative;margin:0;width:min(66%,300px);padding:clamp(9px,2cqw,13px);
  border-radius:10px;transform-style:preserve-3d;
  background:
    repeating-linear-gradient(90deg,rgba(255,255,255,.28) 0 1px,rgba(0,50,70,.12) 1px 2px),
    linear-gradient(150deg,#FFFFFF 0%,#CBDDE7 22%,#F4FBFF 40%,#9DB6C6 62%,#E4F1F8 82%,#AFC5D3 100%);
  border:1px solid rgba(255,255,255,.95);
  box-shadow:0 2px 0 #fff inset,0 -2px 0 rgba(0,50,70,.24) inset,
    0 26px 50px rgba(6,60,86,.36),0 0 0 1px rgba(6,60,86,.2);
  transition:transform .5s cubic-bezier(.16,1,.3,1),box-shadow .4s}
.fx-ch__bevel{position:absolute;inset:0;border-radius:10px;pointer-events:none;
  background:linear-gradient(115deg,rgba(255,255,255,.85),rgba(255,255,255,0) 32%,rgba(255,255,255,0) 62%,rgba(255,255,255,.6));
  mix-blend-mode:screen;opacity:.75}
.fx-ch__window{position:relative;display:block;border-radius:4px;overflow:hidden;
  box-shadow:0 0 0 1px rgba(6,60,86,.35),0 6px 14px rgba(6,60,86,.3) inset}
.fx-ch__window img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;
  filter:saturate(1.1) contrast(1.03) brightness(1.02)}
.fx-ch__gloss{position:absolute;inset:clamp(9px,2cqw,13px);border-radius:4px;pointer-events:none;
  background:linear-gradient(calc(118deg + var(--ch-a, 0deg)),rgba(255,255,255,0) 34%,rgba(255,255,255,.5) 46%,rgba(255,255,255,.08) 52%,rgba(255,255,255,0) 62%);
  mix-blend-mode:screen}
.fx-ch__plate{position:relative;display:flex;align-items:baseline;gap:7px;margin-top:8px;
  padding:3px 6px 2px;border-radius:3px;
  background:linear-gradient(180deg,#FDFEFF,#D8E8F0 52%,#B7CBD8 56%,#EDF7FC);
  border:1px solid rgba(255,255,255,.9);
  box-shadow:0 1px 0 #fff inset,0 1px 2px rgba(6,60,86,.2)}
.fx-ch__plate b{font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.08em;color:#0B4A5E;
  font-weight:400}
.fx-ch__plate i{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:5.5px;
  letter-spacing:.05em;color:#5C8698}
.fx-ch__shadow{position:absolute;left:50%;bottom:14%;width:40%;height:16px;transform:translateX(-50%);
  border-radius:50%;background:radial-gradient(ellipse,rgba(6,60,86,.34),transparent 72%);filter:blur(6px);
  pointer-events:none}
.fx-ch__hud{position:absolute;left:12px;right:12px;top:11px;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;text-transform:uppercase}
.fx-ch__tag{display:inline-flex;align-items:center;gap:5px;padding:4px 7px 3px;border-radius:999px;
  background:rgba(255,255,255,.75);border:1px solid rgba(255,255,255,.95);color:#0B4A5E;
  box-shadow:0 1px 0 #fff inset,0 3px 8px rgba(6,80,110,.18)}
.fx-ch__tag i{width:5px;height:5px;border-radius:50%;background:#7C6BFF;box-shadow:0 0 6px #7C6BFF}
.fx-ch__read{margin-left:auto;color:#0B4A5E;font-variant-numeric:tabular-nums;text-shadow:0 1px 0 rgba(255,255,255,.9)}
.fx-ch__hint{position:absolute;left:0;right:0;bottom:6px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:#2C6076}
@container (max-width:430px){
  .fx-ch__frame{width:min(74%,240px)}
  .fx-ch__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(72%_66%_at_50%_28%,#E7F6FD,#B4D9EC_58%,#7FAFC6_100%)] text-[#05313F] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(36%_28%_at_20%_12%,rgba(255,255,255,0.9),transparent_70%),repeating-linear-gradient(102deg,rgba(255,255,255,0.16)_0_1px,transparent_1px_9px)]" aria-hidden="true"></span>

  <div class="absolute inset-0 grid cursor-grab place-items-center [perspective:1100px] active:cursor-grabbing" data-stage>
    <figure class="fx-ch__frame relative m-0 w-[min(66%,300px)] rounded-[10px] p-[clamp(9px,2cqw,13px)] [transform-style:preserve-3d]" data-frame>
      <span class="fx-ch__bevel pointer-events-none absolute inset-0 rounded-[10px]" aria-hidden="true"></span>
      <span class="relative block overflow-hidden rounded-[4px] shadow-[0_0_0_1px_rgba(6,60,86,0.35),0_6px_14px_rgba(6,60,86,0.3)_inset]">
        <img class="block aspect-[4/3] w-full object-cover saturate-[1.1] contrast-[1.03]" src="${IMG}" alt="An alpine lake under green mountains" loading="lazy" decoding="async" />
      </span>
      <span class="fx-ch__gloss pointer-events-none absolute inset-[clamp(9px,2cqw,13px)] rounded-[4px]" aria-hidden="true"></span>
      <figcaption class="fx-ch__plate relative mt-2 flex items-baseline gap-[7px] rounded-[3px] border border-white/90 px-1.5 pb-[2px] pt-[3px]">
        <b class="font-[Silkscreen,ui-monospace,monospace] text-[6px] font-normal tracking-[0.08em] text-[#0B4A5E]">ALPINE 04</b>
        <i class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[5.5px] not-italic tracking-[0.05em] text-[#5C8698]">56 mm · f/4 · 2001</i>
      </figcaption>
    </figure>
    <span class="pointer-events-none absolute bottom-[14%] left-1/2 h-4 w-[40%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(6,60,86,0.34),transparent_72%)] blur-[6px]" aria-hidden="true"></span>
  </div>

  <div class="absolute inset-x-3 top-[11px] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.05em]">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/95 bg-white/75 px-1.5 pb-[3px] pt-1 text-[#0B4A5E] shadow-[0_1px_0_#fff_inset,0_3px_8px_rgba(6,80,110,0.18)]"><i class="size-[5px] rounded-full bg-[#7C6BFF] shadow-[0_0_6px_#7C6BFF]" aria-hidden="true"></i>AQUA CAM · CHROME SERIES</span>
    <span class="ml-auto text-[#0B4A5E] tabular-nums [text-shadow:0_1px_0_rgba(255,255,255,0.9)]" data-read>X 0° · Y 0°</span>
  </div>

  <p class="absolute inset-x-0 bottom-1.5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-[#2C6076]">MOVE THE POINTER TO LEAN THE PLATE · CLICK TO RECENTRE</p>
</div>
`;

const twCss = `
.fx-ch__frame{background:repeating-linear-gradient(90deg,rgba(255,255,255,0.28)_0_1px,rgba(0,50,70,0.12)_1px_2px),linear-gradient(150deg,#FFFFFF_0%,#CBDDE7_22%,#F4FBFF_40%,#9DB6C6_62%,#E4F1F8_82%,#AFC5D3_100%);border:1px_solid_rgba(255,255,255,0.95);box-shadow:0_2px_0_#fff_inset,0_-2px_0_rgba(0,50,70,0.24)_inset,0_26px_50px_rgba(6,60,86,0.36),0_0_0_1px_rgba(6,60,86,0.2);transition:transform_0.5s_cubic-bezier(0.16,1,0.3,1),box-shadow_0.4s}
.fx-ch__bevel{background:linear-gradient(115deg,rgba(255,255,255,0.85),rgba(255,255,255,0)_32%,rgba(255,255,255,0)_62%,rgba(255,255,255,0.6));mix-blend-mode:screen;opacity:0.75}
.fx-ch__gloss{background:linear-gradient(calc(118deg_+_var(--ch-a,0deg)),rgba(255,255,255,0)_34%,rgba(255,255,255,0.5)_46%,rgba(255,255,255,0.08)_52%,rgba(255,255,255,0)_62%);mix-blend-mode:screen}
.fx-ch__plate{background:linear-gradient(180deg,#FDFEFF,#D8E8F0_52%,#B7CBD8_56%,#EDF7FC);box-shadow:0_1px_0_#fff_inset,0_1px_2px_rgba(6,60,86,0.2)}
@container (max-width:430px){
  .fx-ch__frame{width:min(74%,240px)}
}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const frame = root.querySelector('[data-frame]');
  const read = root.querySelector('[data-read]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let raf = 0;
  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;

  function paint() {
    raf = 0;
    cx += (tx - cx) * 0.14;
    cy += (ty - cy) * 0.14;
    frame.style.transform = 'rotateX(' + (-cy).toFixed(2) + 'deg) rotateY(' + cx.toFixed(2) + 'deg) translateZ(0)';
    frame.style.setProperty('--ch-a', (cx * 2.2).toFixed(1) + 'deg');
    read.textContent = 'X ' + Math.round(Math.abs(cx)) + '° · Y ' + Math.round(Math.abs(cy)) + '°';
    if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) raf = window.requestAnimationFrame(paint);
  }

  stage.addEventListener('pointermove', (event) => {
    if (reduce) return;
    const rect = root.getBoundingClientRect();
    tx = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 24;
    ty = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 18;
    if (!raf) raf = window.requestAnimationFrame(paint);
  });

  stage.addEventListener('pointerleave', () => {
    tx = 0;
    ty = 0;
    if (!raf) raf = window.requestAnimationFrame(paint);
  });

  frame.addEventListener('click', () => {
    tx = 0;
    ty = 0;
    if (!raf) raf = window.requestAnimationFrame(paint);
  });

  paint();
  return () => {
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ch',
  componentName: 'ChromeTiltFrame'
});

export const mount = component.mount;
export const code = component.code;
export default component;
