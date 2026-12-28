import { define } from '../_kit.js';

/* 09 — Curtain blade split card
   A before/after card split by a plumb-blade: a cord drops from the card's top
   pivot to a brass bob. Drag the bob sideways and the blade tilts from the
   pivot while both card faces clip diagonally along the blade line — lime
   "Before" on one side, obsidian "After" on the other. */

export const meta = {
  slug: 'curtain-blade-split-card',
  name: 'Curtain blade split card',
  group: 'Kinetic Wipe & Clip-Path Reveals',
  blurb: 'A before/after card is split by a hanging plumb-blade. Drag the brass bob sideways and the blade tilts from its top pivot while the two faces clip diagonally along the blade — lime \u201cBefore\u201d on one side, obsidian \u201cAfter\u201d on the other.',
  hint: 'drag the brass bob · Before / 50·50 / After presets · arrow keys tilt'
};

const html = `
<div class="fx-cbs__inner" data-root>
  <div class="fx-cbs__bg" aria-hidden="true"></div>

  <div class="fx-cbs__top">
    <span class="fx-cbs__tag"><i aria-hidden="true"></i>CURTAIN BLADE · 09</span>
    <span class="fx-cbs__read">SPLIT <b data-split>50%</b> · TILT <b data-angle>0°</b></span>
  </div>

  <div class="fx-cbs__card" data-card>
    <div class="fx-cbs__layer fx-cbs__layer--before" data-before>
      <span class="fx-cbs__badge">BEFORE</span>
      <div class="fx-cbs__copy">
        <strong>NEED A<br />REBRAND?</strong>
        <span>Scattered assets · slow pages · no system</span>
      </div>
      <span class="fx-cbs__stamp">01 / DRAFT</span>
    </div>
    <div class="fx-cbs__layer fx-cbs__layer--after" data-after>
      <span class="fx-cbs__badge fx-cbs__badge--lime">AFTER</span>
      <div class="fx-cbs__copy">
        <strong>BRAND,<br />DELIVERED.</strong>
        <span>One system · 48-hour pages · motion baked in</span>
      </div>
      <span class="fx-cbs__cta">Book a call ↗</span>
    </div>

    <svg class="fx-cbs__blade" data-cord viewBox="0 0 520 280" preserveAspectRatio="none" aria-hidden="true">
      <line data-blade-line x1="260" y1="0" x2="260" y2="250"></line>
    </svg>
    <span class="fx-cbs__pivot" data-pivot aria-hidden="true"></span>
    <button class="fx-cbs__bob" type="button" data-bob aria-label="Drag the brass bob sideways to tilt the curtain blade. Arrow keys move it.">
      <i aria-hidden="true"></i>
    </button>
  </div>

  <div class="fx-cbs__bottom">
    <div class="fx-cbs__presets" role="group" aria-label="Split presets">
      <button class="fx-cbs__btn" type="button" data-set="0.14">Before</button>
      <button class="fx-cbs__btn" type="button" data-set="0.5" aria-pressed="true">50 · 50</button>
      <button class="fx-cbs__btn" type="button" data-set="0.86">After</button>
    </div>
  </div>
  <p class="fx-cbs__hint">BLADE PIVOTS AT CARD TOP · BOTH FACES CLIP ALONG THE BLADE LINE</p>
</div>
`;

