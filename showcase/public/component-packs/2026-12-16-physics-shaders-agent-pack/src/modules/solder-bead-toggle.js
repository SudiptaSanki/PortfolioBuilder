import { define } from '../_kit.js';

/* 13 — Solder-bead toggle
   The knob is a solder bead on a PCB trace: metal gradient, wet iron
   highlight, a meniscus fillet that only appears while it melts. Toggling
   squashes the bead, pools it onto the pad and reflows it on the far side. */

export const meta = {
  slug: 'solder-bead-toggle',
  name: 'Solder-bead toggle',
  group: 'CSS-3D & Micro-Craft',
  blurb: 'A switch whose knob is a solder bead: metal gradient, wet-iron highlight and a meniscus fillet that forms only while it melts onto the far pad. Real switch semantics, Space and Enter included.',
  hint: 'click to melt the joint · space toggles'
};

const html = `
<div class="fx-sb" data-root>
  <button class="fx-sb__switch" type="button" role="switch" aria-checked="false" data-switch aria-label="Solder joint">
    <span class="fx-sb__trace" aria-hidden="true"></span>
    <span class="fx-sb__pad fx-sb__pad--off" aria-hidden="true"></span>
    <span class="fx-sb__pad fx-sb__pad--on" aria-hidden="true"></span>
    <span class="fx-sb__bead" data-bead aria-hidden="true"><i></i><b></b></span>
    <span class="fx-sb__state" data-state aria-hidden="true">COLD</span>
  </button>

  <div class="fx-sb__hud" aria-hidden="true">
    <span class="fx-sb__tag"><i></i>SOLDER · 0.62 MM</span>
    <span class="fx-sb__read" data-read>JOINT COLD</span>
  </div>

  <div class="fx-sb__meta">
    <p class="fx-sb__name">Reflow <em>no. 2</em></p>
    <p class="fx-sb__note">The bead melts on toggle: fillet, pool, then it reflows onto the far pad.</p>
  </div>

  <p class="fx-sb__hint">CLICK OR SPACE TOGGLES · ENTER REFLOWS · THE FILLET ONLY FORMS WHILE IT IS WET</p>
</div>
`;

const css = `
.fx-sb{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate;
  display:grid;place-items:center}
.fx-sb,.fx-sb *,.fx-sb *::before,.fx-sb *::after{box-sizing:border-box}
.fx-sb__switch{position:relative;appearance:none;display:block;width:min(72%,232px);height:74px;
  border:1px solid rgba(244,244,245,.12);border-radius:999px;background:
    radial-gradient(70% 120% at 30% 0%,rgba(244,244,245,.07),transparent 62%),
    linear-gradient(180deg,#121216,#0B0B0E);
  cursor:pointer;padding:0;box-shadow:inset 0 2px 6px rgba(0,0,0,.6),0 10px 26px rgba(0,0,0,.5);
  transition:border-color .3s,box-shadow .3s}
.fx-sb__switch:hover{border-color:rgba(34,211,238,.34)}
.fx-sb__switch:focus-visible{outline:2px solid #A855F7;outline-offset:4px}
.fx-sb__switch[aria-checked="true"]{border-color:rgba(34,211,238,.4);
  box-shadow:inset 0 2px 6px rgba(0,0,0,.6),0 10px 26px rgba(0,0,0,.5),0 0 0 4px rgba(34,211,238,.08)}
.fx-sb__trace{position:absolute;left:16px;right:16px;top:50%;height:3px;margin-top:-1.5px;
  border-radius:2px;background:linear-gradient(90deg,rgba(34,211,238,.25),rgba(168,85,247,.28));
  box-shadow:0 0 10px rgba(34,211,238,.14)}
.fx-sb__pad{position:absolute;top:50%;width:26px;height:20px;margin-top:-10px;border-radius:3px;
  background:linear-gradient(150deg,#3A3A44,#1D1D22 62%,#141418);
  box-shadow:inset 0 0 0 1px rgba(244,244,245,.14);transition:background .3s,box-shadow .3s}
.fx-sb__pad--off{left:13px}
.fx-sb__pad--on{right:13px}
.fx-sb__pad--on::after{content:"";position:absolute;inset:0;border-radius:3px;opacity:0;
  background:linear-gradient(150deg,rgba(34,211,238,.5),rgba(34,211,238,.1));transition:opacity .3s}
.fx-sb__switch[aria-checked="true"] .fx-sb__pad--on::after{opacity:1}
.fx-sb__bead{position:absolute;top:50%;left:32px;width:34px;height:34px;margin-top:-17px;
  border-radius:50%;will-change:transform;
  background:radial-gradient(circle at 34% 28%,#FBFBFF 0%,#D7D9E2 18%,#9AA0AE 44%,#5A6070 68%,#2A2E38 88%,#191C22 100%);
  box-shadow:0 6px 14px rgba(0,0,0,.6),inset 0 -2px 5px rgba(0,0,0,.45),inset 0 2px 3px rgba(255,255,255,.6);
  transition:left .48s cubic-bezier(.34,1.42,.5,1),transform .28s cubic-bezier(.16,1,.3,1),box-shadow .3s}
.fx-sb__switch[aria-checked="true"] .fx-sb__bead{left:calc(100% - 66px);
  box-shadow:0 6px 18px rgba(0,0,0,.6),0 0 26px rgba(34,211,238,.34),inset 0 -2px 5px rgba(0,0,0,.42),inset 0 2px 3px rgba(255,255,255,.7)}
.fx-sb__swittch:active .fx-sb__bead{transform:scale(.94)}
.fx-sb__switch:active .fx-sb__bead{transform:scale(.9,.86)}
.fx-sb__bead i{position:absolute;left:22%;top:16%;width:30%;height:26%;border-radius:50%;
  background:radial-gradient(circle,#FFFFFF,rgba(255,255,255,0) 72%);opacity:.9;
  transform:rotate(-18deg);transition:opacity .3s}
.fx-sb__bead b{position:absolute;left:50%;bottom:-7px;width:44px;height:16px;margin-left:-22px;
  border-radius:50%;opacity:0;transform:scale(.4);
  background:radial-gradient(closest-side,rgba(217,222,235,.9),rgba(120,130,150,.4) 62%,transparent 100%);
  transition:opacity .22s,transform .38s cubic-bezier(.16,1,.3,1)}
.fx-sb__bead.is-wet b{opacity:.85;transform:scale(1)}
.fx-sb__bead.is-wet{animation:fx-sb-melt .52s cubic-bezier(.34,1.42,.5,1)}
@keyframes fx-sb-melt{
  0%{transform:scale(1)}
  34%{transform:scale(1.2,.76)}
  62%{transform:scale(.94,1.08)}
  100%{transform:scale(1)}
}
.fx-sb__state{position:absolute;left:50%;bottom:9px;transform:translateX(-50%);
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.24em;
  color:#52525B;transition:color .3s}
.fx-sb__switch[aria-checked="true"] .fx-sb__state{color:#22D3EE}
.fx-sb__hud{position:absolute;left:16px;right:16px;top:13px;display:flex;align-items:baseline;
  justify-content:space-between;gap:10px;pointer-events:none;z-index:4;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-sb__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-sb__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 7px #22D3EE}
.fx-sb__read{color:#22D3EE;font-variant-numeric:tabular-nums}
.fx-sb__meta{position:absolute;left:16px;bottom:30px;right:16px;z-index:4;pointer-events:none}
.fx-sb__name{margin:0;font-size:16px;letter-spacing:-.03em;font-weight:500}
.fx-sb__name em{font-style:normal;color:#A855F7}
.fx-sb__note{margin:4px 0 0;font-size:10px;line-height:1.45;color:#A1A1AA;max-width:42ch}
.fx-sb__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:4}
@container (max-width:430px){
  .fx-sb__switch{width:min(78%,210px);height:66px}
  .fx-sb__note{display:none}
  .fx-sb__hint{display:none}
}
`;

