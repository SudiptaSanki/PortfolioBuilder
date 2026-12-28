import { define } from '../_kit.js';

/* 08 — Frosted folder lid hinge
   A frosted-glass folder whose tabbed lid lifts around its back hinge in 3D.
   Pointer movement tilts the whole folder a couple of degrees, the lid button
   and the toggle open it to reveal three stacked sheets, and the front face
   slides forward as the lid rises. */

export const meta = {
  slug: 'frosted-folder-lid-hinge',
  name: 'Frosted folder lid hinge',
  group: 'Unzip & Desktop Metaphors',
  blurb: 'A frosted-glass folder with a tabbed lid that lifts around its back hinge in 3D perspective. Moving the pointer tilts the folder, and the lid button or toggle opens it to reveal three stacked sheets with a soft spring.',
  hint: 'move the pointer for tilt · click the lid to lift it'
};

const html = `
<div class="fx-ffl__inner" data-root>
  <div class="fx-ffl__stage" data-stage>
    <div class="fx-ffl__folder" data-folder>
      <div class="fx-ffl__sheets" aria-hidden="true">
        <span class="fx-ffl__sheet fx-ffl__sheet--a"><i>2021 · Afterglow Tapes</i></span>
        <span class="fx-ffl__sheet fx-ffl__sheet--b"><i>2023 · Low Tide Radio</i></span>
        <span class="fx-ffl__sheet fx-ffl__sheet--c"><i>2025 · Paper Satellites</i></span>
      </div>
      <div class="fx-ffl__front">
        <span class="fx-ffl__tab">ARCHIVE</span>
        <span class="fx-ffl__frontline"><b>Studio folder</b><em data-read>Lid closed · 3 sheets inside</em></span>
      </div>
      <button class="fx-ffl__lid" type="button" data-lid aria-expanded="false" aria-label="Lift the frosted folder lid">
        <span class="fx-ffl__gloss" aria-hidden="true"></span>
        <span class="fx-ffl__tab fx-ffl__tab--lid">ARCHIVE</span>
      </button>
    </div>
  </div>
  <div class="fx-ffl__bar">
    <button class="fx-ffl__toggle" type="button" data-toggle aria-pressed="false">Lift lid</button>
  </div>
</div>
`;

