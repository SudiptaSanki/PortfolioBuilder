import { define } from '../_kit.js';

/* 02 — Diagonal cord-wipe split stage
   The signature pendulum hero: as the cord swings at angle theta the stage
   clips diagonally along the cord's line, flipping background and typography
   between two contrasting colour stories. The question lives on one side of
   the cord in ink over acid lime; the answer lives on the other in paper over
   obsidian. Swinging back through the top of each arc cycles the question. */

export const meta = {
  slug: 'diagonal-cord-wipe-split-stage',
  name: 'Diagonal cord-wipe split stage',
  group: 'Pendulum & Physics Tiles',
  blurb: 'A glossy medallion swings on a taut cord and the whole stage clips diagonally along the cord line — acid lime with the question on one side, obsidian with the answer on the other. The question cycles on each swing peak.',
  hint: 'drag the medallion · next question · nudge left / right'
};

const html = `
<div class="fx-dcw__inner" data-root>
  <div class="fx-dcw__base" aria-hidden="true"></div>
  <div class="fx-dcw__wipe" data-wipe aria-hidden="true"></div>
  <div class="fx-dcw__grid" aria-hidden="true"></div>

  <div class="fx-dcw__top">
    <span class="fx-dcw__tag fx-dcw__tag--ink"><i aria-hidden="true"></i>CORD WIPE · 02</span>
    <span class="fx-dcw__counter" data-count>Q 01 / 04</span>
  </div>

  <p class="fx-dcw__line fx-dcw__line--q" data-q><span data-qtext>Need a hand?</span></p>
  <p class="fx-dcw__line fx-dcw__line--a" data-a><span data-atext>We got you.</span></p>

  <svg class="fx-dcw__cord" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="-420" x2="330" y2="250"></line>
    <circle data-cord-dot cx="330" cy="250" r="3.6"></circle>
  </svg>

  <span class="fx-dcw__shadow" data-shadow aria-hidden="true"></span>

  <div class="fx-dcw__rig" data-rig aria-hidden="true">
    <div class="fx-dcw__tile" data-tile>
      <span class="fx-dcw__grommet"></span>
      <span class="fx-dcw__gloss"></span>
      <svg class="fx-dcw__mark" viewBox="0 0 100 100" fill="none">
        <ellipse cx="50" cy="52" rx="27" ry="15" transform="rotate(-28 50 52)" stroke="#C6FF3D" stroke-width="8" stroke-linecap="round"></ellipse>
        <circle cx="50" cy="52" r="9.5" fill="#F8FAFC"></circle>
        <circle cx="71" cy="34" r="4.6" fill="#C6FF3D"></circle>
      </svg>
    </div>
  </div>

  <button class="fx-dcw__grab" type="button" data-grab aria-label="Grab the cord and swing the wipe. Arrow keys nudge it."></button>

  <div class="fx-dcw__bottom">
    <div class="fx-dcw__read"><span>θ</span> <b data-angle>+0°</b> · <span data-side>SPLIT</span></div>
    <div class="fx-dcw__actions">
      <button class="fx-dcw__btn" type="button" data-next>Next question →</button>
      <button class="fx-dcw__btn fx-dcw__btn--ghost" type="button" data-nudge="-1" aria-label="Nudge left">←</button>
      <button class="fx-dcw__btn fx-dcw__btn--ghost" type="button" data-nudge="1" aria-label="Nudge right">→</button>
    </div>
  </div>
  <p class="fx-dcw__hint">THE CORD IS THE CLIP LINE · POLYGON CLIPS AT sin θ · cos θ</p>
</div>
`;

