import { define } from '../_kit.js';

/* 12 — Dual-tone inversion pill
   A CTA pill exists in two tones — acid lime with ink type, and obsidian
   with lime type — split by a tiny pendulum tick whose cord line is the clip.
   Hover or click and the tick swings across, inverting the pill behind the
   diagonal. Three smaller plan pills flip with a skewed sheen. */

export const meta = {
  slug: 'dual-tone-inversion-pill',
  name: 'Dual-tone inversion pill',
  group: 'Kinetic Wipe & Clip-Path Reveals',
  blurb: 'A call-to-action pill in two tones — acid lime and obsidian — inverted along the line of a tiny swinging pendulum tick. Hover nudges the tick, click swings it across to swap the headline and flip the tones behind a diagonal clip.',
  hint: 'hover the pill to tilt the tick · click to invert · try the plan pills'
};

const html = `
<div class="fx-dtp__inner" data-root>
  <div class="fx-dtp__bg" aria-hidden="true"></div>
  <span class="fx-dtp__word" aria-hidden="true">FLIP</span>

  <div class="fx-dtp__top">
    <span class="fx-dtp__tag"><i aria-hidden="true"></i>INVERSION PILL · 12</span>
    <span class="fx-dtp__read">TICK <b data-angle>+0°</b> · <span data-state>LIME → INK</span></span>
  </div>

  <div class="fx-dtp__center">
    <button class="fx-dtp__pill" type="button" data-pill aria-pressed="false">
      <span class="fx-dtp__layer fx-dtp__layer--base" aria-hidden="true">
        <span class="fx-dtp__label">Start a project</span>
        <span class="fx-dtp__arrow">↗</span>
      </span>
      <span class="fx-dtp__layer fx-dtp__layer--inv" data-inv aria-hidden="true">
        <span class="fx-dtp__label" data-inv-label>Let\u2019s talk</span>
        <span class="fx-dtp__arrow">↗</span>
      </span>
      <span class="fx-dtp__anchor" aria-hidden="true"></span>
      <span class="fx-dtp__tick" data-tick aria-hidden="true"><i></i></span>
    </button>

    <div class="fx-dtp__plans" role="group" aria-label="Plan pills">
      <button class="fx-dtp__plan" type="button" data-plan="Book a call" aria-pressed="false"><span>Book a call</span><i aria-hidden="true">↗</i></button>
      <button class="fx-dtp__plan" type="button" data-plan="See pricing" aria-pressed="false"><span>See pricing</span><i aria-hidden="true">↗</i></button>
      <button class="fx-dtp__plan" type="button" data-plan="Get the deck" aria-pressed="false"><span>Get the deck</span><i aria-hidden="true">↗</i></button>
    </div>

    <div class="fx-dtp__meta"><i aria-hidden="true"></i><span data-meta>Ready when you are</span></div>
  </div>

  <p class="fx-dtp__hint">CORD LINE = CLIP LINE · TICK SWINGS ON A SPRING · CLICK TO INVERT</p>
</div>
`;

