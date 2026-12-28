import { define } from '../_kit.js';

/* 13 — Morphing ASCII diamond field
   A monospace field that morphs between three silhouettes — Diamond, Ring
   and Wave — driven by deterministic math. Pointer position shifts the morph
   mix, the Shape button cycles silhouettes and the readout names what is
   drawn; reduced motion renders a single static frame. */

export const meta = {
  slug: 'morphing-ascii-diamond',
  name: 'Morphing ASCII diamond field',
  group: 'ASCII & Generative Type',
  blurb: 'A live monospace field that morphs between a Diamond, a Ring and a Wave silhouette using deterministic math. Moving the pointer shifts the morph mix, the Shape button cycles the silhouette and the readout names the shape being drawn.',
  hint: 'move the pointer across the field · press Shape to cycle'
};

const html = `
<div class="fx-mad__inner" data-root>
  <div class="fx-mad__head">
    <p class="fx-mad__read" data-read>Diamond · mix 0.00</p>
    <button class="fx-mad__shape" type="button" data-shape-btn>Next shape</button>
  </div>
  <div class="fx-mad__field" data-field>
    <pre class="fx-mad__pre" data-pre aria-hidden="true"></pre>
    <span class="fx-mad__scan" aria-hidden="true"></span>
  </div>
  <p class="fx-mad__hint">Monospace canvas · pointer bends the morph</p>
</div>
`;

const css = `
.fx-mad{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-mad,.fx-mad *,.fx-mad *::before,.fx-mad *::after{box-sizing:border-box}
.fx-mad__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:16px;background:radial-gradient(88% 82% at 50% 36%,#172332 0%,#0C0F14 62%,#080B10 100%)}
.fx-mad__head{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fx-mad__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#7DD3FC;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-mad__shape{appearance:none;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(245,158,11,.5);background:rgba(245,158,11,.14);color:#FDE68A;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-mad__shape:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-mad__shape:active{transform:scale(.95)}
@media (hover:hover){.fx-mad__shape:hover{background:#F59E0B;border-color:#F59E0B;color:#1A1206}}
.fx-mad__field{position:relative;flex:1;min-height:0;border-radius:18px;border:1px solid rgba(234,240,246,.1);overflow:hidden;background:#0A0E15;cursor:ew-resize;touch-action:none;display:flex;align-items:center;justify-content:center}
.fx-mad__pre{margin:0;padding:8px 6px;font-family:'Commit Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;line-height:1.05;letter-spacing:.02em;color:#7DD3FC;white-space:pre;text-align:center;text-shadow:0 0 10px rgba(125,211,252,.35);pointer-events:none}
.fx-mad__field[data-tone="amber"] .fx-mad__pre{color:#F59E0B;text-shadow:0 0 10px rgba(245,158,11,.4)}
.fx-mad__scan{position:absolute;left:0;right:0;top:0;height:36%;pointer-events:none;background:linear-gradient(180deg,transparent,rgba(125,211,252,.08) 70%,rgba(253,230,138,.16) 98%,transparent);animation:fx-mad-scan 4.2s linear infinite}
@keyframes fx-mad-scan{from{transform:translateY(-40%)}to{transform:translateY(300%)}}
.fx-mad__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(183,194,207,.62);text-transform:uppercase}
@container (max-width:390px){
  .fx-mad__inner{padding:10px;gap:6px}
  .fx-mad__pre{font-size:7.2px}
  .fx-mad__read{font-size:7.5px}
  .fx-mad__shape{padding:0 12px;font-size:10.5px}
  .fx-mad__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-mad__shape{transition:none !important}
  .fx-mad__scan{animation:none;display:none}
}
`;

const twHtml = `
<div class="fx-mad__inner absolute inset-0 flex flex-col gap-2 p-4" data-root>
  <div class="fx-mad__head flex items-center justify-between gap-2.5">
    <p class="fx-mad__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read>Diamond · mix 0.00</p>
    <button class="fx-mad__shape min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-shape-btn>Next shape</button>
  </div>
  <div class="fx-mad__field relative flex min-h-0 flex-1 cursor-ew-resize touch-none items-center justify-center overflow-hidden rounded-2xl" data-field>
    <pre class="fx-mad__pre pointer-events-none m-0 whitespace-pre px-1.5 py-2 text-center font-mono text-[10px] leading-[1.05]" data-pre aria-hidden="true"></pre>
    <span class="fx-mad__scan pointer-events-none absolute left-0 right-0 top-0 h-[36%]" aria-hidden="true"></span>
  </div>
  <p class="fx-mad__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">Monospace canvas · pointer bends the morph</p>
</div>
`;

const twCss = css;