const css = `
.fx-dcw{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#C6FF3D;color:#0F1400;font-family:'Switzer','Segoe UI',system-ui,sans-serif;--fx-dcw-tile:112px;user-select:none}
.fx-dcw,.fx-dcw *,.fx-dcw *::before,.fx-dcw *::after{box-sizing:border-box}
.fx-dcw__inner{position:absolute;inset:0;overflow:hidden}
.fx-dcw__base{position:absolute;inset:0;background:
  radial-gradient(90% 80% at 50% 34%,rgba(255,255,255,.32),transparent 60%),
  radial-gradient(rgba(15,20,0,.13) 1px,transparent 1.2px);
  background-size:auto,22px 22px}
.fx-dcw__wipe{position:absolute;inset:0;background:#0F1400;will-change:clip-path;
  background-image:radial-gradient(90% 80% at 50% 34%,rgba(198,255,61,.13),transparent 58%),radial-gradient(rgba(198,255,61,.15) 1px,transparent 1.2px);
  background-size:auto,22px 22px}
.fx-dcw__grid{position:absolute;inset:0;pointer-events:none;background:radial-gradient(110% 100% at 50% 50%,transparent 58%,rgba(0,0,0,.2) 100%)}

.fx-dcw__top{position:absolute;left:16px;right:16px;top:14px;z-index:6;display:flex;align-items:center;justify-content:space-between;pointer-events:none}
.fx-dcw__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;padding:5px 9px;border-radius:999px}
.fx-dcw__tag--ink{color:#0F1400;border:1px solid rgba(15,20,0,.34);background:rgba(255,255,255,.34)}
.fx-dcw__tag i{width:5px;height:5px;border-radius:50%;background:#0F1400}
.fx-dcw__counter{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.12em;color:#F8FAFC;background:rgba(15,20,0,.82);border:1px solid rgba(198,255,61,.34);padding:5px 9px;border-radius:999px}

.fx-dcw__line{position:absolute;inset:0;margin:0;display:grid;place-items:center;text-align:center;padding:0 6% 13%;
  font-weight:700;letter-spacing:-.055em;line-height:.9;font-size:clamp(40px,10.4cqw,84px);will-change:clip-path;pointer-events:none}
.fx-dcw__line span{display:block;max-width:10ch}
.fx-dcw__line--q{z-index:3;color:#0F1400}
.fx-dcw__line--a{z-index:4;color:#F8FAFC}
.fx-dcw__line--q.is-in span{animation:fx-dcw-swap .5s cubic-bezier(.2,1.2,.3,1)}
.fx-dcw__line--a.is-in span{animation:fx-dcw-swap .5s cubic-bezier(.2,1.2,.3,1)}

.fx-dcw__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:5;pointer-events:none}
.fx-dcw__cord line{stroke:#0F1400;stroke-width:2.4px;stroke-linecap:round}
.fx-dcw__cord circle{fill:#0F1400}

.fx-dcw__shadow{position:absolute;left:0;top:0;width:var(--fx-dcw-tile);height:var(--fx-dcw-tile);border-radius:30%;background:#000;
  filter:blur(14px);opacity:.3;pointer-events:none;z-index:2;will-change:transform,opacity}
.fx-dcw__rig{position:absolute;left:0;top:0;width:var(--fx-dcw-tile);height:var(--fx-dcw-tile);z-index:6;pointer-events:none;will-change:transform}
.fx-dcw__tile{position:absolute;inset:0;border-radius:29%;transform-style:preserve-3d;will-change:transform;
  background:
    radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.36),rgba(255,255,255,0) 42%),
    linear-gradient(156deg,#3B4A18 0%,#1B2309 46%,#080B02 100%);
  border:1px solid rgba(255,255,255,.28);
  box-shadow:inset 0 2px 1px rgba(255,255,255,.44),inset 0 -9px 16px rgba(0,0,0,.62),0 20px 30px rgba(0,0,0,.36);
  transition:box-shadow .35s,filter .35s}
.fx-dcw__tile::before{content:"";position:absolute;inset:7%;border-radius:26%;border:1px solid rgba(255,255,255,.13);
  background:radial-gradient(80% 60% at 30% 18%,rgba(255,255,255,.16),transparent 62%)}
.fx-dcw__grommet{position:absolute;left:50%;top:-8%;width:21%;height:21%;transform:translateX(-50%);border-radius:50%;z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);
  box-shadow:inset 0 0 0 26% #0B0D10,inset 0 1px 1px rgba(255,255,255,.85),0 2px 5px rgba(0,0,0,.55)}
.fx-dcw__gloss{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;
  background:radial-gradient(66% 46% at 26% 15%,rgba(255,255,255,.62),rgba(255,255,255,.1) 44%,transparent 70%);mix-blend-mode:screen;opacity:.9;transition:opacity .3s}
.fx-dcw__mark{position:absolute;inset:22%;width:56%;height:56%;z-index:1}

.fx-dcw__grab{position:absolute;left:0;top:0;z-index:8;width:170px;height:170px;padding:0;border:0;border-radius:34%;
  background:transparent;cursor:grab;touch-action:none;outline:none;transition:box-shadow .25s,background .25s}
.fx-dcw__grab:hover{background:radial-gradient(closest-side,rgba(255,255,255,.2),transparent 72%);
  box-shadow:inset 0 0 0 2px rgba(248,250,252,.72),inset 0 0 0 7px rgba(198,255,61,.2)}
.fx-dcw__grab:active{cursor:grabbing}
.fx-dcw__grab:focus-visible{box-shadow:0 0 0 3px #38BDF8,0 0 0 6px #0F1400}
.fx-dcw.is-hover .fx-dcw__gloss{opacity:1}
.fx-dcw.is-hover .fx-dcw__tile{filter:brightness(1.16);box-shadow:inset 0 2px 1px rgba(255,255,255,.5),inset 0 -9px 16px rgba(0,0,0,.62),0 24px 36px rgba(0,0,0,.4),0 0 0 3px rgba(255,255,255,.4)}
.fx-dcw.is-grabbing .fx-dcw__tile{filter:brightness(1.24)}

.fx-dcw__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-dcw__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;color:#F8FAFC;background:rgba(15,20,0,.82);padding:6px 10px;border-radius:999px;border:1px solid rgba(198,255,61,.26);font-variant-numeric:tabular-nums}
.fx-dcw__read b{color:#C6FF3D}
.fx-dcw__actions{display:flex;align-items:center;gap:6px}
.fx-dcw__btn{appearance:none;border:1px solid #0F1400;background:#0F1400;color:#C6FF3D;cursor:pointer;padding:7px 11px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.05em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,color .22s,box-shadow .25s}
.fx-dcw__btn:hover{transform:translateY(-2px);background:#F8FAFC;color:#0F1400;box-shadow:0 8px 16px rgba(0,0,0,.28)}
.fx-dcw__btn:active{transform:scale(.95)}
.fx-dcw__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-dcw__btn--ghost{background:rgba(248,250,252,.16);color:#F8FAFC;border-color:rgba(248,250,252,.5);padding:7px 10px}
.fx-dcw__btn--ghost:hover{background:#C6FF3D;color:#0F1400;border-color:#C6FF3D}
.fx-dcw__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(248,250,252,.6);z-index:7;pointer-events:none}

@keyframes fx-dcw-swap{0%{transform:translateY(16%);clip-path:inset(0 0 100% 0);opacity:.3}100%{transform:none;clip-path:inset(0 0 0 0);opacity:1}}
@container (max-width:400px){
  .fx-dcw__line{font-size:clamp(34px,12.2cqw,56px);padding-bottom:16%}
  .fx-dcw__bottom{bottom:24px;gap:6px}
  .fx-dcw__btn{padding:6px 9px;font-size:7.5px}
  .fx-dcw__read{font-size:6.5px}
  .fx-dcw__top{left:11px;right:11px;top:11px}
  .fx-dcw__tag,.fx-dcw__counter{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-dcw__tile,.fx-dcw__gloss,.fx-dcw__grab,.fx-dcw__btn{transition:none !important}
  .fx-dcw__line.is-in span{animation:none}
}
`;

