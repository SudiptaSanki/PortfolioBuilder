import { define } from '../_kit.js';

/* 30 — PiP floating preview
   A programme monitor with a floating preview window: drag it by its bar,
   resize from the corner, snap it to a corner, or close and restore it.
   The readout reports size and anchor. */

export const meta = {
  slug: 'pip-floating-preview',
  name: 'PiP floating preview',
  group: 'Media, Audio & Playback UI',
  blurb: 'A programme monitor with a floating preview: drag it by its bar, resize from the corner, snap it to a corner, or close and restore it. The readout reports its size and anchor.',
  hint: 'drag · resize · close'
};

const html = `
<div class="gx-pip__stage" data-stage>
  <div class="gx-pip__meta"><span>MONITOR / 30</span><span data-read>PIP 236 x 132 · TOP RIGHT</span></div>
  <div class="gx-pip__main">
    <div class="gx-pip__fill" aria-hidden="true"></div>
    <div class="gx-pip__main-copy">
      <p class="gx-pip__kicker">PROGRAMME OUT</p>
      <h3 class="gx-pip__title">Studio feed<br />03 — live</h3>
      <p class="gx-pip__sub">1080p50 · stereo · 00:14:22</p>
    </div>
    <span class="gx-pip__rec" aria-hidden="true"><i></i>REC</span>
  </div>
  <div class="gx-pip__window" data-pip>
    <div class="gx-pip__bar" data-drag tabindex="0" role="button" aria-label="Move preview window">
      <span class="gx-pip__dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="gx-pip__name">PREVIEW</span>
      <button class="gx-pip__x" type="button" data-close aria-label="Close preview">&#215;</button>
    </div>
    <canvas class="gx-pip__screen" data-canvas aria-label="Floating preview"></canvas>
    <span class="gx-pip__tc" data-tc>00:14:22</span>
    <span class="gx-pip__grip" data-grip aria-hidden="true"></span>
  </div>
  <div class="gx-pip__controls">
    <button class="gx-pip__btn" type="button" data-dock>DOCK NEXT</button>
    <button class="gx-pip__btn" type="button" data-toggle aria-pressed="true">CLOSE</button>
    <span class="gx-pip__hint" data-hint>DRAG THE BAR · PULL THE CORNER</span>
  </div>
</div>
`;

