import { define } from '../_kit.js';

/* 03 — Diffraction disc tilt
   A clear CD jewel disc whose conic diffraction sheen turns with the pointer,
   the arrow keys or a Spin button. Clicking the disc flips the sheen direction;
   the Sleeve/Data buttons change the printed face. Reduced motion draws one
   frame and keeps the keyboard controls working. */

export const meta = {
  slug: 'diffraction-disc-tilt',
  name: 'Diffraction disc tilt',
  group: 'Spatial Archives & Media Cases',
  blurb: 'A clear jewel disc with a conic diffraction sheen that rotates with the pointer, the arrow keys or a Spin button. Flipping the sheen switches the rainbow direction, and the disc reads back its angle and press finish as it turns.',
  hint: 'drag or move across the disc · press Spin · try the arrow keys'
};

const html = `
<div class="fx-ddt__inner" data-root>
  <div class="fx-ddt__wrap">
    <div class="fx-ddt__glow" aria-hidden="true"></div>
    <div class="fx-ddt__disc" data-disc tabindex="0" role="slider" aria-label="Disc rotation" aria-valuemin="0" aria-valuemax="360" aria-valuenow="24">
      <i class="fx-ddt__sheen" aria-hidden="true"></i>
      <i class="fx-ddt__grooves" aria-hidden="true"></i>
      <i class="fx-ddt__hole" aria-hidden="true"></i>
      <span class="fx-ddt__label"><b>Nocturne Array</b><em>Night Ferry · 2024</em></span>
      <i class="fx-ddt__spark" aria-hidden="true"></i>
    </div>
  </div>
  <div class="fx-ddt__bar">
    <p class="fx-ddt__read" data-read>Angle 24° · Gold press</p>
    <div class="fx-ddt__btns">
      <button class="fx-ddt__btn" type="button" data-flip-btn aria-pressed="false">Flip sheen</button>
      <button class="fx-ddt__btn fx-ddt__btn--go" type="button" data-spin aria-pressed="false">Spin</button>
    </div>
  </div>
</div>
`;

