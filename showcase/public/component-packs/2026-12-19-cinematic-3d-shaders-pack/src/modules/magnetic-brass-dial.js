import { define } from '../_kit.js';

/* 13 — Magnetic brass dial
   A knurled brass exposure dial with 25 detents from -3.0 to +3.0 EV.
   Dragging turns it under a real magnetic pull toward each detent;
   releasing lets a spring settle it with a small overshoot. Arrows
   step detents, Home / End jump to the ends. */

export const meta = {
  slug: 'magnetic-brass-dial',
  name: 'Magnetic brass dial',
  group: 'Physics & Tactile Controls',
  blurb: 'A knurled brass exposure dial with 25 detents between −3 and +3 EV. Drag to spin it against a magnetic pull that eases toward each detent, then release and a damped spring settles it with a small overshoot. Arrow keys step detents.',
  hint: 'drag the dial · arrows step detents · Home / End'
};

const TICKS = Array.from({ length: 25 }, (_, i) => '<i data-tick="' + i + '"></i>').join('');

const html = `
<div class="fx-mb" data-root>
  <span class="fx-mb__plate" aria-hidden="true"></span>

  <div class="fx-mb__dial" data-dial tabindex="0" role="slider" aria-label="Exposure dial" aria-valuemin="-3" aria-valuemax="3" aria-valuenow="0.25" aria-valuetext="Plus 0.25 EV">
    <span class="fx-mb__ticks" data-ticks aria-hidden="true">${TICKS}</span>
    <span class="fx-mb__ring" aria-hidden="true"></span>
    <span class="fx-mb__knob" data-knob>
      <span class="fx-mb__knurl" aria-hidden="true"></span>
      <span class="fx-mb__face" aria-hidden="true">
        <span class="fx-mb__shine"></span>
        <span class="fx-mb__index"></span>
        <span class="fx-mb__mark"><b data-value>+0.25</b><i>EV</i></span>
      </span>
    </span>
  </div>

  <div class="fx-mb__hud">
    <span class="fx-mb__tag"><i aria-hidden="true"></i>MAGNETIC BRASS · 25 DETENTS</span>
    <span class="fx-mb__read" data-read>EV +0.25 · DETENT 14 / 25</span>
  </div>

  <div class="fx-mb__keys">
    <button class="fx-mb__key" type="button" data-step="-1" aria-label="One detent down">− 0.25</button>
    <button class="fx-mb__key" type="button" data-step="1" aria-label="One detent up">+ 0.25</button>
    <button class="fx-mb__key" type="button" data-zero>Zero</button>
    <span class="fx-mb__note" data-note>DRAG THE KNOB · MAGNETIC PULL ON</span>
  </div>
</div>
`;

