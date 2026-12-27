import { define } from '../_kit.js';

/* 06 — Holographic foil card
   A foil laminate in CSS, not a picture of one: a conic spectral film under a
   diffraction grating, the hue rotated by pointer position exactly the way a
   hologram shifts, plus a specular lobe and a guilloche ring on its own Z
   plane so the tilt has real depth. Enter flips to the authentication side. */

export const meta = {
  slug: 'holographic-foil-card',
  name: 'Holographic foil card',
  group: 'Canvas & Shader Surfaces',
  blurb: 'A foil laminate built from a conic spectral film, a diffraction grating and a specular lobe whose hue rotates with the tilt. Content, ring and film sit on separate Z planes; Enter flips to the authentication side.',
  hint: 'move to tilt · arrows tilt · enter flips'
};

const html = `
<div class="fx-hf" data-root>
  <div class="fx-hf__stage" data-stage tabindex="0" role="application" aria-label="Holographic foil card. Move the pointer or arrow keys to tilt it, press Enter to flip it to the authentication side.">
    <div class="fx-hf__tilt" data-tilt>
      <div class="fx-hf__face fx-hf__face--front">
        <span class="fx-hf__base" aria-hidden="true"></span>
        <span class="fx-hf__foil" aria-hidden="true"></span>
        <span class="fx-hf__bands" aria-hidden="true"></span>
        <span class="fx-hf__spec" aria-hidden="true"></span>
        <span class="fx-hf__ring" aria-hidden="true">
          <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">
            <circle cx="100" cy="100" r="86" fill="none" stroke="rgba(244,244,245,.22)" stroke-width="0.7" stroke-dasharray="2 6" />
            <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(34,211,238,.34)" stroke-width="0.6" />
            <circle cx="100" cy="100" r="54" fill="none" stroke="rgba(168,85,247,.34)" stroke-width="0.6" stroke-dasharray="14 5" />
          </svg>
        </span>
        <div class="fx-hf__content">
          <p class="fx-hf__kicker">HOLOFOIL · SERIES 03</p>
          <p class="fx-hf__word">AURA</p>
          <div class="fx-hf__lines">
            <span>LAMINATE</span>
            <span>DIFFRACTION</span>
            <span>ZrO₂</span>
          </div>
          <p class="fx-hf__micro">PRESS TO AUTHENTICATE</p>
        </div>
      </div>

      <div class="fx-hf__face fx-hf__face--back">
        <span class="fx-hf__base fx-hf__base--back" aria-hidden="true"></span>
        <span class="fx-hf__foil fx-hf__foil--back" aria-hidden="true"></span>
        <span class="fx-hf__bands" aria-hidden="true"></span>
        <div class="fx-hf__content fx-hf__content--back">
          <p class="fx-hf__kicker">AUTHENTICATION</p>
          <p class="fx-hf__serial">04 · 8B · 2F</p>
          <p class="fx-hf__note">Six interference layers. Tilt through 30° and the film runs violet → cyan → white in one pass.</p>
          <div class="fx-hf__chip" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        </div>
      </div>
    </div>
  </div>

  <div class="fx-hf__hud" aria-hidden="true">
    <span class="fx-hf__tag"><i></i>FOIL · 6 LAYERS</span>
    <span class="fx-hf__read" data-read>TILT 0° / 0°</span>
  </div>
  <p class="fx-hf__hint">MOVE TO TILT · ARROWS TILT · ENTER FLIPS · ESCAPE RESETS</p>
</div>
`;

