import { define } from '../_kit.js';

/* 21 — Pixel-grid marquee ticker
   A dot-matrix strip: the copy runs behind a real LED grid mask, the segments
   that are lit glow, the rest stay off. Speed steps in four rates, pause holds
   the frame, and the colour key cycles amber, aqua and lime phosphor. */

export const meta = {
  slug: 'pixel-marquee-ticker',
  name: 'Pixel-grid marquee',
  group: 'Navigation, Modals & Micro-UI',
  blurb: 'A dot-matrix strip: the copy runs behind a real LED grid mask, lit segments glow and the rest stay off. Speed steps in four rates, pause holds the frame, colour cycles amber, aqua and lime.',
  hint: 'speed · pause · colour'
};

const html = `
<div class="fx-pm" data-root>
  <div class="fx-pm__board">
    <div class="fx-pm__rail">
      <div class="fx-pm__window" data-rail>
        <span class="fx-pm__text" data-text>AQUA GLASS 2001 · NEW MEDIA EVERY FRIDAY · MINIDISC 80 · 24-BIT COLOR · WWW.AQUA-GLASS.TV · </span>
      </div>
      <span class="fx-pm__grid" aria-hidden="true"></span>
      <span class="fx-pm__glare" aria-hidden="true"></span>
    </div>
  </div>

  <div class="fx-pm__controls">
    <button class="fx-pm__key" type="button" data-speed="-1" aria-label="Slower">−</button>
    <span class="fx-pm__read" data-read>SPEED 2 · 42 PX/S</span>
    <button class="fx-pm__key" type="button" data-speed="1" aria-label="Faster">+</button>
    <button class="fx-pm__key" type="button" data-pause aria-pressed="false">Pause</button>
    <button class="fx-pm__key fx-pm__key--colour" type="button" data-colour>Colour</button>
  </div>

  <p class="fx-pm__hint">SPEED STEPS 1–4 · PAUSE HOLDS THE FRAME · COLOUR CYCLES PHOSPHOR</p>
</div>
`;

