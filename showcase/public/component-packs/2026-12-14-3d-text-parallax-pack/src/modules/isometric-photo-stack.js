import { define } from '../_kit.js';

/* 20 — Isometric photo stack
   Three prints laid on one isometric plane. Each sits on a higher Z step,
   so the stack reads like a model on a table; EXPLODE lifts the plates
   apart without changing the camera. */

export const meta = {
  slug: 'isometric-photo-stack',
  name: 'Isometric photo stack',
  group: 'Cutout Heroes',
  blurb: 'Three prints on one isometric plane at three Z heights — a single button lifts them apart like a model on a table.',
  hint: 'press EXPLODE to lift the plates'
};

const html = `
<div class="fx-is" data-root>
  <div class="fx-is__grid" aria-hidden="true"></div>
  <div class="fx-is__stage">
    <div class="fx-is__iso" data-iso>
      <div class="fx-is__shadow" aria-hidden="true"></div>

      <figure class="fx-is__plate fx-is__plate--1" data-plate>
        <img loading="lazy" src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&amp;fit=crop&amp;w=520&amp;h=370&amp;q=74" alt="A glass facade in daylight" decoding="async" />
        <figcaption>L1 · FACADE</figcaption>
      </figure>

      <figure class="fx-is__plate fx-is__plate--2" data-plate>
        <img loading="lazy" src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&amp;fit=crop&amp;w=520&amp;h=370&amp;q=74" alt="Red desert rock" decoding="async" />
        <figcaption>L2 · DESERT</figcaption>
      </figure>

      <figure class="fx-is__plate fx-is__plate--3" data-plate>
        <img loading="lazy" src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&amp;fit=crop&amp;w=520&amp;h=370&amp;q=74" alt="Light through a forest" decoding="async" />
        <figcaption>L3 · FOREST</figcaption>
      </figure>
    </div>
  </div>

  <div class="fx-is__hud">
    <span class="fx-is__tag">ISOMETRIC STACK · 3 PLATES</span>
    <span class="fx-is__read" data-read>Z 0 · 34 · 68</span>
  </div>

  <div class="fx-is__controls">
    <button class="fx-is__btn" type="button" data-explode aria-pressed="false">EXPLODE</button>
    <span class="fx-is__note">one camera, three Z steps</span>
  </div>
  <p class="fx-is__hint">PRESS EXPLODE · PLATES LIFT WITHOUT MOVING THE CAMERA</p>
</div>
`;

const css = `
.fx-is{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(120% 110% at 50% 20%,#101C26 0%,#0D1117 52%,#060A0E 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-is *,.fx-is *::before,.fx-is *::after{box-sizing:border-box}
.fx-is__grid{position:absolute;inset:-20% -20% -30%;pointer-events:none;opacity:.45;
  background-image:
    repeating-linear-gradient(60deg,rgba(165,243,252,.1) 0 1px,transparent 1px 30px),
    repeating-linear-gradient(-60deg,rgba(165,243,252,.1) 0 1px,transparent 1px 30px);
  mask-image:radial-gradient(ellipse 55% 55% at 50% 55%,#000,transparent 74%)}
.fx-is__stage{position:absolute;inset:0;display:grid;place-items:center;perspective:1700px}
.fx-is__iso{position:relative;width:0;height:0;transform-style:preserve-3d;
  transform:rotateX(56deg) rotateZ(-42deg) translateZ(0);transition:transform .7s cubic-bezier(.16,1,.3,1)}
.fx-is__shadow{position:absolute;left:50%;top:50%;width:52cqw;height:34cqw;margin:-17cqw 0 0 -26cqw;border-radius:50%;
  background:radial-gradient(ellipse at center,rgba(0,0,0,.62),transparent 68%);filter:blur(10px);transform:translateZ(-6px)}
.fx-is__plate{position:absolute;left:50%;top:50%;margin:0;width:clamp(150px,40cqw,300px);aspect-ratio:1.35;
  border-radius:3px;overflow:hidden;background:#0B141C;border:1px solid rgba(241,245,249,.24);
  box-shadow:0 20px 40px rgba(0,0,0,.55);transform-style:preserve-3d;will-change:transform;
  transition:transform .7s cubic-bezier(.16,1,.3,1)}
.fx-is__plate img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(.8) contrast(1.06)}
.fx-is__plate::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(200deg,rgba(6,182,212,.16),transparent 42%,rgba(4,8,12,.6))}
.fx-is__plate figcaption{position:absolute;left:9px;bottom:7px;z-index:2;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.16em;color:#A5F3FC;text-shadow:0 1px 4px #000}
.fx-is__plate--1{transform:translate(-50%,-50%) translate3d(-16%,10%,0)}
.fx-is__plate--2{transform:translate(-50%,-50%) translate3d(0,0,34px)}
.fx-is__plate--3{transform:translate(-50%,-50%) translate3d(14%,-8%,68px)}
.fx-is[data-exploded="on"] .fx-is__plate--1{transform:translate(-50%,-50%) translate3d(-38%,26%,0)}
.fx-is[data-exploded="on"] .fx-is__plate--2{transform:translate(-50%,-50%) translate3d(0,0,96px)}
.fx-is[data-exploded="on"] .fx-is__plate--3{transform:translate(-50%,-50%) translate3d(34%,-20%,196px)}
.fx-is__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-is__tag,.fx-is__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-is__tag{color:#A5F3FC}
.fx-is__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-is__controls{position:absolute;left:16px;right:16px;bottom:30px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.fx-is__btn{appearance:none;border:1px solid #06B6D4;background:#06B6D4;color:#04171C;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;font-weight:600;padding:6px 11px;border-radius:2px;cursor:pointer;
  transition:background .2s,color .2s}
.fx-is__btn[aria-pressed="true"]{background:transparent;color:#A5F3FC}
.fx-is__btn:focus-visible{outline:2px solid #06B6D4;outline-offset:2px}
.fx-is__note{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.12em;color:#44515F}
.fx-is__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){.fx-is__iso,.fx-is__plate{transition:none}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="pointer-events-none absolute -inset-x-[20%] -top-[20%] bottom-[-30%] opacity-45 [background-image:repeating-linear-gradient(60deg,rgba(165,243,252,0.1)_0_1px,transparent_1px_30px),repeating-linear-gradient(-60deg,rgba(165,243,252,0.1)_0_1px,transparent_1px_30px)] [mask-image:radial-gradient(ellipse_55%_55%_at_50%_55%,#000,transparent_74%)]" aria-hidden="true"></div>

  <div class="absolute inset-0 grid place-items-center [perspective:1700px]">
    <div class="fx-is__iso relative h-0 w-0 [transform-style:preserve-3d] [transform:rotateX(56deg)_rotateZ(-42deg)_translateZ(0px)]" data-iso>
      <div class="fx-is__shadow" aria-hidden="true"></div>

      <figure class="fx-is__plate fx-is__plate--1" data-plate>
        <img loading="lazy" src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&amp;fit=crop&amp;w=520&amp;h=370&amp;q=74" alt="A glass facade in daylight" decoding="async" />
        <figcaption>L1 · FACADE</figcaption>
      </figure>

      <figure class="fx-is__plate fx-is__plate--2" data-plate>
        <img loading="lazy" src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&amp;fit=crop&amp;w=520&amp;h=370&amp;q=74" alt="Red desert rock" decoding="async" />
        <figcaption>L2 · DESERT</figcaption>
      </figure>

      <figure class="fx-is__plate fx-is__plate--3" data-plate>
        <img loading="lazy" src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&amp;fit=crop&amp;w=520&amp;h=370&amp;q=74" alt="Light through a forest" decoding="async" />
        <figcaption>L3 · FOREST</figcaption>
      </figure>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-is__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">ISOMETRIC STACK · 3 PLATES</span>
    <span class="fx-is__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>Z 0 · 34 · 68</span>
  </div>

  <div class="absolute inset-x-4 bottom-[30px] flex flex-wrap items-center gap-2.5">
    <button class="fx-is__btn" type="button" data-explode aria-pressed="false">EXPLODE</button>
    <span class="fx-is__note font-mono text-[7px] tracking-[0.12em] text-[#44515F]">one camera, three Z steps</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">PRESS EXPLODE · PLATES LIFT WITHOUT MOVING THE CAMERA</p>
</div>
`;

