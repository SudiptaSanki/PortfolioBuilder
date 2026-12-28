import { define } from '../_kit.js';

/* 22 — Kinetic word-cycle headline
   A giant headline — "WE MAKE [WORD] MOVE." — where the word sits on an acid
   lime slab and cycles through MOTION, BRANDS, WEBSITES, PRODUCTS. Each new
   word wipes across the slab along the line of a small swinging cord. Next
   word, Pause and click-the-slab all drive the cycle. */

export const meta = {
  slug: 'kinetic-word-cycle-headline',
  name: 'Kinetic word-cycle headline',
  group: 'Hero & Nav Micro-Interactions',
  blurb: 'A display headline reading \u201cWe make [word] move.\u201d The word rides an acid-lime slab and cycles through Motion, Brands, Websites and Products, each new word wiping across the slab along the line of a small swinging cord.',
  hint: 'click the slab or Next word · Pause / Play · auto-cycles every 2.4s'
};

const html = `
<div class="fx-kwh__inner" data-root>
  <div class="fx-kwh__bg" aria-hidden="true"></div>
  <div class="fx-kwh__ghost" aria-hidden="true">MAKE</div>

  <div class="fx-kwh__top">
    <span class="fx-kwh__tag"><i aria-hidden="true"></i>WORD CYCLE · 22</span>
    <span class="fx-kwh__read"><b data-index>01</b> / 04 · <span data-state>PLAYING</span></span>
  </div>

  <div class="fx-kwh__headline">
    <span class="fx-kwh__pre">WE MAKE</span>
    <button class="fx-kwh__slab" type="button" data-slab aria-label="Next word">
      <span class="fx-kwh__word" data-word>MOTION</span>
      <span class="fx-kwh__slab-sheen" aria-hidden="true"></span>
    </button>
    <span class="fx-kwh__post">MOVE<em>.</em></span>

    <svg class="fx-kwh__cord" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
      <line data-cord-line x1="330" y1="-420" x2="330" y2="190"></line>
      <circle data-cord-dot cx="330" cy="190" r="3.2"></circle>
    </svg>
    <div class="fx-kwh__rig" data-rig aria-hidden="true"><span class="fx-kwh__weight"></span></div>
  </div>

  <div class="fx-kwh__bottom">
    <div class="fx-kwh__dots" aria-hidden="true"><i class="is-on"></i><i></i><i></i><i></i></div>
    <div class="fx-kwh__actions">
      <button class="fx-kwh__btn" type="button" data-next>Next word →</button>
      <button class="fx-kwh__btn fx-kwh__btn--ghost" type="button" data-pause aria-pressed="false">Pause</button>
    </div>
  </div>
  <p class="fx-kwh__hint">WORD CLIP FOLLOWS THE CORD LINE · 2.4s AUTO CYCLE · 4 WORDS</p>
</div>
`;

