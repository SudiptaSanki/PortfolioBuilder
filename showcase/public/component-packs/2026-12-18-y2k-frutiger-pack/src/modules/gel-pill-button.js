import { define } from '../_kit.js';

/* 01 — Glossy gel pill button
   A transport of three gel caps: a dome highlight, a wet inner rim, and a
   squish that travels on press. Whichever cap is armed lights the LCD strip
   underneath and pushes its own level. */

export const meta = {
  slug: 'gel-pill-button',
  name: 'Glossy gel pill button',
  group: 'Aqua & Chrome Controls',
  blurb: 'Three gel caps with a dome highlight, a wet rim and a press that squishes the whole cap. The armed transport lights the LCD strip and drives its own level.',
  hint: 'press a cap · hold to charge'
};

const html = `
<div class="fx-gel" data-root>
  <span class="fx-gel__sky" aria-hidden="true"></span>
  <span class="fx-gel__floor" aria-hidden="true"></span>

  <div class="fx-gel__deck">
    <p class="fx-gel__kicker">AQUA TRANSPORT · GEL SERIES</p>

    <div class="fx-gel__row" role="group" aria-label="Gel transport">
      <button class="fx-gel__cap fx-gel__cap--play" type="button" data-cap="play" aria-pressed="true">
        <span class="fx-gel__dome" aria-hidden="true"></span>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4l11 6-11 6z" /></svg>
        <span class="fx-gel__label">Play</span>
      </button>
      <button class="fx-gel__cap fx-gel__cap--pause" type="button" data-cap="pause" aria-pressed="false">
        <span class="fx-gel__dome" aria-hidden="true"></span>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4h3v12H6zM11 4h3v12h-3z" /></svg>
        <span class="fx-gel__label">Pause</span>
      </button>
      <button class="fx-gel__cap fx-gel__cap--rec" type="button" data-cap="rec" aria-pressed="false">
        <span class="fx-gel__dome" aria-hidden="true"></span>
        <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="6" /></svg>
        <span class="fx-gel__label">Rec</span>
      </button>
    </div>

    <div class="fx-gel__lcd" data-lcd>
      <span class="fx-gel__state" data-state>PLAY</span>
      <span class="fx-gel__meter" data-meter aria-hidden="true">
        <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
      </span>
      <span class="fx-gel__vol" data-vol>-6.0 dB</span>
    </div>

    <p class="fx-gel__hint">PRESS A CAP · HOLD 500 ms TO CHARGE</p>
  </div>
</div>
`;

