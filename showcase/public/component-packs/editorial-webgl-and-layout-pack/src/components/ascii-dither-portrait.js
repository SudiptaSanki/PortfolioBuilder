import { define } from '../_kit.js';

/* 14 — ASCII dither portrait
   A procedural bust is drawn once to an off-screen plate, sampled for
   luminance, then re-set as a grid of glyphs with an ordered dither and a
   pointer-held highlight. Two ramps and an invert, all published. */

export const meta = {
  slug: 'ascii-dither-portrait',
  name: 'ASCII dither portrait',
  group: 'Shaders, Canvas & Ambient FX',
  blurb: 'A procedural bust, sampled for luminance and re-set as a grid of glyphs with an ordered dither. The pointer carries a highlight across the face and the readout counts glyphs and light.',
  hint: 'move the light'
};

const html = `
<div class="gx-adp__stage" data-stage>
  <canvas class="gx-adp__canvas" data-canvas aria-label="ASCII dither portrait"></canvas>
  <div class="gx-adp__frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="gx-adp__meta"><span>SUBJECT / 14</span><span data-read>GLYPHS 0 × 0 · LIGHT 50%</span></div>
  <div class="gx-adp__foot">
    <span>ASCII / 10 STEPS</span>
    <div class="gx-adp__btns">
      <button class="gx-adp__btn" type="button" data-ramp>RAMP B</button>
      <button class="gx-adp__btn" type="button" data-invert>INVERT</button>
    </div>
  </div>
</div>
`;

const css = `
.gx-adp{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;background:#0A0A0A;color:#F2EFE9;
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-adp *,.gx-adp *::before,.gx-adp *::after{box-sizing:border-box}
.gx-adp__stage{position:absolute;inset:0;overflow:hidden;cursor:crosshair}
.gx-adp__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.gx-adp__frame{position:absolute;inset:10px;pointer-events:none}
.gx-adp__frame i{position:absolute;width:11px;height:11px;border:1px solid rgba(255,92,57,.55)}
.gx-adp__frame i:nth-child(1){left:0;top:0;border-right:0;border-bottom:0}
.gx-adp__frame i:nth-child(2){right:0;top:0;border-left:0;border-bottom:0}
.gx-adp__frame i:nth-child(3){left:0;bottom:0;border-right:0;border-top:0}
.gx-adp__frame i:nth-child(4){right:0;bottom:0;border-left:0;border-top:0}
.gx-adp__meta{position:absolute;top:16px;left:22px;right:22px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.14em;color:#7C7B74;z-index:2}
.gx-adp__meta [data-read]{color:#C8F065;font-variant-numeric:tabular-nums}
.gx-adp__foot{position:absolute;left:22px;right:22px;bottom:16px;display:flex;align-items:center;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#7C7B74;z-index:2}
.gx-adp__btns{display:flex;gap:4px}
.gx-adp__btn{appearance:none;border:1px solid rgba(242,239,233,.2);background:rgba(10,10,10,.55);color:#B7B6B0;
  font-family:inherit;font-size:8px;letter-spacing:.14em;padding:4px 6px;min-height:24px;cursor:pointer;transition:.22s;
  backdrop-filter:blur(4px)}
.gx-adp__btn:hover{background:#F2EFE9;color:#0E0E0E;border-color:#F2EFE9}
.gx-adp__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
@media (max-width:520px){.gx-adp__meta,.gx-adp__foot{left:16px;right:16px}.gx-adp__foot span:first-child{display:none}}
`;

const twHtml = `
<div class="relative h-full min-h-[320px] w-full cursor-crosshair overflow-hidden bg-[#0A0A0A] text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <canvas class="absolute inset-0 block h-full w-full" data-canvas aria-label="ASCII dither portrait"></canvas>
  <div class="pointer-events-none absolute inset-2.5" aria-hidden="true">
    <i class="absolute left-0 top-0 h-3 w-3 border border-[rgba(255,92,57,0.55)] border-b-0 border-r-0"></i>
    <i class="absolute right-0 top-0 h-3 w-3 border border-[rgba(255,92,57,0.55)] border-b-0 border-l-0"></i>
    <i class="absolute bottom-0 left-0 h-3 w-3 border border-[rgba(255,92,57,0.55)] border-r-0 border-t-0"></i>
    <i class="absolute bottom-0 right-0 h-3 w-3 border border-[rgba(255,92,57,0.55)] border-l-0 border-t-0"></i>
  </div>
  <div class="absolute inset-x-[22px] top-4 z-[2] flex justify-between font-mono text-[8.5px] tracking-[0.14em] text-[#7C7B74]">
    <span>SUBJECT / 14</span><span class="tabular-nums text-[#C8F065]" data-read>GLYPHS 0 × 0 · LIGHT 50%</span>
  </div>
  <div class="absolute inset-x-[22px] bottom-4 z-[2] flex items-center justify-between font-mono text-[8px] tracking-[0.15em] text-[#7C7B74]">
    <span>ASCII / 10 STEPS</span>
    <div class="flex gap-1">
      <button class="border border-[rgba(242,239,233,0.2)] bg-[rgba(10,10,10,0.55)] px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#B7B6B0] transition hover:border-[#F2EFE9] hover:bg-[#F2EFE9] hover:text-[#0E0E0E]" type="button" data-ramp>RAMP B</button>
      <button class="border border-[rgba(242,239,233,0.2)] bg-[rgba(10,10,10,0.55)] px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#B7B6B0] transition hover:border-[#F2EFE9] hover:bg-[#F2EFE9] hover:text-[#0E0E0E]" type="button" data-invert>INVERT</button>
    </div>
  </div>
</div>
`;

