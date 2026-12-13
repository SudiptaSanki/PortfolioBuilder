import { define } from '../_kit.js';

/* 24 — ASCII reveal
   The artwork sits behind a dark wash. Inside a spotlight at the
   pointer it is resampled into glyphs, each one tinted with the
   colour it replaced. */

export const meta = {
  slug: 'ascii-reveal',
  name: 'ASCII reveal',
  group: '10 Website Effects',
  blurb: 'A spotlight that turns the picture under the pointer into live ASCII, glyph by glyph, tinted from the colour it replaced.',
  hint: 'sweep the spotlight across the frame'
};

const html = `
<div class="gx-ar__stage" data-stage data-glyphs="0" data-tint="on">
  <div class="gx-ar__bar">
    <span class="gx-ar__brand">GLYPH FIELD</span>
    <span class="gx-ar__read" data-read>NO SPOTLIGHT</span>
    <button class="gx-ar__toggle" type="button" data-tint-btn aria-pressed="true">Tint</button>
  </div>
  <div class="gx-ar__frame" data-frame>
    <canvas class="gx-ar__canvas" data-canvas></canvas>
    <p class="gx-ar__hint" aria-hidden="true">move to read</p>
  </div>
</div>
`;

const css = `
.gx-ar{position:relative;width:100%;height:100%;overflow:hidden;background:#07090E;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ar *,.gx-ar *::before,.gx-ar *::after{box-sizing:border-box}
.gx-ar__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-ar__bar{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid rgba(226,238,250,.1)}
.gx-ar__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-ar__read{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#35E0D0}
.gx-ar__toggle{appearance:none;border:1px solid rgba(53,224,208,.45);background:rgba(53,224,208,.1);color:#8FF3E9;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;text-transform:uppercase;
  padding:4px 8px;border-radius:2px;cursor:pointer}
.gx-ar__toggle[aria-pressed="false"]{border-color:rgba(226,238,250,.18);background:transparent;color:#8593A3}
.gx-ar__frame{position:relative;flex:1;min-height:0;cursor:crosshair;overflow:hidden}
.gx-ar__canvas{display:block;width:100%;height:100%}
.gx-ar__hint{position:absolute;left:50%;bottom:9px;transform:translateX(-50%);margin:0;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.18em;text-transform:uppercase;
  color:rgba(233,239,246,.3);pointer-events:none}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#07090E] text-[#E9EFF6]" data-stage data-glyphs="0" data-tint="on">
  <div class="flex items-center gap-2 border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">GLYPH FIELD</span>
    <span class="ml-auto font-mono text-[8px] tracking-[0.1em] text-[#35E0D0]" data-read>NO SPOTLIGHT</span>
    <button class="rounded-sm border border-[rgba(53,224,208,0.45)] bg-[rgba(53,224,208,0.1)] px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#8FF3E9]" type="button" data-tint-btn aria-pressed="true">Tint</button>
  </div>
  <div class="relative min-h-0 flex-1 cursor-crosshair overflow-hidden" data-frame>
    <canvas class="block h-full w-full" data-canvas></canvas>
    <p class="pointer-events-none absolute bottom-2 left-1/2 m-0 -translate-x-1/2 font-mono text-[7px] uppercase tracking-[0.18em] text-[rgba(233,239,246,0.3)]" aria-hidden="true">move to read</p>
  </div>
</div>
`;

