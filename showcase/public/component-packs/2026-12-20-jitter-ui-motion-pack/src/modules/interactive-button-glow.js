import { define } from '../_kit.js';

/* 08 — Interactive glow button
   A radial specular border and aura follow the pointer around a glass button,
   with a real press depth and a locked/unlocked toggle on click. */

export const meta = {
  slug: 'interactive-button-glow',
  name: 'Interactive button glow',
  group: 'Prompt, Glow & Trace Buttons',
  blurb: 'A glass button whose border, aura and inner sheen all track the pointer as a radial glow, then press down with real depth and toggle a locked studio state.',
  hint: 'move the pointer across the button · click to toggle · press depth'
};

const html = `
<div class="fx-ibg__inner" data-root>
  <div class="fx-ibg__wash" aria-hidden="true"></div>
  <div class="fx-ibg__top">
    <span class="fx-ibg__tag"><i aria-hidden="true"></i>POINTER GLOW</span>
    <span class="fx-ibg__read" data-read>LOCKED · GLOW READY</span>
  </div>

  <div class="fx-ibg__center">
    <div class="fx-ibg__orb" aria-hidden="true"><i></i><i></i><i></i></div>
    <button class="fx-ibg__btn" type="button" aria-pressed="false" data-glow>
      <span class="fx-ibg__edge" aria-hidden="true"></span>
      <span class="fx-ibg__aura" aria-hidden="true"></span>
      <span class="fx-ibg__sheen" aria-hidden="true"></span>
      <span class="fx-ibg__icon" aria-hidden="true">
        <svg viewBox="0 0 22 22" width="18" height="18" fill="none"><rect x="5" y="9.4" width="12" height="8.4" rx="2.3" stroke="currentColor" stroke-width="1.7"/><path d="M7.8 9.4V7.1a3.2 3.2 0 0 1 6.4 0v2.3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="11" cy="13.4" r="1.25" fill="currentColor"/></svg>
      </span>
      <span class="fx-ibg__label" data-label>Unlock studio</span>
      <span class="fx-ibg__kbd" aria-hidden="true">↵</span>
    </button>
    <div class="fx-ibg__caption">
      <span class="fx-ibg__status"><i aria-hidden="true"></i><b data-status>Studio locked</b></span>
      <span class="fx-ibg__coord" data-coord>X 50 · Y 50</span>
    </div>
  </div>

  <p class="fx-ibg__hint">MOVE THE POINTER · CLICK TO TOGGLE · PRESS DEPTH</p>
</div>
`;

