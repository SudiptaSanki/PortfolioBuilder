import { define } from '../_kit.js';

/* 11 — Elastic band accordion
   A four-item accordion held open by an elastic band. Expand an item and the
   lime band stretches around it with spring overshoot; a small medallion
   weight hangs from the band's lowest point and swings from the jolt. */

export const meta = {
  slug: 'elastic-band-accordion',
  name: 'Elastic band accordion',
  group: 'Kinetic Wipe & Clip-Path Reveals',
  blurb: 'A four-question accordion stretched open by a lime elastic band. Opening an item lets the band sag around it with spring overshoot while a small medallion weight hangs from the low point and swings from the jolt.',
  hint: 'click a header or use arrow keys · the band stretches and the weight swings'
};

const html = `
<div class="fx-eba__inner" data-root>
  <div class="fx-eba__bg" aria-hidden="true"></div>
  <span class="fx-eba__word" aria-hidden="true">STRETCH</span>

  <div class="fx-eba__top">
    <span class="fx-eba__tag"><i aria-hidden="true"></i>ELASTIC ACCORDION · 11</span>
    <span class="fx-eba__read">OPEN <b data-open>01</b> / 04 · BAND <b data-band>0px</b></span>
  </div>

  <div class="fx-eba__list" data-list>
    <div class="fx-eba__item is-open" data-item="0">
      <button class="fx-eba__head" type="button" data-head="0" aria-expanded="true"><span>1 · What do you need?</span><i aria-hidden="true"></i></button>
      <div class="fx-eba__panel" data-panel><p>A brand, a site, or the whole system. Start with the piece that is leaking the most time.</p></div>
    </div>
    <div class="fx-eba__item" data-item="1">
      <button class="fx-eba__head" type="button" data-head="1" aria-expanded="false"><span>2 · How fast can it ship?</span><i aria-hidden="true"></i></button>
      <div class="fx-eba__panel" data-panel><p>Most landing pages go live in 48 hours; a full design system runs two to three weeks.</p></div>
    </div>
    <div class="fx-eba__item" data-item="2">
      <button class="fx-eba__head" type="button" data-head="2" aria-expanded="false"><span>3 · What does it cost?</span><i aria-hidden="true"></i></button>
      <div class="fx-eba__panel" data-panel><p>Fixed scope, fixed price. The band only stretches as far as the brief you approve.</p></div>
    </div>
    <div class="fx-eba__item" data-item="3">
      <button class="fx-eba__head" type="button" data-head="3" aria-expanded="false"><span>4 · Who does the work?</span><i aria-hidden="true"></i></button>
      <div class="fx-eba__panel" data-panel><p>One small studio: strategy, design and front-end engineering, with motion baked in from day one.</p></div>
    </div>
  </div>

  <svg class="fx-eba__band" data-band-svg viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <path data-band-path d="M60 120 Q330 120 600 120" fill="none"></path>
    <path data-band-hi d="M60 120 Q330 120 600 120" fill="none"></path>
    <line data-weight-cord x1="330" y1="120" x2="330" y2="150"></line>
  </svg>

  <div class="fx-eba__weight" data-weight aria-hidden="true">
    <span class="fx-eba__weight-gloss"></span>
    <span class="fx-eba__weight-ring"></span>
  </div>

  <p class="fx-eba__hint">BAND SAG = OPEN PANEL HEIGHT · SPRING k = 60 · WEIGHT PENDULUM</p>
</div>
`;

