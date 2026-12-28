import { define } from '../_kit.js';

/* 07 — Cord-angle diagonal wipe headline
   A three-line display headline is cut in two copies by the cord's own line:
   acid-lime ground with ink type left of the cord, obsidian ground with snow
   type right of it. Drag the medallion or snap it to a preset angle — the
   headline clip follows the cord at every degree. */

export const meta = {
  slug: 'cord-angle-diagonal-wipe-headline',
  name: 'Cord-angle diagonal wipe headline',
  group: 'Kinetic Wipe & Clip-Path Reveals',
  blurb: 'A giant three-line headline exists as two colour copies split by the swinging cord\u2019s line — ink on acid lime on one side, snow on obsidian on the other. Drag the medallion or snap to a preset angle.',
  hint: 'drag the medallion · presets −28° / 0° / +28° · auto sway toggle'
};

const html = `
<div class="fx-cwh__inner" data-root>
  <div class="fx-cwh__base" aria-hidden="true"></div>
  <div class="fx-cwh__wipe" data-wipe aria-hidden="true"></div>
  <div class="fx-cwh__grid" aria-hidden="true"></div>

  <div class="fx-cwh__top">
    <span class="fx-cwh__tag"><i aria-hidden="true"></i>WIPE HEADLINE · 07</span>
    <span class="fx-cwh__read">θ <b data-angle>+0°</b> · <span data-mode>AUTO</span></span>
  </div>

  <div class="fx-cwh__copy fx-cwh__copy--a" data-copy-a aria-hidden="true">
    <span>SWING THE</span>
    <span>LINE<em>.</em></span>
    <span class="fx-cwh__small">TYPE CUTS WITH THE CORD</span>
  </div>
  <div class="fx-cwh__copy fx-cwh__copy--b" data-copy-b aria-hidden="true">
    <span>CUT THE</span>
    <span>NOISE<em>.</em></span>
    <span class="fx-cwh__small">TYPE CUTS WITH THE CORD</span>
  </div>

  <svg class="fx-cwh__cord" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="-420" x2="330" y2="240"></line>
    <circle data-cord-dot cx="330" cy="240" r="3.4"></circle>
  </svg>

  <div class="fx-cwh__rig" data-rig aria-hidden="true">
    <div class="fx-cwh__tile" data-tile>
      <span class="fx-cwh__grommet"></span>
      <span class="fx-cwh__gloss"></span>
      <svg class="fx-cwh__mark" viewBox="0 0 100 100" fill="none">
        <path d="M30 66 50 28l20 38" stroke="#C6FF3D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></path>
        <circle cx="50" cy="58" r="7" fill="#F8FAFC"></circle>
      </svg>
    </div>
  </div>

  <button class="fx-cwh__grab" type="button" data-grab aria-label="Grab the medallion and swing the diagonal wipe. Arrow keys tilt it."></button>

  <div class="fx-cwh__bottom">
    <div class="fx-cwh__presets" role="group" aria-label="Cord angle presets">
      <button class="fx-cwh__btn" type="button" data-preset="-0.49" aria-pressed="false">−28°</button>
      <button class="fx-cwh__btn" type="button" data-preset="0" aria-pressed="true">0°</button>
      <button class="fx-cwh__btn" type="button" data-preset="0.49" aria-pressed="false">+28°</button>
    </div>
    <button class="fx-cwh__btn fx-cwh__btn--ghost" type="button" data-auto aria-pressed="true">Auto · on</button>
  </div>
  <p class="fx-cwh__hint">CLIP-PATH POLYGON · SIDE = sin θ · (y − a) − cos θ · (x − a)</p>
</div>
`;