const css = `
.fx-pm{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(72% 62% at 50% 30%,#25333B,#111C22 60%,#070E12 100%);color:#FFD79A;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-pm,.fx-pm *,.fx-pm *::before,.fx-pm *::after{box-sizing:border-box}
.fx-pm__board{position:absolute;left:50%;top:50%;transform:translate(-50%,-52%);width:min(92%,470px);
  padding:clamp(10px,2.4cqw,16px);border-radius:10px;
  background:linear-gradient(168deg,#3C4A52,#212C33 44%,#141C21 100%);
  border:1px solid rgba(255,255,255,.14);
  box-shadow:0 1px 0 rgba(255,255,255,.2) inset,0 -2px 6px rgba(0,0,0,.7) inset,
    0 20px 40px rgba(0,0,0,.6)}
.fx-pm__rail{position:relative;height:clamp(56px,13cqw,74px);overflow:hidden;border-radius:6px;
  background:radial-gradient(120% 140% at 50% 50%,#1A1206,#0C0903 72%);
  box-shadow:0 3px 10px rgba(0,0,0,.7) inset,0 0 18px rgba(255,190,90,.12) inset}
.fx-pm__window{position:absolute;inset:0;overflow:hidden}
.fx-pm__text{position:absolute;left:0;top:50%;transform:translateY(-50%);white-space:nowrap;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:clamp(15px,3.4cqw,22px);letter-spacing:.06em;
  color:#FFD79A;text-shadow:0 0 6px rgba(255,190,90,.95),0 0 16px rgba(255,150,40,.55);
  will-change:transform}
.fx-pm.has-aqua .fx-pm__text{color:#AFF3FF;text-shadow:0 0 6px rgba(120,235,255,.95),0 0 16px rgba(0,170,240,.6)}
.fx-pm.has-lime .fx-pm__text{color:#C6FFB0;text-shadow:0 0 6px rgba(150,255,130,.95),0 0 16px rgba(80,220,60,.55)}
.fx-pm.has-aqua .fx-pm__rail{background:radial-gradient(120% 140% at 50% 50%,#04171D,#020C10 72%)}
.fx-pm.has-lime .fx-pm__rail{background:radial-gradient(120% 140% at 50% 50%,#0A1706,#040C02 72%)}
.fx-pm__grid{position:absolute;inset:0;pointer-events:none;
  background-image:radial-gradient(circle,rgba(0,0,0,.92) 42%,transparent 46%);
  background-size:4px 4px;background-position:0 0;mix-blend-mode:multiply;opacity:.92}
.fx-pm__glare{position:absolute;inset:0;pointer-events:none;border-radius:6px;
  background:linear-gradient(168deg,rgba(255,255,255,.16),rgba(255,255,255,0) 42%),
    repeating-linear-gradient(180deg,rgba(0,0,0,.22) 0 1px,rgba(0,0,0,0) 1px 3px)}
.fx-pm__controls{position:absolute;left:50%;bottom:34px;transform:translateX(-50%);
  display:flex;align-items:center;gap:6px}
.fx-pm__key{appearance:none;cursor:pointer;min-width:24px;padding:6px 9px 5px;border-radius:5px;
  border:1px solid rgba(255,255,255,.24);background:linear-gradient(180deg,#3A4750,#1B252B 52%,#121A1F);
  color:#CBE3EC;font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.06em;
  text-transform:uppercase;box-shadow:0 1px 0 rgba(255,255,255,.24) inset,0 2px 4px rgba(0,0,0,.5);
  transition:color .18s,background .18s}
.fx-pm__key:hover{color:#FFFFFF}
.fx-pm__key:focus-visible{outline:2px solid #8FE6FF;outline-offset:2px}
.fx-pm__key[aria-pressed="true"]{color:#05141A;background:linear-gradient(180deg,#CFF8FF,#38BEE6);
  border-color:#8FE6FF;box-shadow:0 1px 0 rgba(255,255,255,.8) inset,0 0 12px rgba(60,200,240,.5)}
.fx-pm__key--colour{color:#FFD79A}
.fx-pm__read{font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;
  color:#8FA8B4;padding:0 2px;min-width:104px;text-align:center;font-variant-numeric:tabular-nums}
.fx-pm__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:#5C7480}
@container (max-width:430px){
  .fx-pm__board{width:min(94%,340px)}
  .fx-pm__controls{bottom:30px;gap:4px}
  .fx-pm__read{min-width:0;font-size:5.5px}
  .fx-pm__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(72%_62%_at_50%_30%,#25333B,#111C22_60%,#070E12_100%)] text-[#FFD79A] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="absolute left-1/2 top-1/2 w-[min(92%,470px)] -translate-x-1/2 -translate-y-1/2 rounded-[10px] border border-white/15 p-[clamp(10px,2.4cqw,16px)] shadow-[0_1px_0_rgba(255,255,255,0.2)_inset,0_-2px_6px_rgba(0,0,0,0.7)_inset,0_20px_40px_rgba(0,0,0,0.6)]">
    <div class="fx-pm__rail relative h-[clamp(56px,13cqw,74px)] overflow-hidden rounded-md">
      <div class="fx-pm__window absolute inset-0 overflow-hidden" data-rail>
        <span class="fx-pm__text absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap font-[Silkscreen,ui-monospace,monospace] text-[clamp(15px,3.4cqw,22px)] tracking-[0.06em] [will-change:transform]" data-text>AQUA GLASS 2001 · NEW MEDIA EVERY FRIDAY · MINIDISC 80 · 24-BIT COLOR · WWW.AQUA-GLASS.TV · </span>
      </div>
      <span class="fx-pm__grid pointer-events-none absolute inset-0" aria-hidden="true"></span>
      <span class="fx-pm__glare pointer-events-none absolute inset-0" aria-hidden="true"></span>
    </div>
  </div>

  <div class="absolute bottom-[34px] left-1/2 flex -translate-x-1/2 items-center gap-1.5">
    <button class="fx-pm__key min-w-6 cursor-pointer rounded-[5px] border border-white/24 px-2 pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.06em]" type="button" data-speed="-1" aria-label="Slower">−</button>
    <span class="min-w-[104px] px-0.5 text-center font-[Silkscreen,ui-monospace,monospace] text-[6.5px] tabular-nums tracking-[0.05em] text-[#8FA8B4]" data-read>SPEED 2 · 42 PX/S</span>
    <button class="fx-pm__key min-w-6 cursor-pointer rounded-[5px] border border-white/24 px-2 pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.06em]" type="button" data-speed="1" aria-label="Faster">+</button>
    <button class="fx-pm__key cursor-pointer rounded-[5px] border border-white/24 px-2 pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.06em]" type="button" data-pause aria-pressed="false">Pause</button>
    <button class="fx-pm__key fx-pm__key--colour cursor-pointer rounded-[5px] border border-white/24 px-2 pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.06em]" type="button" data-colour>Colour</button>
  </div>

  <p class="absolute inset-x-0 bottom-2.5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-[#5C7480]">SPEED STEPS 1–4 · PAUSE HOLDS THE FRAME · COLOUR CYCLES PHOSPHOR</p>
</div>
`;

