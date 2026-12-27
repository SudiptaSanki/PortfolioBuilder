import { define } from '../_kit.js';

/* 03 — Voronoi crack seam compare
   Two real geometries over one plate: a mechanical grid mesh, and the
   Voronoi diagram of 34 jittered sites built by clipping each cell against
   the perpendicular bisector of every other site. The seam between them is
   a jagged crack, not a straight clip line, and it is a real slider. */

export const meta = {
  slug: 'voronoi-crack-seam-compare',
  name: 'Voronoi crack seam compare',
  group: 'Canvas & Shader Surfaces',
  blurb: 'A before/after compare where both halves are computed: a mechanical grid mesh against the Voronoi diagram of 34 sites. The seam itself is a crack that grows widest where it is dragged.',
  hint: 'drag the seam · arrows nudge'
};

const html = `
<div class="fx-vc" data-root>
  <canvas class="fx-vc__canvas" data-canvas aria-hidden="true"></canvas>
  <span class="fx-vc__scan" aria-hidden="true"></span>

  <div class="fx-vc__hud" aria-hidden="true">
    <span class="fx-vc__tag">MESH · 192 TRI</span>
    <span class="fx-vc__read" data-read>SEAM 50%</span>
    <span class="fx-vc__tag fx-vc__tag--right">VORONOI · 34 CELLS</span>
  </div>

  <div class="fx-vc__handle" data-handle role="slider" tabindex="0" aria-label="Crack seam position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
    <span class="fx-vc__grip" aria-hidden="true">
      <svg viewBox="0 0 18 18" width="12" height="12" aria-hidden="true"><path d="M6 4 2.5 9 6 14M12 4l3.5 5L12 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </span>
  </div>

  <p class="fx-vc__hint">DRAG ANYWHERE ON THE PLATE · ARROWS NUDGE · ENTER CENTRES THE SEAM</p>
</div>
`;

const css = `
.fx-vc{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-vc,.fx-vc *,.fx-vc *::before,.fx-vc *::after{box-sizing:border-box}
.fx-vc__canvas{position:absolute;inset:0;display:block;width:100%;height:100%;cursor:ew-resize;touch-action:none}
.fx-vc__scan{position:absolute;inset:0;pointer-events:none;z-index:2;
  background:repeating-linear-gradient(0deg,rgba(244,244,245,.028) 0 1px,transparent 1px 3px),
    radial-gradient(90% 80% at 50% 50%,transparent 40%,rgba(9,9,11,.55) 100%)}
.fx-vc__hud{position:absolute;left:16px;right:16px;top:13px;z-index:3;display:flex;
  align-items:baseline;justify-content:space-between;gap:8px;pointer-events:none;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7.5px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-vc__tag{color:#A1A1AA}
.fx-vc__tag--right{color:#C4B5FD;text-align:right}
.fx-vc__read{color:#22D3EE;font-variant-numeric:tabular-nums}
.fx-vc__handle{position:absolute;top:50%;left:50%;z-index:4;width:34px;height:34px;
  margin:-17px 0 0 -17px;display:grid;place-items:center;border-radius:50%;
  border:1px solid rgba(244,244,245,.5);background:rgba(9,9,11,.72);color:#F4F4F5;
  cursor:ew-resize;touch-action:none;box-shadow:0 0 0 6px rgba(9,9,11,.28),0 8px 22px rgba(0,0,0,.55);
  transition:transform .2s cubic-bezier(.16,1,.3,1),border-color .2s,background .2s;
  will-change:transform}
.fx-vc__handle:hover{border-color:#22D3EE;background:rgba(17,17,20,.9);transform:scale(1.06)}
.fx-vc__handle:active{transform:scale(.96)}
.fx-vc__handle:focus-visible{outline:2px solid #A855F7;outline-offset:3px}
.fx-vc__grip{display:grid;place-items:center}
.fx-vc__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:3}
@container (max-width:430px){
  .fx-vc__tag--right{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <canvas class="fx-vc__canvas absolute inset-0 block h-full w-full cursor-ew-resize [touch-action:none]" data-canvas aria-hidden="true"></canvas>
  <span class="pointer-events-none absolute inset-0 z-[2] bg-[repeating-linear-gradient(0deg,rgba(244,244,245,0.028)_0_1px,transparent_1px_3px),radial-gradient(90%_80%_at_50%_50%,transparent_40%,rgba(9,9,11,0.55)_100%)]" aria-hidden="true"></span>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[3] flex items-baseline justify-between gap-2 text-[7.5px] uppercase tracking-[0.15em]">
    <span class="text-[#A1A1AA]">MESH · 192 TRI</span>
    <span class="text-[7.5px] uppercase tracking-[0.15em] text-[#22D3EE] [font-variant-numeric:tabular-nums]" data-read>SEAM 50%</span>
    <span class="text-right text-[#C4B5FD]">VORONOI · 34 CELLS</span>
  </div>

  <div class="fx-vc__handle absolute left-1/2 top-1/2 z-[4] -ml-[17px] -mt-[17px] grid h-[34px] w-[34px] cursor-ew-resize place-items-center rounded-full border border-[#F4F4F580] bg-[#09090BB8] text-[#F4F4F5] shadow-[0_0_0_6px_rgba(9,9,11,0.28),0_8px_22px_rgba(0,0,0,0.55)] transition hover:border-[#22D3EE] hover:bg-[#111114E6] active:scale-[0.96]" data-handle role="slider" tabindex="0" aria-label="Crack seam position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
    <span class="grid place-items-center" aria-hidden="true">
      <svg viewBox="0 0 18 18" width="12" height="12" aria-hidden="true"><path d="M6 4 2.5 9 6 14M12 4l3.5 5L12 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </span>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[3] m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">DRAG ANYWHERE ON THE PLATE · ARROWS NUDGE · ENTER CENTRES THE SEAM</p>
</div>
`;