const css = `
.gx-pip{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;background:#0A0A0A;
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-pip *,.gx-pip *::before,.gx-pip *::after{box-sizing:border-box}
.gx-pip__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:32px 16px 12px}
.gx-pip__meta{position:absolute;top:13px;left:18px;right:18px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58;z-index:3}
.gx-pip__meta [data-read]{color:#C8F065;font-variant-numeric:tabular-nums}
.gx-pip__main{position:relative;flex:1;min-height:0;overflow:hidden;border:1px solid rgba(242,239,233,.12);background:#0D0D0D}
.gx-pip__fill{position:absolute;inset:0;background:
  radial-gradient(70% 90% at 22% 20%,rgba(255,92,57,.4),transparent 62%),
  radial-gradient(60% 70% at 80% 80%,rgba(200,240,101,.16),transparent 70%),
  repeating-linear-gradient(115deg,rgba(0,0,0,.3) 0 2px,transparent 2px 12px),
  linear-gradient(160deg,#191512,#0A0A09)}
.gx-pip__fill:after{content:"";position:absolute;inset:0;background:radial-gradient(120% 120% at 50% 50%,transparent 40%,rgba(0,0,0,.6))}
.gx-pip__main-copy{position:absolute;left:16px;bottom:14px;z-index:1}
.gx-pip__kicker{margin:0 0 3px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.22em;color:#FF5C39}
.gx-pip__title{margin:0 0 3px;font-size:clamp(18px,4.8cqi,26px);font-weight:500;line-height:1.03;letter-spacing:-.04em}
.gx-pip__sub{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.1em;color:#8A8B84}
.gx-pip__rec{position:absolute;right:12px;top:10px;display:flex;align-items:center;gap:5px;z-index:1;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.18em;color:#FF5C39}
.gx-pip__rec i{width:5px;height:5px;border-radius:50%;background:#FF5C39;box-shadow:0 0 9px #FF5C39;animation:gx-pip-blink 1.6s steps(2,end) infinite}
@keyframes gx-pip-blink{0%,49%{opacity:1}50%,100%{opacity:.25}}
.gx-pip__window{position:absolute;z-index:4;width:236px;height:132px;background:#0E0E0E;
  border:1px solid rgba(242,239,233,.28);box-shadow:0 18px 40px rgba(0,0,0,.6),0 0 0 1px rgba(255,92,57,.18);
  display:flex;flex-direction:column;overflow:hidden;touch-action:none;transition:box-shadow .25s}
.gx-pip__window.is-hidden{display:none}
.gx-pip__window.is-moving{box-shadow:0 26px 60px rgba(0,0,0,.7),0 0 0 1px rgba(255,92,57,.6)}
.gx-pip__bar{flex:none;display:flex;align-items:center;gap:6px;height:20px;padding:0 4px 0 6px;background:#171717;
  border-bottom:1px solid rgba(242,239,233,.12);cursor:grab;outline:none}
.gx-pip__bar:active{cursor:grabbing}
.gx-pip__bar:focus-visible{box-shadow:inset 0 0 0 1px #FF5C39}
.gx-pip__dots{display:flex;gap:2px}
.gx-pip__dots i{display:block;width:3px;height:3px;background:rgba(242,239,233,.4)}
.gx-pip__name{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.2em;color:#8A8B84}
.gx-pip__x{appearance:none;margin-left:auto;width:15px;height:15px;border:0;background:transparent;color:#8A8B84;
  font-size:11px;line-height:1;cursor:pointer;padding:0;transition:.2s}
.gx-pip__x:hover{color:#FF5C39}
.gx-pip__x:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-pip__screen{display:block;width:100%;flex:1;min-height:0;background:#080808}
.gx-pip__tc{position:absolute;left:5px;bottom:4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;
  letter-spacing:.12em;color:rgba(242,239,233,.75);text-shadow:0 1px 4px #000;pointer-events:none}
.gx-pip__grip{position:absolute;right:0;bottom:0;width:13px;height:13px;cursor:nwse-resize;
  background:linear-gradient(135deg,transparent 48%,rgba(242,239,233,.5) 48% 56%,transparent 56%,transparent 70%,rgba(242,239,233,.5) 70% 78%,transparent 78%)}
.gx-pip__controls{display:flex;align-items:center;gap:4px;padding-top:8px}
.gx-pip__btn{appearance:none;border:1px solid rgba(242,239,233,.18);background:transparent;color:#8A8B84;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;height:26px;padding:0 8px;cursor:pointer;
  transition:.2s}
.gx-pip__btn:hover{color:#F2EFE9;border-color:rgba(242,239,233,.42)}
.gx-pip__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-pip__hint{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;color:#3F403B}
@media (max-width:520px){.gx-pip__stage{padding:28px 12px 10px}.gx-pip__meta{left:12px;right:12px}
  .gx-pip__hint{display:none}.gx-pip__main-copy{left:12px;bottom:10px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col overflow-hidden bg-[#0A0A0A] px-4 pb-3 pt-8 text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-[18px] top-3 z-[3] flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>MONITOR / 30</span><span class="tabular-nums text-[#C8F065]" data-read>PIP 236 x 132 · TOP RIGHT</span>
  </div>
  <div class="relative min-h-0 flex-1 overflow-hidden border border-[rgba(242,239,233,0.12)] bg-[#0D0D0D]">
    <div class="absolute inset-0 bg-[radial-gradient(70%_90%_at_22%_20%,rgba(255,92,57,0.4),transparent_62%),linear-gradient(160deg,#191512,#0A0A09)]" aria-hidden="true"></div>
    <div class="absolute bottom-3.5 left-4 z-[1]">
      <p class="mb-1 mt-0 font-mono text-[7.5px] tracking-[0.22em] text-[#FF5C39]">PROGRAMME OUT</p>
      <h3 class="mb-1 mt-0 text-[clamp(18px,4.8cqi,26px)] font-medium leading-[1.03] tracking-[-0.04em]">Studio feed<br />03 — live</h3>
      <p class="m-0 font-mono text-[7px] tracking-[0.1em] text-[#8A8B84]">1080p50 · stereo · 00:14:22</p>
    </div>
    <span class="absolute right-3 top-2.5 z-[1] flex items-center gap-1.5 font-mono text-[7px] tracking-[0.18em] text-[#FF5C39]" aria-hidden="true"><i class="h-[5px] w-[5px] rounded-full bg-[#FF5C39] [box-shadow:0_0_9px_#FF5C39]"></i>REC</span>
  </div>
  <div class="absolute z-[4] flex h-[132px] w-[236px] flex-col overflow-hidden border border-[rgba(242,239,233,0.28)] bg-[#0E0E0E] [box-shadow:0_18px_40px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,92,57,0.18)] [touch-action:none]" data-pip>
    <div class="flex h-5 flex-none cursor-grab items-center gap-1.5 border-b border-[rgba(242,239,233,0.12)] bg-[#171717] pl-1.5 pr-1" data-drag tabindex="0" role="button" aria-label="Move preview window">
      <span class="flex gap-0.5" aria-hidden="true"><i class="h-[3px] w-[3px] bg-[rgba(242,239,233,0.4)]"></i><i class="h-[3px] w-[3px] bg-[rgba(242,239,233,0.4)]"></i><i class="h-[3px] w-[3px] bg-[rgba(242,239,233,0.4)]"></i></span>
      <span class="font-mono text-[6.5px] tracking-[0.2em] text-[#8A8B84]">PREVIEW</span>
      <button class="ml-auto h-[15px] w-[15px] border-0 bg-transparent p-0 text-[11px] leading-none text-[#8A8B84] transition hover:text-[#FF5C39]" type="button" data-close aria-label="Close preview">&#215;</button>
    </div>
    <canvas class="block min-h-0 w-full flex-1 bg-[#080808]" data-canvas aria-label="Floating preview"></canvas>
    <span class="pointer-events-none absolute bottom-1 left-1 font-mono text-[6.5px] tracking-[0.12em] text-[rgba(242,239,233,0.75)] [text-shadow:0_1px_4px_#000]" data-tc>00:14:22</span>
    <span class="absolute bottom-0 right-0 h-[13px] w-[13px] cursor-nwse-resize bg-[linear-gradient(135deg,transparent_48%,rgba(242,239,233,0.5)_48%_56%,transparent_56%,transparent_70%,rgba(242,239,233,0.5)_70%_78%,transparent_78%)]" data-grip aria-hidden="true"></span>
  </div>
  <div class="flex items-center gap-1 pt-2">
    <button class="h-[26px] border border-[rgba(242,239,233,0.18)] bg-transparent px-2 font-mono text-[8px] tracking-[0.14em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.42)] hover:text-[#F2EFE9]" type="button" data-dock>DOCK NEXT</button>
    <button class="h-[26px] border border-[rgba(242,239,233,0.18)] bg-transparent px-2 font-mono text-[8px] tracking-[0.14em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.42)] hover:text-[#F2EFE9]" type="button" data-toggle aria-pressed="true">CLOSE</button>
    <span class="ml-auto font-mono text-[7px] tracking-[0.14em] text-[#3F403B]" data-hint>DRAG THE BAR · PULL THE CORNER</span>
  </div>
</div>
`;