const css = `
.fx-ibg{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#090C14;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-ibg,.fx-ibg *,.fx-ibg *::before,.fx-ibg *::after{box-sizing:border-box}
.fx-ibg__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 22px 22px}
.fx-ibg__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(62% 58% at 76% 22%,rgba(126,242,198,.14),transparent 66%),radial-gradient(58% 56% at 18% 78%,rgba(103,212,255,.13),transparent 66%),radial-gradient(42% 42% at 50% 52%,rgba(183,164,255,.08),transparent 74%)}
.fx-ibg__wash::after{content:"";position:absolute;inset:0;opacity:.25;background-image:radial-gradient(rgba(246,248,253,.18) 1px,transparent 1px);background-size:24px 24px;mask-image:radial-gradient(68% 68% at 50% 48%,#000,transparent 80%)}
.fx-ibg__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:5;pointer-events:none}
.fx-ibg__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-ibg__tag i{width:5px;height:5px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 10px #7EF2C6}
.fx-ibg__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7EF2C6}
.fx-ibg.is-active .fx-ibg__read{color:#FFD479}

.fx-ibg__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:22px}
.fx-ibg__orb{position:absolute;left:50%;top:50%;width:min(62cqw,300px);aspect-ratio:1;transform:translate(-50%,-58%);border-radius:50%;pointer-events:none;z-index:-1;
  background:radial-gradient(circle at 42% 36%,rgba(126,242,198,.24),rgba(103,212,255,.12) 40%,rgba(183,164,255,.06) 62%,transparent 74%);filter:blur(18px)}
.fx-ibg__orb i{position:absolute;border-radius:50%;border:1px solid rgba(246,248,253,.12)}
.fx-ibg__orb i:nth-child(1){inset:8%}
.fx-ibg__orb i:nth-child(2){inset:20%;border-color:rgba(126,242,198,.16)}
.fx-ibg__orb i:nth-child(3){inset:33%;border-color:rgba(103,212,255,.2)}

.fx-ibg__btn{position:relative;appearance:none;cursor:pointer;outline:none;overflow:visible;display:inline-flex;align-items:center;gap:10px;min-width:min(72cqw,278px);justify-content:center;
  padding:18px 24px;border-radius:20px;border:0;color:#F6F8FD;font:600 14.5px 'Switzer',system-ui,sans-serif;letter-spacing:-.015em;
  background:linear-gradient(180deg,#202A44,#101526 64%,#0B0F1C);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.2),inset 0 -2px 5px rgba(0,0,0,.55),0 16px 34px rgba(0,0,0,.42);
  transform:translateY(0) scale(1);
  transition:transform .38s cubic-bezier(.2,1.45,.4,1),box-shadow .38s,background .4s}
.fx-ibg__btn:hover{transform:translateY(-2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 -2px 5px rgba(0,0,0,.5),0 22px 42px rgba(0,0,0,.48)}
.fx-ibg__btn:active,.fx-ibg__btn.is-pressed{transform:translateY(1px) scale(.965);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 4px 10px rgba(0,0,0,.56),0 8px 18px rgba(0,0,0,.36);transition-duration:.09s}
.fx-ibg__btn:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-ibg__edge{position:absolute;inset:0;border-radius:inherit;padding:1.5px;pointer-events:none;z-index:3;
  background:radial-gradient(170px circle at var(--mx,50%) var(--my,50%),#C9FFF3 0%,#7EF2C6 18%,#67D4FF 38%,#B7A4FF 58%,rgba(246,248,253,.12) 78%);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;mask-composite:exclude;
  opacity:.78;transition:opacity .3s}
.fx-ibg__btn:hover .fx-ibg__edge{opacity:1}
.fx-ibg.is-active .fx-ibg__edge{background:radial-gradient(170px circle at var(--mx,50%) var(--my,50%),#FFF4D0 0%,#FFD479 20%,#FF9F6E 42%,#B7A4FF 62%,rgba(246,248,253,.12) 80%);opacity:1}
.fx-ibg__aura{position:absolute;left:50%;top:50%;width:190px;height:160px;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;z-index:-1;filter:blur(20px);opacity:.55;
  background:radial-gradient(closest-side,rgba(126,242,198,.6),rgba(103,212,255,.24) 48%,transparent 74%);transition:opacity .32s}
.fx-ibg__btn:hover .fx-ibg__aura{opacity:.9}
.fx-ibg.is-active .fx-ibg__aura{background:radial-gradient(closest-side,rgba(255,212,121,.62),rgba(255,139,115,.26) 48%,transparent 74%);opacity:1}
.fx-ibg__sheen{position:absolute;inset:0;border-radius:inherit;pointer-events:none;overflow:hidden;z-index:1}
.fx-ibg__sheen::after{content:"";position:absolute;inset:0;border-radius:inherit;
  background:radial-gradient(150px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.28),rgba(255,255,255,.06) 34%,transparent 64%);mix-blend-mode:screen}
.fx-ibg__icon{position:relative;z-index:2;display:grid;place-items:center;color:#7EF2C6;transition:transform .36s cubic-bezier(.2,1.6,.4,1),color .3s}
.fx-ibg__btn:hover .fx-ibg__icon{transform:rotate(-8deg) scale(1.12)}
.fx-ibg.is-active .fx-ibg__icon{color:#FFD479;transform:rotate(0) scale(1.06)}
.fx-ibg__label{position:relative;z-index:2}
.fx-ibg__kbd{position:relative;z-index:2;margin-left:4px;display:grid;place-items:center;width:23px;height:23px;border-radius:7px;border:1px solid rgba(246,248,253,.16);background:rgba(246,248,253,.06);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:11px;color:#9AA4BC;transition:transform .3s,color .3s,background .3s}
.fx-ibg__btn:hover .fx-ibg__kbd{color:#F6F8FD;background:rgba(246,248,253,.11);transform:translateY(-1px)}

.fx-ibg__caption{display:flex;align-items:center;gap:12px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;color:#7E8AA4}
.fx-ibg__status{display:inline-flex;align-items:center;gap:7px;color:#B9C3D7}
.fx-ibg__status i{width:6px;height:6px;border-radius:50%;background:#67D4FF;box-shadow:0 0 10px rgba(103,212,255,.8);transition:background .3s,box-shadow .3s,transform .35s cubic-bezier(.2,1.5,.4,1)}
.fx-ibg__status b{font-weight:400}
.fx-ibg.is-active .fx-ibg__status{color:#FFF2D0}
.fx-ibg.is-active .fx-ibg__status i{background:#FFD479;box-shadow:0 0 12px rgba(255,212,121,.9);transform:scale(1.3)}
.fx-ibg__coord{font-variant-numeric:tabular-nums;color:#66728C}
.fx-ibg__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.36)}
@container (max-width:420px){
  .fx-ibg__inner{padding:44px 14px 18px}
  .fx-ibg__btn{min-width:min(78cqw,250px);padding:16px 18px;font-size:13.5px;border-radius:18px}
  .fx-ibg__caption{flex-direction:column;gap:6px}
  .fx-ibg__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-ibg__btn,.fx-ibg__edge,.fx-ibg__aura,.fx-ibg__icon,.fx-ibg__kbd,.fx-ibg__status i{transition:none !important}
}
`;