const css = `
.fx-eba{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#09090B;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-eba,.fx-eba *,.fx-eba *::before,.fx-eba *::after{box-sizing:border-box}
.fx-eba__inner{position:absolute;inset:0;overflow:hidden}
.fx-eba__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 70% at 50% 54%,rgba(198,255,61,.14),transparent 62%),radial-gradient(50% 44% at 88% 10%,rgba(56,189,248,.1),transparent 64%),linear-gradient(180deg,#11141B 0%,#08090C 100%)}
.fx-eba__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:linear-gradient(rgba(248,250,252,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(248,250,252,.045) 1px,transparent 1px);
  background-size:28px 28px;mask-image:radial-gradient(72% 72% at 50% 52%,#000,transparent 84%);-webkit-mask-image:radial-gradient(72% 72% at 50% 52%,#000,transparent 84%)}
.fx-eba__word{position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);font-size:clamp(46px,15cqw,116px);font-weight:700;letter-spacing:-.07em;
  color:rgba(248,250,252,.038);white-space:nowrap;pointer-events:none}

.fx-eba__top{position:absolute;left:16px;right:16px;top:14px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-eba__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-eba__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-eba__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-eba__read b{color:#C6FF3D}

.fx-eba__list{position:absolute;left:50%;top:56px;transform:translateX(-50%);width:min(86%,520px);z-index:4;display:flex;flex-direction:column;gap:6px}
.fx-eba__item{border-radius:14px;border:1px solid rgba(248,250,252,.13);background:rgba(17,21,29,.9);overflow:hidden;position:relative;z-index:4;
  transition:border-color .3s,box-shadow .3s,background .3s}
.fx-eba__item.is-open{border-color:rgba(198,255,61,.44);background:rgba(15,20,0,.78);box-shadow:0 14px 30px rgba(0,0,0,.4),0 0 0 1px rgba(198,255,61,.12);margin-bottom:30px}
.fx-eba__head{appearance:none;width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 14px;border:0;background:transparent;
  color:#E6EAF2;font-family:'Switzer','Segoe UI',system-ui,sans-serif;font-size:clamp(12px,2.9cqw,14.5px);font-weight:600;letter-spacing:-.02em;text-align:left;cursor:pointer;outline:none;
  transition:color .22s,background .22s,padding .25s}
.fx-eba__head:hover{color:#C6FF3D;background:rgba(198,255,61,.09)}
.fx-eba__head:focus-visible{box-shadow:inset 0 0 0 2px #38BDF8}
.fx-eba__item.is-open .fx-eba__head{color:#C6FF3D}
.fx-eba__head i{position:relative;flex:none;width:18px;height:18px;border-radius:50%;border:1px solid rgba(248,250,252,.28);background:rgba(248,250,252,.06);
  transition:transform .45s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s}
.fx-eba__head i::before,.fx-eba__head i::after{content:"";position:absolute;left:50%;top:50%;background:#C6FF3D;border-radius:2px;transform:translate(-50%,-50%);transition:background .25s}
.fx-eba__head i::before{width:8px;height:1.5px}
.fx-eba__head i::after{width:1.5px;height:8px}
.fx-eba__head:hover i{transform:scale(1.15);background:rgba(198,255,61,.2);border-color:rgba(198,255,61,.6)}
.fx-eba__item.is-open .fx-eba__head i{transform:rotate(135deg);background:#C6FF3D;border-color:#C6FF3D}
.fx-eba__item.is-open .fx-eba__head i::before,.fx-eba__item.is-open .fx-eba__head i::after{background:#0F1400}
.fx-eba__panel{max-height:0;overflow:hidden;transition:max-height .56s cubic-bezier(.2,1.3,.3,1)}
.fx-eba__item.is-open .fx-eba__panel{max-height:120px}
.fx-eba__panel p{margin:0;padding:0 14px 13px;font-size:clamp(9.5px,2.3cqw,11.5px);line-height:1.55;color:#A8B3C5}

.fx-eba__band{position:absolute;inset:0;width:100%;height:100%;z-index:5;pointer-events:none;overflow:visible}
.fx-eba__band [data-band-path]{stroke:#C6FF3D;stroke-width:5px;stroke-linecap:round;filter:drop-shadow(0 4px 8px rgba(0,0,0,.45))}
.fx-eba__band [data-band-hi]{stroke:rgba(255,255,255,.55);stroke-width:1.2px;stroke-linecap:round}
.fx-eba__band line{stroke:#C6FF3D;stroke-width:2px;stroke-linecap:round}
.fx-eba__weight{position:absolute;left:0;top:0;z-index:6;width:26px;height:26px;border-radius:50%;pointer-events:none;will-change:transform;
  background:radial-gradient(120% 100% at 30% 24%,#3B4A18,#1B2309 52%,#070903);border:1px solid rgba(255,255,255,.28);
  box-shadow:inset 0 1px 1px rgba(255,255,255,.45),inset 0 -4px 7px rgba(0,0,0,.55),0 8px 14px rgba(0,0,0,.5)}
.fx-eba__weight-gloss{position:absolute;inset:0;border-radius:50%;background:radial-gradient(60% 44% at 30% 20%,rgba(255,255,255,.6),transparent 66%);mix-blend-mode:screen}
.fx-eba__weight-ring{position:absolute;inset:7px;border-radius:50%;border:1.6px solid #C6FF3D}
.fx-eba__hint{position:absolute;left:0;right:0;bottom:12px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@container (max-width:400px){
  .fx-eba__read{display:none}
  .fx-eba__list{top:50px;width:90%}
  .fx-eba__head{padding:10px 11px;font-size:11.5px}
  .fx-eba__panel p{padding:0 11px 11px;font-size:9.5px}
  .fx-eba__top{left:11px;right:11px;top:11px}
  .fx-eba__tag{font-size:7px;padding:4px 7px}
}
@media (prefers-reduced-motion: reduce){
  .fx-eba__item,.fx-eba__head,.fx-eba__head i,.fx-eba__panel{transition:none !important}
}
`;