const css = `
.fx-cwh{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#C6FF3D;color:#0F1400;font-family:'Switzer','Segoe UI',system-ui,sans-serif;--fx-cwh-tile:84px;user-select:none}
.fx-cwh,.fx-cwh *,.fx-cwh *::before,.fx-cwh *::after{box-sizing:border-box}
.fx-cwh__inner{position:absolute;inset:0;overflow:hidden}
.fx-cwh__base{position:absolute;inset:0;background:radial-gradient(90% 80% at 50% 40%,rgba(255,255,255,.3),transparent 62%),radial-gradient(rgba(15,20,0,.13) 1px,transparent 1.2px);background-size:auto,24px 24px}
.fx-cwh__wipe{position:absolute;inset:0;background:#0F1400;will-change:clip-path;
  background-image:radial-gradient(90% 80% at 50% 40%,rgba(198,255,61,.12),transparent 58%),radial-gradient(rgba(198,255,61,.14) 1px,transparent 1.2px);background-size:auto,24px 24px}
.fx-cwh__grid{position:absolute;inset:0;pointer-events:none;background:radial-gradient(110% 100% at 50% 50%,transparent 56%,rgba(0,0,0,.22) 100%)}

.fx-cwh__top{position:absolute;left:16px;right:16px;top:14px;z-index:7;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-cwh__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#0F1400;
  border:1px solid rgba(15,20,0,.32);background:rgba(255,255,255,.35);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-cwh__tag i{width:5px;height:5px;border-radius:50%;background:#0F1400}
.fx-cwh__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#F8FAFC;background:rgba(15,20,0,.86);border:1px solid rgba(198,255,61,.36);padding:5px 9px;border-radius:999px;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-cwh__read b{color:#C6FF3D}

.fx-cwh__copy{position:absolute;inset:0;z-index:3;display:grid;align-content:center;justify-items:center;gap:0;text-align:center;padding:0 5% 6%;
  font-weight:700;letter-spacing:-.06em;line-height:.84;font-size:clamp(44px,12.6cqw,104px);pointer-events:none;will-change:clip-path}
.fx-cwh__copy span{display:block}
.fx-cwh__copy em{font-style:normal;color:#C6FF3D}
.fx-cwh__copy--a{color:#0F1400}
.fx-cwh__copy--a em{color:#0F1400;opacity:.4}
.fx-cwh__copy--b{color:#F8FAFC;z-index:4}
.fx-cwh__small{font-family:'Commit Mono',ui-monospace,monospace;font-weight:400;font-size:clamp(7px,1.6cqw,9px);letter-spacing:.24em;margin-top:12px;opacity:.7}
.fx-cwh__copy--a .fx-cwh__small{color:#0F1400}
.fx-cwh__copy--b .fx-cwh__small{color:#C6FF3D}

.fx-cwh__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:5;pointer-events:none}
.fx-cwh__cord line{stroke:#0F1400;stroke-width:2.4px;stroke-linecap:round}
.fx-cwh__cord circle{fill:#0F1400}

.fx-cwh__rig{position:absolute;left:0;top:0;width:var(--fx-cwh-tile);height:var(--fx-cwh-tile);z-index:6;pointer-events:none;will-change:transform}
.fx-cwh__tile{position:absolute;inset:0;border-radius:29%;transform-style:preserve-3d;will-change:transform;
  background:radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.34),transparent 42%),linear-gradient(156deg,#3B4A18 0%,#1B2309 46%,#080B02 100%);
  border:1px solid rgba(255,255,255,.28);
  box-shadow:inset 0 2px 1px rgba(255,255,255,.44),inset 0 -9px 16px rgba(0,0,0,.62),0 18px 26px rgba(15,20,0,.36);
  transition:box-shadow .3s,filter .3s}
.fx-cwh__tile::before{content:"";position:absolute;inset:7%;border-radius:26%;border:1px solid rgba(255,255,255,.13)}
.fx-cwh__grommet{position:absolute;left:50%;top:-8%;width:21%;height:21%;transform:translateX(-50%);border-radius:50%;z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);box-shadow:inset 0 0 0 26% #0B0D10,0 2px 5px rgba(0,0,0,.55)}
.fx-cwh__gloss{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;
  background:radial-gradient(66% 46% at 26% 15%,rgba(255,255,255,.62),rgba(255,255,255,.1) 44%,transparent 70%);mix-blend-mode:screen;transition:opacity .3s}
.fx-cwh__mark{position:absolute;inset:22%;width:56%;height:56%;z-index:1}
.fx-cwh.is-hover .fx-cwh__gloss{opacity:1}
.fx-cwh.is-hover .fx-cwh__tile{filter:brightness(1.15);box-shadow:inset 0 2px 1px rgba(255,255,255,.55),inset 0 -9px 16px rgba(0,0,0,.62),0 20px 30px rgba(15,20,0,.4),0 0 0 3px rgba(248,250,252,.6)}

.fx-cwh__grab{position:absolute;left:0;top:0;z-index:8;width:130px;height:130px;padding:0;border:0;border-radius:34%;
  background:transparent;cursor:grab;touch-action:none;outline:none;transition:box-shadow .25s,background .25s}
.fx-cwh__grab:hover{background:radial-gradient(closest-side,rgba(255,255,255,.24),transparent 72%);box-shadow:inset 0 0 0 2px rgba(15,20,0,.55),inset 0 0 0 7px rgba(15,20,0,.12)}
.fx-cwh__grab:active{cursor:grabbing}
.fx-cwh__grab:focus-visible{box-shadow:0 0 0 3px #38BDF8,0 0 0 6px #0F1400}

.fx-cwh__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-cwh__presets{display:flex;align-items:center;gap:6px}
.fx-cwh__btn{appearance:none;border:1px solid #0F1400;background:rgba(255,255,255,.28);color:#0F1400;cursor:pointer;padding:7px 11px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.04em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,color .22s,box-shadow .25s}
.fx-cwh__btn:hover{transform:translateY(-2px);background:#0F1400;color:#C6FF3D;box-shadow:0 8px 16px rgba(15,20,0,.28)}
.fx-cwh__btn:active{transform:scale(.95)}
.fx-cwh__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-cwh__btn[aria-pressed="true"]{background:#0F1400;color:#C6FF3D}
.fx-cwh__btn--ghost{background:rgba(15,20,0,.86);color:#F8FAFC;border-color:rgba(198,255,61,.36)}
.fx-cwh__btn--ghost:hover{background:#F8FAFC;color:#0F1400;border-color:#F8FAFC}
.fx-cwh__btn--ghost[aria-pressed="true"]{color:#C6FF3D}
.fx-cwh__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(248,250,252,.62);z-index:7;pointer-events:none}

@container (max-width:400px){
  .fx-cwh__copy{font-size:clamp(34px,12.6cqw,56px);padding-bottom:8%}
  .fx-cwh__read{display:none}
  .fx-cwh__bottom{bottom:24px;gap:6px}
  .fx-cwh__btn{padding:6px 9px;font-size:7.5px}
  .fx-cwh__top{left:11px;right:11px;top:11px}
  .fx-cwh__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-cwh__tile,.fx-cwh__gloss,.fx-cwh__grab,.fx-cwh__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-cwh__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-cwh__base absolute inset-0" aria-hidden="true"></div>
  <div class="fx-cwh__wipe absolute inset-0" data-wipe aria-hidden="true"></div>
  <div class="fx-cwh__grid pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-cwh__top pointer-events-none absolute inset-x-4 top-3.5 z-[7] flex items-center justify-between gap-2">
    <span class="fx-cwh__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>WIPE HEADLINE · 07</span>
    <span class="fx-cwh__read whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]">θ <b data-angle>+0°</b> · <span data-mode>AUTO</span></span>
  </div>

  <div class="fx-cwh__copy fx-cwh__copy--a pointer-events-none absolute inset-0 z-[3] grid content-center justify-items-center text-center font-bold uppercase" data-copy-a aria-hidden="true">
    <span>SWING THE</span>
    <span>LINE<em>.</em></span>
    <span class="fx-cwh__small font-[Commit_Mono,ui-monospace,monospace] font-normal">TYPE CUTS WITH THE CORD</span>
  </div>
  <div class="fx-cwh__copy fx-cwh__copy--b pointer-events-none absolute inset-0 z-[4] grid content-center justify-items-center text-center font-bold uppercase" data-copy-b aria-hidden="true">
    <span>CUT THE</span>
    <span>NOISE<em>.</em></span>
    <span class="fx-cwh__small font-[Commit_Mono,ui-monospace,monospace] font-normal">TYPE CUTS WITH THE CORD</span>
  </div>

  <svg class="fx-cwh__cord pointer-events-none absolute inset-0 z-[5] size-full overflow-visible" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="-420" x2="330" y2="240"></line>
    <circle data-cord-dot cx="330" cy="240" r="3.4"></circle>
  </svg>

  <div class="fx-cwh__rig pointer-events-none absolute left-0 top-0 z-[6]" data-rig aria-hidden="true">
    <div class="fx-cwh__tile absolute inset-0 rounded-[29%]" data-tile>
      <span class="fx-cwh__grommet absolute left-1/2 top-[-8%] z-[3] aspect-square w-[21%] -translate-x-1/2 rounded-full"></span>
      <span class="fx-cwh__gloss pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"></span>
      <svg class="fx-cwh__mark absolute inset-[22%] z-[1] size-[56%]" viewBox="0 0 100 100" fill="none">
        <path d="M30 66 50 28l20 38" stroke="#C6FF3D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></path>
        <circle cx="50" cy="58" r="7" fill="#F8FAFC"></circle>
      </svg>
    </div>
  </div>

  <button class="fx-cwh__grab absolute left-0 top-0 z-[8] cursor-grab touch-none rounded-[34%] border-0 bg-transparent p-0 outline-none" type="button" data-grab aria-label="Grab the medallion and swing the diagonal wipe. Arrow keys tilt it."></button>

  <div class="fx-cwh__bottom absolute inset-x-3.5 bottom-6 z-[9] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-cwh__presets flex items-center gap-1.5" role="group" aria-label="Cord angle presets">
      <button class="fx-cwh__btn cursor-pointer rounded-full border px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-preset="-0.49" aria-pressed="false">−28°</button>
      <button class="fx-cwh__btn cursor-pointer rounded-full border px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-preset="0" aria-pressed="true">0°</button>
      <button class="fx-cwh__btn cursor-pointer rounded-full border px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-preset="0.49" aria-pressed="false">+28°</button>
    </div>
    <button class="fx-cwh__btn fx-cwh__btn--ghost cursor-pointer rounded-full border px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-auto aria-pressed="true">Auto · on</button>
  </div>
  <p class="fx-cwh__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">CLIP-PATH POLYGON · SIDE = sin θ · (y − a) − cos θ · (x − a)</p>
</div>
`;

