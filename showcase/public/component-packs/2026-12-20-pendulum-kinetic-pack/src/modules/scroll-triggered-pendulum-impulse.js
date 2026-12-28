import { define } from '../_kit.js';

/* 23 — Scroll-triggered pendulum impulse
   A scrollable brief panel sits beside a pendulum. Every scroll tick inside
   the panel converts to an angular impulse on the medallion — flick the panel
   and the pendulum whips, with spring physics settling it back. Send pulse
   fires one directly; Reset zeroes the counter. */

export const meta = {
  slug: 'scroll-triggered-pendulum-impulse',
  name: 'Scroll-triggered pendulum impulse',
  group: 'Hero & Nav Micro-Interactions',
  blurb: 'A scrollable brief panel sits beside a hanging medallion. Each scroll tick inside the panel becomes an angular impulse, so flicking through the brief whips the pendulum while spring physics settles it. A Send pulse button fires one directly.',
  hint: 'scroll inside the brief panel · Send pulse · Reset · panel is focusable for arrow-key scroll'
};

const html = `
<div class="fx-spi__inner" data-root>
  <div class="fx-spi__bg" aria-hidden="true"></div>
  <span class="fx-spi__ghost" aria-hidden="true">IMPULSE</span>

  <div class="fx-spi__top">
    <span class="fx-spi__tag"><i aria-hidden="true"></i>SCROLL IMPULSE · 23</span>
    <span class="fx-spi__read">SCROLL <b data-progress>0%</b> · PULSES <b data-impulses>0</b> · θ <b data-angle>0°</b></span>
  </div>

  <div class="fx-spi__panel" data-panel tabindex="0" role="region" aria-label="Scrollable project brief — scrolling nudges the pendulum">
    <div class="fx-spi__bar" aria-hidden="true"><i data-bar></i></div>
    <section class="fx-spi__sec"><span>01</span><strong>The ask</strong><p>One landing page that moves like the product feels. Scroll this brief — every flick feeds the pendulum.</p></section>
    <section class="fx-spi__sec"><span>02</span><strong>The swing</strong><p>Motion is physics first: a real angle, a real velocity, and damping that settles instead of stopping dead.</p></section>
    <section class="fx-spi__sec"><span>03</span><strong>The ship</strong><p>Copy-ready HTML, Tailwind and React. Keep scrolling — the medallion remembers every impulse.</p></section>
    <section class="fx-spi__sec"><span>04</span><strong>Keep going</strong><p>Scroll back up to reverse the whip. The scroll bar on the left tracks how far through the brief you are.</p></section>
  </div>

  <div class="fx-spi__stage" aria-hidden="true">
    <div class="fx-spi__rail"></div>
    <svg class="fx-spi__cord" data-cord viewBox="0 0 660 432" preserveAspectRatio="none">
      <line data-cord-line x1="460" y1="72" x2="460" y2="240"></line>
      <circle data-cord-dot cx="460" cy="240" r="3.2"></circle>
    </svg>
    <span class="fx-spi__shadow" data-shadow></span>
    <div class="fx-spi__rig" data-rig>
      <div class="fx-spi__tile" data-tile>
        <span class="fx-spi__grommet"></span>
        <span class="fx-spi__gloss"></span>
        <svg class="fx-spi__mark" viewBox="0 0 100 100" fill="none">
          <path d="M24 50h30M42 36l14 14-14 14M62 36l14 14-14 14" stroke="#C6FF3D" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
      </div>
    </div>
  </div>

  <div class="fx-spi__bottom">
    <div class="fx-spi__state"><i aria-hidden="true"></i><span data-state>IDLE · SCROLL TO NUDGE</span></div>
    <div class="fx-spi__actions">
      <button class="fx-spi__btn" type="button" data-pulse>Send pulse</button>
      <button class="fx-spi__btn fx-spi__btn--ghost" type="button" data-reset>Reset</button>
    </div>
  </div>
  <p class="fx-spi__hint">IMPULSE = clamp(Δscroll × 0.045, ±2.2) · k = 7 · DAMPING 1.05</p>
</div>
`;

