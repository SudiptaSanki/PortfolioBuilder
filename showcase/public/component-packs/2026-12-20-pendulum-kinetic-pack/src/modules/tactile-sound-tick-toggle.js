import { define } from '../_kit.js';

/* 24 — Tactile sound-tick toggle
   A medallion swings across a ratchet arc; every time it crosses centre a
   tooth lights and the tick counter increments. Flip the SOUND switch and a
   tiny Web Audio click (oscillator + exponential decay, no assets) joins each
   tooth — one user gesture, then silence until you ask for it. */

export const meta = {
  slug: 'tactile-sound-tick-toggle',
  name: 'Tactile sound-tick toggle',
  group: 'Hero & Nav Micro-Interactions',
  blurb: 'A medallion swings across a ratchet arc and every centre-crossing lights a tooth and increments the tick counter. Flip the SOUND switch and a tiny synthesised Web Audio click joins each tooth — created only after your click, muted by default.',
  hint: 'toggle SOUND on for the Web Audio tick · Reset ticks · the ratchet ticks visually either way'
};

const html = `
<div class="fx-stt__inner" data-root>
  <div class="fx-stt__bg" aria-hidden="true"></div>
  <span class="fx-stt__ghost" aria-hidden="true">RATCHET</span>

  <div class="fx-stt__top">
    <span class="fx-stt__tag"><i aria-hidden="true"></i>SOUND TICK · 24</span>
    <span class="fx-stt__read">TICKS <b data-ticks>0</b> · SOUND <b data-sound-read>OFF</b></span>
  </div>

  <div class="fx-stt__count" aria-hidden="true">
    <b data-count>00</b><span>TICKS</span>
  </div>

  <svg class="fx-stt__arc" data-arc viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <path data-arc-path d="M120 260 A210 210 0 0 0 540 260" fill="none"></path>
    <g data-teeth></g>
  </svg>
  <div class="fx-stt__flash" data-flash aria-hidden="true"></div>

  <svg class="fx-stt__cord" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="-340" x2="330" y2="180"></line>
    <circle data-cord-dot cx="330" cy="180" r="3.4"></circle>
  </svg>

  <span class="fx-stt__shadow" data-shadow aria-hidden="true"></span>

  <div class="fx-stt__rig" data-rig aria-hidden="true">
    <div class="fx-stt__tile" data-tile>
      <span class="fx-stt__grommet"></span>
      <span class="fx-stt__gloss"></span>
      <svg class="fx-stt__mark" viewBox="0 0 100 100" fill="none">
        <path d="M30 66V34l20 16 20-16v32" stroke="#C6FF3D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    </div>
  </div>

  <div class="fx-stt__bottom">
    <button class="fx-stt__switch" type="button" role="switch" aria-checked="false" data-switch aria-label="Sound tick">
      <span class="fx-stt__track" aria-hidden="true"><i class="fx-stt__knob"></i></span>
      <span class="fx-stt__switch-label">SOUND</span>
      <span class="fx-stt__switch-state" data-switch-state>OFF</span>
    </button>
    <div class="fx-stt__meta">
      <span class="fx-stt__state"><i aria-hidden="true"></i><span data-state>SWINGING</span></span>
      <button class="fx-stt__btn" type="button" data-reset>Reset ticks</button>
    </div>
  </div>
  <p class="fx-stt__hint">OSC 1320→520 Hz · 60 ms DECAY · AUDIOCONTEXT CREATED ON FIRST TOGGLE</p>
</div>
`;