const css = `
.fx-ffl{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-ffl,.fx-ffl *,.fx-ffl *::before,.fx-ffl *::after{box-sizing:border-box}
.fx-ffl__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;background:radial-gradient(78% 72% at 50% 40%,#182535 0%,#0C0F14 62%,#080B10 100%)}
.fx-ffl__stage{position:relative;width:min(88cqw,320px);height:214px;perspective:900px;perspective-origin:50% 40%;display:grid;place-items:end center;flex:none}
.fx-ffl__folder{position:relative;width:210px;height:150px;transform-style:preserve-3d;transform:rotateX(calc(14deg + var(--ty,0) * 4deg)) rotateY(calc(var(--tx,0) * 9deg));transition:transform .28s ease-out}
.fx-ffl__front{position:absolute;inset:0;border-radius:8px 8px 16px 16px;border:1px solid rgba(234,240,246,.28);background:linear-gradient(160deg,rgba(125,211,252,.26),rgba(30,46,64,.72) 44%,rgba(14,22,32,.92));backdrop-filter:blur(10px);box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 24px 40px rgba(0,0,0,.46);display:flex;align-items:flex-end;padding:14px;z-index:2}
.fx-ffl__frontline{display:flex;flex-direction:column;gap:2px}
.fx-ffl__frontline b{font-size:14.5px;font-weight:650;letter-spacing:-.03em;color:#F6F8FB}
.fx-ffl__frontline em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.05em;color:#7DD3FC;font-variant-numeric:tabular-nums}
.fx-ffl__tab{position:absolute;left:14px;top:-15px;padding:4px 12px;border-radius:8px 8px 0 0;background:linear-gradient(180deg,#F59E0B,#B45309);color:#1A1206;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;font-weight:700;letter-spacing:.14em;box-shadow:inset 0 1px 0 rgba(255,255,255,.45)}
.fx-ffl__lid{appearance:none;position:absolute;left:0;right:0;top:0;height:100%;padding:0;border:0;border-radius:8px 8px 16px 16px;background:linear-gradient(170deg,rgba(190,226,248,.4),rgba(52,78,104,.34) 46%,rgba(18,30,44,.55));border:1px solid rgba(234,240,246,.34);backdrop-filter:blur(14px) saturate(140%);box-shadow:inset 0 1px 0 rgba(255,255,255,.42),inset 0 -12px 24px rgba(12,15,20,.28);cursor:pointer;outline:none;touch-action:manipulation;transform-origin:50% 0%;transform:rotateX(0deg);transition:transform .58s cubic-bezier(.22,1.08,.3,1),box-shadow .34s,border-color .3s;z-index:4;overflow:hidden}
.fx-ffl__lid:focus-visible{outline:2px solid #F59E0B;outline-offset:3px}
.fx-ffl__gloss{position:absolute;left:10%;right:10%;top:16%;height:34%;border-radius:50%;background:radial-gradient(60% 100% at 50% 0%,rgba(255,255,255,.36),transparent 70%);pointer-events:none}
.fx-ffl__tab--lid{top:-1px;left:10px;transform:translateY(0);transition:transform .4s cubic-bezier(.22,1.2,.3,1)}
.fx-ffl[data-open="on"] .fx-ffl__lid{transform:rotateX(-118deg);border-color:rgba(125,211,252,.7);box-shadow:0 -18px 30px rgba(0,0,0,.34),inset 0 1px 0 rgba(255,255,255,.5)}
.fx-ffl[data-open="on"] .fx-ffl__front{transform:translateY(8px);transition:transform .5s cubic-bezier(.22,1.1,.3,1)}
.fx-ffl__sheets{position:absolute;left:14px;right:14px;bottom:12px;height:120px;z-index:1}
.fx-ffl__sheet{position:absolute;left:0;right:0;bottom:0;height:96px;padding:10px 12px;border-radius:6px 6px 3px 3px;border:1px solid rgba(234,240,246,.18);background:linear-gradient(180deg,#F3EAD8,#DCCDB4);color:#2A2318;box-shadow:0 8px 14px rgba(0,0,0,.28);transform:translateY(0) rotate(0deg);transition:transform .56s cubic-bezier(.22,1.1,.3,1),opacity .4s;opacity:.96}
.fx-ffl__sheet i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.05em;color:#6B5B41}
.fx-ffl__sheet--a{transform:translateY(0) rotate(-2deg)}
.fx-ffl__sheet--b{transform:translateY(-5px) rotate(1.4deg);background:linear-gradient(180deg,#E7F2F8,#C4DAE8)}
.fx-ffl__sheet--c{transform:translateY(-10px) rotate(-.6deg);background:linear-gradient(180deg,#FBF3E2,#EAD9BC)}
.fx-ffl[data-open="on"] .fx-ffl__sheet--a{transform:translateY(-40px) rotate(-5deg)}
.fx-ffl[data-open="on"] .fx-ffl__sheet--b{transform:translateY(-54px) rotate(2.4deg)}
.fx-ffl[data-open="on"] .fx-ffl__sheet--c{transform:translateY(-70px) rotate(-1.4deg)}
.fx-ffl__bar{display:flex;justify-content:center}
.fx-ffl__toggle{appearance:none;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid rgba(245,158,11,.5);background:rgba(245,158,11,.14);color:#FDE68A;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-ffl__toggle:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-ffl__toggle:active{transform:scale(.95)}
@media (hover:hover){.fx-ffl__toggle:hover{background:#F59E0B;border-color:#F59E0B;color:#1A1206}}
.fx-ffl[data-open="on"] .fx-ffl__toggle{background:#7DD3FC;border-color:#7DD3FC;color:#082F49}
@container (max-width:390px){
  .fx-ffl__stage{width:min(88cqw,270px);height:186px}
  .fx-ffl__folder{width:178px;height:128px}
  .fx-ffl__sheets{height:102px;bottom:10px}
  .fx-ffl__sheet{height:82px}
  .fx-ffl[data-open="on"] .fx-ffl__sheet--a{transform:translateY(-30px) rotate(-5deg)}
  .fx-ffl[data-open="on"] .fx-ffl__sheet--b{transform:translateY(-40px) rotate(2.4deg)}
  .fx-ffl[data-open="on"] .fx-ffl__sheet--c{transform:translateY(-52px) rotate(-1.4deg)}
}
@media (prefers-reduced-motion:reduce){
  .fx-ffl__folder,.fx-ffl__lid,.fx-ffl__sheet,.fx-ffl__front,.fx-ffl__toggle{transition:none !important}
}
`;

