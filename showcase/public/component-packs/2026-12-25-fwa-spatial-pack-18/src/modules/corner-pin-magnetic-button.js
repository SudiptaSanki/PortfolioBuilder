import { define } from '../_kit.js';

/* 23 — Corner-pin magnetic button
   A button pinned to the corner of the stage that leans toward the pointer
   when it comes within reach, like a magnet under the surface. Clicking pins
   it in place (or releases it); the pin dot and readout report the pull. */

export const meta = {
  slug: 'corner-pin-magnetic-button',
  name: 'Corner-pin magnetic button',
  group: 'Print Tickets & Tactile Controls',
  blurb: 'A button pinned to the corner of the stage that leans toward the pointer whenever it comes within reach, with a pin dot that tracks the pull. Clicking locks it pinned in place, or releases it, and the readout reports distance and state.',
  hint: 'move near the corner button · click to pin or release'
};

const html = `
<div class="fx-cpm__inner" data-root>
  <div class="fx-cpm__stage" data-stage>
    <span class="fx-cpm__grid" aria-hidden="true"></span>
    <span class="fx-cpm__pin" data-pin aria-hidden="true"><i></i></span>
    <button class="fx-cpm__btn" type="button" data-btn aria-pressed="false">
      <span class="fx-cpm__icon" aria-hidden="true"><i></i></span>
      <span class="fx-cpm__label" data-label>Pin this</span>
    </button>
    <p class="fx-cpm__hintline" data-read>Magnet idle · pull 0 px</p>
  </div>
  <p class="fx-cpm__hint">The corner button leans toward the pointer within 170px</p>
</div>
`;

const css = `
.fx-cpm{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-cpm,.fx-cpm *,.fx-cpm *::before,.fx-cpm *::after{box-sizing:border-box}
.fx-cpm__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:16px;background:radial-gradient(86% 80% at 50% 36%,#172433 0%,#0C0F14 62%,#080B10 100%)}
.fx-cpm__stage{position:relative;flex:1;min-height:0;border-radius:18px;border:1px solid rgba(234,240,246,.1);overflow:hidden;background:#0B1119;cursor:crosshair;touch-action:none}
.fx-cpm__grid{position:absolute;inset:0;background:radial-gradient(circle at 1px 1px,rgba(234,240,246,.12) 1px,transparent 1.4px);background-size:22px 22px;mask-image:radial-gradient(80% 80% at 60% 50%,#000,transparent)}
.fx-cpm__btn{appearance:none;position:absolute;left:50%;top:50%;display:inline-flex;align-items:center;gap:10px;min-height:56px;padding:0 22px 0 12px;margin:-28px 0 0 -78px;border-radius:999px;border:1px solid rgba(245,158,11,.6);background:linear-gradient(160deg,#FDE68A,#F59E0B 58%,#B45309);color:#1A1206;font-family:inherit;font-size:14px;font-weight:700;letter-spacing:-.02em;cursor:pointer;outline:none;touch-action:manipulation;box-shadow:0 14px 28px rgba(0,0,0,.44),0 0 0 6px rgba(245,158,11,.1),inset 0 1px 0 rgba(255,255,255,.55);transform:translate(var(--mx,0px),var(--my,0px)) rotate(var(--rot,0deg));transition:transform .28s cubic-bezier(.2,1.35,.4,1),box-shadow .3s,background .24s,color .24s;will-change:transform}
.fx-cpm__btn:focus-visible{outline:2px solid #F59E0B;outline-offset:4px}
.fx-cpm__btn:active{box-shadow:0 6px 14px rgba(0,0,0,.44),inset 0 1px 0 rgba(255,255,255,.4)}
@media (hover:hover){.fx-cpm__btn:hover{box-shadow:0 18px 34px rgba(0,0,0,.5),0 0 0 8px rgba(245,158,11,.18),inset 0 1px 0 rgba(255,255,255,.6)}}
.fx-cpm__icon{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:rgba(26,18,6,.14);box-shadow:inset 0 0 0 1px rgba(26,18,6,.24)}
.fx-cpm__icon i{display:block;width:10px;height:10px;border-radius:50%;background:#1A1206;box-shadow:0 0 0 3px rgba(26,18,6,.2)}
.fx-cpm__pin{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;pointer-events:none;transform:translate(var(--px,0px),var(--py,0px));transition:transform .28s cubic-bezier(.2,1.35,.4,1)}
.fx-cpm__pin i{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(125,211,252,.7);box-shadow:0 0 0 5px rgba(125,211,252,.08)}
.fx-cpm__pin i::after{content:"";position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px 0 0 -2px;border-radius:50%;background:#7DD3FC}
.fx-cpm__btn.is-pinned{background:linear-gradient(160deg,#E0F2FE,#7DD3FC 58%,#0369A1);border-color:rgba(125,211,252,.8);box-shadow:0 10px 20px rgba(0,0,0,.4),0 0 0 7px rgba(125,211,252,.16),inset 0 1px 0 rgba(255,255,255,.55);transform:translate(0,0) rotate(0deg)}
.fx-cpm__btn.is-pinned .fx-cpm__icon{background:rgba(8,47,73,.16);box-shadow:inset 0 0 0 1px rgba(8,47,73,.3)}
.fx-cpm__btn.is-pinned .fx-cpm__icon i{background:#082F49;box-shadow:0 0 0 3px rgba(8,47,73,.2)}
.fx-cpm__hintline{position:absolute;left:14px;bottom:12px;margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#7DD3FC;font-variant-numeric:tabular-nums;pointer-events:none}
.fx-cpm__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(183,194,207,.62);text-transform:uppercase}
@container (max-width:390px){
  .fx-cpm__inner{padding:10px;gap:6px}
  .fx-cpm__btn{font-size:12.5px;min-height:52px;padding:0 16px 0 9px;margin:-26px 0 0 -64px}
  .fx-cpm__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-cpm__btn,.fx-cpm__pin{transition:none !important}
}
`;

