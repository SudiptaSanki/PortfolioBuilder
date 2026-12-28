import { define } from '../_kit.js';

/* 05 — ASCII torus field
   A rotating 3D donut rasterised as crisp monospace glyphs on a canvas.
   3,360 surface samples of a R 1.0 / r 0.42 torus are rotated on two axes,
   projected with perspective and written into a z-buffered character grid,
   shaded by a single directional light plus a tight specular highlight. */

export const meta = {
  slug: 'ascii-torus-field',
  name: 'ASCII torus field',
  group: 'Liquid, Optics & Kinetic Shaders',
  blurb: 'A rotating 3D donut rendered as crisp ASCII glyphs inside a canvas. Thousands of torus surface samples are projected with perspective into a z-buffered character grid and lit by one directional light — deep violet in shadow through pale ink to signal lime at the highlight. Spin reverses the rotation, Chars swaps the glyph ramp, and pointer X tilts the donut.',
  hint: 'move the pointer sideways to tilt the torus · reverse the spin · swap the glyph ramp'
};

const html = `
<div class="fx-atf__inner" data-root>
  <canvas class="fx-atf__canvas" data-canvas aria-label="Rotating 3D ASCII donut rendered in a character grid"></canvas>
  <div class="fx-atf__scan" aria-hidden="true"></div>

  <div class="fx-atf__hud">
    <span class="fx-atf__tag"><i aria-hidden="true"></i>ASCII TORUS · FIELD</span>
    <span class="fx-atf__read" data-read>78 × 30 GRID · ANGLE 000° · SOLID</span>
  </div>

  <div class="fx-atf__controls" role="group" aria-label="ASCII torus controls">
    <button class="fx-atf__btn" type="button" data-spin aria-pressed="false">Reverse spin</button>
    <button class="fx-atf__btn" type="button" data-chars aria-pressed="false">Glyph ramp</button>
    <button class="fx-atf__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-atf__hint">6,728 TORUS SAMPLES · Z-BUFFERED GLYPH GRID · ONE DIRECTIONAL LIGHT</p>
</div>
`;