const css = `
.fx-mb{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(70% 66% at 50% 44%,#1B1613,#0A090C 78%);color:#F5F0E6;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-mb,.fx-mb *,.fx-mb *::before,.fx-mb *::after{box-sizing:border-box}
.fx-mb [data-root]{position:absolute;inset:0}
.fx-mb__plate{position:absolute;inset:-4%;pointer-events:none;
  background:repeating-linear-gradient(112deg,rgba(245,240,230,.03) 0 1px,transparent 1px 7px),
    radial-gradient(60% 50% at 50% 48%,rgba(244,184,96,.1),transparent 70%)}
.fx-mb__dial{position:absolute;left:50%;top:50%;width:min(52cqh,44cqw);aspect-ratio:1;transform:translate(-50%,-56%);
  display:grid;place-items:center;cursor:grab;outline:none;touch-action:none;user-select:none}
.fx-mb__dial:active{cursor:grabbing}
.fx-mb__dial:focus-visible .fx-mb__ring{box-shadow:0 0 0 2px #6FE3F2,inset 0 0 0 1px rgba(244,184,96,.5)}
.fx-mb__ticks{position:absolute;inset:0;display:block;pointer-events:none}
.fx-mb__ticks i{position:absolute;left:50%;top:50%;width:2px;height:9px;border-radius:1px;
  background:rgba(245,240,230,.26);transform-origin:50% 50%;
  transform:translate(-50%,-50%) rotate(var(--r)) translateY(calc(var(--rad,120px) * -1))}
.fx-mb__ticks i:nth-child(1){--r:-180deg}
.fx-mb__ticks i:nth-child(2){--r:-165deg}
.fx-mb__ticks i:nth-child(3){--r:-150deg}
.fx-mb__ticks i:nth-child(4){--r:-135deg}
.fx-mb__ticks i:nth-child(5){--r:-120deg}
.fx-mb__ticks i:nth-child(6){--r:-105deg}
.fx-mb__ticks i:nth-child(7){--r:-90deg}
.fx-mb__ticks i:nth-child(8){--r:-75deg}
.fx-mb__ticks i:nth-child(9){--r:-60deg}
.fx-mb__ticks i:nth-child(10){--r:-45deg}
.fx-mb__ticks i:nth-child(11){--r:-30deg}
.fx-mb__ticks i:nth-child(12){--r:-15deg}
.fx-mb__ticks i:nth-child(13){--r:0deg}
.fx-mb__ticks i:nth-child(14){--r:15deg}
.fx-mb__ticks i:nth-child(15){--r:30deg}
.fx-mb__ticks i:nth-child(16){--r:45deg}
.fx-mb__ticks i:nth-child(17){--r:60deg}
.fx-mb__ticks i:nth-child(18){--r:75deg}
.fx-mb__ticks i:nth-child(19){--r:90deg}
.fx-mb__ticks i:nth-child(20){--r:105deg}
.fx-mb__ticks i:nth-child(21){--r:120deg}
.fx-mb__ticks i:nth-child(22){--r:135deg}
.fx-mb__ticks i:nth-child(23){--r:150deg}
.fx-mb__ticks i:nth-child(24){--r:165deg}
.fx-mb__ticks i:nth-child(25){--r:180deg}
.fx-mb__ticks i.is-on{background:#F4B860;box-shadow:0 0 8px rgba(244,184,96,.8);height:12px;margin-top:-6px}
.fx-mb__ring{position:absolute;inset:11%;border-radius:50%;
  background:conic-gradient(from 210deg,#3B2E1F,#8C6A3A 12%,#E6C17C 24%,#8C6A3A 38%,#4A3823 52%,#B98C4C 66%,#F0D293 76%,#73552F 88%,#3B2E1F);
  box-shadow:0 18px 36px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,230,180,.35),inset 0 0 24px rgba(0,0,0,.6);
  transition:box-shadow .3s}
.fx-mb:hover .fx-mb__ring{box-shadow:0 20px 40px rgba(0,0,0,.62),0 0 30px rgba(244,184,96,.28),inset 0 0 0 1px rgba(255,230,180,.5),inset 0 0 24px rgba(0,0,0,.6)}
.fx-mb__knob{position:relative;width:70%;height:70%;border-radius:50%;display:grid;place-items:center;
  will-change:transform;transform:rotate(0deg);
  background:radial-gradient(closest-side at 36% 28%,#5A452C,#2A2018 62%,#15100C 100%);
  box-shadow:0 10px 20px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,226,170,.3),inset 0 -6px 12px rgba(0,0,0,.7);
  transition:scale .2s}
.fx-mb__dial:active .fx-mb__knob{scale:.97}
.fx-mb__knurl{position:absolute;inset:0;border-radius:50%;
  background:repeating-conic-gradient(from 0deg,#3A2C1C 0deg 2.4deg,#9A7742 2.4deg 4deg,#2A1F14 4deg 6.4deg);
  -webkit-mask-image:radial-gradient(circle,transparent 62%,#000 64%,#000 96%,transparent 98%);
  mask-image:radial-gradient(circle,transparent 62%,#000 64%,#000 96%,transparent 98%)}
.fx-mb__face{position:relative;width:76%;height:76%;border-radius:50%;display:grid;place-items:center;
  background:radial-gradient(closest-side at 38% 30%,#B8935C,#6A4F2E 52%,#2E2216 100%);
  box-shadow:inset 0 1px 0 rgba(255,232,190,.5),inset 0 -4px 10px rgba(0,0,0,.6),0 2px 8px rgba(0,0,0,.5)}
.fx-mb__shine{position:absolute;inset:8%;border-radius:50%;pointer-events:none;
  background:conic-gradient(from 140deg,rgba(255,240,205,.5),transparent 20%,transparent 62%,rgba(255,240,205,.26) 78%,transparent 90%);
  mix-blend-mode:screen}
.fx-mb__index{position:absolute;left:50%;top:8%;width:3px;height:22%;margin-left:-1.5px;border-radius:2px;
  background:linear-gradient(180deg,#FFF3D6,#F4B860);box-shadow:0 0 10px rgba(244,184,96,.75)}
.fx-mb__mark{display:grid;justify-items:center;gap:1px;font-family:'Silkscreen',ui-monospace,monospace;letter-spacing:.06em}
.fx-mb__mark b{font-size:clamp(11px,3.4cqh,17px);font-weight:400;color:#1B1207}
.fx-mb__mark i{font-style:normal;font-size:5.5px;color:rgba(27,18,7,.66)}
.fx-mb__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-mb__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.6);border:1px solid rgba(245,240,230,.2);backdrop-filter:blur(6px)}
.fx-mb__tag i{width:5px;height:5px;border-radius:50%;background:#F4B860;box-shadow:0 0 7px #F4B860}
.fx-mb__read{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
.fx-mb__keys{position:absolute;left:0;right:0;bottom:24px;z-index:4;display:flex;align-items:center;justify-content:center;gap:8px}
.fx-mb__key{appearance:none;cursor:pointer;padding:6px 11px 5px;border-radius:2px;
  border:1px solid rgba(245,240,230,.26);background:rgba(10,9,12,.66);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.07em;text-transform:uppercase;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-mb__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.12);transform:translateY(-1px)}
.fx-mb__key:active{transform:translateY(0) scale(.97)}
.fx-mb__note{position:absolute;left:0;right:0;bottom:8px;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.5)}
@container (max-width:460px){
  .fx-mb__dial{width:min(50cqh,54cqw);transform:translate(-50%,-56%)}
  .fx-mb__keys{bottom:26px}
}
@media (prefers-reduced-motion: reduce){
  .fx-mb__knob,.fx-mb__ring,.fx-mb__key{transition:none}
}
`;