const twCss = `
div[data-gx="ascii-dither-portrait"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const rampBtn = root.querySelector('[data-ramp]');
  const invertBtn = root.querySelector('[data-invert]');
  if (!stage || !canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const ramps = [' .:-=+*#%@', ' .,:;i1tfLCG08@'];
  let ramp = 0;
  let invert = false;
  let cols = 54;
  let rows = 26;
  let cellW = 8;
  let cellH = 13;
  let originX = 0;
  let originY = 0;
  let luminance = null;
  const srcW = 96;
  const srcH = 80;
  let width = 0;
  let height = 0;
  let raf = 0;
  let dirty = true;
  let lastDraw = 0;
  const pointer = { x: 0.5, y: 0.36, power: 0.5 };
  const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  let observer = null;

  const build = () => {
    const plate = document.createElement('canvas');
    plate.width = srcW;
    plate.height = srcH;
    const p = plate.getContext('2d');

    p.fillStyle = '#000000';
    p.fillRect(0, 0, srcW, srcH);

    // A cameo in profile: the outline carries the likeness, the fill carries the tone.
    const cameo = new Path2D();
    cameo.moveTo(8, 80);
    cameo.quadraticCurveTo(14, 68, 26, 62);
    cameo.lineTo(26, 50);
    cameo.quadraticCurveTo(22, 36, 28, 18);
    cameo.quadraticCurveTo(34, 12, 45, 12);
    cameo.quadraticCurveTo(55, 12, 58, 21);
    cameo.quadraticCurveTo(59, 26, 62, 29);
    cameo.lineTo(66, 35);
    cameo.quadraticCurveTo(67, 37, 62, 38);
    cameo.quadraticCurveTo(58, 38, 59, 41);
    cameo.quadraticCurveTo(62, 42, 61, 44);
    cameo.quadraticCurveTo(57, 45, 58, 47);
    cameo.quadraticCurveTo(59, 50, 54, 53);
    cameo.quadraticCurveTo(50, 56, 47, 57);
    cameo.lineTo(47, 64);
    cameo.quadraticCurveTo(66, 70, 88, 80);
    cameo.closePath();

    const tone = p.createLinearGradient(24, 8, 64, 80);
    tone.addColorStop(0, '#F4EEDC');
    tone.addColorStop(0.34, '#D2CBB8');
    tone.addColorStop(0.66, '#8A8577');
    tone.addColorStop(1, '#3A3931');
    p.fillStyle = tone;
    p.fill(cameo);

    // hair mass: dark on the crown and back, leaving the profile edge lit
    p.fillStyle = '#15150F';
    p.beginPath();
    p.moveTo(26, 50);
    p.quadraticCurveTo(21, 35, 28, 18);
    p.quadraticCurveTo(35, 11, 46, 11);
    p.quadraticCurveTo(54, 11, 56, 18);
    p.quadraticCurveTo(50, 21, 46, 26);
    p.quadraticCurveTo(36, 30, 33, 42);
    p.closePath();
    p.fill();
    p.beginPath();
    p.ellipse(38, 33, 9, 13, -0.2, 0, Math.PI * 2);
    p.fill();

    // ear, cheek, jaw and shoulder shading
    p.fillStyle = 'rgba(90,86,74,.9)';
    p.beginPath();
    p.ellipse(44, 38, 3.2, 5.4, -0.15, 0, Math.PI * 2);
    p.fill();
    p.fillStyle = 'rgba(0,0,0,.35)';
    p.beginPath();
    p.ellipse(40, 52, 9, 5, 0, 0, Math.PI * 2);
    p.fill();
    p.fillStyle = 'rgba(0,0,0,.5)';
    p.beginPath();
    p.moveTo(8, 80);
    p.quadraticCurveTo(14, 68, 26, 62);
    p.lineTo(47, 64);
    p.quadraticCurveTo(66, 70, 88, 80);
    p.closePath();
    p.fill();

    // a lit edge along the face keeps the profile crisp after dithering
    p.strokeStyle = 'rgba(242,239,233,.95)';
    p.lineWidth = 1.6;
    p.beginPath();
    p.moveTo(45, 12);
    p.quadraticCurveTo(55, 12, 58, 21);
    p.quadraticCurveTo(59, 26, 62, 29);
    p.lineTo(66, 35);
    p.quadraticCurveTo(67, 37, 62, 38);
    p.quadraticCurveTo(58, 38, 59, 41);
    p.quadraticCurveTo(62, 42, 61, 44);
    p.quadraticCurveTo(57, 45, 58, 47);
    p.quadraticCurveTo(59, 50, 54, 53);
    p.quadraticCurveTo(50, 56, 47, 57);
    p.stroke();

    // eye and lips nicks
    p.fillStyle = 'rgba(0,0,0,.9)';
    p.beginPath();
    p.ellipse(55, 31, 2.4, 1.5, -0.1, 0, Math.PI * 2);
    p.fill();
    p.fillRect(56, 42, 3, 1.2);

    const data = p.getImageData(0, 0, srcW, srcH).data;
    luminance = new Float32Array(srcW * srcH);
    for (let i = 0; i < srcW * srcH; i += 1) {
      luminance[i] = (data[i * 4] * 0.299 + data[i * 4 + 1] * 0.587 + data[i * 4 + 2] * 0.114) / 255;
    }
  };

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = Math.max(2, Math.round(rect.width * dpr));
    height = Math.max(2, Math.round(rect.height * dpr));
    canvas.width = width;
    canvas.height = height;
    rows = Math.max(14, Math.round(height / Math.max(8, height / 32)));
    cellH = (height * 0.92) / rows;
    cellW = cellH / 1.62;
    cols = Math.max(14, Math.round(rows * (srcW / srcH) * 1.62));
    originX = (width - cols * cellW) / 2;
    originY = (height - rows * cellH) / 2;
    dirty = true;
  };

  const draw = (now) => {
    if (!dirty && now - lastDraw < 90) { raf = requestAnimationFrame(draw); return; }
    if (!luminance) { raf = requestAnimationFrame(draw); return; }
    dirty = false;
    lastDraw = now;
    pointer.power += (0.5 - pointer.power) * 0.06;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#0A0A0A';
    ctx.fillRect(0, 0, width, height);
    ctx.textBaseline = 'middle';
    ctx.font = '400 ' + (cellW * 1.5).toFixed(1) + 'px "Commit Mono", ui-monospace, monospace';
    const rampStr = ramps[ramp];
    const lightX = (pointer.x * width - originX) / Math.max(1, cols * cellW);
    const lightY = (pointer.y * height - originY) / Math.max(1, rows * cellH);
    let glyphs = 0;

    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        const u = (x + 0.5) / cols;
        const v = (y + 0.5) / rows;
        const sx = Math.min(srcW - 1, Math.floor(u * srcW));
        const sy = Math.min(srcH - 1, Math.floor(v * srcH));
        let level = luminance[sy * srcW + sx];
        const dx = u - lightX;
        const dy = v - lightY;
        const falloff = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy * 1.5) / 0.42);
        level += falloff * 0.13 * pointer.power;
        const threshold = (bayer[(y % 4) * 4 + (x % 4)] / 16 - 0.5) * 0.14;
        level = Math.max(0, Math.min(0.999, level + threshold));
        if (invert) level = 1 - level;
        const index = Math.floor(level * rampStr.length);
        const glyph = rampStr[Math.max(0, Math.min(rampStr.length - 1, index))];
        if (!glyph || glyph === ' ') continue;
        const warmth = falloff * pointer.power;
        ctx.fillStyle = 'rgb(' + Math.round(196 + 46 * warmth) + ',' + Math.round(190 + 16 * warmth) + ',' + Math.round(172 + 6 * warmth) + ')';
        ctx.fillText(glyph, originX + x * cellW, originY + y * cellH + cellH * 0.5);
        glyphs += 1;
      }
    }

    ctx.strokeStyle = 'rgba(242,239,233,.14)';
    ctx.lineWidth = 1;
    ctx.strokeRect(originX - 6.5, originY - 6.5, cols * cellW + 13, rows * cellH + 13);
    ctx.fillStyle = '#FF5C39';
    [[originX - 6.5, originY - 6.5], [originX + cols * cellW + 6.5, originY + rows * cellH + 6.5]].forEach(([x, y]) => {
      ctx.fillRect(x - 3, y - 3, 6, 1.5);
      ctx.fillRect(x - 3, y - 3, 1.5, 6);
    });

    read.textContent = 'GLYPHS ' + cols + ' × ' + rows + ' · LIGHT ' + Math.round(pointer.power * 100) + '% · ' + glyphs;
    raf = requestAnimationFrame(draw);
  };

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    pointer.x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    pointer.y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    pointer.power = 0.92;
    dirty = true;
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerdown', move, { signal: ac.signal });
  rampBtn.addEventListener('click', () => {
    ramp = (ramp + 1) % ramps.length;
    rampBtn.textContent = ramp === 0 ? 'RAMP B' : 'RAMP A';
    dirty = true;
  }, { signal: ac.signal });
  invertBtn.addEventListener('click', () => {
    invert = !invert;
    invertBtn.style.color = invert ? '#FF5C39' : '';
    dirty = true;
  }, { signal: ac.signal });

  build();
  resize();
  if ('ResizeObserver' in window) {
    observer = new ResizeObserver(() => { resize(); });
    observer.observe(stage);
  }
  raf = requestAnimationFrame(draw);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    if (observer) observer.disconnect();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-adp',
  componentName: 'AsciiDitherPortrait'
});

export const mount = component.mount;
export const code = component.code;
export default component;