const css = `
.fx-atf{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-atf,.fx-atf *,.fx-atf *::before,.fx-atf *::after{box-sizing:border-box}
.fx-atf__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(90% 80% at 50% 44%,#110E22 0%,#08090C 58%,#05060A 100%)}
.fx-atf__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-atf__scan{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,255,255,.026) 0 1px,transparent 1px 3px),radial-gradient(112% 100% at 50% 46%,transparent 54%,rgba(4,5,9,.72) 100%)}
.fx-atf__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-atf__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.66);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-atf__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-atf__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-atf__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;flex-wrap:wrap;gap:8px}
.fx-atf__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.74);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-atf__btn:active{transform:scale(.95)}
.fx-atf__btn[aria-pressed="true"]{background:#A78BFA;border-color:transparent;color:#120A24;box-shadow:0 8px 22px rgba(167,139,250,.26)}
.fx-atf__btn:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (hover:hover){
  .fx-atf__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.58);background:rgba(24,22,38,.9);color:#F4F4F1}
  .fx-atf__btn[aria-pressed="true"]:hover{background:#C4B5FD;color:#120A24}
}
.fx-atf__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:460px){
  .fx-atf__hint,.fx-atf__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-atf__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-atf__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-atf__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Rotating 3D ASCII donut rendered in a character grid"></canvas>
  <div class="fx-atf__scan pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-atf__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-atf__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>ASCII TORUS · FIELD</span>
    <span class="fx-atf__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>78 × 30 GRID · ANGLE 000° · SOLID</span>
  </div>

  <div class="fx-atf__controls absolute bottom-3.5 left-3.5 z-[5] flex flex-wrap gap-2" role="group" aria-label="ASCII torus controls">
    <button class="fx-atf__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-spin aria-pressed="false">Reverse spin</button>
    <button class="fx-atf__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-chars aria-pressed="false">Glyph ramp</button>
    <button class="fx-atf__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-atf__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">6,728 TORUS SAMPLES · Z-BUFFERED GLYPH GRID · ONE DIRECTIONAL LIGHT</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const spinBtn = root.querySelector('[data-spin]');
  const charsBtn = root.querySelector('[data-chars]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const RAMPS = [' .:-=+*#%@', ' .·oO0@'];
  const NU = 116, NV = 58;

  let W = 1, H = 1, dpr = 1;
  let cols = 60, rows = 26, cellW = 8, rowH = 11, fontSize = 12;
  let zBuf = new Float32Array(1), lBuf = new Float32Array(1), hitBuf = new Uint8Array(1);
  let paused = false, visible = true;
  let reversed = false, rampIdx = 0;
  let tilt = 0, tiltTarget = 0;
  let clock = 1.1, raf = 0, last = 0, alive = true;
  let hits = 0;

  /* precompute torus u,v lattice */
  const tu = new Float32Array(NU * NV), tv = new Float32Array(NU * NV);
  for (let i = 0; i < NU; i += 1) {
    for (let j = 0; j < NV; j += 1) {
      tu[i * NV + j] = (i / NU) * Math.PI * 2;
      tv[i * NV + j] = (j / NV) * Math.PI * 2;
    }
  }

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    fontSize = Math.max(7, Math.round(Math.min(W / 54, H / 28)));
    cellW = fontSize * 0.6;
    rowH = fontSize * 1.04;
    cols = Math.max(24, Math.floor(W / cellW));
    rows = Math.max(12, Math.floor((H * 0.84) / rowH));
    cellW = W / cols;
    zBuf = new Float32Array(cols * rows);
    lBuf = new Float32Array(cols * rows);
    hitBuf = new Uint8Array(cols * rows);
    draw(clock);
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0E0B1E');
    bg.addColorStop(0.55, '#08090C');
    bg.addColorStop(1, '#05060A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* faint reference grid dots */
    ctx.fillStyle = 'rgba(167,139,250,.10)';
    for (let gy = 0; gy < rows; gy += 4) {
      for (let gx = 0; gx < cols; gx += 4) ctx.fillRect(gx * cellW + cellW * 0.5, H * 0.09 + gy * rowH + rowH * 0.5, 1, 1);
    }

    zBuf.fill(1e9);
    lBuf.fill(0);
    hitBuf.fill(0);

    const speed = reversed ? -1 : 1;
    const A = 0.62 + tilt * 0.4 + Math.sin(t * 0.35) * 0.12;
    const B = t * 0.95 * speed + 0.4;
    const ca = Math.cos(A), sa = Math.sin(A), cb = Math.cos(B), sb = Math.sin(B);

    const y0 = H * 0.09;
    const cx = cols * 0.5;
    const cy = rows * 0.5;
    const K = Math.min(cols * 0.42, rows * 0.74);
    const R = 1.0, r = 0.46;
    const fov = 3.25, dist = 3.2;

    /* light: from upper-left-front; camera looks toward +z */
    const lx = -0.46, ly = 0.62, lz = -0.64;
    const hx = lx, hy = ly, hz = lz - 1; /* half-vector with view (0,0,-1) */
    const hl = Math.sqrt(hx * hx + hy * hy + hz * hz);
    const hnx = hx / hl, hny = hy / hl, hnz = hz / hl;

    for (let i = 0; i < NU; i += 1) {
      const u = tu[i * NV];
      const cu = Math.cos(u), su = Math.sin(u);
      for (let j = 0; j < NV; j += 1) {
        const v = tv[i * NV + j];
        const cv = Math.cos(v), sv = Math.sin(v);
        const rr = R + r * cv;
        const px = rr * cu;
        const py = rr * su;
        const pz = r * sv;
        /* normal */
        const nx0 = cv * cu, ny0 = cv * su, nz0 = sv;

        /* rotate X by A */
        const py1 = py * ca - pz * sa;
        const pz1 = py * sa + pz * ca;
        const ny1 = ny0 * ca - nz0 * sa;
        const nz1 = ny0 * sa + nz0 * ca;

        /* rotate Y by B */
        const px2 = px * cb + pz1 * sb;
        const pz2 = -px * sb + pz1 * cb;
        const nx2 = nx0 * cb + nz1 * sb;
        const nz2 = -nx0 * sb + nz1 * cb;

        const depth = dist + pz2;
        if (depth < 0.2) continue;
        const scale = fov / depth;
        const gx = Math.round(cx + px2 * scale * K);
        const gy = Math.round(cy - py1 * scale * K * 0.58);
        if (gx < 0 || gx >= cols || gy < 0 || gy >= rows) continue;
        const idx = gy * cols + gx;
        if (pz2 < zBuf[idx]) {
          const ndl = nx2 * lx + ny1 * ly + nz2 * lz;
          const diff = Math.max(0, ndl);
          const ndh = nx2 * hnx + ny1 * hny + nz2 * hnz;
          const spec = Math.pow(Math.max(0, ndh), 22) * 0.9;
          const rim = Math.pow(1 - Math.abs(nx2 * 0 + ny1 * 0 + nz2 * -1), 3) * 0.22;
          const lum = Math.max(0, Math.min(1, 0.1 + diff * 0.82 + spec + rim));
          zBuf[idx] = pz2;
          lBuf[idx] = lum;
          hitBuf[idx] = 1;
        }
      }
    }

    /* render glyphs back-to-front is unnecessary: cells are unique */
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 ' + fontSize + 'px "Commit Mono", ui-monospace, monospace';
    const ramp = RAMPS[rampIdx];
    let count = 0;

    for (let gy = 0; gy < rows; gy += 1) {
      for (let gx = 0; gx < cols; gx += 1) {
        const idx = gy * cols + gx;
        if (!hitBuf[idx]) continue;
        count += 1;
        const lum = lBuf[idx];
        const ch = ramp[Math.max(1, Math.min(ramp.length - 1, Math.round(lum * (ramp.length - 1))))];
        let cr, cg, cb2;
        if (lum < 0.5) {
          const k = lum / 0.5;
          cr = Math.round(124 + (196 - 124) * k);
          cg = Math.round(107 + (181 - 107) * k);
          cb2 = Math.round(250 + (253 - 250) * k);
        } else {
          const k = (lum - 0.5) / 0.5;
          cr = Math.round(196 + (163 - 196) * k);
          cg = Math.round(181 + (230 - 181) * k);
          cb2 = Math.round(253 + (53 - 253) * k);
        }
        ctx.fillStyle = 'rgba(' + cr + ',' + cg + ',' + cb2 + ',' + (0.34 + lum * 0.66).toFixed(2) + ')';
        ctx.fillText(ch, gx * cellW + cellW * 0.5, y0 + gy * rowH + rowH * 0.5);
      }
    }
    hits = count;
  }

  function paintRead() {
    const deg = (((clock * 0.95 * (reversed ? -1 : 1)) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2)) * 180 / Math.PI;
    readEl.textContent = cols + ' × ' + rows + ' GRID · ANGLE ' + String(Math.round(deg)).padStart(3, '0') + '° · ' + hits + ' GLYPHS';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    tilt += (tiltTarget - tilt) * Math.min(1, dt * 4.5);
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
  function onSpin() {
    reversed = !reversed;
    spinBtn.setAttribute('aria-pressed', reversed ? 'true' : 'false');
    draw(clock);
    paintRead();
  }
  function onChars() {
    rampIdx = (rampIdx + 1) % RAMPS.length;
    charsBtn.setAttribute('aria-pressed', rampIdx === 1 ? 'true' : 'false');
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
  spinBtn.addEventListener('click', onSpin);
  charsBtn.addEventListener('click', onChars);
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
  draw(clock);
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
    spinBtn.removeEventListener('click', onSpin);
    charsBtn.removeEventListener('click', onChars);
    pauseBtn.removeEventListener('click', onPause);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-atf',
  componentName: 'AsciiTorusField'
});

export const mount = component.mount;
export const code = component.code;
export default component;
