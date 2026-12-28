import { define } from '../_kit.js';

/* 21 — Dual theme ripple toggle
   A single switch swaps the whole card between Dusk (deep slate) and Dawn
   (warm paper) with a circular ripple that expands from the switch itself.
   The ripple origin is measured from the click, the switch is a role="switch"
   button with aria-checked, and the readout names the active theme. */

export const meta = {
  slug: 'dual-theme-ripple-toggle',
  name: 'Dual theme ripple toggle',
  group: 'Print Tickets & Tactile Controls',
  blurb: 'One switch swaps the whole card between Dusk and Dawn with a circular ripple that expands from the switch itself. The ripple origin follows the click, the control is a proper role="switch" button and the readout names the active theme.',
  hint: 'press the switch · watch the theme ripple out from it'
};

const html = `
<div class="fx-dtr__inner" data-root>
  <div class="fx-dtr__card" data-card>
    <span class="fx-dtr__ripple" data-ripple aria-hidden="true"></span>
    <div class="fx-dtr__content">
      <p class="fx-dtr__kicker">Reading mode</p>
      <h3 class="fx-dtr__head" data-head>Dusk · deep slate</h3>
      <p class="fx-dtr__copy" data-copy>Low light for late listening. Cool ink on a slate ground, amber for the one action that matters.</p>
      <div class="fx-dtr__foot">
        <p class="fx-dtr__read" data-read>Theme · Dusk</p>
        <button class="fx-dtr__switch" type="button" role="switch" aria-checked="false" aria-label="Switch between Dusk and Dawn theme" data-switch>
          <span class="fx-dtr__track"><i class="fx-dtr__sun" aria-hidden="true"></i><i class="fx-dtr__moon" aria-hidden="true"></i><b class="fx-dtr__thumb"></b></span>
        </button>
      </div>
    </div>
  </div>
  <p class="fx-dtr__hint">Dusk ↔ Dawn · ripple starts under the switch</p>
</div>
`;

const css = `
.fx-dtr{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-dtr,.fx-dtr *,.fx-dtr *::before,.fx-dtr *::after{box-sizing:border-box}
.fx-dtr__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;background:radial-gradient(86% 80% at 50% 36%,#172433 0%,#0C0F14 62%,#080B10 100%)}
.fx-dtr__card{position:relative;width:min(100%,400px);border-radius:24px;overflow:hidden;border:1px solid rgba(234,240,246,.14);background:linear-gradient(170deg,#18222F,#0D1219);box-shadow:0 24px 46px rgba(0,0,0,.48),inset 0 1px 0 rgba(255,255,255,.08);transition:border-color .4s,box-shadow .4s}
.fx-dtr__ripple{position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#F3E9D2;transform:scale(0);opacity:0;pointer-events:none;z-index:0}
.fx-dtr__card.is-rippling .fx-dtr__ripple{animation:fx-dtr-ripple .62s cubic-bezier(.25,.9,.3,1) both}
@keyframes fx-dtr-ripple{0%{transform:scale(0);opacity:1}70%{opacity:1}100%{transform:scale(var(--rs,60));opacity:1}}
.fx-dtr__content{position:relative;z-index:1;padding:22px 20px 18px;display:flex;flex-direction:column;gap:8px}
.fx-dtr__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:#F59E0B}
.fx-dtr__head{margin:0;font-size:26px;font-weight:700;letter-spacing:-.045em;line-height:1.02;color:#F6F8FB}
.fx-dtr__copy{margin:0;font-size:12.5px;line-height:1.58;color:#B7C2CF;max-width:34ch}
.fx-dtr__foot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:8px}
.fx-dtr__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.07em;color:#7DD3FC;font-variant-numeric:tabular-nums}
.fx-dtr__switch{appearance:none;width:78px;height:44px;padding:0;border:0;border-radius:999px;background:transparent;cursor:pointer;outline:none;touch-action:manipulation;display:grid;place-items:center}
.fx-dtr__switch:focus-visible .fx-dtr__track{outline:2px solid #F59E0B;outline-offset:3px}
.fx-dtr__switch:active .fx-dtr__thumb{transform:scale(.92)}
.fx-dtr__track{position:relative;display:block;width:70px;height:36px;border-radius:999px;background:#101A26;border:1px solid rgba(234,240,246,.22);box-shadow:inset 0 2px 5px rgba(0,0,0,.45);transition:background .34s,border-color .34s}
.fx-dtr__sun,.fx-dtr__moon{position:absolute;top:50%;width:12px;height:12px;margin-top:-6px;border-radius:50%;transition:opacity .34s,transform .34s}
.fx-dtr__sun{left:9px;background:#F59E0B;box-shadow:0 0 0 3px rgba(245,158,11,.22)}
.fx-dtr__moon{right:9px;background:#7DD3FC;box-shadow:inset -3px -1px 0 #0F1B27,0 0 0 2px rgba(125,211,252,.24)}
.fx-dtr__thumb{position:absolute;left:3px;top:3px;width:26px;height:26px;border-radius:50%;background:linear-gradient(160deg,#33465B,#15212E);border:1px solid rgba(234,240,246,.32);box-shadow:0 4px 8px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.3);transition:transform .3s cubic-bezier(.2,1.4,.4,1),background .3s,border-color .3s}
.fx-dtr__switch[aria-checked="true"] .fx-dtr__thumb{transform:translateX(32px);background:linear-gradient(160deg,#FDE68A,#F59E0B);border-color:#FDE68A}
.fx-dtr__switch[aria-checked="true"] .fx-dtr__sun{opacity:.35;transform:scale(.7)}
.fx-dtr__switch[aria-checked="true"] .fx-dtr__moon{opacity:.35;transform:scale(.7)}
.fx-dtr__card.is-light{border-color:rgba(120,96,52,.34);background:linear-gradient(170deg,#FBF4E4,#EFE2C8);box-shadow:0 24px 46px rgba(0,0,0,.34),inset 0 1px 0 rgba(255,255,255,.6)}
.fx-dtr__card.is-light .fx-dtr__head{color:#1D1A14}
.fx-dtr__card.is-light .fx-dtr__copy{color:#5E4C2E}
.fx-dtr__card.is-light .fx-dtr__kicker{color:#B45309}
.fx-dtr__card.is-light .fx-dtr__read{color:#8A5A10}
.fx-dtr__card.is-light .fx-dtr__track{background:#E6D5B0;border-color:rgba(120,96,52,.4);box-shadow:inset 0 2px 5px rgba(120,96,52,.25)}
.fx-dtr__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(183,194,207,.62);text-transform:uppercase}
@container (max-width:390px){
  .fx-dtr__inner{padding:10px}
  .fx-dtr__content{padding:18px 15px 14px}
  .fx-dtr__head{font-size:22px}
  .fx-dtr__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-dtr__card,.fx-dtr__track,.fx-dtr__thumb,.fx-dtr__sun,.fx-dtr__moon{transition:none !important}
  .fx-dtr__card.is-rippling .fx-dtr__ripple{animation:none;opacity:0}
}
`;