const twCss = `
.fx-is__iso{transition:transform 0.7s cubic-bezier(0.16,1,0.3,1)}
.fx-is__shadow{position:absolute;left:50%;top:50%;width:52cqw;height:34cqw;margin:-17cqw 0 0 -26cqw;border-radius:50%;background:radial-gradient(ellipse at center,rgba(0,0,0,0.62),transparent 68%);filter:blur(10px);transform:translateZ(-6px)}
.fx-is__plate{position:absolute;left:50%;top:50%;margin:0;width:clamp(150px,40cqw,300px);aspect-ratio:1.35;border-radius:3px;overflow:hidden;background:#0B141C;border:1px solid rgba(241,245,249,0.24);box-shadow:0 20px 40px rgba(0,0,0,0.55);transform-style:preserve-3d;will-change:transform;transition:transform 0.7s cubic-bezier(0.16,1,0.3,1)}
.fx-is__plate img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(0.8) contrast(1.06)}
.fx-is__plate::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(200deg,rgba(6,182,212,0.16),transparent_42%,rgba(4,8,12,0.6))}
.fx-is__plate figcaption{position:absolute;left:9px;bottom:7px;z-index:2;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.16em;color:#A5F3FC;text-shadow:0 1px 4px #000}
.fx-is__plate--1{transform:translate(-50%,-50%) translate3d(-16%,10%,0)}
.fx-is__plate--2{transform:translate(-50%,-50%) translate3d(0,0,34px)}
.fx-is__plate--3{transform:translate(-50%,-50%) translate3d(14%,-8%,68px)}
.fx-is[data-exploded="on"] .fx-is__plate--1{transform:translate(-50%,-50%) translate3d(-38%,26%,0)}
.fx-is[data-exploded="on"] .fx-is__plate--2{transform:translate(-50%,-50%) translate3d(0,0,96px)}
.fx-is[data-exploded="on"] .fx-is__plate--3{transform:translate(-50%,-50%) translate3d(34%,-20%,196px)}
.fx-is__btn{appearance:none;border:1px solid #06B6D4;background:#06B6D4;color:#04171C;font-family:ui-monospace,Menlo,monospace;font-size:8px;letter-spacing:0.16em;font-weight:600;padding:6px 11px;border-radius:2px;cursor:pointer}
.fx-is__btn[aria-pressed="true"]{background:transparent;color:#A5F3FC}
@media (prefers-reduced-motion:reduce){.fx-is__iso,.fx-is__plate{transition:none}}
`;

function setup(root) {
  const button = root.querySelector('[data-explode]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  let exploded = false;

  function paint() {
    root.dataset.exploded = exploded ? 'on' : 'off';
    button.setAttribute('aria-pressed', exploded ? 'true' : 'false');
    read.textContent = exploded ? 'Z 0 · 96 · 196' : 'Z 0 · 34 · 68';
  }

  button.addEventListener('click', () => { exploded = !exploded; paint(); }, { signal });
  root.querySelector('[data-iso]').addEventListener('dblclick', () => { exploded = false; paint(); }, { signal });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-is',
  componentName: 'IsometricPhotoStack'
});

export const mount = component.mount;
export const code = component.code;
export default component;