const css = `
.fx-stt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0C10;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-stt,.fx-stt *,.fx-stt *::before,.fx-stt *::after{box-sizing:border-box}
.fx-stt__inner{position:absolute;inset:0;overflow:hidden}
.fx-stt__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 66% at 50% 62%,rgba(198,255,61,.15),transparent 62%),radial-gradient(46% 42% at 86% 12%,rgba(56,189,248,.12),transparent 64%),linear-gradient(180deg,#12151C 0%,#08090C 100%)}
.fx-stt__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:radial-gradient(rgba(248,250,252,.12) 1px,transparent 1.2px);background-size:26px 26px;
  mask-image:radial-gradient(72% 72% at 50% 54%,#000,transparent 86%);-webkit-mask-image:radial-gradient(72% 72% at 50% 54%,#000,transparent 86%)}
.fx-stt__ghost{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);font-size:clamp(60px,19cqw,150px);font-weight:700;letter-spacing:-.07em;
  color:rgba(248,250,252,.032);white-space:nowrap;pointer-events:none}

.fx-stt__top{position:absolute;left:16px;right:16px;top:14px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-stt__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-stt__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-stt__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-stt__read b{color:#C6FF3D}

.fx-stt__count{position:absolute;left:18px;top:52px;z-index:5;display:flex;flex-direction:column;line-height:.9;pointer-events:none}
.fx-stt__count b{font-family:'Commit Mono',ui-monospace,monospace;font-size:clamp(30px,7cqw,52px);font-weight:700;letter-spacing:-.05em;color:#F8FAFC;font-variant-numeric:tabular-nums;text-shadow:0 4px 14px rgba(0,0,0,.5)}
.fx-stt__count span{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.22em;color:#C6FF3D;margin-top:4px}
.fx-stt.is-tick .fx-stt__count b{animation:fx-stt-num .36s cubic-bezier(.2,1.4,.4,1)}

.fx-stt__arc{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:3;pointer-events:none}
.fx-stt__arc path{stroke:rgba(248,250,252,.22);stroke-width:2px;stroke-dasharray:2 7;stroke-linecap:round}
.fx-stt__arc line{stroke:rgba(248,250,252,.3);stroke-width:2.4px;stroke-linecap:round;transition:stroke .16s,stroke-width .16s}
.fx-stt__arc line.is-on{stroke:#C6FF3D;stroke-width:4px;filter:drop-shadow(0 0 6px rgba(198,255,61,.8))}
.fx-stt__flash{position:absolute;left:50%;top:64%;width:130px;height:130px;margin:-65px 0 0 -65px;border-radius:50%;pointer-events:none;z-index:4;opacity:0;
  background:radial-gradient(closest-side,rgba(198,255,61,.5),transparent 72%);border:1.5px solid rgba(198,255,61,.6)}
.fx-stt.is-tick .fx-stt__flash{animation:fx-stt-ring .42s ease-out}

.fx-stt__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:5;pointer-events:none}
.fx-stt__cord line{stroke:#C6FF3D;stroke-width:2.2px;stroke-linecap:round}
.fx-stt__cord circle{fill:#C6FF3D}
.fx-stt__shadow{position:absolute;left:0;top:0;width:var(--fx-stt-tile);height:var(--fx-stt-tile);border-radius:30%;background:#000;filter:blur(12px);opacity:.38;pointer-events:none;z-index:1;will-change:transform,opacity}
.fx-stt__rig{position:absolute;left:0;top:0;width:var(--fx-stt-tile);height:var(--fx-stt-tile);z-index:6;pointer-events:none;will-change:transform}
.fx-stt__tile{position:absolute;inset:0;border-radius:29%;transform-style:preserve-3d;will-change:transform;
  background:radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.34),transparent 42%),linear-gradient(156deg,#3B4A18 0%,#1B2309 46%,#080B02 100%);
  border:1px solid rgba(255,255,255,.28);
  box-shadow:inset 0 2px 1px rgba(255,255,255,.44),inset 0 -9px 16px rgba(0,0,0,.62),0 16px 26px rgba(0,0,0,.46)}
.fx-stt__tile::before{content:"";position:absolute;inset:7%;border-radius:26%;border:1px solid rgba(255,255,255,.13)}
.fx-stt__grommet{position:absolute;left:50%;top:-8%;width:21%;height:21%;transform:translateX(-50%);border-radius:50%;z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);box-shadow:inset 0 0 0 26% #0B0D10,0 2px 5px rgba(0,0,0,.55)}
.fx-stt__gloss{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;
  background:radial-gradient(66% 46% at 26% 15%,rgba(255,255,255,.6),rgba(255,255,255,.1) 44%,transparent 70%);mix-blend-mode:screen}
.fx-stt__mark{position:absolute;inset:22%;width:56%;height:56%;z-index:1}

.fx-stt__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-stt__switch{appearance:none;display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(248,250,252,.2);background:rgba(248,250,252,.05);cursor:pointer;
  padding:6px 12px 6px 7px;border-radius:999px;color:#C9D2E0;outline:none;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;font-weight:700;
  transition:transform .32s cubic-bezier(.2,1.5,.4,1),border-color .25s,background .25s,box-shadow .28s,color .25s}
.fx-stt__switch:hover{transform:translateY(-2px);border-color:rgba(198,255,61,.62);background:rgba(198,255,61,.1);color:#F8FAFC;box-shadow:0 8px 18px rgba(0,0,0,.34),0 0 0 4px rgba(198,255,61,.1)}
.fx-stt__switch:active{transform:scale(.96)}
.fx-stt__switch:focus-visible{outline:2px solid #38BDF8;outline-offset:3px}
.fx-stt__track{position:relative;display:block;width:44px;height:24px;border-radius:999px;background:rgba(248,250,252,.14);border:1px solid rgba(248,250,252,.24);
  box-shadow:inset 0 2px 4px rgba(0,0,0,.5);transition:background .3s,border-color .3s,box-shadow .3s;flex:none}
.fx-stt__knob{position:absolute;left:2px;top:2px;width:18px;height:18px;border-radius:50%;
  background:radial-gradient(circle at 34% 30%,#FFFFFF,#D5DBE6 46%,#8B94A6 100%);box-shadow:0 2px 5px rgba(0,0,0,.5),inset 0 1px 1px rgba(255,255,255,.9);
  transition:transform .42s cubic-bezier(.2,1.55,.35,1),background .3s,box-shadow .3s}
.fx-stt__switch:hover .fx-stt__knob{transform:scale(1.12)}
.fx-stt__switch[aria-checked="true"]{border-color:rgba(198,255,61,.6);background:rgba(198,255,61,.12);color:#C6FF3D}
.fx-stt__switch[aria-checked="true"] .fx-stt__track{background:linear-gradient(120deg,#D9FF6E,#C6FF3D 60%,#9FE21C);border-color:#C6FF3D;box-shadow:inset 0 1px 2px rgba(0,0,0,.26),0 0 16px rgba(198,255,61,.36)}
.fx-stt__switch[aria-checked="true"] .fx-stt__knob{transform:translateX(20px);background:radial-gradient(circle at 34% 30%,#FFFFFF,#0F1400 62%,#0F1400 100%);box-shadow:0 2px 5px rgba(0,0,0,.5),inset 0 1px 1px rgba(255,255,255,.4)}
.fx-stt__switch[aria-checked="true"]:hover .fx-stt__knob{transform:translateX(20px) scale(1.12)}
.fx-stt__switch-state{color:#8B94A6;font-weight:700}
.fx-stt__switch[aria-checked="true"] .fx-stt__switch-state{color:#C6FF3D}

.fx-stt__meta{display:flex;align-items:center;gap:8px}
.fx-stt__state{display:inline-flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.1em;color:#8B94A6}
.fx-stt__state i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-stt__btn{appearance:none;border:1px solid rgba(248,250,252,.26);background:rgba(248,250,252,.06);color:#D5DBE6;cursor:pointer;padding:6px 10px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;font-weight:700;outline:none;transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,color .22s}
.fx-stt__btn:hover{transform:translateY(-2px);background:#F8FAFC;color:#0B0E13}
.fx-stt__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-stt__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@keyframes fx-stt-ring{0%{opacity:.9;transform:scale(.5)}100%{opacity:0;transform:scale(1.7)}}
@keyframes fx-stt-num{0%{transform:scale(1.18);color:#C6FF3D}100%{transform:none}}
@container (max-width:420px){
  .fx-stt__read{display:none}
  .fx-stt__bottom{bottom:24px;gap:6px}
  .fx-stt__btn{padding:5px 8px;font-size:7px}
  .fx-stt__state{display:none}
  .fx-stt__count{left:12px;top:44px}
  .fx-stt__top{left:11px;right:11px;top:11px}
  .fx-stt__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-stt__switch,.fx-stt__knob,.fx-stt__track,.fx-stt__btn{transition:none !important}
  .fx-stt.is-tick .fx-stt__flash,.fx-stt.is-tick .fx-stt__count b{animation:none}
}
`;