const twHtml = `
<div class="fx-dtr__inner absolute inset-0 flex flex-col items-center justify-center gap-2.5 p-4" data-root>
  <div class="fx-dtr__card relative w-full max-w-[400px] overflow-hidden rounded-3xl" data-card>
    <span class="fx-dtr__ripple pointer-events-none absolute left-1/2 top-1/2 z-0" data-ripple aria-hidden="true"></span>
    <div class="fx-dtr__content relative z-[1] flex flex-col gap-2 px-5 pb-4 pt-5">
      <p class="fx-dtr__kicker m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8px] uppercase tracking-[0.14em]">Reading mode</p>
      <h3 class="fx-dtr__head m-0 text-[26px] font-bold leading-none" data-head>Dusk · deep slate</h3>
      <p class="fx-dtr__copy m-0 text-[12.5px] leading-normal" data-copy>Low light for late listening. Cool ink on a slate ground, amber for the one action that matters.</p>
      <div class="fx-dtr__foot mt-2 flex items-center justify-between gap-3">
        <p class="fx-dtr__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.07em]" data-read>Theme · Dusk</p>
        <button class="fx-dtr__switch grid size-11 w-[78px] cursor-pointer touch-manipulation place-items-center rounded-full p-0" type="button" role="switch" aria-checked="false" aria-label="Switch between Dusk and Dawn theme" data-switch>
          <span class="fx-dtr__track relative block h-9 w-[70px] rounded-full"><i class="fx-dtr__sun absolute" aria-hidden="true"></i><i class="fx-dtr__moon absolute" aria-hidden="true"></i><b class="fx-dtr__thumb absolute" aria-hidden="true"></b></span>
        </button>
      </div>
    </div>
  </div>
  <p class="fx-dtr__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">Dusk ↔ Dawn · ripple starts under the switch</p>
</div>
`;

const twCss = css;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const sw = root.querySelector('[data-switch]');
  const head = root.querySelector('[data-head]');
  const copy = root.querySelector('[data-copy]');
  const readEl = root.querySelector('[data-read]');
  const ripple = root.querySelector('[data-ripple]');
  let light = false;
  let timer = 0;

  function paint() {
    card.classList.toggle('is-light', light);
    sw.setAttribute('aria-checked', light ? 'true' : 'false');
    head.textContent = light ? 'Dawn · warm paper' : 'Dusk · deep slate';
    copy.textContent = light
      ? 'Morning light for slow reading. Warm ink on paper, with amber kept for the one action that matters.'
      : 'Low light for late listening. Cool ink on a slate ground, amber for the one action that matters.';
    readEl.textContent = 'Theme · ' + (light ? 'Dawn' : 'Dusk');
    root.setAttribute('data-theme', light ? 'dawn' : 'dusk');
  }

  function toggle(e) {
    const cr = card.getBoundingClientRect();
    const sr = sw.getBoundingClientRect();
    const cx = (e && typeof e.clientX === 'number' && e.clientX > 0 ? e.clientX : sr.left + sr.width / 2) - cr.left;
    const cy = (e && typeof e.clientY === 'number' && e.clientY > 0 ? e.clientY : sr.top + sr.height / 2) - cr.top;
    ripple.style.left = cx + 'px';
    ripple.style.top = cy + 'px';
    const reach = Math.max(
      Math.sqrt(cx * cx + cy * cy),
      Math.sqrt((cr.width - cx) * (cr.width - cx) + cy * cy),
      Math.sqrt(cx * cx + (cr.height - cy) * (cr.height - cy)),
      Math.sqrt((cr.width - cx) * (cr.width - cx) + (cr.height - cy) * (cr.height - cy))
    );
    ripple.style.setProperty('--rs', String(Math.ceil(reach / 5) + 2));
    light = !light;
    card.classList.remove('is-rippling');
    void card.offsetWidth;
    card.classList.add('is-rippling');
    window.clearTimeout(timer);
    timer = window.setTimeout(function () { card.classList.remove('is-rippling'); }, 660);
    paint();
  }

  sw.addEventListener('click', toggle);
  paint();
  return function () {
    window.clearTimeout(timer);
    sw.removeEventListener('click', toggle);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dtr',
  componentName: 'DualThemeRippleToggle'
});

export const mount = component.mount;
export const code = component.code;
export default component;
