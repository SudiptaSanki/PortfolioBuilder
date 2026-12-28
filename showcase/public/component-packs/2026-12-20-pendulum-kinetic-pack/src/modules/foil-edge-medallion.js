import { define } from '../_kit.js';

/* 17 — Foil-edge medallion
   A dark medallion ringed by a holographic foil edge. Drag it sideways to spin
   it — inertia carries the spin — and the conic foil rotates with it while the
   pointer shifts the hue. Three foil palettes (Aurora, Sunset, Glacier) swap
   the conic stops. */

export const meta = {
  slug: 'foil-edge-medallion',
  name: 'Foil-edge medallion',
  group: '3D Glossy Medallions & Tactile Tags',
  blurb: 'A dark medallion rimmed with a holographic foil edge. Drag it to spin it with inertia; the conic foil turns with the spin while pointer movement slides the hue. Aurora, Sunset and Glacier palettes swap the foil stops.',
  hint: 'drag the medallion to spin it · pointer slides the hue · three foil palettes'
};

const html = `
<div class="fx-fem__inner" data-root>
  <div class="fx-fem__bg" aria-hidden="true"></div>
  <div class="fx-fem__aura" aria-hidden="true"></div>
  <span class="fx-fem__word" aria-hidden="true">HOLO</span>

  <div class="fx-fem__top">
    <span class="fx-fem__tag"><i aria-hidden="true"></i>FOIL MEDALLION · 17</span>
    <span class="fx-fem__read"><b data-foil-read>AURORA</b> · SPIN <b data-spin>0°</b> · HUE <b data-hue>0°</b></span>
  </div>

  <div class="fx-fem__anchor" aria-hidden="true"></div>
  <svg class="fx-fem__cord" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="24" x2="330" y2="120"></line>
    <circle data-cord-dot cx="330" cy="120" r="3.2"></circle>
  </svg>

  <div class="fx-fem__stage" data-stage>
    <div class="fx-fem__float" data-float>
      <button class="fx-fem__medal" type="button" data-medal aria-label="Drag the foil-edge medallion to spin it. Arrow keys also spin it.">
        <span class="fx-fem__foil" data-foil-el aria-hidden="true"></span>
        <span class="fx-fem__rim" aria-hidden="true">
          <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
        </span>
        <span class="fx-fem__face" data-face>
          <span class="fx-fem__bevel" aria-hidden="true"></span>
          <span class="fx-fem__spec" data-spec aria-hidden="true"></span>
          <span class="fx-fem__holo" aria-hidden="true"></span>
          <span class="fx-fem__grommet" aria-hidden="true"></span>
          <svg class="fx-fem__mark" viewBox="0 0 100 100" fill="none">
            <path d="M50 22 74 38v24L50 78 26 62V38z" stroke="#F8FAFC" stroke-width="5" stroke-linejoin="round"></path>
            <path d="M50 34 63 42v16l-13 8-13-8V42z" fill="#F8FAFC"></path>
          </svg>
        </span>
      </button>
      <span class="fx-fem__cast" aria-hidden="true"></span>
    </div>
  </div>

  <div class="fx-fem__bottom">
    <div class="fx-fem__foils" role="group" aria-label="Foil palette">
      <button class="fx-fem__swatch is-on" type="button" data-foil="aurora" aria-pressed="true"><i></i>Aurora</button>
      <button class="fx-fem__swatch" type="button" data-foil="sunset" aria-pressed="false"><i></i>Sunset</button>
      <button class="fx-fem__swatch" type="button" data-foil="glacier" aria-pressed="false"><i></i>Glacier</button>
    </div>
    <button class="fx-fem__btn" type="button" data-spin-btn>Spin ↻</button>
  </div>
  <p class="fx-fem__hint">CONIC FOIL ROTATES WITH SPIN · DRAG RELEASE VELOCITY × 0.985 FRICTION</p>
</div>
`;

