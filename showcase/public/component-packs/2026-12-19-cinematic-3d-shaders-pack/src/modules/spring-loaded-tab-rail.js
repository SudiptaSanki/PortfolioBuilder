import { define } from '../_kit.js';

/* 15 — Spring-loaded tab rail
   A four-tab rail whose indicator is a spring, not a transition: it
   overshoots the tab and settles. Real tablist semantics — arrows walk
   the tabs, Home / End jump, the panel below swaps with the selection. */

export const meta = {
  slug: 'spring-loaded-tab-rail',
  name: 'Spring-loaded tab rail',
  group: 'Physics & Tactile Controls',
  blurb: 'A four-tab rail with an indicator driven by a damped spring, so it overshoots and settles on every switch. Real tablist keyboard model: arrows walk the tabs, Home and End jump, and the panel swaps its slate with the selection.',
  hint: 'click tabs · ← → walk · Home / End'
};

const html = `
<div class="fx-sr" data-root>
  <div class="fx-sr__rail" role="tablist" aria-label="Camera settings" data-rail>
    <span class="fx-sr__pill" data-pill aria-hidden="true"></span>
    <button class="fx-sr__tab" type="button" role="tab" id="fx-sr-tab-0" aria-selected="true" aria-controls="fx-sr-panel" tabindex="0" data-tab="0">Frame</button>
    <button class="fx-sr__tab" type="button" role="tab" id="fx-sr-tab-1" aria-selected="false" aria-controls="fx-sr-panel" tabindex="-1" data-tab="1">Grade</button>
    <button class="fx-sr__tab" type="button" role="tab" id="fx-sr-tab-2" aria-selected="false" aria-controls="fx-sr-panel" tabindex="-1" data-tab="2">LUT</button>
    <button class="fx-sr__tab" type="button" role="tab" id="fx-sr-tab-3" aria-selected="false" aria-controls="fx-sr-panel" tabindex="-1" data-tab="3">Audio</button>
  </div>

  <div class="fx-sr__panel" role="tabpanel" id="fx-sr-panel" aria-labelledby="fx-sr-tab-0" data-panel>
    <div class="fx-sr__head">
      <span class="fx-sr__index" data-index>01</span>
      <div>
        <h3 class="fx-sr__title" data-title>Frame rate &amp; shutter</h3>
        <p class="fx-sr__copy" data-copy>24 fps base with a 180° shutter; the 2.39:1 gate crops in camera.</p>
      </div>
    </div>
    <div class="fx-sr__stats">
      <span><b data-k1>24.00</b><i data-v1>FPS</i></span>
      <span><b data-k2>180°</b><i data-v2>SHUTTER</i></span>
      <span><b data-k3>2.39</b><i data-v3>ASPECT</i></span>
    </div>
    <div class="fx-sr__bars" aria-hidden="true"><i></i><i></i><i></i></div>
  </div>

  <div class="fx-sr__hud">
    <span class="fx-sr__tag"><i aria-hidden="true"></i>SPRING RAIL · 4 TABS</span>
    <span class="fx-sr__read" data-read>01 / 04 · FRAME</span>
  </div>

  <div class="fx-sr__keys">
    <button class="fx-sr__key" type="button" data-prev aria-label="Previous tab">◀ Prev</button>
    <button class="fx-sr__key" type="button" data-next aria-label="Next tab">Next ▶</button>
    <span class="fx-sr__note" data-note>ARROWS WALK · HOME / END JUMP · SPRING 0.16</span>
  </div>
</div>
`;

