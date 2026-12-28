import { define } from '../_kit.js';

/* 05 — Isobar contour backdrop
   A scalar pressure field (four drifting gaussian peaks plus the pointer
   as a fifth) traced every frame with marching squares. An editorial
   card sits over the chart; its step button re-traces the field at
   40 m, 20 m and 10 m intervals. */

export const meta = {
  slug: 'isobar-contour-backdrop',
  name: 'Isobar contour backdrop',
  group: '4-Plane Depth & Cutout Stages',
  blurb: 'A live pressure field traced into isobars with marching squares behind an editorial card. Four peaks drift, the pointer becomes a fifth pressure cell, and Step re-traces the chart at 40, 20 or 10 metre intervals.',
  hint: 'move pointer to add pressure · Step changes interval'
};

const html = `
<div class="fx-ib" data-root>
  <canvas class="fx-ib__canvas" data-canvas aria-hidden="true"></canvas>
  <span class="fx-ib__grid" aria-hidden="true"></span>
  <span class="fx-ib__glow" aria-hidden="true"></span>

  <div class="fx-ib__card">
    <p class="fx-ib__kicker">TOPOGRAPHIC BACKDROP · 1013 HPA</p>
    <h2 class="fx-ib__title">High pressure,<br /><em>held.</em></h2>
    <p class="fx-ib__copy">Four gaussian cells drift across the plate; every contour is traced in real time, and the pointer pulls a fifth cell out of the field.</p>
    <div class="fx-ib__row">
      <button class="fx-ib__btn" type="button" data-step>Step · 40 m</button>
      <span class="fx-ib__note" data-note>4 PEAKS · POINTER = 5TH</span>
    </div>
  </div>

  <div class="fx-ib__hud">
    <span class="fx-ib__tag"><i aria-hidden="true"></i>ISOBAR FIELD · LIVE</span>
    <span class="fx-ib__read" data-read>14 CONTOURS · Δ 40 m</span>
  </div>
</div>
`;

const css = `
.fx-ib{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A090C;color:#F5F0E6;font-family:'Archivo','Segoe UI',system-ui,sans-serif;touch-action:none}
.fx-ib,.fx-ib *,.fx-ib *::before,.fx-ib *::after{box-sizing:border-box}
.fx-ib [data-root]{position:absolute;inset:0}
.fx-ib__canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.fx-ib__grid{position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(rgba(245,240,230,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(245,240,230,.045) 1px,transparent 1px);
  background-size:44px 44px;-webkit-mask-image:radial-gradient(80% 80% at 50% 50%,#000 30%,transparent 100%);
  mask-image:radial-gradient(80% 80% at 50% 50%,#000 30%,transparent 100%)}
.fx-ib__glow{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(56% 52% at 76% 30%,rgba(244,184,96,.16),transparent 70%),
    radial-gradient(48% 46% at 18% 78%,rgba(111,227,242,.12),transparent 70%)}
.fx-ib__card{position:absolute;left:7%;top:50%;transform:translateY(-50%);width:min(58%,430px);z-index:3;
  padding:22px 22px 20px;border:1px solid rgba(245,240,230,.16);border-radius:3px;
  background:linear-gradient(158deg,rgba(20,17,22,.9),rgba(10,9,12,.82));
  box-shadow:0 26px 54px rgba(0,0,0,.6),inset 0 1px 0 rgba(245,240,230,.1);
  backdrop-filter:blur(10px);transition:transform .45s cubic-bezier(.22,1,.36,1),border-color .3s,box-shadow .45s}
.fx-ib:hover .fx-ib__card{transform:translateY(-52%);border-color:rgba(244,184,96,.5);
  box-shadow:0 34px 64px rgba(0,0,0,.68),inset 0 1px 0 rgba(245,240,230,.14)}
.fx-ib__kicker{margin:0 0 14px;font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:#F4B860}
.fx-ib__title{margin:0;font-size:clamp(28px,5.2cqw,48px);line-height:.96;letter-spacing:-.045em;font-weight:600}
.fx-ib__title em{font-style:normal;color:transparent;-webkit-text-stroke:1px rgba(245,240,230,.62)}
.fx-ib__copy{margin:14px 0 0;font-size:11.5px;line-height:1.6;color:#BDB5A6}
.fx-ib__row{display:flex;align-items:center;gap:10px;margin-top:18px}
.fx-ib__btn{appearance:none;cursor:pointer;padding:8px 13px 7px;border-radius:2px;
  border:1px solid #F4B860;background:rgba(244,184,96,.14);color:#F4B860;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;
  transition:background .2s,color .2s,transform .2s,box-shadow .2s}
.fx-ib__btn:hover{background:#F4B860;color:#1A1206;transform:translateY(-1px);box-shadow:0 0 20px rgba(244,184,96,.35)}
.fx-ib__btn:active{transform:translateY(0) scale(.97)}
.fx-ib__note{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.54)}
.fx-ib__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-ib__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.62);border:1px solid rgba(245,240,230,.2);backdrop-filter:blur(6px)}
.fx-ib__tag i{width:5px;height:5px;border-radius:50%;background:#6FE3F2;box-shadow:0 0 7px #6FE3F2}
.fx-ib__read{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
@container (max-width:460px){
  .fx-ib__card{left:6%;right:6%;width:auto;padding:16px 15px 14px}
  .fx-ib__copy{display:none}
  .fx-ib__note{display:none}
  .fx-ib__row{margin-top:13px}
}
@media (prefers-reduced-motion: reduce){
  .fx-ib__card,.fx-ib__btn{transition:none}
}
`;

