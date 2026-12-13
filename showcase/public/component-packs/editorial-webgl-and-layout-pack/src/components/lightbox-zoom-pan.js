import { define } from '../_kit.js';

/* 27 — Lightbox zoom pan
   A plate viewer: three thumbnails, an overlay, wheel or button zoom, drag
   to pan and Escape to close. The readout names the plate, the zoom and
   the pan offset so the state is never implied. */

export const meta = {
  slug: 'lightbox-zoom-pan',
  name: 'Lightbox zoom pan',
  group: 'Media, Audio & Playback UI',
  blurb: 'A plate viewer with three thumbnails, an overlay, wheel or button zoom, drag to pan and Escape to close. The readout names the plate, the zoom and the pan offset so nothing is implied.',
  hint: 'open · zoom · drag'
};

const html = `
<div class="gx-lzp__stage" data-stage>
  <div class="gx-lzp__meta"><span>PLATES / 27</span><span data-read>PLATE 01 / 03 · ZOOM 100%</span></div>
  <div class="gx-lzp__strip">
    <button class="gx-lzp__thumb is-on" type="button" data-thumb="0" aria-label="Open plate one">
      <span class="gx-lzp__art gx-lzp__art--1" aria-hidden="true"></span><span class="gx-lzp__num">01</span>
    </button>
    <button class="gx-lzp__thumb" type="button" data-thumb="1" aria-label="Open plate two">
      <span class="gx-lzp__art gx-lzp__art--2" aria-hidden="true"></span><span class="gx-lzp__num">02</span>
    </button>
    <button class="gx-lzp__thumb" type="button" data-thumb="2" aria-label="Open plate three">
      <span class="gx-lzp__art gx-lzp__art--3" aria-hidden="true"></span><span class="gx-lzp__num">03</span>
    </button>
  </div>
  <div class="gx-lzp__hint">CLICK A PLATE TO OPEN THE VIEWER</div>
  <div class="gx-lzp__overlay" data-overlay aria-hidden="true">
    <div class="gx-lzp__viewport" data-viewport>
      <div class="gx-lzp__big" data-big>
        <div class="gx-lzp__art gx-lzp__art--1" data-art aria-hidden="true"></div>
      </div>
    </div>
    <div class="gx-lzp__tools">
      <button class="gx-lzp__tool" type="button" data-zout aria-label="Zoom out">&#8722;</button>
      <button class="gx-lzp__tool" type="button" data-zin aria-label="Zoom in">+</button>
      <button class="gx-lzp__tool" type="button" data-reset>RESET</button>
      <button class="gx-lzp__tool gx-lzp__tool--close" type="button" data-close aria-label="Close viewer">CLOSE</button>
    </div>
    <span class="gx-lzp__count" data-count>01 / 03</span>
  </div>
</div>
`;

