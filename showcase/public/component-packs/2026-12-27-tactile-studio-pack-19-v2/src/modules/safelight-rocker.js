import { define } from '../_kit.js';

/* 01 — Safelight rocker switch
   A heavy darkroom rocker paddle that tilts on a real 3D hinge. Flipping it
   snaps the whole stage from cool daylight into a deep red safelight glow —
   the test print tints, the lamp warms and the readout reports the wavelength. */

export const meta = {
  slug: 'safelight-rocker',
  name: 'Safelight rocker switch',
  group: 'Studio Instruments & Switches',
  use: 'Photo editor theme toggle',
  pairing: 'Flip a photo editor or darkroom app between a neutral working light and a red safelight darkroom theme.',
  blurb: 'A heavy darkroom rocker that snaps the whole stage between paper-white daylight and a red safelight wash. The test strip tints, the lamp warms and the readout names the wavelength.',
  hint: 'press the rocker · Space or Enter flips it',
  keyboard: 'Tab to the switch; Space or Enter toggles. State is exposed via aria-checked and root[data-dark=\"on|off\"].',
  recipe: 'Swap the two readout strings and the wash colours in setup(); root[data-dark=\"on\"] is the hook for your own dark/light tokens. The switch fires a native click, so framework handlers work unchanged.'
};

const html = `
<div class="fx-tslr__inner" data-root>
  <div class="fx-tslr__lamp" aria-hidden="true"><i></i><b>Safelight</b></div>
  <div class="fx-tslr__print" aria-hidden="true">
    <div class="fx-tslr__sheet">
      <svg viewBox="0 0 240 140" class="fx-tslr__img">
        <rect x="14" y="14" width="212" height="112" rx="2" fill="none" stroke="currentColor" stroke-width="1" opacity=".35"/>
        <path d="M40 104 C 64 84, 70 52, 104 38 C 122 30, 140 36, 146 52 C 152 70, 136 84, 114 94 C 96 102, 70 104, 40 104 Z" fill="none" stroke="currentColor" stroke-width="1.4"/>
        <path d="M146 52 C 166 46, 186 52, 196 68 M114 94 C 132 106, 160 110, 186 102 M70 84 C 64 66, 72 46, 88 34" fill="none" stroke="currentColor" stroke-width="1"/>
        <circle cx="122" cy="64" r="4" fill="currentColor"/>
        <path d="M24 122 h34 M24 20 h18 M196 122 h20" stroke="currentColor" stroke-width="1.2" opacity=".6"/>
      </svg>
      <span class="fx-tslr__meta">Test strip 07 · fibre base · 8 × 10</span>
    </div>
  </div>
  <div class="fx-tslr__bar">
    <div class="fx-tslr__copy">
      <p class="fx-tslr__read" data-read aria-live="polite">Daylight · paper white</p>
      <span class="fx-tslr__sub" data-sub>Room light · 5600 K</span>
    </div>
    <button class="fx-tslr__rocker" type="button" role="switch" aria-checked="false" data-rocker aria-label="Safelight mode">
      <span class="fx-tslr__paddle">
        <i class="fx-tslr__pip" aria-hidden="true"></i>
        <b>Safelight</b>
      </span>
      <span class="fx-tslr__plate" aria-hidden="true"></span>
    </button>
  </div>
</div>
`;

