import { define } from '../_kit.js';

/* 20 — Live swing-speed slider
   A real range input drives the swing period of a hanging medallion. Slide
   from 0× (frozen mid-air) to 3× and the phase clock speeds up live while the
   readout reports speed, period and angle. − / + buttons step the same value,
   and keyboard arrows work natively on the slider. */

export const meta = {
  slug: 'live-swing-speed-slider',
  name: 'Live swing-speed slider',
  group: 'Hero & Nav Micro-Interactions',
  blurb: 'A real range slider drives the pendulum\u2019s swing period from frozen at 0× to a 3× whip. Speed, period and live angle read out in monospace while the medallion swings through a banded stage, with − / + steps and native keyboard arrows.',
  hint: 'drag the slider · − / + buttons · arrow keys on the range input'
};

const html = `
<div class="fx-sss__inner" data-root>
  <div class="fx-sss__bg" aria-hidden="true"></div>
  <span class="fx-sss__word" aria-hidden="true">TEMPO</span>

  <div class="fx-sss__top">
    <span class="fx-sss__tag"><i aria-hidden="true"></i>SWING SPEED · 20</span>
    <span class="fx-sss__read">theta <b data-angle>0°</b></span>
  </div>

  <div class="fx-sss__arcs" aria-hidden="true">
    <span></span><span></span><span></span>
  </div>

  <svg class="fx-sss__cord" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="-320" x2="330" y2="190"></line>
    <circle data-cord-dot cx="330" cy="190" r="3.4"></circle>
  </svg>

  <span class="fx-sss__shadow" data-shadow aria-hidden="true"></span>

  <div class="fx-sss__rig" data-rig aria-hidden="true">
    <div class="fx-sss__tile" data-tile>
      <span class="fx-sss__grommet"></span>
      <span class="fx-sss__gloss"></span>
      <svg class="fx-sss__mark" viewBox="0 0 100 100" fill="none">
        <path d="M34 32l16 36 16-36M50 68v-8" stroke="#C6FF3D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    </div>
  </div>

  <div class="fx-sss__panel">
    <div class="fx-sss__stats">
      <div><span>SPEED</span><b data-speed>1.00×</b></div>
      <div><span>PERIOD</span><b data-period>3.40s</b></div>
      <div><span>AMPLITUDE</span><b data-amp>±30°</b></div>
    </div>
    <div class="fx-sss__control">
      <button class="fx-sss__step" type="button" data-step="-1" aria-label="Slower">−</button>
      <div class="fx-sss__slider-wrap">
        <input class="fx-sss__slider" type="range" min="0" max="3" step="0.05" value="1" data-slider aria-label="Swing speed multiplier" />
        <span class="fx-sss__ticks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
      </div>
      <button class="fx-sss__step" type="button" data-step="1" aria-label="Faster">+</button>
    </div>
    <div class="fx-sss__meta"><i aria-hidden="true"></i><span data-state>SWINGING AT 1.00×</span></div>
  </div>

  <p class="fx-sss__hint">PERIOD = 3.4 / SPEED · θ = AMPLITUDE · sin(2π · t / PERIOD)</p>
</div>
`;

