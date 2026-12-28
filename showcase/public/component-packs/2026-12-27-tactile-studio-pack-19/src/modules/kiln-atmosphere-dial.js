import { define } from '../_kit.js';

/* 02 — Kiln atmosphere dial
   A rotary kiln dial that slides between oxidation (warm celadon) and
   reduction (iron tenmoku). Drag around the dial, use the arrow keys or snap
   with the two atmosphere presets; the needle, glaze chip, glow and readout
   all travel together across 0–100. */

export const meta = {
  slug: 'kiln-atmosphere-dial',
  name: 'Kiln atmosphere dial',
  group: 'Studio Instruments & Switches',
  blurb: 'A rotary kiln dial that travels between oxidation and reduction. Drag around the face, step with the arrow keys or snap with the two atmosphere presets — the needle, glaze chip, chamber glow and temperature readout all respond together.',
  hint: 'drag around the dial · or press Oxidation / Reduction'
};

const html = `
<div class="fx-tskd__inner" data-root>
  <div class="fx-tskd__glow fx-tskd__glow--ox" aria-hidden="true"></div>
  <div class="fx-tskd__glow fx-tskd__glow--red" aria-hidden="true"></div>
  <div class="fx-tskd__top">
    <p class="fx-tskd__read" data-read>Oxidation · 1260 °C</p>
    <p class="fx-tskd__state" data-state>Clear celadon</p>
  </div>
  <div class="fx-tskd__dial" data-dial role="slider" tabindex="0" aria-label="Kiln atmosphere from oxidation to reduction" aria-valuemin="0" aria-valuemax="100" aria-valuenow="26">
    <span class="fx-tskd__ticks" aria-hidden="true"></span>
    <span class="fx-tskd__arc" aria-hidden="true"></span>
    <span class="fx-tskd__chip" aria-hidden="true"><i></i></span>
    <span class="fx-tskd__needle" aria-hidden="true"><i></i></span>
    <span class="fx-tskd__hub" aria-hidden="true"><b data-deg>−58°</b><em>atmos</em></span>
    <span class="fx-tskd__end fx-tskd__end--ox" aria-hidden="true">OX</span>
    <span class="fx-tskd__end fx-tskd__end--red" aria-hidden="true">RED</span>
  </div>
  <div class="fx-tskd__bar">
    <button class="fx-tskd__preset" type="button" data-preset="0" aria-pressed="true">Oxidation</button>
    <button class="fx-tskd__preset" type="button" data-preset="100" aria-pressed="false">Reduction</button>
  </div>
</div>
`;