const css = `
.fx-sr{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(72% 60% at 50% 30%,#1A1517,#0A090C 74%);color:#F5F0E6;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-sr,.fx-sr *,.fx-sr *::before,.fx-sr *::after{box-sizing:border-box}
.fx-sr [data-root]{position:absolute;inset:0}
.fx-sr__rail{position:absolute;left:7%;right:7%;top:52px;display:flex;gap:4px;padding:5px;border-radius:999px;
  background:rgba(10,9,12,.72);border:1px solid rgba(245,240,230,.16);
  box-shadow:inset 0 2px 8px rgba(0,0,0,.55),0 10px 24px rgba(0,0,0,.4)}
.fx-sr__pill{position:absolute;left:0;top:5px;bottom:5px;width:0;border-radius:999px;
  background:linear-gradient(180deg,#F4C16F,#D9963A);box-shadow:0 4px 14px rgba(244,184,96,.45),inset 0 1px 0 rgba(255,240,210,.7);
  will-change:transform,width;pointer-events:none}
.fx-sr__tab{position:relative;z-index:2;flex:1;appearance:none;border:0;background:transparent;cursor:pointer;
  padding:9px 6px 8px;border-radius:999px;color:#A69F92;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:7px;letter-spacing:.09em;text-transform:uppercase;
  transition:color .25s}
.fx-sr__tab:hover{color:#F5F0E6}
.fx-sr__tab[aria-selected="true"]{color:#1A1206}
.fx-sr__tab:focus-visible{outline:2px solid #6FE3F2;outline-offset:2px}
.fx-sr__panel{position:absolute;left:7%;right:7%;top:116px;bottom:92px;padding:18px 18px 14px;border-radius:4px;
  background:linear-gradient(160deg,rgba(24,20,26,.92),rgba(12,10,13,.9));border:1px solid rgba(245,240,230,.14);
  box-shadow:0 20px 40px rgba(0,0,0,.5);overflow:hidden;transition:border-color .3s}
.fx-sr:hover .fx-sr__panel{border-color:rgba(244,184,96,.35)}
.fx-sr__head{display:flex;align-items:flex-start;gap:14px}
.fx-sr__index{font-family:'Silkscreen',ui-monospace,monospace;font-size:24px;line-height:.9;color:transparent;
  -webkit-text-stroke:1px rgba(244,184,96,.7);flex:none}
.fx-sr__title{margin:0;font-size:clamp(16px,2.6cqw,22px);letter-spacing:-.03em;font-weight:600;line-height:1.1}
.fx-sr__copy{margin:6px 0 0;font-size:11px;line-height:1.55;color:#BDB5A6;max-width:46ch}
.fx-sr__stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:16px}
.fx-sr__stats span{display:grid;gap:2px;padding:9px 10px 8px;border-radius:3px;background:rgba(245,240,230,.045);
  border:1px solid rgba(245,240,230,.09)}
.fx-sr__stats b{font-family:'Commit Mono',ui-monospace,monospace;font-size:15px;font-weight:500;color:#F4B860;letter-spacing:-.02em}
.fx-sr__stats i{font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:5.5px;letter-spacing:.09em;color:rgba(245,240,230,.52)}
.fx-sr__bars{position:absolute;left:18px;right:18px;bottom:14px;display:flex;gap:5px;height:3px}
.fx-sr__bars i{flex:1;border-radius:2px;background:rgba(245,240,230,.1);overflow:hidden;position:relative}
.fx-sr__bars i::after{content:"";position:absolute;left:0;top:0;bottom:0;width:var(--w,50%);background:#F4B860;transition:width .5s cubic-bezier(.22,1,.36,1)}
.fx-sr__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-sr__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.62);border:1px solid rgba(245,240,230,.2)}
.fx-sr__tag i{width:5px;height:5px;border-radius:50%;background:#6FE3F2;box-shadow:0 0 7px #6FE3F2}
.fx-sr__read{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
.fx-sr__keys{position:absolute;left:7%;right:7%;bottom:26px;display:flex;align-items:center;gap:8px}
.fx-sr__key{appearance:none;cursor:pointer;padding:6px 11px 5px;border-radius:2px;
  border:1px solid rgba(245,240,230,.26);background:rgba(10,9,12,.66);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.07em;text-transform:uppercase;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-sr__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.12);transform:translateY(-1px)}
.fx-sr__note{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.5)}
@container (max-width:460px){
  .fx-sr__note{display:none}
  .fx-sr__rail{top:42px}
  .fx-sr__panel{top:100px;bottom:84px;padding:14px 14px 12px}
  .fx-sr__copy{font-size:10px}
  .fx-sr__stats b{font-size:13px}
  .fx-sr__keys{bottom:28px}
}
@media (prefers-reduced-motion: reduce){
  .fx-sr__tab,.fx-sr__panel,.fx-sr__key,.fx-sr__bars i::after{transition:none}
}
`;