const css = `
.fx-kwh{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0C10;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-kwh,.fx-kwh *,.fx-kwh *::before,.fx-kwh *::after{box-sizing:border-box}
.fx-kwh__inner{position:absolute;inset:0;overflow:hidden}
.fx-kwh__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 66% at 50% 48%,rgba(198,255,61,.14),transparent 62%),radial-gradient(46% 40% at 88% 10%,rgba(56,189,248,.12),transparent 64%),linear-gradient(180deg,#12151C 0%,#08090C 100%)}
.fx-kwh__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:radial-gradient(rgba(248,250,252,.12) 1px,transparent 1.2px);background-size:26px 26px;
  mask-image:radial-gradient(72% 72% at 50% 50%,#000,transparent 86%);-webkit-mask-image:radial-gradient(72% 72% at 50% 50%,#000,transparent 86%)}
.fx-kwh__ghost{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:clamp(90px,30cqw,230px);font-weight:700;letter-spacing:-.07em;
  color:rgba(248,250,252,.028);pointer-events:none;white-space:nowrap}

.fx-kwh__top{position:absolute;left:16px;right:16px;top:14px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-kwh__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-kwh__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-kwh__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-kwh__read b{color:#C6FF3D}

.fx-kwh__headline{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;padding:44px 5% 58px;
  font-weight:700;letter-spacing:-.06em;line-height:.86;text-transform:uppercase;text-align:center}
.fx-kwh__pre,.fx-kwh__post{display:block;font-size:clamp(40px,11.4cqw,94px);color:#F8FAFC}
.fx-kwh__post{color:#C6FF3D}
.fx-kwh__post em{font-style:normal;color:#F8FAFC}
.fx-kwh__slab{position:relative;display:block;margin:6px 0;padding:6px 22px 8px;border:0;border-radius:18px;cursor:pointer;outline:none;overflow:hidden;font-family:inherit;letter-spacing:inherit;color:inherit;
  background:radial-gradient(90% 110% at 24% 12%,rgba(255,255,255,.62),transparent 56%),linear-gradient(120deg,#D9FF6E,#C6FF3D 58%,#9FE21C);
  box-shadow:0 18px 34px rgba(0,0,0,.44),0 0 0 1px rgba(248,250,252,.3),inset 0 1px 0 rgba(255,255,255,.75);
  transition:transform .38s cubic-bezier(.2,1.45,.35,1),box-shadow .38s,filter .3s}
.fx-kwh__slab:hover{transform:translateY(-3px) scale(1.025);box-shadow:0 24px 42px rgba(0,0,0,.48),0 0 0 2px rgba(198,255,61,.6),0 0 38px rgba(198,255,61,.22),inset 0 1px 0 rgba(255,255,255,.8);filter:brightness(1.06)}
.fx-kwh__slab:active{transform:scale(.98)}
.fx-kwh__slab:focus-visible{box-shadow:0 0 0 3px #38BDF8,0 0 0 7px rgba(56,189,248,.24),0 18px 34px rgba(0,0,0,.44)}
.fx-kwh__word{position:relative;z-index:1;display:block;font-size:clamp(42px,12.4cqw,102px);font-weight:700;letter-spacing:-.055em;line-height:.98;color:#0F1400;will-change:clip-path;white-space:nowrap}
.fx-kwh__slab-sheen{position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.55) 48%,transparent 66%);
  transform:translateX(-120%);transition:transform .6s cubic-bezier(.2,1.1,.3,1)}
.fx-kwh__slab:hover .fx-kwh__slab-sheen{transform:translateX(120%)}

.fx-kwh__cord{position:absolute;inset:0;width:100%;height:100%;z-index:5;pointer-events:none;overflow:visible}
.fx-kwh__cord line{stroke:rgba(248,250,252,.5);stroke-width:1.6px;stroke-linecap:round}
.fx-kwh__cord circle{fill:#F8FAFC}
.fx-kwh__rig{position:absolute;left:0;top:0;z-index:6;width:26px;height:26px;pointer-events:none;will-change:transform}
.fx-kwh__weight{position:absolute;inset:0;border-radius:50%;
  background:radial-gradient(120% 100% at 30% 24%,#4C5A70,#1B222E 52%,#07090D);border:1px solid rgba(255,255,255,.36);
  box-shadow:inset 0 1px 1px rgba(255,255,255,.45),0 8px 14px rgba(0,0,0,.5),0 0 0 2px rgba(198,255,61,.24)}
.fx-kwh__weight::after{content:"";position:absolute;inset:8px;border-radius:50%;border:2px solid #C6FF3D;box-shadow:0 0 8px rgba(198,255,61,.6)}

.fx-kwh__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-kwh__dots{display:flex;align-items:center;gap:6px}
.fx-kwh__dots i{display:block;width:16px;height:3px;border-radius:2px;background:rgba(248,250,252,.2);transition:background .3s,width .3s,box-shadow .3s}
.fx-kwh__dots i.is-on{background:#C6FF3D;width:24px;box-shadow:0 0 10px rgba(198,255,61,.6)}
.fx-kwh__actions{display:flex;align-items:center;gap:6px}
.fx-kwh__btn{appearance:none;border:1px solid #C6FF3D;background:#C6FF3D;color:#0F1400;cursor:pointer;padding:7px 12px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.04em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,box-shadow .25s}
.fx-kwh__btn:hover{transform:translateY(-2px);background:#F8FAFC;border-color:#F8FAFC;box-shadow:0 8px 18px rgba(198,255,61,.25)}
.fx-kwh__btn:active{transform:scale(.95)}
.fx-kwh__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-kwh__btn--ghost{background:rgba(248,250,252,.06);border-color:rgba(248,250,252,.26);color:#D5DBE6}
.fx-kwh__btn--ghost:hover{background:#F8FAFC;color:#0B0E13}
.fx-kwh__btn--ghost[aria-pressed="true"]{background:#38BDF8;border-color:#38BDF8;color:#06131F}
.fx-kwh__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@container (max-width:420px){
  .fx-kwh__read{display:none}
  .fx-kwh__pre,.fx-kwh__post{font-size:clamp(30px,10.8cqw,50px)}
  .fx-kwh__word{font-size:clamp(32px,12cqw,56px)}
  .fx-kwh__slab{padding:4px 14px 6px;border-radius:13px}
  .fx-kwh__bottom{bottom:24px}
  .fx-kwh__btn{padding:6px 9px;font-size:7.5px}
  .fx-kwh__top{left:11px;right:11px;top:11px}
  .fx-kwh__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-kwh__slab,.fx-kwh__slab-sheen,.fx-kwh__btn,.fx-kwh__dots i{transition:none !important}
}
`;

