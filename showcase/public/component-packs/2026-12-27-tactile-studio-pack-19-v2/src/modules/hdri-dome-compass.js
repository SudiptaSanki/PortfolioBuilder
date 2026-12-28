import { define } from '../_kit.js';

/* 15 — HDRI dome compass
   A top-down studio dome: a brass softbox orbits the compass ring and a chrome
   sphere at the centre relights in real time. Drag the softbox around the ring,
   click anywhere in the dome, drag the dial or use the arrow keys — the
   highlight, warm rim, floor shadow and visible softbox glow all follow the
   light. Snap 45° quantises the orbit. */

export const meta = {
  slug: 'hdri-dome-compass',
  name: 'HDRI dome compass',
  group: '7-FX Rendering Inspector Controls',
  use: '3D lighting key-light control',
  pairing: 'A top-down azimuth compass for a studio softbox or key light — the preview sphere relights as you drag it around the ring.',
  blurb: 'A top-down studio dome with a brass softbox you orbit around a compass ring. A chrome sphere at the centre relights in real time — specular highlight, warm rim, floor shadow and softbox glow all follow the light; Snap 45° quantises the orbit.',
  hint: 'drag the softbox around the ring · Snap 45° locks to 8 stops',
  keyboard: 'Arrow keys step ±5° (±45° with Snap 45° on); Home jumps to 0°; slider drag sets any angle; aria-valuetext announces degrees.',
  recipe: 'Read root[data-ang] (0–359) and feed it to your Three.js directional light: x = sin(rad), z = -cos(rad). Snap 45° quantises every pointer, key and slider update.'
};

const html = `
<div class="fx-tshd__inner" data-root>
  <div class="fx-tshd__top">
    <p class="fx-tshd__read" data-read aria-live="polite">Key light 142°</p>
    <span class="fx-tshd__tag">HDRI · softbox 40 cm</span>
  </div>
  <div class="fx-tshd__stage" data-stage>
    <div class="fx-tshd__orbit" data-orbit aria-hidden="true">
      <span class="fx-tshd__n">N</span><span class="fx-tshd__e">E</span><span class="fx-tshd__s">S</span><span class="fx-tshd__w">W</span>
      <span class="fx-tshd__tick"></span>
      <span class="fx-tshd__box" data-box><i></i></span>
    </div>
    <span class="fx-tshd__shadow" data-shadow aria-hidden="true"></span>
    <span class="fx-tshd__ball" data-ball aria-hidden="true"><i></i></span>
  </div>
  <div class="fx-tshd__bar">
    <div class="fx-tshd__dial" data-dial role="slider" tabindex="0" aria-label="Key light azimuth in degrees" aria-valuemin="0" aria-valuemax="359" aria-valuenow="142">
      <span class="fx-tshd__track" aria-hidden="true"></span>
      <span class="fx-tshd__fill" aria-hidden="true"></span>
      <span class="fx-tshd__thumb" aria-hidden="true"></span>
    </div>
    <button class="fx-tshd__snap" type="button" data-snap aria-pressed="false">Snap 45°</button>
  </div>
</div>
`;

