import { define } from '../_kit.js';

/* 17 — Fare slide confirm
   A brass transit token that slides along a track to confirm. Drag it
   with the pointer (pointer capture) or nudge it with the arrow keys.
   Released short of the 82% threshold it springs back with a damped
   overshoot; past the threshold it locks, punches the fare and stamps
   the track as confirmed. Reset returns the token. */

export const meta = {
  slug: 'fare-slide-confirm',
  name: 'Fare slide confirm',
  group: 'Nav, Tabs & CTA Controls',
  blurb: 'A tactile brass transit token on a slide-to-confirm track. Drag it with pointer capture or step it with arrow keys; released short of the 82% threshold it springs back with a damped overshoot, and past the threshold it locks to the end, punches the fare and stamps the track confirmed. Reset returns the token.',
  hint: 'drag the brass token to the right · or focus it and press ArrowRight · reset to go again'
};

const html = `
<div class="fx-fsc__inner" data-root>
  <div class="fx-fsc__hud">
    <span class="fx-fsc__tag"><i aria-hidden="true"></i>FARE · SLIDE TO CONFIRM</span>
    <span class="fx-fsc__read" data-read>SLIDE 0% · THRESHOLD 82% · IDLE</span>
  </div>

  <div class="fx-fsc__center">
    <p class="fx-fsc__eyebrow">ZONE 2 · SINGLE FARE</p>
    <p class="fx-fsc__amount">€2.40</p>

    <div class="fx-fsc__track" data-track>
      <span class="fx-fsc__fill" data-fill aria-hidden="true"></span>
      <span class="fx-fsc__label" data-label>Slide to confirm fare</span>
      <button class="fx-fsc__knob" type="button" role="slider" aria-label="Slide to confirm fare" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-knob>
        <span class="fx-fsc__knobface">
          <svg class="fx-fsc__arrow" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M3.5 10h13M11 4.5 16.5 10 11 15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <svg class="fx-fsc__check" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 10.5 8.2 14.5 16 5.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
      </button>
    </div>

    <div class="fx-fsc__ticket">
      <span><b>FROM</b> Harbour Steps</span>
      <span><b>TO</b> Glassworks Pier</span>
      <span><b>GATE</b> 03</span>
    </div>

    <button class="fx-fsc__reset" type="button" data-reset>Reset token</button>
  </div>

  <p class="fx-fsc__hint">POINTER CAPTURE DRAG · ARROW KEYS ±12% · SPRING k 190 · DAMPING 15</p>
</div>
`;

