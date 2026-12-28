import { define } from '../_kit.js';

/* 03 — Cutout parallax pedestal
   A portrait cut out on an arch sits on a three-tier pedestal over a
   blurred copy of the same plate. The pointer tilts the whole scene in
   3D and each Z plane slides by its own amount; LEVITATE lifts the
   subject off its disc. Arrows tilt from the keyboard. */

export const meta = {
  slug: 'cutout-parallax-pedestal',
  name: 'Cutout parallax pedestal',
  group: '4-Plane Depth & Cutout Stages',
  blurb: 'A portrait cut onto an arch and floated over a blurred typography of the same plate on a three-tier pedestal. The pointer tilts the scene on three Z planes and LEVITATE lifts the cutout clear of its disc.',
  hint: 'move pointer to tilt · click Levitate'
};

const BG = 'https://images.pexels.com/photos/2613260/pexels-photo-2613260.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1200&amp;h=800&amp;fit=crop&amp;fm=jpg';
const FG = 'https://images.pexels.com/photos/2613260/pexels-photo-2613260.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=700&amp;h=900&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-cp" data-root>
  <div class="fx-cp__bg" data-bg aria-hidden="true"><img src="${BG}" alt="" loading="lazy" decoding="async" /></div>
  <span class="fx-cp__vignette" aria-hidden="true"></span>

  <div class="fx-cp__scene">
    <div class="fx-cp__glow" data-glow aria-hidden="true"></div>

    <div class="fx-cp__tower" data-tower>
      <span class="fx-cp__disc fx-cp__disc--low" aria-hidden="true"></span>
      <span class="fx-cp__disc fx-cp__disc--mid" aria-hidden="true"></span>
      <span class="fx-cp__disc fx-cp__disc--top" aria-hidden="true"></span>
      <span class="fx-cp__shadow" data-shadow aria-hidden="true"></span>

      <figure class="fx-cp__cutout" data-subject>
        <img src="${FG}" alt="A woman in a wide-brim hat and orange sweater" loading="lazy" decoding="async" />
        <span class="fx-cp__rim" aria-hidden="true"></span>
        <span class="fx-cp__floor" aria-hidden="true"></span>
      </figure>
    </div>

    <span class="fx-cp__dust" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
  </div>

  <div class="fx-cp__hud">
    <span class="fx-cp__tag"><i aria-hidden="true"></i>CUTOUT · Z +40 MM</span>
    <span class="fx-cp__read" data-read>X 0° · Y 0° · REST</span>
  </div>

  <div class="fx-cp__keys">
    <button class="fx-cp__key" type="button" data-lift aria-pressed="false">Levitate</button>
    <span class="fx-cp__note" data-note>THREE-TIER PEDESTAL · 3 Z PLANES</span>
  </div>

  <p class="fx-cp__hint">MOVE THE POINTER TO TILT · ARROWS TILT 4° · ENTER LIFTS THE CUTOUT</p>