const twHtml = `
<div class="fx-eba__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-eba__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <span class="fx-eba__word pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 font-bold" aria-hidden="true">STRETCH</span>

  <div class="fx-eba__top pointer-events-none absolute inset-x-4 top-3.5 z-[8] flex items-center justify-between gap-2">
    <span class="fx-eba__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>ELASTIC ACCORDION · 11</span>
    <span class="fx-eba__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">OPEN <b data-open>01</b> / 04 · BAND <b data-band>0px</b></span>
  </div>

  <div class="fx-eba__list absolute left-1/2 top-14 z-[4] flex -translate-x-1/2 flex-col gap-1.5" data-list>
    <div class="fx-eba__item is-open relative z-[4] overflow-hidden rounded-[14px] border" data-item="0">
      <button class="fx-eba__head flex w-full cursor-pointer items-center justify-between gap-2.5 border-0 bg-transparent px-3.5 py-2.5 text-left font-semibold" type="button" data-head="0" aria-expanded="true"><span>1 · What do you need?</span><i class="relative size-[18px] flex-none rounded-full border" aria-hidden="true"></i></button>
      <div class="fx-eba__panel overflow-hidden" data-panel><p class="m-0 px-3.5 pb-3">A brand, a site, or the whole system. Start with the piece that is leaking the most time.</p></div>
    </div>
    <div class="fx-eba__item relative z-[4] overflow-hidden rounded-[14px] border" data-item="1">
      <button class="fx-eba__head flex w-full cursor-pointer items-center justify-between gap-2.5 border-0 bg-transparent px-3.5 py-2.5 text-left font-semibold" type="button" data-head="1" aria-expanded="false"><span>2 · How fast can it ship?</span><i class="relative size-[18px] flex-none rounded-full border" aria-hidden="true"></i></button>
      <div class="fx-eba__panel overflow-hidden" data-panel><p class="m-0 px-3.5 pb-3">Most landing pages go live in 48 hours; a full design system runs two to three weeks.</p></div>
    </div>
    <div class="fx-eba__item relative z-[4] overflow-hidden rounded-[14px] border" data-item="2">
      <button class="fx-eba__head flex w-full cursor-pointer items-center justify-between gap-2.5 border-0 bg-transparent px-3.5 py-2.5 text-left font-semibold" type="button" data-head="2" aria-expanded="false"><span>3 · What does it cost?</span><i class="relative size-[18px] flex-none rounded-full border" aria-hidden="true"></i></button>
      <div class="fx-eba__panel overflow-hidden" data-panel><p class="m-0 px-3.5 pb-3">Fixed scope, fixed price. The band only stretches as far as the brief you approve.</p></div>
    </div>
    <div class="fx-eba__item relative z-[4] overflow-hidden rounded-[14px] border" data-item="3">
      <button class="fx-eba__head flex w-full cursor-pointer items-center justify-between gap-2.5 border-0 bg-transparent px-3.5 py-2.5 text-left font-semibold" type="button" data-head="3" aria-expanded="false"><span>4 · Who does the work?</span><i class="relative size-[18px] flex-none rounded-full border" aria-hidden="true"></i></button>
      <div class="fx-eba__panel overflow-hidden" data-panel><p class="m-0 px-3.5 pb-3">One small studio: strategy, design and front-end engineering, with motion baked in from day one.</p></div>
    </div>
  </div>

  <svg class="fx-eba__band pointer-events-none absolute inset-0 z-[5] size-full overflow-visible" data-band-svg viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <path data-band-path d="M60 120 Q330 120 600 120" fill="none"></path>
    <path data-band-hi d="M60 120 Q330 120 600 120" fill="none"></path>
    <line data-weight-cord x1="330" y1="120" x2="330" y2="150"></line>
  </svg>

  <div class="fx-eba__weight pointer-events-none absolute left-0 top-0 z-[6] rounded-full" data-weight aria-hidden="true">
    <span class="fx-eba__weight-gloss absolute inset-0 rounded-full"></span>
    <span class="fx-eba__weight-ring absolute inset-[7px] rounded-full border-[1.6px]"></span>
  </div>

  <p class="fx-eba__hint pointer-events-none absolute inset-x-0 bottom-3 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">BAND SAG = OPEN PANEL HEIGHT · SPRING k = 60 · WEIGHT PENDULUM</p>
</div>
`;