const css = `
.fx-dtp{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#08090C;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-dtp,.fx-dtp *,.fx-dtp *::before,.fx-dtp *::after{box-sizing:border-box}
.fx-dtp__inner{position:absolute;inset:0;overflow:hidden}
.fx-dtp__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 66% at 50% 48%,rgba(198,255,61,.15),transparent 62%),radial-gradient(52% 44% at 86% 12%,rgba(56,189,248,.12),transparent 64%),linear-gradient(180deg,#11141B 0%,#08090C 100%)}
.fx-dtp__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:radial-gradient(rgba(248,250,252,.13) 1px,transparent 1.2px);background-size:26px 26px;
  mask-image:radial-gradient(72% 72% at 50% 50%,#000,transparent 84%);-webkit-mask-image:radial-gradient(72% 72% at 50% 50%,#000,transparent 84%)}
.fx-dtp__word{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:clamp(90px,28cqw,220px);font-weight:700;letter-spacing:-.07em;
  color:rgba(248,250,252,.032);white-space:nowrap;pointer-events:none}

.fx-dtp__top{position:absolute;left:16px;right:16px;top:14px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-dtp__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-dtp__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-dtp__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-dtp__read b{color:#C6FF3D}

.fx-dtp__center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:44px 16px 34px;z-index:4}
.fx-dtp__pill{position:relative;width:min(82%,440px);height:104px;border-radius:999px;border:0;padding:0;cursor:pointer;outline:none;touch-action:manipulation;font-family:inherit;color:inherit;
  background:transparent;overflow:hidden;isolation:isolate;
  transition:transform .38s cubic-bezier(.2,1.45,.35,1),box-shadow .38s,filter .3s;
  box-shadow:0 20px 40px rgba(0,0,0,.52),0 0 0 1px rgba(248,250,252,.16)}
.fx-dtp__pill:hover{transform:translateY(-3px) scale(1.015);box-shadow:0 26px 48px rgba(0,0,0,.55),0 0 0 2px rgba(198,255,61,.5),0 0 36px rgba(198,255,61,.14)}
.fx-dtp__pill:active{transform:translateY(0) scale(.985)}
.fx-dtp__pill:focus-visible{box-shadow:0 0 0 3px #38BDF8,0 0 0 7px rgba(56,189,248,.25),0 22px 42px rgba(0,0,0,.5)}
.fx-dtp__layer{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 30px;pointer-events:none}
.fx-dtp__layer--base{background:
  radial-gradient(80% 120% at 18% 10%,rgba(255,255,255,.5),transparent 56%),linear-gradient(120deg,#D9FF6E,#C6FF3D 58%,#9FE21C);color:#0F1400}
.fx-dtp__layer--inv{background:radial-gradient(80% 120% at 78% 14%,rgba(198,255,61,.22),transparent 56%),linear-gradient(120deg,#1A2008,#0F1400 56%,#070903);color:#C6FF3D;
  will-change:clip-path;z-index:2}
.fx-dtp__label{font-size:clamp(22px,5.6cqw,32px);font-weight:700;letter-spacing:-.045em;line-height:1;white-space:nowrap}
.fx-dtp__arrow{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;font-size:19px;font-weight:700;flex:none;
  background:rgba(15,20,0,.92);color:#C6FF3D;transition:transform .4s cubic-bezier(.2,1.5,.4,1),background .3s,color .3s}
.fx-dtp__layer--inv .fx-dtp__arrow{background:#C6FF3D;color:#0F1400}
.fx-dtp__pill:hover .fx-dtp__arrow{transform:rotate(45deg) scale(1.08)}
.fx-dtp__anchor{position:absolute;left:50%;top:0;width:12px;height:12px;margin-left:-6px;margin-top:-6px;border-radius:50%;z-index:5;pointer-events:none;
  background:conic-gradient(from 200deg,#F8FAFC,#94A3B8 30%,#F8FAFC 52%,#64748B 76%,#F8FAFC);box-shadow:0 0 0 3px rgba(8,9,12,.8)}
.fx-dtp__tick{position:absolute;left:50%;top:0;z-index:4;width:36px;height:36px;margin:-18px 0 0 -18px;border-radius:50%;pointer-events:none;will-change:transform;
  background:radial-gradient(120% 100% at 30% 24%,#4C5A70,#1B222E 52%,#07090D);border:1px solid rgba(255,255,255,.34);
  box-shadow:inset 0 1px 1px rgba(255,255,255,.45),0 8px 16px rgba(0,0,0,.55),0 0 0 1px rgba(198,255,61,.24)}
.fx-dtp__tick i{position:absolute;inset:11px;border-radius:50%;border:2px solid #C6FF3D;box-shadow:0 0 8px rgba(198,255,61,.6)}
.fx-dtp__tick::before{content:"";position:absolute;left:50%;bottom:100%;width:1.6px;height:22px;margin-left:-0.8px;background:linear-gradient(180deg,transparent,rgba(248,250,252,.6))}

.fx-dtp__plans{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap}
.fx-dtp__plan{position:relative;overflow:hidden;isolation:isolate;appearance:none;display:inline-flex;align-items:center;gap:7px;
  border:1px solid rgba(248,250,252,.2);background:rgba(248,250,252,.05);color:#DDE3EE;cursor:pointer;padding:9px 14px;border-radius:999px;
  font-family:'Switzer','Segoe UI',system-ui,sans-serif;font-size:clamp(11px,2.5cqw,13px);font-weight:600;letter-spacing:-.015em;outline:none;
  transition:transform .34s cubic-bezier(.2,1.5,.4,1),color .28s,border-color .28s,box-shadow .3s}
.fx-dtp__plan::before{content:"";position:absolute;inset:-2px;z-index:-1;background:linear-gradient(120deg,#C6FF3D,#D9FF6E);transform:translateX(-110%) skewX(-18deg);transition:transform .44s cubic-bezier(.2,1.1,.3,1)}
.fx-dtp__plan i{font-style:normal;font-size:.9em;opacity:.7;transition:transform .34s cubic-bezier(.2,1.5,.4,1)}
.fx-dtp__plan:hover,.fx-dtp__plan[aria-pressed="true"]{color:#0F1400;border-color:#C6FF3D;transform:translateY(-2px);box-shadow:0 10px 20px rgba(198,255,61,.18)}
.fx-dtp__plan:hover::before,.fx-dtp__plan[aria-pressed="true"]::before{transform:translateX(0) skewX(-18deg)}
.fx-dtp__plan:hover i,.fx-dtp__plan[aria-pressed="true"] i{transform:rotate(45deg)}
.fx-dtp__plan:active{transform:scale(.96)}
.fx-dtp__plan:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}

.fx-dtp__meta{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:#8B94A6;text-transform:uppercase}
.fx-dtp__meta i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-dtp__hint{position:absolute;left:0;right:0;bottom:12px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@container (max-width:400px){
  .fx-dtp__read{display:none}
  .fx-dtp__pill{height:86px;width:88%}
  .fx-dtp__layer{padding:0 20px}
  .fx-dtp__arrow{width:36px;height:36px;font-size:16px}
  .fx-dtp__center{gap:16px}
  .fx-dtp__top{left:11px;right:11px;top:11px}
  .fx-dtp__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-dtp__pill,.fx-dtp__arrow,.fx-dtp__plan,.fx-dtp__plan::before,.fx-dtp__plan i{transition:none !important}
}
`;