const css = `
.fx-fem{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0C10;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;
  --fem-a:#7EF2C6;--fem-b:#67D4FF;--fem-c:#B7A4FF;--fem-d:#FF9DCB;--fem-glow:rgba(126,242,198,.34)}
.fx-fem,.fx-fem *,.fx-fem *::before,.fx-fem *::after{box-sizing:border-box}
.fx-fem__inner{position:absolute;inset:0;overflow:hidden}
.fx-fem__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(66% 62% at 50% 50%,rgba(126,242,198,.12),transparent 62%),radial-gradient(44% 40% at 12% 14%,rgba(183,164,255,.14),transparent 64%),linear-gradient(180deg,#11141B 0%,#08090C 100%)}
.fx-fem__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:radial-gradient(rgba(248,250,252,.12) 1px,transparent 1.2px);background-size:26px 26px;
  mask-image:radial-gradient(70% 70% at 50% 52%,#000,transparent 84%);-webkit-mask-image:radial-gradient(70% 70% at 50% 52%,#000,transparent 84%)}
.fx-fem__aura{position:absolute;left:50%;top:50%;width:420px;height:420px;margin:-210px 0 0 -210px;border-radius:50%;pointer-events:none;filter:blur(48px);
  background:radial-gradient(closest-side,var(--fem-glow),transparent 74%);transition:background .5s}
.fx-fem__word{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:clamp(80px,26cqw,200px);font-weight:700;letter-spacing:-.07em;
  color:rgba(248,250,252,.032);white-space:nowrap;pointer-events:none}

.fx-fem[data-foil="sunset"]{--fem-a:#FFD166;--fem-b:#FF8A5B;--fem-c:#FF4F9A;--fem-d:#FFB86B;--fem-glow:rgba(255,138,91,.3)}
.fx-fem[data-foil="glacier"]{--fem-a:#E0F2FE;--fem-b:#7DD3FC;--fem-c:#818CF8;--fem-d:#5EEAD4;--fem-glow:rgba(125,211,252,.3)}

.fx-fem__top{position:absolute;left:16px;right:16px;top:14px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-fem__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#7EF2C6;
  border:1px solid rgba(126,242,198,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-fem__tag i{width:5px;height:5px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 9px #7EF2C6}
.fx-fem__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-fem__read b{color:#7EF2C6}

.fx-fem__anchor{position:absolute;left:50%;top:24px;width:14px;height:14px;margin-left:-7px;border-radius:50%;z-index:4;
  background:conic-gradient(from 200deg,#F8FAFC,#7C8798 30%,#F8FAFC 52%,#4B5563 76%,#F8FAFC);box-shadow:inset 0 0 0 3px #0C0F14,0 2px 5px rgba(0,0,0,.6)}
.fx-fem__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:3;pointer-events:none}
.fx-fem__cord line{stroke:#F8FAFC;stroke-width:2px;stroke-linecap:round;opacity:.8}
.fx-fem__cord circle{fill:#F8FAFC}

.fx-fem__stage{position:absolute;left:0;right:0;top:46px;bottom:62px;z-index:6;display:grid;place-items:center;perspective:900px}
.fx-fem__float{position:relative;width:clamp(124px,31cqw,184px);height:clamp(124px,31cqw,184px);transform-style:preserve-3d}
.fx-fem__medal{position:relative;display:block;width:100%;height:100%;padding:0;border:0;border-radius:50%;background:transparent;cursor:grab;outline:none;touch-action:none;
  transform-style:preserve-3d;perspective:700px}
.fx-fem__medal:active{cursor:grabbing}
.fx-fem__foil{position:absolute;inset:-7%;border-radius:50%;pointer-events:none;filter:blur(7px);opacity:.85;
  background:conic-gradient(from var(--fem-from,0deg),var(--fem-a),var(--fem-b),var(--fem-c),var(--fem-d),var(--fem-a));transition:opacity .3s}
.fx-fem__rim{position:absolute;inset:0;border-radius:50%;pointer-events:none;overflow:hidden;
  background:conic-gradient(from var(--fem-from,0deg),var(--fem-a) 0deg,var(--fem-b) 60deg,var(--fem-c) 124deg,var(--fem-d) 186deg,var(--fem-a) 248deg,var(--fem-b) 308deg,var(--fem-a) 360deg);
  box-shadow:0 0 0 1px rgba(255,255,255,.5),0 20px 36px rgba(0,0,0,.5);transition:background .4s}
.fx-fem__rim i{position:absolute;left:50%;top:0;width:2px;height:50%;transform-origin:50% 100%;background:linear-gradient(180deg,rgba(255,255,255,.9),transparent);
  opacity:.55;border-radius:2px}
.fx-fem__rim i:nth-child(1){transform:rotate(0deg)}
.fx-fem__rim i:nth-child(2){transform:rotate(45deg)}
.fx-fem__rim i:nth-child(3){transform:rotate(90deg)}
.fx-fem__rim i:nth-child(4){transform:rotate(135deg)}
.fx-fem__rim i:nth-child(5){transform:rotate(180deg)}
.fx-fem__rim i:nth-child(6){transform:rotate(225deg)}
.fx-fem__rim i:nth-child(7){transform:rotate(270deg)}
.fx-fem__rim i:nth-child(8){transform:rotate(315deg)}
.fx-fem__face{position:absolute;inset:7.5%;border-radius:50%;overflow:hidden;display:grid;place-items:center;will-change:transform;
  background:radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.3),transparent 42%),linear-gradient(156deg,#2A3442 0%,#141A22 48%,#06080B 100%);
  border:1px solid rgba(255,255,255,.24);
  box-shadow:inset 0 2px 1px rgba(255,255,255,.36),inset 0 -12px 18px rgba(0,0,0,.6),0 8px 16px rgba(0,0,0,.5);
  transition:box-shadow .35s,filter .3s}
.fx-fem__bevel{position:absolute;inset:5%;border-radius:50%;border:1px solid rgba(248,250,252,.16);box-shadow:inset 1px 1px 0 rgba(255,255,255,.14),inset -2px -3px 5px rgba(0,0,0,.4)}
.fx-fem__spec{position:absolute;inset:0;border-radius:50%;pointer-events:none;
  background:radial-gradient(54% 40% at var(--sx,30%) var(--sy,18%),rgba(255,255,255,.66),rgba(255,255,255,.12) 42%,transparent 72%);mix-blend-mode:screen;transition:opacity .3s}
.fx-fem__holo{position:absolute;inset:0;border-radius:50%;pointer-events:none;opacity:.26;mix-blend-mode:color-dodge;
  background:conic-gradient(from var(--fem-from,0deg),var(--fem-a),transparent 26%,var(--fem-c) 48%,transparent 70%,var(--fem-b) 88%,var(--fem-a))}
.fx-fem__grommet{position:absolute;left:50%;top:3.5%;width:17%;height:17%;transform:translateX(-50%);border-radius:50%;z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);box-shadow:inset 0 0 0 26% #0B0D10,0 1px 3px rgba(0,0,0,.6)}
.fx-fem__mark{position:absolute;inset:26%;width:48%;height:48%;z-index:1;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}
.fx-fem__cast{position:absolute;left:50%;top:106%;width:80%;height:16%;transform:translateX(-50%);border-radius:50%;background:#000;filter:blur(14px);opacity:.5;pointer-events:none}
.fx-fem.is-hover .fx-fem__spec{opacity:1}
.fx-fem.is-hover .fx-fem__face{filter:brightness(1.14);box-shadow:inset 0 2px 1px rgba(255,255,255,.5),inset 0 -12px 18px rgba(0,0,0,.6),0 8px 16px rgba(0,0,0,.5),0 0 0 3px rgba(248,250,252,.36)}
.fx-fem.is-hover .fx-fem__foil{opacity:1}
.fx-fem__medal:focus-visible .fx-fem__face{box-shadow:0 0 0 3px #38BDF8,0 0 0 7px rgba(56,189,248,.24),inset 0 2px 1px rgba(255,255,255,.36),0 8px 16px rgba(0,0,0,.5)}

.fx-fem__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-fem__foils{display:flex;align-items:center;gap:6px}
.fx-fem__swatch{appearance:none;display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(248,250,252,.24);background:rgba(248,250,252,.06);color:#D5DBE6;cursor:pointer;padding:6px 10px 6px 8px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.03em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,color .22s,border-color .22s,box-shadow .25s}
.fx-fem__swatch i{width:11px;height:11px;border-radius:50%;flex:none;background:conic-gradient(#7EF2C6,#67D4FF,#B7A4FF,#FF9DCB,#7EF2C6)}
.fx-fem__swatch[data-foil="sunset"] i{background:conic-gradient(#FFD166,#FF8A5B,#FF4F9A,#FFB86B,#FFD166)}
.fx-fem__swatch[data-foil="glacier"] i{background:conic-gradient(#E0F2FE,#7DD3FC,#818CF8,#5EEAD4,#E0F2FE)}
.fx-fem__swatch:hover{transform:translateY(-2px);border-color:rgba(126,242,198,.6);color:#F8FAFC;box-shadow:0 8px 16px rgba(0,0,0,.3)}
.fx-fem__swatch:active{transform:scale(.95)}
.fx-fem__swatch:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-fem__swatch.is-on,.fx-fem__swatch[aria-pressed="true"]{background:#F8FAFC;border-color:#F8FAFC;color:#0B0E13}
.fx-fem__btn{appearance:none;border:1px solid #7EF2C6;background:#7EF2C6;color:#06131B;cursor:pointer;padding:7px 12px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.05em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,box-shadow .25s}
.fx-fem__btn:hover{transform:translateY(-2px);background:#F8FAFC;border-color:#F8FAFC;box-shadow:0 8px 18px rgba(126,242,198,.26)}
.fx-fem__btn:active{transform:scale(.95)}
.fx-fem__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-fem__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@container (max-width:400px){
  .fx-fem__read{display:none}
  .fx-fem__stage{top:40px;bottom:64px}
  .fx-fem__swatch{padding:5px 8px 5px 6px;font-size:7.5px}
  .fx-fem__btn{padding:6px 9px;font-size:7.5px}
  .fx-fem__bottom{bottom:24px;gap:6px}
  .fx-fem__top{left:11px;right:11px;top:11px}
  .fx-fem__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-fem__face,.fx-fem__spec,.fx-fem__foil,.fx-fem__swatch,.fx-fem__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-fem__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-fem__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <div class="fx-fem__aura pointer-events-none absolute left-1/2 top-1/2 size-[420px] -ml-[210px] -mt-[210px] rounded-full" aria-hidden="true"></div>
  <span class="fx-fem__word pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-bold" aria-hidden="true">HOLO</span>

  <div class="fx-fem__top pointer-events-none absolute inset-x-4 top-3.5 z-[9] flex items-center justify-between gap-2">
    <span class="fx-fem__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>FOIL MEDALLION · 17</span>
    <span class="fx-fem__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]"><b data-foil-read>AURORA</b> · SPIN <b data-spin>0°</b> · HUE <b data-hue>0°</b></span>
  </div>

  <div class="fx-fem__anchor absolute left-1/2 top-6 size-3.5 -ml-[7px] rounded-full" aria-hidden="true"></div>
  <svg class="fx-fem__cord pointer-events-none absolute inset-0 z-[3] size-full overflow-visible" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="24" x2="330" y2="120"></line>
    <circle data-cord-dot cx="330" cy="120" r="3.2"></circle>
  </svg>

  <div class="fx-fem__stage absolute inset-x-0 bottom-[62px] top-[46px] z-[6] grid place-items-center" data-stage>
    <div class="fx-fem__float relative size-[clamp(124px,31cqw,184px)]" data-float>
      <button class="fx-fem__medal relative block size-full cursor-grab touch-none rounded-full border-0 bg-transparent p-0 outline-none" type="button" data-medal aria-label="Drag the foil-edge medallion to spin it. Arrow keys also spin it.">
        <span class="fx-fem__foil pointer-events-none absolute -inset-[7%] rounded-full" data-foil-el aria-hidden="true"></span>
        <span class="fx-fem__rim pointer-events-none absolute inset-0 overflow-hidden rounded-full" aria-hidden="true">
          <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
        </span>
        <span class="fx-fem__face absolute inset-[7.5%] grid place-items-center overflow-hidden rounded-full" data-face>
          <span class="fx-fem__bevel pointer-events-none absolute inset-[5%] rounded-full border" aria-hidden="true"></span>
          <span class="fx-fem__spec pointer-events-none absolute inset-0 rounded-full" data-spec aria-hidden="true"></span>
          <span class="fx-fem__holo pointer-events-none absolute inset-0 rounded-full" aria-hidden="true"></span>
          <span class="fx-fem__grommet absolute left-1/2 top-[3.5%] z-[3] aspect-square w-[17%] -translate-x-1/2 rounded-full" aria-hidden="true"></span>
          <svg class="fx-fem__mark absolute inset-[26%] z-[1] size-[48%]" viewBox="0 0 100 100" fill="none">
            <path d="M50 22 74 38v24L50 78 26 62V38z" stroke="#F8FAFC" stroke-width="5" stroke-linejoin="round"></path>
            <path d="M50 34 63 42v16l-13 8-13-8V42z" fill="#F8FAFC"></path>
          </svg>
        </span>
      </button>
      <span class="fx-fem__cast pointer-events-none absolute left-1/2 top-[106%] h-[16%] w-[80%] -translate-x-1/2 rounded-full" aria-hidden="true"></span>
    </div>
  </div>

  <div class="fx-fem__bottom absolute inset-x-3.5 bottom-6 z-[9] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-fem__foils flex items-center gap-1.5" role="group" aria-label="Foil palette">
      <button class="fx-fem__swatch is-on inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-foil="aurora" aria-pressed="true"><i class="size-[11px] flex-none rounded-full"></i>Aurora</button>
      <button class="fx-fem__swatch inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-foil="sunset" aria-pressed="false"><i class="size-[11px] flex-none rounded-full"></i>Sunset</button>
      <button class="fx-fem__swatch inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-foil="glacier" aria-pressed="false"><i class="size-[11px] flex-none rounded-full"></i>Glacier</button>
    </div>
    <button class="fx-fem__btn cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-spin-btn>Spin ↻</button>
  </div>
  <p class="fx-fem__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">CONIC FOIL ROTATES WITH SPIN · DRAG RELEASE VELOCITY × 0.985 FRICTION</p>
</div>
`;