const css = `
.fx-fsc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-fsc,.fx-fsc *,.fx-fsc *::before,.fx-fsc *::after{box-sizing:border-box}
.fx-fsc__inner{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;background:radial-gradient(80% 70% at 50% 36%,#18130B 0%,#0A0908 56%,#050505 100%)}
.fx-fsc__hud{position:absolute;left:14px;right:14px;top:13px;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-fsc__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(245,158,11,.36);background:rgba(10,8,6,.7);color:#F59E0B;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap}
.fx-fsc__tag i{width:5px;height:5px;border-radius:50%;background:#F59E0B;box-shadow:0 0 9px #F59E0B}
.fx-fsc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#C9B99F;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-fsc__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;padding:48px 16px 30px}
.fx-fsc__eyebrow{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.22em;color:#B99A62}
.fx-fsc__amount{margin:0;font-size:clamp(34px,7.4cqw,48px);font-weight:700;letter-spacing:-.05em;line-height:1;color:#FDE9C2;font-variant-numeric:tabular-nums}
.fx-fsc__track{position:relative;margin-top:8px;width:min(94%,430px);height:78px;border-radius:999px;background:linear-gradient(180deg,#191510,#0B0907);border:1px solid rgba(245,158,11,.34);box-shadow:inset 0 3px 8px rgba(0,0,0,.7),inset 0 -1px 0 rgba(255,255,255,.06),0 18px 36px rgba(0,0,0,.5);overflow:hidden;touch-action:none}
.fx-fsc__fill{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:999px;background:linear-gradient(90deg,rgba(245,158,11,.1),rgba(245,158,11,.32) 52%,rgba(250,204,21,.44));box-shadow:inset 0 1px 0 rgba(255,255,255,.18);pointer-events:none}
.fx-fsc__label{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:0 70px;font-size:13.5px;font-weight:600;letter-spacing:.02em;color:#D9C7A4;pointer-events:none;white-space:nowrap;transition:color .3s}
.fx-fsc__track.is-confirmed{border-color:rgba(250,204,21,.8);box-shadow:inset 0 3px 8px rgba(0,0,0,.6),0 0 0 1px rgba(250,204,21,.3),0 18px 40px rgba(245,158,11,.22)}
.fx-fsc__track.is-confirmed .fx-fsc__label{color:#FFF3D6}
.fx-fsc__knob{appearance:none;position:absolute;left:7px;top:50%;width:62px;height:62px;margin-top:-31px;padding:0;border:0;border-radius:50%;background:transparent;cursor:grab;outline:none;touch-action:none;will-change:transform;z-index:3}
.fx-fsc__knob:active{cursor:grabbing}
.fx-fsc__knobface{position:absolute;inset:0;display:grid;place-items:center;border-radius:50%;color:#2A1B04;background:radial-gradient(110% 110% at 30% 22%,#FFF0BF 0%,#F6C453 24%,#D9942A 52%,#8A5714 82%,#4E2F08 100%);box-shadow:inset 0 2px 2px rgba(255,255,255,.65),inset 0 -5px 10px rgba(0,0,0,.45),0 8px 16px rgba(0,0,0,.55),0 0 0 1px rgba(255,236,180,.34);transition:transform .32s cubic-bezier(.2,1.5,.4,1),filter .28s}
.fx-fsc__knobface::before{content:"";position:absolute;inset:5px;border-radius:50%;border:2px dashed rgba(74,44,6,.42);pointer-events:none}
.fx-fsc__knobface::after{content:"";position:absolute;left:14px;top:9px;width:22px;height:10px;border-radius:50%;background:rgba(255,255,255,.5);filter:blur(1.6px);pointer-events:none}
.fx-fsc__arrow,.fx-fsc__check{position:relative;z-index:1;transition:opacity .24s,transform .3s cubic-bezier(.2,1.5,.4,1)}
.fx-fsc__check{position:absolute;opacity:0;transform:scale(.6)}
.fx-fsc__track.is-confirmed .fx-fsc__arrow{opacity:0;transform:scale(.6)}
.fx-fsc__track.is-confirmed .fx-fsc__check{opacity:1;transform:none}
.fx-fsc__knob:focus-visible .fx-fsc__knobface{box-shadow:inset 0 2px 2px rgba(255,255,255,.65),inset 0 -5px 10px rgba(0,0,0,.45),0 0 0 3px #08090C,0 0 0 5px #22D3EE,0 8px 16px rgba(0,0,0,.55)}
@media (hover:hover){
  .fx-fsc__knob:hover .fx-fsc__knobface{transform:scale(1.05);filter:brightness(1.08)}
  .fx-fsc__knob:active:hover .fx-fsc__knobface{transform:scale(1.02)}
}
.fx-fsc__ticket{display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center;margin-top:6px;padding:9px 15px;border-radius:12px;border:1px dashed rgba(245,158,11,.3);background:rgba(18,14,9,.66);font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;color:#C9B99F;max-width:100%}
.fx-fsc__ticket b{color:#F59E0B;font-weight:700;margin-right:4px}
.fx-fsc__reset{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;margin-top:2px;padding:0 18px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(16,13,10,.8);color:#E9DFCE;font-family:inherit;font-size:12px;font-weight:600;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s}
.fx-fsc__reset:active{transform:scale(.95)}
.fx-fsc__reset:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-fsc__reset:hover{transform:translateY(-2px);border-color:rgba(245,158,11,.6);background:rgba(44,30,10,.9);color:#FFF3DC}
}
.fx-fsc__hint{position:absolute;left:0;right:0;bottom:13px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(201,185,159,.6);pointer-events:none}
@container (max-width:440px){
  .fx-fsc__hint,.fx-fsc__read{display:none}
  .fx-fsc__track{height:72px}
  .fx-fsc__knob{width:56px;height:56px;margin-top:-28px}
  .fx-fsc__label{font-size:12px;padding:0 62px}
  .fx-fsc__ticket{gap:8px;font-size:7px;padding:8px 10px}
}
@media (prefers-reduced-motion:reduce){
  .fx-fsc__knobface,.fx-fsc__label,.fx-fsc__reset,.fx-fsc__arrow,.fx-fsc__check{transition:none !important}
}
`;

