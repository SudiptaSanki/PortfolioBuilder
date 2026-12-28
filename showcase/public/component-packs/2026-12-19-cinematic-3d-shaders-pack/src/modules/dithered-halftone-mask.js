import { define } from '../_kit.js';

/* 12 — Dithered halftone mask
   A full-colour plate sits under a halftone print of the same frame,
   computed per pixel: ordered Bayer 4×4, round dot screen or a 45°
   line screen in tungsten ink on black. A soft circular mask opens
   around the pointer to show the colour print underneath. */

export const meta = {
  slug: 'dithered-halftone-mask',
  name: 'Dithered halftone mask',
  group: 'Voronoi & Shader Transitions',
  blurb: 'A full-colour photograph under a real halftone print of itself — ordered Bayer 4×4, round dot or 45° line screen in tungsten ink. A soft circular mask rides the pointer to open the colour plate underneath; Pattern cycles the screen.',
  hint: 'move pointer to open the mask · Pattern cycles screen'
};

const IMG = 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1100&amp;h=800&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-dh" data-root>
  <canvas class="fx-dh__base" data-base aria-hidden="true"></canvas>
  <canvas class="fx-dh__half" data-half aria-hidden="true"></canvas>
  <span class="fx-dh__ring" data-ring aria-hidden="true"></span>
  <span class="fx-dh__vignette" aria-hidden="true"></span>

  <div class="fx-dh__hud">
    <span class="fx-dh__tag"><i aria-hidden="true"></i><b data-tag>HALFTONE · BAYER 4×4</b></span>
    <span class="fx-dh__read" data-read>HOLE 20% · 2 INKS</span>
  </div>

  <div class="fx-dh__keys">
    <button class="fx-dh__key" type="button" data-pattern>Pattern · Bayer</button>
    <button class="fx-dh__key" type="button" data-flood aria-pressed="false">Flood colour</button>
    <span class="fx-dh__note" data-note>MOVE POINTER TO OPEN THE MASK</span>
  </div>
</div>
`;

const css = `
.fx-dh{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0B0A0D;color:#F5F0E6;font-family:'Archivo','Segoe UI',system-ui,sans-serif;touch-action:none;
  --mx:60%;--my:46%;--hole:20%}
