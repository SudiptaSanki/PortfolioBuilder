import { define } from '../_kit.js';

/* 19 — Dappled canopy light
   A gobo of leaf shadow laid over a portrait: uneven blobs that drift on their
   own, with warm gaps between them. The pointer slides the whole canopy. */

export const meta = {
  slug: 'dappled-canopy-light',
  name: 'Dappled canopy light',
  group: 'Cinematic Lighting & Cutout Presets',
  blurb: 'A leaf-shadow gobo laid over a real portrait: uneven organic blobs that drift on their own with warm gaps between them, sliding as the pointer moves.',
  hint: 'move to slide the canopy'
};

const IMG = 'https://images.unsplash.com/photo-1771620955160-b7ab0740136d?auto=format&amp;fit=crop&amp;w=900&amp;h=620&q=80';

const leaves = Array.from({ length: 9 }, () => '<i class="fx-dc__leaf"></i>').join('');

const html = `
<div class="fx-dc" data-root>
  <div class="fx-dc__stage" data-stage tabindex="0" role="img" aria-label="A portrait under dappled light from a canopy, with leaf shadows drifting across the frame.">
    <img class="fx-dc__photo" loading="lazy" decoding="async" src="${IMG}" alt="A woman in a dark dress standing against a textured stone wall" />
    <span class="fx-dc__grade" aria-hidden="true"></span>
    <div class="fx-dc__canopy" data-canopy aria-hidden="true">${leaves}</div>
    <div class="fx-dc__gaps" aria-hidden="true">
      <span class="fx-dc__gap"></span>
      <span class="fx-dc__gap"></span>
      <span class="fx-dc__gap"></span>
      <span class="fx-dc__gap"></span>
    </div>
    <span class="fx-dc__warm" aria-hidden="true"></span>
    <div class="fx-dc__copy">
      <span class="fx-dc__kick">CANOPY · Gobo 04</span>
      <h3 class="fx-dc__title">Leaf<br />shadow</h3>
    </div>
  </div>

  <div class="fx-dc__hud">
    <span class="fx-dc__tag">GOBO · 9 LEAF</span>
    <span class="fx-dc__read" data-read>DRIFT 0</span>
  </div>
  <p class="fx-dc__hint">MOVE TO SLIDE THE CANOPY · ARROWS</p>
</div>
`;