const twHtml = `
<div class="fx-sr relative h-full w-full overflow-hidden bg-[radial-gradient(72%_60%_at_50%_30%,#1A1517,#0A090C_74%)] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="absolute inset-x-[7%] top-[52px] flex gap-1 rounded-full border border-white/15 bg-[rgba(10,9,12,0.72)] p-[5px] shadow-[inset_0_2px_8px_rgba(0,0,0,0.55)]" role="tablist" aria-label="Camera settings" data-rail>
    <span class="fx-sr__pill pointer-events-none absolute left-0 top-[5px] bottom-[5px] w-0 rounded-full bg-[linear-gradient(180deg,#F4C16F,#D9963A)] shadow-[0_4px_14px_rgba(244,184,96,0.45)]" data-pill aria-hidden="true"></span>
    <button class="fx-sr__tab relative z-[2] flex-1 cursor-pointer appearance-none rounded-full border-0 bg-transparent px-1.5 pb-2 pt-[9px] font-[Silkscreen,ui-monospace,monospace] text-[7px] uppercase tracking-[0.09em] text-[#1A1206]" type="button" role="tab" id="fx-sr-tab-0" aria-selected="true" aria-controls="fx-sr-panel" tabindex="0" data-tab="0">Frame</button>
    <button class="fx-sr__tab relative z-[2] flex-1 cursor-pointer appearance-none rounded-full border-0 bg-transparent px-1.5 pb-2 pt-[9px] font-[Silkscreen,ui-monospace,monospace] text-[7px] uppercase tracking-[0.09em] text-[#A69F92]" type="button" role="tab" id="fx-sr-tab-1" aria-selected="false" aria-controls="fx-sr-panel" tabindex="-1" data-tab="1">Grade</button>
    <button class="fx-sr__tab relative z-[2] flex-1 cursor-pointer appearance-none rounded-full border-0 bg-transparent px-1.5 pb-2 pt-[9px] font-[Silkscreen,ui-monospace,monospace] text-[7px] uppercase tracking-[0.09em] text-[#A69F92]" type="button" role="tab" id="fx-sr-tab-2" aria-selected="false" aria-controls="fx-sr-panel" tabindex="-1" data-tab="2">LUT</button>
    <button class="fx-sr__tab relative z-[2] flex-1 cursor-pointer appearance-none rounded-full border-0 bg-transparent px-1.5 pb-2 pt-[9px] font-[Silkscreen,ui-monospace,monospace] text-[7px] uppercase tracking-[0.09em] text-[#A69F92]" type="button" role="tab" id="fx-sr-tab-3" aria-selected="false" aria-controls="fx-sr-panel" tabindex="-1" data-tab="3">Audio</button>
  </div>

  <div class="fx-sr__panel absolute inset-x-[7%] bottom-[92px] top-[116px] overflow-hidden rounded border border-white/15 bg-[linear-gradient(160deg,rgba(24,20,26,0.92),rgba(12,10,13,0.9))] px-[18px] pb-3.5 pt-[18px] shadow-[0_20px_40px_rgba(0,0,0,0.5)]" role="tabpanel" id="fx-sr-panel" aria-labelledby="fx-sr-tab-0" data-panel>
    <div class="flex items-start gap-3.5">
      <span class="flex-none font-[Silkscreen,ui-monospace,monospace] text-[24px] leading-[0.9] text-transparent [-webkit-text-stroke:1px_rgba(244,184,96,0.7)]" data-index>01</span>
      <div>
        <h3 class="m-0 text-[clamp(16px,2.6cqw,22px)] font-semibold leading-[1.1] tracking-[-0.03em]" data-title>Frame rate &amp; shutter</h3>
        <p class="m-0 mt-1.5 max-w-[46ch] text-[11px] leading-normal text-[#BDB5A6]" data-copy>24 fps base with a 180° shutter; the 2.39:1 gate crops in camera.</p>
      </div>
    </div>
    <div class="mt-4 grid grid-cols-3 gap-2">
      <span class="grid gap-0.5 rounded-sm border border-white/10 bg-white/5 px-2.5 pb-2 pt-[9px]"><b class="font-[Commit_Mono,ui-monospace,monospace] text-[15px] font-medium tracking-[-0.02em] text-[#F4B860]" data-k1>24.00</b><i class="font-[Silkscreen,ui-monospace,monospace] text-[5.5px] not-italic tracking-[0.09em] text-white/50" data-v1>FPS</i></span>
      <span class="grid gap-0.5 rounded-sm border border-white/10 bg-white/5 px-2.5 pb-2 pt-[9px]"><b class="font-[Commit_Mono,ui-monospace,monospace] text-[15px] font-medium tracking-[-0.02em] text-[#F4B860]" data-k2>180°</b><i class="font-[Silkscreen,ui-monospace,monospace] text-[5.5px] not-italic tracking-[0.09em] text-white/50" data-v2>SHUTTER</i></span>
      <span class="grid gap-0.5 rounded-sm border border-white/10 bg-white/5 px-2.5 pb-2 pt-[9px]"><b class="font-[Commit_Mono,ui-monospace,monospace] text-[15px] font-medium tracking-[-0.02em] text-[#F4B860]" data-k3>2.39</b><i class="font-[Silkscreen,ui-monospace,monospace] text-[5.5px] not-italic tracking-[0.09em] text-white/50" data-v3>ASPECT</i></span>
    </div>
    <div class="fx-sr__bars absolute inset-x-[18px] bottom-3.5 flex h-[3px] gap-1" aria-hidden="true"><i class="flex-1 rounded-sm bg-white/10"></i><i class="flex-1 rounded-sm bg-white/10"></i><i class="flex-1 rounded-sm bg-white/10"></i></div>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.62)] px-2 pb-[3px] pt-1"><i class="size-[5px] rounded-full bg-[#6FE3F2] shadow-[0_0_7px_#6FE3F2]" aria-hidden="true"></i>SPRING RAIL · 4 TABS</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-read>01 / 04 · FRAME</span>
  </div>

  <div class="absolute inset-x-[7%] bottom-[26px] flex items-center gap-2">
    <button class="fx-sr__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-prev aria-label="Previous tab">◀ Prev</button>
    <button class="fx-sr__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-next aria-label="Next tab">Next ▶</button>
    <span class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/50" data-note>ARROWS WALK · HOME / END JUMP · SPRING 0.16</span>
  </div>
</div>
`;