</div>
`;

const css = `
.fx-cp{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0C0A0E;color:#F5F0E6;font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-cp,.fx-cp *,.fx-cp *::before,.fx-cp *::after{box-sizing:border-box}
.fx-cp [data-root]{position:absolute;inset:0}
.fx-cp__bg{position:absolute;inset:-8%;pointer-events:none;will-change:transform}
.fx-cp__bg img{display:block;width:100%;height:100%;object-fit:cover;filter:blur(26px) brightness(.5) saturate(.85);
  transform:scale(1.08)}
.fx-cp__vignette{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(72% 64% at 50% 48%,transparent 30%,rgba(12,10,14,.8) 100%),
    linear-gradient(180deg,rgba(12,10,14,.5),transparent 26%,transparent 70%,rgba(12,10,14,.86))}
.fx-cp__scene{position:absolute;inset:0;display:grid;place-items:center;perspective:900px;perspective-origin:50% 46%;
  touch-action:none;cursor:grab}
.fx-cp__scene:active{cursor:grabbing}
.fx-cp__scene:focus-visible{outline:2px solid #6FE3F2;outline-offset:-2px;border-radius:4px}
.fx-cp__glow{position:absolute;left:50%;top:50%;width:62%;aspect-ratio:1;transform:translate(-50%,-52%);
  border-radius:50%;background:radial-gradient(closest-side,rgba(244,184,96,.32),rgba(244,184,96,.08) 54%,transparent 74%);
  filter:blur(6px);transition:opacity .4s,transform .5s}
.fx-cp__tower{position:relative;width:54%;height:76%;transform-style:preserve-3d;transition:transform .22s ease-out;
  display:grid;place-items:center}
.fx-cp__disc{position:absolute;left:50%;border-radius:50%;transform:translateX(-50%) rotateX(74deg);
  transform-style:preserve-3d;pointer-events:none}
.fx-cp__disc--low{width:96%;height:22%;bottom:2%;background:radial-gradient(closest-side,rgba(244,184,96,.2),rgba(20,16,20,.9) 68%,rgba(12,10,14,0));
  box-shadow:0 0 0 1px rgba(244,184,96,.32),0 20px 30px rgba(0,0,0,.55)}
.fx-cp__disc--mid{width:72%;height:17%;bottom:7%;background:radial-gradient(closest-side,rgba(111,227,242,.22),rgba(20,16,20,.92) 66%,rgba(12,10,14,0));
  box-shadow:0 0 0 1px rgba(111,227,242,.32);transform:translateX(-50%) translateZ(18px) rotateX(74deg)}
.fx-cp__disc--top{width:50%;height:13%;bottom:12%;background:radial-gradient(closest-side,rgba(245,240,230,.26),rgba(26,22,28,.95) 64%,rgba(12,10,14,0));
  box-shadow:0 0 0 1px rgba(245,240,230,.36);transform:translateX(-50%) translateZ(36px) rotateX(74deg)}
.fx-cp__shadow{position:absolute;left:50%;bottom:9%;width:44%;height:9%;transform:translateX(-50%) translateZ(6px);
  border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.72),transparent 72%);
  filter:blur(3px);transition:transform .5s cubic-bezier(.22,1,.36,1),opacity .5s;pointer-events:none}
.fx-cp__cutout{position:relative;margin:0;width:68%;height:74%;transform:translateZ(40px) translateY(4%);
  transform-style:preserve-3d;transition:transform .55s cubic-bezier(.22,1,.36,1);pointer-events:none}
