import { define } from '../_kit.js';

/* 03 — Agentic build stage
   A real product frame on a design-tool artboard: alignment guides, eight
   selection handles, live dimension pills, and an agent cursor that drags the
   frame and snaps it to the centre line. Drag it yourself; it snaps too. */

export const meta = {
  slug: 'agentic-build-stage',
  name: 'Agentic build stage',
  group: 'Non-Slop Website Effects',
  blurb: 'A real product frame on a design-tool artboard with alignment guides, eight handles, live dimension pills and an agent cursor that drags and snaps it to centre.',
  hint: 'drag the frame · it snaps to centre'
};

const IMG = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&amp;fit=crop&amp;w=760&h=760&q=80';

const html = `
<div class="fx-ag" data-root>
  <div class="fx-ag__stage" data-stage tabindex="0" role="application" aria-label="Design-tool artboard holding a product frame. Drag the frame or use the arrow keys; it snaps to the centre guides.">
    <div class="fx-ag__grid" aria-hidden="true"></div>
    <div class="fx-ag__artboard" aria-hidden="true">
      <span class="fx-ag__artlabel">ARTBOARD · 640 × 480</span>
    </div>

    <div class="fx-ag__guide fx-ag__guide--v" data-guide-v aria-hidden="true"></div>
    <div class="fx-ag__guide fx-ag__guide--h" data-guide-h aria-hidden="true"></div>

    <div class="fx-ag__frame" data-frame>
      <img loading="lazy" decoding="async" src="${IMG}" alt="A white instant camera on a plain surface" />
      <span class="fx-ag__wash" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--nw" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--ne" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--sw" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--se" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--n" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--s" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--w" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--e" aria-hidden="true"></span>
    </div>

    <span class="fx-ag__pill fx-ag__pill--w" data-pill-w aria-hidden="true">SIZE</span>
    <span class="fx-ag__pill fx-ag__pill--h" data-pill-h aria-hidden="true">SIZE</span>
    <span class="fx-ag__pill fx-ag__pill--xy" data-pill-xy aria-hidden="true">X 0 · Y 0</span>

    <div class="fx-ag__cursor" data-cursor aria-hidden="true">
      <svg viewBox="0 0 12 14" width="12" height="14" aria-hidden="true"><path d="M0 0 L0 12 L3.4 8.6 L5.8 13.4 L8 12.2 L5.6 7.6 L10.2 7.4 Z" fill="#8B5CF6" stroke="#0A0E1A" stroke-width="0.8" /></svg>
      <span class="fx-ag__agent" data-agent>agent</span>
    </div>

    <div class="fx-ag__snap" data-snap aria-hidden="true">SNAP · CENTRE</div>
  </div>

  <div class="fx-ag__hud">
    <span class="fx-ag__tag">ARTBOARD · SNAP 0.5</span>
    <span class="fx-ag__read" data-read>X 0 · Y 0</span>
  </div>
  <p class="fx-ag__hint">DRAG THE FRAME · ARROWS NUDGE · ENTER TO CENTRE</p>
</div>
`;