const css = `
.fx-spi{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0C10;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-spi,.fx-spi *,.fx-spi *::before,.fx-spi *::after{box-sizing:border-box}
.fx-spi__inner{position:absolute;inset:0;overflow:hidden}
.fx-spi__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(64% 66% at 74% 54%,rgba(198,255,61,.16),transparent 62%),linear-gradient(180deg,#11141B 0%,#08090C 100%)}
.fx-spi__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:radial-gradient(rgba(248,250,252,.12) 1px,transparent 1.2px);background-size:26px 26px;
  mask-image:radial-gradient(72% 72% at 50% 50%,#000,transparent 86%);-webkit-mask-image:radial-gradient(72% 72% at 50% 50%,#000,transparent 86%)}
.fx-spi__ghost{position:absolute;right:2%;top:52%;transform:translateY(-50%);font-size:clamp(50px,13cqw,120px);font-weight:700;letter-spacing:-.07em;
  color:rgba(248,250,252,.032);white-space:nowrap;pointer-events:none}

.fx-spi__top{position:absolute;left:16px;right:16px;top:14px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-spi__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-spi__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-spi__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-spi__read b{color:#C6FF3D}

.fx-spi__panel{position:absolute;left:4%;top:50px;bottom:34px;width:45%;z-index:6;overflow-y:auto;overscroll-behavior:contain;border-radius:18px;
  padding:14px 12px 12px 16px;display:flex;flex-direction:column;gap:10px;
  background:linear-gradient(180deg,rgba(22,26,36,.94),rgba(12,15,22,.96));border:1px solid rgba(248,250,252,.14);
  box-shadow:0 18px 36px rgba(0,0,0,.46),inset 0 1px 0 rgba(255,255,255,.08);scrollbar-width:thin;scrollbar-color:rgba(198,255,61,.5) transparent;outline:none}
.fx-spi__panel:focus-visible{box-shadow:0 0 0 2px #38BDF8,0 18px 36px rgba(0,0,0,.46),inset 0 1px 0 rgba(255,255,255,.08)}
.fx-spi__panel::-webkit-scrollbar{width:4px}
.fx-spi__panel::-webkit-scrollbar-thumb{background:rgba(198,255,61,.45);border-radius:4px}
.fx-spi__bar{position:sticky;top:-2px;z-index:2;height:3px;border-radius:3px;background:rgba(248,250,252,.12);overflow:hidden;flex:none}
.fx-spi__bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#C6FF3D,#38BDF8);border-radius:3px;transition:width .12s linear}
.fx-spi__sec{flex:none;min-height:96px;display:flex;flex-direction:column;gap:3px;padding:8px 0;border-bottom:1px dashed rgba(248,250,252,.12)}
.fx-spi__sec:last-child{border-bottom:0}
.fx-spi__sec span{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.18em;color:#C6FF3D}
.fx-spi__sec strong{font-size:clamp(13px,3cqw,16px);font-weight:600;letter-spacing:-.025em;color:#F8FAFC}
.fx-spi__sec p{margin:0;font-size:clamp(8.5px,2.1cqw,10.5px);line-height:1.55;color:#A8B3C5}

.fx-spi__stage{position:absolute;right:4%;top:50px;bottom:34px;width:43%;z-index:4;pointer-events:none}
.fx-spi__rail{position:absolute;left:50%;top:0;width:84px;height:7px;margin-left:-42px;border-radius:4px;
  background:linear-gradient(180deg,#5B6472,#232830 60%,#0E1116);box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 5px 10px rgba(0,0,0,.5)}
.fx-spi__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:2}
.fx-spi__cord line{stroke:#C6FF3D;stroke-width:2.2px;stroke-linecap:round}
.fx-spi__cord circle{fill:#C6FF3D}
.fx-spi__shadow{position:absolute;left:0;top:0;width:var(--fx-spi-tile);height:var(--fx-spi-tile);border-radius:30%;background:#000;filter:blur(12px);opacity:.4;z-index:1;will-change:transform,opacity}
.fx-spi__rig{position:absolute;left:0;top:0;width:var(--fx-spi-tile);height:var(--fx-spi-tile);z-index:4;will-change:transform}
.fx-spi__tile{position:absolute;inset:0;border-radius:29%;transform-style:preserve-3d;will-change:transform;
  background:radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.34),transparent 42%),linear-gradient(156deg,#3B4A18 0%,#1B2309 46%,#080B02 100%);
  border:1px solid rgba(255,255,255,.28);
  box-shadow:inset 0 2px 1px rgba(255,255,255,.44),inset 0 -9px 16px rgba(0,0,0,.62),0 16px 26px rgba(0,0,0,.46)}
.fx-spi__tile::before{content:"";position:absolute;inset:7%;border-radius:26%;border:1px solid rgba(255,255,255,.13)}
.fx-spi__grommet{position:absolute;left:50%;top:-8%;width:21%;height:21%;transform:translateX(-50%);border-radius:50%;z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);box-shadow:inset 0 0 0 26% #0B0D10,0 2px 5px rgba(0,0,0,.55)}
.fx-spi__gloss{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;
  background:radial-gradient(66% 46% at 26% 15%,rgba(255,255,255,.6),rgba(255,255,255,.1) 44%,transparent 70%);mix-blend-mode:screen}
.fx-spi__mark{position:absolute;inset:22%;width:56%;height:56%;z-index:1}

.fx-spi__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-spi__state{display:inline-flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#8B94A6}
.fx-spi__state i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-spi__actions{display:flex;align-items:center;gap:6px}
.fx-spi__btn{appearance:none;border:1px solid #C6FF3D;background:#C6FF3D;color:#0F1400;cursor:pointer;padding:7px 12px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.04em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,box-shadow .25s}
.fx-spi__btn:hover{transform:translateY(-2px);background:#F8FAFC;border-color:#F8FAFC;box-shadow:0 8px 18px rgba(198,255,61,.25)}
.fx-spi__btn:active{transform:scale(.95)}
.fx-spi__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-spi__btn--ghost{background:rgba(248,250,252,.06);border-color:rgba(248,250,252,.26);color:#D5DBE6}
.fx-spi__btn--ghost:hover{background:#F8FAFC;color:#0B0E13}
.fx-spi__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@container (max-width:420px){
  .fx-spi__read{display:none}
  .fx-spi__panel{left:3%;width:47%;top:44px;bottom:28px;padding:10px 8px 8px 11px;gap:7px}
  .fx-spi__sec{min-height:84px;padding:6px 0}
  .fx-spi__sec p{font-size:8px}
  .fx-spi__stage{right:3%;width:44%;top:44px;bottom:28px}
  .fx-spi__bottom{bottom:24px}
  .fx-spi__btn{padding:6px 9px;font-size:7.5px}
  .fx-spi__state{font-size:6.5px}
  .fx-spi__top{left:11px;right:11px;top:11px}
  .fx-spi__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-spi__btn,.fx-spi__bar i{transition:none !important}
}
`;