const twHtml = `
<div class="fx-fsc__inner absolute inset-0 grid place-items-center overflow-hidden" data-root>
  <div class="fx-fsc__hud pointer-events-none absolute inset-x-3.5 top-3 z-[6] flex items-center justify-between gap-2">
    <span class="fx-fsc__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>FARE · SLIDE TO CONFIRM</span>
    <span class="fx-fsc__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>SLIDE 0% · THRESHOLD 82% · IDLE</span>
  </div>

  <div class="fx-fsc__center relative z-[3] flex w-full flex-col items-center gap-2.5">
    <p class="fx-fsc__eyebrow m-0 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.22em]">ZONE 2 · SINGLE FARE</p>
    <p class="fx-fsc__amount m-0 font-bold">€2.40</p>

    <div class="fx-fsc__track relative mt-2 h-[78px] w-[min(94%,430px)] touch-none overflow-hidden rounded-full" data-track>
      <span class="fx-fsc__fill pointer-events-none absolute bottom-0 left-0 top-0 w-0 rounded-full" data-fill aria-hidden="true"></span>
      <span class="fx-fsc__label pointer-events-none absolute inset-0 flex items-center justify-center whitespace-nowrap px-[70px] font-semibold" data-label>Slide to confirm fare</span>
      <button class="fx-fsc__knob absolute left-[7px] top-1/2 z-[3] -mt-[31px] size-[62px] cursor-grab touch-none rounded-full p-0" type="button" role="slider" aria-label="Slide to confirm fare" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" data-knob>
        <span class="fx-fsc__knobface absolute inset-0 grid place-items-center rounded-full">
          <svg class="fx-fsc__arrow relative z-[1]" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M3.5 10h13M11 4.5 16.5 10 11 15.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <svg class="fx-fsc__check absolute z-[1]" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 10.5 8.2 14.5 16 5.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
      </button>
    </div>

    <div class="fx-fsc__ticket mt-1.5 flex max-w-full flex-wrap items-center justify-center gap-3.5 rounded-xl px-4 py-2 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.06em]">
      <span><b>FROM</b> Harbour Steps</span>
      <span><b>TO</b> Glassworks Pier</span>
      <span><b>GATE</b> 03</span>
    </div>

    <button class="fx-fsc__reset mt-0.5 inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-reset>Reset token</button>
  </div>

  <p class="fx-fsc__hint pointer-events-none absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">POINTER CAPTURE DRAG · ARROW KEYS ±12% · SPRING k 190 · DAMPING 15</p>
</div>
`;

const twCss = css;