const css = `
.fx-ag{position:relative;width:100%;height:100%;overflow:hidden;background:#0A0E1A;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-ag *,.fx-ag *::before,.fx-ag *::after{box-sizing:border-box}
.fx-ag__stage{position:absolute;inset:0;outline:none;cursor:default;touch-action:none}
.fx-ag__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-ag__grid{position:absolute;inset:0;
  background-image:linear-gradient(to right,rgba(241,245,249,.045) 1px,transparent 1px),
    linear-gradient(to bottom,rgba(241,245,249,.045) 1px,transparent 1px);
  background-size:26px 26px}
.fx-ag__artboard{position:absolute;inset:26px 30px 34px;border:1px solid rgba(241,245,249,.14);
  border-radius:2px;background:radial-gradient(90% 80% at 50% 30%,rgba(139,92,246,.08),transparent 72%)}
.fx-ag__artlabel{position:absolute;left:0;top:-15px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:7px;letter-spacing:.16em;color:#5D6885}
.fx-ag__guide{position:absolute;background:repeating-linear-gradient(90deg,rgba(139,92,246,.7) 0 4px,transparent 4px 9px);
  opacity:.35;transition:opacity .18s}
.fx-ag__guide--v{left:50%;top:26px;bottom:34px;width:1px;
  background:repeating-linear-gradient(180deg,rgba(139,92,246,.7) 0 4px,transparent 4px 9px)}
.fx-ag__guide--h{top:50%;left:30px;right:30px;height:1px}
.fx-ag__guide.is-hot{opacity:1;background:repeating-linear-gradient(180deg,#06B6D4 0 5px,transparent 5px 10px)}
.fx-ag__guide--h.is-hot{background:repeating-linear-gradient(90deg,#06B6D4 0 5px,transparent 5px 10px)}
.fx-ag__frame{position:absolute;left:50%;top:50%;width:min(46%,300px);aspect-ratio:1;margin:-1px;
  transform:translate(-50%,-50%);cursor:grab;will-change:transform;
  outline:1px solid #8B5CF6;outline-offset:0;box-shadow:0 24px 60px rgba(0,0,0,.55)}
.fx-ag__frame.is-drag{cursor:grabbing}
.fx-ag__frame img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(.92) contrast(1.04)}
.fx-ag__wash{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,14,26,.1),rgba(10,14,26,.42))}
.fx-ag__handle{position:absolute;width:6px;height:6px;background:#0A0E1A;border:1px solid #8B5CF6}
.fx-ag__handle--nw{left:-3px;top:-3px}
.fx-ag__handle--ne{right:-3px;top:-3px}
.fx-ag__handle--sw{left:-3px;bottom:-3px}
.fx-ag__handle--se{right:-3px;bottom:-3px}
.fx-ag__handle--n{left:50%;top:-3px;margin-left:-3px}
.fx-ag__handle--s{left:50%;bottom:-3px;margin-left:-3px}
.fx-ag__handle--w{left:-3px;top:50%;margin-top:-3px}
.fx-ag__handle--e{right:-3px;top:50%;margin-top:-3px}
.fx-ag__pill{position:absolute;padding:2px 5px;border-radius:2px;background:#8B5CF6;color:#0A0E1A;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.08em;
  white-space:nowrap;pointer-events:none;will-change:transform}
.fx-ag__pill--w{left:50%;top:50%;transform:translate(-50%,0);background:#151B2E;color:#F1F5F9;
  border:1px solid rgba(139,92,246,.5)}
.fx-ag__pill--h{left:50%;top:50%;background:#151B2E;color:#F1F5F9;border:1px solid rgba(139,92,246,.5)}
.fx-ag__pill--xy{left:16px;bottom:30px;background:#0F1424;color:#06B6D4;border:1px solid rgba(6,182,212,.4)}
.fx-ag__cursor{position:absolute;left:0;top:0;display:flex;align-items:flex-start;gap:4px;
  pointer-events:none;will-change:transform;z-index:5}
.fx-ag__agent{margin-top:10px;padding:1px 5px;border-radius:2px;background:#8B5CF6;color:#0A0E1A;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.1em}
.fx-ag__snap{position:absolute;right:16px;bottom:30px;padding:3px 7px;border-radius:2px;
  background:rgba(6,182,212,.16);border:1px solid rgba(6,182,212,.55);color:#F1F5F9;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.16em;
  opacity:0;transition:opacity .2s;pointer-events:none}
.fx-ag__snap.is-on{opacity:1}
.fx-ag__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-ag__tag,.fx-ag__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-ag__tag{color:#C4B5FD}
.fx-ag__read{color:#8B5CF6;font-variant-numeric:tabular-nums}
.fx-ag__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:6}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0A0E1A] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-ag__stage absolute inset-0 outline-none [touch-action:none]" data-stage tabindex="0" role="application" aria-label="Design-tool artboard holding a product frame. Drag the frame or use the arrow keys; it snaps to the centre guides.">
    <div class="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(241,245,249,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(241,245,249,0.045)_1px,transparent_1px)] [background-size:26px_26px]" aria-hidden="true"></div>
    <div class="fx-ag__artboard" aria-hidden="true">
      <span class="fx-ag__artlabel">ARTBOARD · 640 × 480</span>
    </div>

    <div class="fx-ag__guide fx-ag__guide--v" data-guide-v aria-hidden="true"></div>
    <div class="fx-ag__guide fx-ag__guide--h" data-guide-h aria-hidden="true"></div>

    <div class="fx-ag__frame" data-frame>
      <img loading="lazy" decoding="async" src="${IMG}" alt="A white instant camera on a plain surface" />
      <span class="fx-ag__wash" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--nw" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--ne" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--sw" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--se" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--n" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--s" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--w" aria-hidden="true"></span>
      <span class="fx-ag__handle fx-ag__handle--e" aria-hidden="true"></span>
    </div>

    <span class="fx-ag__pill fx-ag__pill--w" data-pill-w aria-hidden="true">SIZE</span>
    <span class="fx-ag__pill fx-ag__pill--h" data-pill-h aria-hidden="true">SIZE</span>
    <span class="fx-ag__pill fx-ag__pill--xy" data-pill-xy aria-hidden="true">X 0 · Y 0</span>

    <div class="fx-ag__cursor" data-cursor aria-hidden="true">
      <svg viewBox="0 0 12 14" width="12" height="14" aria-hidden="true"><path d="M0 0 L0 12 L3.4 8.6 L5.8 13.4 L8 12.2 L5.6 7.6 L10.2 7.4 Z" fill="#8B5CF6" stroke="#0A0E1A" stroke-width="0.8" /></svg>
      <span class="fx-ag__agent" data-agent>agent</span>
    </div>

    <div class="fx-ag__snap" data-snap aria-hidden="true">SNAP · CENTRE</div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-ag__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#C4B5FD]">ARTBOARD · SNAP 0.5</span>
    <span class="fx-ag__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#8B5CF6]" data-read>X 0 · Y 0</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">DRAG THE FRAME · ARROWS NUDGE · ENTER TO CENTRE</p>
</div>
`;