const css = `
.fx-ddt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-ddt,.fx-ddt *,.fx-ddt *::before,.fx-ddt *::after{box-sizing:border-box}
.fx-ddt__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;background:radial-gradient(70% 64% at 50% 42%,#182334 0%,#0C0F14 62%,#070A0F 100%)}
.fx-ddt__wrap{position:relative;display:grid;place-items:center;width:min(76cqw,270px);aspect-ratio:1;flex:none}
.fx-ddt__glow{position:absolute;inset:-10%;border-radius:50%;background:conic-gradient(from 30deg,rgba(245,158,11,.3),rgba(125,211,252,.32),rgba(253,230,138,.24),rgba(245,158,11,.3));filter:blur(26px);opacity:.6}
.fx-ddt__disc{position:relative;width:100%;height:100%;border-radius:50%;cursor:grab;outline:none;touch-action:manipulation;transform:rotate(var(--ang,24deg));transition:transform .12s linear,box-shadow .35s;box-shadow:0 22px 44px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.4);background:conic-gradient(from var(--sheen,0deg),#7DD3FC,#F59E0B,#FDE68A,#7DD3FC,#38BDF8,#F59E0B,#7DD3FC)}
.fx-ddt__disc:active{cursor:grabbing}
.fx-ddt__disc:focus-visible{outline:2px solid #F59E0B;outline-offset:5px}
.fx-ddt__sheen{position:absolute;inset:4%;border-radius:50%;background:conic-gradient(from var(--sheen,40deg),rgba(12,15,20,.86) 0deg,rgba(12,15,20,.18) 46deg,rgba(253,230,138,.96) 92deg,rgba(125,211,252,.94) 150deg,rgba(12,15,20,.3) 208deg,rgba(245,158,11,.92) 262deg,rgba(12,15,20,.82) 318deg,rgba(12,15,20,.86) 360deg);mix-blend-mode:screen;opacity:.94;transition:opacity .3s}
.fx-ddt[data-flip="on"] .fx-ddt__sheen{transform:scaleX(-1);background:conic-gradient(from var(--sheen,40deg),rgba(125,211,252,.94) 12deg,rgba(12,15,20,.24) 70deg,rgba(245,158,11,.95) 132deg,rgba(12,15,20,.82) 206deg,rgba(253,230,138,.95) 268deg,rgba(125,211,252,.9) 322deg,rgba(12,15,20,.86) 360deg)}
.fx-ddt__grooves{position:absolute;inset:10%;border-radius:50%;background:repeating-radial-gradient(circle,rgba(234,240,246,.16) 0 1px,transparent 1px 4px);opacity:.55}
.fx-ddt__hole{position:absolute;left:50%;top:50%;width:22%;height:22%;margin:-11% 0 0 -11%;border-radius:50%;background:radial-gradient(circle at 40% 36%,#2A3A4C 0 28%,#0C0F14 30% 100%);box-shadow:inset 0 0 0 3px rgba(234,240,246,.22),0 0 0 2px rgba(12,15,20,.5)}
.fx-ddt__label{position:absolute;left:50%;top:16%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:1px;padding:3px 9px;border-radius:999px;background:rgba(12,15,20,.62);border:1px solid rgba(234,240,246,.18);backdrop-filter:blur(6px);pointer-events:none;white-space:nowrap}
.fx-ddt__label b{font-size:8px;font-weight:700;letter-spacing:.02em;color:#F6F8FB}
.fx-ddt__label em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;color:#FDE68A}
.fx-ddt__spark{position:absolute;left:50%;top:50%;width:84%;height:1px;margin-top:-0.5px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform-origin:0 50%;transform:rotate(108deg);pointer-events:none;opacity:.45}
.fx-ddt__bar{display:flex;align-items:center;justify-content:space-between;gap:10px;width:min(100%,330px)}
.fx-ddt__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#7DD3FC;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-ddt__btns{display:flex;gap:6px;flex:none}
.fx-ddt__btn{appearance:none;min-height:44px;padding:0 13px;border-radius:999px;border:1px solid rgba(234,240,246,.2);background:rgba(234,240,246,.05);color:#EAF0F6;font-family:inherit;font-size:11px;font-weight:600;letter-spacing:-.01em;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,border-color .22s,color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-ddt__btn:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-ddt__btn:active{transform:scale(.95)}
@media (hover:hover){.fx-ddt__btn:hover{background:rgba(245,158,11,.16);border-color:rgba(245,158,11,.55);color:#FDE68A}}
.fx-ddt__btn[aria-pressed="true"]{background:#F59E0B;border-color:#F59E0B;color:#1A1206}
.fx-ddt__btn--go[aria-pressed="true"]{background:#7DD3FC;border-color:#7DD3FC;color:#082F49}
@container (max-width:390px){
  .fx-ddt__inner{gap:10px;padding:12px}
  .fx-ddt__wrap{width:min(64cqw,200px)}
  .fx-ddt__bar{flex-direction:column;gap:8px}
}
@media (prefers-reduced-motion:reduce){
  .fx-ddt__disc,.fx-ddt__btn,.fx-ddt__sheen{transition:none !important}
}
`;

