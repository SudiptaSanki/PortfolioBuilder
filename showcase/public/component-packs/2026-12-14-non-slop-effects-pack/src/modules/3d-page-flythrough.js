import { define } from '../_kit.js';

/* 04 — 3D page flythrough
   Four editorial plates are stood on a Z track and the camera flies through
   them. Wheel, drag or arrow keys move the camera; each plate arrives at full
   size and passes behind the viewer. */

export const meta = {
  slug: '3d-page-flythrough',
  name: '3D page flythrough',
  group: 'Non-Slop Website Effects',
  blurb: 'Four real-photo editorial plates on a Z track with a camera that flies between them on wheel, drag or arrow keys, passing each plate behind the viewer.',
  hint: 'scroll, drag or use arrow keys'
};

const PLATES = [
  {
    img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&amp;fit=crop&amp;w=860&amp;h=560&q=76',
    alt: 'A mountain lake under cloud between pine ridges',
    kicker: 'PLATE 01 · RIDGE',
    title: 'Cold water, long light'
  },
  {
    img: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&amp;fit=crop&amp;w=860&amp;h=560&q=76',
    alt: 'Red desert monuments under a blue sky',
    kicker: 'PLATE 02 · DESERT',
    title: 'Red rock, thin air'
  },
  {
    img: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&amp;fit=crop&amp;w=860&amp;h=560&q=76',
    alt: 'A green valley with sun rays behind a hill',
    kicker: 'PLATE 03 · VALLEY',
    title: 'Low sun on grass'
  },
  {
    img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&amp;fit=crop&amp;w=860&amp;h=560&q=76',
    alt: 'A city seen from above at dusk',
    kicker: 'PLATE 04 · CITY',
    title: 'City at blue hour'
  }
];

const plates = PLATES.map((plate, index) => `
      <figure class="fx-fly__plate" data-plate="${index}">
        <div class="fx-fly__shot">
          <img loading="lazy" decoding="async" src="${plate.img}" alt="${plate.alt}" />
          <span class="fx-fly__grade" aria-hidden="true"></span>
        </div>
        <figcaption class="fx-fly__cap">
          <span class="fx-fly__kick">${plate.kicker}</span>
          <span class="fx-fly__title">${plate.title}</span>
        </figcaption>
      </figure>`).join('\n');

const ticks = PLATES.map((plate, index) => `
        <span class="fx-fly__tick" data-tick="${index}">0${index + 1}</span>`).join('\n');

const html = `
<div class="fx-fly" data-root>
  <div class="fx-fly__stage" data-stage tabindex="0" role="img" aria-label="Four editorial photographs on a depth track. Scroll, drag or use the arrow keys to fly through them.">
    <div class="fx-fly__tunnel" data-tunnel>
${plates}
    </div>
    <div class="fx-fly__depth" aria-hidden="true"></div>
    <div class="fx-fly__rail">
${ticks}
      <span class="fx-fly__bar" data-bar aria-hidden="true"></span>
    </div>
  </div>

  <div class="fx-fly__hud">
    <span class="fx-fly__tag">Z-TRACK · 4 PLATE</span>
    <span class="fx-fly__read" data-read>Z 0PX</span>
  </div>
  <p class="fx-fly__hint">SCROLL · DRAG · ARROW KEYS</p>
</div>
`;