const twCss = `
.fx-ag__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-ag__artboard{position:absolute;inset:26px 30px 34px;border:1px solid rgba(241,245,249,0.14);border-radius:2px;background:radial-gradient(90%_80%_at_50%_30%,rgba(139,92,246,0.08),transparent_72%)}
.fx-ag__artlabel{position:absolute;left:0;top:-15px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.16em;color:#5D6885}
.fx-ag__guide{position:absolute;background:repeating-linear-gradient(180deg,rgba(139,92,246,0.7)_0_4px,transparent_4px_9px);opacity:0.35;transition:opacity 0.18s}
.fx-ag__guide--v{left:50%;top:26px;bottom:34px;width:1px}
.fx-ag__guide--h{top:50%;left:30px;right:30px;height:1px;background:repeating-linear-gradient(90deg,rgba(139,92,246,0.7)_0_4px,transparent_4px_9px)}
.fx-ag__guide.is-hot{opacity:1;background:repeating-linear-gradient(180deg,#06B6D4_0_5px,transparent_5px_10px)}
.fx-ag__guide--h.is-hot{background:repeating-linear-gradient(90deg,#06B6D4_0_5px,transparent_5px_10px)}
.fx-ag__frame{position:absolute;left:50%;top:50%;width:min(46%,300px);aspect-ratio:1;margin:-1px;transform:translate(-50%,-50%);cursor:grab;will-change:transform;outline:1px solid #8B5CF6;box-shadow:0 24px 60px rgba(0,0,0,0.55)}
.fx-ag__frame.is-drag{cursor:grabbing}
.fx-ag__frame img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(0.92) contrast(1.04)}
.fx-ag__wash{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,14,26,0.1),rgba(10,14,26,0.42))}
.fx-ag__handle{position:absolute;width:6px;height:6px;background:#0A0E1A;border:1px solid #8B5CF6}
.fx-ag__handle--nw{left:-3px;top:-3px}
.fx-ag__handle--ne{right:-3px;top:-3px}
.fx-ag__handle--sw{left:-3px;bottom:-3px}
.fx-ag__handle--se{right:-3px;bottom:-3px}
.fx-ag__handle--n{left:50%;top:-3px;margin-left:-3px}
.fx-ag__handle--s{left:50%;bottom:-3px;margin-left:-3px}
.fx-ag__handle--w{left:-3px;top:50%;margin-top:-3px}
.fx-ag__handle--e{right:-3px;top:50%;margin-top:-3px}
.fx-ag__pill{position:absolute;padding:2px 5px;border-radius:2px;background:#8B5CF6;color:#0A0E1A;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.08em;white-space:nowrap;pointer-events:none;will-change:transform}
.fx-ag__pill--w{left:50%;top:50%;transform:translate(-50%,0);background:#151B2E;color:#F1F5F9;border:1px solid rgba(139,92,246,0.5)}
.fx-ag__pill--h{left:50%;top:50%;background:#151B2E;color:#F1F5F9;border:1px solid rgba(139,92,246,0.5)}
.fx-ag__pill--xy{left:16px;bottom:30px;background:#0F1424;color:#06B6D4;border:1px solid rgba(6,182,212,0.4)}
.fx-ag__cursor{position:absolute;left:0;top:0;display:flex;align-items:flex-start;gap:4px;pointer-events:none;will-change:transform;z-index:5}
.fx-ag__agent{margin-top:10px;padding:1px 5px;border-radius:2px;background:#8B5CF6;color:#0A0E1A;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.1em}
.fx-ag__snap{position:absolute;right:16px;bottom:30px;padding:3px 7px;border-radius:2px;background:rgba(6,182,212,0.16);border:1px solid rgba(6,182,212,0.55);color:#F1F5F9;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.16em;opacity:0;transition:opacity 0.2s;pointer-events:none}
.fx-ag__snap.is-on{opacity:1}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const frame = root.querySelector('[data-frame]');
  const cursor = root.querySelector('[data-cursor]');
  const pillW = root.querySelector('[data-pill-w]');
  const pillH = root.querySelector('[data-pill-h]');
  const pillXY = root.querySelector('[data-pill-xy]');
  const snap = root.querySelector('[data-snap]');
  const guideV = root.querySelector('[data-guide-v]');
  const guideH = root.querySelector('[data-guide-h]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = stage.clientWidth || 660;
  let height = stage.clientHeight || 432;
  let ox = 0;
  let oy = 0;
  let drag = false;
  let startX = 0;
  let startY = 0;
  let baseX = 0;
  let baseY = 0;
  let demo = true;
  let phase = 0;
  let raf = 0;
  let snapTimer = 0;
  let cx = width * 0.66;
  let cy = height * 0.38;
  let frameW = 300;
  let frameH = 300;
  let pillHWidth = 44;
  let frames = 0;

  function measure() {
    width = stage.clientWidth || width;
    height = stage.clientHeight || height;
    frameW = (frame.offsetWidth || width * 0.46);
    frameH = (frame.offsetHeight || frameW);
    pillHWidth = pillH.offsetWidth || 44;
    paint();
  }

  function bounds() {
    return {
      limitX: Math.max(20, width / 2 - frameW / 2 - 18),
      limitY: Math.max(20, height / 2 - frameH / 2 - 20)
    };
  }

  function paint() {
    frame.style.transform = 'translate(-50%,-50%) translate3d(' + ox.toFixed(1) + 'px,' + oy.toFixed(1) + 'px,0)';
    const left = width / 2 + ox - frameW / 2;
    const top = height / 2 + oy - frameH / 2;
    const midY = top + frameH / 2;

    pillW.textContent = Math.round(frameW) + ' × ' + Math.round(frameH);
    pillW.style.transform = 'translate(-50%,' + (top - 18) + 'px)';
    pillH.textContent = Math.round(frameH) + ' PX';
    pillH.style.transform = 'translate(' + (left - pillHWidth - 10) + 'px,' + (midY - 8) + 'px)';
    pillXY.textContent = 'X ' + Math.round(ox) + ' · Y ' + Math.round(oy);
    read.textContent = 'X ' + Math.round(ox) + ' · Y ' + Math.round(oy);

    guideV.classList.toggle('is-hot', Math.abs(ox) < 16);
    guideH.classList.toggle('is-hot', Math.abs(oy) < 16);
    cursor.style.transform = 'translate3d(' + (cx - 3).toFixed(1) + 'px,' + (cy - 2).toFixed(1) + 'px,0)';
  }

  function snapHome() {
    ox = 0;
    oy = 0;
    paint();
    snap.classList.add('is-on');
    window.clearTimeout(snapTimer);
    snapTimer = window.setTimeout(() => snap.classList.remove('is-on'), 1100);
  }

  function aimCursor(x, y) {
    cx = Math.max(8, Math.min(width - 8, x));
    cy = Math.max(8, Math.min(height - 8, y));
  }

  frame.addEventListener('pointerdown', (event) => {
    drag = true;
    demo = false;
    frame.classList.add('is-drag');
    startX = event.clientX;
    startY = event.clientY;
    baseX = ox;
    baseY = oy;
    if (frame.setPointerCapture) {
      try { frame.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    }
  }, { signal });

  frame.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const limit = bounds();
    ox = Math.max(-limit.limitX, Math.min(limit.limitX, baseX + (event.clientX - startX)));
    oy = Math.max(-limit.limitY, Math.min(limit.limitY, baseY + (event.clientY - startY)));
    const rect = stage.getBoundingClientRect();
    aimCursor(event.clientX - rect.left + 14, event.clientY - rect.top + 10);
    paint();
  }, { signal });

  function drop() {
    if (!drag) return;
    drag = false;
    frame.classList.remove('is-drag');
    const limit = bounds();
    if (Math.abs(ox) < 22) ox = 0;
    if (Math.abs(oy) < 22) oy = 0;
    ox = Math.max(-limit.limitX, Math.min(limit.limitX, ox));
    oy = Math.max(-limit.limitY, Math.min(limit.limitY, oy));
    if (ox === 0 || oy === 0) {
      snap.classList.add('is-on');
      window.clearTimeout(snapTimer);
      snapTimer = window.setTimeout(() => snap.classList.remove('is-on'), 1100);
    }
    paint();
  }
  frame.addEventListener('pointerup', drop, { signal });
  frame.addEventListener('pointercancel', drop, { signal });

  stage.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 24 : 8;
    let used = true;
    if (event.key === 'ArrowLeft') ox -= step;
    else if (event.key === 'ArrowRight') ox += step;
    else if (event.key === 'ArrowUp') oy -= step;
    else if (event.key === 'ArrowDown') oy += step;
    else if (event.key === 'Enter' || event.key === ' ') snapHome();
    else used = false;
    if (!used) return;
    event.preventDefault();
    demo = false;
    const limit = bounds();
    ox = Math.max(-limit.limitX, Math.min(limit.limitX, ox));
    oy = Math.max(-limit.limitY, Math.min(limit.limitY, oy));
    paint();
  }, { signal });

  function tick() {
    frames += 1;
    if (frames % 2 === 0) {
      phase += 0.022;
      if (demo && !reduce && !drag) {
        const wave = (Math.sin(phase) + 1) / 2;
        const limit = bounds();
        ox = Math.cos(phase * 0.62) * limit.limitX * 0.74 * wave;
        oy = Math.sin(phase * 0.9) * limit.limitY * 0.62 * wave;
        aimCursor(width / 2 + ox + frameW / 2 - 26, height / 2 + oy + 24);
        paint();
      } else if (!drag) {
        aimCursor((width / 2 + ox + frameW / 2 - 26) * 0.5 + cx * 0.5, (height / 2 + oy + 24) * 0.5 + cy * 0.5);
        paint();
      }
    }
    raf = window.requestAnimationFrame(tick);
  }

  if (window.ResizeObserver) {
    const observer = new window.ResizeObserver(measure);
    observer.observe(stage);
    ac.signal.addEventListener('abort', () => observer.disconnect());
  } else {
    window.addEventListener('resize', measure, { signal });
  }

  paint();
  raf = window.requestAnimationFrame(tick);
  ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  ac.signal.addEventListener('abort', () => window.clearTimeout(snapTimer));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ag',
  componentName: 'AgenticBuildStage'
});

export const mount = component.mount;
export const code = component.code;
export default component;