const twCss = `
div[data-gx="ascii-reveal"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const frame = root.querySelector('[data-frame]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const tintBtn = root.querySelector('[data-tint-btn]');
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const signal = ac.signal;

  const RAMP = ' .:-=+*#%@';
  const CELL = 8;

  let W = 0;
  let H = 0;
  let dpr = 1;
  let raf = 0;
  let alive = true;
  let px = -999;
  let py = -999;
  let tint = true;
  let glyphs = 0;
  let lastDraw = 0;

  const source = document.createElement('canvas');
  source.width = 180;
  source.height = 132;
  const sctx = source.getContext('2d');
  let pixels = null;

  function paintSource() {
    const sw = source.width;
    const sh = source.height;
    const g = sctx.createLinearGradient(0, 0, sw, sh);
    g.addColorStop(0, '#0E4B6B');
    g.addColorStop(0.45, '#7A2E6B');
    g.addColorStop(1, '#2B1B63');
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, sw, sh);

    const blobs = [
      [0.62, 0.34, 0.34, 'rgba(255,123,168,.85)'],
      [0.3, 0.62, 0.28, 'rgba(53,224,208,.75)'],
      [0.78, 0.72, 0.22, 'rgba(245,180,78,.8)']
    ];
    blobs.forEach((b) => {
      const rg = sctx.createRadialGradient(b[0] * sw, b[1] * sh, 0, b[0] * sw, b[1] * sh, b[2] * sw);
      rg.addColorStop(0, b[3]);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      sctx.fillStyle = rg;
      sctx.fillRect(0, 0, sw, sh);
    });

    sctx.strokeStyle = 'rgba(233,239,246,.22)';
    sctx.lineWidth = 1;
    for (let i = 0; i < 5; i += 1) {
      sctx.beginPath();
      sctx.arc(sw * 0.5, sh * 0.46, 12 + i * 11, 0.4, 4.2);
      sctx.stroke();
    }

    pixels = sctx.getImageData(0, 0, sw, sh).data;
  }

  function size() {
    const rect = frame.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function sampleAt(x, y) {
    const sx = Math.max(0, Math.min(source.width - 1, Math.floor((x / W) * source.width)));
    const sy = Math.max(0, Math.min(source.height - 1, Math.floor((y / H) * source.height)));
    const i = (sy * source.width + sx) * 4;
    return [pixels[i], pixels[i + 1], pixels[i + 2]];
  }

  function draw() {
    if (!alive) return;
    const now = performance.now();
    if (now - lastDraw < 28) { raf = window.requestAnimationFrame(draw); return; }
    lastDraw = now;

    ctx.fillStyle = '#07090E';
    ctx.fillRect(0, 0, W, H);

    ctx.globalAlpha = 0.42;
    ctx.drawImage(source, 0, 0, W, H);
    ctx.globalAlpha = 1;

    const shade = ctx.createRadialGradient(W * 0.5, H * 0.5, 10, W * 0.5, H * 0.5, Math.max(W, H) * 0.75);
    shade.addColorStop(0, 'rgba(7,9,14,0)');
    shade.addColorStop(1, 'rgba(7,9,14,0.55)');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, W, H);

    glyphs = 0;

    if (px > -100) {
      const R = Math.min(120, Math.max(W, H) * 0.34);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '9px "Commit Mono", ui-monospace, monospace';

      for (let y = 4; y < H; y += CELL) {
        for (let x = 4; x < W; x += CELL) {
          const dx = x - px;
          const dy = y - py;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > R) continue;
          const fall = 1 - dist / R;
          const [r, g, b] = sampleAt(x, y);
          const lum = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
          const index = Math.min(RAMP.length - 1, Math.max(0, Math.round(lum * (RAMP.length - 1) * (0.45 + fall * 0.75))));
          const glyph = RAMP[index];
          if (glyph === ' ') continue;
          ctx.globalAlpha = 0.25 + fall * 0.75;
          ctx.fillStyle = tint
            ? 'rgb(' + Math.min(255, r + 40) + ',' + Math.min(255, g + 40) + ',' + Math.min(255, b + 40) + ')'
            : '#E9EFF6';
          ctx.fillText(glyph, x, y);
          glyphs += 1;
        }
      }

      ctx.globalAlpha = 1;
      const ring = ctx.createRadialGradient(px, py, R * 0.85, px, py, R);
      ring.addColorStop(0, 'rgba(53,224,208,0)');
      ring.addColorStop(1, 'rgba(53,224,208,0.12)');
      ctx.fillStyle = ring;
      ctx.beginPath();
      ctx.arc(px, py, R, 0, Math.PI * 2);
      ctx.fill();

      read.textContent = 'GLYPHS ' + glyphs + (tint ? ' · TINTED' : ' · MONO');
      stage.dataset.glyphs = String(glyphs);
    }

    raf = window.requestAnimationFrame(draw);
  }

  frame.addEventListener('pointermove', (event) => {
    const rect = frame.getBoundingClientRect();
    px = event.clientX - rect.left;
    py = event.clientY - rect.top;
    stage.dataset.active = 'true';
  }, { signal });

  frame.addEventListener('pointerleave', () => {
    px = -999;
    py = -999;
    read.textContent = 'NO SPOTLIGHT';
    stage.dataset.active = 'false';
  }, { signal });

  tintBtn.addEventListener('click', () => {
    tint = !tint;
    tintBtn.setAttribute('aria-pressed', tint ? 'true' : 'false');
    stage.dataset.tint = tint ? 'on' : 'off';
  }, { signal });

  const observer = new ResizeObserver(size);
  observer.observe(frame);
  paintSource();
  size();
  draw();

  return () => {
    alive = false;
    ac.abort();
    observer.disconnect();
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-ar',
  componentName: 'AsciiReveal'
});

export const mount = component.mount;
export const code = component.code;
export default component;