const twCss = css;

function setup(root) {
  const list = root.querySelector('[data-list]');
  const svg = root.querySelector('[data-band-svg]');
  const bandPath = root.querySelector('[data-band-path]');
  const bandHi = root.querySelector('[data-band-hi]');
  const cord = root.querySelector('[data-weight-cord]');
  const weight = root.querySelector('[data-weight]');
  const openEl = root.querySelector('[data-open]');
  const bandEl = root.querySelector('[data-band]');
  const heads = Array.from(root.querySelectorAll('[data-head]'));
  const items = Array.from(root.querySelectorAll('[data-item]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let active = 0, sag = 60, sagVel = 0, targetSag = 60, ang = 0.2, angVel = 0;
  let W = 660, H = 432, raf = 0, last = 0, alive = true, followUntil = 0;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    svg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    render();
  }

  function activeGeom() {
    const lr = list.getBoundingClientRect();
    const rr = root.getBoundingClientRect();
    const head = heads[active];
    const item = items[active];
    const hr = head.getBoundingClientRect();
    const ir = item.getBoundingClientRect();
    return {
      left: lr.left - rr.left,
      right: lr.right - rr.left,
      top: hr.bottom - rr.top,
      bottom: ir.bottom - rr.top,
      panelH: Math.max(0, ir.bottom - hr.bottom)
    };
  }

  function render() {
    const g = activeGeom();
    const mid = (g.left + g.right) / 2;
    const half = (g.right - g.left) / 2;
    const y = g.bottom;
    const d = 'M' + g.left.toFixed(1) + ' ' + y.toFixed(1) + ' Q' + mid.toFixed(1) + ' ' + (y + 2 * sag).toFixed(1) + ' ' + g.right.toFixed(1) + ' ' + y.toFixed(1);
    bandPath.setAttribute('d', d);
    bandHi.setAttribute('d', d);
    const ax = mid + Math.sin(ang) * 20;
    const ay = y + sag + Math.cos(ang) * 20;
    cord.setAttribute('x1', mid.toFixed(1)); cord.setAttribute('y1', (y + sag).toFixed(1));
    cord.setAttribute('x2', ax.toFixed(1)); cord.setAttribute('y2', ay.toFixed(1));
    weight.style.transform = 'translate3d(' + (ax - 12).toFixed(1) + 'px,' + (ay - 12).toFixed(1) + 'px,0) rotate(' + ang.toFixed(3) + 'rad)';
    bandEl.textContent = Math.round(Math.max(0, sag)) + 'px';
    openEl.textContent = '0' + (active + 1);
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    if (performance.now() < followUntil) refreshTarget();
    sagVel += ((targetSag - sag) * 60 - sagVel * 7.4) * dt;
    sag += sagVel * dt;
    angVel += (-6.5 * ang - 0.7 * angVel) * dt;
    ang += angVel * dt;
    ang = Math.max(-0.9, Math.min(0.9, ang));
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function refreshTarget() {
    const g = activeGeom();
    targetSag = 13 + Math.min(7, g.panelH * 0.04);
  }

  function open(index, focus) {
    if (index === active) {
      if (focus) heads[index].focus();
      return;
    }
    const prevSag = targetSag;
    active = (index + items.length) % items.length;
    items.forEach((item, i) => {
      const on = i === active;
      item.classList.toggle('is-open', on);
      heads[i].setAttribute('aria-expanded', on ? 'true' : 'false');
    });
    openEl.textContent = '0' + (active + 1);
    if (focus) heads[active].focus();
    refreshTarget();
    if (reduce) {
      sag = targetSag; sagVel = 0; ang = 0.22; angVel = 0;
      render();
      return;
    }
    // kick the weight in the direction the band moved
    angVel = (targetSag > prevSag ? 1 : -1) * 1.5;
    followUntil = performance.now() + 640;
    start();
  }

  heads.forEach((head, i) => {
    head.addEventListener('click', () => {
      open(i, false);
      followUntil = performance.now() + 620;
    });
    head.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const dir = e.key === 'ArrowDown' ? 1 : -1;
        const next = (i + dir + heads.length) % heads.length;
        open(next, true);
        followUntil = performance.now() + 620;
      }
    });
  });

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  measure();
  refreshTarget();
  sag = targetSag;
  render();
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
  rootClass: 'fx-eba',
  componentName: 'ElasticBandAccordion'
});

export const mount = component.mount;
export const code = component.code;
export default component;