const twCss = css;

function setup(root) {
  const svg = root.querySelector('[data-cord]');
  const line = root.querySelector('[data-cord-line]');
  const dot = root.querySelector('[data-cord-dot]');
  const medal = root.querySelector('[data-medal]');
  const face = root.querySelector('[data-face]');
  const readEl = root.querySelector('[data-foil-read]');
  const spinEl = root.querySelector('[data-spin]');
  const hueEl = root.querySelector('[data-hue]');
  const swatches = Array.from(root.querySelectorAll('[data-foil]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FOILS = ['aurora', 'sunset', 'glacier'];

  let W = 1, H = 1, K = { x: 0, y: 24 }, cx = 0, cy = 0, size = 160;
  let rot = 0, rotVel = 0, hue = 0, hueT = 0, tx = 0, ty = 0, rx = 0, ry = 0;
  let dragging = false, lastX = 0, lastT = 0, clock = 0, raf = 0, last = 0, alive = true;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    const mr = medal.getBoundingClientRect();
    const rr = root.getBoundingClientRect();
    size = Math.max(110, mr.width);
    cx = mr.left - rr.left + mr.width / 2;
    cy = mr.top - rr.top + mr.height / 2;
    K = { x: cx, y: 24 };
    svg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    render();
  }

  function render() {
    const top = cy - size / 2;
    const attachX = cx, attachY = top - size * 0.01;
    line.setAttribute('x1', K.x.toFixed(1)); line.setAttribute('y1', K.y.toFixed(1));
    line.setAttribute('x2', attachX.toFixed(1)); line.setAttribute('y2', attachY.toFixed(1));
    dot.setAttribute('cx', attachX.toFixed(1)); dot.setAttribute('cy', attachY.toFixed(1));
    const from = rot + hue * 0.8;
    root.style.setProperty('--fem-from', from.toFixed(1) + 'deg');
    face.style.transform = 'rotateX(' + (-rx).toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) rotateZ(' + (rot * 0.15).toFixed(2) + 'deg)';
    spinEl.textContent = Math.round(((rot % 360) + 360) % 360) + '°';
    hueEl.textContent = Math.round(((hue % 360) + 360) % 360) + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    if (!dragging) {
      rot += rotVel * dt;
      rotVel *= Math.pow(0.985, dt * 60);
      if (Math.abs(rotVel) < 0.01) rotVel = 0;
    }
    hue += (hueT - hue) * Math.min(1, dt * 7);
    rx += (tx - rx) * Math.min(1, dt * 8);
    ry += (ty - ry) * Math.min(1, dt * 8);
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function setFoil(name) {
    root.setAttribute('data-foil', name);
    readEl.textContent = name.toUpperCase();
    swatches.forEach((b) => {
      if (b.dataset.foil !== name) return;
      b.classList.toggle('is-on', true);
      b.setAttribute('aria-pressed', 'true');
    });
    swatches.forEach((b) => {
      if (b.dataset.foil === name) return;
      b.classList.remove('is-on');
      b.setAttribute('aria-pressed', 'false');
    });
  }

  function onDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    dragging = true;
    lastX = e.clientX; lastT = performance.now(); rotVel = 0;
    if (medal.setPointerCapture) { try { medal.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
    root.classList.add('is-grabbing');
  }
  function onMove(e) {
    const r = medal.getBoundingClientRect();
    const rel = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    hueT = (rel - 0.5) * 160;
    ty = (rel - 0.5) * 18;
    tx = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * -12;
    face.style.setProperty('--sx', (rel * 100).toFixed(1) + '%');
    face.style.setProperty('--sy', (35 + ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 30).toFixed(1) + '%');
    if (!dragging) {
      if (!reduce) start();
      return;
    }
    const now = performance.now();
    const dt = Math.max(0.008, (now - lastT) / 1000);
    const dx = e.clientX - lastX;
    const move = dx * 0.95;
    rot += move;
    rotVel = Math.max(-18, Math.min(18, (move / dt) * 0.55));
    lastX = e.clientX; lastT = now;
    if (reduce) render(); else start();
  }
  function onUp() {
    if (!dragging) return;
    dragging = false;
    root.classList.remove('is-grabbing');
    if (reduce) { render(); return; }
    start();
  }
  function onLeave() {
    tx = 0; ty = 0;
    if (!reduce) start();
  }
  function onKey(e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    rotVel = (e.key === 'ArrowLeft' ? -1 : 1) * 7;
    if (reduce) { rot += rotVel * 3; render(); } else start();
  }

  medal.addEventListener('pointerdown', onDown);
  medal.addEventListener('pointermove', onMove);
  medal.addEventListener('pointerup', onUp);
  medal.addEventListener('pointercancel', onUp);
  medal.addEventListener('pointerleave', onLeave);
  medal.addEventListener('keydown', onKey);
  medal.addEventListener('pointerenter', () => root.classList.add('is-hover'));
  medal.addEventListener('pointerleave', () => root.classList.remove('is-hover'));
  swatches.forEach((b) => b.addEventListener('click', () => setFoil(b.dataset.foil)));
  root.querySelector('[data-spin-btn]').addEventListener('click', () => {
    rotVel = 8.5;
    if (reduce) { rot += 90; render(); } else start();
  });

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  setFoil(FOILS[0]);
  measure();
  if (!reduce) start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-fem',
  componentName: 'FoilEdgeMedallion'
});

export const mount = component.mount;
export const code = component.code;
export default component;