const twHtml = `
<div class="fx-cpm__inner absolute inset-0 flex flex-col gap-2 p-4" data-root>
  <div class="fx-cpm__stage relative min-h-0 flex-1 cursor-crosshair touch-none overflow-hidden rounded-2xl" data-stage>
    <span class="fx-cpm__grid absolute inset-0" aria-hidden="true"></span>
    <span class="fx-cpm__pin absolute left-1/2 top-1/2" data-pin aria-hidden="true"><i></i></span>
    <button class="fx-cpm__btn absolute left-1/2 top-1/2 inline-flex cursor-pointer touch-manipulation items-center gap-2.5 rounded-full font-bold" type="button" data-btn aria-pressed="false">
      <span class="fx-cpm__icon grid size-8 place-items-center rounded-full" aria-hidden="true"><i></i></span>
      <span class="fx-cpm__label" data-label>Pin this</span>
    </button>
    <p class="fx-cpm__hintline pointer-events-none absolute bottom-3 left-3.5 m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read>Magnet idle · pull 0 px</p>
  </div>
  <p class="fx-cpm__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">The corner button leans toward the pointer within 170px</p>
</div>
`;

const twCss = css;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const btn = root.querySelector('[data-btn]');
  const label = root.querySelector('[data-label]');
  const readEl = root.querySelector('[data-read]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  let pinned = false;
  let mx = 0;
  let my = 0;

  function paintRead(pull) {
    readEl.textContent = pinned ? 'Pinned · magnet released' : 'Magnet ' + (pull > 2 ? 'engaged' : 'idle') + ' · pull ' + Math.round(pull) + ' px';
    root.setAttribute('data-pull', String(Math.round(pull)));
  }

  function onMove(e) {
    if (pinned) return;
    const sr = stage.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    const cx = br.left + br.width / 2;
    const cy = br.top + br.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const reach = 170;
    if (dist < reach && dist > 0.5) {
      const force = Math.pow(1 - dist / reach, 1.4) * 26;
      mx = (dx / dist) * force;
      my = (dy / dist) * force;
    } else {
      mx = 0;
      my = 0;
    }
    if (reduce) { mx *= 0.45; my *= 0.45; }
    btn.style.setProperty('--mx', mx.toFixed(1) + 'px');
    btn.style.setProperty('--my', my.toFixed(1) + 'px');
    btn.style.setProperty('--rot', ((mx / 26) * 4).toFixed(2) + 'deg');
    const pin = root.querySelector('[data-pin]');
    pin.style.setProperty('--px', (mx * 0.7).toFixed(1) + 'px');
    pin.style.setProperty('--py', (my * 0.7).toFixed(1) + 'px');
    paintRead(Math.sqrt(mx * mx + my * my));
  }
  function onLeave() {
    if (pinned) return;
    mx = 0;
    my = 0;
    btn.style.setProperty('--mx', '0px');
    btn.style.setProperty('--my', '0px');
    btn.style.setProperty('--rot', '0deg');
    paintRead(0);
  }
  function onBtn(e) {
    e.stopPropagation();
    pinned = !pinned;
    btn.classList.toggle('is-pinned', pinned);
    btn.setAttribute('aria-pressed', pinned ? 'true' : 'false');
    label.textContent = pinned ? 'Pinned' : 'Pin this';
    if (pinned) {
      btn.style.setProperty('--mx', '0px');
      btn.style.setProperty('--my', '0px');
      paintRead(0);
    } else {
      onLeave();
    }
  }

  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerleave', onLeave);
  btn.addEventListener('click', onBtn);
  paintRead(0);

  return function () {
    stage.removeEventListener('pointermove', onMove);
    stage.removeEventListener('pointerleave', onLeave);
    btn.removeEventListener('click', onBtn);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cpm',
  componentName: 'CornerPinMagneticButton'
});

export const mount = component.mount;
export const code = component.code;
export default component;
