import { define } from '../_kit.js';

/* 18 — Prism-split display
   One line of type split into three channels and recombined in screen blend,
   the way a prism separates a beam. The split is driven by the pointer
   across the panel, the prism turns with it, and Enter steps the dispersion. */

export const meta = {
  slug: 'prism-split-display',
  name: 'Prism-split display',
  group: 'CSS-3D & Micro-Craft',
  blurb: 'One line split into three channels and recombined in screen blend like a prism: the split follows the pointer, the prism turns with it and the dispersion steps in degrees.',
  hint: 'move across the panel · arrows split · enter steps dispersion'
};

const html = `
<div class="fx-ps" data-root>
  <div class="fx-ps__screen" data-screen tabindex="0" role="application" aria-label="Prism display. Move across the panel or use the arrow keys to separate the channels; Enter steps the dispersion.">
    <span class="fx-ps__beam" aria-hidden="true"></span>
    <span class="fx-ps__spectrum" data-spectrum aria-hidden="true"></span>

    <div class="fx-ps__type" data-type>
      <span class="fx-ps__ch fx-ps__ch--r" data-ch>DISPERSION</span>
      <span class="fx-ps__ch fx-ps__ch--g" data-ch>DISPERSION</span>
      <span class="fx-ps__ch fx-ps__ch--b" data-ch>DISPERSION</span>
      <span class="fx-ps__core">DISPERSION</span>
    </div>

    <span class="fx-ps__prism" data-prism aria-hidden="true">
      <svg viewBox="0 0 120 100" width="100%" height="100%" aria-hidden="true">
        <polygon points="60,6 114,92 6,92" fill="rgba(17,17,20,.72)" stroke="rgba(244,244,245,.5)" stroke-width="1" />
        <polygon points="60,18 104,88 16,88" fill="none" stroke="rgba(34,211,238,.28)" stroke-width="0.7" />
        <line x1="60" y1="6" x2="60" y2="92" stroke="rgba(244,244,245,.14)" stroke-width="0.7" />
      </svg>
    </span>

    <div class="fx-ps__read">
      <span class="fx-ps__angle" data-angle>6.2°</span>
      <span class="fx-ps__unit">DISPERSION</span>
    </div>
  </div>

  <div class="fx-ps__hud" aria-hidden="true">
    <span class="fx-ps__tag"><i></i>BEAM · 520 NM</span>
    <span class="fx-ps__readout" data-read>SPLIT 6.2° · NORMAL</span>
  </div>

  <div class="fx-ps__bar" role="group" aria-label="Dispersion">
    <button class="fx-ps__band" type="button" data-band="0" aria-pressed="false">Narrow</button>
    <button class="fx-ps__band" type="button" data-band="1" aria-pressed="true">Normal</button>
    <button class="fx-ps__band" type="button" data-band="2" aria-pressed="false">Wide</button>
  </div>

  <p class="fx-ps__hint">MOVE ACROSS THE PANEL · ARROWS SPLIT · ENTER STEPS DISPERSION</p>
</div>
`;