const twHtml = `
<div class="relative grid h-full w-full place-items-center overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <button class="fx-sb__switch relative block h-[74px] w-[min(72%,232px)] cursor-pointer appearance-none rounded-full border border-[#F4F4F51F] bg-[radial-gradient(70%_120%_at_30%_0%,rgba(244,244,245,0.07),transparent_62%),linear-gradient(180deg,#121216,#0B0B0E)] p-0 shadow-[inset_0_2px_6px_rgba(0,0,0,0.6),0_10px_26px_rgba(0,0,0,0.5)] transition hover:border-[#22D3EE57]" type="button" role="switch" aria-checked="false" data-switch aria-label="Solder joint">
    <span class="fx-sb__trace absolute inset-x-4 top-1/2 block h-[3px] -mt-[1.5px] rounded-sm" aria-hidden="true"></span>
    <span class="fx-sb__pad fx-sb__pad--off absolute left-[13px] top-1/2 -mt-2.5 h-5 w-[26px] rounded-sm" aria-hidden="true"></span>
    <span class="fx-sb__pad fx-sb__pad--on absolute right-[13px] top-1/2 -mt-2.5 h-5 w-[26px] rounded-sm" aria-hidden="true"></span>
    <span class="fx-sb__bead absolute left-8 top-1/2 -mt-[17px] block h-[34px] w-[34px] rounded-full" data-bead aria-hidden="true"><i></i><b></b></span>
    <span class="fx-sb__state absolute bottom-[9px] left-1/2 -translate-x-1/2 text-[7px] tracking-[0.24em] text-[#52525B] transition-colors" data-state aria-hidden="true">COLD</span>
  </button>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[4] flex items-baseline justify-between gap-2.5 text-[8px] uppercase tracking-[0.15em]">
    <span class="inline-flex items-center gap-1.5 text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#22D3EE] shadow-[0_0_7px_#22D3EE]"></i>SOLDER · 0.62 MM</span>
    <span class="text-[#22D3EE] [font-variant-numeric:tabular-nums]" data-read>JOINT COLD</span>
  </div>

  <div class="pointer-events-none absolute inset-x-4 bottom-[30px] z-[4]">
    <p class="m-0 text-base font-medium tracking-[-0.03em]">Reflow <em class="not-italic text-[#A855F7]">no. 2</em></p>
    <p class="mb-0 mt-1 max-w-[42ch] text-[10px] leading-snug text-[#A1A1AA]">The bead melts on toggle: fillet, pool, then it reflows onto the far pad.</p>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">CLICK OR SPACE TOGGLES · ENTER REFLOWS · THE FILLET ONLY FORMS WHILE IT IS WET</p>
</div>
`;

