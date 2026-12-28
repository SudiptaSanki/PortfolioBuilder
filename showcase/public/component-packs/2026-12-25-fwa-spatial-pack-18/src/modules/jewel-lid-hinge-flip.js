import { define } from '../_kit.js';

/* 05 — Jewel case lid hinge flip
   A clear jewel case with a real 3D hinge: the lid swings open around its
   left edge, the inner tray and liner note lift into view and the readout
   tracks the hinge angle. Clicking the lid or the toggle flips it; the lid is
   a button with aria-expanded. */

export const meta = {
  slug: 'jewel-lid-hinge-flip',
  name: 'Jewel case lid hinge flip',
  group: 'Spatial Archives & Media Cases',
  blurb: 'A clear jewel case whose front lid swings open around its left hinge in real 3D perspective. Inside sits the tray, a printed disc and a liner-note card; the lid button and the toggle both flip it and the readout tracks the hinge angle.',
  hint: 'click the lid or the toggle · watch the hinge swing open'
};

const html = `
<div class="fx-jlh__inner" data-root>
  <div class="fx-jlh__scene" data-scene>
    <div class="fx-jlh__case">
      <div class="fx-jlh__tray">
        <span class="fx-jlh__ring" aria-hidden="true"></span>
        <span class="fx-jlh__note"><b>Liner notes</b><em>Twelve short transmissions on distance, pressed in a run of 300 clear cases.</em></span>
        <span class="fx-jlh__clip" aria-hidden="true"></span>
      </div>
      <button class="fx-jlh__lid" type="button" data-lid aria-expanded="false" aria-label="Open jewel case lid">
        <span class="fx-jlh__spine"><i>PAPER SATELLITES</i><i>PS-02</i></span>
        <span class="fx-jlh__face"><b>Paper Satellites</b><em>Night Ferry · 2025</em><i class="fx-jlh__disc" aria-hidden="true"></i></span>
      </button>
    </div>
  </div>
  <div class="fx-jlh__bar">
    <p class="fx-jlh__read" data-read>Lid closed · hinge 0°</p>
    <button class="fx-jlh__toggle" type="button" data-toggle aria-pressed="false">Open lid</button>
  </div>
</div>
`;

const css = `
.fx-jlh{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-jlh,.fx-jlh *,.fx-jlh *::before,.fx-jlh *::after{box-sizing:border-box}
.fx-jlh__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;background:radial-gradient(75% 72% at 46% 40%,#172232 0%,#0C0F14 62%,#080B10 100%)}
.fx-jlh__scene{position:relative;width:min(88cqw,300px);height:196px;perspective:980px;perspective-origin:38% 50%;flex:none;display:grid;place-items:center}
.fx-jlh__case{position:relative;width:190px;height:172px;transform-style:preserve-3d;transform:rotateX(6deg) rotateY(-16deg)}
.fx-jlh__tray{position:absolute;inset:0;border-radius:4px 8px 8px 4px;border:1px solid rgba(234,240,246,.24);background:linear-gradient(140deg,#1A2432,#0D131B 62%,#0A0E14);box-shadow:0 22px 38px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.16);display:flex;align-items:center;gap:10px;padding:12px 12px 12px 26px;overflow:hidden}
.fx-jlh__ring{flex:none;width:84px;height:84px;border-radius:50%;background:conic-gradient(from 120deg,#7DD3FC,#F59E0B,#FDE68A,#7DD3FC,#38BDF8,#F59E0B,#7DD3FC);box-shadow:inset 0 0 0 14px rgba(12,15,20,.55),inset 0 0 0 19px rgba(234,240,246,.16)}
.fx-jlh__note{display:flex;flex-direction:column;gap:4px;min-width:0}
.fx-jlh__note b{font-size:10px;font-weight:700;letter-spacing:.01em;color:#FDE68A}
.fx-jlh__note em{font-style:normal;font-size:8.5px;line-height:1.45;color:#B7C2CF}
.fx-jlh__clip{position:absolute;left:12px;top:50%;width:8px;height:34px;margin-top:-17px;border-radius:3px;background:linear-gradient(180deg,#33465B,#151E29);box-shadow:inset 0 1px 0 rgba(255,255,255,.3)}
.fx-jlh__lid{appearance:none;position:absolute;left:0;top:0;width:190px;height:172px;padding:0;border:0;border-radius:4px 8px 8px 4px;background:transparent;cursor:pointer;outline:none;touch-action:manipulation;transform-style:preserve-3d;transform-origin:left center;transform:rotateY(0deg);transition:transform .56s cubic-bezier(.25,1.05,.3,1);z-index:3}
.fx-jlh__lid:focus-visible .fx-jlh__face{outline:2px solid #F59E0B;outline-offset:4px}
.fx-jlh[data-open="on"] .fx-jlh__lid{transform:rotateY(-122deg)}
.fx-jlh__spine{position:absolute;left:0;top:0;bottom:0;width:24px;border-radius:4px 0 0 4px;background:linear-gradient(90deg,#0A1017,#1B2735);border:1px solid rgba(234,240,246,.18);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 0}
.fx-jlh__spine i{font-style:normal;writing-mode:vertical-rl;transform:rotate(180deg);font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:#7DD3FC;white-space:nowrap}
.fx-jlh__spine i:last-child{color:#F59E0B}
.fx-jlh__face{position:absolute;left:24px;top:0;right:0;bottom:0;border-radius:0 8px 8px 0;border:1px solid rgba(234,240,246,.28);border-left:0;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;padding:12px 12px 12px;text-align:left;background:linear-gradient(150deg,rgba(125,211,252,.3),rgba(22,34,48,.9) 42%,#0D141C 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 18px 30px rgba(0,0,0,.42)}
.fx-jlh__face b{position:relative;z-index:2;font-size:15px;font-weight:700;letter-spacing:-.03em;line-height:1.05;color:#F6F8FB}
.fx-jlh__face em{position:relative;z-index:2;font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.06em;color:#FDE68A}
.fx-jlh__disc{position:absolute;right:-28px;top:-24px;width:120px;height:120px;border-radius:50%;background:conic-gradient(from 200deg,#7DD3FC,#F59E0B,#FDE68A,#7DD3FC,#38BDF8,#F59E0B,#7DD3FC);box-shadow:inset 0 0 0 16px rgba(12,15,20,.45),inset 0 0 0 21px rgba(234,240,246,.18)}
.fx-jlh__bar{display:flex;align-items:center;justify-content:space-between;gap:10px;width:min(100%,330px)}
.fx-jlh__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#7DD3FC;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-jlh__toggle{appearance:none;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(245,158,11,.5);background:rgba(245,158,11,.14);color:#FDE68A;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,border-color .22s,color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-jlh__toggle:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-jlh__toggle:active{transform:scale(.95)}
@media (hover:hover){.fx-jlh__toggle:hover{background:#F59E0B;border-color:#F59E0B;color:#1A1206}}
.fx-jlh[data-open="on"] .fx-jlh__toggle{background:#7DD3FC;border-color:#7DD3FC;color:#082F49}
@container (max-width:390px){
  .fx-jlh__scene{width:min(88cqw,250px);height:168px}
  .fx-jlh__case,.fx-jlh__lid{width:158px;height:142px}
  .fx-jlh__ring{width:68px;height:68px}
  .fx-jlh__note em{font-size:7.5px}
  .fx-jlh__face b{font-size:13px}
}
@media (prefers-reduced-motion:reduce){
  .fx-jlh__lid,.fx-jlh__toggle{transition:none !important}
}
`;

