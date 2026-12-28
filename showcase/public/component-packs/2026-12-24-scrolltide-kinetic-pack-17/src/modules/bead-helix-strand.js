import { define } from '../_kit.js';

/* 11 — Bead helix strand
   A double helix of 52 luminous beads rotating around a vertical axis.
   Each rung carries one violet bead and one lime bead on opposite sides of
   the strand; depth (the sine of the helix angle) drives radius, alpha and
   glow so the helix reads as a 3D object. Rungs link the pairs; the whole
   strand is depth-sorted every frame. */

export const meta = {
  slug: 'bead-helix-strand',
  name: 'Bead helix strand',
  group: 'Paper, Pixel & Depth Surfaces',
  blurb: 'A rotating double helix of 52 luminous beads around a vertical axis — one violet and one lime bead per rung. Depth drives each bead’s radius, alpha and glow, rungs link the pairs as hairlines, and pointer movement tilts the helix axis. Reverse flips the spin direction, Rungs toggles the cross-links, and Spin pauses the rotation.',
  hint: 'move the pointer to tilt the helix · reverse the spin · toggle the rungs'
};

const html = `
<div class="fx-bhs__inner" data-root>
  <canvas class="fx-bhs__canvas" data-canvas aria-label="Rotating double helix strand of depth-shaded luminous beads"></canvas>
  <div class="fx-bhs__vignette" aria-hidden="true"></div>

  <div class="fx-bhs__hud">
    <span class="fx-bhs__tag"><i aria-hidden="true"></i>BEAD HELIX · STRAND</span>
    <span class="fx-bhs__read" data-read>52 BEADS · TWIST 6.0 · SPIN +</span>
  </div>

  <div class="fx-bhs__controls" role="group" aria-label="Helix controls">
    <button class="fx-bhs__btn" type="button" data-reverse aria-pressed="false">Reverse spin</button>
    <button class="fx-bhs__btn" type="button" data-rungs aria-pressed="false">Rungs off</button>
    <button class="fx-bhs__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-bhs__hint">52 DEPTH-SORTED BEADS · 26 RUNGS · POINTER TILTS THE AXIS</p>
</div>
`;