const css = `
.fx-ps{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-ps,.fx-ps *,.fx-ps *::before,.fx-ps *::after{box-sizing:border-box}
.fx-ps__screen{position:absolute;inset:0;display:grid;place-items:center;outline:none;
  cursor:crosshair;overflow:hidden}
.fx-ps__screen:focus-visible{outline:2px solid #A855F7;outline-offset:-6px}
.fx-ps__beam{position:absolute;left:-8%;top:58%;width:58%;height:1px;
  background:linear-gradient(90deg,transparent,rgba(244,244,245,.7));
  transform:rotate(12deg);transform-origin:100% 50%;opacity:.55}
.fx-ps__spectrum{position:absolute;right:-22%;bottom:26%;width:46%;height:10%;opacity:.5;
  background:linear-gradient(90deg,rgba(255,45,85,.9),rgba(244,244,245,.8) 26%,rgba(34,211,238,.85) 52%,rgba(168,85,247,.9) 78%,rgba(255,45,85,0) 100%);
  filter:blur(9px);mix-blend-mode:screen;transform:rotate(-22deg);transform-origin:0 50%;
  transition:opacity .3s;pointer-events:none}
.fx-ps__type{position:relative;z-index:2;font-weight:600;font-size:clamp(22px,6.4cqw,44px);
  letter-spacing:.06em;line-height:1;mix-blend-mode:screen;isolation:isolate}
.fx-ps__ch{position:absolute;inset:0;display:block;color:#fff;will-change:transform}
.fx-ps__ch--r{color:#FF2D55;mix-blend-mode:screen}
.fx-ps__ch--g{color:#F4F4F5;mix-blend-mode:screen;opacity:.5}
.fx-ps__ch--b{color:#22D3EE;mix-blend-mode:screen}
.fx-ps__core{position:relative;display:block;color:#F4F4F5;
  text-shadow:0 0 26px rgba(168,85,247,.4)}
.fx-ps__prism{position:absolute;right:8%;bottom:16%;z-index:3;width:min(26%,98px);
  aspect-ratio:1.2;opacity:.9;filter:drop-shadow(0 8px 20px rgba(0,0,0,.6))}
.fx-ps__read{position:absolute;left:16px;bottom:32px;z-index:4;display:flex;align-items:baseline;
  gap:7px;pointer-events:none}
.fx-ps__angle{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:19px;
  letter-spacing:-.02em;color:#22D3EE;font-variant-numeric:tabular-nums}
.fx-ps__unit{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.22em;color:#52525B}
.fx-ps__hud{position:absolute;left:16px;right:16px;top:13px;z-index:4;display:flex;
  align-items:baseline;justify-content:space-between;gap:10px;pointer-events:none;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-ps__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-ps__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 7px #22D3EE}
.fx-ps__readout{color:#A855F7;font-variant-numeric:tabular-nums}
.fx-ps__bar{position:absolute;right:16px;bottom:26px;z-index:5;display:flex;gap:4px}
.fx-ps__band{appearance:none;border:1px solid rgba(244,244,245,.16);background:rgba(9,9,11,.6);
  color:#A1A1AA;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.1em;text-transform:uppercase;padding:5px 8px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s,transform .16s}
.fx-ps__band:hover{color:#F4F4F5;border-color:rgba(34,211,238,.6)}
.fx-ps__band:active{transform:scale(.94)}
.fx-ps__band[aria-pressed="true"]{color:#04181C;background:#22D3EE;border-color:#22D3EE;font-weight:600}
.fx-ps__band:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-ps__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:4}
@container (max-width:430px){
  .fx-ps__prism{width:min(30%,82px);bottom:22%}
  .fx-ps__hint{display:none}
  .fx-ps__bar{bottom:22px}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="fx-ps__screen absolute inset-0 grid cursor-crosshair place-items-center overflow-hidden outline-none" data-screen tabindex="0" role="application" aria-label="Prism display. Move across the panel or use the arrow keys to separate the channels; Enter steps the dispersion.">
    <span class="absolute -left-[8%] top-[58%] h-px w-[58%] rotate-12 bg-[linear-gradient(90deg,transparent,rgba(244,244,245,0.7))] opacity-60" aria-hidden="true"></span>
    <span class="fx-ps__spectrum absolute -bottom-[26%] -right-[22%] h-[10%] w-[46%] -rotate-[22deg] opacity-50" data-spectrum aria-hidden="true"></span>

    <div class="fx-ps__type relative z-[2] font-semibold leading-none tracking-[0.06em] [font-size:clamp(22px,6.4cqw,44px)] [isolation:isolate] [mix-blend-mode:screen]" data-type>
      <span class="fx-ps__ch fx-ps__ch--r absolute inset-0 block text-[#FF2D55] [mix-blend-mode:screen]" data-ch>DISPERSION</span>
      <span class="fx-ps__ch fx-ps__ch--g absolute inset-0 block text-[#F4F4F5] opacity-50 [mix-blend-mode:screen]" data-ch>DISPERSION</span>
      <span class="fx-ps__ch fx-ps__ch--b absolute inset-0 block text-[#22D3EE] [mix-blend-mode:screen]" data-ch>DISPERSION</span>
      <span class="fx-ps__core relative block text-[#F4F4F5] [text-shadow:0_0_26px_rgba(168,85,247,0.4)]">DISPERSION</span>
    </div>

    <span class="absolute bottom-[16%] right-[8%] z-[3] aspect-[1.2] w-[min(26%,98px)] opacity-90" data-prism aria-hidden="true">
      <svg viewBox="0 0 120 100" width="100%" height="100%" aria-hidden="true">
        <polygon points="60,6 114,92 6,92" fill="rgba(17,17,20,.72)" stroke="rgba(244,244,245,.5)" stroke-width="1" />
        <polygon points="60,18 104,88 16,88" fill="none" stroke="rgba(34,211,238,.28)" stroke-width="0.7" />
        <line x1="60" y1="6" x2="60" y2="92" stroke="rgba(244,244,245,.14)" stroke-width="0.7" />
      </svg>
    </span>

    <div class="pointer-events-none absolute bottom-8 left-4 z-[4] flex items-baseline gap-[7px]">
      <span class="text-[19px] tracking-[-0.02em] text-[#22D3EE] [font-variant-numeric:tabular-nums]" data-angle>6.2°</span>
      <span class="text-[7px] tracking-[0.22em] text-[#52525B]">DISPERSION</span>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[4] flex items-baseline justify-between gap-2.5 text-[8px] uppercase tracking-[0.15em]">
    <span class="inline-flex items-center gap-1.5 text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#22D3EE] shadow-[0_0_7px_#22D3EE]"></i>BEAM · 520 NM</span>
    <span class="text-[#A855F7] [font-variant-numeric:tabular-nums]" data-read>SPLIT 6.2° · NORMAL</span>
  </div>

  <div class="absolute bottom-[26px] right-4 z-[5] flex gap-1" role="group" aria-label="Dispersion">
    <button class="fx-ps__band cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-[#09090B99] px-2 py-1 text-[8px] uppercase tracking-[0.1em] text-[#A1A1AA] transition hover:border-[#22D3EE99] hover:text-[#F4F4F5] active:scale-[0.94]" type="button" data-band="0" aria-pressed="false">Narrow</button>
    <button class="fx-ps__band cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-[#09090B99] px-2 py-1 text-[8px] uppercase tracking-[0.1em] text-[#A1A1AA] transition hover:border-[#22D3EE99] hover:text-[#F4F4F5] active:scale-[0.94]" type="button" data-band="1" aria-pressed="true">Normal</button>
    <button class="fx-ps__band cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-[#09090B99] px-2 py-1 text-[8px] uppercase tracking-[0.1em] text-[#A1A1AA] transition hover:border-[#22D3EE99] hover:text-[#F4F4F5] active:scale-[0.94]" type="button" data-band="2" aria-pressed="false">Wide</button>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">MOVE ACROSS THE PANEL · ARROWS SPLIT · ENTER STEPS DISPERSION</p>
</div>
`;

