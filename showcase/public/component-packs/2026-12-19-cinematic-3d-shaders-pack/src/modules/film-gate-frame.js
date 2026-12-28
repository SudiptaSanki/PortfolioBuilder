import { define } from '../_kit.js';

/* 02 — Film-gate 2.39:1 frame
   A scope-ratio film gate cut into a black matte. Four real frames sit on
   one plate; Next / Prev, clicking the gate or arrow keys advance the
   pull-down with a short shutter blink, and the frame counter follows. */

export const meta = {
  slug: 'film-gate-frame',
  name: 'Film-gate 2.39:1 frame',
  group: '4-Plane Depth & Cutout Stages',
  blurb: 'A 2.39:1 scope gate cut into a black matte over four real film frames. Advance with the gate buttons, a click or arrow keys — the shutter blinks and the frame counter and slate follow.',
  hint: 'click gate or use ← → to step frames'
};

const F1 = 'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1200&amp;h=502&amp;fit=crop&amp;fm=jpg';
const F2 = 'https://images.pexels.com/photos/11117071/pexels-photo-11117071.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1200&amp;h=502&amp;fit=crop&amp;fm=jpg';
const F3 = 'https://images.pexels.com/photos/3225517/pexels-photo-3225517.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1200&amp;h=502&amp;fit=crop&amp;fm=jpg';
const F4 = 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1200&amp;h=502&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-fg" data-root>
  <span class="fx-fg__perf fx-fg__perf--top" aria-hidden="true"></span>
  <span class="fx-fg__perf fx-fg__perf--bottom" aria-hidden="true"></span>

  <div class="fx-fg__gate" data-gate tabindex="0" role="button" aria-label="Film frame — click to advance to the next frame">
    <figure class="fx-fg__frame is-on" data-frame="0"><img src="${F1}" alt="The Matterhorn rising above cloud" loading="lazy" decoding="async" /></figure>
    <figure class="fx-fg__frame" data-frame="1"><img src="${F2}" alt="The Hong Kong waterfront at dusk" loading="lazy" decoding="async" /></figure>
    <figure class="fx-fg__frame" data-frame="2"><img src="${F3}" alt="A river running through an autumn canyon" loading="lazy" decoding="async" /></figure>
    <figure class="fx-fg__frame" data-frame="3"><img src="${F4}" alt="Tents pitched on a meadow at sunrise" loading="lazy" decoding="async" /></figure>
    <span class="fx-fg__sheen" aria-hidden="true"></span>
    <span class="fx-fg__shutter" data-shutter aria-hidden="true"></span>
    <span class="fx-fg__marks" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
    <span class="fx-fg__scope" aria-hidden="true"><b>2.39:1</b> SCOPE · 40MM</span>
  </div>

  <div class="fx-fg__hud">
    <span class="fx-fg__tag"><i aria-hidden="true"></i>FILM GATE · 24 FPS</span>
    <span class="fx-fg__read" data-read>FRAME 01 / 04 · ASCENT</span>
  </div>

  <div class="fx-fg__ctrl">
    <button class="fx-fg__btn" type="button" data-prev aria-label="Previous frame">◀ Prev</button>
    <span class="fx-fg__dots" data-dots aria-hidden="true"><i class="is-on"></i><i></i><i></i><i></i></span>
    <button class="fx-fg__btn" type="button" data-next aria-label="Next frame">Next ▶</button>
  </div>

  <p class="fx-fg__hint">CLICK THE GATE OR PRESS ← → TO PULL THE NEXT FRAME</p>