const twHtml = `
<div class="fx-spi__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-spi__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <span class="fx-spi__ghost pointer-events-none absolute right-[2%] top-[52%] -translate-y-1/2 font-bold" aria-hidden="true">IMPULSE</span>

  <div class="fx-spi__top pointer-events-none absolute inset-x-4 top-3.5 z-[9] flex items-center justify-between gap-2">
    <span class="fx-spi__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>SCROLL IMPULSE · 23</span>
    <span class="fx-spi__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">SCROLL <b data-progress>0%</b> · PULSES <b data-impulses>0</b> · θ <b data-angle>0°</b></span>
  </div>

  <div class="fx-spi__panel absolute bottom-[34px] left-[4%] top-[50px] z-[6] flex w-[45%] flex-col gap-2.5 overflow-y-auto rounded-[18px] pb-3 pl-4 pr-3 pt-3.5" data-panel tabindex="0" role="region" aria-label="Scrollable project brief — scrolling nudges the pendulum">
    <div class="fx-spi__bar sticky -top-0.5 z-[2] h-[3px] flex-none overflow-hidden rounded" aria-hidden="true"><i class="block h-full w-0 rounded" data-bar></i></div>
    <section class="fx-spi__sec flex min-h-24 flex-none flex-col gap-1 border-b border-dashed py-2"><span class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.18em]">01</span><strong class="font-semibold">The ask</strong><p class="m-0 leading-relaxed">One landing page that moves like the product feels. Scroll this brief — every flick feeds the pendulum.</p></section>
    <section class="fx-spi__sec flex min-h-24 flex-none flex-col gap-1 border-b border-dashed py-2"><span class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.18em]">02</span><strong class="font-semibold">The swing</strong><p class="m-0 leading-relaxed">Motion is physics first: a real angle, a real velocity, and damping that settles instead of stopping dead.</p></section>
    <section class="fx-spi__sec flex min-h-24 flex-none flex-col gap-1 border-b border-dashed py-2"><span class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.18em]">03</span><strong class="font-semibold">The ship</strong><p class="m-0 leading-relaxed">Copy-ready HTML, Tailwind and React. Keep scrolling — the medallion remembers every impulse.</p></section>
    <section class="fx-spi__sec flex min-h-24 flex-none flex-col gap-1 py-2"><span class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.18em]">04</span><strong class="font-semibold">Keep going</strong><p class="m-0 leading-relaxed">Scroll back up to reverse the whip. The scroll bar on the left tracks how far through the brief you are.</p></section>
  </div>

  <div class="fx-spi__stage pointer-events-none absolute bottom-[34px] right-[4%] top-[50px] z-[4] w-[43%]" aria-hidden="true">
    <div class="fx-spi__rail absolute left-1/2 top-0 -ml-[42px] h-[7px] w-[84px] rounded"></div>
    <svg class="fx-spi__cord absolute inset-0 z-[2] size-full overflow-visible" data-cord viewBox="0 0 660 432" preserveAspectRatio="none">
      <line data-cord-line x1="460" y1="72" x2="460" y2="240"></line>
      <circle data-cord-dot cx="460" cy="240" r="3.2"></circle>
    </svg>
    <span class="fx-spi__shadow absolute left-0 top-0 z-[1] rounded-[30%]" data-shadow></span>
    <div class="fx-spi__rig absolute left-0 top-0 z-[4]" data-rig>
      <div class="fx-spi__tile absolute inset-0 rounded-[29%]" data-tile>
        <span class="fx-spi__grommet absolute left-1/2 top-[-8%] z-[3] aspect-square w-[21%] -translate-x-1/2 rounded-full"></span>
        <span class="fx-spi__gloss pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"></span>
        <svg class="fx-spi__mark absolute inset-[22%] z-[1] size-[56%]" viewBox="0 0 100 100" fill="none">
          <path d="M24 50h30M42 36l14 14-14 14M62 36l14 14-14 14" stroke="#C6FF3D" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></path>
        </svg>
      </div>
    </div>
  </div>

  <div class="fx-spi__bottom absolute inset-x-3.5 bottom-6 z-[9] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-spi__state inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i><span data-state>IDLE · SCROLL TO NUDGE</span></div>
    <div class="fx-spi__actions flex items-center gap-1.5">
      <button class="fx-spi__btn cursor-pointer rounded-full border border-[#C6FF3D] bg-[#C6FF3D] px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold text-[#0F1400]" type="button" data-pulse>Send pulse</button>
      <button class="fx-spi__btn fx-spi__btn--ghost cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-reset>Reset</button>
    </div>
  </div>
  <p class="fx-spi__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">IMPULSE = clamp(Δscroll × 0.045, ±2.2) · k = 7 · DAMPING 1.05</p>
</div>
`;