const css = `
.fx-dc{position:relative;width:100%;height:100%;overflow:hidden;background:#07090C;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-dc *,.fx-dc *::before,.fx-dc *::after{box-sizing:border-box}
.fx-dc__stage{position:absolute;inset:0;overflow:hidden;isolation:isolate;outline:none;cursor:ew-resize;touch-action:pan-y}
.fx-dc__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-dc__photo{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;
  object-position:50% 32%;filter:saturate(.86) contrast(1.05) brightness(.98)}
.fx-dc__grade{position:absolute;inset:0;
  background:radial-gradient(72% 66% at 42% 34%,rgba(255,246,214,.1),rgba(6,9,12,.34) 62%,rgba(3,5,8,.86) 100%)}
.fx-dc__canopy{position:absolute;inset:-16%;will-change:transform}
.fx-dc__leaf{position:absolute;display:block;background:rgba(4,7,10,.82);mix-blend-mode:multiply;
  filter:blur(5px);border-radius:60% 40% 55% 45%/45% 60% 40% 55%;animation:fx-dc-sway 13s ease-in-out infinite}
.fx-dc__leaf:nth-child(1){left:4%;top:2%;width:34%;height:30%}
.fx-dc__leaf:nth-child(2){left:30%;top:-4%;width:26%;height:24%;animation-delay:-3s}
.fx-dc__leaf:nth-child(3){left:56%;top:4%;width:38%;height:26%;animation-delay:-6s}
.fx-dc__leaf:nth-child(4){left:-2%;top:32%;width:24%;height:30%;animation-delay:-9s}
.fx-dc__leaf:nth-child(5){left:22%;top:38%;width:32%;height:22%;animation-delay:-1.5s}
.fx-dc__leaf:nth-child(6){left:62%;top:34%;width:30%;height:34%;animation-delay:-4.5s}
.fx-dc__leaf:nth-child(7){left:12%;top:66%;width:36%;height:28%;animation-delay:-7.5s}
.fx-dc__leaf:nth-child(8){left:46%;top:70%;width:28%;height:24%;animation-delay:-11s}
.fx-dc__leaf:nth-child(9){left:74%;top:64%;width:26%;height:30%;animation-delay:-2.5s}
@keyframes fx-dc-sway{
  0%,100%{transform:translate3d(0,0,0) rotate(0deg) scale(1)}
  33%{transform:translate3d(2.4%,-1.6%,0) rotate(6deg) scale(1.05)}
  66%{transform:translate3d(-1.8%,2.2%,0) rotate(-5deg) scale(.97)}
}
.fx-dc__gaps{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:.65}
.fx-dc__gap{position:absolute;display:block;background:radial-gradient(circle,rgba(255,244,206,.55),transparent 68%);
  filter:blur(10px);border-radius:50%}
.fx-dc__gap:nth-child(1){left:36%;top:16%;width:16%;height:14%}
.fx-dc__gap:nth-child(2){left:64%;top:40%;width:12%;height:11%}
.fx-dc__gap:nth-child(3){left:18%;top:52%;width:14%;height:12%}
.fx-dc__gap:nth-child(4){left:52%;top:74%;width:10%;height:9%}
.fx-dc__warm{position:absolute;inset:0;pointer-events:none;mix-blend-mode:soft-light;
  background:linear-gradient(150deg,rgba(255,214,150,.5),rgba(120,140,110,.2) 52%,transparent 100%)}
.fx-dc__copy{position:absolute;left:18px;bottom:44px}
.fx-dc__kick{display:block;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.2em;color:#D9E8B8}
.fx-dc__title{margin:6px 0 0;font-size:clamp(20px,5.4cqw,34px);font-weight:600;line-height:.9;letter-spacing:-.035em;
  color:#F6F9EF;text-shadow:0 2px 22px rgba(4,8,4,.85)}
.fx-dc__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-dc__tag,.fx-dc__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-dc__tag{color:#D9E8B8}
.fx-dc__read{color:#EAF3C9;font-variant-numeric:tabular-nums}
.fx-dc__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:6}
@media (prefers-reduced-motion:reduce){.fx-dc__leaf{animation:none}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#07090C] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-dc__stage absolute inset-0 cursor-ew-resize overflow-hidden outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="A portrait under dappled light from a canopy, with leaf shadows drifting across the frame.">
    <img class="fx-dc__photo absolute inset-0 block h-full w-full object-cover" loading="lazy" decoding="async" src="${IMG}" alt="A woman in a dark dress standing against a textured stone wall" />
    <span class="fx-dc__grade absolute inset-0" aria-hidden="true"></span>
    <div class="fx-dc__canopy absolute -inset-[16%]" data-canopy aria-hidden="true">${leaves}</div>
    <div class="fx-dc__gaps absolute inset-0 opacity-65 mix-blend-screen" aria-hidden="true">
      <span class="fx-dc__gap"></span>
      <span class="fx-dc__gap"></span>
      <span class="fx-dc__gap"></span>
      <span class="fx-dc__gap"></span>
    </div>
    <span class="fx-dc__warm absolute inset-0 mix-blend-soft-light" aria-hidden="true"></span>
    <div class="fx-dc__copy absolute bottom-11 left-4.5">
      <span class="fx-dc__kick">CANOPY · Gobo 04</span>
      <h3 class="fx-dc__title">Leaf<br />shadow</h3>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-dc__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#D9E8B8]">GOBO · 9 LEAF</span>
    <span class="fx-dc__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#EAF3C9]" data-read>DRIFT 0</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">MOVE TO SLIDE THE CANOPY · ARROWS</p>
</div>
`;