const css = `
.fx-tslr{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tslr,.fx-tslr *,.fx-tslr *::before,.fx-tslr *::after{box-sizing:border-box}
.fx-tslr__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:18px 16px 14px;background:radial-gradient(86% 80% at 50% 30%,#232C36 0%,#141920 60%,#0C0F13 100%)}
.fx-tslr__inner::before{content:"";position:absolute;inset:0;background:radial-gradient(80% 78% at 50% 28%,#5A1219 0%,#260C10 56%,#0D0708 100%);opacity:0;transition:opacity .55s ease-out;pointer-events:none}
.fx-tslr[data-dark="on"] .fx-tslr__inner::before{opacity:1}
.fx-tslr__lamp{position:absolute;right:18px;top:16px;display:flex;align-items:center;gap:7px;z-index:2;opacity:.42;transition:opacity .5s}
.fx-tslr__lamp i{display:block;width:12px;height:12px;border-radius:50%;background:#5C6670;box-shadow:inset 0 1px 1px rgba(255,255,255,.35);transition:background .4s,box-shadow .5s}
.fx-tslr__lamp b{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.01em;font-weight:600;color:#8C98A4;transition:color .4s}
.fx-tslr[data-dark="on"] .fx-tslr__lamp{opacity:1}
.fx-tslr[data-dark="on"] .fx-tslr__lamp i{background:#FF5E5B;box-shadow:0 0 0 4px rgba(255,94,91,.16),0 0 22px 6px rgba(255,94,91,.55),inset 0 1px 1px rgba(255,255,255,.6)}
.fx-tslr[data-dark="on"] .fx-tslr__lamp b{color:#FF9A8E}
.fx-tslr__print{position:relative;z-index:1;width:min(100%,300px);perspective:700px}
.fx-tslr__sheet{position:relative;padding:10px 10px 8px;border-radius:4px;background:#E8E7E1;color:#25302E;box-shadow:0 20px 36px rgba(0,0,0,.46),inset 0 0 0 1px rgba(30,40,38,.14);transform:rotate(-1.4deg);transition:filter .55s ease-out,background .55s ease-out}
.fx-tslr[data-dark="on"] .fx-tslr__sheet{background:#D9C9C2;filter:brightness(.6) sepia(.55) hue-rotate(-32deg) saturate(2.2) contrast(1.05)}
.fx-tslr__img{display:block;width:100%;height:auto}
.fx-tslr__meta{display:block;margin-top:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.1em;color:#5E6A66;font-variant-numeric:tabular-nums}
.fx-tslr__bar{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:14px;width:min(100%,300px)}
.fx-tslr__copy{display:flex;flex-direction:column;gap:3px;min-width:0}
.fx-tslr__read{margin:0;font-size:12.5px;font-weight:600;letter-spacing:-.015em;color:#E6EDF3;white-space:nowrap}
.fx-tslr__sub{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;color:#2DD4BF;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tslr[data-dark="on"] .fx-tslr__sub{color:#FF9A8E}
.fx-tslr__rocker{appearance:none;position:relative;flex:none;width:104px;height:72px;padding:0;border:0;border-radius:16px;background:transparent;cursor:pointer;outline:none;touch-action:manipulation;perspective:260px;perspective-origin:50% 40%;
  -webkit-tap-highlight-color:transparent}
.fx-tslr__rocker:focus-visible{outline:2px solid #2DD4BF;outline-offset:4px}
.fx-tslr__rocker:active .fx-tslr__paddle{transform:rotateX(4deg) translateY(1px) scale(.98)}
.fx-tslr__plate{position:absolute;left:0;right:0;bottom:0;height:64px;border-radius:14px;z-index:0;background:linear-gradient(180deg,#2A323B,#12161B);box-shadow:0 16px 26px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.14),inset 0 -3px 6px rgba(0,0,0,.6)}
.fx-tslr__paddle{position:absolute;left:9px;right:9px;top:6px;height:56px;border-radius:11px;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;background:linear-gradient(180deg,#66737F 0%,#434E59 52%,#2C343D 100%);border:1px solid rgba(230,237,243,.34);box-shadow:0 5px 0 #0A0C0F,0 10px 16px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.32);transform-origin:50% 0%;transform:rotateX(-26deg);transition:transform .34s cubic-bezier(.2,1.55,.35,1),background .34s,box-shadow .34s}
.fx-tslr__paddle b{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;font-weight:700;letter-spacing:.01em;color:#CBD6DF;transition:color .3s}
.fx-tslr__pip{display:block;width:9px;height:9px;border-radius:50%;background:#161B20;box-shadow:inset 0 1px 2px rgba(0,0,0,.8),0 1px 0 rgba(255,255,255,.12);transition:background .3s,box-shadow .3s}
.fx-tslr[data-dark="on"] .fx-tslr__paddle{transform:rotateX(24deg);background:linear-gradient(180deg,#5A2A2E 0%,#3A161A 55%,#240C10 100%);border-color:rgba(255,120,110,.5);box-shadow:0 2px 0 #0A0C0F,0 8px 14px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,180,170,.4)}
.fx-tslr[data-dark="on"] .fx-tslr__paddle b{color:#FFB3A8}
.fx-tslr[data-dark="on"] .fx-tslr__pip{background:#FF5E5B;box-shadow:0 0 0 3px rgba(255,94,91,.22),0 0 12px 2px rgba(255,94,91,.75),inset 0 1px 1px rgba(255,255,255,.7)}
@media (hover:hover){
  .fx-tslr__rocker:hover .fx-tslr__paddle{filter:brightness(1.14)}
  .fx-tslr__rocker:hover .fx-tslr__plate{box-shadow:0 18px 30px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.2),inset 0 -3px 6px rgba(0,0,0,.6)}
}
@container (max-width:390px){
  .fx-tslr__inner{padding:12px 12px 10px;gap:12px}
  .fx-tslr__print{width:min(100%,230px)}
  .fx-tslr__bar{width:min(100%,250px);gap:10px}
  .fx-tslr__read{font-size:11.5px}
  .fx-tslr__rocker{width:92px;height:68px}
  .fx-tslr__paddle{height:52px}
  .fx-tslr__plate{height:60px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tslr__inner::before,.fx-tslr__sheet,.fx-tslr__paddle,.fx-tslr__lamp,.fx-tslr__lamp i,.fx-tslr__pip,.fx-tslr__sub{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tslr__inner absolute inset-0 flex flex-col items-center justify-center gap-4 px-4 pb-3.5 pt-[18px]" data-root>
  <div class="fx-tslr__lamp absolute right-4 top-4 z-[2] flex items-center gap-1.5" aria-hidden="true"><i></i><b>Safelight</b></div>
  <div class="fx-tslr__print relative z-[1] w-full max-w-[300px]" aria-hidden="true">
    <div class="fx-tslr__sheet relative rounded-[4px] px-2.5 pb-2 pt-2.5">
      <svg viewBox="0 0 240 140" class="fx-tslr__img block h-auto w-full">
        <rect x="14" y="14" width="212" height="112" rx="2" fill="none" stroke="currentColor" stroke-width="1" opacity=".35"/>
        <path d="M40 104 C 64 84, 70 52, 104 38 C 122 30, 140 36, 146 52 C 152 70, 136 84, 114 94 C 96 102, 70 104, 40 104 Z" fill="none" stroke="currentColor" stroke-width="1.4"/>
        <path d="M146 52 C 166 46, 186 52, 196 68 M114 94 C 132 106, 160 110, 186 102 M70 84 C 64 66, 72 46, 88 34" fill="none" stroke="currentColor" stroke-width="1"/>
        <circle cx="122" cy="64" r="4" fill="currentColor"/>
        <path d="M24 122 h34 M24 20 h18 M196 122 h20" stroke="currentColor" stroke-width="1.2" opacity=".6"/>
      </svg>
      <span class="fx-tslr__meta mt-1.5 block font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.1em]">Test strip 07 · fibre base · 8 × 10</span>
    </div>
  </div>
  <div class="fx-tslr__bar relative z-[2] flex w-full max-w-[300px] items-center justify-between gap-3.5">
    <div class="fx-tslr__copy flex min-w-0 flex-col gap-[3px]">
      <p class="fx-tslr__read m-0 whitespace-nowrap text-[12.5px] font-semibold" data-read aria-live="polite">Daylight · paper white</p>
      <span class="fx-tslr__sub font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.06em]" data-sub>Room light · 5600 K</span>
    </div>
    <button class="fx-tslr__rocker relative h-[72px] w-[104px] flex-none cursor-pointer touch-manipulation rounded-2xl border-0 bg-transparent p-0" type="button" role="switch" aria-checked="false" data-rocker aria-label="Safelight mode">
      <span class="fx-tslr__paddle absolute left-2 right-2 top-1.5 flex h-14 flex-col items-center justify-center gap-[5px] rounded-[11px]"><i class="fx-tslr__pip block h-[9px] w-[9px] rounded-full" aria-hidden="true"></i><b class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] font-bold tracking-[0.01em]">Safelight</b></span>
      <span class="fx-tslr__plate absolute bottom-0 left-0 right-0 h-16 rounded-[14px]" aria-hidden="true"></span>
    </button>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const rocker = root.querySelector('[data-rocker]');
  const readEl = root.querySelector('[data-read]');
  const subEl = root.querySelector('[data-sub]');
  let dark = false;

  function paint() {
    root.setAttribute('data-dark', dark ? 'on' : 'off');
    rocker.setAttribute('aria-checked', dark ? 'true' : 'false');
    readEl.textContent = dark ? 'Safelight on · 590 nm' : 'Daylight · paper white';
    subEl.textContent = dark ? 'Red safelight · 15 W' : 'Room light · 5600 K';
  }
  function flip() { dark = !dark; paint(); }
  rocker.addEventListener('click', flip);
  paint();

  return function () {
    rocker.removeEventListener('click', flip);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tslr',
  componentName: 'SafelightRocker'
});

export const mount = component.mount;
export const code = component.code;
export default component;