const twHtml = `
<div class="fx-ib relative h-full w-full touch-none overflow-hidden bg-[#0A090C] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <canvas class="absolute inset-0 block size-full" data-canvas aria-hidden="true"></canvas>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(56%_52%_at_76%_30%,rgba(244,184,96,0.16),transparent_70%),radial-gradient(48%_46%_at_18%_78%,rgba(111,227,242,0.12),transparent_70%)]" aria-hidden="true"></span>

  <div class="absolute left-[7%] top-1/2 z-[3] w-[min(58%,430px)] -translate-y-1/2 rounded-sm border border-white/15 bg-[linear-gradient(158deg,rgba(20,17,22,0.9),rgba(10,9,12,0.82))] px-[22px] pb-5 pt-[22px] shadow-[0_26px_54px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(245,240,230,0.1)] backdrop-blur-[10px]">
    <p class="m-0 mb-3.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-[#F4B860]">TOPOGRAPHIC BACKDROP · 1013 HPA</p>
    <h2 class="m-0 text-[clamp(28px,5.2cqw,48px)] font-semibold leading-[0.96] tracking-[-0.045em]">High pressure,<br /><em class="text-transparent [-webkit-text-stroke:1px_rgba(245,240,230,0.62)]">held.</em></h2>
    <p class="m-0 mt-3.5 text-[11.5px] leading-relaxed text-[#BDB5A6]">Four gaussian cells drift across the plate; every contour is traced in real time, and the pointer pulls a fifth cell out of the field.</p>
    <div class="mt-[18px] flex items-center gap-2.5">
      <button class="fx-ib__btn cursor-pointer rounded-sm border border-[#F4B860] bg-[rgba(244,184,96,0.14)] px-[13px] pb-[7px] pt-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em] text-[#F4B860]" type="button" data-step>Step · 40 m</button>
      <span class="font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/55" data-note>4 PEAKS · POINTER = 5TH</span>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.62)] px-2 pb-[3px] pt-1 backdrop-blur-[6px]"><i class="size-[5px] rounded-full bg-[#6FE3F2] shadow-[0_0_7px_#6FE3F2]" aria-hidden="true"></i>ISOBAR FIELD · LIVE</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-read>14 CONTOURS · Δ 40 m</span>
  </div>
</div>
`;

