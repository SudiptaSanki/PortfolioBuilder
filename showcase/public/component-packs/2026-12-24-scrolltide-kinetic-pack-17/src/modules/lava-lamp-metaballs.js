import { define } from '../_kit.js';

/* 02 — Lava lamp metaballs
   A low-resolution scalar field sums six drifting orbs and thresholds it
   into one molten silhouette that merges and splits like a lava lamp.
   The field is upscaled with bilinear smoothing and finished with soft
   specular highlights, an additive halo and pointer pull on the nearest orb. */

export const meta = {
  slug: 'lava-lamp-metaballs',
  name: 'Lava lamp metaballs',
  group: 'Liquid, Optics & Kinetic Shaders',
  blurb: 'Soft glowing metaballs merged into one molten silhouette. A real scalar field (sum of inverse-square radii) is thresholded on a low-res grid, upscaled with smoothing and finished with specular cores; orbs drift, split and re-merge, the pointer pulls the nearest orb and Add orb tops up the lamp.',
  hint: 'move the pointer to pull the nearest orb · add an orb · swap heat'
};

const html = `
<div class="fx-llm__inner" data-root>
  <canvas class="fx-llm__canvas" data-canvas aria-label="Glowing molten metaballs merging and separating"></canvas>
  <div class="fx-llm__vignette" aria-hidden="true"></div>

  <div class="fx-llm__hud">
    <span class="fx-llm__tag"><i aria-hidden="true"></i>LAVA LAMP · METABALLS</span>
    <span class="fx-llm__read" data-read>6 ORBS · VIOLET · FILL 0%</span>
  </div>

  <div class="fx-llm__controls" role="group" aria-label="Metaball controls">
    <button class="fx-llm__btn" type="button" data-add>Add orb</button>
    <button class="fx-llm__btn" type="button" data-tone aria-pressed="false">Lime heat</button>
    <button class="fx-llm__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-llm__hint">INVERSE-SQUARE FIELD · THRESHOLD 1.0 · BILINEAR UPSCALE</p>
</div>
`;

