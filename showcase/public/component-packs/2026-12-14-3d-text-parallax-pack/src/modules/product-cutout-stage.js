import { define } from '../_kit.js';

/* 23 — Floating product cutout stage
   A white-background product photograph multiplied onto an ice plinth, so
   the background disappears and the object sits in the light. The plinth
   turns in 3D on drag; a specular band crosses it.
   Clean, no mask, no PNG. */

export const meta = {
  slug: 'product-cutout-stage',
  name: 'Floating product cutout stage',
  group: 'Cutout Heroes',
  blurb: 'A product photograph multiplied onto an ice plinth so its white background vanishes — drag to turn the stage, with a specular band crossing it.',
  hint: 'drag to turn the plinth'
};

const html = `
<div class="fx-pc" data-root>
  <div class="fx-pc__grid" aria-hidden="true"></div>
  <div class="fx-pc__stage" data-stage tabindex="0" role="img" aria-label="A camera floating on a lit ice plinth">
    <div class="fx-pc__world" data-world>
      <div class="fx-pc__halo" aria-hidden="true"></div>
      <div class="fx-pc__plinth" data-plinth aria-hidden="true"></div>
      <div class="fx-pc__ring" aria-hidden="true"></div>
      <img loading="lazy" class="fx-pc__product" data-product src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&amp;fit=crop&amp;w=520&amp;h=520&amp;q=80" alt="A polaroid camera on a white background" decoding="async" />
      <div class="fx-pc__shadow" aria-hidden="true"></div>
      <div class="fx-pc__sweep" aria-hidden="true"></div>
    </div>
  </div>

  <div class="fx-pc__hud">
    <span class="fx-pc__tag">CUTOUT STAGE · MULTIPLY</span>
    <span class="fx-pc__read" data-read>TURN 0°</span>
  </div>

  <div class="fx-pc__plate">
    <span class="fx-pc__brand">OBJECT 01</span>
    <span class="fx-pc__name">INSTANT CAMERA</span>
    <span class="fx-pc__price">ICE / 3200K</span>
  </div>
  <p class="fx-pc__hint">DRAG TO TURN · DOUBLE-CLICK TO RESET</p>
</div>
`;