const twCss = `
.fx-ps__spectrum{background:linear-gradient(90deg,rgba(255,45,85,0.9),rgba(244,244,245,0.8)_26%,rgba(34,211,238,0.85)_52%,rgba(168,85,247,0.9)_78%,rgba(255,45,85,0)_100%);filter:blur(9px);mix-blend-mode:screen;transform-origin:0_50%;transition:opacity_0.3s;pointer-events:none}
.fx-ps__ch{will-change:transform}
.fx-ps__band[aria-pressed="true"]{color:#04181C;background:#22D3EE;border-color:#22D3EE;font-weight:600}
.fx-ps__screen:focus-visible{outline:2px solid #A855F7;outline-offset:-6px}
`;

function setup(root) {
  const screen = root.querySelector('[data-screen]');
  const type = root.querySelector('[data-type]');
  const channels = Array.prototype.slice.call(root.querySelectorAll('[data-ch]'));
  const spectrum = root.querySelector('[data-spectrum]');
  const prism = root.querySelector('[data-prism]');
  const angleEl = root.querySelector('[data-angle]');
  const read = root.querySelector('[data-read]');
  const bands = Array.prototype.slice.call(root.querySelectorAll('[data-band]'));
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const BANDS = [
    { name: 'NARROW', k: 0.5 },
    { name: 'NORMAL', k: 1 },
    { name: 'WIDE', k: 1.8 }
  ];

  let band = 1;
  let split = 0.55;
  let target = 0.55;
  let tilt = 0;
  let tiltTarget = 0;
  let raf = 0;

  function paint() {
    const amount = split * 13 * BANDS[band].k;
    channels.forEach((channel, index) => {
      const offset = index === 0 ? -amount : index === 1 ? amount * 0.14 : amount;
      const vertical = index === 1 ? amount * 0.1 : -amount * 0.06;
      channel.style.transform = 'translate3d(' + offset.toFixed(2) + 'px,' + vertical.toFixed(2) + 'px,0)';
    });
    type.style.transform = 'rotateY(' + (tilt * 0.4).toFixed(2) + 'deg) rotateX(' + (-tilt * 0.16).toFixed(2) + 'deg)';
    prism.style.transform = 'rotate(' + (tilt * 1.1).toFixed(2) + 'deg)';
    spectrum.style.transform = 'rotate(-22deg) scaleX(' + (0.6 + split * 0.7).toFixed(3) + ')';
    spectrum.style.opacity = (0.22 + split * 0.5).toFixed(2);
    const degrees = (split * 11.4 * BANDS[band].k + 1.6).toFixed(1);
    angleEl.textContent = degrees + '°';
    read.textContent = 'SPLIT ' + degrees + '° · ' + BANDS[band].name;
  }

  screen.addEventListener('pointermove', (event) => {
    const rect = screen.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / Math.max(1, rect.width);
    target = Math.max(0, Math.min(1, nx));
    tiltTarget = (nx - 0.5) * 26;
  }, { signal });
  screen.addEventListener('pointerleave', () => {
    target = 0.45;
    tiltTarget = 0;
  }, { signal });
  screen.addEventListener('focus', () => { target = 0.85; }, { signal });
  screen.addEventListener('blur', () => { target = 0.45; }, { signal });

  function setBand(value) {
    band = value;
    bands.forEach((button) => {
      button.setAttribute('aria-pressed', Number(button.dataset.band) === value ? 'true' : 'false');
    });
    paint();
  }

  bands.forEach((button) => {
    button.addEventListener('click', () => setBand(Number(button.dataset.band)), { signal });
  });

  let keySplit = 0.55;
  screen.addEventListener('keydown', (event) => {
    let used = true;
    if (event.key === 'ArrowRight') keySplit = Math.min(1, keySplit + 0.07);
    else if (event.key === 'ArrowLeft') keySplit = Math.max(0, keySplit - 0.07);
    else if (event.key === 'Enter' || event.key === ' ') setBand((band + 1) % BANDS.length);
    else used = false;
    if (!used) return;
    event.preventDefault();
    if (event.key !== 'Enter' && event.key !== ' ') {
      target = keySplit;
      tiltTarget = (keySplit - 0.5) * 26;
    }
  }, { signal });

  function tick() {
    const ease = reduce ? 1 : 0.14;
    split += (target - split) * ease;
    tilt += (tiltTarget - tilt) * ease;
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  paint();
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ps',
  componentName: 'PrismSplitDisplay'
});

export const mount = component.mount;
export const code = component.code;
export default component;