const twHtml = `
<div class="fx-ibg__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-ibg__wash pointer-events-none absolute inset-0 bg-[radial-gradient(62%_58%_at_76%_22%,rgba(126,242,198,0.14),transparent_66%),radial-gradient(58%_56%_at_18%_78%,rgba(103,212,255,0.13),transparent_66%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[5] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#7EF2C6] shadow-[0_0_10px_#7EF2C6]" aria-hidden="true"></i>POINTER GLOW</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#7EF2C6]" data-read>LOCKED · GLOW READY</span>
  </div>

  <div class="relative z-[3] flex flex-col items-center gap-[22px]">
    <div class="fx-ibg__orb pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(62cqw,300px)] -translate-x-1/2 -translate-y-[58%] rounded-full bg-[radial-gradient(circle_at_42%_36%,rgba(126,242,198,0.24),rgba(103,212,255,0.12)_40%,transparent_74%)] blur-[18px]" aria-hidden="true"></div>
    <button class="fx-ibg__btn relative inline-flex min-w-[min(72cqw,278px)] cursor-pointer appearance-none items-center justify-center gap-2.5 rounded-[20px] border-0 bg-[linear-gradient(180deg,#202A44,#101526_64%,#0B0F1C)] px-6 py-[18px] text-[14.5px] font-semibold text-[#F6F8FD] outline-none" type="button" aria-pressed="false" data-glow>
      <span class="fx-ibg__edge pointer-events-none absolute inset-0 z-[3] rounded-[20px] p-[1.5px]" aria-hidden="true"></span>
      <span class="fx-ibg__aura pointer-events-none absolute left-1/2 top-1/2 -z-10 h-40 w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[20px]" aria-hidden="true"></span>
      <span class="fx-ibg__sheen pointer-events-none absolute inset-0 z-[1] overflow-hidden rounded-[20px]" aria-hidden="true"></span>
      <span class="fx-ibg__icon relative z-[2] grid place-items-center text-[#7EF2C6]" aria-hidden="true">
        <svg viewBox="0 0 22 22" width="18" height="18" fill="none"><rect x="5" y="9.4" width="12" height="8.4" rx="2.3" stroke="currentColor" stroke-width="1.7"/><path d="M7.8 9.4V7.1a3.2 3.2 0 0 1 6.4 0v2.3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="11" cy="13.4" r="1.25" fill="currentColor"/></svg>
      </span>
      <span class="relative z-[2]" data-label>Unlock studio</span>
      <span class="fx-ibg__kbd relative z-[2] ml-1 grid size-[23px] place-items-center rounded-[7px] border border-white/15 bg-white/5 font-[Commit_Mono,ui-monospace,monospace] text-[11px] text-[#9AA4BC]" aria-hidden="true">↵</span>
    </button>
    <div class="flex items-center gap-3 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.06em] text-[#7E8AA4]">
      <span class="fx-ibg__status inline-flex items-center gap-[7px] text-[#B9C3D7]"><i class="size-1.5 rounded-full bg-[#67D4FF]" aria-hidden="true"></i><b class="font-normal" data-status>Studio locked</b></span>
      <span class="tabular-nums text-[#66728C]" data-coord>X 50 · Y 50</span>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">MOVE THE POINTER · CLICK TO TOGGLE · PRESS DEPTH</p>
</div>
`;