const twHtml = `
<div class="fx-kwh__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-kwh__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <div class="fx-kwh__ghost pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-bold" aria-hidden="true">MAKE</div>

  <div class="fx-kwh__top pointer-events-none absolute inset-x-4 top-3.5 z-[8] flex items-center justify-between gap-2">
    <span class="fx-kwh__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>WORD CYCLE · 22</span>
    <span class="fx-kwh__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]"><b data-index>01</b> / 04 · <span data-state>PLAYING</span></span>
  </div>

  <div class="fx-kwh__headline absolute inset-0 z-[4] flex flex-col items-center justify-center font-bold uppercase">
    <span class="fx-kwh__pre block">WE MAKE</span>
    <button class="fx-kwh__slab relative my-1.5 block cursor-pointer overflow-hidden rounded-[18px] border-0 px-5 pb-2 pt-1.5 outline-none" type="button" data-slab aria-label="Next word">
      <span class="fx-kwh__word relative z-[1] block font-bold" data-word>MOTION</span>
      <span class="fx-kwh__slab-sheen pointer-events-none absolute inset-0 z-[2]" aria-hidden="true"></span>
    </button>
    <span class="fx-kwh__post block">MOVE<em>.</em></span>

    <svg class="fx-kwh__cord pointer-events-none absolute inset-0 z-[5] size-full overflow-visible" data-cord viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
      <line data-cord-line x1="330" y1="-420" x2="330" y2="190"></line>
      <circle data-cord-dot cx="330" cy="190" r="3.2"></circle>
    </svg>
    <div class="fx-kwh__rig pointer-events-none absolute left-0 top-0 z-[6] size-[26px]" data-rig aria-hidden="true"><span class="fx-kwh__weight absolute inset-0 rounded-full"></span></div>
  </div>

  <div class="fx-kwh__bottom absolute inset-x-3.5 bottom-6 z-[8] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-kwh__dots flex items-center gap-1.5" aria-hidden="true"><i class="is-on"></i><i></i><i></i><i></i></div>
    <div class="fx-kwh__actions flex items-center gap-1.5">
      <button class="fx-kwh__btn cursor-pointer rounded-full border border-[#C6FF3D] bg-[#C6FF3D] px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold text-[#0F1400]" type="button" data-next>Next word →</button>
      <button class="fx-kwh__btn fx-kwh__btn--ghost cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-pause aria-pressed="false">Pause</button>
    </div>
  </div>
  <p class="fx-kwh__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">WORD CLIP FOLLOWS THE CORD LINE · 2.4s AUTO CYCLE · 4 WORDS</p>
</div>
`;

const twCss = css;