const twCss = `
.fx-vc__canvas{cursor:ew-resize;touch-action:none}
.fx-vc__handle:hover{border-color:#22D3EE;background:rgba(17,17,20,0.9);transform:scale(1.06)}
.fx-vc__handle:focus-visible{outline:2px solid #A855F7;outline-offset:3px}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const handle = root.querySelector('[data-handle]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const ctx = canvas.getContext('2d');

  let seed = 20261216;
  function rnd() {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  }

  const SITES = [];
  for (let i = 0; i < 34; i += 1) {
    SITES.push({ x: 0.04 + rnd() * 0.92, y: 0.06 + rnd() * 0.88 });
  }
  const CELLS = SITES.map((site, index) => {
    let poly = [
      { x: -0.4, y: -0.4 },
      { x: 1.4, y: -0.4 },
      { x: 1.4, y: 1.4 },
      { x: -0.4, y: 1.4 }
    ];
    for (let j = 0; j < SITES.length; j += 1) {
      if (j === index) continue;
      const other = SITES[j];
      const nx = other.x - site.x;
      const ny = other.y - site.y;
      const mx = (site.x + other.x) / 2;
      const my = (site.y + other.y) / 2;
      const c = nx * mx + ny * my;
      const out = [];
      for (let k = 0; k < poly.length; k += 1) {
        const a = poly[k];
        const b = poly[(k + 1) % poly.length];
        const da = nx * a.x + ny * a.y - c;
        const db = nx * b.x + ny * b.y - c;
        if (da <= 0) out.push(a);
        if ((da <= 0) !== (db <= 0)) {
          const t = da / (da - db);
          out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
        }
      }
      poly = out;
      if (!poly.length) break;
    }
    return { site, poly, tint: index % 5 };
  });

  const TINTS = [
    'rgba(34,211,238,.16)',
    'rgba(168,85,247,.17)',
    'rgba(20,184,166,.13)',
    'rgba(129,140,248,.15)',
    'rgba(244,244,245,.07)'
  ];

  let seam = 0.5;
  let target = 0.5;
  let w = 0;
  let h = 0;
  let raf = 0;
  let dirty = true;

  function seamPath(ratio) {
    const pts = [];
    const N = 18;
    for (let i = 0; i <= N; i += 1) {
      const y = (i / N) * h;
      const jitter = Math.sin(i * 2.7 + ratio * 6.1) * 10 + Math.sin(i * 0.83 - 1.4) * 7 + (i % 3 === 0 ? 5 : -3);
      pts.push({ x: ratio * w + jitter, y });
    }
    return pts;
  }

  function paint() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!w || !h) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, w, h);

    /* LEFT — mechanical grid mesh */
    const gx = 12;
    const gy = 8;
    ctx.strokeStyle = 'rgba(34,211,238,.2)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    for (let i = 0; i <= gx; i += 1) {
      const x = (i / gx) * w;
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let j = 0; j <= gy; j += 1) {
      const y = (j / gy) * h;
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(244,244,245,.13)';
    ctx.beginPath();
    for (let j = 0; j < gy; j += 1) {
      for (let i = 0; i < gx; i += 1) {
        const x0 = (i / gx) * w;
        const y0 = (j / gy) * h;
        const x1 = ((i + 1) / gx) * w;
        const y1 = ((j + 1) / gy) * h;
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
      }
    }
    ctx.stroke();
    ctx.fillStyle = 'rgba(34,211,238,.62)';
    for (let j = 0; j <= gy; j += 1) {
      for (let i = 0; i <= gx; i += 1) {
        ctx.fillRect((i / gx) * w - 1, (j / gy) * h - 1, 2, 2);
      }
    }

    /* RIGHT — Voronoi cells, clipped by the crack */
    const pts = seamPath(seam);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(w, 0);
    for (let i = 0; i < pts.length; i += 1) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.clip();

    const base = ctx.createLinearGradient(0, 0, w, h);
    base.addColorStop(0, '#0B0F1A');
    base.addColorStop(1, '#0D0812');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    CELLS.forEach((cell) => {
      if (cell.poly.length < 3) return;
      ctx.beginPath();
      cell.poly.forEach((point, index) => {
        const x = point.x * w;
        const y = point.y * h;
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = TINTS[cell.tint];
      ctx.fill();
      ctx.strokeStyle = 'rgba(244,244,245,.24)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.fillStyle = 'rgba(244,244,245,.5)';
      ctx.fillRect(cell.site.x * w - 1.1, cell.site.y * h - 1.1, 2.2, 2.2);
    });
    ctx.restore();

    /* the crack */
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.strokeStyle = 'rgba(168,85,247,.45)';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(34,211,238,.55)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(244,244,245,.92)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    /* crack debris */
    ctx.fillStyle = 'rgba(196,181,253,.7)';
    for (let i = 1; i < pts.length - 1; i += 3) {
      const p = pts[i];
      ctx.fillRect(p.x + 4, p.y - 2, 1.6, 1.6);
      ctx.fillRect(p.x - 5, p.y + 3, 1.2, 1.2);
    }

    handle.style.left = (seam * 100).toFixed(2) + '%';
    handle.setAttribute('aria-valuenow', String(Math.round(seam * 100)));
    read.textContent = 'SEAM ' + Math.round(seam * 100) + '%';
  }

  function size() {
    w = root.clientWidth || 660;
    h = root.clientHeight || 432;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    dirty = true;
    paint();
  }

  function aim(clientX) {
    const rect = root.getBoundingClientRect();
    target = Math.max(0.04, Math.min(0.96, (clientX - rect.left) / Math.max(1, rect.width)));
  }

  let dragging = false;
  canvas.addEventListener('pointerdown', (event) => {
    dragging = true;
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    }
    aim(event.clientX);
  }, { signal });
  canvas.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    aim(event.clientX);
  }, { signal });
  canvas.addEventListener('pointerup', () => { dragging = false; }, { signal });
  canvas.addEventListener('pointercancel', () => { dragging = false; }, { signal });
  handle.addEventListener('pointerdown', (event) => {
    dragging = true;
    event.preventDefault();
    handle.focus();
  }, { signal });

  handle.addEventListener('keydown', (event) => {
    const stepSize = event.shiftKey ? 0.1 : 0.02;
    let used = true;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') target -= stepSize;
    else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') target += stepSize;
    else if (event.key === 'Enter' || event.key === ' ') target = 0.5;
    else used = false;
    if (!used) return;
    event.preventDefault();
    target = Math.max(0.04, Math.min(0.96, target));
    seam = target;
    paint();
  }, { signal });

  function tick() {
    if (Math.abs(target - seam) > 0.0008) {
      seam += (target - seam) * 0.22;
      paint();
    } else if (dirty) {
      seam = target;
      dirty = false;
      paint();
    }
    raf = window.requestAnimationFrame(tick);
  }

  if (window.ResizeObserver) {
    const ro = new window.ResizeObserver(size);
    ro.observe(root);
    signal.addEventListener('abort', () => ro.disconnect());
  } else {
    window.addEventListener('resize', size, { signal });
  }

  size();
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-vc',
  componentName: 'VoronoiCrackSeam'
});

export const mount = component.mount;
export const code = component.code;
export default component;