const css = `
.gx-lzp{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;background:#0C0C0C;
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-lzp *,.gx-lzp *::before,.gx-lzp *::after{box-sizing:border-box}
.gx-lzp__stage{position:absolute;inset:0;padding:34px 18px 20px;display:flex;flex-direction:column;justify-content:center}
.gx-lzp__meta{position:absolute;top:13px;left:18px;right:18px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58;z-index:2}
.gx-lzp__meta [data-read]{color:#C8F065}
.gx-lzp__strip{display:flex;gap:6px}
.gx-lzp__thumb{position:relative;flex:1;aspect-ratio:4/3;appearance:none;border:1px solid rgba(242,239,233,.12);
  background:#101010;padding:0;cursor:pointer;overflow:hidden;transition:border-color .25s,transform .35s cubic-bezier(.16,1,.3,1)}
.gx-lzp__thumb:hover{border-color:rgba(242,239,233,.36);transform:translateY(-2px)}
.gx-lzp__thumb:focus-visible{outline:none;box-shadow:inset 0 0 0 1px #FF5C39}
.gx-lzp__thumb.is-on{border-color:#FF5C39}
.gx-lzp__thumb.is-on:after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 0 1px rgba(255,92,57,.5)}
.gx-lzp__num{position:absolute;left:6px;bottom:5px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.14em;color:rgba(242,239,233,.75);text-shadow:0 1px 6px #000}
.gx-lzp__art{display:block;position:absolute;inset:0;background-color:#141210}
.gx-lzp__art--1{background-image:
  radial-gradient(60% 80% at 30% 20%,rgba(255,92,57,.85),transparent 65%),
  radial-gradient(50% 60% at 75% 70%,rgba(200,240,101,.5),transparent 70%),
  repeating-linear-gradient(115deg,rgba(0,0,0,.35) 0 2px,transparent 2px 9px),
  linear-gradient(160deg,#2A1812,#0E0C0A)}
.gx-lzp__art--2{background-image:
  radial-gradient(50% 60% at 70% 25%,rgba(242,239,233,.85),transparent 60%),
  radial-gradient(40% 60% at 20% 80%,rgba(255,92,57,.45),transparent 70%),
  repeating-linear-gradient(0deg,rgba(0,0,0,.4) 0 1px,transparent 1px 7px),
  linear-gradient(200deg,#1C1B18,#080808)}
.gx-lzp__art--3{background-image:
  radial-gradient(80% 50% at 50% 100%,rgba(255,92,57,.55),transparent 70%),
  repeating-conic-gradient(from 0deg at 50% 50%,rgba(242,239,233,.06) 0deg 6deg,transparent 6deg 12deg),
  linear-gradient(180deg,#101418,#0A0A0A)}
.gx-lzp__hint{position:absolute;left:0;right:0;bottom:8px;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7px;letter-spacing:.2em;color:#3F403B}
.gx-lzp__overlay{position:absolute;inset:0;z-index:4;display:flex;align-items:center;justify-content:center;
  background:rgba(6,6,6,.94);backdrop-filter:blur(6px);opacity:0;pointer-events:none;transition:opacity .3s}
.gx-lzp__overlay.is-open{opacity:1;pointer-events:auto}
.gx-lzp__viewport{position:absolute;inset:38px 14px 44px;overflow:hidden;cursor:grab;touch-action:none;
  border:1px solid rgba(242,239,233,.16);background:#0A0A0A}
.gx-lzp__viewport:active{cursor:grabbing}
.gx-lzp__big{position:absolute;inset:0;transition:transform .28s cubic-bezier(.16,1,.3,1);will-change:transform}
.gx-lzp__big.is-dragging{transition:none}
.gx-lzp__tools{position:absolute;top:8px;right:14px;display:flex;gap:3px;z-index:2}
.gx-lzp__tool{appearance:none;border:1px solid rgba(242,239,233,.2);background:rgba(10,10,10,.6);color:#F2EFE9;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.12em;height:24px;min-width:24px;padding:0 6px;
  cursor:pointer;transition:.2s}
.gx-lzp__tool:hover{background:#F2EFE9;color:#0E0E0E;border-color:#F2EFE9}
.gx-lzp__tool:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-lzp__tool--close{color:#FF5C39;border-color:rgba(255,92,57,.4)}
.gx-lzp__tool--close:hover{background:#FF5C39;color:#1A0A06;border-color:#FF5C39}
.gx-lzp__count{position:absolute;left:14px;bottom:12px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.2em;color:#8A8B84}
@media (max-width:520px){.gx-lzp__stage{padding:30px 12px 16px}.gx-lzp__meta{left:12px;right:12px}
  .gx-lzp__viewport{inset:34px 10px 40px}.gx-lzp__tools{right:10px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center overflow-hidden bg-[#0C0C0C] px-4 pb-5 pt-[34px] text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-4 top-3 z-[2] flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>PLATES / 27</span><span class="text-[#C8F065]" data-read>PLATE 01 / 03 · ZOOM 100%</span>
  </div>
  <div class="flex gap-1.5">
    <button class="relative aspect-[4/3] flex-1 overflow-hidden border border-[#FF5C39] bg-[#101010] p-0 transition hover:-translate-y-0.5" type="button" data-thumb="0" aria-label="Open plate one"><span class="absolute inset-0 bg-[radial-gradient(60%_80%_at_30%_20%,rgba(255,92,57,0.85),transparent_65%),linear-gradient(160deg,#2A1812,#0E0C0A)]" aria-hidden="true"></span><span class="absolute bottom-1 left-1.5 font-mono text-[7px] tracking-[0.14em] text-[rgba(242,239,233,0.75)] [text-shadow:0_1px_6px_#000]">01</span></button>
    <button class="relative aspect-[4/3] flex-1 overflow-hidden border border-[rgba(242,239,233,0.12)] bg-[#101010] p-0 transition hover:-translate-y-0.5" type="button" data-thumb="1" aria-label="Open plate two"><span class="absolute inset-0 bg-[radial-gradient(50%_60%_at_70%_25%,rgba(242,239,233,0.85),transparent_60%),linear-gradient(200deg,#1C1B18,#080808)]" aria-hidden="true"></span><span class="absolute bottom-1 left-1.5 font-mono text-[7px] tracking-[0.14em] text-[rgba(242,239,233,0.75)] [text-shadow:0_1px_6px_#000]">02</span></button>
    <button class="relative aspect-[4/3] flex-1 overflow-hidden border border-[rgba(242,239,233,0.12)] bg-[#101010] p-0 transition hover:-translate-y-0.5" type="button" data-thumb="2" aria-label="Open plate three"><span class="absolute inset-0 bg-[radial-gradient(80%_50%_at_50%_100%,rgba(255,92,57,0.55),transparent_70%),linear-gradient(180deg,#101418,#0A0A0A)]" aria-hidden="true"></span><span class="absolute bottom-1 left-1.5 font-mono text-[7px] tracking-[0.14em] text-[rgba(242,239,233,0.75)] [text-shadow:0_1px_6px_#000]">03</span></button>
  </div>
  <div class="absolute inset-x-0 bottom-2 text-center font-mono text-[7px] tracking-[0.2em] text-[#3F403B]">CLICK A PLATE TO OPEN THE VIEWER</div>
  <div class="pointer-events-none absolute inset-0 z-[4] flex items-center justify-center bg-[rgba(6,6,6,0.94)] opacity-0 backdrop-blur-sm transition-opacity" data-overlay aria-hidden="true">
    <div class="absolute inset-x-3.5 inset-y-11 cursor-grab overflow-hidden border border-[rgba(242,239,233,0.16)] bg-[#0A0A0A] [touch-action:none]" data-viewport>
      <div class="absolute inset-0 transition-transform duration-300" data-big><div class="absolute inset-0 bg-[radial-gradient(60%_80%_at_30%_20%,rgba(255,92,57,0.85),transparent_65%),linear-gradient(160deg,#2A1812,#0E0C0A)]" data-art aria-hidden="true"></div></div>
    </div>
    <div class="absolute right-3.5 top-2 z-[2] flex gap-1">
      <button class="h-6 min-w-6 border border-[rgba(242,239,233,0.2)] bg-[rgba(10,10,10,0.6)] px-1.5 font-mono text-[8px] tracking-[0.12em] text-[#F2EFE9] transition hover:bg-[#F2EFE9] hover:text-[#0E0E0E]" type="button" data-zout aria-label="Zoom out">&#8722;</button>
      <button class="h-6 min-w-6 border border-[rgba(242,239,233,0.2)] bg-[rgba(10,10,10,0.6)] px-1.5 font-mono text-[8px] tracking-[0.12em] text-[#F2EFE9] transition hover:bg-[#F2EFE9] hover:text-[#0E0E0E]" type="button" data-zin aria-label="Zoom in">+</button>
      <button class="h-6 min-w-6 border border-[rgba(242,239,233,0.2)] bg-[rgba(10,10,10,0.6)] px-1.5 font-mono text-[8px] tracking-[0.12em] text-[#F2EFE9] transition hover:bg-[#F2EFE9] hover:text-[#0E0E0E]" type="button" data-reset>RESET</button>
      <button class="h-6 min-w-6 border border-[rgba(255,92,57,0.4)] bg-[rgba(10,10,10,0.6)] px-1.5 font-mono text-[8px] tracking-[0.12em] text-[#FF5C39] transition hover:bg-[#FF5C39] hover:text-[#1A0A06]" type="button" data-close aria-label="Close viewer">CLOSE</button>
    </div>
    <span class="absolute bottom-3 left-3.5 font-mono text-[8px] tracking-[0.2em] text-[#8A8B84]" data-count>01 / 03</span>
  </div>
</div>
`;