const css = `
.fx-sss{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0C10;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-sss,.fx-sss *,.fx-sss *::before,.fx-sss *::after{box-sizing:border-box}
.fx-sss__inner{position:absolute;inset:0;overflow:hidden}
.fx-sss__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 60% at 50% 34%,rgba(198,255,61,.16),transparent 62%),radial-gradient(46% 40% at 12% 14%,rgba(56,189,248,.12),transparent 64%),linear-gradient(180deg,#12151C 0%,#08090C 100%)}
.fx-sss__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:radial-gradient(rgba(248,250,252,.12) 1px,transparent 1.2px);background-size:26px 26px;
  mask-image:radial-gradient(72% 72% at 50% 46%,#000,transparent 84%);-webkit-mask-image:radial-gradient(72% 72% at 50% 46%,#000,transparent 84%)}
.fx-sss__word{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);font-size:clamp(60px,19cqw,150px);font-weight:700;letter-spacing:-.07em;
  color:rgba(248,250,252,.036);white-space:nowrap;pointer-events:none}

.fx-sss__top{position:absolute;left:16px;right:16px;top:14px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-sss__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-sss__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-sss__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-sss__read b{color:#C6FF3D}

.fx-sss__arcs{position:absolute;left:50%;top:28px;width:min(70%,420px);height:190px;margin-left:calc(min(70%,420px) / -2);pointer-events:none;z-index:2}
.fx-sss__arcs span{position:absolute;left:50%;top:0;border-radius:50%;border:1px dashed rgba(198,255,61,.24);transform:translateX(-50%);border-bottom-color:transparent;border-left-color:transparent;border-right-color:transparent}
.fx-sss__arcs span:nth-child(1){width:100%;height:190px}
.fx-sss__arcs span:nth-child(2){width:72%;height:140px;border-color:rgba(198,255,61,.16);border-bottom-color:transparent;border-left-color:transparent;border-right-color:transparent}
.fx-sss__arcs span:nth-child(3){width:44%;height:90px;border-color:rgba(198,255,61,.1);border-bottom-color:transparent;border-left-color:transparent;border-right-color:transparent}

.fx-sss__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:3;pointer-events:none}
.fx-sss__cord line{stroke:#C6FF3D;stroke-width:2.2px;stroke-linecap:round}
.fx-sss__cord circle{fill:#C6FF3D}

.fx-sss__shadow{position:absolute;left:0;top:0;width:var(--fx-sss-tile);height:var(--fx-sss-tile);border-radius:30%;background:#000;filter:blur(12px);opacity:.4;pointer-events:none;z-index:1;will-change:transform,opacity}
.fx-sss__rig{position:absolute;left:0;top:0;width:var(--fx-sss-tile);height:var(--fx-sss-tile);z-index:5;pointer-events:none;will-change:transform}
.fx-sss__tile{position:absolute;inset:0;border-radius:29%;transform-style:preserve-3d;will-change:transform;
  background:radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.34),transparent 42%),linear-gradient(156deg,#3B4A18 0%,#1B2309 46%,#080B02 100%);
  border:1px solid rgba(255,255,255,.28);
  box-shadow:inset 0 2px 1px rgba(255,255,255,.44),inset 0 -9px 16px rgba(0,0,0,.62),0 18px 28px rgba(0,0,0,.46)}
.fx-sss__tile::before{content:"";position:absolute;inset:7%;border-radius:26%;border:1px solid rgba(255,255,255,.13)}
.fx-sss__grommet{position:absolute;left:50%;top:-8%;width:21%;height:21%;transform:translateX(-50%);border-radius:50%;z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);box-shadow:inset 0 0 0 26% #0B0D10,0 2px 5px rgba(0,0,0,.55)}
.fx-sss__gloss{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;
  background:radial-gradient(66% 46% at 26% 15%,rgba(255,255,255,.62),rgba(255,255,255,.1) 44%,transparent 70%);mix-blend-mode:screen}
.fx-sss__mark{position:absolute;inset:22%;width:56%;height:56%;z-index:1}

.fx-sss__panel{position:absolute;left:14px;right:14px;bottom:24px;z-index:8;border-radius:18px;padding:11px 13px 12px;display:grid;gap:9px;
  background:linear-gradient(180deg,rgba(24,28,38,.94),rgba(13,16,23,.96));border:1px solid rgba(248,250,252,.14);
  box-shadow:0 18px 36px rgba(0,0,0,.48),inset 0 1px 0 rgba(255,255,255,.1)}
.fx-sss__stats{display:flex;align-items:baseline;gap:18px;flex-wrap:wrap}
.fx-sss__stats div{display:flex;align-items:baseline;gap:6px}
.fx-sss__stats span{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.16em;color:#7E899C}
.fx-sss__stats b{font-family:'Commit Mono',ui-monospace,monospace;font-size:11px;letter-spacing:.02em;color:#C6FF3D;font-variant-numeric:tabular-nums}

.fx-sss__control{display:flex;align-items:center;gap:9px}
.fx-sss__step{appearance:none;flex:none;width:30px;height:30px;border-radius:50%;border:1px solid rgba(198,255,61,.5);background:rgba(198,255,61,.1);color:#C6FF3D;cursor:pointer;
  font-size:15px;font-weight:700;line-height:1;display:grid;place-items:center;outline:none;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .2s,color .2s,box-shadow .25s}
.fx-sss__step:hover{transform:scale(1.12);background:#C6FF3D;color:#0F1400;box-shadow:0 6px 14px rgba(198,255,61,.28)}
.fx-sss__step:active{transform:scale(.92)}
.fx-sss__step:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}

.fx-sss__slider-wrap{position:relative;flex:1;min-width:0;padding:4px 0}
.fx-sss__slider{appearance:none;-webkit-appearance:none;display:block;width:100%;height:22px;margin:0;background:transparent;cursor:pointer;outline:none}
.fx-sss__slider::-webkit-slider-runnable-track{height:8px;border-radius:999px;
  background:linear-gradient(90deg,#C6FF3D 0%,#C6FF3D var(--fill,33%),rgba(248,250,252,.16) var(--fill,33%),rgba(248,250,252,.16) 100%);
  box-shadow:inset 0 1px 2px rgba(0,0,0,.5);transition:box-shadow .25s,filter .25s}
.fx-sss__slider::-moz-range-track{height:8px;border-radius:999px;background:rgba(248,250,252,.16);box-shadow:inset 0 1px 2px rgba(0,0,0,.5)}
.fx-sss__slider::-moz-range-progress{height:8px;border-radius:999px;background:#C6FF3D}
.fx-sss__slider::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;margin-top:-7px;border-radius:50%;
  background:radial-gradient(circle at 34% 30%,#FFFFFF,#D9FF6E 34%,#C6FF3D 58%,#5D7A12 100%);border:1.5px solid #0F1400;
  box-shadow:0 3px 8px rgba(0,0,0,.5),0 0 0 4px rgba(198,255,61,.16);transition:transform .25s cubic-bezier(.2,1.5,.4,1),box-shadow .25s}
.fx-sss__slider::-moz-range-thumb{width:22px;height:22px;border-radius:50%;
  background:radial-gradient(circle at 34% 30%,#FFFFFF,#D9FF6E 34%,#C6FF3D 58%,#5D7A12 100%);border:1.5px solid #0F1400;
  box-shadow:0 3px 8px rgba(0,0,0,.5),0 0 0 4px rgba(198,255,61,.16)}
.fx-sss__slider:hover{filter:brightness(1.16)}
.fx-sss__slider:hover::-webkit-slider-runnable-track{box-shadow:inset 0 1px 2px rgba(0,0,0,.5),0 0 0 3px rgba(198,255,61,.24),0 0 16px rgba(198,255,61,.3)}
.fx-sss__slider:hover::-webkit-slider-thumb{transform:scale(1.22);box-shadow:0 4px 10px rgba(0,0,0,.55),0 0 0 6px rgba(198,255,61,.3),0 0 18px rgba(198,255,61,.5)}
.fx-sss__slider:focus-visible::-webkit-slider-runnable-track{box-shadow:0 0 0 3px #38BDF8,0 0 0 6px rgba(56,189,248,.25)}
.fx-sss__slider:focus-visible::-webkit-slider-thumb{transform:scale(1.18);box-shadow:0 0 0 3px #38BDF8,0 4px 10px rgba(0,0,0,.5)}
.fx-sss__ticks{position:absolute;left:11px;right:11px;bottom:0;display:flex;justify-content:space-between;pointer-events:none}
.fx-sss__ticks i{width:1px;height:4px;background:rgba(248,250,252,.24)}
.fx-sss__meta{display:inline-flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;color:#8B94A6}
.fx-sss__meta i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-sss__hint{position:absolute;left:0;right:0;bottom:8px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.66);z-index:6;pointer-events:none}

@container (max-width:420px){
  .fx-sss__read{display:none}
  .fx-sss__panel{left:9px;right:9px;bottom:20px;padding:9px 10px}
  .fx-sss__stats{gap:10px}
  .fx-sss__stats b{font-size:9.5px}
  .fx-sss__step{width:26px;height:26px;font-size:13px}
  .fx-sss__top{left:11px;right:11px;top:11px}
  .fx-sss__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-sss__step,.fx-sss__slider::-webkit-slider-thumb,.fx-sss__slider::-webkit-slider-runnable-track{transition:none !important}
}
`;

