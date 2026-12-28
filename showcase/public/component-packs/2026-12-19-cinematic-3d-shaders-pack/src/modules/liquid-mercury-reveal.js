import { define } from '../_kit.js';

/* 11 — Liquid mercury reveal
   Five metaballs evaluated per pixel on a low-res mask: the top plate
   (a turquoise sea) is eaten away by a chrome-edged liquid field that
   reveals a peacock-feather macro underneath. Behind the pointer the
   main blob follows; click surges it, Reveal all floods the plate, and
   arrows move the offset. */

export const meta = {
  slug: 'liquid-mercury-reveal',
  name: 'Liquid mercury reveal',
  group: 'Voronoi & Shader Transitions',
  blurb: 'Five orbiting metaballs evaluated per pixel carve a liquid, chrome-rimmed window through one Pexels plate to reveal another. The pointer drives the main blob, click surges it, Reveal all floods the plate and arrows shift the centre.',
  hint: 'move pointer · click surges · Reveal all floods'
};

const html = `
<div class="fx-lm" data-root>
  <canvas class="fx-lm__canvas" data-canvas tabindex="0" role="application" aria-label="Liquid mercury reveal — move pointer, click to surge, arrow keys shift the blob"></canvas>
  <span class="fx-lm__vignette" aria-hidden="true"></span>
  <span class="fx-lm__scan" aria-hidden="true"></span>

  <div class="fx-lm__hud">
    <span class="fx-lm__tag"><i aria-hidden="true"></i>LIQUID MERCURY · 5 BLOBS</span>
    <span class="fx-lm__read" data-read>MERCURY 34% · REVEAL</span>
  </div>

  <div class="fx-lm__slate" aria-hidden="true">
    <b>PLATE A</b> TURQUOISE SEA
    <i>→</i>
    <b>PLATE B</b> PEACOCK
  </div>

  <div class="fx-lm__keys">
    <button class="fx-lm__key" type="button" data-flood aria-pressed="false">Reveal all</button>
    <button class="fx-lm__key" type="button" data-reorb>Re-orbit</button>
    <span class="fx-lm__note" data-note>METABALL FIELD · CHROME RIM</span>
  </div>
</div>
`;

const css = `
.fx-lm{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A090C;color:#F5F0E6;font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-lm,.fx-lm *,.fx-lm *::before,.fx-lm *::after{box-sizing:border-box}
.fx-lm [data-root]{position:absolute;inset:0}
.fx-lm__canvas{position:absolute;inset:0;display:block;width:100%;height:100%;cursor:crosshair;touch-action:none;outline:none}
.fx-lm__canvas:focus-visible{box-shadow:inset 0 0 0 2px #6FE3F2}
.fx-lm__vignette{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(82% 76% at 50% 48%,transparent 42%,rgba(10,9,12,.62) 100%),
    linear-gradient(180deg,rgba(10,9,12,.34),transparent 22%,transparent 64%,rgba(10,9,12,.84))}
.fx-lm__scan{position:absolute;inset:0;pointer-events:none;opacity:.55;
  background:repeating-linear-gradient(0deg,rgba(10,9,12,.12) 0 1px,transparent 1px 3px)}
.fx-lm__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-lm__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.62);border:1px solid rgba(245,240,230,.2);backdrop-filter:blur(6px)}
.fx-lm__tag i{width:5px;height:5px;border-radius:50%;background:#C8D3DC;box-shadow:0 0 8px #EAF3FA}
.fx-lm__read{margin-left:auto;color:#6FE3F2;font-variant-numeric:tabular-nums}
.fx-lm__slate{position:absolute;left:14px;top:38px;z-index:4;display:flex;align-items:center;gap:6px;pointer-events:none;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.78)}
.fx-lm__slate b{font-weight:400;color:#F4B860}
.fx-lm__slate i{font-style:normal;color:rgba(245,240,230,.4)}
.fx-lm__keys{position:absolute;left:14px;bottom:12px;z-index:4;display:flex;align-items:center;gap:8px}
.fx-lm__key{appearance:none;cursor:pointer;padding:6px 11px 5px;border-radius:2px;
  border:1px solid rgba(245,240,230,.26);background:rgba(10,9,12,.66);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.07em;text-transform:uppercase;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-lm__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.12);transform:translateY(-1px)}
.fx-lm__key[aria-pressed="true"]{border-color:#F4B860;background:#F4B860;color:#1A1206}
.fx-lm__note{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.54)}
.fx-lm:hover .fx-lm__vignette{background:radial-gradient(82% 76% at 50% 48%,transparent 50%,rgba(10,9,12,.5) 100%),
    linear-gradient(180deg,rgba(10,9,12,.3),transparent 22%,transparent 64%,rgba(10,9,12,.8))}
@container (max-width:460px){
  .fx-lm__note{display:none}
  .fx-lm__slate{display:none}
  .fx-lm__keys{bottom:30px}
}
@media (prefers-reduced-motion: reduce){
  .fx-lm__key{transition:none}
}
`;