const twHtml = `
<div class="fx-dcw__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-dcw__base absolute inset-0" aria-hidden="true"></div>
  <div class="fx-dcw__wipe absolute inset-0" data-wipe aria-hidden="true"></div>
  <div class="fx-dcw__grid pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-dcw__top pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-center justify-between">
    <span class="fx-dcw__tag fx-dcw__tag--ink inline-flex items-center gap-1.5 rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>CORD WIPE · 02</span>
    <span class="fx-dcw__counter rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.12em]" data-count>Q 01 / 04</span>
  </div>

  <p class="fx-dcw__line fx-dcw__line--q absolute inset-0 z-[3] m-0 grid place-items-center text-center font-bold uppercase" data-q><span data-qtext>Need a hand?</span></p>
  <p class="fx-dcw__line fx-dcw__line--a absolute inset-0 z-[4] m-0 grid place-items-center text-center font-bold uppercase" data-a><span data-atext>We got you.</span></p>

  <svg class="fx-dcw__cord pointer-events-none absolute inset-0 z-[5] size-full overflow-visible" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-cord-line x1="330" y1="-420" x2="330" y2="250"></line>
    <circle data-cord-dot cx="330" cy="250" r="3.6"></circle>
  </svg>

  <span class="fx-dcw__shadow pointer-events-none absolute left-0 top-0 z-[2] rounded-[30%]" data-shadow aria-hidden="true"></span>

  <div class="fx-dcw__rig pointer-events-none absolute left-0 top-0 z-[6]" data-rig aria-hidden="true">
    <div class="fx-dcw__tile absolute inset-0 rounded-[29%]" data-tile>
      <span class="fx-dcw__grommet absolute left-1/2 top-[-8%] z-[3] aspect-square w-[21%] -translate-x-1/2 rounded-full"></span>
      <span class="fx-dcw__gloss pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"></span>
      <svg class="fx-dcw__mark absolute inset-[22%] z-[1] size-[56%]" viewBox="0 0 100 100" fill="none">
        <ellipse cx="50" cy="52" rx="27" ry="15" transform="rotate(-28 50 52)" stroke="#C6FF3D" stroke-width="8" stroke-linecap="round"></ellipse>
        <circle cx="50" cy="52" r="9.5" fill="#F8FAFC"></circle>
        <circle cx="71" cy="34" r="4.6" fill="#C6FF3D"></circle>
      </svg>
    </div>
  </div>

  <button class="fx-dcw__grab absolute left-0 top-0 z-[8] cursor-grab touch-none rounded-[34%] border-0 bg-transparent p-0 outline-none" type="button" data-grab aria-label="Grab the cord and swing the wipe. Arrow keys nudge it."></button>

  <div class="fx-dcw__bottom absolute inset-x-3.5 bottom-6 z-[8] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-dcw__read rounded-full px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.1em]"><span>θ</span> <b data-angle>+0°</b> · <span data-side>SPLIT</span></div>
    <div class="fx-dcw__actions flex items-center gap-1.5">
      <button class="fx-dcw__btn cursor-pointer rounded-full border border-[#0F1400] bg-[#0F1400] px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold tracking-[0.05em] text-[#C6FF3D]" type="button" data-next>Next question →</button>
      <button class="fx-dcw__btn fx-dcw__btn--ghost cursor-pointer rounded-full border px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-nudge="-1" aria-label="Nudge left">←</button>
      <button class="fx-dcw__btn fx-dcw__btn--ghost cursor-pointer rounded-full border px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-nudge="1" aria-label="Nudge right">→</button>
    </div>
  </div>
  <p class="fx-dcw__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">THE CORD IS THE CLIP LINE · POLYGON CLIPS AT sin θ · cos θ</p>
</div>
`;