const twHtml = `
<div class="fx-ffl__inner absolute inset-0 flex flex-col items-center justify-center gap-3.5 p-4" data-root>
  <div class="fx-ffl__stage relative grid place-items-end" data-stage>
    <div class="fx-ffl__folder relative" data-folder>
      <div class="fx-ffl__sheets absolute" aria-hidden="true">
        <span class="fx-ffl__sheet fx-ffl__sheet--a absolute"><i>2021 · Afterglow Tapes</i></span>
        <span class="fx-ffl__sheet fx-ffl__sheet--b absolute"><i>2023 · Low Tide Radio</i></span>
        <span class="fx-ffl__sheet fx-ffl__sheet--c absolute"><i>2025 · Paper Satellites</i></span>
      </div>
      <div class="fx-ffl__front absolute inset-0 flex items-end p-3.5">
        <span class="fx-ffl__tab absolute">ARCHIVE</span>
        <span class="fx-ffl__frontline flex flex-col gap-0.5"><b class="text-[14.5px] font-semibold">Studio folder</b><em class="font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] not-italic tracking-[0.05em]" data-read>Lid closed · 3 sheets inside</em></span>
      </div>
      <button class="fx-ffl__lid absolute left-0 right-0 top-0 h-full cursor-pointer touch-manipulation overflow-hidden" type="button" data-lid aria-expanded="false" aria-label="Lift the frosted folder lid">
        <span class="fx-ffl__gloss pointer-events-none absolute" aria-hidden="true"></span>
        <span class="fx-ffl__tab fx-ffl__tab--lid absolute">ARCHIVE</span>
      </button>
    </div>
  </div>
  <div class="fx-ffl__bar flex justify-center">
    <button class="fx-ffl__toggle min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-toggle aria-pressed="false">Lift lid</button>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const folder = root.querySelector('[data-folder]');
  const lid = root.querySelector('[data-lid]');
  const toggle = root.querySelector('[data-toggle]');
  const readEl = root.querySelector('[data-read]');
  let open = false;

  function paint() {
    root.setAttribute('data-open', open ? 'on' : 'off');
    lid.setAttribute('aria-expanded', open ? 'true' : 'false');
    lid.setAttribute('aria-label', open ? 'Lower the frosted folder lid' : 'Lift the frosted folder lid');
    toggle.setAttribute('aria-pressed', open ? 'true' : 'false');
    toggle.textContent = open ? 'Lower lid' : 'Lift lid';
    readEl.textContent = open ? 'Lid open · 3 sheets revealed' : 'Lid closed · 3 sheets inside';
  }
  function flip() { open = !open; paint(); }
  function onMove(e) {
    const r = stage.getBoundingClientRect();
    const tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2));
    const ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2));
    folder.style.setProperty('--tx', tx.toFixed(3));
    folder.style.setProperty('--ty', ty.toFixed(3));
  }
  function onLeave() {
    folder.style.setProperty('--tx', '0');
    folder.style.setProperty('--ty', '0');
  }
  lid.addEventListener('click', flip);
  toggle.addEventListener('click', flip);
  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerleave', onLeave);
  paint();
  return function () {
    lid.removeEventListener('click', flip);
    toggle.removeEventListener('click', flip);
    stage.removeEventListener('pointermove', onMove);
    stage.removeEventListener('pointerleave', onLeave);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ffl',
  componentName: 'FrostedFolderLidHinge'
});

export const mount = component.mount;
export const code = component.code;
export default component;