const twHtml = `
<div class="fx-mb relative h-full w-full overflow-hidden bg-[radial-gradient(70%_66%_at_50%_44%,#1B1613,#0A090C_78%)] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="fx-mb__dial absolute left-1/2 top-1/2 grid aspect-square w-[min(52cqh,44cqw)] -translate-x-1/2 -translate-y-[56%] cursor-grab place-items-center outline-none select-none touch-none" data-dial tabindex="0" role="slider" aria-label="Exposure dial" aria-valuemin="-3" aria-valuemax="3" aria-valuenow="0.25" aria-valuetext="Plus 0.25 EV">
    <span class="fx-mb__ticks pointer-events-none absolute inset-0 block" data-ticks aria-hidden="true">${TICKS}</span>
    <span class="fx-mb__ring absolute inset-[11%] rounded-full bg-[conic-gradient(from_210deg,#3B2E1F,#8C6A3A_12%,#E6C17C_24%,#8C6A3A_38%,#4A3823_52%,#B98C4C_66%,#F0D293_76%,#73552F_88%,#3B2E1F)] shadow-[0_18px_36px_rgba(0,0,0,0.6),inset_0_0_0_1px_rgba(255,230,180,0.35)]" aria-hidden="true"></span>
    <span class="fx-mb__knob relative grid size-[70%] place-items-center rounded-full bg-[radial-gradient(closest-side_at_36%_28%,#5A452C,#2A2018_62%,#15100C_100%)] shadow-[0_10px_20px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,226,170,0.3),inset_0_-6px_12px_rgba(0,0,0,0.7)]" data-knob>
      <span class="fx-mb__knurl absolute inset-0 rounded-full bg-[repeating-conic-gradient(from_0deg,#3A2C1C_0deg_2.4deg,#9A7742_2.4deg_4deg,#2A1F14_4deg_6.4deg)] [mask-image:radial-gradient(circle,transparent_62%,#000_64%,#000_96%,transparent_98%)]" aria-hidden="true"></span>
      <span class="fx-mb__face relative grid size-[76%] place-items-center rounded-full bg-[radial-gradient(closest-side_at_38%_30%,#B8935C,#6A4F2E_52%,#2E2216_100%)] shadow-[inset_0_1px_0_rgba(255,232,190,0.5),inset_0_-4px_10px_rgba(0,0,0,0.6)]" aria-hidden="true">
        <span class="pointer-events-none absolute left-1/2 top-[8%] h-[22%] w-[3px] -ml-[1.5px] rounded-sm bg-[linear-gradient(180deg,#FFF3D6,#F4B860)] shadow-[0_0_10px_rgba(244,184,96,0.75)]"></span>
        <span class="grid justify-items-center gap-px font-[Silkscreen,ui-monospace,monospace] tracking-[0.06em]"><b class="text-[clamp(11px,3.4cqh,17px)] font-normal text-[#1B1207]" data-value>+0.25</b><i class="text-[5.5px] not-italic text-[rgba(27,18,7,0.66)]">EV</i></span>
      </span>
    </span>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.6)] px-2 pb-[3px] pt-1 backdrop-blur-[6px]"><i class="size-[5px] rounded-full bg-[#F4B860] shadow-[0_0_7px_#F4B860]" aria-hidden="true"></i>MAGNETIC BRASS · 25 DETENTS</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-read>EV +0.25 · DETENT 14 / 25</span>
  </div>

  <div class="absolute inset-x-0 bottom-6 z-[4] flex items-center justify-center gap-2">
    <button class="fx-mb__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-step="-1" aria-label="One detent down">− 0.25</button>
    <button class="fx-mb__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-step="1" aria-label="One detent up">+ 0.25</button>
    <button class="fx-mb__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-zero>Zero</button>
  </div>

  <p class="absolute inset-x-0 bottom-2 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/50" data-note>DRAG THE KNOB · MAGNETIC PULL ON</p>
</div>
`;