const css = `
.fx-gel{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:linear-gradient(178deg,#EAFBFF 0%,#BFE6F7 46%,#8CCFE8 100%);color:#05313F;
  font-family:'Archivo','Segoe UI',Tahoma,system-ui,sans-serif}
.fx-gel,.fx-gel *,.fx-gel *::before,.fx-gel *::after{box-sizing:border-box}
.fx-gel__sky{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(48% 34% at 26% 14%,rgba(255,255,255,.95),transparent 70%),
    radial-gradient(40% 30% at 82% 22%,rgba(255,255,255,.7),transparent 72%)}
.fx-gel__floor{position:absolute;left:-10%;right:-10%;bottom:-24%;height:52%;pointer-events:none;
  background:radial-gradient(60% 100% at 50% 0%,rgba(6,110,146,.34),transparent 72%);
  filter:blur(6px)}
.fx-gel__deck{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;
  justify-content:center;gap:clamp(14px,3cqw,24px);padding:clamp(16px,4cqw,30px)}
.fx-gel__kicker{margin:0;font-family:'Silkscreen',ui-monospace,monospace;font-size:8px;letter-spacing:.04em;
  color:#0A6079;text-transform:uppercase;opacity:.85}
.fx-gel__row{display:flex;align-items:flex-end;gap:clamp(10px,2.6cqw,20px)}
.fx-gel__cap{position:relative;appearance:none;border:0;cursor:pointer;
  width:clamp(84px,17cqw,124px);height:clamp(84px,17cqw,124px);border-radius:999px;
  display:grid;place-items:center;gap:2px;
  background:linear-gradient(180deg,#D6F8FF 0%,#5BD8F7 16%,#0FB4EA 48%,#0084BE 78%,#06628C 100%);
  box-shadow:0 2px 0 rgba(255,255,255,.9) inset,0 -10px 18px rgba(0,76,110,.5) inset,
    0 12px 22px rgba(6,90,124,.34),0 0 0 1px rgba(255,255,255,.6);
  transition:transform .18s cubic-bezier(.2,1.5,.4,1),filter .2s,box-shadow .2s;
  transform:translateZ(0)}
.fx-gel__cap::after{content:"";position:absolute;inset:6%;border-radius:999px;pointer-events:none;
  background:radial-gradient(72% 52% at 50% 108%,rgba(255,255,255,.55),transparent 70%);
  mix-blend-mode:screen;opacity:.7}
.fx-gel__dome{position:absolute;left:12%;right:12%;top:5%;height:44%;border-radius:999px;pointer-events:none;
  background:linear-gradient(180deg,rgba(255,255,255,.98),rgba(255,255,255,.42) 58%,rgba(255,255,255,0));
  filter:blur(.3px)}
.fx-gel__cap svg{position:relative;width:34%;height:34%;fill:#F4FDFF;filter:drop-shadow(0 2px 2px rgba(0,52,76,.5));
  margin-bottom:14%}
.fx-gel__label{position:absolute;bottom:14%;font-family:'Silkscreen',ui-monospace,monospace;font-size:7px;
  letter-spacing:.06em;color:rgba(255,255,255,.92);text-transform:uppercase;text-shadow:0 1px 2px rgba(0,60,86,.6)}
.fx-gel__cap--pause{background:linear-gradient(180deg,#E4FFF6 0%,#7BE9CE 16%,#22C79E 48%,#0B9776 78%,#05644E 100%)}
.fx-gel__cap--rec{background:linear-gradient(180deg,#FFE6F1 0%,#FF9CC4 16%,#F2579B 48%,#C42A72 78%,#8A0F4C 100%)}
.fx-gel__cap:hover{filter:saturate(1.08) brightness(1.03)}
.fx-gel__cap:active{transform:scale(.94,.92) translateY(2px);box-shadow:0 1px 0 rgba(255,255,255,.7) inset,
  0 -6px 14px rgba(0,76,110,.55) inset,0 4px 10px rgba(6,90,124,.34),0 0 0 1px rgba(255,255,255,.5)}
.fx-gel__cap:focus-visible{outline:2px solid #05313F;outline-offset:4px}
.fx-gel__cap[aria-pressed="true"]{transform:translateY(-4px);
  box-shadow:0 2px 0 rgba(255,255,255,.95) inset,0 -10px 18px rgba(0,76,110,.45) inset,
    0 18px 30px rgba(6,90,124,.4),0 0 0 2px rgba(255,255,255,.9),0 0 24px rgba(120,225,255,.9)}
.fx-gel__cap.is-charging{animation:fx-gel-charge .5s ease-in-out}
@keyframes fx-gel-charge{0%,100%{filter:none}50%{filter:brightness(1.35) saturate(1.3)}}
.fx-gel__ripple{position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:999px;
  background:radial-gradient(circle,rgba(255,255,255,.95),rgba(255,255,255,.2) 60%,transparent 72%);
  pointer-events:none;animation:fx-gel-ripple .62s cubic-bezier(.16,1,.3,1) forwards}
@keyframes fx-gel-ripple{to{width:220px;height:220px;margin:-110px 0 0 -110px;opacity:0}}
.fx-gel__lcd{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:10px;
  width:min(100%,360px);padding:10px 12px;border-radius:8px;
  background:linear-gradient(180deg,#20404C,#0C2B35);border:1px solid rgba(255,255,255,.55);
  box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 10px 20px rgba(6,60,84,.3);
  font-family:'Silkscreen',ui-monospace,monospace;color:#B6F5D0;font-size:8px;letter-spacing:.06em}
.fx-gel__state{color:#CFFFE0;text-shadow:0 0 8px rgba(168,240,192,.9)}
.fx-gel__meter{display:flex;align-items:flex-end;gap:2px;height:16px}
.fx-gel__meter i{flex:1;height:20%;border-radius:1px;background:rgba(168,240,192,.24);
  box-shadow:0 0 0 1px rgba(0,0,0,.2) inset;transition:height .18s,background .18s}
.fx-gel__meter i.is-lit{background:linear-gradient(180deg,#E9FFD9,#8BE04E 60%,#4E9418);
  box-shadow:0 0 6px rgba(139,224,78,.8)}
.fx-gel__vol{color:#8FD9EE;font-size:7px;letter-spacing:.04em}
.fx-gel__hint{margin:0;font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.05em;
  color:#2C7286;text-transform:uppercase;opacity:.8}
@container (max-width:430px){
  .fx-gel__cap{width:clamp(66px,19cqw,88px);height:clamp(66px,19cqw,88px)}
  .fx-gel__label{font-size:6px}
  .fx-gel__lcd{font-size:7px;padding:8px 9px}
  .fx-gel__hint{display:none}
  .fx-gel__meter{height:12px}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[linear-gradient(178deg,#EAFBFF_0%,#BFE6F7_46%,#8CCFE8_100%)] text-[#05313F] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(48%_34%_at_26%_14%,rgba(255,255,255,0.95),transparent_70%),radial-gradient(40%_30%_at_82%_22%,rgba(255,255,255,0.7),transparent_72%)]" aria-hidden="true"></span>
  <span class="pointer-events-none absolute -inset-x-[10%] -bottom-[24%] h-[52%] bg-[radial-gradient(60%_100%_at_50%_0%,rgba(6,110,146,0.34),transparent_72%)] blur-[6px]" aria-hidden="true"></span>

  <div class="relative flex h-full flex-col items-center justify-center gap-[clamp(14px,3cqw,24px)] p-[clamp(16px,4cqw,30px)]">
    <p class="m-0 font-[Silkscreen,ui-monospace,monospace] text-[8px] uppercase tracking-[0.04em] text-[#0A6079] opacity-85">AQUA TRANSPORT · GEL SERIES</p>

    <div class="flex items-end gap-[clamp(10px,2.6cqw,20px)]" role="group" aria-label="Gel transport">
      <button class="fx-gel__cap fx-gel__cap--play relative grid size-[clamp(84px,17cqw,124px)] cursor-pointer place-items-center rounded-full border-0" type="button" data-cap="play" aria-pressed="true">
        <span class="fx-gel__dome pointer-events-none absolute inset-x-[12%] top-[5%] h-[44%] rounded-full blur-[0.3px]" aria-hidden="true"></span>
        <svg class="relative mb-[14%] size-[34%] fill-[#F4FDFF] drop-shadow-[0_2px_2px_rgba(0,52,76,0.5)]" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4l11 6-11 6z" /></svg>
        <span class="fx-gel__label absolute bottom-[14%] text-[7px] uppercase tracking-[0.06em] text-white/90 [text-shadow:0_1px_2px_rgba(0,60,86,0.6)]">Play</span>
      </button>
      <button class="fx-gel__cap fx-gel__cap--pause relative grid size-[clamp(84px,17cqw,124px)] cursor-pointer place-items-center rounded-full border-0" type="button" data-cap="pause" aria-pressed="false">
        <span class="fx-gel__dome pointer-events-none absolute inset-x-[12%] top-[5%] h-[44%] rounded-full blur-[0.3px]" aria-hidden="true"></span>
        <svg class="relative mb-[14%] size-[34%] fill-[#F4FDFF] drop-shadow-[0_2px_2px_rgba(0,52,76,0.5)]" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4h3v12H6zM11 4h3v12h-3z" /></svg>
        <span class="fx-gel__label absolute bottom-[14%] text-[7px] uppercase tracking-[0.06em] text-white/90 [text-shadow:0_1px_2px_rgba(0,60,86,0.6)]">Pause</span>
      </button>
      <button class="fx-gel__cap fx-gel__cap--rec relative grid size-[clamp(84px,17cqw,124px)] cursor-pointer place-items-center rounded-full border-0" type="button" data-cap="rec" aria-pressed="false">
        <span class="fx-gel__dome pointer-events-none absolute inset-x-[12%] top-[5%] h-[44%] rounded-full blur-[0.3px]" aria-hidden="true"></span>
        <svg class="relative mb-[14%] size-[34%] fill-[#F4FDFF] drop-shadow-[0_2px_2px_rgba(0,52,76,0.5)]" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="6" /></svg>
        <span class="fx-gel__label absolute bottom-[14%] text-[7px] uppercase tracking-[0.06em] text-white/90 [text-shadow:0_1px_2px_rgba(0,60,86,0.6)]">Rec</span>
      </button>
    </div>

    <div class="grid w-[min(100%,360px)] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 rounded-lg border border-white/55 bg-[linear-gradient(180deg,#20404C,#0C2B35)] px-3 py-2.5 font-[Silkscreen,ui-monospace,monospace] text-[8px] tracking-[0.06em] text-[#B6F5D0] shadow-[0_1px_0_rgba(255,255,255,0.5)_inset,0_10px_20px_rgba(6,60,84,0.3)]">
      <span class="text-[#CFFFE0] [text-shadow:0_0_8px_rgba(168,240,192,0.9)]" data-state>PLAY</span>
      <span class="flex h-4 items-end gap-0.5" aria-hidden="true" data-meter></span>
      <span class="text-[7px] tracking-[0.04em] text-[#8FD9EE]" data-vol>-6.0 dB</span>
    </div>

    <p class="m-0 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#2C7286] opacity-80">PRESS A CAP · HOLD 500 ms TO CHARGE</p>
  </div>
</div>
`;