const twCss = `
div[data-gx="lightbox-zoom-pan"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="lightbox-zoom-pan"] [data-overlay].is-open{opacity:1;pointer-events:auto}
div[data-gx="lightbox-zoom-pan"] [data-big].is-dragging{transition:none}
`;

function setup(root) {
  const overlay = root.querySelector('[data-overlay]');
  const overlayEl = overlay;
  const big = root.querySelector('[data-big]');
  const art = root.querySelector('[data-art]');
  const viewport = root.querySelector('[data-viewport]');
  const read = root.querySelector('[data-read]');
  const count = root.querySelector('[data-count]');
  const thumbs = Array.from(root.querySelectorAll('[data-thumb]'));
  if (!overlay || !big || !viewport) return () => {};
  const ac = new AbortController();
  let index = 0;
  let zoom = 1;
  let panX = 0;
  let panY = 0;
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let baseX = 0;
  let baseY = 0;
  const names = ['01', '02', '03'];

  const apply = () => {
    big.style.transform = 'translate(' + panX.toFixed(1) + 'px,' + panY.toFixed(1) + 'px) scale(' + zoom.toFixed(2) + ')';
    const label = 'PLATE ' + names[index] + ' / 03 · ZOOM ' + Math.round(zoom * 100) + '%';
    read.textContent = label + (panX || panY ? ' · PAN ' + Math.round(panX) + ',' + Math.round(panY) : '');
    count.textContent = names[index] + ' / 03';
  };

  const open = (next) => {
    index = next;
    zoom = 1;
    panX = 0;
    panY = 0;
    art.className = 'gx-lzp__art gx-lzp__art--' + (index + 1);
    thumbs.forEach((thumb, i) => thumb.classList.toggle('is-on', i === index));
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    apply();
    root.querySelector('[data-close]').focus();
  };

  const close = () => {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    thumbs[index].focus();
  };

  const setZoom = (next) => {
    zoom = Math.min(3, Math.max(1, Math.round(next * 4) / 4));
    if (zoom === 1) { panX = 0; panY = 0; }
    apply();
  };

  thumbs.forEach((thumb, i) => {
    thumb.addEventListener('click', () => open(i), { signal: ac.signal });
  });

  root.querySelector('[data-zin]').addEventListener('click', () => setZoom(zoom + 0.25), { signal: ac.signal });
  root.querySelector('[data-zout]').addEventListener('click', () => setZoom(zoom - 0.25), { signal: ac.signal });
  root.querySelector('[data-reset]').addEventListener('click', () => { zoom = 1; panX = 0; panY = 0; apply(); }, { signal: ac.signal });
  root.querySelector('[data-close]').addEventListener('click', close, { signal: ac.signal });

  viewport.addEventListener('wheel', (event) => {
    if (!overlay.classList.contains('is-open')) return;
    event.preventDefault();
    setZoom(zoom + (event.deltaY < 0 ? 0.25 : -0.25));
  }, { signal: ac.signal, passive: false });

  viewport.addEventListener('pointerdown', (event) => {
    if (zoom <= 1) return;
    dragging = true;
    startX = event.clientX;
    startY = event.clientY;
    baseX = panX;
    baseY = panY;
    big.classList.add('is-dragging');
    try { viewport.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
  }, { signal: ac.signal });
  viewport.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const limit = 220 * zoom;
    panX = Math.max(-limit, Math.min(limit, baseX + (event.clientX - startX)));
    panY = Math.max(-limit, Math.min(limit, baseY + (event.clientY - startY)));
    apply();
  }, { signal: ac.signal });
  const stop = () => { dragging = false; big.classList.remove('is-dragging'); };
  viewport.addEventListener('pointerup', stop, { signal: ac.signal });
  viewport.addEventListener('pointercancel', stop, { signal: ac.signal });

  const onKey = (event) => {
    if (event.key === 'Escape' && overlay.classList.contains('is-open')) close();
    if (overlay.classList.contains('is-open') && (event.key === '+' || event.key === '=')) setZoom(zoom + 0.25);
    if (overlay.classList.contains('is-open') && event.key === '-') setZoom(zoom - 0.25);
  };
  document.addEventListener('keydown', onKey, { signal: ac.signal });

  apply();

  return () => {
    ac.abort();
    big.style.removeProperty('transform');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-lzp',
  componentName: 'LightboxZoomPan'
});

export const mount = component.mount;
export const code = component.code;
export default component;
