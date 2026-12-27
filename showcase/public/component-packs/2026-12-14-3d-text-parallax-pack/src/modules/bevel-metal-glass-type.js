import { define } from '../_kit.js';

/* 06 — Bevel metal & glass type
   One word, two materials. A bevelled stroke holds the edge, a gradient
   fill sits inside it, and a masked band travels across as the specular.
   Switch GLASS to METAL without touching the markup. */

export const meta = {
  slug: 'bevel-metal-glass-type',
  name: 'Bevel metal & glass type',
  group: 'Extruded Type',
  blurb: 'A bevelled edge stroke, a gradient fill and a travelling specular band — switch the same wordmark between glass and brushed metal.',
  hint: 'switch GLASS / METAL, then tilt the plate'
};

const html = `
<div class="fx-bv" data-root data-mode="glass">
  <div class="fx-bv__haze" aria-hidden="true"></div>
  <div class="fx-bv__stage" data-stage tabindex="0" role="img" aria-label="Beveled wordmark CHROME, rendered in glass, switchable to metal">
    <div class="fx-bv__plate" data-plate>
      <span class="fx-bv__echo" aria-hidden="true">CHROME</span>
      <span class="fx-bv__type" aria-hidden="true">
        <span class="fx-bv__edge">CHROME</span>
        <span class="fx-bv__fill">CHROME</span>
        <span class="fx-bv__shine">CHROME</span>
      </span>
      <span class="fx-bv__reflection" aria-hidden="true">CHROME</span>
    </div>
  </div>

  <div class="fx-bv__modes" role="group" aria-label="Material">
    <button class="fx-bv__mode" type="button" data-mode-btn="glass" aria-pressed="true">GLASS</button>
    <button class="fx-bv__mode" type="button" data-mode-btn="metal" aria-pressed="false">METAL</button>
  </div>

  <div class="fx-bv__hud">
    <span class="fx-bv__tag">BEVEL · MATERIAL STUDY</span>
    <span class="fx-bv__read" data-read>GLASS · 1.5PX EDGE</span>
  </div>
  <p class="fx-bv__hint">PICK A MATERIAL · MOVE TO TILT · ENTER TO CENTRE</p>
</div>
`;