const twCss = `
.fx-gel__cap{background:linear-gradient(180deg,#D6F8FF 0%,#5BD8F7 16%,#0FB4EA 48%,#0084BE 78%,#06628C 100%);box-shadow:0_2px_0_rgba(255,255,255,0.9)_inset,0_-10px_18px_rgba(0,76,110,0.5)_inset,0_12px_22px_rgba(6,90,124,0.34),0_0_0_1px_rgba(255,255,255,0.6);transition:transform_0.18s_cubic-bezier(0.2,1.5,0.4,1),filter_0.2s,box-shadow_0.2s}
.fx-gel__cap::after{content:"";position:absolute;inset:6%;border-radius:999px;pointer-events:none;background:radial-gradient(72%_52%_at_50%_108%,rgba(255,255,255,0.55),transparent_70%);mix-blend-mode:screen;opacity:0.7}
.fx-gel__cap--pause{background:linear-gradient(180deg,#E4FFF6_0%,#7BE9CE_16%,#22C79E_48%,#0B9776_78%,#05644E_100%)}
.fx-gel__cap--rec{background:linear-gradient(180deg,#FFE6F1_0%,#FF9CC4_16%,#F2579B_48%,#C42A72_78%,#8A0F4C_100%)}
.fx-gel__cap:hover{filter:saturate(1.08)_brightness(1.03)}
.fx-gel__cap:active{transform:scale(0.94,0.92)_translateY(2px);box-shadow:0_1px_0_rgba(255,255,255,0.7)_inset,0_-6px_14px_rgba(0,76,110,0.55)_inset,0_4px_10px_rgba(6,90,124,0.34),0_0_0_1px_rgba(255,255,255,0.5)}
.fx-gel__cap:focus-visible{outline:2px solid #05313F;outline-offset:4px}
.fx-gel__cap[aria-pressed="true"]{transform:translateY(-4px);box-shadow:0_2px_0_rgba(255,255,255,0.95)_inset,0_-10px_18px_rgba(0,76,110,0.45)_inset,0_18px_30px_rgba(6,90,124,0.4),0_0_0_2px_rgba(255,255,255,0.9),0_0_24px_rgba(120,225,255,0.9)}
.fx-gel__cap.is-charging{animation:fx-gel-charge_0.5s_ease-in-out}
.fx-gel__dome{background:linear-gradient(180deg,rgba(255,255,255,0.98),rgba(255,255,255,0.42)_58%,rgba(255,255,255,0))}
.fx-gel__label{font-family:'Silkscreen',ui-monospace,monospace}
.fx-gel__ripple{position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px_0_0_-6px;border-radius:999px;background:radial-gradient(circle,rgba(255,255,255,0.95),rgba(255,255,255,0.2)_60%,transparent_72%);pointer-events:none;animation:fx-gel-ripple_0.62s_cubic-bezier(0.16,1,0.3,1)_forwards}
@keyframes fx-gel-ripple{to{width:220px;height:220px;margin:-110px_0_0_-110px;opacity:0}}
@keyframes fx-gel-charge{0%,100%{filter:none}50%{filter:brightness(1.35)_saturate(1.3)}}
.fx-gel__meter i{flex:1;height:20%;border-radius:1px;background:rgba(168,240,192,0.24);box-shadow:0_0_0_1px_rgba(0,0,0,0.2)_inset;transition:height_0.18s,background_0.18s}
.fx-gel__meter i.is-lit{background:linear-gradient(180deg,#E9FFD9,#8BE04E_60%,#4E9418);box-shadow:0_0_6px_rgba(139,224,78,0.8)}
@container (max-width:430px){
  .fx-gel__cap{width:clamp(66px,19cqw,88px);height:clamp(66px,19cqw,88px)}
  .fx-gel__label{font-size:6px}
  .fx-gel__meter{height:12px}
}
`;