const twHtml = `
<div class="fx-dtp__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-dtp__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <span class="fx-dtp__word pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-bold" aria-hidden="true">FLIP</span>

  <div class="fx-dtp__top pointer-events-none absolute inset-x-4 top-3.5 z-[8] flex items-center justify-between gap-2">
    <span class="fx-dtp__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>INVERSION PILL · 12</span>
    <span class="fx-dtp__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">TICK <b data-angle>+0°</b> · <span data-state>LIME → INK</span></span>
  </div>

  <div class="fx-dtp__center absolute inset-0 z-[4] flex flex-col items-center justify-center gap-5">
    <button class="fx-dtp__pill relative h-[104px] w-[min(82%,440px)] cursor-pointer touch-manipulation overflow-hidden rounded-full border-0 bg-transparent p-0 outline-none" type="button" data-pill aria-pressed="false">
      <span class="fx-dtp__layer fx-dtp__layer--base pointer-events-none absolute inset-0 flex items-center justify-between gap-3" aria-hidden="true">
        <span class="fx-dtp__label whitespace-nowrap font-bold">Start a project</span>
        <span class="fx-dtp__arrow grid size-11 flex-none place-items-center rounded-full font-bold">↗</span>
      </span>
      <span class="fx-dtp__layer fx-dtp__layer--inv pointer-events-none absolute inset-0 z-[2] flex items-center justify-between gap-3" data-inv aria-hidden="true">
        <span class="fx-dtp__label whitespace-nowrap font-bold" data-inv-label>Let\u2019s talk</span>
        <span class="fx-dtp__arrow grid size-11 flex-none place-items-center rounded-full font-bold">↗</span>
      </span>
      <span class="fx-dtp__anchor pointer-events-none absolute left-1/2 top-0 z-[5] -ml-1.5 -mt-1.5 size-3 rounded-full" aria-hidden="true"></span>
      <span class="fx-dtp__tick pointer-events-none absolute left-1/2 top-0 z-[4] -ml-[18px] -mt-[18px] size-9 rounded-full" data-tick aria-hidden="true"><i class="absolute inset-[11px] rounded-full border-2"></i></span>
    </button>

    <div class="fx-dtp__plans flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Plan pills">
      <button class="fx-dtp__plan relative inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 font-semibold" type="button" data-plan="Book a call" aria-pressed="false"><span>Book a call</span><i class="not-italic">↗</i></button>
      <button class="fx-dtp__plan relative inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 font-semibold" type="button" data-plan="See pricing" aria-pressed="false"><span>See pricing</span><i class="not-italic">↗</i></button>
      <button class="fx-dtp__plan relative inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 font-semibold" type="button" data-plan="Get the deck" aria-pressed="false"><span>Get the deck</span><i class="not-italic">↗</i></button>
    </div>

    <div class="fx-dtp__meta inline-flex items-center gap-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]"><i class="size-[5px] rounded-full" aria-hidden="true"></i><span data-meta>Ready when you are</span></div>
  </div>

  <p class="fx-dtp__hint pointer-events-none absolute inset-x-0 bottom-3 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">CORD LINE = CLIP LINE · TICK SWINGS ON A SPRING · CLICK TO INVERT</p>
</div>
`;