function setup(root) {
  const track = root.querySelector('[data-track]');
  const fill = root.querySelector('[data-fill]');
  const knob = root.querySelector('[data-knob]');
  const label = root.querySelector('[data-label]');
  const readEl = root.querySelector('[data-read]');
  const resetBtn = root.querySelector('[data-reset]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const THRESHOLD = 0.82;
  let p = 0, v = 0, target = 0;
  let dragging = false, dragStartX = 0, dragStartP = 0, confirmed = false;
  let raf = 0, last = 0, alive = true, travel = 100;

  function measure() {
    travel = Math.max(10, track.clientWidth - 62 - 14);
    render();
  }

  function render() {
    knob.style.transform = 'translate3d(' + (p * travel).toFixed(2) + 'px,0,0)';
    fill.style.width = Math.round(7 + p * travel + 31) + 'px';
    label.style.opacity = String(Math.max(0.18, 1 - p * 1.25));
    track.classList.toggle('is-confirmed', confirmed);
    knob.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    readEl.textContent = 'SLIDE ' + Math.round(p * 100) + '% · THRESHOLD 82% · ' + (confirmed ? 'CONFIRMED' : (dragging ? 'DRAGGING' : 'IDLE'));
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.04, Math.max(0.001, (now - last) / 1000));
    last = now;
    v += ((target - p) * 190 - v * 15) * dt;
    p += v * dt;
    if (p < 0) { p = 0; v = -v * 0.32; }
    if (p > 1) { p = 1; v = -v * 0.32; }
    render();
    if (Math.abs(target - p) > 0.002 || Math.abs(v) > 0.04) raf = window.requestAnimationFrame(loop);
    else { p = target; v = 0; render(); }
  }

  function start() {
    if (reduce) { p = target; v = 0; render(); return; }
    if (raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function settle() {
    if (p >= THRESHOLD) {
      confirmed = true;
      target = 1;
      label.textContent = 'Fare confirmed · token punched';
    } else {
      confirmed = false;
      target = 0;
      label.textContent = 'Slide to confirm fare';
    }
    start();
    render();
  }

  function onDown(e) {
    if (confirmed) return;
    dragging = true;
    dragStartX = e.clientX;
    dragStartP = p;
    try { knob.setPointerCapture(e.pointerId); } catch (err) { /* not supported */ }
    render();
  }
  function onMove(e) {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    p = Math.max(0, Math.min(1, dragStartP + dx / travel));
    target = p; v = 0;
    render();
  }
  function onUp(e) {
    if (!dragging) return;
    dragging = false;
    try { knob.releasePointerCapture(e.pointerId); } catch (err) { /* not supported */ }
    settle();
  }
  function onKey(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (confirmed) return;
      target = Math.min(1, Math.round((target + 0.12) * 100) / 100);
      start();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (confirmed) return;
      target = Math.max(0, Math.round((target - 0.12) * 100) / 100);
      start();
    } else if (e.key === 'Home') {
      e.preventDefault();
      confirmed = false; target = 0; label.textContent = 'Slide to confirm fare'; start(); render();
    } else if (e.key === 'End') {
      e.preventDefault();
      target = 1; start();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      settle();
    }
  }
  function onReset() {
    confirmed = false; dragging = false; target = 0; v = 0;
    label.textContent = 'Slide to confirm fare';
    p = 0;
    render();
  }

  knob.addEventListener('pointerdown', onDown);
  knob.addEventListener('pointermove', onMove);
  knob.addEventListener('pointerup', onUp);
  knob.addEventListener('pointercancel', onUp);
  knob.addEventListener('keydown', onKey);
  resetBtn.addEventListener('click', onReset);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(track); }
  else window.addEventListener('resize', measure);

  measure();
  render();

  return function () {
    alive = false;
    if (raf) window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    knob.removeEventListener('pointerdown', onDown);
    knob.removeEventListener('pointermove', onMove);
    knob.removeEventListener('pointerup', onUp);
    knob.removeEventListener('pointercancel', onUp);
    knob.removeEventListener('keydown', onKey);
    resetBtn.removeEventListener('click', onReset);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-fsc',
  componentName: 'FareSlideConfirm'
});

export const mount = component.mount;
export const code = component.code;
export default component;