const twCss = `
.fx-dc__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-dc__photo{object-position:50% 32%;filter:saturate(0.86) contrast(1.05) brightness(0.98)}
.fx-dc__grade{background:radial-gradient(72%_66%_at_42%_34%,rgba(255,246,214,0.1),rgba(6,9,12,0.34)_62%,rgba(3,5,8,0.86)_100%)}
.fx-dc__canopy{will-change:transform}
.fx-dc__leaf{position:absolute;display:block;background:rgba(4,7,10,0.82);filter:blur(5px);border-radius:60%_40%_55%_45%/45%_60%_40%_55%;animation:fx-dc-sway 13s ease-in-out infinite}
.fx-dc__leaf:nth-child(1){left:4%;top:2%;width:34%;height:30%}
.fx-dc__leaf:nth-child(2){left:30%;top:-4%;width:26%;height:24%;animation-delay:-3s}
.fx-dc__leaf:nth-child(3){left:56%;top:4%;width:38%;height:26%;animation-delay:-6s}
.fx-dc__leaf:nth-child(4){left:-2%;top:32%;width:24%;height:30%;animation-delay:-9s}
.fx-dc__leaf:nth-child(5){left:22%;top:38%;width:32%;height:22%;animation-delay:-1.5s}
.fx-dc__leaf:nth-child(6){left:62%;top:34%;width:30%;height:34%;animation-delay:-4.5s}
.fx-dc__leaf:nth-child(7){left:12%;top:66%;width:36%;height:28%;animation-delay:-7.5s}
.fx-dc__leaf:nth-child(8){left:46%;top:70%;width:28%;height:24%;animation-delay:-11s}
.fx-dc__leaf:nth-child(9){left:74%;top:64%;width:26%;height:30%;animation-delay:-2.5s}
@keyframes fx-dc-sway{0%,100%{transform:translate3d(0,0,0)_rotate(0deg)_scale(1)}33%{transform:translate3d(2.4%,-1.6%,0)_rotate(6deg)_scale(1.05)}66%{transform:translate3d(-1.8%,2.2%,0)_rotate(-5deg)_scale(0.97)}}
.fx-dc__gap{position:absolute;display:block;background:radial-gradient(circle,rgba(255,244,206,0.55),transparent_68%);filter:blur(10px);border-radius:50%}
.fx-dc__gap:nth-child(1){left:36%;top:16%;width:16%;height:14%}
.fx-dc__gap:nth-child(2){left:64%;top:40%;width:12%;height:11%}
.fx-dc__gap:nth-child(3){left:18%;top:52%;width:14%;height:12%}
.fx-dc__gap:nth-child(4){left:52%;top:74%;width:10%;height:9%}
.fx-dc__warm{background:linear-gradient(150deg,rgba(255,214,150,0.5),rgba(120,140,110,0.2)_52%,transparent_100%)}
.fx-dc__kick{display:block;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.2em;color:#D9E8B8}
.fx-dc__title{margin:6px 0 0;font-size:clamp(20px,5.4cqw,34px);font-weight:600;line-height:0.9;letter-spacing:-0.035em;color:#F6F9EF;text-shadow:0_2px_22px_rgba(4,8,4,0.85)}
@media (prefers-reduced-motion:reduce){.fx-dc__leaf{animation:none}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const canopy = root.querySelector('[data-canopy]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;

  let x = 0;
  let y = 0;
  let gx = 0;
  let gy = 0;
  let raf = 0;

  function paint() {
    canopy.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
    read.textContent = 'DRIFT ' + Math.round(x) + ' · ' + Math.round(y);
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    gx = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 46;
    gy = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 36;
  }, { signal });
  stage.addEventListener('pointerleave', () => { gx = 0; gy = 0; }, { signal });

  stage.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 14 : 5;
    let used = true;
    if (event.key === 'ArrowRight') gx += step;
    else if (event.key === 'ArrowLeft') gx -= step;
    else if (event.key === 'ArrowDown') gy += step;
    else if (event.key === 'ArrowUp') gy -= step;
    else used = false;
    if (!used) return;
    event.preventDefault();
  }, { signal });

  function tick() {
    x += (gx - x) * 0.06;
    y += (gy - y) * 0.06;
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  paint();
  raf = window.requestAnimationFrame(tick);
  ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dc',
  componentName: 'DappledCanopy'
});

export const mount = component.mount;
export const code = component.code;
export default component;