const twCss = css;

function setup(root) {
  const wipe = root.querySelector('[data-wipe]');
  const copyA = root.querySelector('[data-copy-a]');
  const copyB = root.querySelector('[data-copy-b]');
  const svg = root.querySelector('[data-cord]');
  const line = root.querySelector('[data-cord-line]');
  const dot = root.querySelector('[data-cord-dot]');
  const rig = root.querySelector('[data-rig]');
  const tile = root.querySelector('[data-tile]');
  const grab = root.querySelector('[data-grab]');
  const angleEl = root.querySelector('[data-angle]');
  const modeEl = root.querySelector('[data-mode]');
  const autoBtn = root.querySelector('[data-auto]');
  const presetBtns = Array.from(root.querySelectorAll('[data-preset]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, K = { x: 0, y: 0 }, L = 1, tileSize = 84;
  let theta = 0.3, vel = 0, target = 0, clock = 0, auto = true, mode = 'AUTO', maxA = 0.6, sway = 0.44;
  let dragging = false, dragTheta = 0, samples = [], raf = 0, last = 0, alive = true;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    tileSize = Math.max(64, Math.min(W * 0.115, 96));
    K = { x: W / 2, y: -H * 0.55 };
    L = H * 0.52 - K.y;
    const room = Math.max(0.06, (W / 2 - tileSize * 0.68 - 6) / L);
    maxA = Math.min(0.82, Math.asin(Math.min(0.88, room)));
    sway = Math.min(0.44, maxA * 0.85);
    svg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    root.style.setProperty('--fx-cwh-tile', tileSize.toFixed(1) + 'px');
    render();
  }

  function clipFor(dx, dy, keepLeft) {
    const pts = [[0, 0], [W, 0], [W, H], [0, H]];
    const out = [];
    const side = (px, py) => (dx * (py - K.y) - dy * (px - K.x)) * (keepLeft ? 1 : -1);
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      const sa = side(a[0], a[1]), sb = side(b[0], b[1]);
      if (sa >= 0) out.push(a);
      if ((sa >= 0) !== (sb >= 0)) {
        const t = sa / (sa - sb);
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    }
    if (!out.length) return 'polygon(0px 0px,0px 0px,0px 0px)';
    return 'polygon(' + out.map((p) => p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px').join(',') + ')';
  }

  function render() {
    const s = Math.sin(theta), c = Math.cos(theta);
    const cx = K.x + s * L, cy = K.y + c * L, half = tileSize / 2;
    const px = cx - s * tileSize * 0.56, py = cy - c * tileSize * 0.56;
    line.setAttribute('x1', K.x.toFixed(1)); line.setAttribute('y1', K.y.toFixed(1));
    line.setAttribute('x2', px.toFixed(1)); line.setAttribute('y2', py.toFixed(1));
    dot.setAttribute('cx', px.toFixed(1)); dot.setAttribute('cy', py.toFixed(1));
    copyA.style.clipPath = clipFor(s, c, true);
    copyB.style.clipPath = clipFor(s, c, false);
    wipe.style.clipPath = clipFor(s, c, false);
    rig.style.transform = 'translate3d(' + (cx - half).toFixed(1) + 'px,' + (cy - half).toFixed(1) + 'px,0) rotate(' + theta.toFixed(4) + 'rad)';
    tile.style.transform = 'rotateX(' + (9 + Math.max(-5, Math.min(5, vel * 1.2))) + 'deg) rotateY(' + Math.max(-26, Math.min(26, -theta * 28 + vel * 2.2)).toFixed(2) + 'deg)';
    grab.style.transform = 'translate3d(' + (cx - tileSize * 0.78).toFixed(1) + 'px,' + (cy - tileSize * 0.78).toFixed(1) + 'px,0)';
    grab.style.width = (tileSize * 1.56).toFixed(1) + 'px'; grab.style.height = (tileSize * 1.56).toFixed(1) + 'px';
    angleEl.textContent = (theta >= 0 ? '+' : '−') + Math.abs(Math.round(theta * 180 / Math.PI)) + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    if (dragging) {
      vel = 0;
      theta = dragTheta;
    } else if (auto) {
      const want = sway * Math.sin((clock * 2 * Math.PI) / 4.2);
      vel += ((want - theta) * 26 - vel * 4.6) * dt;
      theta += vel * dt;
      theta = Math.max(-maxA, Math.min(maxA, theta));
    } else if (mode === 'PRESET') {
      vel += ((target - theta) * 30 - vel * 6.2) * dt;
      theta += vel * dt;
      theta = Math.max(-maxA, Math.min(maxA, theta));
    }
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function setMode(el) {
    modeEl.textContent = mode;
    void el;
  }

  function syncPresets(activeValue) {
    presetBtns.forEach((btn) => btn.setAttribute('aria-pressed', String(String(btn.dataset.preset) === String(activeValue))));
  }
  function syncAuto() {
    autoBtn.setAttribute('aria-pressed', auto ? 'true' : 'false');
    autoBtn.textContent = auto ? 'Auto · on' : 'Auto · off';
  }

  function preset(value) {
    auto = false;
    syncAuto();
    target = Math.max(-maxA, Math.min(maxA, value));
    mode = 'PRESET';
    setMode();
    syncPresets(value);
    if (reduce) { theta = target; render(); } else start();
  }

  function localAngle(e) {
    const r = root.getBoundingClientRect();
    return Math.atan2(e.clientX - r.left - K.x, e.clientY - r.top - K.y);
  }
  function onDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    dragging = true; dragTheta = theta;
    samples = [{ t: performance.now(), a: theta }];
    if (grab.setPointerCapture) { try { grab.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
    mode = 'DRAG'; setMode();
    root.classList.add('is-grabbing');
  }
  function onMove(e) {
    if (!dragging) return;
    dragTheta = Math.max(-maxA, Math.min(maxA, localAngle(e)));
    theta = dragTheta;
    samples.push({ t: performance.now(), a: dragTheta });
    if (samples.length > 6) samples.shift();
    render();
  }
  function onUp() {
    if (!dragging) return;
    dragging = false;
    root.classList.remove('is-grabbing');
    const first = samples[0], lastS = samples[samples.length - 1];
    let v = 0;
    if (samples.length > 1) v = (lastS.a - first.a) / Math.max(0.016, (lastS.t - first.t) / 1000);
    vel = Math.max(-4, Math.min(4, v));
    mode = auto ? 'AUTO' : 'PRESET';
    target = theta;
    syncPresets('\u0000');
    setMode();
    if (reduce) { theta = 0; render(); } else start();
  }
  function onKey(e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const dir = e.key === 'ArrowLeft' ? -1 : 1;
    if (reduce) { theta = dir * Math.min(0.49, maxA); render(); }
    else { auto = false; syncAuto(); mode = 'PRESET'; target = Math.max(-maxA, Math.min(maxA, theta + dir * 0.28)); syncPresets('\u0000'); setMode(); start(); }
  }

  grab.addEventListener('pointerdown', onDown);
  grab.addEventListener('pointermove', onMove);
  grab.addEventListener('pointerup', onUp);
  grab.addEventListener('pointercancel', onUp);
  grab.addEventListener('keydown', onKey);
  grab.addEventListener('pointerenter', () => root.classList.add('is-hover'));
  grab.addEventListener('pointerleave', () => root.classList.remove('is-hover'));
  presetBtns.forEach((btn) => btn.addEventListener('click', () => preset(Number(btn.dataset.preset))));
  autoBtn.addEventListener('click', () => {
    auto = !auto;
    syncAuto();
    if (auto) { mode = 'AUTO'; syncPresets('\u0000'); setMode(); }
    if (reduce) { theta = sway; render(); } else start();
  });

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  measure();
  if (reduce) { theta = Math.min(0.49, maxA); render(); } else start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    grab.removeEventListener('pointerdown', onDown);
    grab.removeEventListener('pointermove', onMove);
    grab.removeEventListener('pointerup', onUp);
    grab.removeEventListener('pointercancel', onUp);
    grab.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cwh',
  componentName: 'CordAngleWipeHeadline'
});

export const mount = component.mount;
export const code = component.code;
export default component;