const twHtml = `
<div class="fx-stt__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-stt__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <span class="fx-stt__ghost pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 font-bold" aria-hidden="true">RATCHET</span>

  <div class="fx-stt__top pointer-events-none absolute inset-x-4 top-3.5 z-[9] flex items-center justify-between gap-2">
    <span class="fx-stt__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>SOUND TICK · 24</span>
    <span class="fx-stt__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">TICKS <b data-ticks>0</b> · SOUND <b data-sound-read>OFF</b></span>
  </div>

  <div class="fx-stt__count pointer-events-none absolute left-[18px] top-[52px] z-[5] flex flex-col leading-[0.9]" aria-hidden="true">
    <b class="font-[Commit_Mono,ui-monospace,monospace] font-bold" data-count>00</b><span class="mt-1 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.22em]">TICKS</span>
  </div>

  <svg class="fx-stt__arc pointer-events-none absolute inset-0 z-[3] size-full overflow-visible" data-arc viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <path data-arc-path d="M120 260 A210 210 0 0 0 540 260" fill="none"></path>
    <g data-teeth></g>
  </svg>
  <div class="fx-stt__flash pointer-events-none absolute left-1/2 top-[64%] z-[4] -ml-[65px] -mt-[65px] size-[130px] rounded-full" data-flash aria-hidden="true"></div>

  <svg class="fx-stt__cord pointer-events-none absolute inset-0 z-[5] size-full overflow-visible" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="-340" x2="330" y2="180"></line>
    <circle data-cord-dot cx="330" cy="180" r="3.4"></circle>
  </svg>

  <span class="fx-stt__shadow pointer-events-none absolute left-0 top-0 z-[1] rounded-[30%]" data-shadow aria-hidden="true"></span>

  <div class="fx-stt__rig pointer-events-none absolute left-0 top-0 z-[6]" data-rig aria-hidden="true">
    <div class="fx-stt__tile absolute inset-0 rounded-[29%]" data-tile>
      <span class="fx-stt__grommet absolute left-1/2 top-[-8%] z-[3] aspect-square w-[21%] -translate-x-1/2 rounded-full"></span>
      <span class="fx-stt__gloss pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"></span>
      <svg class="fx-stt__mark absolute inset-[22%] z-[1] size-[56%]" viewBox="0 0 100 100" fill="none">
        <path d="M30 66V34l20 16 20-16v32" stroke="#C6FF3D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    </div>
  </div>

  <div class="fx-stt__bottom absolute inset-x-3.5 bottom-6 z-[9] flex flex-wrap items-center justify-between gap-2">
    <button class="fx-stt__switch inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 pl-[7px] font-[Commit_Mono,ui-monospace,monospace] text-[8px] font-bold tracking-[0.08em]" type="button" role="switch" aria-checked="false" data-switch aria-label="Sound tick">
      <span class="fx-stt__track relative block h-6 w-11 flex-none rounded-full border" aria-hidden="true"><i class="fx-stt__knob absolute left-0.5 top-0.5 block size-[18px] rounded-full"></i></span>
      <span class="fx-stt__switch-label">SOUND</span>
      <span class="fx-stt__switch-state font-bold" data-switch-state>OFF</span>
    </button>
    <div class="fx-stt__meta flex items-center gap-2">
      <span class="fx-stt__state inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.1em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i><span data-state>SWINGING</span></span>
      <button class="fx-stt__btn cursor-pointer rounded-full border px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8px] font-bold" type="button" data-reset>Reset ticks</button>
    </div>
  </div>
  <p class="fx-stt__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">OSC 1320→520 Hz · 60 ms DECAY · AUDIOCONTEXT CREATED ON FIRST TOGGLE</p>
</div>
`;