const css = `
.fx-tshd{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tshd,.fx-tshd *,.fx-tshd *::before,.fx-tshd *::after{box-sizing:border-box}
.fx-tshd__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:13px 16px 12px;background:radial-gradient(86% 82% at 50% 40%,#1E252C 0%,#13171C 60%,#0B0E12 100%)}
.fx-tshd__top{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.fx-tshd__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tshd__tag{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;color:rgba(196,207,216,.54);white-space:nowrap}
.fx-tshd__stage{position:relative;flex:1;min-height:0;cursor:grab;touch-action:none;display:flex;align-items:center;justify-content:center;border-radius:14px;background:radial-gradient(70% 70% at 50% 46%,rgba(244,162,97,.1) 0%,rgba(18,21,26,0) 62%);overflow:hidden}
.fx-tshd__stage.is-drag{cursor:grabbing}
.fx-tshd__orbit{position:relative;width:206px;height:206px;flex:none;border-radius:50%;border:1px solid rgba(230,237,243,.18);box-shadow:inset 0 0 0 8px rgba(230,237,243,.03),0 18px 34px rgba(0,0,0,.34)}
.fx-tshd__orbit::before{content:"";position:absolute;inset:20px;border-radius:50%;border:1px dashed rgba(230,237,243,.16)}
.fx-tshd__orbit::after{content:"";position:absolute;left:50%;top:50%;width:100%;height:1px;background:linear-gradient(90deg,transparent,rgba(230,237,243,.14),transparent);transform:translateY(-.5px)}
.fx-tshd__n,.fx-tshd__e,.fx-tshd__s,.fx-tshd__w{position:absolute;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;font-weight:700;letter-spacing:.08em;color:rgba(196,207,216,.72);z-index:2}
.fx-tshd__n{left:50%;top:-14px;transform:translateX(-50%)}
.fx-tshd__e{right:-13px;top:50%;transform:translateY(-50%)}
.fx-tshd__s{left:50%;bottom:-14px;transform:translateX(-50%)}
.fx-tshd__w{left:-14px;top:50%;transform:translateY(-50%)}
.fx-tshd__tick{position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(rgba(230,237,243,.3) 0 1deg,transparent 1deg 15deg);-webkit-mask:radial-gradient(circle,transparent 93%,#000 94% 97%,transparent 98%);mask:radial-gradient(circle,transparent 93%,#000 94% 97%,transparent 98%)}
.fx-tshd__box{position:absolute;left:50%;top:50%;width:48px;height:32px;margin:-16px 0 0 -24px;border-radius:7px;background:linear-gradient(160deg,#FFF1DF 0%,#F4A261 44%,#B4652E 100%);box-shadow:0 0 0 2px rgba(18,21,26,.8),0 0 26px 6px rgba(244,162,97,.62),inset 0 1px 0 rgba(255,255,255,.7);display:grid;place-items:center;cursor:grab;z-index:3;will-change:transform}
.fx-tshd__box i{display:block;width:26px;height:12px;border-radius:3px;background:rgba(255,252,245,.82);box-shadow:0 0 10px rgba(255,240,220,.9)}
.fx-tshd__box:active{cursor:grabbing}
.fx-tshd__ball{position:absolute;left:50%;top:50%;width:112px;height:112px;margin:-56px 0 0 -56px;border-radius:50%;background:radial-gradient(circle at var(--lx,42%) var(--ly,32%),#FFFFFF 0 2.5%,#E9F0EE 8%,#A9B8B6 27%,#5E6C6E 52%,#262E33 78%,#0F1319 100%);box-shadow:inset -12px -16px 26px rgba(0,0,0,.6),inset 4px 4px 12px rgba(255,255,255,.16),0 26px 34px rgba(0,0,0,.5);z-index:2}
.fx-tshd__ball i{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at var(--lx,42%) var(--ly,32%),rgba(244,162,97,.5) 0%,rgba(244,162,97,.12) 26%,transparent 48%);mix-blend-mode:screen}
.fx-tshd__shadow{position:absolute;left:50%;top:50%;width:108px;height:30px;margin:26px 0 0 -54px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.72) 0%,rgba(0,0,0,.3) 50%,transparent 74%);filter:blur(4px);z-index:1;will-change:transform}
.fx-tshd__bar{display:flex;align-items:center;gap:10px}
.fx-tshd__dial{position:relative;flex:1;height:44px;cursor:pointer;outline:none;touch-action:none;border-radius:10px}
.fx-tshd__dial:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tshd__track,.fx-tshd__fill{position:absolute;left:0;top:50%;height:4px;margin-top:-2px;border-radius:2px}
.fx-tshd__track{right:0;background:rgba(230,237,243,.14)}
.fx-tshd__fill{width:calc(var(--p,39) * 1%);background:linear-gradient(90deg,#2DD4BF,#F4A261)}
.fx-tshd__thumb{position:absolute;left:calc(var(--p,39) * 1%);top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#FBD3A8,#F4A261 56%,#9A5526);box-shadow:0 6px 12px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,240,220,.7);transition:transform .22s cubic-bezier(.2,1.5,.4,1)}
.fx-tshd__dial:active .fx-tshd__thumb{transform:scale(1.15)}
@media (hover:hover){.fx-tshd__dial:hover .fx-tshd__thumb{transform:scale(1.1)}}
.fx-tshd__snap{appearance:none;flex:none;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(244,162,97,.5);background:rgba(244,162,97,.13);color:#FBD3A8;font-family:inherit;font-size:11px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1)}
.fx-tshd__snap:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tshd__snap:active{transform:scale(.95)}
@media (hover:hover){.fx-tshd__snap:hover{background:#F4A261;border-color:#F4A261;color:#26170B}}
.fx-tshd__snap[aria-pressed="true"]{background:linear-gradient(135deg,#9BF3E7,#2DD4BF 58%,#0F766E);border-color:transparent;color:#06201D}
@container (max-width:390px){
  .fx-tshd__inner{padding:10px;gap:6px}
  .fx-tshd__orbit{width:168px;height:168px}
  .fx-tshd__ball{width:92px;height:92px;margin:-46px 0 0 -46px}
  .fx-tshd__shadow{width:90px;margin-left:-45px;margin-top:22px}
  .fx-tshd__read{font-size:7.5px}
  .fx-tshd__tag{display:none}
  .fx-tshd__snap{padding:0 12px;font-size:10px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tshd__thumb,.fx-tshd__snap{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tshd__inner absolute inset-0 flex flex-col gap-2 px-4 pb-3 pt-[13px]" data-root>
  <div class="fx-tshd__top flex items-baseline justify-between gap-2.5">
    <p class="fx-tshd__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read aria-live="polite">Key light 142°</p>
    <span class="fx-tshd__tag font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.12em]">HDRI · softbox 40 cm</span>
  </div>
  <div class="fx-tshd__stage relative flex min-h-0 flex-1 cursor-grab touch-none items-center justify-center overflow-hidden rounded-[14px]" data-stage>
    <div class="fx-tshd__orbit relative size-[206px] flex-none rounded-full" data-orbit aria-hidden="true">
      <span class="fx-tshd__n absolute">N</span><span class="fx-tshd__e absolute">E</span><span class="fx-tshd__s absolute">S</span><span class="fx-tshd__w absolute">W</span>
      <span class="fx-tshd__tick absolute inset-0 rounded-full"></span>
      <span class="fx-tshd__box absolute left-1/2 top-1/2 grid size-12 cursor-grab place-items-center rounded-[7px]" data-box><i></i></span>
    </div>
    <span class="fx-tshd__shadow absolute" data-shadow aria-hidden="true"></span>
    <span class="fx-tshd__ball absolute rounded-full" data-ball aria-hidden="true"><i></i></span>
  </div>
  <div class="fx-tshd__bar flex items-center gap-2.5">
    <div class="fx-tshd__dial relative h-11 flex-1 cursor-pointer touch-none rounded-[10px]" data-dial role="slider" tabindex="0" aria-label="Key light azimuth in degrees" aria-valuemin="0" aria-valuemax="359" aria-valuenow="142">
      <span class="fx-tshd__track absolute" aria-hidden="true"></span>
      <span class="fx-tshd__fill absolute" aria-hidden="true"></span>
      <span class="fx-tshd__thumb absolute top-1/2 size-[26px] rounded-full" aria-hidden="true"></span>
    </div>
    <button class="fx-tshd__snap min-h-11 flex-none cursor-pointer touch-manipulation rounded-full px-3.5 text-[11px] font-semibold" type="button" data-snap aria-pressed="false">Snap 45°</button>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const orbit = root.querySelector('[data-orbit]');
  const box = root.querySelector('[data-box]');
  const ball = root.querySelector('[data-ball]');
  const shadow = root.querySelector('[data-shadow]');
  const dial = root.querySelector('[data-dial]');
  const snapBtn = root.querySelector('[data-snap]');
  const readEl = root.querySelector('[data-read]');
  let angle = 142;
  let snap = false;
  let dragging = false;
  let dialDrag = false;

  function paint() {
    angle = ((angle % 360) + 360) % 360;
    const rad = angle * Math.PI / 180;
    const R = (orbit.offsetWidth || 206) / 2;
    const bx = Math.sin(rad) * R;
    const by = -Math.cos(rad) * R;
    box.style.transform = 'translate(' + bx.toFixed(1) + 'px,' + by.toFixed(1) + 'px) rotate(' + (angle + 90).toFixed(1) + 'deg)';
    const lx = 50 + Math.sin(rad) * 26;
    const ly = 50 - Math.cos(rad) * 26;
    ball.style.setProperty('--lx', lx.toFixed(1) + '%');
    ball.style.setProperty('--ly', ly.toFixed(1) + '%');
    shadow.style.transform = 'translate(' + (-Math.sin(rad) * 22).toFixed(1) + 'px,' + (Math.cos(rad) * 8).toFixed(1) + 'px)';
    const pct = (angle / 360) * 100;
    dial.style.setProperty('--p', pct.toFixed(2));
    dial.setAttribute('aria-valuenow', String(Math.round(angle)));
    dial.setAttribute('aria-valuetext', 'Key light at ' + Math.round(angle) + ' degrees');
    readEl.textContent = 'Key light ' + String(Math.round(angle)).padStart(3, '0') + '°';
    root.setAttribute('data-ang', String(Math.round(angle)));
  }
  function setAngle(a) {
    angle = snap ? Math.round(a / 45) * 45 : a;
    paint();
  }
  function angleFromPointer(e) {
    const r = orbit.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const a = Math.atan2(e.clientX - cx, -(e.clientY - cy)) * 180 / Math.PI;
    setAngle(a);
  }
  function onDown(e) {
    dragging = true;
    stage.classList.add('is-drag');
    if (stage.setPointerCapture) stage.setPointerCapture(e.pointerId);
    angleFromPointer(e);
    e.preventDefault();
  }
  function onMove(e) { if (dragging) angleFromPointer(e); }
  function onUp() { dragging = false; stage.classList.remove('is-drag'); }
  function onKey(e) {
    const step = snap ? 45 : 5;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { setAngle(angle + step); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { setAngle(angle - step); e.preventDefault(); }
    if (e.key === 'Home') { setAngle(0); e.preventDefault(); }
  }
  function setFromX(clientX) {
    const r = dial.getBoundingClientRect();
    const usable = Math.max(1, r.width - 26);
    setAngle(Math.max(0, Math.min(1, (clientX - r.left - 13) / usable)) * 360);
  }
  function onDialDown(e) {
    dialDrag = true;
    if (dial.setPointerCapture) dial.setPointerCapture(e.pointerId);
    setFromX(e.clientX);
    e.preventDefault();
  }
  function onDialMove(e) { if (dialDrag) setFromX(e.clientX); }
  function onDialUp() { dialDrag = false; }
  function onSnap() {
    snap = !snap;
    snapBtn.setAttribute('aria-pressed', snap ? 'true' : 'false');
    if (snap) { setAngle(Math.round(angle / 45) * 45); }
  }

  stage.addEventListener('pointerdown', onDown);
  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerup', onUp);
  stage.addEventListener('pointercancel', onUp);
  dial.addEventListener('pointerdown', onDialDown);
  dial.addEventListener('pointermove', onDialMove);
  dial.addEventListener('pointerup', onDialUp);
  dial.addEventListener('pointercancel', onDialUp);
  dial.addEventListener('keydown', onKey);
  snapBtn.addEventListener('click', onSnap);
  paint();

  return function () {
    stage.removeEventListener('pointerdown', onDown);
    stage.removeEventListener('pointermove', onMove);
    stage.removeEventListener('pointerup', onUp);
    stage.removeEventListener('pointercancel', onUp);
    dial.removeEventListener('pointerdown', onDialDown);
    dial.removeEventListener('pointermove', onDialMove);
    dial.removeEventListener('pointerup', onDialUp);
    dial.removeEventListener('pointercancel', onDialUp);
    dial.removeEventListener('keydown', onKey);
    snapBtn.removeEventListener('click', onSnap);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tshd',
  componentName: 'HdriDomeCompass'
});

export const mount = component.mount;
export const code = component.code;
export default component;
