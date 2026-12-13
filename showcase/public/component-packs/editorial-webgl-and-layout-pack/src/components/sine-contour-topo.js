import { define } from '../_kit.js';

/* 18 — Sine contour topo
   A moving scalar field, sliced into contour bands with marching squares.
   The pointer raises a hill under itself, and the readout reports the
   field value and the number of level lines in frame. */

export const meta = {
  slug: 'sine-contour-topo',
  name: 'Sine contour topo',
  group: 'Shaders, Canvas & Ambient FX',
  blurb: 'A moving scalar field sliced into contour bands with marching squares. The pointer raises a hill under itself, and the readout reports the field value and the level lines in frame.',
  hint: 'move to raise a hill'
};

const html = `
<div class="gx-sct__stage" data-stage>
  <canvas class="gx-sct__canvas" data-canvas aria-label="Sine contour topo map"></canvas>
  <div class="gx-sct__meta"><span>TOPO / 18</span><span data-read>LEVELS 07 · FIELD 0.00</span></div>
  <div class="gx-sct__legend" aria-hidden="true">
    <span>+0.8</span><i></i><i></i><i></i><i></i><i></i><span>-0.8</span>
  </div>
  <div class="gx-sct__title"><span>ELEVATION</span><span>STUDY 04</span></div>
  <div class="gx-sct__foot"><span data-hill>POINTER / IDLE</span><span>MARCHING SQUARES</span></div>
</div>
`;

const css = `
.gx-sct{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;background:#0A0B0B;color:#F2EFE9;
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-sct *,.gx-sct *::before,.gx-sct *::after{box-sizing:border-box}
.gx-sct__stage{position:absolute;inset:0;overflow:hidden;cursor:crosshair}
.gx-sct__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.gx-sct__meta{position:absolute;top:13px;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#7C7B74;z-index:2}
.gx-sct__meta [data-read]{color:#C8F065;font-variant-numeric:tabular-nums}
.gx-sct__legend{position:absolute;right:18px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;
  align-items:flex-end;gap:3px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.1em;color:#7C7B74;z-index:2}
.gx-sct__legend i{display:block;width:16px;height:1px;background:rgba(242,239,233,.24)}
.gx-sct__legend i:nth-child(4){background:#FF5C39;height:2px}
.gx-sct__title{position:absolute;left:20px;bottom:34px;display:flex;flex-direction:column;z-index:2;pointer-events:none}
.gx-sct__title span{font-size:clamp(24px,8.2cqi,46px);font-weight:500;line-height:.94;letter-spacing:-.045em}
.gx-sct__title span:last-child{font-size:clamp(10px,2.6cqi,13px);font-family:'Commit Mono',ui-monospace,monospace;
  letter-spacing:.22em;color:#8A8B84;margin-top:5px}
.gx-sct__foot{position:absolute;right:20px;bottom:15px;display:flex;gap:12px;z-index:2;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.15em;color:#5D5E58}
@media (max-width:520px){.gx-sct__meta{left:14px;right:14px}.gx-sct__title{left:14px}.gx-sct__foot{right:14px}
  .gx-sct__legend{right:12px}.gx-sct__foot span:last-child{display:none}}
`;

const twHtml = `
<div class="relative h-full min-h-[320px] w-full cursor-crosshair overflow-hidden bg-[#0A0B0B] text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <canvas class="absolute inset-0 block h-full w-full" data-canvas aria-label="Sine contour topo map"></canvas>
  <div class="absolute inset-x-5 top-3 z-[2] flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#7C7B74]">
    <span>TOPO / 18</span><span class="tabular-nums text-[#C8F065]" data-read>LEVELS 07 · FIELD 0.00</span>
  </div>
  <div class="absolute right-4 top-1/2 z-[2] flex -translate-y-1/2 flex-col items-end gap-[3px] font-mono text-[7px] tracking-[0.1em] text-[#7C7B74]" aria-hidden="true">
    <span>+0.8</span><i class="block h-px w-4 bg-[rgba(242,239,233,0.24)]"></i><i class="block h-px w-4 bg-[rgba(242,239,233,0.24)]"></i><i class="block h-0.5 w-4 bg-[#FF5C39]"></i><i class="block h-px w-4 bg-[rgba(242,239,233,0.24)]"></i><i class="block h-px w-4 bg-[rgba(242,239,233,0.24)]"></i><span>-0.8</span>
  </div>
  <div class="pointer-events-none absolute bottom-[34px] left-5 z-[2] flex flex-col">
    <span class="text-[clamp(24px,8.2cqi,46px)] font-medium leading-[0.94] tracking-[-0.045em]">ELEVATION</span>
    <span class="mt-1 font-mono text-[clamp(10px,2.6cqi,13px)] tracking-[0.22em] text-[#8A8B84]">STUDY 04</span>
  </div>
  <div class="absolute bottom-3.5 right-5 z-[2] flex gap-3 font-mono text-[7.5px] tracking-[0.15em] text-[#5D5E58]">
    <span data-hill>POINTER / IDLE</span><span>MARCHING SQUARES</span>
  </div>
</div>
`;