.fx-dh,.fx-dh *,.fx-dh *::before,.fx-dh *::after{box-sizing:border-box}
.fx-dh [data-root]{position:absolute;inset:0}
.fx-dh__base,.fx-dh__half{position:absolute;inset:0;display:block;width:100%;height:100%}
.fx-dh__half{-webkit-mask-image:radial-gradient(circle at var(--mx) var(--my),transparent 0,transparent var(--hole),#000 calc(var(--hole) + 7%));
  mask-image:radial-gradient(circle at var(--mx) var(--my),transparent 0,transparent var(--hole),#000 calc(var(--hole) + 7%));
  transition:-webkit-mask-image .25s linear,mask-image .25s linear}
.fx-dh.is-flood .fx-dh__half{-webkit-mask-image:radial-gradient(circle at var(--mx) var(--my),transparent 0,transparent 88%,#000 96%);
  mask-image:radial-gradient(circle at var(--mx) var(--my),transparent 0,transparent 88%,#000 96%)}
.fx-dh__ring{position:absolute;left:var(--mx);top:var(--my);width:var(--hole);aspect-ratio:1;transform:translate(-50%,-50%);
  border:1px solid rgba(244,184,96,.7);border-radius:50%;pointer-events:none;
  box-shadow:0 0 0 1px rgba(10,9,12,.45),0 0 22px rgba(244,184,96,.35),inset 0 0 22px rgba(244,184,96,.16);
  transition:width .25s ease-out,border-color .2s,box-shadow .3s}
.fx-dh__ring::before,.fx-dh__ring::after{content:"";position:absolute;background:rgba(244,184,96,.75)}
.fx-dh__ring::before{left:50%;top:-7px;bottom:-7px;width:1px;transform:translateX(-50%)}
.fx-dh__ring::after{top:50%;left:-7px;right:-7px;height:1px;transform:translateY(-50%)}
.fx-dh:hover .fx-dh__ring{width:calc(var(--hole) + 5%);border-color:#F4B860;box-shadow:0 0 0 1px rgba(10,9,12,.45),0 0 30px rgba(244,184,96,.55),inset 0 0 26px rgba(244,184,96,.2)}
.fx-dh.is-flood .fx-dh__ring{opacity:0}
.fx-dh__vignette{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(86% 80% at 50% 48%,transparent 48%,rgba(11,10,13,.62) 100%),
    linear-gradient(180deg,rgba(11,10,13,.36),transparent 22%,transparent 64%,rgba(11,10,13,.84))}
.fx-dh__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-dh__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(11,10,13,.62);border:1px solid rgba(245,240,230,.2);backdrop-filter:blur(6px)}
.fx-dh__tag i{width:5px;height:5px;border-radius:50%;background:#F4B860;box-shadow:0 0 7px #F4B860}
.fx-dh__tag b{font-weight:400}
.fx-dh__read{margin-left:auto;color:#6FE3F2;font-variant-numeric:tabular-nums}
.fx-dh__keys{position:absolute;left:14px;bottom:12px;z-index:4;display:flex;align-items:center;gap:8px}
.fx-dh__key{appearance:none;cursor:pointer;padding:6px 11px 5px;border-radius:2px;
  border:1px solid rgba(245,240,230,.26);background:rgba(11,10,13,.66);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.07em;text-transform:uppercase;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-dh__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.12);transform:translateY(-1px)}
.fx-dh__key[aria-pressed="true"]{border-color:#F4B860;background:#F4B860;color:#1A1206}
.fx-dh__note{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.54)}
@container (max-width:460px){
  .fx-dh__note{display:none}
  .fx-dh__keys{bottom:30px}
}
@media (prefers-reduced-motion: reduce){
  .fx-dh__ring,.fx-dh__half{transition:none}
}
`;

const twHtml = `
<div class="fx-dh relative h-full w-full touch-none overflow-hidden bg-[#0B0A0D] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate] [--hole:20%] [--mx:60%] [--my:46%]" data-root>
  <canvas class="absolute inset-0 block size-full" data-base aria-hidden="true"></canvas>
  <canvas class="fx-dh__half absolute inset-0 block size-full" data-half aria-hidden="true"></canvas>
  <span class="fx-dh__ring pointer-events-none absolute left-[var(--mx)] top-[var(--my)] aspect-square w-[var(--hole)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(244,184,96,0.7)]" data-ring aria-hidden="true"></span>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(86%_80%_at_50%_48%,transparent_48%,rgba(11,10,13,0.62)_100%),linear-gradient(180deg,rgba(11,10,13,0.36),transparent_22%,transparent_64%,rgba(11,10,13,0.84))]" aria-hidden="true"></span>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(11,10,13,0.62)] px-2 pb-[3px] pt-1 backdrop-blur-[6px]"><i class="size-[5px] rounded-full bg-[#F4B860] shadow-[0_0_7px_#F4B860]" aria-hidden="true"></i><b class="font-normal" data-tag>HALFTONE · BAYER 4×4</b></span>
    <span class="ml-auto tabular-nums text-[#6FE3F2]" data-read>HOLE 20% · 2 INKS</span>
  </div>

  <div class="absolute bottom-3 left-3.5 z-[4] flex items-center gap-2">
    <button class="fx-dh__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(11,10,13,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-pattern>Pattern · Bayer</button>
    <button class="fx-dh__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(11,10,13,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-flood aria-pressed="false">Flood colour</button>
    <span class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/55" data-note>MOVE POINTER TO OPEN THE MASK</span>
  </div>
</div>
`;

const twCss = `
.fx-dh__half{-webkit-mask-image:radial-gradient(circle_at_var(--mx)_var(--my),transparent_0,transparent_var(--hole),#000_calc(var(--hole)+7%));mask-image:radial-gradient(circle_at_var(--mx)_var(--my),transparent_0,transparent_var(--hole),#000_calc(var(--hole)+7%))}
.fx-dh.is-flood .fx-dh__half{-webkit-mask-image:radial-gradient(circle_at_var(--mx)_var(--my),transparent_0,transparent_88%,#000_96%);mask-image:radial-gradient(circle_at_var(--mx)_var(--my),transparent_0,transparent_88%,#000_96%)}
.fx-dh__ring{box-shadow:0_0_0_1px_rgba(10,9,12,0.45),0_0_22px_rgba(244,184,96,0.35),inset_0_0_22px_rgba(244,184,96,0.16);transition:width_0.25s_ease-out,border-color_0.2s,box-shadow_0.3s}
.fx-dh__ring::before,.fx-dh__ring::after{content:"";position:absolute;background:rgba(244,184,96,0.75)}
.fx-dh__ring::before{left:50%;top:-7px;bottom:-7px;width:1px;transform:translateX(-50%)}
.fx-dh__ring::after{top:50%;left:-7px;right:-7px;height:1px;transform:translateY(-50%)}
.fx-dh:hover .fx-dh__ring{width:calc(var(--hole)+5%);border-color:#F4B860}
.fx-dh.is-flood .fx-dh__ring{opacity:0}
.fx-dh__key{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-dh__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.12);transform:translateY(-1px)}
.fx-dh__key[aria-pressed="true"]{border-color:#F4B860;background:#F4B860;color:#1A1206}
@media (prefers-reduced-motion: reduce){.fx-dh__ring,.fx-dh__half{transition:none}}
`;

function setup(root) {
  const base = root.querySelector('[data-base]');
  const half = root.querySelector('[data-half]');
  const bctx = base.getContext('2d');
  const hctx = half.getContext('2d');
  const tag = root.querySelector('[data-tag]');
  const read = root.querySelector('[data-read]');
  const patternBtn = root.querySelector('[data-pattern]');
  const floodBtn = root.querySelector('[data-flood]');
  const note = root.querySelector('[data-note]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const URL = 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=1100&h=800&fit=crop&fm=jpg';
  const BAYER = [
    0, 8, 2, 10,
    12, 4, 14, 6,
    3, 11, 1, 9,
    15, 7, 13, 5
  ];
  const PATTERNS = [
    { key: 'bayer', label: 'Pattern · Bayer', name: 'BAYER 4×4' },
    { key: 'dot', label: 'Pattern · Dot', name: 'ROUND DOT' },
    { key: 'line', label: 'Pattern · Line', name: 'LINE 45°' }
  ];
  const img = new Image();
  img.crossOrigin = 'anonymous';
  let loaded = false;
  let w = 0;
  let h = 0;
  let patternIndex = 0;
  let flood = false;
  let ro = null;

  function size() {
    const rect = root.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    base.width = Math.round(w * dpr);
    base.height = Math.round(h * dpr);
    half.width = Math.round(w * dpr);
    half.height = Math.round(h * dpr);
    build();
  }

  function build() {
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bctx.clearRect(0, 0, w, h);
    hctx.clearRect(0, 0, w, h);
    if (!loaded) {
      bctx.fillStyle = '#1A161C';
      bctx.fillRect(0, 0, w, h);
      return;
    }
    const scale = Math.max(w / img.width, h / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    const dx = (w - dw) / 2;
    const dy = (h - dh) / 2;
    bctx.drawImage(img, dx, dy, dw, dh);
    bctx.save();
    bctx.fillStyle = 'rgba(11,10,13,0.18)';
    bctx.fillRect(0, 0, w, h);
    bctx.restore();

    // sample the source at working resolution
    const sw = Math.max(80, Math.round(w));
    const sh = Math.max(60, Math.round(h));
    const src = document.createElement('canvas');
    src.width = sw;
    src.height = sh;
    const sctx = src.getContext('2d');
    sctx.drawImage(img, dx * (sw / w), dy * (sh / h), dw * (sw / w), dh * (sh / h));
    const data = sctx.getImageData(0, 0, sw, sh).data;

    const out = hctx.createImageData(sw, sh);
    const px = out.data;
    const mode = PATTERNS[patternIndex].key;
    const inkR = 244;
    const inkG = 184;
    const inkB = 96;
    const cell = mode === 'dot' ? 6 : 4;
    const light = mode === 'dot' ? 0.78 : 0.72;

    for (let y = 0; y < sh; y += 1) {
      for (let x = 0; x < sw; x += 1) {
        const idx = (y * sw + x) * 4;
        const lum = (data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114) / 255;
        let on = false;
        if (mode === 'bayer') {
          const t = (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
          on = lum > t;
        } else if (mode === 'dot') {
          const cx = ((x % cell) + 0.5) / cell - 0.5;
          const cy = ((y % cell) + 0.5) / cell - 0.5;
          const dist = Math.hypot(cx, cy) / 0.7071;
          on = dist < Math.sqrt(lum) * 0.94;
        } else {
          const phase = ((x + y) % 5) / 5;
          const t = Math.abs(phase - 0.5) * 2;
          on = lum > t * 0.9 + 0.05;
        }
        if (!on) {
          px[idx] = 15;
          px[idx + 1] = 11;
          px[idx + 2] = 9;
          px[idx + 3] = 255;
        } else {
          const shade = light + (lum - 0.5) * 0.14;
          px[idx] = Math.min(255, inkR * shade + 16);
          px[idx + 1] = Math.min(255, inkG * shade + 10);
          px[idx + 2] = Math.min(255, inkB * shade + 6);
          px[idx + 3] = 255;
        }
      }
    }
    const tmp = document.createElement('canvas');
    tmp.width = sw;
    tmp.height = sh;
    tmp.getContext('2d').putImageData(out, 0, 0);
    hctx.imageSmoothingEnabled = false;
    hctx.drawImage(tmp, 0, 0, w, h);
  }

  function paintRead() {
    read.textContent = flood ? 'HOLE 100% · FLOOD' : 'HOLE 20% · 2 INKS';
    tag.textContent = 'HALFTONE · ' + PATTERNS[patternIndex].name;
  }

  function onMove(event) {
    const rect = root.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    root.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
    root.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
  }

  function onPattern() {
    patternIndex = (patternIndex + 1) % PATTERNS.length;
    patternBtn.textContent = PATTERNS[patternIndex].label;
    note.textContent = 'SCREEN ' + PATTERNS[patternIndex].name + ' · 2 INKS';
    build();
    paintRead();
  }

  function onFlood() {
    flood = !flood;
    floodBtn.setAttribute('aria-pressed', flood ? 'true' : 'false');
    root.classList.toggle('is-flood', flood);
    note.textContent = flood ? 'COLOUR PLATE FLOODED' : 'MOVE POINTER TO OPEN THE MASK';
    paintRead();
  }

  function onKey(event) {
    const rect = root.getBoundingClientRect();
    const curX = parseFloat(getComputedStyle(root).getPropertyValue('--mx')) || 60;
    const curY = parseFloat(getComputedStyle(root).getPropertyValue('--my')) || 46;
    if (event.key === 'ArrowLeft') root.style.setProperty('--mx', Math.max(4, curX - 5) + '%');
    else if (event.key === 'ArrowRight') root.style.setProperty('--mx', Math.min(96, curX + 5) + '%');
    else if (event.key === 'ArrowUp') root.style.setProperty('--my', Math.max(6, curY - 5) + '%');
    else if (event.key === 'ArrowDown') root.style.setProperty('--my', Math.min(94, curY + 5) + '%');
    else return;
    event.preventDefault();
    if (rect.width && reduce) build();
  }

  function onLoad() { loaded = true; build(); }

  img.onload = onLoad;
  img.src = URL;
  root.addEventListener('pointermove', onMove);
  patternBtn.addEventListener('click', onPattern);
  floodBtn.addEventListener('click', onFlood);
  root.addEventListener('keydown', onKey);
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(size);
    ro.observe(root);
  } else {
    window.addEventListener('resize', size);
  }

  size();
  paintRead();

  return () => {
    if (ro) ro.disconnect();
    window.removeEventListener('resize', size);
    root.removeEventListener('pointermove', onMove);
    patternBtn.removeEventListener('click', onPattern);
    floodBtn.removeEventListener('click', onFlood);
    root.removeEventListener('keydown', onKey);
    img.onload = null;
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dh',
  componentName: 'DitheredHalftoneMask'
});

export const mount = component.mount;
export const code = component.code;
export default component;