const css = `
.fx-pc{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(120% 110% at 50% 18%,#12212C 0%,#0D1117 54%,#06090D 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-pc *,.fx-pc *::before,.fx-pc *::after{box-sizing:border-box}
.fx-pc__grid{position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(to right,rgba(165,243,252,.05) 1px,transparent 1px),linear-gradient(to bottom,rgba(165,243,252,.05) 1px,transparent 1px);
  background-size:46px 46px;mask-image:radial-gradient(ellipse 70% 64% at 50% 46%,#000,transparent 82%)}
.fx-pc__stage{position:absolute;inset:0;display:grid;place-items:center;perspective:1200px;outline:none;cursor:grab;touch-action:pan-y}
.fx-pc__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-pc__stage.is-drag{cursor:grabbing}
.fx-pc__world{position:relative;width:min(64cqw,420px);aspect-ratio:1.32;transform-style:preserve-3d;
  transform:rotateX(54deg) rotateZ(0deg);transition:transform .6s cubic-bezier(.16,1,.3,1);will-change:transform}
.fx-pc__halo{position:absolute;left:-18%;right:-18%;top:-24%;bottom:-28%;border-radius:50%;
  background:radial-gradient(ellipse at 50% 44%,rgba(6,182,212,.28),transparent 66%);filter:blur(18px);transform:translateZ(-40px)}
.fx-pc__plinth{position:absolute;inset:0;border-radius:26px;
  background:linear-gradient(165deg,#F4F8FB 0%,#DCE8F0 46%,#BFD3DF 100%);
  box-shadow:0 30px 60px rgba(0,0,0,.55),inset 0 0 0 1px rgba(255,255,255,.7),
    inset 0 -14px 30px rgba(120,160,180,.35);transform:translateZ(0)}
.fx-pc__plinth::after{content:"";position:absolute;inset:14px;border-radius:18px;border:1px solid rgba(120,160,180,.35)}
.fx-pc__ring{position:absolute;left:8%;right:8%;top:12%;bottom:12%;border-radius:50%;
  border:1px dashed rgba(6,182,212,.5);transform:translateZ(26px)}
.fx-pc__product{position:absolute;left:50%;top:47%;width:78%;height:auto;transform:translate(-50%,-50%) translateZ(58px) rotateX(-54deg);
  mix-blend-mode:multiply;filter:contrast(1.04) saturate(.98) drop-shadow(0 18px 18px rgba(30,60,80,.35))}
.fx-pc__shadow{position:absolute;left:26%;right:26%;bottom:20%;height:12%;border-radius:50%;
  background:radial-gradient(ellipse at center,rgba(20,44,58,.5),transparent 70%);filter:blur(6px);transform:translateZ(54px)}
.fx-pc__sweep{position:absolute;inset:0;border-radius:26px;pointer-events:none;overflow:hidden}
.fx-pc__sweep::before{content:"";position:absolute;top:-40%;bottom:-40%;width:38%;
  background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);
  animation:fx-pc-sweep 6s cubic-bezier(.5,0,.5,1) infinite;transform:skewX(-14deg)}
@keyframes fx-pc-sweep{0%{left:-46%}55%,100%{left:112%}}
.fx-pc__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-pc__tag,.fx-pc__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-pc__tag{color:#A5F3FC}
.fx-pc__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-pc__plate{position:absolute;left:16px;bottom:30px;display:flex;flex-direction:column;gap:1px}
.fx-pc__brand{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#06B6D4}
.fx-pc__name{font-size:15px;font-weight:600;letter-spacing:-.01em;color:#F1F5F9}
.fx-pc__price{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.14em;color:#5F6E7F}
.fx-pc__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){.fx-pc__sweep::before{animation:none;left:-46%}.fx-pc__world{transition:none}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(165,243,252,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(165,243,252,0.05)_1px,transparent_1px)] [background-size:46px_46px] [mask-image:radial-gradient(ellipse_70%_64%_at_50%_46%,#000,transparent_82%)]" aria-hidden="true"></div>

  <div class="absolute inset-0 grid cursor-grab place-items-center outline-none [perspective:1200px] [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="A camera floating on a lit ice plinth">
    <div class="fx-pc__world relative aspect-[1.32] w-[min(64cqw,420px)] [transform-style:preserve-3d] [transform:rotateX(54deg)_rotateZ(0deg)] will-change-transform" data-world>
      <div class="fx-pc__halo" aria-hidden="true"></div>
      <div class="fx-pc__plinth" data-plinth aria-hidden="true"></div>
      <div class="fx-pc__ring" aria-hidden="true"></div>
      <img loading="lazy" class="fx-pc__product" data-product src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&amp;fit=crop&amp;w=520&amp;h=520&amp;q=80" alt="A polaroid camera on a white background" decoding="async" />
      <div class="fx-pc__shadow" aria-hidden="true"></div>
      <div class="fx-pc__sweep" aria-hidden="true"></div>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-pc__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">CUTOUT STAGE · MULTIPLY</span>
    <span class="fx-pc__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>TURN 0°</span>
  </div>

  <div class="absolute bottom-[30px] left-4 flex flex-col gap-px">
    <span class="fx-pc__brand font-mono text-[7px] tracking-[0.18em] text-[#06B6D4]">OBJECT 01</span>
    <span class="fx-pc__name text-[15px] font-semibold tracking-[-0.01em] text-[#F1F5F9]">INSTANT CAMERA</span>
    <span class="fx-pc__price font-mono text-[7px] tracking-[0.14em] text-[#5F6E7F]">ICE / 3200K</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">DRAG TO TURN · DOUBLE-CLICK TO RESET</p>
</div>
`;