const twCss = css;

function setup(root) {
  const cordSvg = root.querySelector('[data-cord]');
  const line = root.querySelector('[data-cord-line]');
  const dot = root.querySelector('[data-cord-dot]');
  const arcSvg = root.querySelector('[data-arc]');
  const arcPath = root.querySelector('[data-arc-path]');
  const teethGroup = root.querySelector('[data-teeth]');
  const flash = root.querySelector('[data-flash]');
  const shadow = root.querySelector('[data-shadow]');
  const rig = root.querySelector('[data-rig]');
  const tile = root.querySelector('[data-tile]');
  const switchBtn = root.querySelector('[data-switch]');
  const switchState = root.querySelector('[data-switch-state]');
  const ticksEl = root.querySelector('[data-ticks]');
  const countEl = root.querySelector('[data-count]');
  const soundRead = root.querySelector('[data-sound-read]');
  const stateEl = root.querySelector('[data-state]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, K = { x: 0, y: 0 }, L = 200, tileSize = 96, amp = 0.6;
  let theta = 0, vel = 0, phase = 0, prevTheta = 0, armed = false, ticks = 0, soundOn = false, audio = null;
  let teeth = [], clock = 0, raf = 0, last = 0, alive = true;
  const PERIOD = 2.6;
  const TEETH = 15;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    tileSize = Math.max(70, Math.min(W * 0.15, 112, H * 0.25));
    K = { x: W / 2, y: -H * 0.55 };
    L = H * 0.6 - K.y;
    const room = Math.max(0.06, (W / 2 - tileSize * 0.68 - 6) / L);
    amp = Math.min(0.72, Math.asin(Math.min(0.88, room)));
    cordSvg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    arcSvg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    root.style.setProperty('--fx-stt-tile', tileSize.toFixed(1) + 'px');
    buildTeeth();
    render();
  }

  function buildTeeth() {
    teethGroup.innerHTML = '';
    teeth = [];
    const ns = 'http://www.w3.org/2000/svg';
    const startA = -amp, endA = amp;
    for (let i = 0; i < TEETH; i++) {
      const a = startA + ((endA - startA) * i) / (TEETH - 1);
      const r1 = L - 9, r2 = L + 9;
      const x1 = K.x + Math.sin(a) * r1, y1 = K.y + Math.cos(a) * r1;
      const x2 = K.x + Math.sin(a) * r2, y2 = K.y + Math.cos(a) * r2;
      const el = document.createElementNS(ns, 'line');
      el.setAttribute('x1', x1.toFixed(1)); el.setAttribute('y1', y1.toFixed(1));
      el.setAttribute('x2', x2.toFixed(1)); el.setAttribute('y2', y2.toFixed(1));
      teethGroup.appendChild(el);
      teeth.push(el);
    }
    const xL = K.x + Math.sin(startA) * L, yL = K.y + Math.cos(startA) * L;
    const xR = K.x + Math.sin(endA) * L, yR = K.y + Math.cos(endA) * L;
    arcPath.setAttribute('d', 'M' + xL.toFixed(1) + ' ' + yL.toFixed(1) + ' A' + L.toFixed(1) + ' ' + L.toFixed(1) + ' 0 0 1 ' + xR.toFixed(1) + ' ' + yR.toFixed(1));
  }

  function render() {
    const s = Math.sin(theta), c = Math.cos(theta);
    const cx = K.x + s * L, cy = K.y + c * L, half = tileSize / 2;
    const px = cx - s * tileSize * 0.56, py = cy - c * tileSize * 0.56;
    line.setAttribute('x1', K.x.toFixed(1)); line.setAttribute('y1', K.y.toFixed(1));
    line.setAttribute('x2', px.toFixed(1)); line.setAttribute('y2', py.toFixed(1));
    dot.setAttribute('cx', px.toFixed(1)); dot.setAttribute('cy', py.toFixed(1));
    rig.style.transform = 'translate3d(' + (cx - half).toFixed(1) + 'px,' + (cy - half).toFixed(1) + 'px,0) rotate(' + theta.toFixed(4) + 'rad)';
    tile.style.transform = 'rotateX(9deg) rotateY(' + Math.max(-26, Math.min(26, -theta * 28 + vel * 4)).toFixed(2) + 'deg)';
    shadow.style.transform = 'translate3d(' + (cx - tileSize * 0.42).toFixed(1) + 'px,' + (H * 0.84).toFixed(1) + 'px,0) rotate(' + theta.toFixed(3) + 'rad) scaleX(' + (1 - Math.min(0.3, Math.abs(s) * 0.26)).toFixed(3) + ') scaleY(' + (0.26 - Math.min(0.08, Math.abs(s) * 0.06)).toFixed(3) + ')';
    shadow.style.opacity = (0.38 - Math.min(0.15, Math.abs(s) * 0.16)).toFixed(3);
    const idx = Math.max(0, Math.min(TEETH - 1, Math.round(((theta / amp) + 1) / 2 * (TEETH - 1))));
    teeth.forEach((t, i) => t.classList.toggle('is-on', i === idx));
  }

  function tick() {
    ticks += 1;
    ticksEl.textContent = String(ticks);
    countEl.textContent = String(ticks).padStart(2, '0');
    root.classList.remove('is-tick');
    void root.offsetWidth;
    if (!reduce) root.classList.add('is-tick');
    stateEl.textContent = soundOn ? 'TICK · CLICK' : 'TICK · MUTED';
    if (soundOn) playTick();
    flash.style.opacity = '0.9';
    window.setTimeout(() => { flash.style.opacity = ''; }, 280);
  }

  function ensureAudio() {
    if (audio) return audio;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audio = new AC();
    } catch (error) { audio = null; }
    return audio;
  }

  function playTick() {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1320, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.055);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch (error) { /* audio is optional */ }
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    phase += (dt * Math.PI * 2) / PERIOD;
    theta = amp * Math.sin(phase);
    vel = Math.cos(phase) * amp * (Math.PI * 2 / PERIOD);
    if (Math.abs(theta) > amp * 0.36) armed = true;
    if (armed && prevTheta * theta < 0) {
      armed = false;
      tick();
    }
    prevTheta = theta;
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function toggleSound() {
    soundOn = !soundOn;
    switchBtn.setAttribute('aria-checked', soundOn ? 'true' : 'false');
    switchState.textContent = soundOn ? 'ON' : 'OFF';
    soundRead.textContent = soundOn ? 'ON' : 'OFF';
    stateEl.textContent = soundOn ? 'SOUND ON' : 'SOUND MUTED';
    if (soundOn) {
      const ctx = ensureAudio();
      if (ctx) {
        try { if (ctx.state === 'suspended') ctx.resume(); } catch (error) { /* noop */ }
        // one confirmation click on enabling (user gesture)
        playTick();
      }
    }
  }

  function reset() {
    ticks = 0;
    ticksEl.textContent = '0';
    countEl.textContent = '00';
    stateEl.textContent = soundOn ? 'SOUND ON' : 'SWINGING';
    if (reduce) render();
  }

  switchBtn.addEventListener('click', toggleSound);
  root.querySelector('[data-reset]').addEventListener('click', reset);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  measure();
  if (reduce) { theta = amp * 0.6; prevTheta = theta; render(); } else start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    try { if (audio && audio.close) audio.close(); } catch (error) { /* noop */ }
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-stt',
  componentName: 'TactileSoundTickToggle'
});

export const mount = component.mount;
export const code = component.code;
export default component;
