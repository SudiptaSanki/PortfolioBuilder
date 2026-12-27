import { define } from '../_kit.js';

/* 08 — ASCII terrain parallax
   A perspective terrain in type: every screen row below the horizon is a
   depth slice, every column a world ray, and the height comes from two
   octaves of value noise. Near ridges print dense glyphs, far ridges thin to
   dust — real aerial perspective, made of characters. */

export const meta = {
  slug: 'ascii-terrain-parallax',
  name: 'ASCII terrain parallax',
  group: 'ASCII & Kinetic Physics',
  blurb: 'A perspective terrain made of characters: rows are depth slices, columns are world rays, height comes from value noise, and distance thins the glyphs like aerial perspective.',
  hint: 'move to steer · drag for pitch · enter re-seeds'
};

const html = `
<div class="fx-at" data-root>
  <canvas class="fx-at__canvas" data-canvas aria-hidden="true"></canvas>
  <span class="fx-at__edge" aria-hidden="true"></span>

  <div class="fx-at__hud" aria-hidden="true">
    <span class="fx-at__tag"><i></i>SCAN · 2 OCTAVES</span>
    <span class="fx-at__read" data-read>RANGE 240 M</span>
  </div>

  <div class="fx-at__plate">
    <p class="fx-at__name">Ridge <em>07</em></p>
    <p class="fx-at__meta">HEADING 042° · PITCH −6°</p>
  </div>

  <p class="fx-at__hint">MOVE TO STEER · DRAG FOR PITCH · ENTER RE-SEEDS THE RANGE</p>
</div>
`;

const css = `
.fx-at{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-at,.fx-at *,.fx-at *::before,.fx-at *::after{box-sizing:border-box}
.fx-at__canvas{position:absolute;inset:0;display:block;width:100%;height:100%;cursor:ew-resize;touch-action:none}
.fx-at__edge{position:absolute;inset:0;pointer-events:none;z-index:2;
  background:radial-gradient(86% 78% at 50% 54%,transparent 46%,rgba(9,9,11,.66) 90%,rgba(9,9,11,.92) 100%)}
.fx-at__hud{position:absolute;left:16px;right:16px;top:13px;z-index:4;display:flex;
  align-items:baseline;justify-content:space-between;gap:10px;pointer-events:none;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-at__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-at__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 7px #22D3EE}
.fx-at__read{color:#22D3EE;font-variant-numeric:tabular-nums}
.fx-at__plate{position:absolute;right:16px;bottom:30px;z-index:5;text-align:right;pointer-events:none}
.fx-at__name{margin:0;font-size:19px;letter-spacing:-.03em;font-weight:500;line-height:1}
.fx-at__name em{font-style:normal;color:#A855F7}
.fx-at__meta{margin:5px 0 0;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:7px;letter-spacing:.17em;color:#52525B;text-transform:uppercase}
.fx-at__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:left;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:4}
@container (max-width:430px){
  .fx-at__plate{bottom:26px}
  .fx-at__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <canvas class="fx-at__canvas absolute inset-0 block h-full w-full cursor-ew-resize [touch-action:none]" data-canvas aria-hidden="true"></canvas>
  <span class="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(86%_78%_at_50%_54%,transparent_46%,rgba(9,9,11,0.66)_90%,rgba(9,9,11,0.92)_100%)]" aria-hidden="true"></span>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[4] flex items-baseline justify-between gap-2.5 text-[8px] uppercase tracking-[0.15em]">
    <span class="inline-flex items-center gap-1.5 text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#22D3EE] shadow-[0_0_7px_#22D3EE]"></i>SCAN · 2 OCTAVES</span>
    <span class="text-[#22D3EE] [font-variant-numeric:tabular-nums]" data-read>RANGE 240 M</span>
  </div>

  <div class="pointer-events-none absolute bottom-[30px] right-4 z-[5] text-right">
    <p class="m-0 text-[19px] font-medium leading-none tracking-[-0.03em]">Ridge <em class="not-italic text-[#A855F7]">07</em></p>
    <p class="mb-0 mt-1 text-[7px] uppercase tracking-[0.17em] text-[#52525B]">HEADING 042° · PITCH −6°</p>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-[7px] tracking-[0.18em] text-[#52525B]">MOVE TO STEER · DRAG FOR PITCH · ENTER RE-SEEDS THE RANGE</p>
</div>
`;