</div>
`;

const css = `
.fx-fg{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#07060A;color:#F5F0E6;font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-fg,.fx-fg *,.fx-fg *::before,.fx-fg *::after{box-sizing:border-box}
.fx-fg__perf{position:absolute;left:0;right:0;height:14px;pointer-events:none;
  background:repeating-linear-gradient(90deg,transparent 0 14px,rgba(245,240,230,.1) 14px 30px,transparent 30px 44px);
  opacity:.8}
.fx-fg__perf--top{top:0;border-bottom:1px solid rgba(245,240,230,.12)}
.fx-fg__perf--bottom{bottom:0;border-top:1px solid rgba(245,240,230,.12)}
.fx-fg__gate{position:absolute;left:5.5%;right:5.5%;top:50%;aspect-ratio:2.39/1;transform:translateY(-54%);
  overflow:hidden;border:1px solid rgba(245,240,230,.28);border-radius:2px;cursor:pointer;outline:none;
  box-shadow:0 0 0 8px rgba(5,4,7,.9),0 0 0 9px rgba(245,240,230,.09),0 26px 50px rgba(0,0,0,.65);
  transition:transform .36s cubic-bezier(.22,1,.36,1),border-color .3s,box-shadow .3s}
.fx-fg__gate:hover{transform:translateY(-54%) scale(1.015);border-color:#F4B860;
  box-shadow:0 0 0 8px rgba(5,4,7,.9),0 0 0 9px rgba(244,184,96,.36),0 30px 56px rgba(0,0,0,.7)}
.fx-fg__gate:focus-visible{box-shadow:0 0 0 8px rgba(5,4,7,.9),0 0 0 10px #6FE3F2,0 30px 56px rgba(0,0,0,.7)}
.fx-fg__frame{position:absolute;inset:0;margin:0;opacity:0;transform:scale(1.05);
  transition:opacity .52s ease,transform 1.4s cubic-bezier(.22,1,.36,1)}
.fx-fg__frame.is-on{opacity:1;transform:scale(1)}
.fx-fg__frame img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(1.06) contrast(1.06)}
.fx-fg__sheen{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(112deg,rgba(255,255,255,.12),transparent 24%,transparent 76%,rgba(0,0,0,.28)),
    radial-gradient(110% 90% at 50% 50%,transparent 58%,rgba(5,4,7,.5) 100%),
    repeating-linear-gradient(0deg,rgba(245,240,230,.03) 0 1px,transparent 1px 3px)}
.fx-fg__shutter{position:absolute;inset:0;background:#050407;opacity:0;pointer-events:none}
.fx-fg__shutter.is-blink{animation:fx-fg-blink .34s ease-out}
.fx-fg__marks{position:absolute;inset:9px;pointer-events:none}
.fx-fg__marks i{position:absolute;width:11px;height:11px;border:1px solid rgba(245,240,230,.62)}
.fx-fg__marks i:nth-child(1){left:0;top:0;border-right:0;border-bottom:0}
.fx-fg__marks i:nth-child(2){right:0;top:0;border-left:0;border-bottom:0}
.fx-fg__marks i:nth-child(3){left:0;bottom:0;border-right:0;border-top:0}
.fx-fg__marks i:nth-child(4){right:0;bottom:0;border-left:0;border-top:0}
.fx-fg__scope{position:absolute;right:20px;bottom:16px;padding:3px 6px 2px;border-radius:2px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.1em;color:#F5F0E6;
  background:rgba(10,9,12,.55);border:1px solid rgba(245,240,230,.22)}
.fx-fg__scope b{color:#F4B860;font-weight:400}
.fx-fg__hud{position:absolute;left:14px;right:14px;top:20px;display:flex;align-items:center;gap:8px;z-index:3;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-fg__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.66);border:1px solid rgba(245,240,230,.2);color:#F5F0E6}
.fx-fg__tag i{width:5px;height:5px;border-radius:50%;background:#FB7185;box-shadow:0 0 7px #FB7185}
.fx-fg__read{margin-left:auto;color:#F4B860}
.fx-fg__ctrl{position:absolute;left:14px;right:14px;bottom:22px;display:flex;align-items:center;justify-content:center;gap:14px;z-index:3}
.fx-fg__btn{appearance:none;cursor:pointer;padding:6px 11px 6px;border-radius:2px;
  background:rgba(18,16,21,.86);border:1px solid rgba(245,240,230,.22);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-fg__btn:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.1);transform:translateY(-1px)}
.fx-fg__btn:active{transform:translateY(0) scale(.97)}
.fx-fg__dots{display:inline-flex;gap:5px}
.fx-fg__dots i{width:14px;height:2px;background:rgba(245,240,230,.22);transition:background .3s,width .3s}
.fx-fg__dots i.is-on{background:#F4B860;width:22px}
.fx-fg__hint{position:absolute;left:0;right:0;bottom:7px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.5)}
@keyframes fx-fg-blink{0%{opacity:.92}55%{opacity:0}100%{opacity:0}}
@container (max-width:460px){
  .fx-fg__hint{display:none}
  .fx-fg__scope{display:none}
  .fx-fg__ctrl{bottom:18px}
}
@media (prefers-reduced-motion: reduce){
  .fx-fg__shutter.is-blink{animation:none}
  .fx-fg__frame{transition:opacity .2s linear;transform:none}
}
`;

const twHtml = `
<div class="fx-fg relative h-full w-full overflow-hidden bg-[#07060A] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-x-0 top-0 h-3.5 border-b border-white/10 bg-[repeating-linear-gradient(90deg,transparent_0_14px,rgba(245,240,230,0.1)_14px_30px,transparent_30px_44px)]" aria-hidden="true"></span>
  <span class="pointer-events-none absolute inset-x-0 bottom-0 h-3.5 border-t border-white/10 bg-[repeating-linear-gradient(90deg,transparent_0_14px,rgba(245,240,230,0.1)_14px_30px,transparent_30px_44px)]" aria-hidden="true"></span>

  <div class="fx-fg__gate absolute left-[5.5%] right-[5.5%] top-1/2 aspect-[2.39/1] -translate-y-[54%] cursor-pointer overflow-hidden rounded-sm border border-white/25 outline-none" data-gate tabindex="0" role="button" aria-label="Film frame — click to advance to the next frame">
    <figure class="fx-fg__frame is-on absolute inset-0 m-0" data-frame="0"><img class="block size-full object-cover contrast-[1.06] saturate-[1.06]" src="${F1}" alt="The Matterhorn rising above cloud" loading="lazy" decoding="async" /></figure>
    <figure class="fx-fg__frame absolute inset-0 m-0" data-frame="1"><img class="block size-full object-cover contrast-[1.06] saturate-[1.06]" src="${F2}" alt="The Hong Kong waterfront at dusk" loading="lazy" decoding="async" /></figure>
    <figure class="fx-fg__frame absolute inset-0 m-0" data-frame="2"><img class="block size-full object-cover contrast-[1.06] saturate-[1.06]" src="${F3}" alt="A river running through an autumn canyon" loading="lazy" decoding="async" /></figure>
    <figure class="fx-fg__frame absolute inset-0 m-0" data-frame="3"><img class="block size-full object-cover contrast-[1.06] saturate-[1.06]" src="${F4}" alt="Tents pitched on a meadow at sunrise" loading="lazy" decoding="async" /></figure>
    <span class="pointer-events-none absolute inset-0 bg-[linear-gradient(112deg,rgba(255,255,255,0.12),transparent_24%,transparent_76%,rgba(0,0,0,0.28)),radial-gradient(110%_90%_at_50%_50%,transparent_58%,rgba(5,4,7,0.5)_100%)]" aria-hidden="true"></span>
    <span class="fx-fg__shutter absolute inset-0 bg-[#050407] opacity-0" data-shutter aria-hidden="true"></span>
    <span class="pointer-events-none absolute bottom-4 right-5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.55)] px-1.5 pb-0.5 pt-[3px] font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.1em]"><b class="font-normal text-[#F4B860]">2.39:1</b> SCOPE · 40MM</span>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-5 z-[3] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.66)] px-2 pb-[3px] pt-1"><i class="size-[5px] rounded-full bg-[#FB7185] shadow-[0_0_7px_#FB7185]" aria-hidden="true"></i>FILM GATE · 24 FPS</span>
    <span class="ml-auto text-[#F4B860]" data-read>FRAME 01 / 04 · ASCENT</span>
  </div>

  <div class="absolute inset-x-3.5 bottom-[22px] z-[3] flex items-center justify-center gap-3.5">
    <button class="fx-fg__btn cursor-pointer rounded-sm border border-white/20 bg-[rgba(18,16,21,0.86)] px-2.5 py-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]" type="button" data-prev aria-label="Previous frame">◀ Prev</button>
    <span class="fx-fg__dots inline-flex gap-[5px]" data-dots aria-hidden="true"><i class="is-on inline-block h-0.5 w-5 bg-[#F4B860]"></i><i class="inline-block h-0.5 w-3.5 bg-white/20"></i><i class="inline-block h-0.5 w-3.5 bg-white/20"></i><i class="inline-block h-0.5 w-3.5 bg-white/20"></i></span>
    <button class="fx-fg__btn cursor-pointer rounded-sm border border-white/20 bg-[rgba(18,16,21,0.86)] px-2.5 py-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]" type="button" data-next aria-label="Next frame">Next ▶</button>
  </div>

  <p class="absolute inset-x-0 bottom-[7px] m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/50">CLICK THE GATE OR PRESS ← → TO PULL THE NEXT FRAME</p>
</div>
`;

const twCss = `
.fx-fg__gate{box-shadow:0_0_0_8px_rgba(5,4,7,0.9),0_0_0_9px_rgba(245,240,230,0.09),0_26px_50px_rgba(0,0,0,0.65);transition:transform_0.36s_cubic-bezier(0.22,1,0.36,1),border-color_0.3s,box-shadow_0.3s}
.fx-fg__gate:hover{transform:translateY(-54%)_scale(1.015);border-color:#F4B860;box-shadow:0_0_0_8px_rgba(5,4,7,0.9),0_0_0_9px_rgba(244,184,96,0.36),0_30px_56px_rgba(0,0,0,0.7)}
.fx-fg__gate:focus-visible{box-shadow:0_0_0_8px_rgba(5,4,7,0.9),0_0_0_10px_#6FE3F2,0_30px_56px_rgba(0,0,0,0.7)}
.fx-fg__frame{opacity:0;transform:scale(1.05);transition:opacity_0.52s_ease,transform_1.4s_cubic-bezier(0.22,1,0.36,1)}
.fx-fg__frame.is-on{opacity:1;transform:scale(1)}
.fx-fg__shutter.is-blink{animation:fx-fg-blink_0.34s_ease-out}
.fx-fg__btn{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-fg__btn:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.1);transform:translateY(-1px)}
@keyframes fx-fg-blink{0%{opacity:0.92}55%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.fx-fg__shutter.is-blink{animation:none}.fx-fg__frame{transition:opacity_0.2s_linear;transform:none}}
`;

function setup(root) {
  const gate = root.querySelector('[data-gate]');
  const frames = Array.from(root.querySelectorAll('[data-frame]'));
  const dots = Array.from(root.querySelectorAll('[data-dots] i'));
  const shutter = root.querySelector('[data-shutter]');
  const read = root.querySelector('[data-read]');
  const prev = root.querySelector('[data-prev]');
  const next = root.querySelector('[data-next]');
  const names = ['ASCENT', 'HARBOR', 'RIVER', 'CAMP'];
  let index = 0;

  function paint() {
    frames.forEach((frame, i) => frame.classList.toggle('is-on', i === index));
    dots.forEach((dot, i) => dot.classList.toggle('is-on', i === index));
    read.textContent = 'FRAME 0' + (index + 1) + ' / 04 · ' + names[index];
    shutter.classList.remove('is-blink');
    void shutter.offsetWidth;
    shutter.classList.add('is-blink');
  }

  function step(delta) {
    index = (index + delta + frames.length) % frames.length;
    paint();
  }

  function onGateClick() { step(1); }
  function onPrev() { step(-1); }
  function onNext() { step(1); }
  function onKey(event) {
    if (event.key === 'ArrowLeft') { step(-1); event.preventDefault(); }
    else if (event.key === 'ArrowRight' || event.key === 'Enter' || event.key === ' ') { step(1); event.preventDefault(); }
  }

  gate.addEventListener('click', onGateClick);
  gate.addEventListener('keydown', onKey);
  prev.addEventListener('click', onPrev);
  next.addEventListener('click', onNext);

  paint();
  return () => {
    gate.removeEventListener('click', onGateClick);
    gate.removeEventListener('keydown', onKey);
    prev.removeEventListener('click', onPrev);
    next.removeEventListener('click', onNext);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-fg',
  componentName: 'FilmGateFrame'
});

export const mount = component.mount;
export const code = component.code;
export default component;