const css = `
.fx-cbs{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#09090B;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-cbs,.fx-cbs *,.fx-cbs *::before,.fx-cbs *::after{box-sizing:border-box}
.fx-cbs__inner{position:absolute;inset:0;overflow:hidden}
.fx-cbs__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(80% 70% at 50% 50%,rgba(198,255,61,.1),transparent 62%),linear-gradient(180deg,#12141B 0%,#08090C 100%)}
.fx-cbs__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:linear-gradient(rgba(248,250,252,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(248,250,252,.045) 1px,transparent 1px);
  background-size:28px 28px;mask-image:radial-gradient(72% 72% at 50% 50%,#000,transparent 84%);-webkit-mask-image:radial-gradient(72% 72% at 50% 50%,#000,transparent 84%)}

.fx-cbs__top{position:absolute;left:16px;right:16px;top:14px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-cbs__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-cbs__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-cbs__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-cbs__read b{color:#C6FF3D}

.fx-cbs__card{position:absolute;left:50%;top:54px;transform:translateX(-50%);width:min(86%,560px);height:calc(100% - 116px);min-height:170px;
  border-radius:22px;overflow:hidden;border:1px solid rgba(248,250,252,.16);
  box-shadow:0 24px 50px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.14)}
.fx-cbs__layer{position:absolute;inset:0;padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between;will-change:clip-path}
.fx-cbs__layer--before{background:
  radial-gradient(90% 80% at 24% 16%,rgba(255,255,255,.34),transparent 58%),#C6FF3D;color:#0F1400}
.fx-cbs__layer--before::after{content:"";position:absolute;inset:0;pointer-events:none;
  background-image:radial-gradient(rgba(15,20,0,.16) 1px,transparent 1.2px);background-size:22px 22px;opacity:.7}
.fx-cbs__layer--after{background:
  radial-gradient(90% 80% at 78% 18%,rgba(198,255,61,.2),transparent 56%),#0F1400;color:#F8FAFC;z-index:2}
.fx-cbs__layer--after::after{content:"";position:absolute;inset:0;pointer-events:none;
  background-image:radial-gradient(rgba(198,255,61,.18) 1px,transparent 1.2px);background-size:22px 22px;opacity:.6}
.fx-cbs__badge{align-self:flex-start;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.18em;padding:4px 8px;border-radius:999px;
  border:1px solid rgba(15,20,0,.42);background:rgba(255,255,255,.36);color:#0F1400;position:relative;z-index:1}
.fx-cbs__badge--lime{color:#C6FF3D;border-color:rgba(198,255,61,.46);background:rgba(198,255,61,.08)}
.fx-cbs__copy{position:relative;z-index:1;display:grid;gap:6px;max-width:78%}
.fx-cbs__copy strong{font-size:clamp(24px,7.2cqw,50px);font-weight:700;letter-spacing:-.055em;line-height:.9;text-transform:uppercase}
.fx-cbs__copy span{font-size:clamp(9px,2cqw,12.5px);line-height:1.45;opacity:.78;letter-spacing:-.005em}
.fx-cbs__stamp{position:absolute;right:16px;bottom:14px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.12em;color:rgba(15,20,0,.6);z-index:1}
.fx-cbs__cta{position:absolute;right:16px;bottom:12px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;font-weight:700;
  padding:6px 10px;border-radius:999px;background:#C6FF3D;color:#0F1400;z-index:1}

.fx-cbs__blade{position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none;overflow:visible}
.fx-cbs__blade line{stroke:#F8FAFC;stroke-width:2.2px;stroke-linecap:round;filter:drop-shadow(0 0 6px rgba(15,20,0,.55))}
.fx-cbs__pivot{position:absolute;left:50%;top:-5px;width:16px;height:16px;margin-left:-8px;border-radius:50%;z-index:5;pointer-events:none;
  background:conic-gradient(from 200deg,#F8FAFC,#94A3B8 30%,#F8FAFC 52%,#64748B 76%,#F8FAFC);box-shadow:0 0 0 3px #0B0D10,0 3px 6px rgba(0,0,0,.5)}
.fx-cbs__bob{position:absolute;left:0;top:0;z-index:6;width:44px;height:44px;padding:0;border:0;border-radius:50%;cursor:grab;touch-action:none;outline:none;
  background:conic-gradient(from 210deg,#FFE9A8,#D4A017 26%,#FFF3C4 48%,#9A6E0A 72%,#FFE9A8);box-shadow:inset 0 2px 3px rgba(255,255,255,.7),inset 0 -4px 7px rgba(0,0,0,.42),0 8px 14px rgba(0,0,0,.5);
  transition:box-shadow .25s,filter .25s}
.fx-cbs__bob i{position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:radial-gradient(circle at 34% 30%,#FFF7DA,#B8860B 70%);box-shadow:inset 0 1px 1px rgba(255,255,255,.8)}
.fx-cbs__bob:hover{filter:brightness(1.14);box-shadow:inset 0 2px 3px rgba(255,255,255,.8),inset 0 -4px 7px rgba(0,0,0,.42),0 10px 16px rgba(0,0,0,.55),0 0 0 4px rgba(198,255,61,.55)}
.fx-cbs__bob:active{cursor:grabbing}
.fx-cbs__bob:focus-visible{box-shadow:0 0 0 3px #38BDF8,0 0 0 6px #0B0E13,0 10px 16px rgba(0,0,0,.5)}

.fx-cbs__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:9;display:flex;align-items:center;justify-content:center}
.fx-cbs__presets{display:flex;align-items:center;gap:6px}
.fx-cbs__btn{appearance:none;border:1px solid rgba(248,250,252,.26);background:rgba(248,250,252,.07);color:#D5DBE6;cursor:pointer;padding:7px 12px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.04em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,color .22s,border-color .22s,box-shadow .25s}
.fx-cbs__btn:hover{transform:translateY(-2px);background:#C6FF3D;border-color:#C6FF3D;color:#0F1400;box-shadow:0 8px 16px rgba(198,255,61,.22)}
.fx-cbs__btn:active{transform:scale(.95)}
.fx-cbs__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-cbs__btn[aria-pressed="true"]{background:#C6FF3D;border-color:#C6FF3D;color:#0F1400}
.fx-cbs__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@container (max-width:400px){
  .fx-cbs__read{display:none}
  .fx-cbs__card{top:48px;height:calc(100% - 108px);width:90%}
  .fx-cbs__copy strong{font-size:clamp(22px,8cqw,34px)}
  .fx-cbs__copy span{font-size:8.5px}
  .fx-cbs__btn{padding:6px 9px;font-size:7.5px}
  .fx-cbs__bottom{bottom:24px}
  .fx-cbs__top{left:11px;right:11px;top:11px}
  .fx-cbs__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-cbs__bob,.fx-cbs__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-cbs__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-cbs__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-cbs__top pointer-events-none absolute inset-x-4 top-3.5 z-[8] flex items-center justify-between gap-2">
    <span class="fx-cbs__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>CURTAIN BLADE · 09</span>
    <span class="fx-cbs__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">SPLIT <b data-split>50%</b> · TILT <b data-angle>0°</b></span>
  </div>

  <div class="fx-cbs__card absolute left-1/2 top-[54px]" data-card>
    <div class="fx-cbs__layer fx-cbs__layer--before absolute inset-0 flex flex-col justify-between" data-before>
      <span class="fx-cbs__badge relative z-[1] self-start rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.18em]">BEFORE</span>
      <div class="fx-cbs__copy relative z-[1] grid gap-1.5">
        <strong class="font-bold uppercase">NEED A<br />REBRAND?</strong>
        <span>Scattered assets · slow pages · no system</span>
      </div>
      <span class="fx-cbs__stamp absolute bottom-3.5 right-4 z-[1] font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.12em]">01 / DRAFT</span>
    </div>
    <div class="fx-cbs__layer fx-cbs__layer--after absolute inset-0 z-[2] flex flex-col justify-between" data-after>
      <span class="fx-cbs__badge fx-cbs__badge--lime relative z-[1] self-start rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.18em]">AFTER</span>
      <div class="fx-cbs__copy relative z-[1] grid gap-1.5">
        <strong class="font-bold uppercase">BRAND,<br />DELIVERED.</strong>
        <span>One system · 48-hour pages · motion baked in</span>
      </div>
      <span class="fx-cbs__cta absolute bottom-3 right-4 z-[1] rounded-full px-2.5 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8px] font-bold tracking-[0.06em]">Book a call ↗</span>
    </div>

    <svg class="fx-cbs__blade pointer-events-none absolute inset-0 z-[4] size-full overflow-visible" data-cord viewBox="0 0 520 280" preserveAspectRatio="none" aria-hidden="true">
      <line data-blade-line x1="260" y1="0" x2="260" y2="250"></line>
    </svg>
    <span class="fx-cbs__pivot pointer-events-none absolute left-1/2 top-[-5px] z-[5] size-4 -ml-2 rounded-full" data-pivot aria-hidden="true"></span>
    <button class="fx-cbs__bob absolute left-0 top-0 z-[6] cursor-grab touch-none rounded-full border-0 p-0 outline-none" type="button" data-bob aria-label="Drag the brass bob sideways to tilt the curtain blade. Arrow keys move it.">
      <i class="absolute left-1/2 top-1/2 -ml-1.5 -mt-1.5 block size-3 rounded-full" aria-hidden="true"></i>
    </button>
  </div>

  <div class="fx-cbs__bottom absolute inset-x-3.5 bottom-6 z-[9] flex items-center justify-center">
    <div class="fx-cbs__presets flex items-center gap-1.5" role="group" aria-label="Split presets">
      <button class="fx-cbs__btn cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-set="0.14">Before</button>
      <button class="fx-cbs__btn cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-set="0.5" aria-pressed="true">50 · 50</button>
      <button class="fx-cbs__btn cursor-pointer rounded-full border px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold" type="button" data-set="0.86">After</button>
    </div>
  </div>
  <p class="fx-cbs__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">BLADE PIVOTS AT CARD TOP · BOTH FACES CLIP ALONG THE BLADE LINE</p>
</div>
`;

