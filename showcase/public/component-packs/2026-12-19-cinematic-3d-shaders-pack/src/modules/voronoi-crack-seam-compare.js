import { define } from '../_kit.js';

/* 07 — Voronoi crack-seam compare
   A before / after compare where the seam is computed. 26 jittered sites
   are grown into Voronoi cells by half-plane clipping; cells left of the
   seam carry the graded plate, cells right carry the colour plate, and
   only the cell edges that actually separate the two sides are stroked
   as a glowing crack. Drag the seam, nudge with arrows, or re-roll it. */

export const meta = {
  slug: 'voronoi-crack-seam-compare',
  name: 'Voronoi crack-seam compare',
  group: 'Voronoi & Shader Transitions',
  blurb: 'A compare whose seam is a real Voronoi diagram: 26 sites clipped into cells, graded plate on the left, colour plate on the right, and only the cell edges that separate them lit as an amber crack. Drag the seam, nudge with arrows or re-roll the cells.',
  hint: 'drag the seam · arrows nudge · Re-roll reseeds'
};

const html = `
<div class="fx-vx" data-root>
  <canvas class="fx-vx__canvas" data-canvas tabindex="0" role="slider" aria-label="Voronoi crack seam position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="52"></canvas>
  <span class="fx-vx__scan" aria-hidden="true"></span>

  <div class="fx-vx__side fx-vx__side--a" aria-hidden="true"><b>A</b> GRADE · GRAPHITE</div>
  <div class="fx-vx__side fx-vx__side--b" aria-hidden="true"><b>B</b> PLATE · COLOUR</div>

  <div class="fx-vx__handle" data-handle aria-hidden="true">
    <span class="fx-vx__grip"><i>◀</i><i>▶</i></span>
  </div>

  <div class="fx-vx__hud">
    <span class="fx-vx__tag"><i aria-hidden="true"></i>VORONOI · 26 CELLS</span>
    <span class="fx-vx__read" data-read>SEAM 52% · CRACK 8 EDGES</span>
  </div>

  <div class="fx-vx__keys">
    <button class="fx-vx__key" type="button" data-reroll>Re-roll cells</button>
    <span class="fx-vx__note" data-note>DRAG THE PLATE · ← → NUDGE 4 %</span>
  </div>
</div>
`;

const css = `
.fx-vx{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A090C;color:#F5F0E6;font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-vx,.fx-vx *,.fx-vx *::before,.fx-vx *::after{box-sizing:border-box}
.fx-vx [data-root]{position:absolute;inset:0}
.fx-vx__canvas{position:absolute;inset:0;display:block;width:100%;height:100%;cursor:ew-resize;touch-action:none;outline:none}
.fx-vx__canvas:focus-visible{box-shadow:inset 0 0 0 2px #6FE3F2}
.fx-vx__scan{position:absolute;inset:0;pointer-events:none;
  background:repeating-linear-gradient(0deg,rgba(10,9,12,.16) 0 1px,transparent 1px 3px),
    radial-gradient(90% 80% at 50% 50%,transparent 42%,rgba(10,9,12,.6) 100%)}
.fx-vx__side{position:absolute;top:34px;z-index:3;padding:3px 6px 2px;border-radius:2px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.09em;color:#F5F0E6;
  background:rgba(10,9,12,.55);border:1px solid rgba(245,240,230,.16);pointer-events:none}
.fx-vx__side b{color:#F4B860;font-weight:400;margin-right:4px}
.fx-vx__side--a{left:14px}
.fx-vx__side--b{right:14px}
.fx-vx__side--b b{color:#6FE3F2}
.fx-vx__handle{position:absolute;top:50%;left:52%;z-index:4;width:34px;height:34px;margin:-17px 0 0 -17px;
  display:grid;place-items:center;border-radius:50%;pointer-events:none;
  border:1px solid rgba(244,184,96,.7);background:rgba(10,9,12,.78);
  box-shadow:0 0 0 6px rgba(10,9,12,.32),0 0 22px rgba(244,184,96,.35);
  transition:transform .24s cubic-bezier(.22,1,.36,1),border-color .2s,box-shadow .24s}
.fx-vx__grip{display:flex;gap:2px;color:#F4B860;font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px}
.fx-vx__grip i{font-style:normal}
.fx-vx:hover .fx-vx__handle{transform:scale(1.12);border-color:#F4B860;box-shadow:0 0 0 6px rgba(10,9,12,.32),0 0 28px rgba(244,184,96,.6)}
.fx-vx__hud{position:absolute;left:14px;right:14px;top:12px;z-index:5;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-vx__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.64);border:1px solid rgba(245,240,230,.2);backdrop-filter:blur(6px)}
.fx-vx__tag i{width:5px;height:5px;border-radius:50%;background:#F4B860;box-shadow:0 0 7px #F4B860}
.fx-vx__read{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
.fx-vx__keys{position:absolute;left:14px;bottom:12px;z-index:5;display:flex;align-items:center;gap:10px}
.fx-vx__key{appearance:none;cursor:pointer;padding:6px 11px 5px;border-radius:2px;
  border:1px solid rgba(245,240,230,.26);background:rgba(10,9,12,.66);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.07em;text-transform:uppercase;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-vx__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.12);transform:translateY(-1px)}
.fx-vx__key:active{transform:translateY(0) scale(.97)}
.fx-vx__note{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.54)}
@container (max-width:460px){
  .fx-vx__note{display:none}
  .fx-vx__side{top:34px;font-size:5px}
}
@media (prefers-reduced-motion: reduce){
  .fx-vx__handle,.fx-vx__key{transition:none}
}
`;