const twCss = `
.fx-ibg.is-active .fx-ibg__read{color:#FFD479}
.fx-ibg__btn{box-shadow:inset 0 1px 0 rgba(255,255,255,0.2),inset 0 -2px 5px rgba(0,0,0,0.55),0 16px 34px rgba(0,0,0,0.42);transform:translateY(0) scale(1);transition:transform 0.38s cubic-bezier(0.2,1.45,0.4,1),box-shadow 0.38s,background 0.4s}
.fx-ibg__btn:hover{transform:translateY(-2px);box-shadow:inset 0 1px 0 rgba(255,255,255,0.28),inset 0 -2px 5px rgba(0,0,0,0.5),0 22px 42px rgba(0,0,0,0.48)}
.fx-ibg__btn:active,.fx-ibg__btn.is-pressed{transform:translateY(1px) scale(0.965);box-shadow:inset 0 1px 0 rgba(255,255,255,0.16),inset 0 4px 10px rgba(0,0,0,0.56),0 8px 18px rgba(0,0,0,0.36);transition-duration:0.09s}
.fx-ibg__btn:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-ibg__edge{background:radial-gradient(170px circle at var(--mx,50%) var(--my,50%),#C9FFF3 0%,#7EF2C6 18%,#67D4FF 38%,#B7A4FF 58%,rgba(246,248,253,0.12) 78%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;opacity:0.78;transition:opacity 0.3s}
.fx-ibg__btn:hover .fx-ibg__edge{opacity:1}
.fx-ibg.is-active .fx-ibg__edge{background:radial-gradient(170px circle at var(--mx,50%) var(--my,50%),#FFF4D0 0%,#FFD479 20%,#FF9F6E 42%,#B7A4FF 62%,rgba(246,248,253,0.12) 80%);opacity:1}
.fx-ibg__aura{transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(126,242,198,0.6),rgba(103,212,255,0.24) 48%,transparent 74%);opacity:0.55;transition:opacity 0.32s}
.fx-ibg__btn:hover .fx-ibg__aura{opacity:0.9}
.fx-ibg.is-active .fx-ibg__aura{background:radial-gradient(closest-side,rgba(255,212,121,0.62),rgba(255,139,115,0.26) 48%,transparent 74%);opacity:1}
.fx-ibg__sheen::after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(150px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,0.28),rgba(255,255,255,0.06) 34%,transparent 64%);mix-blend-mode:screen}
.fx-ibg__icon{transition:transform 0.36s cubic-bezier(0.2,1.6,0.4,1),color 0.3s}
.fx-ibg__btn:hover .fx-ibg__icon{transform:rotate(-8deg) scale(1.12)}
.fx-ibg.is-active .fx-ibg__icon{color:#FFD479;transform:scale(1.06)}
.fx-ibg__kbd{transition:transform 0.3s,color 0.3s,background 0.3s}
.fx-ibg__btn:hover .fx-ibg__kbd{color:#F6F8FD;background:rgba(246,248,253,0.11);transform:translateY(-1px)}
.fx-ibg__status i{transition:background 0.3s,box-shadow 0.3s,transform 0.35s cubic-bezier(0.2,1.5,0.4,1)}
.fx-ibg.is-active .fx-ibg__status{color:#FFF2D0}
.fx-ibg.is-active .fx-ibg__status i{background:#FFD479;box-shadow:0 0 12px rgba(255,212,121,0.9);transform:scale(1.3)}
@media (prefers-reduced-motion:reduce){.fx-ibg__btn,.fx-ibg__edge,.fx-ibg__aura,.fx-ibg__icon,.fx-ibg__kbd,.fx-ibg__status i{transition:none !important}}
`;

function setup(root) {
  const btn = root.querySelector('[data-glow]');
  const label = root.querySelector('[data-label]');
  const status = root.querySelector('[data-status]');
  const read = root.querySelector('[data-read]');
  const coord = root.querySelector('[data-coord]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let active = false;

  function setXY(x, y) {
    const clampedX = Math.max(0, Math.min(100, x));
    const clampedY = Math.max(0, Math.min(100, y));
    btn.style.setProperty('--mx', clampedX.toFixed(1) + '%');
    btn.style.setProperty('--my', clampedY.toFixed(1) + '%');
    coord.textContent = 'X ' + Math.round(clampedX) + ' · Y ' + Math.round(clampedY);
  }

  function onMove(event) {
    const rect = btn.getBoundingClientRect();
    setXY(((event.clientX - rect.left) / rect.width) * 100, ((event.clientY - rect.top) / rect.height) * 100);
  }
  function onLeave() {
    setXY(50, 50);
  }
  function onDown() {
    btn.classList.add('is-pressed');
  }
  function onUp() {
    btn.classList.remove('is-pressed');
  }
  function onClick() {
    active = !active;
    root.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    label.textContent = active ? 'Studio unlocked' : 'Unlock studio';
    status.textContent = active ? 'Studio unlocked' : 'Studio locked';
    read.textContent = active ? 'UNLOCKED · GLOW LIVE' : 'LOCKED · GLOW READY';
  }

  btn.addEventListener('pointermove', onMove);
  btn.addEventListener('pointerleave', onLeave);
  btn.addEventListener('pointerdown', onDown);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);
  btn.addEventListener('click', onClick);
  setXY(50, 50);

  return () => {
    btn.removeEventListener('pointermove', onMove);
    btn.removeEventListener('pointerleave', onLeave);
    btn.removeEventListener('pointerdown', onDown);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    btn.removeEventListener('click', onClick);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ibg',
  componentName: 'InteractiveButtonGlow'
});

export const mount = component.mount;
export const code = component.code;
export default component;