const css = `
.fx-fly{position:relative;width:100%;height:100%;overflow:hidden;background:#080B16;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-fly *,.fx-fly *::before,.fx-fly *::after{box-sizing:border-box}
.fx-fly__stage{position:absolute;inset:0;outline:none;cursor:ns-resize;touch-action:pan-y;
  perspective:900px;perspective-origin:50% 50%;overflow:hidden}
.fx-fly__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-fly__tunnel{position:absolute;inset:0;transform-style:preserve-3d}
.fx-fly__plate{position:absolute;left:50%;top:50%;width:min(62%,420px);margin:0;
  transform:translate(-50%,-50%);transform-style:preserve-3d;will-change:transform,opacity}
.fx-fly__shot{position:relative;overflow:hidden;border-radius:3px;
  box-shadow:0 30px 70px rgba(0,0,0,.7),0 0 0 1px rgba(241,245,249,.14)}
.fx-fly__shot img{display:block;width:100%;aspect-ratio:1.42;object-fit:cover;
  filter:saturate(.82) contrast(1.06)}
.fx-fly__grade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,11,22,.05) 30%,rgba(8,11,22,.82) 100%)}
.fx-fly__cap{position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;gap:3px;
  padding:9px 11px 10px}
.fx-fly__kick{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.18em;color:#C4B5FD}
.fx-fly__title{font-size:clamp(13px,2.6cqw,20px);font-weight:500;letter-spacing:-0.01em;line-height:1.05}
.fx-fly__depth{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(58% 52% at 50% 50%,transparent 40%,rgba(5,7,14,.86) 100%)}
.fx-fly__rail{position:absolute;left:50%;bottom:30px;transform:translateX(-50%);display:flex;gap:14px;
  align-items:center;padding:5px 10px;border:1px solid rgba(241,245,249,.16);border-radius:2px;
  background:rgba(8,11,22,.62);backdrop-filter:blur(6px);z-index:3}
.fx-fly__tick{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.14em;
  color:#5D6885;transition:color .2s}
.fx-fly__tick.is-on{color:#06B6D4}
.fx-fly__bar{position:absolute;left:10px;right:10px;bottom:2px;height:1px;background:linear-gradient(90deg,#8B5CF6,#06B6D4);
  transform-origin:0 50%;transform:scaleX(0)}
.fx-fly__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-fly__tag,.fx-fly__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-fly__tag{color:#C4B5FD}
.fx-fly__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-fly__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:6}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#080B16] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-fly__stage absolute inset-0 cursor-ns-resize overflow-hidden outline-none [touch-action:pan-y] [perspective:900px] [perspective-origin:50%_50%]" data-stage tabindex="0" role="img" aria-label="Four editorial photographs on a depth track. Scroll, drag or use the arrow keys to fly through them.">
    <div class="absolute inset-0 [transform-style:preserve-3d]" data-tunnel>
${plates}
    </div>
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(58%_52%_at_50%_50%,transparent_40%,rgba(5,7,14,0.86)_100%)]" aria-hidden="true"></div>
    <div class="absolute bottom-[30px] left-1/2 z-[3] flex -translate-x-1/2 items-center gap-3.5 rounded-sm border border-[rgba(241,245,249,0.16)] bg-[rgba(8,11,22,0.62)] px-2.5 py-1.5 backdrop-blur-sm">
${ticks}
      <span class="fx-fly__bar absolute inset-x-2.5 bottom-0.5 h-px bg-[linear-gradient(90deg,#8B5CF6,#06B6D4)] origin-left" data-bar aria-hidden="true"></span>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-fly__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#C4B5FD]">Z-TRACK · 4 PLATE</span>
    <span class="fx-fly__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>Z 0PX</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">SCROLL · DRAG · ARROW KEYS</p>
</div>
`;