const twHtml = `
<div class="fx-vx relative h-full w-full overflow-hidden bg-[#0A090C] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <canvas class="fx-vx__canvas absolute inset-0 block size-full cursor-ew-resize touch-none outline-none" data-canvas tabindex="0" role="slider" aria-label="Voronoi crack seam position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="52"></canvas>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_80%_at_50%_50%,transparent_42%,rgba(10,9,12,0.6)_100%)]" aria-hidden="true"></span>

  <div class="pointer-events-none absolute left-3.5 top-[34px] z-[3] rounded-sm border border-white/15 bg-[rgba(10,9,12,0.55)] px-1.5 pb-0.5 pt-[3px] font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.09em]" aria-hidden="true"><b class="mr-1 font-normal text-[#F4B860]">A</b> GRADE · GRAPHITE</div>
  <div class="pointer-events-none absolute right-3.5 top-[34px] z-[3] rounded-sm border border-white/15 bg-[rgba(10,9,12,0.55)] px-1.5 pb-0.5 pt-[3px] font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.09em]" aria-hidden="true"><b class="mr-1 font-normal text-[#6FE3F2]">B</b> PLATE · COLOUR</div>

  <div class="fx-vx__handle pointer-events-none absolute left-[52%] top-1/2 z-[4] -ml-[17px] -mt-[17px] grid size-[34px] place-items-center rounded-full border border-[rgba(244,184,96,0.7)] bg-[rgba(10,9,12,0.78)]" data-handle aria-hidden="true">
    <span class="flex gap-0.5 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] text-[#F4B860]"><i class="not-italic">◀</i><i class="not-italic">▶</i></span>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-3 z-[5] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.64)] px-2 pb-[3px] pt-1 backdrop-blur-[6px]"><i class="size-[5px] rounded-full bg-[#F4B860] shadow-[0_0_7px_#F4B860]" aria-hidden="true"></i>VORONOI · 26 CELLS</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-read>SEAM 52% · CRACK 8 EDGES</span>
  </div>

  <div class="absolute bottom-3 left-3.5 z-[5] flex items-center gap-2.5">
    <button class="fx-vx__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-reroll>Re-roll cells</button>
    <span class="font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/55" data-note>DRAG THE PLATE · ← → NUDGE 4 %</span>
  </div>
</div>
`;