const css = `
.fx-bv{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(120% 120% at 50% 20%,#13212B 0%,#0D1117 50%,#060A0E 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-bv *,.fx-bv *::before,.fx-bv *::after{box-sizing:border-box}
.fx-bv__haze{position:absolute;inset:0;pointer-events:none;
  background:conic-gradient(from 210deg at 50% 42%,rgba(6,182,212,.16),transparent 30%,rgba(99,102,241,.14) 58%,transparent 78%,rgba(6,182,212,.12))}
.fx-bv__stage{position:absolute;inset:0;display:grid;place-items:center;perspective:1100px;cursor:crosshair;touch-action:pan-y;outline:none}
.fx-bv__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-bv__plate{position:relative;transform-style:preserve-3d;transform:rotateX(6deg) rotateY(-8deg);
  transition:transform .6s cubic-bezier(.16,1,.3,1);will-change:transform}
.fx-bv__echo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) translateZ(-52px) scale(.96);
  font-size:92px;font-size:clamp(46px,17.4cqw,124px);font-weight:700;letter-spacing:-.02em;line-height:.9;white-space:nowrap;
  color:#06202A;filter:blur(6px)}
.fx-bv__type{position:relative;display:block;font-size:92px;font-size:clamp(46px,17.4cqw,124px);font-weight:700;letter-spacing:-.02em;line-height:.9;white-space:nowrap}
.fx-bv__edge,.fx-bv__fill,.fx-bv__shine,.fx-bv__reflection{display:block;font:inherit;letter-spacing:inherit;line-height:inherit;white-space:nowrap}
.fx-bv__edge{position:absolute;inset:0;color:transparent;-webkit-text-stroke:1.5px rgba(165,243,252,.6);
  text-shadow:-1px -1px 0 rgba(255,255,255,.42),1px 2px 0 rgba(3,24,32,.9),2px 4px 12px rgba(0,0,0,.6)}
.fx-bv__fill{position:relative;background-clip:text;-webkit-background-clip:text;color:transparent}
.fx-bv[data-mode="glass"] .fx-bv__fill{
  background-image:linear-gradient(170deg,rgba(255,255,255,.82) 0%,rgba(165,243,252,.5) 18%,rgba(13,17,23,.42) 46%,rgba(255,255,255,.6) 62%,rgba(6,182,212,.34) 82%,rgba(255,255,255,.68) 100%);
  filter:drop-shadow(0 1px 0 rgba(255,255,255,.5)) drop-shadow(0 10px 24px rgba(6,182,212,.22))}
.fx-bv[data-mode="metal"] .fx-bv__fill{
  background-image:linear-gradient(176deg,#F8FAFC 0%,#CBD5E1 12%,#64748B 26%,#F1F5F9 38%,#94A3B8 50%,#334155 62%,#E2E8F0 74%,#FFFFFF 86%,#94A3B8 100%);
  filter:drop-shadow(0 2px 0 rgba(15,23,42,.9)) drop-shadow(0 12px 22px rgba(0,0,0,.5))}
.fx-bv[data-mode="metal"] .fx-bv__edge{-webkit-text-stroke-color:rgba(255,255,255,.72);
  text-shadow:-1px -1px 0 rgba(255,255,255,.7),1px 2px 0 rgba(8,15,24,.95),2px 5px 14px rgba(0,0,0,.7)}
.fx-bv__shine{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:.66;
  background-image:linear-gradient(105deg,transparent 34%,rgba(255,255,255,.92) 46%,rgba(165,243,252,.85) 52%,transparent 66%);
  background-size:250% 100%;background-position:120% 0;background-clip:text;-webkit-background-clip:text;color:transparent;
  animation:fx-bv-sweep 6.5s cubic-bezier(.5,0,.5,1) infinite}
@keyframes fx-bv-sweep{0%{background-position:130% 0}55%,100%{background-position:-30% 0}}
.fx-bv__reflection{position:absolute;left:0;right:0;top:100%;margin-top:6px;transform:scaleY(-1) translateZ(-30px);
  opacity:.2;filter:blur(1px);mask-image:linear-gradient(to top,rgba(0,0,0,.8),transparent 58%);
  background-clip:text;-webkit-background-clip:text;color:transparent;
  background-image:linear-gradient(180deg,rgba(165,243,252,.9),rgba(6,182,212,.1))}
.fx-bb__x{display:none}
.fx-bv__modes{position:absolute;left:16px;bottom:26px;display:flex;gap:6px;z-index:4}
.fx-bv__mode{appearance:none;border:1px solid rgba(241,245,249,.2);background:rgba(8,13,19,.7);color:#93A3B5;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;padding:6px 10px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s}
.fx-bv__mode:hover{color:#F1F5F9;border-color:rgba(6,182,212,.5)}
.fx-bv__mode[aria-pressed="true"]{background:#06B6D4;border-color:#06B6D4;color:#04171C;font-weight:600}
.fx-bv__mode:focus-visible{outline:2px solid #06B6D4;outline-offset:2px}
.fx-bv__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-bv__tag,.fx-bv__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-bv__tag{color:#A5F3FC}
.fx-bv__read{color:#5F6E7F;font-variant-numeric:tabular-nums}
.fx-bv__hint{position:absolute;left:16px;right:16px;bottom:10px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){.fx-bv__shine{animation:none;background-position:46% 0}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size]" data-root data-mode="glass">
  <div class="pointer-events-none absolute inset-0 [background:conic-gradient(from_210deg_at_50%_42%,rgba(6,182,212,0.16),transparent_30%,rgba(99,102,241,0.14)_58%,transparent_78%,rgba(6,182,212,0.12))]" aria-hidden="true"></div>

  <div class="fx-bv__stage absolute inset-0 grid cursor-crosshair place-items-center outline-none [perspective:1100px] [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Beveled wordmark CHROME, rendered in glass, switchable to metal">
    <div class="fx-bv__plate relative [transform-style:preserve-3d] [transform:rotateX(6deg)_rotateY(-8deg)] will-change-transform" data-plate>
      <span class="fx-bv__echo absolute left-1/2 top-1/2 font-bold [transform:translate(-50%,-50%)_translateZ(-52px)_scale(0.96)] [filter:blur(6px)]" aria-hidden="true">CHROME</span>
      <span class="fx-bv__type relative block font-bold" aria-hidden="true">
        <span class="fx-bv__edge">CHROME</span>
        <span class="fx-bv__fill">CHROME</span>
        <span class="fx-bv__shine">CHROME</span>
      </span>
      <span class="fx-bv__reflection" aria-hidden="true">CHROME</span>
    </div>
  </div>

  <div class="absolute bottom-[26px] left-4 z-[4] flex gap-1.5" role="group" aria-label="Material">
    <button class="fx-bv__mode" type="button" data-mode-btn="glass" aria-pressed="true">GLASS</button>
    <button class="fx-bv__mode" type="button" data-mode-btn="metal" aria-pressed="false">METAL</button>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-bv__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">BEVEL · MATERIAL STUDY</span>
    <span class="fx-bv__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#5F6E7F]" data-read>GLASS · 1.5PX EDGE</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-2.5 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">PICK A MATERIAL · MOVE TO TILT · ENTER TO CENTRE</p>
</div>
`;