const twCss = `
.fx-mb__ticks i{position:absolute;left:50%;top:50%;width:2px;height:9px;border-radius:1px;background:rgba(245,240,230,0.26);transform-origin:50%_50%;transform:translate(-50%,-50%)_rotate(var(--r))_translateY(calc(var(--rad,120px)*-1))}
.fx-mb__ticks i:nth-child(1){--r:-180deg}.fx-mb__ticks i:nth-child(2){--r:-165deg}.fx-mb__ticks i:nth-child(3){--r:-150deg}.fx-mb__ticks i:nth-child(4){--r:-135deg}.fx-mb__ticks i:nth-child(5){--r:-120deg}.fx-mb__ticks i:nth-child(6){--r:-105deg}.fx-mb__ticks i:nth-child(7){--r:-90deg}.fx-mb__ticks i:nth-child(8){--r:-75deg}.fx-mb__ticks i:nth-child(9){--r:-60deg}.fx-mb__ticks i:nth-child(10){--r:-45deg}.fx-mb__ticks i:nth-child(11){--r:-30deg}.fx-mb__ticks i:nth-child(12){--r:-15deg}.fx-mb__ticks i:nth-child(13){--r:0deg}.fx-mb__ticks i:nth-child(14){--r:15deg}.fx-mb__ticks i:nth-child(15){--r:30deg}.fx-mb__ticks i:nth-child(16){--r:45deg}.fx-mb__ticks i:nth-child(17){--r:60deg}.fx-mb__ticks i:nth-child(18){--r:75deg}.fx-mb__ticks i:nth-child(19){--r:90deg}.fx-mb__ticks i:nth-child(20){--r:105deg}.fx-mb__ticks i:nth-child(21){--r:120deg}.fx-mb__ticks i:nth-child(22){--r:135deg}.fx-mb__ticks i:nth-child(23){--r:150deg}.fx-mb__ticks i:nth-child(24){--r:165deg}.fx-mb__ticks i:nth-child(25){--r:180deg}
.fx-mb__ticks i.is-on{background:#F4B860;box-shadow:0_0_8px_rgba(244,184,96,0.8);height:12px;margin-top:-6px}
.fx-mb__knob{will-change:transform;transition:scale_0.2s}
.fx-mb__dial:active .fx-mb__knob{scale:0.97}
.fx-mb__ring{transition:box-shadow_0.3s}
.fx-mb:hover .fx-mb__ring{box-shadow:0_20px_40px_rgba(0,0,0,0.62),0_0_30px_rgba(244,184,96,0.28),inset_0_0_0_1px_rgba(255,230,180,0.5)}
.fx-mb__key{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-mb__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.12);transform:translateY(-1px)}
@media (prefers-reduced-motion: reduce){.fx-mb__knob,.fx-mb__ring,.fx-mb__key{transition:none}}
`;