const twCss = `
div[data-gx="pip-floating-preview"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="pip-floating-preview"] [data-pip].is-hidden{display:none}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const win = root.querySelector('[data-pip]');
  const bar = root.querySelector('[data-drag]');
  const grip = root.querySelector('[data-grip]');
  const canvas = root.querySelector('[data-canvas]');
  const tc = root.querySelector('[data-tc]');
  const read = root.querySelector('[data-read]');
  const closeBtn = root.querySelector('[data-close]');
  const dockBtn = root.querySelector('[data-dock]');
  const toggle = root.querySelector('[data-toggle]');
  if (!win || !bar || !stage) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const corners = ['TOP RIGHT', 'BOTTOM RIGHT', 'BOTTOM LEFT', 'TOP LEFT'];
  let corner = 0;
  let open = true;
  let raf = 0;
  let observer = null;
  let winObserver = null;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let clock = 0;
  let dragging = false;
  let resizing = false;
  let startX = 0;
  let startY = 0;
  let startLeft = 0;
  let startTop = 0;
  let startW = 0;
  let startH = 0;

  const bounds = () => {
    const rect = stage.getBoundingClientRect();
    return { w: rect.width, h: rect.height };
  };

  const place = (name) => {
    const rect = stage.getBoundingClientRect();
    const w = win.offsetWidth || 236;
    const h = win.offsetHeight || 132;
    const gap = 10;
    const top = 34;
    let left = rect.width - w - gap;
    let y = top;
    if (name.indexOf('BOTTOM') === 0) y = rect.height - h - gap - 30;
    if (name.indexOf('LEFT') > 0) left = gap;
    win.style.left = left + 'px';
    win.style.top = y + 'px';
  };

  const report = () => {
    const w = Math.round(win.offsetWidth);
    const h = Math.round(win.offsetHeight);
    read.textContent = open ? 'PIP ' + w + ' x ' + h + ' · ' + corners[corner] : 'PIP CLOSED · ' + corners[corner];
    toggle.textContent = open ? 'CLOSE' : 'RESTORE';
    toggle.setAttribute('aria-pressed', open ? 'true' : 'false');
  };

  const setOpen = (value) => {
    open = value;
    win.classList.toggle('is-hidden', !open);
    if (open) place(corners[corner]);
    report();
  };

  const clampToStage = () => {
    const rect = stage.getBoundingClientRect();
    const w = win.offsetWidth;
    const h = win.offsetHeight;
    const left = Math.max(4, Math.min(rect.width - w - 4, win.offsetLeft));
    const top = Math.max(30, Math.min(rect.height - h - 4, win.offsetTop));
    win.style.left = left + 'px';
    win.style.top = top + 'px';
  };

  bar.addEventListener('pointerdown', (event) => {
    if (event.target.closest('button')) return;
    dragging = true;
    startX = event.clientX;
    startY = event.clientY;
    startLeft = win.offsetLeft;
    startTop = win.offsetTop;
    win.classList.add('is-moving');
    try { bar.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
  }, { signal: ac.signal });

  grip.addEventListener('pointerdown', (event) => {
    resizing = true;
    startX = event.clientX;
    startY = event.clientY;
    startW = win.offsetWidth;
    startH = win.offsetHeight;
    win.classList.add('is-moving');
    try { grip.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
  }, { signal: ac.signal });

  const onMove = (event) => {
    if (!dragging && !resizing) return;
    if (dragging) {
      win.style.left = startLeft + (event.clientX - startX) + 'px';
      win.style.top = startTop + (event.clientY - startY) + 'px';
      clampToStage();
    } else {
      win.style.width = Math.max(140, Math.min(380, startW + (event.clientX - startX))) + 'px';
      win.style.height = Math.max(86, Math.min(280, startH + (event.clientY - startY))) + 'px';
      clampToStage();
    }
    report();
  };

  const endMove = () => {
    if (dragging) {
      const rect = stage.getBoundingClientRect();
      const centerX = win.offsetLeft + win.offsetWidth / 2;
      const centerY = win.offsetTop + win.offsetHeight / 2;
      corner = (centerY > rect.height / 2 ? 2 : 0) + (centerX > rect.width / 2 ? 0 : 1);
      place(corners[corner]);
    }
    dragging = false;
    resizing = false;
    win.classList.remove('is-moving');
    report();
  };
  bar.addEventListener('pointermove', onMove, { signal: ac.signal });
  bar.addEventListener('pointerup', endMove, { signal: ac.signal });
  bar.addEventListener('pointercancel', endMove, { signal: ac.signal });
  grip.addEventListener('pointermove', onMove, { signal: ac.signal });
  grip.addEventListener('pointerup', endMove, { signal: ac.signal });
  grip.addEventListener('pointercancel', endMove, { signal: ac.signal });

  bar.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 24 : 8;
    if (event.key === 'ArrowLeft') { event.preventDefault(); win.style.left = win.offsetLeft - step + 'px'; }
    if (event.key === 'ArrowRight') { event.preventDefault(); win.style.left = win.offsetLeft + step + 'px'; }
    if (event.key === 'ArrowUp') { event.preventDefault(); win.style.top = win.offsetTop - step + 'px'; }
    if (event.key === 'ArrowDown') { event.preventDefault(); win.style.top = win.offsetTop + step + 'px'; }
    if (event.key.indexOf('Arrow') === 0) { clampToStage(); report(); }
  }, { signal: ac.signal });

  closeBtn.addEventListener('click', () => setOpen(false), { signal: ac.signal });
  toggle.addEventListener('click', () => setOpen(!open), { signal: ac.signal });
  dockBtn.addEventListener('click', () => {
    corner = (corner + 1) % corners.length;
    open = true;
    win.classList.remove('is-hidden');
    place(corners[corner]);
    report();
  }, { signal: ac.signal });

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    width = Math.max(2, Math.round(rect.width));
    height = Math.max(2, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const frame = (now) => {
    clock = now / 1000;
    ctx.clearRect(0, 0, width, height);
    const bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, '#20140F');
    bg.addColorStop(1, '#0A0A0A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 5; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,92,57,.55)' : 'rgba(200,240,101,.3)';
      const x = ((clock * (18 + i * 7) + i * 40) % (width + 60)) - 30;
      ctx.fillRect(x, height * (0.18 + i * 0.14), 22, 3);
    }
    ctx.strokeStyle = 'rgba(242,239,233,.28)';
    ctx.lineWidth = 1;
    ctx.strokeRect(4.5, 4.5, Math.max(1, width - 9), Math.max(1, height - 9));
    ctx.fillStyle = 'rgba(242,239,233,.6)';
    ctx.font = '7px "Commit Mono", ui-monospace, monospace';
    ctx.fillText('PREVIEW / 03', 8, height - 14);
    const stamp = new Date();
    tc.textContent = '00:14:' + String(stamp.getSeconds()).padStart(2, '0');
    raf = requestAnimationFrame(frame);
  };

  const stageBounds = bounds();
  if (stageBounds.w > 0) place(corners[0]);
  else place(corners[0]);
  report();
  resize();
  if ('ResizeObserver' in window) {
    observer = new ResizeObserver(() => { resize(); if (open) place(corners[corner]); });
    observer.observe(stage);
    winObserver = new ResizeObserver(resize);
    winObserver.observe(canvas);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    if (observer) observer.disconnect();
    if (winObserver) winObserver.disconnect();
    win.style.removeProperty('left');
    win.style.removeProperty('top');
    win.style.removeProperty('width');
    win.style.removeProperty('height');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-pip',
  componentName: 'PipFloatingPreview'
});

export const mount = component.mount;
export const code = component.code;
export default component;