const twHtml = `
<div class="fx-ddt__inner absolute inset-0 flex flex-col items-center justify-center gap-3.5 p-4" data-root>
  <div class="fx-ddt__wrap relative grid place-items-center">
    <div class="fx-ddt__glow absolute" aria-hidden="true"></div>
    <div class="fx-ddt__disc" data-disc tabindex="0" role="slider" aria-label="Disc rotation" aria-valuemin="0" aria-valuemax="360" aria-valuenow="24">
      <i class="fx-ddt__sheen" aria-hidden="true"></i>
      <i class="fx-ddt__grooves" aria-hidden="true"></i>
      <i class="fx-ddt__hole" aria-hidden="true"></i>
      <span class="fx-ddt__label"><b>Nocturne Array</b><em>Night Ferry · 2024</em></span>
      <i class="fx-ddt__spark" aria-hidden="true"></i>
    </div>
  </div>
  <div class="fx-ddt__bar flex w-full max-w-[330px] items-center justify-between gap-2.5">
    <p class="fx-ddt__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read>Angle 24° · Gold press</p>
    <div class="fx-ddt__btns flex flex-none gap-1.5">
      <button class="fx-ddt__btn min-h-11 cursor-pointer touch-manipulation rounded-full px-3 text-[11px] font-semibold" type="button" data-flip-btn aria-pressed="false">Flip sheen</button>
      <button class="fx-ddt__btn fx-ddt__btn--go min-h-11 cursor-pointer touch-manipulation rounded-full px-3 text-[11px] font-semibold" type="button" data-spin aria-pressed="false">Spin</button>
    </div>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const disc = root.querySelector('[data-disc]');
  const readEl = root.querySelector('[data-read]');
  const flipBtn = root.querySelector('[data-flip-btn]');
  const spinBtn = root.querySelector('[data-spin]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const FINISHES = ['Gold press', 'Ice press', 'Amber foil', 'Silver first run'];
  let angle = 24;
  let spin = false;
  let raf = 0;
  let last = 0;
  let alive = true;
  let dragging = false;
  let startX = 0;
  let startAngle = 24;

  function paint() {
    const a = ((angle % 360) + 360) % 360;
    disc.style.setProperty('--ang', a.toFixed(1) + 'deg');
    disc.style.setProperty('--sheen', (a * 1.7).toFixed(1) + 'deg');
    const finish = FINISHES[Math.floor(a / 90) % FINISHES.length];
    readEl.textContent = 'Angle ' + Math.round(a) + '° · ' + finish;
    disc.setAttribute('aria-valuenow', String(Math.round(a)));
  }

  function loop(now) {
    raf = 0;
    if (!alive || !spin) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    angle += dt * 118;
    paint();
    raf = window.requestAnimationFrame(loop);
  }
  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function fromPointer(clientX) {
    const r = disc.getBoundingClientRect();
    const x = (clientX - r.left) / Math.max(1, r.width);
    angle = Math.round(((x * 2 - 1) * 180 + 180) % 360);
    paint();
  }
  function onMove(e) { fromPointer(e.clientX); }
  function onDown(e) {
    dragging = true;
    startX = e.clientX;
    startAngle = angle;
    disc.setPointerCapture && disc.setPointerCapture(e.pointerId);
    fromPointer(e.clientX);
  }
  function onUp() { dragging = false; }
  function onKey(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { angle += 15; paint(); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { angle -= 15; paint(); e.preventDefault(); }
  }
  function onFlip() {
    const on = flipBtn.getAttribute('aria-pressed') !== 'true';
    flipBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    root.setAttribute('data-flip', on ? 'on' : 'off');
    flipBtn.textContent = on ? 'Ice sheen' : 'Flip sheen';
  }
  function onSpin() {
    spin = spinBtn.getAttribute('aria-pressed') !== 'true';
    spinBtn.setAttribute('aria-pressed', spin ? 'true' : 'false');
    spinBtn.textContent = spin ? 'Pause' : 'Spin';
    if (spin) start(); else stop();
  }

  disc.addEventListener('pointermove', onMove);
  disc.addEventListener('pointerdown', onDown);
  disc.addEventListener('pointerup', onUp);
  disc.addEventListener('pointercancel', onUp);
  disc.addEventListener('keydown', onKey);
  flipBtn.addEventListener('click', onFlip);
  spinBtn.addEventListener('click', onSpin);

  paint();
  return function () {
    alive = false;
    stop();
    disc.removeEventListener('pointermove', onMove);
    disc.removeEventListener('pointerdown', onDown);
    disc.removeEventListener('pointerup', onUp);
    disc.removeEventListener('pointercancel', onUp);
    disc.removeEventListener('keydown', onKey);
    flipBtn.removeEventListener('click', onFlip);
    spinBtn.removeEventListener('click', onSpin);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ddt',
  componentName: 'DiffractionDiscTilt'
});

export const mount = component.mount;
export const code = component.code;
export default component;