const css = `
.fx-hf{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-hf,.fx-hf *,.fx-hf *::before,.fx-hf *::after{box-sizing:border-box}
.fx-hf__stage{position:absolute;inset:0;display:grid;place-items:center;perspective:1100px;
  perspective-origin:50% 46%;outline:none;cursor:grab}
.fx-hf__stage:active{cursor:grabbing}
.fx-hf__stage:focus-visible{outline:2px solid #A855F7;outline-offset:-6px}
.fx-hf__tilt{position:relative;width:min(74%,318px);aspect-ratio:1.58;transform-style:preserve-3d;
  transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));
  transition:transform .5s cubic-bezier(.16,1,.3,1);will-change:transform}
.fx-hf__tilt.is-live{transition:transform .08s linear}
.fx-hf__tilt.is-flipped{transform:rotateX(var(--rx,0deg)) rotateY(calc(180deg + var(--ry,0deg)))}
.fx-hf__face{position:absolute;inset:0;border-radius:9px;overflow:hidden;
  backface-visibility:hidden;-webkit-backface-visibility:hidden;
  box-shadow:0 26px 60px rgba(0,0,0,.62),0 0 0 1px rgba(244,244,245,.16);
  transform-style:preserve-3d}
.fx-hf__face--back{transform:rotateY(180deg)}
.fx-hf__base{position:absolute;inset:0;
  background:linear-gradient(152deg,#141018 0%,#1B1030 46%,#0B0F1C 100%)}
.fx-hf__base--back{background:linear-gradient(152deg,#0E131C 0%,#1A1030 52%,#0B0B10 100%)}
.fx-hf__foil{position:absolute;inset:-26%;opacity:.62;mix-blend-mode:screen;filter:blur(9px) saturate(1.5);
  background:conic-gradient(from calc(210deg + var(--hue,0deg)) at 62% 34%,
    rgba(168,85,247,.9) 0deg,rgba(34,211,238,.85) 54deg,rgba(244,244,245,.92) 96deg,
    rgba(168,85,247,.8) 150deg,rgba(76,29,149,.7) 210deg,rgba(34,211,238,.8) 286deg,
    rgba(244,244,245,.8) 330deg,rgba(168,85,247,.9) 360deg);
  transition:opacity .3s}
.fx-hf__foil--back{opacity:.4;filter:blur(11px) saturate(1.2)}
.fx-hf__bands{position:absolute;inset:0;opacity:.5;mix-blend-mode:overlay;
  background:repeating-linear-gradient(64deg,rgba(255,255,255,.16) 0 1px,transparent 1px 7px),
    repeating-linear-gradient(-38deg,rgba(9,9,11,.22) 0 2px,transparent 2px 11px)}
.fx-hf__spec{position:absolute;inset:0;mix-blend-mode:screen;opacity:.7;
  background:radial-gradient(46% 62% at calc(var(--mx,0.5) * 100%) calc(var(--my,0.5) * 100%),
    rgba(255,255,255,.5),rgba(255,255,255,.06) 54%,transparent 74%)}
.fx-hf__ring{position:absolute;right:-16%;bottom:-24%;width:86%;aspect-ratio:1;
  transform:translateZ(42px);opacity:.85;pointer-events:none}
.fx-hf__content{position:absolute;inset:0;transform:translateZ(26px);padding:13px 15px;
  display:flex;flex-direction:column;justify-content:space-between;pointer-events:none}
.fx-hf__kicker{margin:0;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6.5px;
  letter-spacing:.24em;text-transform:uppercase;color:rgba(244,244,245,.7)}
.fx-hf__word{margin:0;font-size:34px;line-height:.92;letter-spacing:.02em;font-weight:600;
  color:rgba(255,255,255,.92);
  text-shadow:0 1px 0 rgba(9,9,11,.7),0 -1px 0 rgba(255,255,255,.4),0 0 22px rgba(168,85,247,.5)}
.fx-hf__lines{display:flex;gap:6px;align-items:flex-end;justify-content:space-between}
.fx-hf__lines span{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6px;
  letter-spacing:.16em;color:rgba(244,244,245,.62);text-transform:uppercase}
.fx-hf__micro{margin:0;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6px;
  letter-spacing:.2em;color:rgba(244,244,245,.5);text-transform:uppercase}
.fx-hf__content--back{justify-content:flex-start;gap:8px}
.fx-hf__serial{margin:0;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:20px;
  letter-spacing:.08em;color:#22D3EE;text-shadow:0 0 16px rgba(34,211,238,.5)}
.fx-hf__note{margin:0;font-size:8.5px;line-height:1.45;color:rgba(244,244,245,.66);max-width:32ch}
.fx-hf__chip{display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-top:auto;width:62%}
.fx-hf__chip i{display:block;height:14px;border-radius:1.5px;
  background:linear-gradient(140deg,rgba(34,211,238,.6),rgba(168,85,247,.55));
  box-shadow:inset 0 0 0 1px rgba(244,244,245,.24)}
.fx-hf__hud{position:absolute;left:16px;right:16px;top:13px;z-index:4;display:flex;
  align-items:baseline;justify-content:space-between;gap:10px;pointer-events:none;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-hf__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-hf__tag i{width:5px;height:5px;border-radius:50%;background:#A855F7;box-shadow:0 0 7px #A855F7}
.fx-hf__read{color:#22D3EE;font-variant-numeric:tabular-nums}
.fx-hf__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:4}
@container (max-width:430px){
  .fx-hf__tilt{width:76%}
  .fx-hf__word{font-size:27px}
  .fx-hf__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="fx-hf__stage absolute inset-0 grid place-items-center [perspective:1100px] [perspective-origin:50%_46%] cursor-grab outline-none active:cursor-grabbing" data-stage tabindex="0" role="application" aria-label="Holographic foil card. Move the pointer or arrow keys to tilt it, press Enter to flip it to the authentication side.">
    <div class="fx-hf__tilt relative aspect-[1.58] w-[min(74%,318px)] [transform-style:preserve-3d] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] transition-transform duration-500" data-tilt>
      <div class="fx-hf__face absolute inset-0 overflow-hidden rounded-[9px] shadow-[0_26px_60px_rgba(0,0,0,0.62),0_0_0_1px_rgba(244,244,245,0.16)] [backface-visibility:hidden] [transform-style:preserve-3d]">
        <span class="fx-hf__base absolute inset-0" aria-hidden="true"></span>
        <span class="fx-hf__foil absolute -inset-[26%] opacity-60 [mix-blend-mode:screen] blur-[9px]" aria-hidden="true"></span>
        <span class="fx-hf__bands absolute inset-0 opacity-50 [mix-blend-mode:overlay]" aria-hidden="true"></span>
        <span class="fx-hf__spec absolute inset-0 opacity-70 [mix-blend-mode:screen]" aria-hidden="true"></span>
        <span class="fx-hf__ring pointer-events-none absolute -bottom-1/4 -right-[16%] aspect-square w-[86%] [transform:translateZ(42px)] opacity-85" aria-hidden="true">
          <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">
            <circle cx="100" cy="100" r="86" fill="none" stroke="rgba(244,244,245,.22)" stroke-width="0.7" stroke-dasharray="2 6" />
            <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(34,211,238,.34)" stroke-width="0.6" />
            <circle cx="100" cy="100" r="54" fill="none" stroke="rgba(168,85,247,.34)" stroke-width="0.6" stroke-dasharray="14 5" />
          </svg>
        </span>
        <div class="fx-hf__content pointer-events-none absolute inset-0 flex flex-col justify-between px-[15px] py-[13px] [transform:translateZ(26px)]">
          <p class="m-0 text-[6.5px] uppercase tracking-[0.24em] text-[#F4F4F5B3]">HOLOFOIL · SERIES 03</p>
          <p class="fx-hf__word m-0 text-[34px] font-semibold leading-[0.92] tracking-[0.02em] text-white/90 [text-shadow:0_1px_0_rgba(9,9,11,0.7),0_-1px_0_rgba(255,255,255,0.4),0_0_22px_rgba(168,85,247,0.5)]">AURA</p>
          <div class="flex items-end justify-between gap-1.5">
            <span class="text-[6px] uppercase tracking-[0.16em] text-[#F4F4F59E]">LAMINATE</span>
            <span class="text-[6px] uppercase tracking-[0.16em] text-[#F4F4F59E]">DIFFRACTION</span>
            <span class="text-[6px] uppercase tracking-[0.16em] text-[#F4F4F59E]">ZrO₂</span>
          </div>
          <p class="m-0 text-[6px] uppercase tracking-[0.2em] text-[#F4F4F580]">PRESS TO AUTHENTICATE</p>
        </div>
      </div>

      <div class="fx-hf__face absolute inset-0 overflow-hidden rounded-[9px] shadow-[0_26px_60px_rgba(0,0,0,0.62),0_0_0_1px_rgba(244,244,245,0.16)] [backface-visibility:hidden] [transform:rotateY(180deg)] [transform-style:preserve-3d]">
        <span class="fx-hf__base fx-hf__base--back absolute inset-0" aria-hidden="true"></span>
        <span class="fx-hf__foil fx-hf__foil--back absolute -inset-[26%] opacity-40 [mix-blend-mode:screen] blur-[11px]" aria-hidden="true"></span>
        <span class="fx-hf__bands absolute inset-0 opacity-50 [mix-blend-mode:overlay]" aria-hidden="true"></span>
        <div class="fx-hf__content fx-hf__content--back pointer-events-none absolute inset-0 flex flex-col gap-2 px-[15px] py-[13px] [transform:translateZ(26px)]">
          <p class="m-0 text-[6.5px] uppercase tracking-[0.24em] text-[#F4F4F5B3]">AUTHENTICATION</p>
          <p class="fx-hf__serial m-0 text-[20px] tracking-[0.08em] text-[#22D3EE] [text-shadow:0_0_16px_rgba(34,211,238,0.5)]">04 · 8B · 2F</p>
          <p class="m-0 max-w-[32ch] text-[8.5px] leading-snug text-[#F4F4F5A8]">Six interference layers. Tilt through 30° and the film runs violet → cyan → white in one pass.</p>
          <div class="mt-auto grid w-[62%] grid-cols-4 gap-[3px]" aria-hidden="true">
            <i class="fx-hf__chip-cell block h-3.5 rounded-sm"></i><i class="fx-hf__chip-cell block h-3.5 rounded-sm"></i><i class="fx-hf__chip-cell block h-3.5 rounded-sm"></i><i class="fx-hf__chip-cell block h-3.5 rounded-sm"></i>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[4] flex items-baseline justify-between gap-2.5 text-[8px] uppercase tracking-[0.15em]">
    <span class="inline-flex items-center gap-1.5 text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#A855F7] shadow-[0_0_7px_#A855F7]"></i>FOIL · 6 LAYERS</span>
    <span class="text-[#22D3EE] [font-variant-numeric:tabular-nums]" data-read>TILT 0° / 0°</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">MOVE TO TILT · ARROWS TILT · ENTER FLIPS · ESCAPE RESETS</p>
</div>
`;