function setup(root) {
  const slab = root.querySelector('[data-slab]');
  const wordEl = root.querySelector('[data-word]');
  const cordSvg = root.querySelector('[data-cord]');
  const line = root.querySelector('[data-cord-line]');
  const dot = root.querySelector('[data-cord-dot]');
  const rig = root.querySelector('[data-rig]');
  const indexEl = root.querySelector('[data-index]');
  const stateEl = root.querySelector('[data-state]');
  const dots = Array.from(root.querySelectorAll('.fx-kwh__dots i'));
  const nextBtn = root.querySelector('[data-next]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WORDS = ['MOTION', 'BRANDS', 'WEBSITES', 'PRODUCTS'];

  let W = 1, H = 1, K = { x: 0, y: 0 }, L = 1;
  let theta = 0.3, clock = 0, idx = 0, reveal = 1, holdT = 0, paused = false;
  let ww = 240, wh = 70, slabBox = { x: 0, y: 0, w: 240, h: 70 };
  let raf = 0, last = 0, alive = true;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    K = { x: W / 2, y: -H * 1.1 };
    L = H * 0.56 - K.y;
    cordSvg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    const sr = slab.getBoundingClientRect();
    const rr = root.getBoundingClientRect();
    slabBox = { x: sr.left - rr.left, y: sr.top - rr.top, w: sr.width, h: sr.height };
    const wr = wordEl.getBoundingClientRect();
    ww = Math.max(40, wr.width); wh = Math.max(20, wr.height);
    render();
  }

  function clipWord(p, tilt) {
    const dx = Math.sin(tilt), dy = Math.cos(tilt);
    const x0 = (1.15 - 1.32 * p) * ww;
    const pts = [[0, 0], [ww, 0], [ww, wh], [0, wh]];
    const out = [];
    const side = (px, py) => -(dx * py - dy * (px - x0));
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
    return 'polygon(' + out.map((pt) => pt[0].toFixed(1) + 'px ' + pt[1].toFixed(1) + 'px').join(',') + ')';
  }

  function render() {
    const s = Math.sin(theta), c = Math.cos(theta);
    const cx = K.x + s * L, cy = K.y + c * L;
    const px = cx - s * 12, py = cy - c * 12;
    line.setAttribute('x1', K.x.toFixed(1)); line.setAttribute('y1', K.y.toFixed(1));
    line.setAttribute('x2', px.toFixed(1)); line.setAttribute('y2', py.toFixed(1));
    dot.setAttribute('cx', px.toFixed(1)); dot.setAttribute('cy', py.toFixed(1));
    rig.style.transform = 'translate3d(' + (cx - 13).toFixed(1) + 'px,' + (cy - 13).toFixed(1) + 'px,0) rotate(' + theta.toFixed(3) + 'rad)';
    const tilt = theta * 0.55 + 0.16;
    wordEl.style.clipPath = clipWord(reveal, tilt);
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    theta = 0.42 * Math.sin((clock * 2 * Math.PI) / 3.1);
    if (reveal < 1) reveal = Math.min(1, reveal + dt * 2.4);
    if (!paused) {
      holdT += dt;
      if (holdT > 2.4) { holdT = 0; advance(1, false); }
    }
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function advance(dir, manual) {
    idx = (idx + dir + WORDS.length) % WORDS.length;
    wordEl.textContent = WORDS[idx];
    indexEl.textContent = '0' + (idx + 1);
    dots.forEach((d, i) => d.classList.toggle('is-on', i === idx));
    if (manual) holdT = 0;
    const wr = wordEl.getBoundingClientRect();
    ww = Math.max(40, wr.width); wh = Math.max(20, wr.height);
    reveal = reduce ? 1 : 0;
    render();
    if (!reduce) start();
  }

  slab.addEventListener('click', () => advance(1, true));
  nextBtn.addEventListener('click', () => advance(1, true));
  pauseBtn.addEventListener('click', () => {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.textContent = paused ? 'Play' : 'Pause';
    stateEl.textContent = paused ? 'PAUSED' : 'PLAYING';
    holdT = 0;
  });

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  measure();
  if (reduce) { theta = 0.3; reveal = 1; render(); } else start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-kwh',
  componentName: 'KineticWordCycleHeadline'
});

export const mount = component.mount;
export const code = component.code;
export default component;