function setup(root) {
  const dial = root.querySelector('[data-dial]');
  const knob = root.querySelector('[data-knob]');
  const ticks = Array.from(root.querySelectorAll('[data-tick]'));
  const valueEl = root.querySelector('[data-value]');
  const read = root.querySelector('[data-read]');
  const note = root.querySelector('[data-note]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COUNT = 25;
  const STEP = 15;
  let index = 13;
  let angle = (index - 12) * STEP;
  let vel = 0;
  let dragging = false;
  let lastAngle = 0;
  let raf = 0;
  const ticksWrap = root.querySelector('[data-ticks]');

  function sizeTicks() {
    const rect = dial.getBoundingClientRect();
    const rad = Math.max(24, rect.width / 2 - 7);
    ticksWrap.style.setProperty('--rad', rad.toFixed(1) + 'px');
  }

  function fmt(v) {
    const s = (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(2);
    return s;
  }

  function paint() {
    knob.style.transform = 'rotate(' + angle.toFixed(2) + 'deg)';
    let nearest = Math.round(angle / STEP) + 12;
    nearest = Math.max(0, Math.min(COUNT - 1, nearest));
    ticks.forEach((tick, i) => tick.classList.toggle('is-on', i === nearest));
    const detent = Math.round(angle / STEP) + 12;
    const value = (angle / STEP) * 0.25;
    valueEl.textContent = fmt(value);
    read.textContent = 'EV ' + fmt(value) + ' · DETENT ' + (detent + 1) + ' / 25';
    dial.setAttribute('aria-valuenow', value.toFixed(2));
    dial.setAttribute('aria-valuetext', (value >= 0 ? 'Plus ' : 'Minus ') + Math.abs(value).toFixed(2) + ' EV');
  }

  function loop() {
    raf = 0;
    if (dragging) {
      // magnetic detent pull while dragging
      const detentAngle = Math.round(angle / STEP) * STEP;
      angle += (detentAngle - angle) * 0.06;
      paint();
      raf = window.requestAnimationFrame(loop);
      return;
    }
    const target = Math.round(angle / STEP) * STEP;
    const diff = target - angle;
    if (reduce) {
      angle = target;
      vel = 0;
      paint();
      return;
    }
    vel = (vel + diff * 0.22) * 0.72;
    angle += vel;
    if (Math.abs(diff) < 0.03 && Math.abs(vel) < 0.03) {
      angle = target;
      vel = 0;
      paint();
      return;
    }
    paint();
    raf = window.requestAnimationFrame(loop);
  }

  function kick() {
    if (!raf) raf = window.requestAnimationFrame(loop);
  }

  function pointerAngle(event) {
    const rect = dial.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(event.clientY - cy, event.clientX - cx) * 180) / Math.PI;
  }

  function onDown(event) {
    dragging = true;
    lastAngle = pointerAngle(event);
    angle = Math.round(angle / STEP) * STEP;
    try { dial.setPointerCapture(event.pointerId); } catch (error) { /* noop */ }
    note.textContent = 'MAGNETIC PULL · DRAG AROUND THE KNOB';
    kick();
  }
  function onMove(event) {
    if (!dragging) return;
    const a = pointerAngle(event);
    let delta = a - lastAngle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    lastAngle = a;
    angle += delta;
    angle = Math.max(-180, Math.min(180, angle));
    kick();
  }
  function onUp() {
    if (!dragging) return;
    dragging = false;
    note.textContent = 'RELEASED · SPRING SETTLING';
    kick();
  }
  function step(delta) {
    index = Math.max(0, Math.min(COUNT - 1, Math.round(angle / STEP) + 12 + delta));
    angle = (index - 12) * STEP;
    vel = 0;
    paint();
  }
  function onKey(event) {
    if (event.key === 'ArrowUp' || event.key === 'ArrowRight') step(1);
    else if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') step(-1);
    else if (event.key === 'Home') { index = 0; angle = -180; paint(); }
    else if (event.key === 'End') { index = COUNT - 1; angle = 180; paint(); }
    else return;
    event.preventDefault();
  }
  function onStepClick(event) { step(Number(event.currentTarget.dataset.step)); }
  function onZero() { index = 12; angle = 0; vel = 0; paint(); note.textContent = 'ZEROED · EV 0.00'; }

  const stepKeys = Array.from(root.querySelectorAll('[data-step]'));
  const zero = root.querySelector('[data-zero]');
  dial.addEventListener('pointerdown', onDown);
  dial.addEventListener('pointermove', onMove);
  dial.addEventListener('pointerup', onUp);
  dial.addEventListener('pointercancel', onUp);
  dial.addEventListener('keydown', onKey);
  stepKeys.forEach((k) => k.addEventListener('click', onStepClick));
  zero.addEventListener('click', onZero);

  sizeTicks();
  paint();
  window.addEventListener('resize', sizeTicks);
  return () => {
    window.cancelAnimationFrame(raf);
    window.removeEventListener('resize', sizeTicks);
    dial.removeEventListener('pointerdown', onDown);
    dial.removeEventListener('pointermove', onMove);
    dial.removeEventListener('pointerup', onUp);
    dial.removeEventListener('pointercancel', onUp);
    dial.removeEventListener('keydown', onKey);
    stepKeys.forEach((k) => k.removeEventListener('click', onStepClick));
    zero.removeEventListener('click', onZero);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-mb',
  componentName: 'MagneticBrassDial'
});

export const mount = component.mount;
export const code = component.code;
export default component;