const twCss = `
.fx-sb__trace{background:linear-gradient(90deg,rgba(34,211,238,0.25),rgba(168,85,247,0.28));box-shadow:0_0_10px_rgba(34,211,238,0.14)}
.fx-sb__pad{background:linear-gradient(150deg,#3A3A44,#1D1D22_62%,#141418);box-shadow:inset_0_0_0_1px_rgba(244,244,245,0.14);transition:background_0.3s,box-shadow_0.3s}
.fx-sb__pad--on::after{content:"";position:absolute;inset:0;border-radius:3px;opacity:0;background:linear-gradient(150deg,rgba(34,211,238,0.5),rgba(34,211,238,0.1));transition:opacity_0.3s}
.fx-sb__switch[aria-checked="true"] .fx-sb__pad--on::after{opacity:1}
.fx-sb__bead{background:radial-gradient(circle_at_34%_28%,#FBFBFF_0%,#D7D9E2_18%,#9AA0AE_44%,#5A6070_68%,#2A2E38_88%,#191C22_100%);box-shadow:0_6px_14px_rgba(0,0,0,0.6),inset_0_-2px_5px_rgba(0,0,0,0.45),inset_0_2px_3px_rgba(255,255,255,0.6);transition:left_0.48s_cubic-bezier(0.34,1.42,0.5,1),transform_0.28s_cubic-bezier(0.16,1,0.3,1),box-shadow_0.3s}
.fx-sb__switch[aria-checked="true"] .fx-sb__bead{left:calc(100% - 66px);box-shadow:0_6px_18px_rgba(0,0,0,0.6),0_0_26px_rgba(34,211,238,0.34),inset_0_-2px_5px_rgba(0,0,0,0.42),inset_0_2px_3px_rgba(255,255,255,0.7)}
.fx-sb__switch:active .fx-sb__bead{transform:scale(0.9,0.86)}
.fx-sb__bead i{position:absolute;left:22%;top:16%;width:30%;height:26%;border-radius:50%;background:radial-gradient(circle,#FFFFFF,rgba(255,255,255,0)_72%);opacity:0.9;transform:rotate(-18deg)}
.fx-sb__bead b{position:absolute;left:50%;bottom:-7px;width:44px;height:16px;margin-left:-22px;border-radius:50%;opacity:0;transform:scale(0.4);background:radial-gradient(closest-side,rgba(217,222,235,0.9),rgba(120,130,150,0.4)_62%,transparent_100%);transition:opacity_0.22s,transform_0.38s_cubic-bezier(0.16,1,0.3,1)}
.fx-sb__bead.is-wet b{opacity:0.85;transform:scale(1)}
.fx-sb__bead.is-wet{animation:fx-sb-melt_0.52s_cubic-bezier(0.34,1.42,0.5,1)}
@keyframes fx-sb-melt{0%{transform:scale(1)}34%{transform:scale(1.2,0.76)}62%{transform:scale(0.94,1.08)}100%{transform:scale(1)}}
.fx-sb__switch[aria-checked="true"] .fx-sb__state{color:#22D3EE}
.fx-sb__switch:focus-visible{outline:2px solid #A855F7;outline-offset:4px}
`;

function setup(root) {
  const button = root.querySelector('[data-switch]');
  const bead = root.querySelector('[data-bead]');
  const state = root.querySelector('[data-state]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let checked = false;
  let wetTimer = 0;

  function paint() {
    button.setAttribute('aria-checked', checked ? 'true' : 'false');
    state.textContent = checked ? 'JOINTED' : 'COLD';
    read.textContent = checked ? 'JOINT WET · FLOWED' : 'JOINT COLD';
  }

  function melt() {
    if (reduce) return;
    bead.classList.remove('is-wet');
    void bead.offsetWidth;
    bead.classList.add('is-wet');
    window.clearTimeout(wetTimer);
    wetTimer = window.setTimeout(() => bead.classList.remove('is-wet'), 620);
  }

  function toggle() {
    checked = !checked;
    paint();
    melt();
  }

  button.addEventListener('click', (event) => {
    if (event.detail === 0) return;
    toggle();
  }, { signal });

  button.addEventListener('keydown', (event) => {
    if (event.key === ' ' || event.key === 'Spacebar') {
      event.preventDefault();
      toggle();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      melt();
      read.textContent = 'REFLOW · RESET';
      window.setTimeout(paint, 900);
    }
  }, { signal });

  paint();
  return () => {
    window.clearTimeout(wetTimer);
    ac.abort();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sb',
  componentName: 'SolderBeadToggle'
});

export const mount = component.mount;
export const code = component.code;
export default component;