const twCss = `
.fx-bv__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-bv__plate{transition:transform 0.6s cubic-bezier(0.16,1,0.3,1)}
.fx-bv__echo,.fx-bv__type{font-size:92px;font-size:clamp(46px,17.4cqw,124px);letter-spacing:-0.02em;line-height:0.9;white-space:nowrap}
.fx-bv__echo{color:#06202A}
.fx-bv__edge,.fx-bv__fill,.fx-bv__shine,.fx-bv__reflection{display:block;font:inherit;letter-spacing:inherit;line-height:inherit;white-space:nowrap}
.fx-bv__edge{position:absolute;inset:0;color:transparent;-webkit-text-stroke:1.5px rgba(165,243,252,0.6);text-shadow:-1px -1px 0 rgba(255,255,255,0.42),1px 2px 0 rgba(3,24,32,0.9),2px 4px 12px rgba(0,0,0,0.6)}
.fx-bv__fill{position:relative;background-clip:text;-webkit-background-clip:text;color:transparent}
.fx-bv[data-mode="glass"] .fx-bv__fill{background-image:linear-gradient(170deg,rgba(255,255,255,0.82)_0%,rgba(165,243,252,0.5)_18%,rgba(13,17,23,0.42)_46%,rgba(255,255,255,0.6)_62%,rgba(6,182,212,0.34)_82%,rgba(255,255,255,0.68)_100%);filter:drop-shadow(0_1px_0_rgba(255,255,255,0.5))_drop-shadow(0_10px_24px_rgba(6,182,212,0.22))}
.fx-bv[data-mode="metal"] .fx-bv__fill{background-image:linear-gradient(176deg,#F8FAFC_0%,#CBD5E1_12%,#64748B_26%,#F1F5F9_38%,#94A3B8_50%,#334155_62%,#E2E8F0_74%,#FFFFFF_86%,#94A3B8_100%);filter:drop-shadow(0_2px_0_rgba(15,23,42,0.9))_drop-shadow(0_12px_22px_rgba(0,0,0,0.5))}
.fx-bv[data-mode="metal"] .fx-bv__edge{-webkit-text-stroke-color:rgba(255,255,255,0.72);text-shadow:-1px -1px 0 rgba(255,255,255,0.7),1px 2px 0 rgba(8,15,24,0.95),2px 5px 14px rgba(0,0,0,0.7)}
.fx-bv__shine{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:0.66;background-image:linear-gradient(105deg,transparent_34%,rgba(255,255,255,0.92)_46%,rgba(165,243,252,0.85)_52%,transparent_66%);background-size:250%_100%;background-position:120%_0;background-clip:text;-webkit-background-clip:text;color:transparent;animation:fx-bv-sweep_6.5s_cubic-bezier(0.5,0,0.5,1)_infinite}
@keyframes fx-bv-sweep{0%{background-position:130% 0}55%,100%{background-position:-30% 0}}
.fx-bv__reflection{position:absolute;left:0;right:0;top:100%;margin-top:6px;transform:scaleY(-1) translateZ(-30px);opacity:0.2;filter:blur(1px);mask-image:linear-gradient(to_top,rgba(0,0,0,0.8),transparent_58%);background-clip:text;-webkit-background-clip:text;color:transparent;background-image:linear-gradient(180deg,rgba(165,243,252,0.9),rgba(6,182,212,0.1))}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const plate = root.querySelector('[data-plate]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  let rx = 6;
  let ry = -8;

  function paint() {
    plate.style.transform = 'rotateX(' + rx.toFixed(1) + 'deg) rotateY(' + ry.toFixed(1) + 'deg)';
  }

  root.querySelectorAll('[data-mode-btn]').forEach((button) => {
    button.addEventListener('click', () => {
      const mode = button.dataset.modeBtn;
      root.dataset.mode = mode;
      root.querySelectorAll('[data-mode-btn]').forEach((other) => {
        other.setAttribute('aria-pressed', other === button ? 'true' : 'false');
      });
      read.textContent = (mode === 'metal' ? 'METAL' : 'GLASS') + ' · 1.5PX EDGE';
    }, { signal });
  });

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    ry = -8 + ((event.clientX - rect.left) / rect.width - 0.5) * 30;
    rx = 6 - ((event.clientY - rect.top) / rect.height - 0.5) * 22;
    paint();
  }, { signal });

  stage.addEventListener('pointerleave', () => { rx = 6; ry = -8; paint(); }, { signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') { rx = 6; ry = -8; paint(); }
  }, { signal });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-bv',
  componentName: 'BevelMetalGlassType'
});

export const mount = component.mount;
export const code = component.code;
export default component;