const twCss = `
.fx-hf__tilt.is-live{transition:transform 0.08s linear}
.fx-hf__tilt.is-flipped{transform:rotateX(var(--rx,0deg)) rotateY(calc(180deg + var(--ry,0deg)))}
.fx-hf__base{background:linear-gradient(152deg,#141018 0%,#1B1030 46%,#0B0F1C 100%)}
.fx-hf__base--back{background:linear-gradient(152deg,#0E131C 0%,#1A1030 52%,#0B0B10 100%)}
.fx-hf__foil{background:conic-gradient(from calc(210deg + var(--hue,0deg)) at 62% 34%,rgba(168,85,247,0.9)_0deg,rgba(34,211,238,0.85)_54deg,rgba(244,244,245,0.92)_96deg,rgba(168,85,247,0.8)_150deg,rgba(76,29,149,0.7)_210deg,rgba(34,211,238,0.8)_286deg,rgba(244,244,245,0.8)_330deg,rgba(168,85,247,0.9)_360deg);filter:blur(9px) saturate(1.5);transition:opacity 0.3s}
.fx-hf__foil--back{filter:blur(11px) saturate(1.2)}
.fx-hf__bands{background:repeating-linear-gradient(64deg,rgba(255,255,255,0.16)_0_1px,transparent_1px_7px),repeating-linear-gradient(-38deg,rgba(9,9,11,0.22)_0_2px,transparent_2px_11px)}
.fx-hf__spec{background:radial-gradient(46%_62%_at_calc(var(--mx,0.5)*100%)_calc(var(--my,0.5)*100%),rgba(255,255,255,0.5),rgba(255,255,255,0.06)_54%,transparent_74%)}
.fx-hf__chip-cell{background:linear-gradient(140deg,rgba(34,211,238,0.6),rgba(168,85,247,0.55));box-shadow:inset 0 0 0 1px rgba(244,244,245,0.24)}
.fx-hf__stage:focus-visible{outline:2px solid #A855F7;outline-offset:-6px}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const tilt = root.querySelector('[data-tilt]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let ry = 0;
  let rx = 0;
  let try_ = 0;
  let trx = 0;
  let mx = 0.5;
  let my = 0.5;
  let tmx = 0.5;
  let tmy = 0.5;
  let flipped = false;
  let raf = 0;

  function paint() {
    tilt.style.setProperty('--rx', rx.toFixed(2) + 'deg');
    tilt.style.setProperty('--ry', ry.toFixed(2) + 'deg');
    tilt.style.setProperty('--mx', mx.toFixed(3));
    tilt.style.setProperty('--my', my.toFixed(3));
    tilt.style.setProperty('--hue', (mx * 120 - 60).toFixed(1) + 'deg');
    read.textContent = 'TILT ' + Math.round(ry) + '° / ' + Math.round(rx) + '°';
  }

  function aim(event) {
    const rect = stage.getBoundingClientRect();
    tmx = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
    tmy = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)));
    try_ = (tmx - 0.5) * 34;
    trx = -(tmy - 0.5) * 28;
    tilt.classList.add('is-live');
  }

  stage.addEventListener('pointermove', aim, { signal });
  stage.addEventListener('pointerleave', () => {
    try_ = 0;
    trx = 0;
    tmx = 0.5;
    tmy = 0.5;
    tilt.classList.remove('is-live');
  }, { signal });
  stage.addEventListener('pointerdown', () => {
    tilt.style.transform = 'rotateX(var(--rx)) rotateY(var(--ry)) scale(.985)';
    window.setTimeout(() => { tilt.style.transform = ''; }, 140);
  }, { signal });

  stage.addEventListener('keydown', (event) => {
    const stepSize = event.shiftKey ? 10 : 4;
    let used = true;
    if (event.key === 'ArrowLeft') try_ -= stepSize;
    else if (event.key === 'ArrowRight') try_ += stepSize;
    else if (event.key === 'ArrowUp') trx -= stepSize;
    else if (event.key === 'ArrowDown') trx += stepSize;
    else if (event.key === 'Enter' || event.key === ' ') toggleFlip();
    else if (event.key === 'Escape') {
      try_ = 0;
      trx = 0;
      flipped = false;
      tilt.classList.remove('is-flipped');
    } else used = false;
    if (!used) return;
    event.preventDefault();
    try_ = Math.max(-24, Math.min(24, try_));
    trx = Math.max(-20, Math.min(20, trx));
    tmx = 0.5 + try_ / 48;
    tmy = 0.5 - trx / 40;
    tilt.classList.remove('is-live');
  }, { signal });

  stage.addEventListener('click', () => {
    if (document.activeElement !== stage) return;
    toggleFlip();
  }, { signal });

  function toggleFlip() {
    flipped = !flipped;
    tilt.classList.toggle('is-flipped', flipped);
  }

  function tick() {
    ry += (try_ - ry) * 0.16;
    rx += (trx - rx) * 0.16;
    mx += (tmx - mx) * 0.16;
    my += (tmy - my) * 0.16;
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  if (reduce) {
    ry = try_;
    rx = trx;
  }
  paint();
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-hf',
  componentName: 'HolographicFoilCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
