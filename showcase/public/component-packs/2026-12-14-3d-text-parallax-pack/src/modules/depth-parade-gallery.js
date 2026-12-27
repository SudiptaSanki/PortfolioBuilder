import { define } from '../_kit.js';

/* 18 — Depth-parade gallery
   Five prints on one perspective track: the active card sits at Z zero,
   its neighbours step back and turn away. Drag, wheel or arrow through the
   parade; it snaps to the nearest print on release. */

export const meta = {
  slug: 'depth-parade-gallery',
  name: 'Depth-parade gallery',
  group: 'Photo Depth',
  blurb: 'Five prints on a perspective track — neighbours step back and turn away from the active card, with drag, wheel and arrow navigation that snaps.',
  hint: 'drag the parade sideways'
};

const CARDS = [
  { n: '01', label: 'RIDGE', src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&amp;fit=crop&amp;w=420&amp;h=530&amp;q=74' },
  { n: '02', label: 'DUNES', src: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&amp;fit=crop&amp;w=420&amp;h=530&amp;q=74' },
  { n: '03', label: 'CITY', src: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&amp;fit=crop&amp;w=420&amp;h=530&amp;q=74' },
  { n: '04', label: 'TIMBER', src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&amp;fit=crop&amp;w=420&amp;h=530&amp;q=74' },
  { n: '05', label: 'NIGHT', src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&amp;fit=crop&amp;w=420&amp;h=530&amp;q=74' }
];

const cards = CARDS.map((card) =>
  `      <figure class="fx-dp__card" data-card>
        <img loading="lazy" src="${card.src}" alt="${card.label} print" decoding="async" />
        <figcaption><b>${card.n}</b>${card.label}</figcaption>
      </figure>`
).join('\n');

const html = `
<div class="fx-dp" data-root>
  <div class="fx-dp__floor" aria-hidden="true"></div>
  <div class="fx-dp__stage" data-stage tabindex="0" role="img" aria-label="Depth-parade gallery of five photographic prints">
    <div class="fx-dp__scene" data-scene>
${cards}
    </div>
  </div>

  <div class="fx-dp__hud">
    <span class="fx-dp__tag">DEPTH PARADE · 5 PRINTS</span>
    <span class="fx-dp__read" data-read>01 / 05</span>
  </div>

  <div class="fx-dp__nav">
    <button class="fx-dp__btn" type="button" data-prev aria-label="Previous print">←</button>
    <div class="fx-dp__ticks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    <button class="fx-dp__btn" type="button" data-next aria-label="Next print">→</button>
  </div>
  <p class="fx-dp__hint">DRAG OR SCROLL SIDEWAYS · ARROWS · RELEASE TO SNAP</p>
</div>
`;

const css = `
.fx-dp{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(120% 110% at 50% 30%,#101A24 0%,#0D1117 52%,#070B10 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-dp *,.fx-dp *::before,.fx-dp *::after{box-sizing:border-box}
.fx-dp__floor{position:absolute;left:0;right:0;bottom:0;height:34%;pointer-events:none;
  background:linear-gradient(to top,rgba(6,182,212,.1),transparent);
  mask-image:linear-gradient(to top,#000,transparent)}
.fx-dp__stage{position:absolute;inset:0;outline:none;cursor:grab;touch-action:pan-y;overflow:hidden;
  perspective:1200px;perspective-origin:50% 46%}
.fx-dp__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-dp__stage.is-drag{cursor:grabbing}
.fx-dp__scene{position:absolute;left:50%;top:46%;width:0;height:0;transform-style:preserve-3d}
.fx-dp__card{position:absolute;left:0;top:0;margin:0;width:clamp(122px,28cqw,206px);aspect-ratio:3/3.9;
  border-radius:4px;overflow:hidden;background:#0B141C;border:1px solid rgba(241,245,249,.22);
  box-shadow:0 24px 44px rgba(0,0,0,.6);transform-style:preserve-3d;will-change:transform}
.fx-dp__card img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(.82) contrast(1.06)}
.fx-dp__card::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,transparent 46%,rgba(4,8,12,.86))}
.fx-dp__card figcaption{position:absolute;left:10px;bottom:9px;right:10px;z-index:2;display:flex;align-items:baseline;gap:6px;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.16em;color:#DCEBF2}
.fx-dp__card figcaption b{color:#06B6D4;font-weight:400}
.fx-dp__card.is-active{border-color:rgba(6,182,212,.7);box-shadow:0 30px 60px rgba(0,0,0,.7),0 0 0 1px rgba(6,182,212,.35)}
.fx-dp__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none;z-index:4}
.fx-dp__tag,.fx-dp__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-dp__tag{color:#A5F3FC}
.fx-dp__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-dp__nav{position:absolute;left:16px;right:16px;bottom:28px;z-index:4;display:flex;align-items:center;justify-content:center;gap:10px}
.fx-dp__btn{appearance:none;border:1px solid rgba(241,245,249,.22);background:rgba(8,13,19,.7);color:#93A3B5;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:10px;padding:4px 10px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s}
.fx-dp__btn:hover{color:#F1F5F9;border-color:rgba(6,182,212,.55)}
.fx-dp__btn:focus-visible{outline:2px solid #06B6D4;outline-offset:2px}
.fx-dp__ticks{display:flex;gap:5px}
.fx-dp__ticks i{display:block;width:14px;height:1px;background:rgba(241,245,249,.24);transition:background .25s,width .25s}
.fx-dp__ticks i.is-on{background:#06B6D4;width:22px}
.fx-dp__hint{position:absolute;left:16px;right:16px;bottom:11px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-[linear-gradient(to_top,rgba(6,182,212,0.1),transparent)] [mask-image:linear-gradient(to_top,#000,transparent)]" aria-hidden="true"></div>

  <div class="absolute inset-0 cursor-grab overflow-hidden outline-none [perspective:1200px] [perspective-origin:50%_46%] [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Depth-parade gallery of five photographic prints">
    <div class="fx-dp__scene absolute left-1/2 top-[46%] h-0 w-0 [transform-style:preserve-3d]" data-scene>
${cards}
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[4] flex items-baseline justify-between gap-2.5">
    <span class="fx-dp__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">DEPTH PARADE · 5 PRINTS</span>
    <span class="fx-dp__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>01 / 05</span>
  </div>

  <div class="absolute inset-x-4 bottom-7 z-[4] flex items-center justify-center gap-2.5">
    <button class="fx-dp__btn" type="button" data-prev aria-label="Previous print">←</button>
    <div class="fx-dp__ticks flex gap-[5px]" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    <button class="fx-dp__btn" type="button" data-next aria-label="Next print">→</button>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-2.5 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">DRAG OR SCROLL SIDEWAYS · ARROWS · RELEASE TO SNAP</p>
</div>
`;

const twCss = `
.fx-dp__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-dp__stage.is-drag{cursor:grabbing}
.fx-dp__card{position:absolute;left:0;top:0;margin:0;width:clamp(122px,28cqw,206px);aspect-ratio:3/3.9;border-radius:4px;overflow:hidden;background:#0B141C;border:1px solid rgba(241,245,249,0.22);box-shadow:0 24px 44px rgba(0,0,0,0.6);transform-style:preserve-3d;will-change:transform}
.fx-dp__card img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(0.82) contrast(1.06)}
.fx-dp__card::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,transparent_46%,rgba(4,8,12,0.86))}
.fx-dp__card figcaption{position:absolute;left:10px;bottom:9px;right:10px;z-index:2;display:flex;align-items:baseline;gap:6px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.16em;color:#DCEBF2}
.fx-dp__card figcaption b{color:#06B6D4;font-weight:400}
.fx-dp__card.is-active{border-color:rgba(6,182,212,0.7);box-shadow:0 30px 60px rgba(0,0,0,0.7),0 0 0 1px rgba(6,182,212,0.35)}
.fx-dp__btn{appearance:none;border:1px solid rgba(241,245,249,0.22);background:rgba(8,13,19,0.7);color:#93A3B5;font-family:ui-monospace,Menlo,monospace;font-size:10px;padding:4px 10px;border-radius:2px;cursor:pointer}
.fx-dp__ticks i{display:block;width:14px;height:1px;background:rgba(241,245,249,0.24);transition:background 0.25s,width 0.25s}
.fx-dp__ticks i.is-on{background:#06B6D4;width:22px}
`;

function setup(root) {
  const CARDS = [{ n: '01' }, { n: '02' }, { n: '03' }, { n: '04' }, { n: '05' }];
  const stage = root.querySelector('[data-stage]');
  const cards = Array.from(root.querySelectorAll('[data-card]'));
  const ticks = Array.from(root.querySelectorAll('.fx-dp__ticks i'));
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  let pos = 0;
  let drag = false;
  let sx = 0;
  let startPos = 0;
  let raf = 0;

  function paint() {
    const step = Math.min(150, stage.getBoundingClientRect().width * 0.235);
    cards.forEach((card, i) => {
      const d = i - pos;
      const abs = Math.abs(d);
      const x = d * step;
      const z = -abs * 78;
      const ry = d * -11;
      const scale = 1 - Math.min(0.22, abs * 0.06);
      const opacity = abs > 2.6 ? 0.28 : 1 - Math.min(0.5, abs * 0.14);
      card.style.transform = 'translate(-50%,-50%) translate3d(' + x.toFixed(1) + 'px,' + (abs * 6).toFixed(1) + 'px,' + z.toFixed(1) + 'px) rotateY(' + ry.toFixed(1) + 'deg) scale(' + scale.toFixed(3) + ')';
      card.style.opacity = String(opacity);
      card.style.zIndex = String(100 - Math.round(abs * 10));
      card.classList.toggle('is-active', Math.round(pos) === i);
    });
    const active = Math.max(0, Math.min(4, Math.round(pos)));
    read.textContent = CARDS[active].n + ' / 05';
    ticks.forEach((tick, i) => tick.classList.toggle('is-on', i === active));
  }

  function snap() {
    pos = Math.max(0, Math.min(4, Math.round(pos)));
    paint();
  }

  function go(direction) {
    pos = Math.max(0, Math.min(4, Math.round(pos) + direction));
    paint();
  }

  stage.addEventListener('pointerdown', (event) => {
    drag = true;
    sx = event.clientX;
    startPos = pos;
    stage.classList.add('is-drag');
    if (stage.setPointerCapture) {
      try { stage.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    }
  }, { signal });

  stage.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const step = Math.min(150, stage.getBoundingClientRect().width * 0.235);
    pos = Math.max(-0.4, Math.min(4.4, startPos - (event.clientX - sx) / step));
    paint();
  }, { signal });

  function end() {
    if (!drag) return;
    drag = false;
    stage.classList.remove('is-drag');
    snap();
  }
  stage.addEventListener('pointerup', end, { signal });
  stage.addEventListener('pointercancel', end, { signal });

  stage.addEventListener('wheel', (event) => {
    const dx = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : 0;
    if (!dx) return;
    event.preventDefault();
    pos = Math.max(0, Math.min(4, pos + dx / 240));
    paint();
    window.clearTimeout(raf);
    raf = window.setTimeout(snap, 140);
  }, { passive: false, signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') go(-1);
    else if (event.key === 'ArrowRight') go(1);
    else return;
    event.preventDefault();
  }, { signal });

  root.querySelector('[data-next]').addEventListener('click', () => go(1), { signal });
  root.querySelector('[data-prev]').addEventListener('click', () => go(-1), { signal });
  ac.signal.addEventListener('abort', () => window.clearTimeout(raf));

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dp',
  componentName: 'DepthParadeGallery'
});

export const mount = component.mount;
export const code = component.code;
export default component;