function setup(root) {
  const caps = Array.prototype.slice.call(root.querySelectorAll('[data-cap]'));
  const stateEl = root.querySelector('[data-state]');
  const volEl = root.querySelector('[data-vol]');
  const meter = root.querySelector('[data-meter]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const bars = [];
  for (let i = 0; i < 12; i += 1) {
    const bar = document.createElement('i');
    meter.appendChild(bar);
    bars.push(bar);
  }

  const LEVELS = { play: 0.86, pause: 0.12, rec: 0.64 };
  const DB = { play: '-6.0 dB', pause: '-inf dB', rec: '-2.4 dB' };
  let active = 'play';
  let phase = 0;
  let raf = 0;

  function paintMeter() {
    const level = LEVELS[active];
    const live = active === 'pause' ? 0.08 : 1;
    bars.forEach((bar, index) => {
      const wave = reduce ? 0.5 : 0.5 + 0.5 * Math.sin(phase * 0.9 + index * 0.7);
      const height = Math.max(0.06, Math.min(1, level * (0.35 + wave * 0.9) * live));
      bar.style.height = (height * 100).toFixed(0) + '%';
      bar.classList.toggle('is-lit', height > 0.42);
    });
    phase += 0.06;
    raf = window.requestAnimationFrame(paintMeter);
  }

  function arm(name) {
    active = name;
    caps.forEach((cap) => {
      cap.setAttribute('aria-pressed', cap.dataset.cap === name ? 'true' : 'false');
    });
    stateEl.textContent = name.toUpperCase();
    volEl.textContent = DB[name];
  }

  caps.forEach((cap) => {
    let holdTimer = 0;
    cap.addEventListener('click', (event) => {
      arm(cap.dataset.cap);
      if (!reduce) {
        const ripple = document.createElement('span');
        ripple.className = 'fx-gel__ripple';
        const rect = cap.getBoundingClientRect();
        ripple.style.left = (event.clientX - rect.left) + 'px';
        ripple.style.top = (event.clientY - rect.top) + 'px';
        cap.appendChild(ripple);
        window.setTimeout(() => ripple.remove(), 700);
      }
    });
    cap.addEventListener('pointerdown', () => {
      holdTimer = window.setTimeout(() => {
        cap.classList.add('is-charging');
        cap.setAttribute('data-charged', 'true');
        window.setTimeout(() => cap.classList.remove('is-charging'), 520);
      }, 500);
    });
    const stop = () => { window.clearTimeout(holdTimer); };
    cap.addEventListener('pointerup', stop);
    cap.addEventListener('pointerleave', stop);
    cap.addEventListener('pointercancel', stop);
  });

  raf = window.requestAnimationFrame(paintMeter);

  return () => {
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-gel',
  componentName: 'GelPillButton'
});

export const mount = component.mount;
export const code = component.code;
export default component;