const twCss = css;

function setup(root) {
  const panel = root.querySelector('[data-panel]');
  const bar = root.querySelector('[data-bar]');
  const stage = root.querySelector('.fx-spi__stage');
  const cordSvg = root.querySelector('[data-cord]');
  const line = root.querySelector('[data-cord-line]');
  const dot = root.querySelector('[data-cord-dot]');
  const shadow = root.querySelector('[data-shadow]');
  const rig = root.querySelector('[data-rig]');
  const tile = root.querySelector('[data-tile]');
  const progressEl = root.querySelector('[data-progress]');
  const impulsesEl = root.querySelector('[data-impulses]');
  const angleEl = root.querySelector('[data-angle]');
  const stateEl = root.querySelector('[data-state]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, K = { x: 0, y: 0 }, L = 160, tileSize = 80;
  let disp = 0, velDisp = 0, rest = 0, clock = 0, impulses = 0, lastTop = 0, scrollProgress = 0;
  let raf = 0, last = 0, alive = true;

  function measure() {
    const r = stage.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    tileSize = Math.max(60, Math.min(W * 0.34, H * 0.24, 96));
    K = { x: W / 2, y: 26 };
    L = Math.max(90, H * 0.56 - K.y);
    cordSvg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    root.style.setProperty('--fx-spi-tile', tileSize.toFixed(1) + 'px');
    render();
  }

  function render() {
    const lim = Math.min(1.0, Math.asin(Math.min(0.9, Math.max(0.06, (W / 2 - tileSize * 0.68 - 6) / L))));
    const theta = Math.max(-lim, Math.min(lim, rest + disp));
    const s = Math.sin(theta), c = Math.cos(theta);
    const cx = K.x + s * L, cy = K.y + c * L, half = tileSize / 2;
    const px = cx - s * tileSize * 0.56, py = cy - c * tileSize * 0.56;
    line.setAttribute('x1', K.x.toFixed(1)); line.setAttribute('y1', K.y.toFixed(1));
    line.setAttribute('x2', px.toFixed(1)); line.setAttribute('y2', py.toFixed(1));
    dot.setAttribute('cx', px.toFixed(1)); dot.setAttribute('cy', py.toFixed(1));
    rig.style.transform = 'translate3d(' + (cx - half).toFixed(1) + 'px,' + (cy - half).toFixed(1) + 'px,0) rotate(' + theta.toFixed(4) + 'rad)';
    tile.style.transform = 'rotateX(' + (9 + Math.max(-5, Math.min(5, velDisp * 2.2))).toFixed(2) + 'deg) rotateY(' + Math.max(-26, Math.min(26, -theta * 28 + velDisp * 5)).toFixed(2) + 'deg)';
    shadow.style.transform = 'translate3d(' + (cx - tileSize * 0.42).toFixed(1) + 'px,' + (H * 0.82).toFixed(1) + 'px,0) rotate(' + theta.toFixed(3) + 'rad) scaleX(' + (1 - Math.min(0.3, Math.abs(s) * 0.26)).toFixed(3) + ') scaleY(' + (0.26 - Math.min(0.08, Math.abs(s) * 0.06)).toFixed(3) + ')';
    shadow.style.opacity = (0.38 - Math.min(0.15, Math.abs(s) * 0.16)).toFixed(3);
    angleEl.textContent = (theta >= 0 ? '+' : '−') + Math.abs(Math.round(theta * 180 / Math.PI)) + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    rest = 0.1 * Math.sin((clock * 2 * Math.PI) / 4.2);
    velDisp += (-7 * disp - 1.05 * velDisp) * dt;
    disp += velDisp * dt;
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function impulse(amount, count) {
    if (count) {
      impulses += 1;
      impulsesEl.textContent = String(impulses);
    }
    stateEl.textContent = 'IMPULSED · ' + (amount > 0 ? 'PUSH' : 'PULL');
    if (reduce) {
      disp = Math.max(-0.95, Math.min(0.95, disp + amount * 0.3));
      rest = 0;
      render();
      return;
    }
    velDisp += amount;
    start();
  }

  function onScroll() {
    const top = panel.scrollTop;
    const max = Math.max(1, panel.scrollHeight - panel.clientHeight);
    const delta = top - lastTop;
    lastTop = top;
    scrollProgress = Math.max(0, Math.min(1, top / max));
    bar.style.width = (scrollProgress * 100).toFixed(1) + '%';
    progressEl.textContent = Math.round(scrollProgress * 100) + '%';
    if (Math.abs(delta) > 1.5) {
      const amount = Math.max(-2.2, Math.min(2.2, delta * 0.045));
      impulse(amount, true);
    }
  }

  function sendPulse() {
    impulse(2.6, true);
  }

  function reset() {
    disp = 0; velDisp = 0; rest = 0; impulses = 0; lastTop = 0;
    panel.scrollTop = 0;
    bar.style.width = '0%';
    progressEl.textContent = '0%';
    impulsesEl.textContent = '0';
    stateEl.textContent = 'IDLE · SCROLL TO NUDGE';
    render();
    if (!reduce) start();
  }

  panel.addEventListener('scroll', onScroll, { passive: true });
  root.querySelector('[data-pulse]').addEventListener('click', sendPulse);
  root.querySelector('[data-reset]').addEventListener('click', reset);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  measure();
  if (reduce) { rest = 0.2; render(); } else start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    panel.removeEventListener('scroll', onScroll);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-spi',
  componentName: 'ScrollPendulumImpulse'
});

export const mount = component.mount;
export const code = component.code;
export default component;