const twCss = `
div[data-gx="sine-contour-topo"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const hill = root.querySelector('[data-hill]');
  if (!stage || !canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let raf = 0;
  let observer = null;
  const pointer = { u: 0.5, v: 0.5, active: false };
  const levels = [-0.72, -0.48, -0.24, 0, 0.24, 0.48, 0.72];
  const reduceAt = reduce ? 0 : 1;

  const field = (u, v, t) => {
    let value = Math.sin(u * 5.1 + t * 0.42) * 0.42
      + Math.cos(v * 6.3 - t * 0.34) * 0.38
      + Math.sin((u + v) * 8.4 + t * 0.2) * 0.2;
    if (pointer.active) {
      const du = u - pointer.u;
      const dv = v - pointer.v;
      value += Math.exp(-(du * du + dv * dv) * 26) * 0.62;
    }
    return value;
  };

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    width = Math.max(2, Math.round(rect.width));
    height = Math.max(2, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const frame = (now) => {
    const t = (now / 1000) * reduceAt;
    ctx.clearRect(0, 0, width, height);
    const bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, '#0B0C0C');
    bg.addColorStop(1, '#080706');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const cols = 46;
    const rows = 30;
    const grid = new Float32Array((cols + 1) * (rows + 1));
    for (let j = 0; j <= rows; j += 1) {
      for (let i = 0; i <= cols; i += 1) {
        grid[j * (cols + 1) + i] = field(i / cols, j / rows, t);
      }
    }

    const px = (i) => (i / cols) * width;
    const py = (j) => (j / rows) * height;

    levels.forEach((level, index) => {
      const accent = index === 3;
      ctx.beginPath();
      for (let j = 0; j < rows; j += 1) {
        for (let i = 0; i < cols; i += 1) {
          const a = grid[j * (cols + 1) + i];
          const b = grid[j * (cols + 1) + i + 1];
          const c = grid[(j + 1) * (cols + 1) + i + 1];
          const d = grid[(j + 1) * (cols + 1) + i];
          let mask = 0;
          if (a > level) mask |= 1;
          if (b > level) mask |= 2;
          if (c > level) mask |= 4;
          if (d > level) mask |= 8;
          if (mask === 0 || mask === 15) continue;
          const top = () => ({ x: px(i) + ((level - a) / (b - a || 1e-6)) * (px(i + 1) - px(i)), y: py(j) });
          const right = () => ({ x: px(i + 1), y: py(j) + ((level - b) / (c - b || 1e-6)) * (py(j + 1) - py(j)) });
          const bottom = () => ({ x: px(i) + ((level - d) / (c - d || 1e-6)) * (px(i + 1) - px(i)), y: py(j + 1) });
          const left = () => ({ x: px(i), y: py(j) + ((level - a) / (d - a || 1e-6)) * (py(j + 1) - py(j)) });
          const segs = [];
          if (mask === 1 || mask === 14) segs.push([left(), top()]);
          else if (mask === 2 || mask === 13) segs.push([top(), right()]);
          else if (mask === 3 || mask === 12) segs.push([left(), right()]);
          else if (mask === 4 || mask === 11) segs.push([right(), bottom()]);
          else if (mask === 6 || mask === 9) segs.push([top(), bottom()]);
          else if (mask === 7 || mask === 8) segs.push([left(), bottom()]);
          else if (mask === 5) {
            segs.push([left(), top()]);
            segs.push([right(), bottom()]);
          } else if (mask === 10) {
            segs.push([top(), right()]);
            segs.push([left(), bottom()]);
          }
          segs.forEach(([start, end]) => {
            ctx.moveTo(start.x, start.y);
            ctx.lineTo(end.x, end.y);
          });
        }
      }
      ctx.strokeStyle = accent ? 'rgba(255,92,57,.85)' : 'rgba(242,239,233,.24)';
      ctx.lineWidth = accent ? 1.4 : 0.9;
      ctx.stroke();
    });

    if (pointer.active) {
      const gx = pointer.u * width;
      const gy = pointer.v * height;
      ctx.beginPath();
      ctx.arc(gx, gy, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#C8F065';
      ctx.fill();
    }

    const sample = field(pointer.active ? pointer.u : 0.5, pointer.active ? pointer.v : 0.42, t);
    read.textContent = 'LEVELS 07 · FIELD ' + sample.toFixed(2);
    raf = requestAnimationFrame(frame);
  };

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    pointer.u = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    pointer.v = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    pointer.active = true;
    if (hill) hill.textContent = 'HILL / ' + pointer.u.toFixed(2) + ' · ' + pointer.v.toFixed(2);
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerdown', move, { signal: ac.signal });
  stage.addEventListener('pointerleave', () => {
    pointer.active = false;
    if (hill) hill.textContent = 'POINTER / IDLE';
  }, { signal: ac.signal });

  resize();
  if ('ResizeObserver' in window) {
    observer = new ResizeObserver(resize);
    observer.observe(stage);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    if (observer) observer.disconnect();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-sct',
  componentName: 'SineContourTopo'
});

export const mount = component.mount;
export const code = component.code;
export default component;