const css = `
.fx-llm{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-llm,.fx-llm *,.fx-llm *::before,.fx-llm *::after{box-sizing:border-box}
.fx-llm__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(90% 80% at 50% 45%,#15102A 0%,#0A0814 52%,#05060A 100%)}
.fx-llm__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-llm__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(112% 100% at 50% 46%,transparent 54%,rgba(4,5,9,.72) 100%),linear-gradient(180deg,rgba(4,5,9,.42),transparent 20%,transparent 78%,rgba(4,5,9,.52))}
.fx-llm__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-llm__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.62);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-llm__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-llm__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-llm__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;flex-wrap:wrap;gap:8px}
.fx-llm__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.72);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-llm__btn:active{transform:scale(.95)}
.fx-llm__btn[aria-pressed="true"]{background:#A78BFA;border-color:transparent;color:#120A24;box-shadow:0 8px 22px rgba(167,139,250,.26)}
.fx-llm__btn:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (hover:hover){
  .fx-llm__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.58);background:rgba(24,22,38,.88);color:#F4F4F1}
  .fx-llm__btn[aria-pressed="true"]:hover{background:#C4B5FD;color:#120A24}
}
.fx-llm__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-llm__hint,.fx-llm__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-llm__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-llm__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-llm__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Glowing molten metaballs merging and separating"></canvas>
  <div class="fx-llm__vignette pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-llm__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-llm__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>LAVA LAMP · METABALLS</span>
    <span class="fx-llm__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>6 ORBS · VIOLET · FILL 0%</span>
  </div>

  <div class="fx-llm__controls absolute bottom-3.5 left-3.5 z-[5] flex flex-wrap gap-2" role="group" aria-label="Metaball controls">
    <button class="fx-llm__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-add>Add orb</button>
    <button class="fx-llm__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-tone aria-pressed="false">Lime heat</button>
    <button class="fx-llm__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-llm__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">INVERSE-SQUARE FIELD · THRESHOLD 1.0 · BILINEAR UPSCALE</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const addBtn = root.querySelector('[data-add]');
  const toneBtn = root.querySelector('[data-tone]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const low = document.createElement('canvas');
  const lctx = low.getContext('2d');
  let field = null;

  const VIOLET = { deep: [76, 29, 149], mid: [167, 139, 250], hot: [237, 233, 254], halo: [139, 92, 246] };
  const LIME = { deep: [63, 98, 18], mid: [163, 230, 53], hot: [247, 254, 231], halo: [132, 204, 22] };

  let W = 1, H = 1, dpr = 1, gw = 1, gh = 1, cell = 4;
  let lime = false, paused = false, visible = true;
  let clock = 1.6, raf = 0, last = 0, alive = true;
  let pull = null; /* {x, y} in 0..1 when pointer is inside */

  function makeOrbs(n) {
    const list = [];
    for (let i = 0; i < n; i += 1) {
      const a = i * 2.39996;
      list.push({
        bx: 0.34 + 0.32 * Math.cos(a),
        by: 0.48 + 0.3 * Math.sin(a * 1.31),
        ax: 0.16 + 0.07 * ((i % 3) + 1) / 2,
        ay: 0.12 + 0.05 * ((i % 4) + 1) / 2,
        fx: 0.42 + (i % 4) * 0.13,
        fy: 0.35 + (i % 3) * 0.17,
        px: i * 1.71,
        py: i * 2.37,
        r: 0.082 + (i % 3) * 0.016,
        dx: 0, dy: 0
      });
    }
    return list;
  }

  let orbs = makeOrbs(6);

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    /* low-res field: about 105 cells across the short side */
    cell = Math.max(3.2, Math.min(W, H) / 96);
    gw = Math.max(24, Math.ceil(W / cell));
    gh = Math.max(18, Math.ceil(H / cell));
    low.width = gw;
    low.height = gh;
    field = lctx.createImageData(gw, gh);
    draw(clock);
  }

  function orbPos(o, t) {
    let x = o.bx + Math.sin(t * o.fx + o.px) * o.ax + Math.sin(t * o.fx * 0.47 + o.py) * o.ax * 0.4;
    let y = o.by + Math.cos(t * o.fy + o.py) * o.ay + Math.sin(t * o.fy * 0.61 + o.px) * o.ay * 0.35;
    x += o.dx;
    y += o.dy;
    return { x: Math.max(0.08, Math.min(0.92, x)), y: Math.max(0.1, Math.min(0.9, y)) };
  }

  function draw(t) {
    const P = lime ? LIME : VIOLET;
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0D0A1C');
    bg.addColorStop(0.55, '#08070F');
    bg.addColorStop(1, '#05060A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* positions in low-res grid space */
    const pts = orbs.map(function (o) {
      const p = orbPos(o, t);
      return { gx: p.x * gw, gy: p.y * gh, r2: (o.r * Math.min(gw, gh) * 1.1) * (o.r * Math.min(gw, gh) * 1.1) };
    });

    const data = field.data;
    let peak = 0;
    let filled = 0;
    for (let j = 0; j < gh; j += 1) {
      for (let i = 0; i < gw; i += 1) {
        let s = 0;
        for (let k = 0; k < pts.length; k += 1) {
          const dx = i - pts[k].gx;
          const dy = j - pts[k].gy;
          s += pts[k].r2 / (dx * dx + dy * dy + 0.001);
        }
        if (s > peak) peak = s;
        if (s > 1) filled += 1;
        const idx = (j * gw + i) * 4;
        const inside = Math.max(0, Math.min(1, (s - 0.9) / 0.9));
        const halo = Math.max(0, Math.min(1, (s - 0.2) / 0.7));
        const core = Math.max(0, Math.min(1, (s - 2.4) / 7));
        /* blend halo -> mid -> hot */
        let r = 8 + P.halo[0] * halo * 0.42 + P.mid[0] * inside * 0.82 + P.hot[0] * core * 0.55;
        let g = 9 + P.halo[1] * halo * 0.42 + P.mid[1] * inside * 0.82 + P.hot[1] * core * 0.55;
        let b = 12 + P.halo[2] * halo * 0.42 + P.mid[2] * inside * 0.82 + P.hot[2] * core * 0.55;
        /* surface rim: brighten just inside the threshold */
        const rim = inside * (1 - inside) * 4;
        r += P.hot[0] * rim * 0.34;
        g += P.hot[1] * rim * 0.34;
        b += P.hot[2] * rim * 0.34;
        data[idx] = Math.min(255, r);
        data[idx + 1] = Math.min(255, g);
        data[idx + 2] = Math.min(255, b);
        data[idx + 3] = 255;
      }
    }
    lctx.putImageData(field, 0, 0);

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(low, 0, 0, W, H);

    /* specular cores on top for a wet lamp finish */
    ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < orbs.length; k += 1) {
      const p = orbPos(orbs[k], t);
      const cx = p.x * W;
      const cy = p.y * H;
      const rr = orbs[k].r * Math.min(W, H) * 0.95;
      const spec = ctx.createRadialGradient(cx - rr * 0.28, cy - rr * 0.34, 0, cx - rr * 0.28, cy - rr * 0.34, rr * 0.7);
      spec.addColorStop(0, 'rgba(255,255,255,' + (lime ? '0.32' : '0.28') + ')');
      spec.addColorStop(0.4, 'rgba(' + P.halo[0] + ',' + P.halo[1] + ',' + P.halo[2] + ',0.14)');
      spec.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = spec;
      ctx.beginPath();
      ctx.arc(cx - rr * 0.28, cy - rr * 0.34, rr * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';

    /* top gloss arc on the glass vessel */
    const glass = ctx.createLinearGradient(0, 0, 0, H * 0.2);
    glass.addColorStop(0, 'rgba(255,255,255,.07)');
    glass.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glass;
    ctx.fillRect(0, 0, W, H * 0.2);
    return Math.round((filled / (gw * gh)) * 100);
  }

  function paintRead(peak) {
    readEl.textContent = orbs.length + ' ORBS · ' + (lime ? 'LIME' : 'VIOLET') + ' · FILL ' + peak + '%';
  }

  let lastPeak = 0;

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    orbs.forEach(function (o, i) {
      let tx = 0, ty = 0;
      if (pull) {
        const p = orbPos(o, clock);
        const dx = pull.x - p.x;
        const dy = pull.y - p.y;
        const d2 = dx * dx + dy * dy + 0.004;
        const w = 0.035 / d2;
        tx = Math.max(-0.12, Math.min(0.12, dx * w));
        ty = Math.max(-0.12, Math.min(0.12, dy * w));
      }
      o.dx += (tx - o.dx) * Math.min(1, dt * 3.2);
      o.dy += (ty - o.dy) * Math.min(1, dt * 3.2);
      if (i === 0) { /* orb motion is analytic; dx/dy only adds pull */ }
    });
    lastPeak = draw(clock);
    paintRead(lastPeak);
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
    pull = { x: (e.clientX - rect.left) / Math.max(1, rect.width), y: (e.clientY - rect.top) / Math.max(1, rect.height) };
    if (reduce) { lastPeak = draw(clock); paintRead(lastPeak); } else start();
  }
  function onLeave() { pull = null; }
  function onAdd() {
    if (orbs.length >= 9) {
      orbs = makeOrbs(6);
    } else {
      const i = orbs.length;
      const a = i * 2.39996;
      orbs.push({
        bx: 0.3 + 0.4 * Math.cos(a), by: 0.46 + 0.28 * Math.sin(a * 1.3),
        ax: 0.12 + 0.05 * (i % 3), ay: 0.1 + 0.04 * (i % 2),
        fx: 0.5 + (i % 3) * 0.12, fy: 0.4 + (i % 4) * 0.1,
        px: i * 1.71, py: i * 2.37, r: 0.078 + (i % 2) * 0.016, dx: 0, dy: 0
      });
    }
    lastPeak = draw(clock);
    paintRead(lastPeak);
    if (!reduce) start();
  }
  function onTone() {
    lime = !lime;
    toneBtn.setAttribute('aria-pressed', lime ? 'true' : 'false');
    toneBtn.textContent = lime ? 'Violet heat' : 'Lime heat';
    lastPeak = draw(clock);
    paintRead(lastPeak);
  }
  function onPause() {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    if (paused) stop(); else start();
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  addBtn.addEventListener('click', onAdd);
  toneBtn.addEventListener('click', onTone);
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
  lastPeak = draw(clock);
  paintRead(lastPeak);
  if (!reduce) start();

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
    addBtn.removeEventListener('click', onAdd);
    toneBtn.removeEventListener('click', onTone);
    pauseBtn.removeEventListener('click', onPause);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-llm',
  componentName: 'LavaLampMetaballs'
});

export const mount = component.mount;
export const code = component.code;
export default component;