const twCss = `
.fx-ib__card{transition:transform_0.45s_cubic-bezier(0.22,1,0.36,1),border-color_0.3s,box-shadow_0.45s}
.fx-ib:hover .fx-ib__card{transform:translateY(-52%);border-color:rgba(244,184,96,0.5)}
.fx-ib__btn{transition:background_0.2s,color_0.2s,transform_0.2s,box-shadow_0.2s}
.fx-ib__btn:hover{background:#F4B860;color:#1A1206;transform:translateY(-1px);box-shadow:0_0_20px_rgba(244,184,96,0.35)}
@media (prefers-reduced-motion: reduce){.fx-ib__card,.fx-ib__btn{transition:none}}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const ctx = canvas.getContext('2d');
  const stepBtn = root.querySelector('[data-step]');
  const read = root.querySelector('[data-read]');
  const note = root.querySelector('[data-note]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STEPS = [0.16, 0.09, 0.05];
  const LABELS = [40, 20, 10];
  let stepIndex = 0;
  let w = 0;
  let h = 0;
  let raf = 0;
  let t = 0;
  let pointer = null;
  let last = 0;
  let ro = null;

  function size() {
    const rect = root.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function draw() {
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    const cols = Math.max(24, Math.round(w / 13));
    const rows = Math.max(16, Math.round(h / 13));
    const cw = w / cols;
    const ch = h / rows;
    const peaks = [
      { x: 0.78 + Math.sin(t * 0.32) * 0.07, y: 0.3 + Math.cos(t * 0.27) * 0.08, a: 1.0, s: 0.2 },
      { x: 0.62 + Math.cos(t * 0.22) * 0.1, y: 0.74 + Math.sin(t * 0.3) * 0.06, a: 0.72, s: 0.16 },
      { x: 0.2 + Math.sin(t * 0.26 + 1.2) * 0.06, y: 0.26 + Math.cos(t * 0.2 + 0.4) * 0.07, a: 0.6, s: 0.14 },
      { x: 0.4 + Math.cos(t * 0.18 + 2.1) * 0.08, y: 0.6 + Math.sin(t * 0.24 + 1.7) * 0.08, a: 0.52, s: 0.13 }
    ];
    if (pointer) peaks.push({ x: pointer.x, y: pointer.y, a: 0.78, s: 0.12 });

    const field = new Float32Array((cols + 1) * (rows + 1));
    let min = 99;
    let max = -99;
    for (let j = 0; j <= rows; j += 1) {
      for (let i = 0; i <= cols; i += 1) {
        const nx = i / cols;
        const ny = j / rows;
        let v = 0;
        for (let p = 0; p < peaks.length; p += 1) {
          const pk = peaks[p];
          const dx = nx - pk.x;
          const dy = (ny - pk.y) * (h / w);
          v += pk.a * Math.exp(-(dx * dx + dy * dy) / (2 * pk.s * pk.s));
        }
        field[j * (cols + 1) + i] = v;
        if (v < min) min = v;
        if (v > max) max = v;
      }
    }

    const step = STEPS[stepIndex];
    let count = 0;
    const levelColors = ['rgba(111,227,242,0.26)', 'rgba(111,227,242,0.4)', 'rgba(189,181,166,0.5)', 'rgba(244,184,96,0.72)', 'rgba(244,184,96,0.95)'];
    ctx.lineWidth = 1;
    for (let level = step; level < max; level += step) {
      const idx = Math.min(levelColors.length - 1, Math.floor((level / Math.max(max, 0.001)) * levelColors.length));
      ctx.strokeStyle = levelColors[idx];
      ctx.beginPath();
      for (let j = 0; j < rows; j += 1) {
        for (let i = 0; i < cols; i += 1) {
          const v0 = field[j * (cols + 1) + i];
          const v1 = field[j * (cols + 1) + i + 1];
          const v2 = field[(j + 1) * (cols + 1) + i + 1];
          const v3 = field[(j + 1) * (cols + 1) + i];
          const a = v0 > level;
          const b = v1 > level;
          const c = v2 > level;
          const d = v3 > level;
          if (a === b && b === c && c === d) continue;
          const x0 = i * cw;
          const y0 = j * ch;
          const pts = [];
          if (a !== b) pts.push(x0 + cw * ((level - v0) / (v1 - v0)), y0);
          if (b !== c) pts.push(x0 + cw, y0 + ch * ((level - v1) / (v2 - v1)));
          if (c !== d) pts.push(x0 + cw * ((level - v3) / (v2 - v3)), y0 + ch);
          if (d !== a) pts.push(x0, y0 + ch * ((level - v0) / (v3 - v0)));
          if (pts.length >= 4) {
            ctx.moveTo(pts[0], pts[1]);
            ctx.lineTo(pts[2], pts[3]);
          }
        }
      }
      ctx.stroke();
      count += 1;
    }
    read.textContent = count + ' CONTOURS · Δ ' + LABELS[stepIndex] + ' m';
  }

  function loop(now) {
    if (reduce) { draw(); return; }
    raf = 0;
    if (now - last > 48) {
      last = now;
      t += 0.032;
      draw();
    }
    raf = window.requestAnimationFrame(loop);
  }

  function onMove(event) {
    const rect = root.getBoundingClientRect();
    pointer = { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height };
    if (reduce) draw();
  }
  function onLeave() {
    pointer = null;
    if (reduce) draw();
  }
  function onStep() {
    stepIndex = (stepIndex + 1) % STEPS.length;
    stepBtn.textContent = 'Step · ' + LABELS[stepIndex] + ' m';
    note.textContent = '4 PEAKS · POINTER = 5TH';
    draw();
  }
  function onResize() { size(); }

  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(size);
    ro.observe(root);
  } else {
    window.addEventListener('resize', onResize);
  }
  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  stepBtn.addEventListener('click', onStep);

  size();
  raf = window.requestAnimationFrame(loop);

  return () => {
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', onResize);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
    stepBtn.removeEventListener('click', onStep);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ib',
  componentName: 'IsobarContourBackdrop'
});

export const mount = component.mount;
export const code = component.code;
export default component;