const twHtml = `
<div class="fx-sss__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-sss__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <span class="fx-sss__word pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 font-bold" aria-hidden="true">TEMPO</span>

  <div class="fx-sss__top pointer-events-none absolute inset-x-4 top-3.5 z-[8] flex items-center justify-between gap-2">
    <span class="fx-sss__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>SWING SPEED · 20</span>
    <span class="fx-sss__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">theta <b data-angle>0°</b></span>
  </div>

  <div class="fx-sss__arcs pointer-events-none absolute left-1/2 top-7 z-[2] h-[190px] w-[min(70%,420px)]" aria-hidden="true">
    <span></span><span></span><span></span>
  </div>

  <svg class="fx-sss__cord pointer-events-none absolute inset-0 z-[3] size-full overflow-visible" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="-320" x2="330" y2="190"></line>
    <circle data-cord-dot cx="330" cy="190" r="3.4"></circle>
  </svg>

  <span class="fx-sss__shadow pointer-events-none absolute left-0 top-0 z-[1] rounded-[30%]" data-shadow aria-hidden="true"></span>

  <div class="fx-sss__rig pointer-events-none absolute left-0 top-0 z-[5]" data-rig aria-hidden="true">
    <div class="fx-sss__tile absolute inset-0 rounded-[29%]" data-tile>
      <span class="fx-sss__grommet absolute left-1/2 top-[-8%] z-[3] aspect-square w-[21%] -translate-x-1/2 rounded-full"></span>
      <span class="fx-sss__gloss pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"></span>
      <svg class="fx-sss__mark absolute inset-[22%] z-[1] size-[56%]" viewBox="0 0 100 100" fill="none">
        <path d="M34 32l16 36 16-36M50 68v-8" stroke="#C6FF3D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    </div>
  </div>

  <div class="fx-sss__panel absolute inset-x-3.5 bottom-6 z-[8] grid gap-2 rounded-[18px] px-3 py-3" data-panel>
    <div class="fx-sss__stats flex flex-wrap items-baseline gap-4">
      <div class="flex items-baseline gap-1.5"><span class="font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.16em]">SPEED</span><b class="font-[Commit_Mono,ui-monospace,monospace] text-[11px]" data-speed>1.00×</b></div>
      <div class="flex items-baseline gap-1.5"><span class="font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.16em]">PERIOD</span><b class="font-[Commit_Mono,ui-monospace,monospace] text-[11px]" data-period>3.40s</b></div>
      <div class="flex items-baseline gap-1.5"><span class="font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.16em]">AMPLITUDE</span><b class="font-[Commit_Mono,ui-monospace,monospace] text-[11px]" data-amp>±30°</b></div>
    </div>
    <div class="fx-sss__control flex items-center gap-2">
      <button class="fx-sss__step grid size-[30px] flex-none cursor-pointer place-items-center rounded-full border text-[15px] font-bold" type="button" data-step="-1" aria-label="Slower">−</button>
      <div class="fx-sss__slider-wrap relative min-w-0 flex-1 py-1">
        <input class="fx-sss__slider block h-[22px] w-full cursor-pointer" type="range" min="0" max="3" step="0.05" value="1" data-slider aria-label="Swing speed multiplier" />
        <span class="fx-sss__ticks pointer-events-none absolute inset-x-[11px] bottom-0 flex justify-between" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
      </div>
      <button class="fx-sss__step grid size-[30px] flex-none cursor-pointer place-items-center rounded-full border text-[15px] font-bold" type="button" data-step="1" aria-label="Faster">+</button>
    </div>
    <div class="fx-sss__meta inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.12em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i><span data-state>SWINGING AT 1.00×</span></div>
  </div>

  <p class="fx-sss__hint pointer-events-none absolute inset-x-0 bottom-2 z-[6] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">PERIOD = 3.4 / SPEED · θ = AMPLITUDE · sin(2π · t / PERIOD)</p>
</div>
`;