const twHtml = `
<div class="fx-lm relative h-full w-full overflow-hidden bg-[#0A090C] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <canvas class="absolute inset-0 block size-full cursor-crosshair touch-none outline-none" data-canvas tabindex="0" role="application" aria-label="Liquid mercury reveal — move pointer, click to surge, arrow keys shift the blob"></canvas>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(82%_76%_at_50%_48%,transparent_42%,rgba(10,9,12,0.62)_100%),linear-gradient(180deg,rgba(10,9,12,0.34),transparent_22%,transparent_64%,rgba(10,9,12,0.84))]" aria-hidden="true"></span>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.62)] px-2 pb-[3px] pt-1 backdrop-blur-[6px]"><i class="size-[5px] rounded-full bg-[#C8D3DC] shadow-[0_0_8px_#EAF3FA]" aria-hidden="true"></i>LIQUID MERCURY · 5 BLOBS</span>
    <span class="ml-auto tabular-nums text-[#6FE3F2]" data-read>MERCURY 34% · REVEAL</span>
  </div>

  <div class="pointer-events-none absolute left-3.5 top-[38px] z-[4] flex items-center gap-1.5 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/80" aria-hidden="true">
    <b class="font-normal text-[#F4B860]">PLATE A</b> TURQUOISE SEA <i class="not-italic text-white/40">→</i> <b class="font-normal text-[#F4B860]">PLATE B</b> PEACOCK
  </div>

  <div class="absolute bottom-3 left-3.5 z-[4] flex items-center gap-2">
    <button class="fx-lm__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-flood aria-pressed="false">Reveal all</button>
    <button class="fx-lm__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-reorb>Re-orbit</button>
    <span class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/55" data-note>METABALL FIELD · CHROME RIM</span>
  </div>
</div>
`;