const twCss = `
.fx-pm__rail{background:radial-gradient(120%_140%_at_50%_50%,#1A1206,#0C0903_72%);box-shadow:0_3px_10px_rgba(0,0,0,0.7)_inset,0_0_18px_rgba(255,190,90,0.12)_inset}
.fx-pm__text{color:#FFD79A;text-shadow:0_0_6px_rgba(255,190,90,0.95),0_0_16px_rgba(255,150,40,0.55)}
.fx-pm.has-aqua .fx-pm__text{color:#AFF3FF;text-shadow:0_0_6px_rgba(120,235,255,0.95),0_0_16px_rgba(0,170,240,0.6)}
.fx-pm.has-lime .fx-pm__text{color:#C6FFB0;text-shadow:0_0_6px_rgba(150,255,130,0.95),0_0_16px_rgba(80,220,60,0.55)}
.fx-pm.has-aqua .fx-pm__rail{background:radial-gradient(120%_140%_at_50%_50%,#04171D,#020C10_72%)}
.fx-pm.has-lime .fx-pm__rail{background:radial-gradient(120%_140%_at_50%_50%,#0A1706,#040C02_72%)}
.fx-pm__window{position:absolute;inset:0;overflow:hidden}
.fx-pm__grid{background-image:radial-gradient(circle,rgba(0,0,0,0.92)_42%,transparent_46%);background-size:4px_4px;mix-blend-mode:multiply;opacity:0.92}
.fx-pm__glare{background:linear-gradient(168deg,rgba(255,255,255,0.16),rgba(255,255,255,0)_42%),repeating-linear-gradient(180deg,rgba(0,0,0,0.22)_0_1px,rgba(0,0,0,0)_1px_3px)}
.fx-pm__key{appearance:none;background:linear-gradient(180deg,#3A4750,#1B252B_52%,#121A1F);color:#CBE3EC;box-shadow:0_1px_0_rgba(255,255,255,0.24)_inset,0_2px_4px_rgba(0,0,0,0.5);transition:color_0.18s,background_0.18s}
.fx-pm__key:hover{color:#FFFFFF}
.fx-pm__key:focus-visible{outline:2px_solid_#8FE6FF;outline-offset:2px}
.fx-pm__key[aria-pressed="true"]{color:#05141A;background:linear-gradient(180deg,#CFF8FF,#38BEE6);border-color:#8FE6FF;box-shadow:0_1px_0_rgba(255,255,255,0.8)_inset,0_0_12px_rgba(60,200,240,0.5)}
@container (max-width:430px){
  .fx-pm__board{width:min(94%,340px)}
  .fx-pm__read{min-width:0;font-size:5.5px}
}
`;

function setup(root) {
  const text = root.querySelector('[data-text]');
  const read = root.querySelector('[data-read]');
  const speedKeys = Array.prototype.slice.call(root.querySelectorAll('[data-speed]'));
  const pauseKey = root.querySelector('[data-pause]');
  const colourKey = root.querySelector('[data-colour]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const RATES = [18, 42, 74, 120];
  const TONES = ['', 'has-aqua', 'has-lime'];
  let speed = 1;
  let paused = reduce;
  let tone = 0;
  let x = 0;
  let raf = 0;
  let last = 0;
  let width = 0;

  function measure() {
    width = text.scrollWidth / 2;
    if (!width) width = 300;
  }

  function paintReadout() {
    read.textContent = 'SPEED ' + (speed + 1) + ' · ' + RATES[speed] + ' PX/S' + (paused ? ' · HOLD' : '');
  }

  function frame(now) {
    if (!last) last = now;
    const dt = Math.min(64, now - last) / 1000;
    last = now;
    if (!paused) {
      x -= RATES[speed] * dt;
      if (x <= -width) x += width;
      text.style.transform = 'translate(' + x.toFixed(2) + 'px,-50%)';
    }
    raf = window.requestAnimationFrame(frame);
  }

  speedKeys.forEach((key) => {
    key.addEventListener('click', () => {
      speed = Math.max(0, Math.min(RATES.length - 1, speed + Number(key.dataset.speed)));
      paintReadout();
    });
  });

  pauseKey.addEventListener('click', () => {
    paused = !paused;
    pauseKey.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseKey.textContent = paused ? 'Play' : 'Pause';
    paintReadout();
  });

  colourKey.addEventListener('click', () => {
    tone = (tone + 1) % TONES.length;
    TONES.forEach((name) => { if (name) root.classList.remove(name); });
    if (TONES[tone]) root.classList.add(TONES[tone]);
  });

  if (window.ResizeObserver) {
    const ro = new window.ResizeObserver(measure);
    ro.observe(root);
    if (reduce) window.setTimeout(() => ro.disconnect(), 1200);
  } else {
    window.addEventListener('resize', measure);
  }

  measure();
  paintReadout();
  text.style.transform = 'translate(0px,-50%)';
  raf = window.requestAnimationFrame(frame);

  return () => {
    window.cancelAnimationFrame(raf);
    window.removeEventListener('resize', measure);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pm',
  componentName: 'PixelMarqueeTicker'
});

export const mount = component.mount;
export const code = component.code;
export default component;