const twCss = `
.fx-pc__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-pc__stage.is-drag{cursor:grabbing}
.fx-pc__world{transition:transform 0.6s cubic-bezier(0.16,1,0.3,1)}
.fx-pc__halo{position:absolute;left:-18%;right:-18%;top:-24%;bottom:-28%;border-radius:50%;background:radial-gradient(ellipse at 50% 44%,rgba(6,182,212,0.28),transparent 66%);filter:blur(18px);transform:translateZ(-40px)}
.fx-pc__plinth{position:absolute;inset:0;border-radius:26px;background:linear-gradient(165deg,#F4F8FB_0%,#DCE8F0_46%,#BFD3DF_100%);box-shadow:0 30px 60px rgba(0,0,0,0.55),inset 0 0 0 1px rgba(255,255,255,0.7),inset 0 -14px 30px rgba(120,160,180,0.35);transform:translateZ(0)}
.fx-pc__plinth::after{content:"";position:absolute;inset:14px;border-radius:18px;border:1px solid rgba(120,160,180,0.35)}
.fx-pc__ring{position:absolute;left:8%;right:8%;top:12%;bottom:12%;border-radius:50%;border:1px dashed rgba(6,182,212,0.5);transform:translateZ(26px)}
.fx-pc__product{position:absolute;left:50%;top:47%;width:78%;height:auto;transform:translate(-50%,-50%) translateZ(58px) rotateX(-54deg);mix-blend-mode:multiply;filter:contrast(1.04) saturate(0.98) drop-shadow(0 18px 18px rgba(30,60,80,0.35))}
.fx-pc__shadow{position:absolute;left:26%;right:26%;bottom:14%;height:12%;border-radius:50%;background:radial-gradient(ellipse at center,rgba(20,44,58,0.5),transparent 70%);filter:blur(6px);transform:translateZ(54px)}
.fx-pc__sweep{position:absolute;inset:0;border-radius:26px;pointer-events:none;overflow:hidden}
.fx-pc__sweep::before{content:"";position:absolute;top:-40%;bottom:-40%;width:38%;background:linear-gradient(100deg,transparent,rgba(255,255,255,0.75),transparent);animation:fx-pc-sweep 6s cubic-bezier(0.5,0,0.5,1) infinite;transform:skewX(-14deg)}
@keyframes fx-pc-sweep{0%{left:-46%}55%,100%{left:112%}}
@media (prefers-reduced-motion:reduce){.fx-pc__sweep::before{animation:none;left:-46%}.fx-pc__world{transition:none}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const world = root.querySelector('[data-world]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  let turn = 0;
  let drag = false;
  let sx = 0;
  let st = 0;

  function paint() {
    world.style.transform = 'rotateX(' + (54 - Math.abs(turn) * 0.06).toFixed(1) + 'deg) rotateZ(' + turn.toFixed(1) + 'deg)';
    read.textContent = 'TURN ' + Math.round(turn) + '°';
  }

  stage.addEventListener('pointerdown', (event) => {
    drag = true;
    sx = event.clientX;
    st = turn;
    stage.classList.add('is-drag');
    if (stage.setPointerCapture) {
      try { stage.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    }
  }, { signal });

  stage.addEventListener('pointermove', (event) => {
    if (!drag) return;
    turn = Math.max(-24, Math.min(24, st + (event.clientX - sx) * 0.14));
    paint();
  }, { signal });

  function end() {
    if (!drag) return;
    drag = false;
    stage.classList.remove('is-drag');
  }
  stage.addEventListener('pointerup', end, { signal });
  stage.addEventListener('pointercancel', end, { signal });

  stage.addEventListener('dblclick', () => { turn = 0; paint(); }, { signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') turn = Math.max(-24, turn - 3);
    else if (event.key === 'ArrowRight') turn = Math.min(24, turn + 3);
    else return;
    event.preventDefault();
    paint();
  }, { signal });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pc',
  componentName: 'ProductCutoutStage'
});

export const mount = component.mount;
export const code = component.code;
export default component;