const twCss = `
.fx-at__canvas{cursor:ew-resize;touch-action:none}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const metaEl = root.querySelector('.fx-at__meta');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');

  let seed = 7.31;
  let heading = 0;
  let pitch = 0.46;
  let targetHeading = 0;
  let targetPitch = 0.46;
  let travel = 0;
  let w = 0;
  let h = 0;
  let cw = 9;
  let ch = 12;
  let cols = 60;
  let rows = 30;
  let frame = 0;
  let raf = 0;
  let dragging = false;

  function hash2(x, y) {
    const s = Math.sin(x * 127.1 + y * 311.7 + seed * 17.13) * 43758.5453;
    return s - Math.floor(s);
  }

  function vnoise(x, y) {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    const a = hash2(xi, yi);
    const b = hash2(xi + 1, yi);
    const c = hash2(xi, yi + 1);
    const d = hash2(xi + 1, yi + 1);
    return a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v;
  }

  function size() {
    w = root.clientWidth || 660;
    h = root.clientHeight || 432;
    cw = w < 420 ? 8 : 9;
    ch = w < 420 ? 10 : 12;
    cols = Math.max(14, Math.floor(w / cw));
    rows = Math.max(10, Math.floor(h / ch));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    paint();
  }

  function paint() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 0, w, h);

    const horizon = h * pitch;
    const sunX = w * 0.68;
    const sunY = horizon - h * 0.15;
    const sunR = Math.min(w, h) * 0.085;

    ctx.font = '600 ' + Math.round(ch * 0.92) + 'px ui-monospace,Menlo,monospace';
    ctx.textBaseline = 'middle';

    const glow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunR * 4.2);
    glow.addColorStop(0, 'rgba(34,211,238,.22)');
    glow.addColorStop(0.45, 'rgba(168,85,247,.08)');
    glow.addColorStop(1, 'rgba(34,211,238,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(sunX - sunR * 4.4, sunY - sunR * 4.4, sunR * 8.8, sunR * 8.8);

    const skyRows = Math.max(0, Math.floor(horizon / ch));
    for (let j = 0; j < skyRows; j += 1) {
      for (let i = 0; i < cols; i += 1) {
        const sx = (i + 0.5) * cw;
        const sy = (j + 0.5) * ch;
        const dSun = Math.sqrt((sx - sunX) * (sx - sunX) + (sy - sunY) * (sy - sunY));
        if (dSun < sunR) {
          ctx.fillStyle = dSun < sunR * 0.46 ? 'rgba(240,253,255,.95)' : 'rgba(34,211,238,.8)';
          ctx.fillText(dSun < sunR * 0.46 ? '@' : '#', sx - cw * 0.3, sy);
          continue;
        }
        if (dSun < sunR * 1.9) {
          const ring = hash2(i * 2.3, j * 3.1);
          if (ring > 0.62) {
            ctx.fillStyle = 'rgba(34,211,238,' + (0.5 - (dSun / sunR - 1) * 0.22).toFixed(2) + ')';
            ctx.fillText(ring > 0.9 ? '+' : '.', sx - cw * 0.3, sy);
          }
          continue;
        }
        const star = hash2(i * 3.7, j * 5.1);
        if (star > 0.962) {
          ctx.fillStyle = star > 0.992 ? 'rgba(168,85,247,.85)' : 'rgba(244,244,245,.34)';
          ctx.fillText(star > 0.992 ? '*' : '.', sx - cw * 0.3, sy);
        }
      }
    }

    const rowsT = Math.max(1, Math.floor((h - horizon) / ch));
    const crestY = new Float32Array(cols);
    const crestZ = new Float32Array(cols);
    for (let i = 0; i < cols; i += 1) {
      crestY[i] = h + 999;
      crestZ[i] = 99;
    }
    const DEPTHS = 52;
    for (let d = 0; d < DEPTHS; d += 1) {
      const k = 1 - d / DEPTHS;
      const z = 0.5 + k * k * 13;
      const groundY = horizon + ((h - horizon) * 0.62) / z;
      const scale = ((h - horizon) * 1.75) / z;
      if (groundY > h + ch) continue;
      for (let i = 0; i < cols; i += 1) {
        const ray = ((i + 0.5) / cols - 0.5) * 2;
        const worldX = ray * z * 1.9 + heading * 2.4;
        const worldZ = travel + z * 2.2;
        let e = vnoise(worldX * 0.6, worldZ * 0.6) * 0.62;
        e += vnoise(worldX * 1.4, worldZ * 1.4) * 0.26;
        e += vnoise(worldX * 3.1, worldZ * 3.1) * 0.12;
        const hgt = Math.pow(e, 1.3);
        const y = groundY - hgt * scale;
        if (y > h + ch) continue;
        if (y < crestY[i]) {
          crestY[i] = y;
          crestZ[i] = z;
        }
      }
    }

    for (let i = 0; i < cols; i += 1) {
      if (crestY[i] > h) continue;
      const startRow = Math.floor((crestY[i] - horizon) / ch);
      if (crestY[i] < 0) continue;
      const sx = (i + 0.5) * cw - cw * 0.3;
      for (let j = startRow; j < rowsT; j += 1) {
        const sy = horizon + (j + 0.5) * ch;
        if (sy < 2) continue;
        if (sy > h) break;
        const t2 = (sy - horizon) / Math.max(1, h - horizon);
        const dither = hash2(i * 1.31, j * 1.77);
        const onCrest = j === startRow;
        const band = vnoise(i * 0.31, j * 0.72 + travel * 9);
        const depthBand = j - startRow;
        if (!onCrest) {
          const density = depthBand < 5 ? 0.96 : depthBand < 9 ? 0.62 : depthBand < 14 ? 0.34 : 0.14;
          if (dither > density) continue;
        }
        let glyph = '.';
        if (onCrest) glyph = band > 0.62 ? '@' : band > 0.36 ? '#' : '+';
        else if (band > 0.66) glyph = '=';
        else if (band > 0.44) glyph = '-';
        else if (band > 0.24) glyph = ':';
        const bright = onCrest ? 0.74 + band * 0.26 : (0.1 + t2 * 0.3) * (0.5 + band * 0.9);
        const r = Math.round(30 + bright * 70);
        const g = Math.round(120 + bright * 120);
        const b = Math.round(150 + bright * 105);
        ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.2 + bright * 0.62).toFixed(3) + ')';
        ctx.fillText(glyph, sx, sy);
      }
    }

    ctx.strokeStyle = 'rgba(34,211,238,.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, Math.round(horizon) + 0.5);
    ctx.lineTo(w, Math.round(horizon) + 0.5);
    ctx.stroke();

    read.textContent = 'RANGE ' + Math.round(pitch * 400) + ' M';
    if (metaEl) {
      metaEl.textContent = 'HEADING ' + String(Math.round(((heading * 40) % 360 + 360) % 360)).padStart(3, '0') + '° · PITCH −' + Math.round(pitch * 12) + '°';
    }
  }

  function aim(event) {
    const rect = root.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (event.clientY - rect.top) / Math.max(1, rect.height);
    targetHeading = (nx - 0.5) * 2.4;
    targetPitch = Math.max(0.3, Math.min(0.62, 0.3 + ny * 0.34));
  }

  canvas.addEventListener('pointerdown', (event) => {
    dragging = true;
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    }
    aim(event);
  }, { signal });
  canvas.addEventListener('pointermove', (event) => aim(event), { signal });
  canvas.addEventListener('pointerup', () => { dragging = false; }, { signal });
  canvas.addEventListener('pointercancel', () => { dragging = false; }, { signal });

  root.addEventListener('keydown', (event) => {
    const stepSize = event.shiftKey ? 0.12 : 0.04;
    let used = true;
    if (event.key === 'ArrowLeft') targetHeading -= stepSize;
    else if (event.key === 'ArrowRight') targetHeading += stepSize;
    else if (event.key === 'ArrowUp') targetPitch = Math.max(0.3, targetPitch - 0.03);
    else if (event.key === 'ArrowDown') targetPitch = Math.min(0.62, targetPitch + 0.03);
    else if (event.key === 'Enter' || event.key === ' ') seed += 1.37;
    else used = false;
    if (!used) return;
    event.preventDefault();
    paint();
  });

  function tick() {
    frame += 1;
    heading += (targetHeading - heading) * 0.08;
    pitch += (targetPitch - pitch) * 0.08;
    if (!reduce) travel += 0.006;
    if (frame % 2 === 0 || reduce) paint();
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
  rootClass: 'fx-at',
  componentName: 'AsciiTerrainParallax'
});

export const mount = component.mount;
export const code = component.code;
export default component;