const twCss = css;

function setup(root) {
  const QUESTIONS = ['Need a hand?', 'Need a brand?', 'Need it fast?', 'Need to grow?'];
  const wipe = root.querySelector('[data-wipe]');
  const qLayer = root.querySelector('[data-q]');
  const aLayer = root.querySelector('[data-a]');
  const qText = root.querySelector('[data-qtext]');
  const svg = root.querySelector('[data-cord]');
  const line = root.querySelector('[data-cord-line]');
  const dot = root.querySelector('[data-cord-dot]');
  const shadow = root.querySelector('[data-shadow]');
  const rig = root.querySelector('[data-rig]');
  const tile = root.querySelector('[data-tile]');
  const grab = root.querySelector('[data-grab]');
  const angleEl = root.querySelector('[data-angle]');
  const countEl = root.querySelector('[data-count]');
  const sideEl = root.querySelector('[data-side]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, K = { x: 0, y: 0 }, L = 1, tileSize = 112;
  let theta = 0.24, rest = 0, disp = 0, vel = 0, prevVel = 0, clock = 0, qIndex = 0, maxA = 0.7, sway = 0.34;
  let drag = null, samples = [], raf = 0, last = 0, alive = true;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    tileSize = Math.max(82, Math.min(W * 0.16, 140));
    if (H < 320) tileSize = Math.min(tileSize, H * 0.34);
    K = { x: W / 2, y: -H * 0.8 };
    L = H * 0.6 - K.y;
    const room = Math.max(0.06, (W / 2 - tileSize * 0.68 - 6) / L);
    maxA = Math.min(1.2, Math.asin(Math.min(0.9, room)));
    sway = Math.min(0.34, maxA * 0.8);
    svg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    root.style.setProperty('--fx-dcw-tile', tileSize.toFixed(1) + 'px');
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
    const clipQ = clipFor(s, c, true);
    const clipA = clipFor(s, c, false);
    qLayer.style.clipPath = clipQ;
    aLayer.style.clipPath = clipA;
    wipe.style.clipPath = clipA;
    rig.style.transform = 'translate3d(' + (cx - half).toFixed(1) + 'px,' + (cy - half).toFixed(1) + 'px,0) rotate(' + theta.toFixed(4) + 'rad)';
    tile.style.transform = 'rotateX(' + (9 + Math.max(-5, Math.min(5, vel * 1.3))).toFixed(2) + 'deg) rotateY(' + Math.max(-28, Math.min(28, -theta * 30 + vel * 2.2)).toFixed(2) + 'deg)';
    shadow.style.transform = 'translate3d(' + (cx - tileSize * 0.42).toFixed(1) + 'px,' + (H * 0.78).toFixed(1) + 'px,0) rotate(' + theta.toFixed(3) + 'rad) scaleX(' + (1 - Math.min(0.3, Math.abs(s) * 0.28)).toFixed(3) + ') scaleY(' + (0.26 - Math.min(0.08, Math.abs(s) * 0.06)).toFixed(3) + ')';
    shadow.style.opacity = (0.3 - Math.min(0.12, Math.abs(s) * 0.14)).toFixed(3);
    grab.style.transform = 'translate3d(' + (cx - tileSize * 0.78).toFixed(1) + 'px,' + (cy - tileSize * 0.78).toFixed(1) + 'px,0)';
    grab.style.width = (tileSize * 1.56).toFixed(1) + 'px';
    grab.style.height = (tileSize * 1.56).toFixed(1) + 'px';
    angleEl.textContent = (theta >= 0 ? '+' : '−') + Math.abs(Math.round(theta * 180 / Math.PI)) + '°';
  }

  function showQuestion(index, animate) {
    qIndex = (index + QUESTIONS.length) % QUESTIONS.length;
    qText.textContent = QUESTIONS[qIndex];
    countEl.textContent = 'Q 0' + (qIndex + 1) + ' / 0' + QUESTIONS.length;
    sideEl.textContent = QUESTIONS[qIndex].replace('?', '').toUpperCase();
    if (animate) {
      qLayer.classList.remove('is-in'); aLayer.classList.remove('is-in');
      void qLayer.offsetWidth;
      qLayer.classList.add('is-in'); aLayer.classList.add('is-in');
    }
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    rest = sway * Math.sin((clock * 2 * Math.PI) / 3.6);
    if (drag) {
      disp = drag.theta - rest;
      prevVel = vel; vel = 0;
    } else {
      prevVel = vel;
      vel += (-7 * disp - 1.1 * vel) * dt;
      disp += vel * dt;
      theta = Math.max(-maxA, Math.min(maxA, rest + disp));
      if (prevVel < 0 && vel >= 0 && theta > 0.55 * sway && !drag) {
        showQuestion(qIndex + 1, true);
      }
    }
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function localAngle(e) {
    const r = root.getBoundingClientRect();
    return Math.atan2(e.clientX - r.left - K.x, e.clientY - r.top - K.y);
  }

  function onDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    drag = { theta: theta, id: e.pointerId };
    samples = [{ t: performance.now(), a: theta }];
    if (grab.setPointerCapture) { try { grab.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
    root.classList.add('is-grabbing');
  }

  function onMove(e) {
    if (!drag) return;
    const a = Math.max(-maxA, Math.min(maxA, localAngle(e)));
    drag.theta = a; theta = a;
    samples.push({ t: performance.now(), a: a });
    if (samples.length > 8) samples.shift();
    render();
  }

  function release() {
    if (!drag) return;
    const first = samples[0], lastS = samples[samples.length - 1];
    let v = 0;
    if (samples.length > 1) v = (lastS.a - first.a) / Math.max(0.016, (lastS.t - first.t) / 1000);
    vel = Math.max(-6, Math.min(6, v));
    drag = null;
    root.classList.remove('is-grabbing');
    if (reduce) render(); else start();
  }

  function nudge(dir) {
    if (reduce) {
      theta = dir * maxA * 0.9;
      render();
      if (dir < 0) showQuestion(qIndex + 1, true);
      return;
    }
    rest = sway * Math.sin((clock * 2 * Math.PI) / 3.6);
    disp = theta - rest;
    vel = dir * 3.2;
    start();
  }

  function onKey(e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      nudge(e.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  grab.addEventListener('pointerdown', onDown);
  grab.addEventListener('pointermove', onMove);
  grab.addEventListener('pointerup', release);
  grab.addEventListener('pointercancel', release);
  grab.addEventListener('keydown', onKey);
  grab.addEventListener('pointerenter', () => root.classList.add('is-hover'));
  grab.addEventListener('pointerleave', () => root.classList.remove('is-hover'));
  root.querySelector('[data-next]').addEventListener('click', () => showQuestion(qIndex + 1, true));
  root.querySelectorAll('[data-nudge]').forEach((btn) => {
    btn.addEventListener('click', () => nudge(Number(btn.dataset.nudge)));
  });

  let ro = null;
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(measure);
    ro.observe(root);
  } else {
    window.addEventListener('resize', measure);
  }
  showQuestion(0, false);
  measure();
  if (reduce) { theta = 0.24; render(); } else start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    grab.removeEventListener('pointerdown', onDown);
    grab.removeEventListener('pointermove', onMove);
    grab.removeEventListener('pointerup', release);
    grab.removeEventListener('pointercancel', release);
    grab.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dcw',
  componentName: 'DiagonalCordWipeStage'
});

export const mount = component.mount;
export const code = component.code;
export default component;