.fx-cp__cutout img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 22%;
  border-radius:50% 50% 10px 10px / 36% 36% 10px 10px;
  -webkit-mask-image:linear-gradient(to bottom,#000 78%,transparent 100%);
  mask-image:linear-gradient(to bottom,#000 78%,transparent 100%);
  filter:saturate(1.08) contrast(1.06) drop-shadow(0 18px 26px rgba(0,0,0,.6))}
.fx-cp__rim{position:absolute;inset:0;border-radius:50% 50% 10px 10px / 36% 36% 10px 10px;pointer-events:none;
  background:linear-gradient(102deg,rgba(244,184,96,.5),transparent 22%,transparent 74%,rgba(111,227,242,.32));
  mix-blend-mode:screen;opacity:.85}
.fx-cp__floor{position:absolute;left:12%;right:12%;bottom:2%;height:10%;border-radius:50%;
  background:radial-gradient(closest-side,rgba(0,0,0,.6),transparent 74%);filter:blur(2px)}
.fx-cp.is-up .fx-cp__cutout{transform:translateZ(40px) translateY(-10%)}
.fx-cp.is-up .fx-cp__shadow{transform:translateX(-50%) translateZ(6px) scale(.72);opacity:.62}
.fx-cp.is-up .fx-cp__glow{transform:translate(-50%,-56%) scale(1.08);opacity:1}
.fx-cp.is-up .fx-cp__disc--top{box-shadow:0 0 0 1px #F4B860,0 0 22px rgba(244,184,96,.55)}
.fx-cp__dust{position:absolute;inset:0;pointer-events:none}
.fx-cp__dust i{position:absolute;width:3px;height:3px;border-radius:50%;background:rgba(244,184,96,.75);
  box-shadow:0 0 8px rgba(244,184,96,.8);animation:fx-cp-drift 9s ease-in-out infinite}
.fx-cp__dust i:nth-child(1){left:22%;top:30%;animation-delay:-1s}
.fx-cp__dust i:nth-child(2){left:76%;top:24%;animation-delay:-3s;width:2px;height:2px}
.fx-cp__dust i:nth-child(3){left:68%;top:64%;animation-delay:-5s}
.fx-cp__dust i:nth-child(4){left:28%;top:70%;animation-delay:-7s;width:2px;height:2px}
.fx-cp__dust i:nth-child(5){left:82%;top:48%;animation-delay:-2.4s}
.fx-cp__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-cp__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(12,10,14,.62);border:1px solid rgba(245,240,230,.2);color:#F5F0E6;backdrop-filter:blur(6px)}
.fx-cp__tag i{width:5px;height:5px;border-radius:50%;background:#F4B860;box-shadow:0 0 7px #F4B860}
.fx-cp__read{margin-left:auto;color:#6FE3F2;font-variant-numeric:tabular-nums}
.fx-cp__keys{position:absolute;left:14px;bottom:26px;z-index:4;display:flex;align-items:center;gap:10px}
.fx-cp__key{appearance:none;cursor:pointer;padding:6px 12px 5px;border-radius:2px;
  border:1px solid rgba(244,184,96,.5);background:rgba(244,184,96,.14);color:#F4B860;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;
  transition:transform .2s,background .2s,color .2s,box-shadow .2s}
.fx-cp__key:hover{background:rgba(244,184,96,.26);transform:translateY(-1px);box-shadow:0 0 16px rgba(244,184,96,.3)}
.fx-cp__key[aria-pressed="true"]{background:#F4B860;color:#1A1206}
.fx-cp__note{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.55)}
.fx-cp__hint{position:absolute;left:0;right:0;bottom:9px;margin:0;text-align:center;z-index:4;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.52)}
@keyframes fx-cp-drift{0%,100%{transform:translate3d(0,0,0);opacity:.4}50%{transform:translate3d(8px,-14px,0);opacity:.95}}
@container (max-width:460px){
  .fx-cp__hint{display:none}
  .fx-cp__note{display:none}
  .fx-cp__tower{width:66%;height:72%}
}
@media (prefers-reduced-motion: reduce){
  .fx-cp__dust i{animation:none}
  .fx-cp__tower,.fx-cp__cutout,.fx-cp__glow{transition:none}
}
`;

const twHtml = `
<div class="fx-cp relative h-full w-full overflow-hidden bg-[#0C0A0E] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="fx-cp__bg pointer-events-none absolute -inset-[8%]" data-bg aria-hidden="true"><img class="block size-full scale-[1.08] object-cover blur-[26px] brightness-50 saturate-[0.85]" src="${BG}" alt="" loading="lazy" decoding="async" /></div>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(72%_64%_at_50%_48%,transparent_30%,rgba(12,10,14,0.8)_100%),linear-gradient(180deg,rgba(12,10,14,0.5),transparent_26%,transparent_70%,rgba(12,10,14,0.86))]" aria-hidden="true"></span>

  <div class="fx-cp__scene absolute inset-0 grid cursor-grab touch-none place-items-center [perspective:900px] [perspective-origin:50%_46%]">
    <div class="fx-cp__glow absolute left-1/2 top-1/2 aspect-square w-[62%] -translate-x-1/2 -translate-y-[52%] rounded-full bg-[radial-gradient(closest-side,rgba(244,184,96,0.32),rgba(244,184,96,0.08)_54%,transparent_74%)] blur-[6px]" data-glow aria-hidden="true"></div>

    <div class="fx-cp__tower relative grid h-[76%] w-[54%] place-items-center [transform-style:preserve-3d]" data-tower>
      <span class="fx-cp__disc fx-cp__disc--low pointer-events-none absolute bottom-[2%] left-1/2 h-[22%] w-[96%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(244,184,96,0.2),rgba(20,16,20,0.9)_68%,transparent)] [transform:rotateX(74deg)]" aria-hidden="true"></span>
      <span class="fx-cp__disc fx-cp__disc--mid pointer-events-none absolute bottom-[7%] left-1/2 h-[17%] w-[72%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(111,227,242,0.22),rgba(20,16,20,0.92)_66%,transparent)] [transform:translateZ(18px)_rotateX(74deg)]" aria-hidden="true"></span>
      <span class="fx-cp__disc fx-cp__disc--top pointer-events-none absolute bottom-[12%] left-1/2 h-[13%] w-[50%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(245,240,230,0.26),rgba(26,22,28,0.95)_64%,transparent)] [transform:translateZ(36px)_rotateX(74deg)]" aria-hidden="true"></span>
      <span class="fx-cp__shadow pointer-events-none absolute bottom-[9%] left-1/2 h-[9%] w-[44%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,0,0,0.72),transparent_72%)] blur-[3px] [transform:translateZ(6px)]" data-shadow aria-hidden="true"></span>

      <figure class="fx-cp__cutout pointer-events-none relative m-0 h-[74%] w-[68%] [transform:translateZ(40px)_translateY(4%)]" data-subject>
        <img class="block size-full object-cover object-[50%_22%] saturate-[1.08] contrast-[1.06] [border-radius:50%_50%_10px_10px/36%_36%_10px_10px] [mask-image:linear-gradient(to_bottom,#000_78%,transparent_100%)]" src="${FG}" alt="A woman in a wide-brim hat and orange sweater" loading="lazy" decoding="async" />
        <span class="fx-cp__rim pointer-events-none absolute inset-0 opacity-85 mix-blend-screen [border-radius:50%_50%_10px_10px/36%_36%_10px_10px] [background:linear-gradient(102deg,rgba(244,184,96,0.5),transparent_22%,transparent_74%,rgba(111,227,242,0.32))]" aria-hidden="true"></span>
      </figure>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(12,10,14,0.62)] px-2 pb-[3px] pt-1 backdrop-blur-[6px]"><i class="size-[5px] rounded-full bg-[#F4B860] shadow-[0_0_7px_#F4B860]" aria-hidden="true"></i>CUTOUT · Z +40 MM</span>
    <span class="ml-auto tabular-nums text-[#6FE3F2]" data-read>X 0° · Y 0° · REST</span>
  </div>

  <div class="absolute bottom-[26px] left-3.5 z-[4] flex items-center gap-2.5">
    <button class="fx-cp__key cursor-pointer rounded-sm border border-[rgba(244,184,96,0.5)] bg-[rgba(244,184,96,0.14)] px-3 pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em] text-[#F4B860]" type="button" data-lift aria-pressed="false">Levitate</button>
    <span class="font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/55" data-note>THREE-TIER PEDESTAL · 3 Z PLANES</span>
  </div>

  <p class="absolute inset-x-0 bottom-[9px] z-[4] m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/50">MOVE THE POINTER TO TILT · ARROWS TILT 4° · ENTER LIFTS THE CUTOUT</p>
</div>
`;

const twCss = `
.fx-cp__tower{transition:transform_0.22s_ease-out}
.fx-cp__scene:focus-visible{outline:2px_solid_#6FE3F2;outline-offset:-2px;border-radius:4px}
.fx-cp__glow{transition:opacity_0.4s,transform_0.5s}
.fx-cp__cutout{transition:transform_0.55s_cubic-bezier(0.22,1,0.36,1);transform:translateZ(40px)_translateY(4%)}
.fx-cp__shadow{transition:transform_0.5s_cubic-bezier(0.22,1,0.36,1),opacity_0.5s}
.fx-cp.is-up .fx-cp__cutout{transform:translateZ(40px)_translateY(-10%)}
.fx-cp.is-up .fx-cp__shadow{transform:translateX(-50%)_translateZ(6px)_scale(0.72);opacity:0.62}
.fx-cp.is-up .fx-cp__glow{transform:translate(-50%,-56%)_scale(1.08);opacity:1}
.fx-cp__key{transition:transform_0.2s,background_0.2s,color_0.2s,box-shadow_0.2s}
.fx-cp__key:hover{background:rgba(244,184,96,0.26);transform:translateY(-1px);box-shadow:0_0_16px_rgba(244,184,96,0.3)}
.fx-cp__key[aria-pressed="true"]{background:#F4B860;color:#1A1206}
@media (prefers-reduced-motion: reduce){.fx-cp__tower,.fx-cp__cutout,.fx-cp__glow{transition:none}}
`;

function setup(root) {
  const scene = root.querySelector('.fx-cp__scene');
  const bg = root.querySelector('[data-bg]');
  const tower = root.querySelector('[data-tower]');
  const glow = root.querySelector('[data-glow]');
  const lift = root.querySelector('[data-lift]');
  const read = root.querySelector('[data-read]');
  const note = root.querySelector('[data-note]');
  let rx = 0;
  let ry = 0;
  let up = false;
  let raf = 0;
  let pending = null;

  function paint() {
    raf = 0;
    if (pending) {
      rx = pending.rx;
      ry = pending.ry;
      pending = null;
    }
    tower.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
    bg.style.transform = 'translate3d(' + (ry * -0.5).toFixed(1) + 'px,' + (rx * 0.4).toFixed(1) + 'px,0) scale(1.04)';
    glow.style.transform = 'translate(-50%,-52%) translate3d(' + (ry * 1.4).toFixed(1) + 'px,' + (rx * -1.2).toFixed(1) + 'px,0)';
    read.textContent = 'X ' + Math.round(rx) + '° · Y ' + Math.round(ry) + '° · ' + (up ? 'LIFT' : 'REST');
  }

  function schedule() {
    if (!raf) raf = window.requestAnimationFrame(paint);
  }

  function onMove(event) {
    const rect = scene.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    pending = { rx: (0.5 - ny) * 16, ry: (nx - 0.5) * 20 };
    schedule();
  }

  function onLeave() {
    pending = { rx: 0, ry: 0 };
    schedule();
  }

  function onKey(event) {
    if (event.key === 'ArrowLeft') ry = Math.max(-20, ry - 4);
    else if (event.key === 'ArrowRight') ry = Math.min(20, ry + 4);
    else if (event.key === 'ArrowUp') rx = Math.min(16, rx + 4);
    else if (event.key === 'ArrowDown') rx = Math.max(-16, rx - 4);
    else if (event.key === 'Enter' || event.key === ' ') toggle();
    else return;
    event.preventDefault();
    pending = { rx: rx, ry: ry };
    schedule();
  }

  function toggle() {
    up = !up;
    root.classList.toggle('is-up', up);
    lift.setAttribute('aria-pressed', up ? 'true' : 'false');
    note.textContent = up ? 'CUTOUT LIFTED · SHADOW TIGHTENS' : 'THREE-TIER PEDESTAL · 3 Z PLANES';
    schedule();
  }

  scene.addEventListener('pointermove', onMove);
  scene.addEventListener('pointerleave', onLeave);
  scene.addEventListener('keydown', onKey);
  lift.addEventListener('click', toggle);
  scene.setAttribute('tabindex', '0');

  paint();
  return () => {
    window.cancelAnimationFrame(raf);
    scene.removeEventListener('pointermove', onMove);
    scene.removeEventListener('pointerleave', onLeave);
    scene.removeEventListener('keydown', onKey);
    lift.removeEventListener('click', toggle);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cp',
  componentName: 'CutoutParallaxPedestal'
});

export const mount = component.mount;
export const code = component.code;
export default component;