const css = `
.fx-tskd{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#12151A;color:#EDF2F4;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tskd,.fx-tskd *,.fx-tskd *::before,.fx-tskd *::after{box-sizing:border-box}
.fx-tskd__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;background:radial-gradient(88% 84% at 50% 42%,#1B2229 0%,#13171C 60%,#0C0F13 100%)}
.fx-tskd__glow{position:absolute;left:50%;top:50%;width:340px;height:340px;margin:-190px 0 0 -170px;border-radius:50%;pointer-events:none;filter:blur(6px);transition:opacity .5s ease-out}
.fx-tskd__glow--ox{background:radial-gradient(circle,rgba(244,162,97,.34) 0%,rgba(244,162,97,.08) 42%,transparent 68%);opacity:.9}
.fx-tskd__glow--red{background:radial-gradient(circle,rgba(45,212,191,.32) 0%,rgba(45,212,191,.08) 42%,transparent 68%);opacity:0}
.fx-tskd__top{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center}
.fx-tskd__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.08em;color:#2DD4BF;font-variant-numeric:tabular-nums}
.fx-tskd__state{margin:0;font-size:13.5px;font-weight:600;letter-spacing:-.02em;color:#EDF2F4}
.fx-tskd__dial{--ang:-58deg;position:relative;z-index:2;width:178px;height:178px;border-radius:50%;flex:none;cursor:grab;outline:none;touch-action:none;background:radial-gradient(circle at 50% 34%,#2B333D 0%,#1A2028 55%,#0E1217 100%);box-shadow:0 26px 44px rgba(0,0,0,.55),inset 0 2px 0 rgba(255,255,255,.14),inset 0 -8px 18px rgba(0,0,0,.55),0 0 0 1px rgba(237,242,244,.12)}
.fx-tskd__dial:focus-visible{outline:2px solid #2DD4BF;outline-offset:5px}
.fx-tskd__dial.is-drag{cursor:grabbing}
.fx-tskd__ticks{position:absolute;inset:7px;border-radius:50%;background:repeating-conic-gradient(from -120deg,rgba(237,242,244,.5) 0 1.1deg,transparent 1.1deg 12deg);-webkit-mask:radial-gradient(circle,transparent 60%,#000 61% 78%,transparent 79%);mask:radial-gradient(circle,transparent 60%,#000 61% 78%,transparent 79%)}
.fx-tskd__arc{position:absolute;inset:14px;border-radius:50%;background:conic-gradient(from 240deg,#F4A261 0deg,rgba(237,242,244,.14) 0deg);-webkit-mask:radial-gradient(circle,transparent 84%,#000 85% 96%,transparent 97%);mask:radial-gradient(circle,transparent 84%,#000 85% 96%,transparent 97%);opacity:.9}
.fx-tskd__chip{position:absolute;left:50%;top:50%;width:74px;height:74px;margin:-40px 0 0 -37px;border-radius:50%;overflow:hidden;box-shadow:inset 0 0 0 2px rgba(237,242,244,.18),0 10px 18px rgba(0,0,0,.5)}
.fx-tskd__chip i{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 36% 30%,#FBF3DF 0%,#CFE3C4 34%,#8FB79A 66%,#517664 100%);transition:opacity .5s}
.fx-tskd__chip::after{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 36% 30%,#FFD9A8 0%,#B67A3C 30%,#4A3222 64%,#150F0C 100%);opacity:var(--red,0);transition:opacity .12s linear}
.fx-tskd__chip i::after{content:"";position:absolute;left:12%;right:12%;top:52%;height:1.5px;background:rgba(20,30,24,.28);box-shadow:0 3px 0 rgba(20,30,24,.16)}
.fx-tskd__needle{position:absolute;inset:0;transform:rotate(var(--ang));transition:transform .42s cubic-bezier(.2,1.25,.3,1)}
.fx-tskd__dial.is-drag .fx-tskd__needle{transition:none}
.fx-tskd__needle i{position:absolute;left:50%;top:9px;width:3px;height:34px;margin-left:-1.5px;border-radius:2px;background:linear-gradient(180deg,#2DD4BF,#0E7C72);box-shadow:0 0 10px rgba(45,212,191,.55)}
.fx-tskd__hub{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;line-height:1}
.fx-tskd__hub b{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;font-weight:700;color:#EDF2F4;font-variant-numeric:tabular-nums}
.fx-tskd__hub em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.14em;text-transform:uppercase;color:#8C98A4;margin-top:2px}
.fx-tskd__end{position:absolute;top:50%;transform:translateY(-50%);font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;font-weight:700}
.fx-tskd__end--ox{left:-30px;color:#F4A261}
.fx-tskd__end--red{right:-32px;color:#2DD4BF}
.fx-tskd__bar{position:relative;z-index:2;display:flex;gap:8px}
.fx-tskd__preset{appearance:none;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(237,242,244,.16);background:rgba(237,242,244,.05);color:#C4CFD8;font-family:inherit;font-size:11.5px;font-weight:600;letter-spacing:-.01em;cursor:pointer;touch-action:manipulation;outline:none;transition:background .24s,color .24s,border-color .24s,transform .28s cubic-bezier(.2,1.45,.4,1)}
.fx-tskd__preset:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tskd__preset:active{transform:scale(.95)}
.fx-tskd__preset[aria-pressed="true"]{background:linear-gradient(135deg,#FBD3A8,#F4A261 60%,#C8743A);border-color:transparent;color:#26170B;box-shadow:0 8px 18px rgba(244,162,97,.26),inset 0 1px 0 rgba(255,255,255,.5)}
.fx-tskd__preset[data-preset="100"][aria-pressed="true"]{background:linear-gradient(135deg,#9BF3E7,#2DD4BF 60%,#0F766E);color:#06201D;box-shadow:0 8px 18px rgba(45,212,191,.26),inset 0 1px 0 rgba(255,255,255,.5)}
@media (hover:hover){
  .fx-tskd__preset:hover{transform:translateY(-1px);background:rgba(237,242,244,.12);color:#EDF2F4}
  .fx-tskd__preset[aria-pressed="true"]:hover{color:#26170B}
  .fx-tskd__preset[data-preset="100"][aria-pressed="true"]:hover{color:#06201D}
}
@container (max-width:390px){
  .fx-tskd__inner{padding:10px;gap:8px}
  .fx-tskd__dial{width:150px;height:150px}
  .fx-tskd__chip{width:62px;height:62px;margin:-34px 0 0 -31px}
  .fx-tskd__needle i{height:28px;top:8px}
  .fx-tskd__end--ox{left:-26px}
  .fx-tskd__end--red{right:-27px}
  .fx-tskd__preset{min-height:44px;padding:0 13px;font-size:10.5px}
  .fx-tskd__read{font-size:8px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tskd__needle,.fx-tskd__glow,.fx-tskd__chip i,.fx-tskd__chip::after,.fx-tskd__preset{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tskd__inner absolute inset-0 flex flex-col items-center justify-center gap-3 p-4" data-root>
  <div class="fx-tskd__glow fx-tskd__glow--ox absolute" aria-hidden="true"></div>
  <div class="fx-tskd__glow fx-tskd__glow--red absolute" aria-hidden="true"></div>
  <div class="fx-tskd__top relative z-[2] flex flex-col items-center gap-0.5 text-center">
    <p class="fx-tskd__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[9px] tracking-[0.08em]" data-read>Oxidation · 1260 °C</p>
    <p class="fx-tskd__state m-0 text-[13.5px] font-semibold" data-state>Clear celadon</p>
  </div>
  <div class="fx-tskd__dial relative z-[2] size-[178px] flex-none cursor-grab touch-none rounded-full" data-dial role="slider" tabindex="0" aria-label="Kiln atmosphere from oxidation to reduction" aria-valuemin="0" aria-valuemax="100" aria-valuenow="26">
    <span class="fx-tskd__ticks absolute inset-[7px] rounded-full" aria-hidden="true"></span>
    <span class="fx-tskd__arc absolute inset-3.5 rounded-full" aria-hidden="true"></span>
    <span class="fx-tskd__chip absolute left-1/2 top-1/2 overflow-hidden rounded-full" aria-hidden="true"><i></i></span>
    <span class="fx-tskd__needle absolute inset-0" aria-hidden="true"><i></i></span>
    <span class="fx-tskd__hub absolute bottom-3.5 left-1/2 flex -translate-x-1/2 flex-col items-center" aria-hidden="true"><b class="font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" data-deg>−58°</b><em class="mt-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[6px] uppercase tracking-[0.14em]">atmos</em></span>
    <span class="fx-tskd__end fx-tskd__end--ox absolute" aria-hidden="true">OX</span>
    <span class="fx-tskd__end fx-tskd__end--red absolute" aria-hidden="true">RED</span>
  </div>
  <div class="fx-tskd__bar relative z-[2] flex gap-2">
    <button class="fx-tskd__preset min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-preset="0" aria-pressed="true">Oxidation</button>
    <button class="fx-tskd__preset min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-preset="100" aria-pressed="false">Reduction</button>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const dial = root.querySelector('[data-dial]');
  const readEl = root.querySelector('[data-read]');
  const stateEl = root.querySelector('[data-state]');
  const degEl = root.querySelector('[data-deg]');
  const glows = root.querySelectorAll('.fx-tskd__glow');
  const presets = root.querySelectorAll('[data-preset]');
  let v = 26;
  let dragging = false;

  function paint() {
    v = Math.max(0, Math.min(100, v));
    const ang = -120 + v * 2.4;
    const t = v / 100;
    dial.style.setProperty('--ang', ang.toFixed(1) + 'deg');
    dial.setAttribute('aria-valuenow', String(Math.round(v)));
    dial.setAttribute('aria-valuetext', Math.round(100 - v) + '% oxidation');
    degEl.textContent = (ang < 0 ? '−' : '+') + Math.abs(Math.round(ang)) + '°';
    const arc = root.querySelector('.fx-tskd__arc');
    if (arc) arc.style.background = 'conic-gradient(from 240deg,#F4A261 0deg,' + (v * 2.4).toFixed(1) + 'deg,rgba(237,242,244,.14) ' + (v * 2.4).toFixed(1) + 'deg)';
    glows[0].style.opacity = (1 - t).toFixed(3);
    glows[1].style.opacity = t.toFixed(3);
    root.setAttribute('data-atmos', t < 0.35 ? 'ox' : t > 0.65 ? 'red' : 'mid');
    const chip = root.querySelector('.fx-tskd__chip');
    if (chip) {
      chip.style.setProperty('--red', t.toFixed(3));
      chip.style.boxShadow = 'inset 0 0 0 2px rgba(237,242,244,.18),0 10px 18px rgba(0,0,0,.5),0 0 0 ' + (18 + t * 6).toFixed(0) + 'px rgba(' + Math.round(244 + (45 - 244) * t) + ',' + Math.round(162 + (212 - 162) * t) + ',' + Math.round(97 + (191 - 97) * t) + ',0.10)';
    }
    const over = root.querySelector('.fx-tskd__chip i');
    if (over) over.style.opacity = String(1 - t);
    let state = 'Clear celadon';
    let temp = 1260;
    if (t < 0.2) { state = 'Clear celadon'; temp = 1260; }
    else if (t < 0.42) { state = 'Shino blush'; temp = 1254; }
    else if (t < 0.62) { state = 'Ash glaze'; temp = 1248; }
    else if (t < 0.84) { state = 'Iron saturate'; temp = 1242; }
    else { state = 'Tenmoku iron'; temp = 1236; }
    readEl.textContent = (t < 0.35 ? 'Oxidation' : t > 0.65 ? 'Reduction' : 'Neutral') + ' · ' + temp + ' °C';
    stateEl.textContent = state;
    presets.forEach(function (b) { b.setAttribute('aria-pressed', String(Math.round(v) === Number(b.dataset.preset))); });
  }

  function fromPointer(e) {
    const r = dial.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    let a = Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI + 90;
    if (a > 180) a -= 360;
    if (a < -180) a += 360;
    a = Math.max(-120, Math.min(120, a));
    v = Math.round((a + 120) / 2.4);
    paint();
  }
  function onDown(e) {
    dragging = true;
    dial.classList.add('is-drag');
    if (dial.setPointerCapture) dial.setPointerCapture(e.pointerId);
    fromPointer(e);
    e.preventDefault();
  }
  function onMove(e) { if (dragging) fromPointer(e); }
  function onUp() { dragging = false; dial.classList.remove('is-drag'); }
  function onKey(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { v += 5; paint(); e.preventDefault(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { v -= 5; paint(); e.preventDefault(); }
    if (e.key === 'Home') { v = 0; paint(); e.preventDefault(); }
    if (e.key === 'End') { v = 100; paint(); e.preventDefault(); }
  }
  function onPreset(e) { v = Number(e.currentTarget.dataset.preset); paint(); }

  dial.addEventListener('pointerdown', onDown);
  dial.addEventListener('pointermove', onMove);
  dial.addEventListener('pointerup', onUp);
  dial.addEventListener('pointercancel', onUp);
  dial.addEventListener('keydown', onKey);
  presets.forEach(function (b) { b.addEventListener('click', onPreset); });
  paint();

  return function () {
    dial.removeEventListener('pointerdown', onDown);
    dial.removeEventListener('pointermove', onMove);
    dial.removeEventListener('pointerup', onUp);
    dial.removeEventListener('pointercancel', onUp);
    dial.removeEventListener('keydown', onKey);
    presets.forEach(function (b) { b.removeEventListener('click', onPreset); });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tskd',
  componentName: 'KilnAtmosphereDial'
});

export const mount = component.mount;
export const code = component.code;
export default component;