const css = `
.fx-bhs{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-bhs,.fx-bhs *,.fx-bhs *::before,.fx-bhs *::after{box-sizing:border-box}
.fx-bhs__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(90% 85% at 50% 44%,#141129 0%,#08090C 56%,#05060A 100%)}
.fx-bhs__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-bhs__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(112% 100% at 50% 46%,transparent 55%,rgba(4,5,9,.7) 100%),linear-gradient(180deg,rgba(4,5,9,.4),transparent 18%,transparent 78%,rgba(4,5,9,.52))}
.fx-bhs__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-bhs__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.62);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-bhs__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-bhs__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-bhs__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;flex-wrap:wrap;gap:8px}
.fx-bhs__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.72);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-bhs__btn:active{transform:scale(.95)}
.fx-bhs__btn[aria-pressed="true"]{background:#A78BFA;border-color:transparent;color:#120A24;box-shadow:0 8px 22px rgba(167,139,250,.26)}
.fx-bhs__btn:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (hover:hover){
  .fx-bhs__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.58);background:rgba(24,22,38,.88);color:#F4F4F1}
  .fx-bhs__btn[aria-pressed="true"]:hover{background:#C4B5FD;color:#120A24}
}
.fx-bhs__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-bhs__hint,.fx-bhs__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-bhs__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-bhs__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-bhs__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Rotating double helix strand of depth-shaded luminous beads"></canvas>
  <div class="fx-bhs__vignette pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-bhs__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-bhs__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>BEAD HELIX · STRAND</span>
    <span class="fx-bhs__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>52 BEADS · TWIST 6.0 · SPIN +</span>
  </div>

  <div class="fx-bhs__controls absolute bottom-3.5 left-3.5 z-[5] flex flex-wrap gap-2" role="group" aria-label="Helix controls">
    <button class="fx-bhs__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-reverse aria-pressed="false">Reverse spin</button>
    <button class="fx-bhs__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-rungs aria-pressed="false">Rungs off</button>
    <button class="fx-bhs__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-bhs__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">52 DEPTH-SORTED BEADS · 26 RUNGS · POINTER TILTS THE AXIS</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const reverseBtn = root.querySelector('[data-reverse]');
  const rungsBtn = root.querySelector('[data-rungs]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const RUNGS = 26;
  let W = 1, H = 1, dpr = 1;
  let reversed = false, rungsOn = true, paused = false, visible = true;
  let tilt = 0, tiltTarget = 0;
  let clock = 0.7, raf = 0, last = 0, alive = true;

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(clock);
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#110E24');
    bg.addColorStop(0.55, '#08090C');
    bg.addColorStop(1, '#05060A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const cx = W * 0.5;
    const top = H * 0.14;
    const bottom = H * 0.86;
    const len = bottom - top;
    const R = Math.min(W * 0.17, H * 0.22);
    const dir = reversed ? -1 : 1;
    const phase = t * 1.05 * dir + tilt * 0.9;
    const twist = 6.0;

    /* axis guides */
    ctx.strokeStyle = 'rgba(244,244,241,.09)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, top - 12);
    ctx.lineTo(cx, bottom + 12);
    ctx.stroke();
    for (let g = 0; g <= 4; g += 1) {
      const gy = top + (len * g) / 4;
      ctx.beginPath();
      ctx.moveTo(cx - R - 16, gy);
      ctx.lineTo(cx - R - 6, gy);
      ctx.moveTo(cx + R + 6, gy);
      ctx.lineTo(cx + R + 16, gy);
      ctx.stroke();
    }

    const beads = [];
    for (let i = 0; i < RUNGS; i += 1) {
      const u = i / (RUNGS - 1);
      const y = top + u * len + Math.sin(u * Math.PI) * 8 * 0;
      const a = phase + u * Math.PI * 2 * twist;
      const ax = cx + Math.cos(a) * R;
      const az = Math.sin(a);
      const bx = cx + Math.cos(a + Math.PI) * R;
      const bz = Math.sin(a + Math.PI);
      beads.push({ x: ax, y: y, z: az, side: 0, i: i });
      beads.push({ x: bx, y: y, z: bz, side: 1, i: i });

      if (rungsOn) {
        const depth = (Math.max(az, bz) + 1) * 0.5;
        const g = ctx.createLinearGradient(ax, y, bx, y);
        g.addColorStop(0, 'rgba(167,139,250,' + (0.1 + depth * 0.32).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(163,230,53,' + (0.1 + depth * 0.32).toFixed(3) + ')');
        ctx.strokeStyle = g;
        ctx.lineWidth = 0.8 + depth * 1.1;
        ctx.beginPath();
        ctx.moveTo(ax, y);
        ctx.lineTo(bx, y);
        ctx.stroke();
      }
    }

    beads.sort(function (p, q) { return p.z - q.z; });

    for (let k = 0; k < beads.length; k += 1) {
      const b = beads[k];
      const depth = (b.z + 1) * 0.5;
      const r = 2.2 + depth * depth * 6.4;
      const alpha = 0.24 + depth * 0.76;
      const col = b.side === 0 ? [167, 139, 250] : [163, 230, 53];
      const hot = b.side === 0 ? [237, 233, 254] : [247, 254, 231];

      /* glow halo */
      const glow = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, r * 4.2);
      glow.addColorStop(0, 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + (0.34 * alpha).toFixed(3) + ')');
      glow.addColorStop(1, 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(b.x, b.y, r * 4.2, 0, Math.PI * 2);
      ctx.fill();

      /* bead body */
      const body = ctx.createRadialGradient(b.x - r * 0.32, b.y - r * 0.34, 0, b.x, b.y, r);
      body.addColorStop(0, 'rgba(' + hot[0] + ',' + hot[1] + ',' + hot[2] + ',' + Math.min(1, alpha + 0.1).toFixed(3) + ')');
      body.addColorStop(0.5, 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + alpha.toFixed(3) + ')');
      body.addColorStop(1, 'rgba(' + Math.round(col[0] * 0.42) + ',' + Math.round(col[1] * 0.42) + ',' + Math.round(col[2] * 0.42) + ',' + alpha.toFixed(3) + ')');
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
      ctx.fill();

      /* specular pin */
      if (depth > 0.62) {
        ctx.fillStyle = 'rgba(255,255,255,' + (0.5 * depth).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(b.x - r * 0.34, b.y - r * 0.36, Math.max(0.7, r * 0.2), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /* end caps */
    ctx.fillStyle = 'rgba(196,181,253,.75)';
    ctx.fillRect(cx - 3, top - 16, 6, 4);
    ctx.fillRect(cx - 3, bottom + 12, 6, 4);
  }

  function paintRead() {
    readEl.textContent = (RUNGS * 2) + ' BEADS · TWIST 6.0 · SPIN ' + (reversed ? '−' : '+');
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    tilt += (tiltTarget - tilt) * Math.min(1, dt * 5);
    draw(clock);
    paintRead();
    if (!paused && visible) raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || paused || !visible || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function onMove(e) {
    const rect = root.getBoundingClientRect();
    tiltTarget = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2));
    if (reduce) { tilt = tiltTarget; draw(clock); paintRead(); } else start();
  }
  function onLeave() { tiltTarget = 0; }
  function onReverse() {
    reversed = !reversed;
    reverseBtn.setAttribute('aria-pressed', reversed ? 'true' : 'false');
    draw(clock);
    paintRead();
  }
  function onRungs() {
    rungsOn = !rungsOn;
    rungsBtn.setAttribute('aria-pressed', rungsOn ? 'false' : 'true');
    rungsBtn.textContent = rungsOn ? 'Rungs off' : 'Rungs on';
    draw(clock);
    paintRead();
  }
  function onPause() {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    if (paused) stop(); else start();
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  reverseBtn.addEventListener('click', onReverse);
  rungsBtn.addEventListener('click', onRungs);
  pauseBtn.addEventListener('click', onPause);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) { if (!paused) start(); } else stop();
      });
    }, { threshold: 0.01 });
    io.observe(root);
  }

  measure();
  paintRead();
  if (!reduce) start();

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
    reverseBtn.removeEventListener('click', onReverse);
    rungsBtn.removeEventListener('click', onRungs);
    pauseBtn.removeEventListener('click', onPause);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-bhs',
  componentName: 'BeadHelixStrand'
});

export const mount = component.mount;
export const code = component.code;
export default component;