const twCss = `
.fx-fly__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-fly__plate{position:absolute;left:50%;top:50%;width:min(62%,420px);margin:0;transform:translate(-50%,-50%);transform-style:preserve-3d;will-change:transform,opacity}
.fx-fly__shot{position:relative;overflow:hidden;border-radius:3px;box-shadow:0_30px_70px_rgba(0,0,0,0.7),0_0_0_1px_rgba(241,245,249,0.14)}
.fx-fly__shot img{display:block;width:100%;aspect-ratio:1.42;object-fit:cover;filter:saturate(0.82) contrast(1.06)}
.fx-fly__grade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,11,22,0.05)_30%,rgba(8,11,22,0.82)_100%)}
.fx-fly__cap{position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;gap:0.19rem;padding:0.56rem 0.69rem 0.63rem}
.fx-fly__kick{font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.18em;color:#C4B5FD}
.fx-fly__title{font-size:clamp(13px,2.6cqw,20px);font-weight:500;letter-spacing:-0.01em;line-height:1.05}
.fx-fly__tick{font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.14em;color:#5D6885;transition:color 0.2s}
.fx-fly__tick.is-on{color:#06B6D4}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const plates = Array.from(root.querySelectorAll('[data-plate]'));
  const ticks = Array.from(root.querySelectorAll('[data-tick]'));
  const bar = root.querySelector('[data-bar]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const GAP = 520;
  const LAST = plates.length - 1;
  let target = 0;
  let value = 0;
  let drag = false;
  let dragStart = 0;
  let dragBase = 0;
  let raf = 0;

  function clamp(next) {
    return Math.max(0, Math.min(LAST, next));
  }

  function paint() {
    plates.forEach((plate, index) => {
      const z = (index - value) * -GAP;
      const scale = 1;
      const fade = z > 240 ? Math.max(0, 1 - (z - 240) / 260) : z < -1400 ? 0 : 1;
      const blur = Math.abs(z) > 700 ? Math.min(6, (Math.abs(z) - 700) / 220) : 0;
      plate.style.transform = 'translate(-50%,-50%) translateZ(' + z.toFixed(1) + 'px) scale(' + scale + ')';
      plate.style.opacity = fade.toFixed(2);
      plate.style.filter = blur > 0.2 ? 'blur(' + blur.toFixed(1) + 'px)' : 'none';
      plate.style.zIndex = String(100 - Math.round(Math.abs(z) / 10));
    });
    const index = Math.round(value);
    ticks.forEach((tick, i) => tick.classList.toggle('is-on', i === index));
    read.textContent = 'Z ' + Math.round((value - 0) * -GAP) + 'PX · ' + ('0' + (index + 1)).slice(-2) + ' / 0' + plates.length;
    bar.style.transform = 'scaleX(' + (value / LAST).toFixed(3) + ')';
  }

  function set(next) {
    target = clamp(next);
    if (reduce) { value = target; paint(); }
  }

  function tick() {
    value += (target - value) * 0.12;
    if (Math.abs(target - value) < 0.0008) value = target;
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  stage.addEventListener('wheel', (event) => {
    const delta = Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
    if (!delta) return;
    const next = target + delta / 320;
    const atEnd = (next > LAST && delta > 0) || (next < 0 && delta < 0);
    set(next);
    if (!atEnd) event.preventDefault();
  }, { signal, passive: false });

  stage.addEventListener('pointerdown', (event) => {
    drag = true;
    dragStart = event.clientY;
    dragBase = target;
    stage.style.cursor = 'grabbing';
    if (stage.setPointerCapture) {
      try { stage.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    }
  }, { signal });

  stage.addEventListener('pointermove', (event) => {
    if (!drag) return;
    set(dragBase + (dragStart - event.clientY) / 180);
  }, { signal });

  function endDrag() {
    if (!drag) return;
    drag = false;
    stage.style.cursor = 'ns-resize';
  }
  stage.addEventListener('pointerup', endDrag, { signal });
  stage.addEventListener('pointercancel', endDrag, { signal });

  stage.addEventListener('keydown', (event) => {
    let used = true;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight' || event.key === 'PageDown') set(Math.round(target) + 1);
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft' || event.key === 'PageUp') set(Math.round(target) - 1);
    else if (event.key === 'Home') set(0);
    else if (event.key === 'End') set(LAST);
    else used = false;
    if (!used) return;
    event.preventDefault();
  }, { signal });

  paint();
  if (!reduce) {
    raf = window.requestAnimationFrame(tick);
    ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  }
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-fly',
  componentName: 'PageFlythrough'
});

export const mount = component.mount;
export const code = component.code;
export default component;