const twCss = `
.fx-lm__key{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-lm__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.12);transform:translateY(-1px)}
.fx-lm__key[aria-pressed="true"]{border-color:#F4B860;background:#F4B860;color:#1A1206}
@media (prefers-reduced-motion: reduce){.fx-lm__key{transition:none}}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const ctx = canvas.getContext('2d');
  const read = root.querySelector('[data-read]');
  const floodBtn = root.querySelector('[data-flood]');
  const reorbBtn = root.querySelector('[data-reorb]');
  const note = root.querySelector('[data-note]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const URL_A = 'https://images.pexels.com/photos/8278194/pexels-photo-8278194.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop&fm=jpg';
  const URL_B = 'https://images.pexels.com/photos/674010/pexels-photo-674010.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop&fm=jpg';

  const imgA = new Image();
  const imgB = new Image();
  imgA.crossOrigin = 'anonymous';
  imgB.crossOrigin = 'anonymous';
  let loadedA = false;
  let loadedB = false;
  let w = 0;
  let h = 0;
  let dpr = 1;
  let raf = 0;
  let last = 0;
  let t = 0;
  let pointer = { x: 0.64, y: 0.5 };
  let target = { x: 0.64, y: 0.5 };
  let surge = 0;
  let flood = false;
  let reorb = 0;
  let ro = null;
  let maskCanvas = null;
  let maskCtx = null;
  let rimCanvas = null;
  let rimCtx = null;
  let bCanvas = null;
  let compCanvas = null;
  let compCtx = null;
  let mw = 0;
  let mh = 0;

  function size() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    mw = Math.max(32, Math.round(w / 5));
    mh = Math.max(24, Math.round(h / 5));
    maskCanvas = document.createElement('canvas');
    maskCanvas.width = mw;
    maskCanvas.height = mh;
    maskCtx = maskCanvas.getContext('2d');
    rimCanvas = document.createElement('canvas');
    rimCanvas.width = mw;
    rimCanvas.height = mh;
    rimCtx = rimCanvas.getContext('2d');
    bCanvas = document.createElement('canvas');
    bCanvas.width = Math.round(w * dpr);
    bCanvas.height = Math.round(h * dpr);
    compCanvas = document.createElement('canvas');
    compCanvas.width = Math.round(w * dpr);
    compCanvas.height = Math.round(h * dpr);
    compCtx = compCanvas.getContext('2d');
    if (loadedB) buildB();
    draw();
  }

  function drawCover(c, img, cw, ch) {
    const scale = Math.max(cw / img.width, ch / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    c.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  }

  function buildB() {
    const bctx = bCanvas.getContext('2d');
    bctx.setTransform(1, 0, 0, 1, 0, 0);
    bctx.clearRect(0, 0, bCanvas.width, bCanvas.height);
    bctx.drawImage(imgB, 0, 0, bCanvas.width, bCanvas.height);
  }

  function draw() {
    if (!w || !h) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // photo A
    if (loadedA) {
      const actx = ctx;
      const scale = Math.max(canvas.width / imgA.width, canvas.height / imgA.height);
      const dw = imgA.width * scale;
      const dh = imgA.height * scale;
      actx.drawImage(imgA, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);
    } else {
      ctx.fillStyle = '#0E2A33';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    if (!mw) return;

    // metaballs in normalised aspect units
    const ph = t * 0.55 + reorb;
    const blobs = [
      { x: pointer.x, y: pointer.y, r: 0.3 + surge * 0.24 },
      { x: 0.5 + Math.cos(ph * 0.9) * 0.26, y: 0.5 + Math.sin(ph * 0.7) * 0.24, r: 0.19 },
      { x: 0.5 + Math.cos(ph * 1.2 + 2) * 0.34, y: 0.5 + Math.sin(ph * 0.8 + 1) * 0.28, r: 0.16 },
      { x: 0.5 + Math.cos(ph * 0.6 + 4) * 0.2, y: 0.5 + Math.sin(ph * 1.1 + 3) * 0.32, r: 0.14 },
      { x: 0.5 + Math.cos(ph * 1.5 + 1.4) * 0.4, y: 0.5 + Math.sin(ph * 0.5 + 2.4) * 0.2, r: 0.12 }
    ];
    const aspect = w / h;
    const thr = flood ? 0.12 : 1.0;
    const soft = 0.34;

    const mData = maskCtx.createImageData(mw, mh);
    const mp = mData.data;
    const rData = rimCtx.createImageData(mw, mh);
    const rp = rData.data;
    let covered = 0;
    for (let y = 0; y < mh; y += 1) {
      const ny = (y + 0.5) / mh - 0.5;
      for (let x = 0; x < mw; x += 1) {
        const nx = ((x + 0.5) / mw - 0.5) * aspect;
        let v = 0;
        for (let i = 0; i < blobs.length; i += 1) {
          const b = blobs[i];
          const bx = (b.x - 0.5) * aspect;
          const by = b.y - 0.5;
          const dx = nx - bx;
          const dy = ny - by;
          const r = b.r;
          v += (r * r) / (dx * dx + dy * dy + 0.0006);
        }
        const idx = (y * mw + x) * 4;
        let a = (v - (thr - soft)) / soft;
        a = Math.max(0, Math.min(1, a));
        if (a > 0.5) covered += 1;
        mp[idx] = 255;
        mp[idx + 1] = 255;
        mp[idx + 2] = 255;
        mp[idx + 3] = Math.round(a * 255);
        // chrome rim: band around threshold
        const band = Math.exp(-Math.pow((v - thr) / 0.22, 2));
        const bandA = Math.max(0, Math.min(1, band * 1.25));
        rp[idx] = 235;
        rp[idx + 1] = 245;
        rp[idx + 2] = 252;
        rp[idx + 3] = Math.round(bandA * 235);
      }
    }
    maskCtx.putImageData(mData, 0, 0);
    rimCtx.putImageData(rData, 0, 0);

    // composite B through mask
    compCtx.setTransform(1, 0, 0, 1, 0, 0);
    compCtx.globalCompositeOperation = 'source-over';
    compCtx.clearRect(0, 0, compCanvas.width, compCanvas.height);
    if (loadedB) compCtx.drawImage(bCanvas, 0, 0);
    else {
      compCtx.fillStyle = '#3B2E1E';
      compCtx.fillRect(0, 0, compCanvas.width, compCanvas.height);
    }
    compCtx.globalCompositeOperation = 'destination-in';
    compCtx.imageSmoothingEnabled = true;
    compCtx.drawImage(maskCanvas, 0, 0, compCanvas.width, compCanvas.height);
    compCtx.globalCompositeOperation = 'source-over';

    ctx.drawImage(compCanvas, 0, 0);
    // rim glow
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.imageSmoothingEnabled = true;
    ctx.globalAlpha = flood ? 0 : 0.95;
    ctx.drawImage(rimCanvas, 0, 0, canvas.width, canvas.height);
    ctx.restore();

    const pct = Math.round((covered / (mw * mh)) * 100);
    read.textContent = flood ? 'REVEALED 100% · FLOOD' : 'MERCURY ' + pct + '% · REVEAL';
  }

  function loop(now) {
    if (reduce) { draw(); return; }
    raf = window.requestAnimationFrame(loop);
    if (now - last < 48) return;
    last = now;
    t += 0.03;
    pointer.x += (target.x - pointer.x) * 0.16;
    pointer.y += (target.y - pointer.y) * 0.16;
    surge *= 0.94;
    draw();
  }

  function toNorm(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: Math.max(0.06, Math.min(0.94, (event.clientX - rect.left) / rect.width)),
      y: Math.max(0.08, Math.min(0.92, (event.clientY - rect.top) / rect.height))
    };
  }
  function onMove(event) { target = toNorm(event); }
  function onClick() { surge = 1; note.textContent = 'SURGE · BLOB EXPANDS THEN SETTLES'; }
  function onKey(event) {
    const step = 0.04;
    if (event.key === 'ArrowLeft') target.x = Math.max(0.06, target.x - step);
    else if (event.key === 'ArrowRight') target.x = Math.min(0.94, target.x + step);
    else if (event.key === 'ArrowUp') target.y = Math.max(0.08, target.y - step);
    else if (event.key === 'ArrowDown') target.y = Math.min(0.92, target.y + step);
    else if (event.key === 'Enter' || event.key === ' ') { onClick(); event.preventDefault(); return; }
    else return;
    event.preventDefault();
    pointer.x = target.x;
    pointer.y = target.y;
    draw();
  }
  function onFlood() {
    flood = !flood;
    floodBtn.setAttribute('aria-pressed', flood ? 'true' : 'false');
    note.textContent = flood ? 'FLOOD · FULL PLATE B' : 'METABALL FIELD · CHROME RIM';
    draw();
  }
  function onReorb() {
    reorb += 2.4;
    note.textContent = 'ORBIT PHASES RE-ROLLED';
    draw();
  }
  function onLoadA() { loadedA = true; draw(); }
  function onLoadB() { loadedB = true; if (bCanvas) buildB(); draw(); }

  imgA.onload = onLoadA;
  imgB.onload = onLoadB;
  imgA.src = URL_A;
  imgB.src = URL_B;

  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerdown', onMove);
  canvas.addEventListener('click', onClick);
  canvas.addEventListener('keydown', onKey);
  floodBtn.addEventListener('click', onFlood);
  reorbBtn.addEventListener('click', onReorb);

  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(size);
    ro.observe(root);
  } else {
    window.addEventListener('resize', size);
  }

  size();
  raf = window.requestAnimationFrame(loop);

  return () => {
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', size);
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerdown', onMove);
    canvas.removeEventListener('click', onClick);
    canvas.removeEventListener('keydown', onKey);
    floodBtn.removeEventListener('click', onFlood);
    reorbBtn.removeEventListener('click', onReorb);
    imgA.onload = null;
    imgB.onload = null;
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-lm',
  componentName: 'LiquidMercuryReveal'
});

export const mount = component.mount;
export const code = component.code;
export default component;