const twCss = `
.fx-vx__handle{box-shadow:0_0_0_6px_rgba(10,9,12,0.32),0_0_22px_rgba(244,184,96,0.35);transition:transform_0.24s_cubic-bezier(0.22,1,0.36,1),border-color_0.2s,box-shadow_0.24s}
.fx-vx:hover .fx-vx__handle{transform:scale(1.12);border-color:#F4B860;box-shadow:0_0_0_6px_rgba(10,9,12,0.32),0_0_28px_rgba(244,184,96,0.6)}
.fx-vx__key{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-vx__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.12);transform:translateY(-1px)}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const ctx = canvas.getContext('2d');
  const handle = root.querySelector('[data-handle]');
  const read = root.querySelector('[data-read]');
  const reroll = root.querySelector('[data-reroll]');
  const note = root.querySelector('[data-note]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const URL_A = 'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=1300&h=800&fit=crop&fm=jpg';
  const URL_B = 'https://images.pexels.com/photos/3225517/pexels-photo-3225517.jpeg?auto=compress&cs=tinysrgb&w=1300&h=800&fit=crop&fm=jpg';
  const SITES = 26;

  const imgA = new Image();
  const imgB = new Image();
  imgA.crossOrigin = 'anonymous';
  imgB.crossOrigin = 'anonymous';
  let loadedA = false;
  let loadedB = false;

  let w = 0;
  let h = 0;
  let seam = 52;
  let dragging = false;
  let seed = 20261219;
  let sites = [];
  let ro = null;
  let plateA = null;
  let plateB = null;

  function rand() {
    seed |= 0;
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function makeSites() {
    sites = [];
    let guard = 0;
    while (sites.length < SITES && guard < 4000) {
      guard += 1;
      const x = 0.03 + rand() * 0.94;
      const y = 0.05 + rand() * 0.9;
      let ok = true;
      for (let i = 0; i < sites.length; i += 1) {
        if (Math.hypot((sites[i].x - x) * (w / h || 1.4), sites[i].y - y) < 0.15) { ok = false; break; }
      }
      if (ok) sites.push({ x: x, y: y });
    }
  }

  function clipHalf(poly, ax, ay, bx, by) {
    const mx = (ax + bx) / 2;
    const my = (ay + by) / 2;
    const nx = bx - ax;
    const ny = by - ay;
    const out = [];
    for (let i = 0; i < poly.length; i += 1) {
      const p = poly[i];
      const q = poly[(i + 1) % poly.length];
      const dp = (p[0] - mx) * nx + (p[1] - my) * ny;
      const dq = (q[0] - mx) * nx + (q[1] - my) * ny;
      if (dp <= 0) out.push(p);
      if ((dp < 0 && dq > 0) || (dp > 0 && dq < 0)) {
        const t = dp / (dp - dq);
        out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
      }
    }
    return out;
  }

  function cover(img) {
    const scale = Math.max(w / img.width, h / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    return { dx: (w - dw) / 2, dy: (h - dh) / 2, dw: dw, dh: dh };
  }

  function buildPlates() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    function make(img) {
      const c = document.createElement('canvas');
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      const x = c.getContext('2d');
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const scale = Math.max(w / img.width, h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      x.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      return c;
    }
    if (loadedA) {
      const src = make(imgA);
      plateA = document.createElement('canvas');
      plateA.width = src.width;
      plateA.height = src.height;
      const pctx = plateA.getContext('2d');
      pctx.filter = 'grayscale(0.82) contrast(1.12) brightness(0.86)';
      pctx.drawImage(src, 0, 0);
    }
    if (loadedB) plateB = make(imgB);
  }

  function paint() {
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // grid background
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0A090C';
    ctx.fillRect(0, 0, w, h);

    if (!sites.length) makeSites();

    const px = sites.map((s) => [s.x * w, s.y * h]);
    const cells = px.map((site, i) => {
      let poly = [[0, 0], [w, 0], [w, h], [0, h]];
      for (let j = 0; j < px.length && poly.length; j += 1) {
        if (j === i) continue;
        poly = clipHalf(poly, site[0], site[1], px[j][0], px[j][1]);
      }
      let cx = 0;
      let cy = 0;
      poly.forEach((p) => { cx += p[0]; cy += p[1]; });
      const n = Math.max(1, poly.length);
      return { poly: poly, cx: cx / n, cy: cy / n };
    });

    const seamPx = (seam / 100) * w;
    const left = [];
    const right = [];
    cells.forEach((cell) => {
      if (!cell.poly.length) return;
      (cell.cx < seamPx ? left : right).push(cell);
    });

    function drawCells(list, side) {
      const plate = side === 'left' ? plateA : plateB;
      list.forEach((cell) => {
        ctx.save();
        ctx.beginPath();
        cell.poly.forEach((p, i) => { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
        ctx.closePath();
        ctx.clip();
        if (plate) {
          ctx.drawImage(plate, 0, 0, w, h);
        } else {
          ctx.fillStyle = side === 'left' ? '#26222B' : '#3A2E1C';
          ctx.fillRect(0, 0, w, h);
        }
        ctx.restore();
      });
    }

    drawCells(left, 'left');
    drawCells(right, 'right');

    // crack: only edges shared by opposing sides
    const edgeList = [];
    cells.forEach((cell, ci) => {
      const poly = cell.poly;
      for (let k = 0; k < poly.length; k += 1) {
        const a = poly[k];
        const b = poly[(k + 1) % poly.length];
        edgeList.push({ a: a, b: b, ci: ci, side: cell.cx < seamPx ? 0 : 1 });
      }
    });
    ctx.save();
    ctx.lineCap = 'round';
    let cracks = 0;
    const drawn = new Set();
    for (let i = 0; i < edgeList.length; i += 1) {
      const e = edgeList[i];
      const mx = (e.a[0] + e.b[0]) / 2;
      const my = (e.a[1] + e.b[1]) / 2;
      let sep = false;
      for (let j = 0; j < edgeList.length; j += 1) {
        const o = edgeList[j];
        if (o.side === e.side) continue;
        const dx = o.b[0] - o.a[0];
        const dy = o.b[1] - o.a[1];
        const len2 = dx * dx + dy * dy || 1;
        let t = ((mx - o.a[0]) * dx + (my - o.a[1]) * dy) / len2;
        t = Math.max(0, Math.min(1, t));
        const qx = o.a[0] + dx * t;
        const qy = o.a[1] + dy * t;
        if (Math.hypot(mx - qx, my - qy) < 2) { sep = true; break; }
      }
      if (!sep) continue;
      const key = Math.round(mx) + ':' + Math.round(my);
      if (drawn.has(key)) continue;
      drawn.add(key);
      cracks += 1;
      ctx.strokeStyle = 'rgba(244,184,96,0.95)';
      ctx.lineWidth = 2.2;
      ctx.shadowColor = '#F4B860';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(e.a[0], e.a[1]);
      ctx.lineTo(e.b[0], e.b[1]);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255,244,220,0.9)';
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }
    ctx.restore();

    // faint cell seams
    ctx.save();
    ctx.strokeStyle = 'rgba(245,240,230,0.07)';
    ctx.lineWidth = 0.5;
    cells.forEach((cell) => {
      if (!cell.poly.length) return;
      ctx.beginPath();
      cell.poly.forEach((p, i) => { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
      ctx.closePath();
      ctx.stroke();
    });
    ctx.restore();

    handle.style.left = seam + '%';
    canvas.setAttribute('aria-valuenow', String(Math.round(seam)));
    canvas.setAttribute('aria-valuetext', Math.round(seam) + ' percent graded plate');
    read.textContent = 'SEAM ' + Math.round(seam) + '% · CRACK ' + cracks + ' EDGES';
  }

  function size() {
    const rect = root.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    if (!sites.length) makeSites();
    if (loadedA || loadedB) buildPlates();
    paint();
  }

  function setSeamFromClient(clientX) {
    const rect = canvas.getBoundingClientRect();
    seam = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    paint();
  }

  function onDown(event) { dragging = true; try { canvas.setPointerCapture(event.pointerId); } catch (error) { /* noop */ } setSeamFromClient(event.clientX); }
  function onMove(event) { if (dragging) setSeamFromClient(event.clientX); }
  function onUp() { dragging = false; }
  function onKey(event) {
    if (event.key === 'ArrowLeft') seam = Math.max(4, seam - 4);
    else if (event.key === 'ArrowRight') seam = Math.min(96, seam + 4);
    else if (event.key === 'Home') seam = 4;
    else if (event.key === 'End') seam = 96;
    else return;
    event.preventDefault();
    paint();
  }
  function onReroll() {
    seed = (Date.now() % 100000) + 17;
    makeSites();
    note.textContent = 'CELLS RE-ROLLED · ' + SITES + ' SITES';
    paint();
  }
  function onLoadA() { loadedA = true; buildPlates(); paint(); }
  function onLoadB() { loadedB = true; buildPlates(); paint(); }

  imgA.onload = onLoadA;
  imgB.onload = onLoadB;
  imgA.src = URL_A;
  imgB.src = URL_B;

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  canvas.addEventListener('keydown', onKey);
  reroll.addEventListener('click', onReroll);

  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(size);
    ro.observe(root);
  } else {
    window.addEventListener('resize', size);
  }

  size();
  return () => {
    if (ro) ro.disconnect();
    window.removeEventListener('resize', size);
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerup', onUp);
    canvas.removeEventListener('pointercancel', onUp);
    canvas.removeEventListener('keydown', onKey);
    reroll.removeEventListener('click', onReroll);
    imgA.onload = null;
    imgB.onload = null;
    if (reduce) { /* no-op */ }
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-vx',
  componentName: 'VoronoiCrackSeamCompare'
});

export const mount = component.mount;
export const code = component.code;
export default component;