const twCss = css;

function setup(root) {
  const slider = root.querySelector('[data-slider]');
  const svg = root.querySelector('[data-cord]');
  const line = root.querySelector('[data-cord-line]');
  const dot = root.querySelector('[data-cord-dot]');
  const shadow = root.querySelector('[data-shadow]');
  const rig = root.querySelector('[data-rig]');
  const tile = root.querySelector('[data-tile]');
  const speedEl = root.querySelector('[data-speed]');
  const periodEl = root.querySelector('[data-period]');
  const angleEl = root.querySelector('[data-angle]');
  const stateEl = root.querySelector('[data-state]');
  const ampEl = root.querySelector('[data-amp]');
  const stepBtns = Array.from(root.querySelectorAll('[data-step]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, K = { x: 0, y: 0 }, L = 1, tileSize = 96, amp = 0.5;
  let speed = 1, phase = 0.6, theta = 0, clock = 0;
  let raf = 0, last = 0, alive = true;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    tileSize = Math.max(70, Math.min(W * 0.14, 112, H * 0.24));
    K = { x: W / 2, y: -H * 0.55 };
    L = H * 0.56 - K.y;
    const room = Math.max(0.06, (W / 2 - tileSize * 0.68 - 6) / L);
    amp = Math.min(0.5, Math.asin(Math.min(0.88, room)));
    if (ampEl) ampEl.textContent = '±' + Math.round(amp * 180 / Math.PI) + '°';
    svg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    root.style.setProperty('--fx-sss-tile', tileSize.toFixed(1) + 'px');
    render();
  }

  function render() {
    const s = Math.sin(theta), c = Math.cos(theta);
    const cx = K.x + s * L, cy = K.y + c * L, half = tileSize / 2;
    const px = cx - s * tileSize * 0.56, py = cy - c * tileSize * 0.56;
    line.setAttribute('x1', K.x.toFixed(1)); line.setAttribute('y1', K.y.toFixed(1));
    line.setAttribute('x2', px.toFixed(1)); line.setAttribute('y2', py.toFixed(1));
    dot.setAttribute('cx', px.toFixed(1)); dot.setAttribute('cy', py.toFixed(1));
    const omega = speed > 0.02 ? (2 * Math.PI) / (3.4 / speed) : 0;
    const vel = Math.cos(theta) * 0.5 * omega;
    rig.style.transform = 'translate3d(' + (cx - half).toFixed(1) + 'px,' + (cy - half).toFixed(1) + 'px,0) rotate(' + theta.toFixed(4) + 'rad)';
    tile.style.transform = 'rotateX(' + (9 + Math.max(-5, Math.min(5, vel * 0.8))).toFixed(2) + 'deg) rotateY(' + Math.max(-26, Math.min(26, -theta * 28 + vel * 1.6)).toFixed(2) + 'deg)';
    shadow.style.transform = 'translate3d(' + (cx - tileSize * 0.42).toFixed(1) + 'px,' + (H * 0.6).toFixed(1) + 'px,0) rotate(' + theta.toFixed(3) + 'rad) scaleX(' + (1 - Math.min(0.3, Math.abs(s) * 0.26)).toFixed(3) + ') scaleY(' + (0.24 - Math.min(0.07, Math.abs(s) * 0.06)).toFixed(3) + ')';
    shadow.style.opacity = (0.34 - Math.min(0.13, Math.abs(s) * 0.15)).toFixed(3);
    angleEl.textContent = (theta >= 0 ? '+' : '−') + Math.abs(Math.round(theta * 180 / Math.PI)) + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    if (speed > 0.02) {
      phase += dt * ((2 * Math.PI) / (3.4 / speed));
      theta = amp * Math.sin(phase);
    }
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function setSpeed(value) {
    speed = Math.max(0, Math.min(3, Math.round(value * 100) / 100));
    slider.value = String(speed);
    const pct = (speed / 3) * 100;
    slider.style.setProperty('--fill', pct.toFixed(1) + '%');
    speedEl.textContent = speed.toFixed(2) + '×';
    periodEl.textContent = speed > 0.02 ? (3.4 / speed).toFixed(2) + 's' : 'frozen';
    stateEl.textContent = speed > 0.02 ? 'SWINGING AT ' + speed.toFixed(2) + '×' : 'FROZEN MID-AIR';
    if (reduce) {
      theta = amp * Math.sin(phase);
      render();
    } else start();
  }

  slider.addEventListener('input', () => setSpeed(Number(slider.value)));
  stepBtns.forEach((btn) => btn.addEventListener('click', () => setSpeed(speed + Number(btn.dataset.step) * 0.25)));

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  measure();
  setSpeed(1);
  if (reduce) { theta = amp * Math.sin(phase); render(); }

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sss',
  componentName: 'LiveSwingSpeedSlider'
});

export const mount = component.mount;
export const code = component.code;
export default component;