const twCss = css;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const before = root.querySelector('[data-before]');
  const after = root.querySelector('[data-after]');
  const bladeSvg = root.querySelector('[data-cord]');
  const line = root.querySelector('[data-blade-line]');
  const pivot = root.querySelector('[data-pivot]');
  const bob = root.querySelector('[data-bob]');
  const splitEl = root.querySelector('[data-split]');
  const angleEl = root.querySelector('[data-angle]');
  const setBtns = Array.from(root.querySelectorAll('[data-set]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let cw = 400, ch = 240;
  let f = 0.5, fTarget = 0.5, vel = 0, yaw = 0, yawVel = 0;
  let dragging = false, raf = 0, last = 0, alive = true;

  function measure() {
    const r = card.getBoundingClientRect();
    cw = Math.max(120, r.width); ch = Math.max(100, r.height);
    bladeSvg.setAttribute('viewBox', '0 0 ' + cw.toFixed(0) + ' ' + ch.toFixed(0));
    render();
  }

  function geometry() {
    const by = ch * 0.86;
    const bx = cw * (0.12 + 0.76 * f);
    const px = cw / 2;
    const dx = bx - px, dy = by;
    const len = Math.hypot(dx, dy) || 1;
    return { bx: bx, by: by, px: px, nx: dx / len, ny: dy / len, tilt: Math.atan2(dx, dy) };
  }

  function clipFor(nx, ny, px, keepLeft) {
    const pts = [[0, 0], [cw, 0], [cw, ch], [0, ch]];
    const out = [];
    const side = (x, y) => (nx * (y - 0) - ny * (x - px)) * (keepLeft ? 1 : -1);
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
    const g = geometry();
    before.style.clipPath = clipFor(g.nx, g.ny, g.px, true);
    after.style.clipPath = clipFor(g.nx, g.ny, g.px, false);
    line.setAttribute('x1', g.px.toFixed(1)); line.setAttribute('y1', '0');
    line.setAttribute('x2', g.bx.toFixed(1)); line.setAttribute('y2', g.by.toFixed(1));
    pivot.style.left = (g.px / cw * 100).toFixed(2) + '%';
    bob.style.transform = 'translate3d(' + (g.bx - 22).toFixed(1) + 'px,' + (g.by - 22).toFixed(1) + 'px,0) rotate(' + (g.tilt * 18).toFixed(1) + 'deg)';
    splitEl.textContent = Math.round(f * 100) + '%';
    const deg = Math.round(g.tilt * 180 / Math.PI);
    angleEl.textContent = (deg >= 0 ? '+' : '−') + Math.abs(deg) + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    if (!dragging) {
      vel += ((fTarget - f) * 26 - vel * 5.6) * dt;
      f += vel * dt;
      f = Math.max(0.04, Math.min(0.96, f));
    }
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function syncBtns(val) {
    setBtns.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.set) === val)));
  }

  function setTo(value) {
    fTarget = value;
    syncBtns(value);
    if (reduce) { f = value; render(); } else start();
  }

  function onDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    dragging = true;
    if (bob.setPointerCapture) { try { bob.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
    root.classList.add('is-grabbing');
  }
  function onMove(e) {
    if (!dragging) return;
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    f = Math.max(0.04, Math.min(0.96, (x - cw * 0.12) / (cw * 0.76)));
    fTarget = f; vel = 0;
    syncBtns(-1);
    render();
  }
  function onUp() {
    if (!dragging) return;
    dragging = false;
    root.classList.remove('is-grabbing');
    fTarget = f;
  }
  function onKey(e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const dir = e.key === 'ArrowLeft' ? -1 : 1;
    setTo(Math.max(0.04, Math.min(0.96, Math.round((f + dir * 0.08) * 100) / 100)));
  }

  bob.addEventListener('pointerdown', onDown);
  bob.addEventListener('pointermove', onMove);
  bob.addEventListener('pointerup', onUp);
  bob.addEventListener('pointercancel', onUp);
  bob.addEventListener('keydown', onKey);
  bob.addEventListener('pointerenter', () => root.classList.add('is-hover'));
  bob.addEventListener('pointerleave', () => root.classList.remove('is-hover'));
  setBtns.forEach((b) => b.addEventListener('click', () => setTo(Number(b.dataset.set))));

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(card); }
  else window.addEventListener('resize', measure);
  measure();
  if (!reduce) start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    bob.removeEventListener('pointerdown', onDown);
    bob.removeEventListener('pointermove', onMove);
    bob.removeEventListener('pointerup', onUp);
    bob.removeEventListener('pointercancel', onUp);
    bob.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cbs',
  componentName: 'CurtainBladeSplitCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