const twHtml = `
<div class="fx-jlh__inner absolute inset-0 flex flex-col items-center justify-center gap-3 p-4" data-root>
  <div class="fx-jlh__scene relative grid place-items-center" data-scene>
    <div class="fx-jlh__case relative">
      <div class="fx-jlh__tray absolute inset-0 flex items-center gap-2.5 overflow-hidden rounded-r-lg px-3 py-3 pl-6">
        <span class="fx-jlh__ring flex-none" aria-hidden="true"></span>
        <span class="fx-jlh__note flex min-w-0 flex-col gap-1"><b class="text-[10px] font-bold">Liner notes</b><em class="text-[8.5px] not-italic leading-normal">Twelve short transmissions on distance, pressed in a run of 300 clear cases.</em></span>
        <span class="fx-jlh__clip absolute" aria-hidden="true"></span>
      </div>
      <button class="fx-jlh__lid absolute left-0 top-0 cursor-pointer touch-manipulation" type="button" data-lid aria-expanded="false" aria-label="Open jewel case lid">
        <span class="fx-jlh__spine absolute bottom-0 left-0 top-0 flex flex-col items-center justify-between py-2"><i>PAPER SATELLITES</i><i>PS-02</i></span>
        <span class="fx-jlh__face absolute bottom-0 left-6 right-0 top-0 flex flex-col justify-end gap-0.5 overflow-hidden p-3 text-left"><b class="relative z-[2] text-[15px] font-bold leading-none">Paper Satellites</b><em class="relative z-[2] font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] not-italic tracking-[0.06em]">Night Ferry · 2025</em><i class="fx-jlh__disc absolute -right-7 -top-6" aria-hidden="true"></i></span>
      </button>
    </div>
  </div>
  <div class="fx-jlh__bar flex w-full max-w-[330px] items-center justify-between gap-2.5">
    <p class="fx-jlh__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read>Lid closed · hinge 0°</p>
    <button class="fx-jlh__toggle min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-toggle aria-pressed="false">Open lid</button>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const lid = root.querySelector('[data-lid]');
  const toggle = root.querySelector('[data-toggle]');
  const readEl = root.querySelector('[data-read]');
  let open = false;

  function paint() {
    root.setAttribute('data-open', open ? 'on' : 'off');
    lid.setAttribute('aria-expanded', open ? 'true' : 'false');
    lid.setAttribute('aria-label', open ? 'Close jewel case lid' : 'Open jewel case lid');
    toggle.setAttribute('aria-pressed', open ? 'true' : 'false');
    toggle.textContent = open ? 'Close lid' : 'Open lid';
    readEl.textContent = open ? 'Lid open · hinge 122°' : 'Lid closed · hinge 0°';
  }

  function flip() { open = !open; paint(); }
  lid.addEventListener('click', flip);
  toggle.addEventListener('click', flip);
  paint();

  return function () {
    lid.removeEventListener('click', flip);
    toggle.removeEventListener('click', flip);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-jlh',
  componentName: 'JewelLidHingeFlip'
});

export const mount = component.mount;
export const code = component.code;
export default component;