const twCss = `
.fx-sr__pill{will-change:transform,width}
.fx-sr__tab{transition:color_0.25s}
.fx-sr__tab:hover{color:#F5F0E6}
.fx-sr__tab[aria-selected="true"]{color:#1A1206}
.fx-sr__tab:focus-visible{outline:2px_solid_#6FE3F2;outline-offset:2px}
.fx-sr__panel{transition:border-color_0.3s}
.fx-sr:hover .fx-sr__panel{border-color:rgba(244,184,96,0.35)}
.fx-sr__bars i{overflow:hidden;position:relative}
.fx-sr__bars i::after{content:"";position:absolute;left:0;top:0;bottom:0;width:var(--w,50%);background:#F4B860;transition:width_0.5s_cubic-bezier(0.22,1,0.36,1)}
.fx-sr__key{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-sr__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.12);transform:translateY(-1px)}
@media (prefers-reduced-motion: reduce){.fx-sr__tab,.fx-sr__panel,.fx-sr__key,.fx-sr__bars i::after{transition:none}}
`;

function setup(root) {
  const rail = root.querySelector('[data-rail]');
  const pill = root.querySelector('[data-pill]');
  const tabs = Array.from(root.querySelectorAll('[data-tab]'));
  const panel = root.querySelector('[data-panel]');
  const indexEl = root.querySelector('[data-index]');
  const titleEl = root.querySelector('[data-title]');
  const copyEl = root.querySelector('[data-copy]');
  const k1 = root.querySelector('[data-k1]');
  const v1 = root.querySelector('[data-v1]');
  const k2 = root.querySelector('[data-k2]');
  const v2 = root.querySelector('[data-v2]');
  const k3 = root.querySelector('[data-k3]');
  const v3 = root.querySelector('[data-v3]');
  const read = root.querySelector('[data-read]');
  const note = root.querySelector('[data-note]');
  const prev = root.querySelector('[data-prev]');
  const next = root.querySelector('[data-next]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DATA = [
    { name: 'Frame', title: 'Frame rate & shutter', copy: '24 fps base with a 180° shutter; the 2.39:1 gate crops in camera and the pull-down stays clean.', k: ['24.00', '180°', '2.39'], v: ['FPS', 'SHUTTER', 'ASPECT'], w: [72, 50, 88] },
    { name: 'Grade', title: 'Print emulation', copy: 'Tungsten key pushed two stops warm, shadows held cool, halation on the highlight roll-off.', k: ['5200 K', '+2.0', '0.42'], v: ['KEY', 'PUSH', 'HALATION'], w: [58, 82, 42] },
    { name: 'LUT', title: 'Display transform', copy: 'A film-print view transform with a soft toe and a gentle highlight shoulder — no clipped channels.', k: ['Cineon', 'ACEScct', '65 %'], v: ['INPUT', 'WORKING', 'CONTRAST'], w: [66, 90, 65] },
    { name: 'Audio', title: 'Location sound', copy: 'Dual-system 48 kHz / 24-bit with a 32-bit float safety track and a slate mic on channel four.', k: ['48 kHz', '24-bit', '-12 dB'], v: ['SAMPLE', 'DEPTH', 'HEADROOM'], w: [80, 60, 36] }
  ];
  let current = 0;
  let px = 0;
  let pv = 0;
  let pw = 0;
  let wv = 0;
  let targetX = 0;
  let targetW = 0;
  let raf = 0;

  function measure() {
    const tab = tabs[current];
    if (!tab) return;
    targetX = tab.offsetLeft;
    targetW = tab.offsetWidth;
  }

  function paint() {
    pill.style.transform = 'translate3d(' + px.toFixed(2) + 'px,0,0)';
    pill.style.width = pw.toFixed(2) + 'px';
  }

  function loop() {
    raf = 0;
    const dx = targetX - px;
    const dw = targetW - pw;
    if (reduce) {
      px = targetX;
      pw = targetW;
      pv = 0;
      wv = 0;
      paint();
      return;
    }
    pv = (pv + dx * 0.16) * 0.76;
    px += pv;
    wv = (wv + dw * 0.2) * 0.74;
    pw += wv;
    paint();
    if (Math.abs(dx) < 0.15 && Math.abs(pv) < 0.15 && Math.abs(dw) < 0.15 && Math.abs(wv) < 0.15) {
      px = targetX;
      pw = targetW;
      pv = 0;
      wv = 0;
      paint();
      return;
    }
    raf = window.requestAnimationFrame(loop);
  }

  function kick() {
    if (!raf) raf = window.requestAnimationFrame(loop);
  }

  function select(index, focus) {
    current = (index + tabs.length) % tabs.length;
    const d = DATA[current];
    tabs.forEach((tab, i) => {
      const on = i === current;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.setAttribute('tabindex', on ? '0' : '-1');
      if (on) tab.style.color = '#1A1206';
      else tab.style.color = '';
    });
    panel.setAttribute('aria-labelledby', tabs[current].id);
    indexEl.textContent = '0' + (current + 1);
    titleEl.textContent = d.title;
    copyEl.textContent = d.copy;
    k1.textContent = d.k[0]; v1.textContent = d.v[0];
    k2.textContent = d.k[1]; v2.textContent = d.v[1];
    k3.textContent = d.k[2]; v3.textContent = d.v[2];
    const bars = Array.from(root.querySelectorAll('.fx-sr__bars i'));
    bars.forEach((bar, i) => bar.style.setProperty('--w', d.w[i] + '%'));
    read.textContent = '0' + (current + 1) + ' / 04 · ' + d.name.toUpperCase();
    measure();
    kick();
    if (focus) tabs[current].focus();
  }

  function onTabClick(event) { select(Number(event.currentTarget.dataset.tab)); }
  function onTabKey(event) {
    const index = Number(event.currentTarget.dataset.tab);
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') select(index + 1, true);
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') select(index - 1, true);
    else if (event.key === 'Home') select(0, true);
    else if (event.key === 'End') select(tabs.length - 1, true);
    else return;
    event.preventDefault();
  }
  function onPrev() { select(current - 1); }
  function onNext() { select(current + 1); }
  function onResize() {
    measure();
    if (reduce) { px = targetX; pw = targetW; paint(); } else kick();
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', onTabClick);
    tab.addEventListener('keydown', onTabKey);
  });
  prev.addEventListener('click', onPrev);
  next.addEventListener('click', onNext);
  window.addEventListener('resize', onResize);
  let ro = null;
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(onResize);
    ro.observe(rail);
  }

  measure();
  px = targetX;
  pw = targetW;
  paint();
  select(0);
  window.setTimeout(() => { measure(); if (!raf) { px = targetX; pw = targetW; paint(); } }, 80);

  return () => {
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', onResize);
    tabs.forEach((tab) => {
      tab.removeEventListener('click', onTabClick);
      tab.removeEventListener('keydown', onTabKey);
    });
    prev.removeEventListener('click', onPrev);
    next.removeEventListener('click', onNext);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sr',
  componentName: 'SpringLoadedTabRail'
});

export const mount = component.mount;
export const code = component.code;
export default component;