function setup(root) {
  const field = root.querySelector('[data-field]');
  const pre = root.querySelector('[data-pre]');
  const readEl = root.querySelector('[data-read]');
  const shapeBtn = root.querySelector('[data-shape-btn]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const NAMES = ['Diamond', 'Ring', 'Wave'];
  const GLYPHS = ' .:;-=+*#%@';
  const COLS = 46;
  const ROWS = 15;
  let shape = 0;
  let mix = 0;
  let mixTarget = 0;
  let clock = 0;
  let raf = 0;
  let last = 0;
  let alive = true;
  let visible = true;
  let frameCounter = 0;

  function render(t) {
    let out = '';
    for (let y = 0; y < ROWS; y += 1) {
      const ny = (y / (ROWS - 1)) * 2 - 1;
      for (let x = 0; x < COLS; x += 1) {
        const nx = (x / (COLS - 1)) * 2 - 1;
        let v = 0;
        if (shape === 0) {
          /* diamond */
          const d = Math.abs(nx) * 1.05 + Math.abs(ny) * 0.82;
          v = 1 - Math.abs(d - 0.78 - Math.sin(t * 0.9 + nx * 2.2) * 0.08) * 3.1;
          v = Math.max(0, Math.min(1, v));
          if (d > 0.98) v *= 0.25;
        } else if (shape === 1) {
          /* ring */
          const r = Math.sqrt(nx * nx * 0.86 + ny * ny);
          v = 1 - Math.abs(r - 0.62 - Math.sin(t * 1.2 + Math.atan2(ny, nx) * 3) * 0.07) * 3.6;
          v = Math.max(0, Math.min(1, v));
          if (r > 0.92) v *= 0.2;
        } else {
          /* wave */
          const band = Math.sin(nx * 3.2 + t * 1.7 + Math.sin(t * 0.6) * 1.4);
          v = 1 - Math.abs(ny - band * 0.5 - Math.sin(nx * 1.3 - t) * 0.18) * 2.4;
          v = Math.max(0, Math.min(1, v));
        }
        const shimmer = 0.5 + 0.5 * Math.sin(x * 0.55 + y * 0.9 + t * 1.6);
        const level = Math.max(0, Math.min(1, v * (0.72 + 0.28 * shimmer) + mix * 0.12 * Math.sin(y + x * 0.4 + t)));
        const idx = Math.min(GLYPHS.length - 1, Math.max(0, Math.round(level * (GLYPHS.length - 1))));
        out += GLYPHS[idx];
      }
      out += '\n';
    }
    pre.textContent = out;
  }

  function paintRead() {
    readEl.textContent = NAMES[shape] + ' · mix ' + mix.toFixed(2);
    root.setAttribute('data-shape', NAMES[shape].toLowerCase());
    field.setAttribute('data-tone', shape === 2 ? 'amber' : 'ice');
  }

  function loop(now) {
    raf = 0;
    if (!alive || reduce) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    mix += (mixTarget - mix) * Math.min(1, dt * 5);
    frameCounter += 1;
    if (frameCounter % 2 === 0) {
      render(clock);
      paintRead();
    }
    if (visible) raf = window.requestAnimationFrame(loop);
  }
  function start() {
    if (reduce || raf || !visible) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function onMove(e) {
    const r = field.getBoundingClientRect();
    mixTarget = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    root.setAttribute('data-mix', mixTarget.toFixed(2));
    if (reduce) { mix = mixTarget; render(1.2); paintRead(); } else start();
  }
  function onLeave() {
    mixTarget = shape === 2 ? 0.5 : 0.18;
    if (reduce) { mix = mixTarget; render(1.2); paintRead(); }
  }
  function onShape() {
    shape = (shape + 1) % NAMES.length;
    mixTarget = shape === 2 ? 0.5 : 0.18;
    if (reduce) { mix = mixTarget; render(1.2); paintRead(); } else start();
    paintRead();
  }

  field.addEventListener('pointermove', onMove);
  field.addEventListener('pointerleave', onLeave);
  shapeBtn.addEventListener('click', onShape);

  mixTarget = 0.18;
  mix = 0.18;
  render(1.2);
  paintRead();
  if (reduce) render(1.2); else start();

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      });
    }, { threshold: 0.01 });
    io.observe(field);
  }

  return function () {
    alive = false;
    stop();
    if (io) io.disconnect();
    field.removeEventListener('pointermove', onMove);
    field.removeEventListener('pointerleave', onLeave);
    shapeBtn.removeEventListener('click', onShape);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-mad',
  componentName: 'MorphingAsciiDiamond'
});

export const mount = component.mount;
export const code = component.code;
export default component;