const twCss = css;

function setup(root) {
  const pill = root.querySelector('[data-pill]');
  const inv = root.querySelector('[data-inv]');
  const tick = root.querySelector('[data-tick]');
  const angleEl = root.querySelector('[data-angle]');
  const stateEl = root.querySelector('[data-state]');
  const metaEl = root.querySelector('[data-meta]');
  const planBtns = Array.from(root.querySelectorAll('[data-plan]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let pw = 400, ph = 104, bx = 0.7, bxVel = 0, target = 0.7, invert = false;
  let raf = 0, last = 0, alive = true, hover = false;

  function measure() {
    const r = pill.getBoundingClientRect();
    pw = Math.max(120, r.width); ph = Math.max(60, r.height);
    render();
  }

  function clipFor(angle) {
    const ax = pw / 2, ay = 0;
    const dx = Math.sin(angle), dy = Math.cos(angle);
    const pts = [[0, 0], [pw, 0], [pw, ph], [0, ph]];
    const out = [];
    const side = (x, y) => -(dx * (y - ay) - dy * (x - ax));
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
    const px = bx * pw;
    const py = ph * 0.52;
    const angle = Math.atan2(px - pw / 2, py);
    inv.style.clipPath = clipFor(angle);
    tick.style.transform = 'translate3d(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px,0) rotate(' + angle.toFixed(3) + 'rad)';
    const deg = Math.round(angle * 180 / Math.PI);
    angleEl.textContent = (deg >= 0 ? '+' : '−') + Math.abs(deg) + '°';
    stateEl.textContent = bx < 0.5 ? 'INK → LIME' : 'LIME → INK';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    bxVel += ((target - bx) * 64 - bxVel * 8.4) * dt;
    bx += bxVel * dt;
    bx = Math.max(0.08, Math.min(0.92, bx));
    render();
    if (Math.abs(target - bx) < 0.002 && Math.abs(bxVel) < 0.02) {
      bx = target; bxVel = 0; render(); return;
    }
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function go(to) {
    target = to;
    if (reduce) { bx = target; render(); } else start();
  }

  function toggle() {
    invert = !invert;
    pill.setAttribute('aria-pressed', invert ? 'true' : 'false');
    go(invert ? 0.26 : 0.72);
    metaEl.textContent = invert ? 'Say hello — we reply in a day' : 'Ready when you are';
  }

  function onMove(e) {
    if (reduce) return;
    const r = pill.getBoundingClientRect();
    const rel = (e.clientX - r.left) / Math.max(1, r.width);
    hover = true;
    if (!invert) target = Math.max(0.6, Math.min(0.88, 0.72 + (rel - 0.5) * 0.3));
    start();
  }
  function onLeave() {
    hover = false;
    if (!invert) { target = 0.72; start(); }
    void hover;
  }

  pill.addEventListener('click', toggle);
  pill.addEventListener('pointermove', onMove);
  pill.addEventListener('pointerleave', onLeave);
  pill.addEventListener('pointerenter', () => root.classList.add('is-hover'));
  pill.addEventListener('pointerleave', () => root.classList.remove('is-hover'));

  planBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const already = btn.getAttribute('aria-pressed') === 'true';
      planBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', already ? 'false' : 'true');
      metaEl.textContent = already ? 'Ready when you are' : btn.dataset.plan + ' — selected';
    });
  });

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(pill); }
  else window.addEventListener('resize', measure);
  measure();
  if (!reduce) start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    pill.removeEventListener('click', toggle);
    pill.removeEventListener('pointermove', onMove);
    pill.removeEventListener('pointerleave', onLeave);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dtp',
  componentName: 'DualToneInversionPill'
});

export const mount = component.mount;
export const code = component.code;
export default component;
