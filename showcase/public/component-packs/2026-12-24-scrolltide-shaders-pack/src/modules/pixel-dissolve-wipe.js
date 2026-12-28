import { define } from '../_kit.js';

/* 11 — Pixel dissolve wipe
   Two plates — a dark "ORIGINAL" and an amber "REVEALED" — swapped by a
   crisp grid-tile dissolve. Every tile owns a hash threshold; as progress
   rises it pops to the new plate with a short scale settle. Hovering the
   stage wipes forward, leaving wipes back, and the Wipe button pins it. */

export const meta = {
  slug: 'pixel-dissolve-wipe',
  name: 'Pixel dissolve wipe',
  group: 'ASCII, Paper, Pixel & Light',
  blurb: 'A crisp grid-tile dissolve between two plates — a dark cyan ORIGINAL and an amber REVEALED. Each tile carries its own hash threshold and pops over with a short scale settle, so the transition reads as a pixel mosaic. Hover the stage to wipe, leave to return, or press Wipe to pin it.',
  hint: 'hover the stage to dissolve · click Wipe to pin the revealed plate'
};

const html = `
<div class="fx-pdw__inner" data-root>
  <canvas class="fx-pdw__canvas" data-canvas aria-label="Pixel tile dissolve between an original plate and a revealed plate"></canvas>
  <div class="fx-pdw__frame" aria-hidden="true"></div>

  <div class="fx-pdw__hud">
    <span class="fx-pdw__tag"><i aria-hidden="true"></i>PIXEL · DISSOLVE WIPE</span>
    <span class="fx-pdw__read" data-read>PROGRESS 00% · 448 TILES</span>
  </div>

  <div class="fx-pdw__controls" role="group" aria-label="Wipe controls">
    <button class="fx-pdw__btn" type="button" data-wipe aria-pressed="false">Wipe</button>
    <button class="fx-pdw__btn" type="button" data-reset>Reset</button>
  </div>

  <p class="fx-pdw__hint">28 × 16 TILES · HASH THRESHOLD PER TILE · HOVER THE STAGE TO WIPE</p>
</div>
`;

const css = `
.fx-pdw{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-pdw,.fx-pdw *,.fx-pdw *::before,.fx-pdw *::after{box-sizing:border-box}
.fx-pdw__inner{position:absolute;inset:0;overflow:hidden;background:#070A0F}
.fx-pdw__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:pointer}
.fx-pdw__frame{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 0 1px rgba(244,244,241,.08),inset 0 0 90px rgba(3,4,6,.55)}
.fx-pdw__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-pdw__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.36);background:rgba(8,9,12,.72);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-pdw__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-pdw__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#B7BFCC;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-pdw__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;gap:8px}
.fx-pdw__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.24);background:rgba(10,12,16,.82);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-pdw__btn:active{transform:scale(.95)}
.fx-pdw__btn[aria-pressed="true"]{background:#F59E0B;border-color:transparent;color:#1A1002;box-shadow:0 8px 22px rgba(245,158,11,.26)}
.fx-pdw__btn:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-pdw__btn:hover{transform:translateY(-2px);border-color:rgba(34,211,238,.6);background:rgba(18,30,38,.94);color:#F4F4F1}
  .fx-pdw__btn[aria-pressed="true"]:hover{background:#FBBF24;color:#1A1002}
}
.fx-pdw__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(183,191,204,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-pdw__hint,.fx-pdw__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-pdw__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-pdw__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-pdw__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Pixel tile dissolve between an original plate and a revealed plate"></canvas>
  <div class="fx-pdw__frame pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-pdw__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-pdw__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>PIXEL · DISSOLVE WIPE</span>
    <span class="fx-pdw__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>PROGRESS 00% · 448 TILES</span>
  </div>

  <div class="fx-pdw__controls absolute bottom-3.5 left-3.5 z-[5] flex gap-2" role="group" aria-label="Wipe controls">
    <button class="fx-pdw__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-wipe aria-pressed="false">Wipe</button>
    <button class="fx-pdw__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-reset>Reset</button>
  </div>

  <p class="fx-pdw__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">28 × 16 TILES · HASH THRESHOLD PER TILE · HOVER THE STAGE TO WIPE</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const wipeBtn = root.querySelector('[data-wipe]');
  const resetBtn = root.querySelector('[data-reset]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const COLS = 28, ROWS = 16;
  let W = 1, H = 1, dpr = 1;
  let plateA = null, plateB = null;
  let progress = 0, target = 0, pinned = false, hovering = false;
  let visible = true, clock = 1, raf = 0, last = 0, alive = true;

  function hash(i, j) {
    const s = Math.sin(i * 12.9898 + j * 78.233 + 4.1414) * 43758.5453;
    return s - Math.floor(s);
  }

  function paintPlate(c, which) {
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    if (which === 'A') {
      const bg = g.createRadialGradient(W * 0.5, H * 0.46, 10, W * 0.5, H * 0.5, Math.max(W, H) * 0.78);
      bg.addColorStop(0, '#0E2B3A');
      bg.addColorStop(0.55, '#0A1721');
      bg.addColorStop(1, '#06090D');
      g.fillStyle = bg;
      g.fillRect(0, 0, W, H);
      g.strokeStyle = 'rgba(34,211,238,.28)';
      g.lineWidth = 1.2;
      for (let r = 14; r < Math.max(W, H); r += 26) {
        g.beginPath();
        g.arc(W * 0.5, H * 0.5, r, 0, Math.PI * 2);
        g.stroke();
      }
      g.fillStyle = '#F4F4F1';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 ' + Math.round(Math.min(W * 0.17, H * 0.3)) + 'px "Switzer", "Segoe UI", system-ui, sans-serif';
      g.fillText('ORIGINAL', W * 0.5, H * 0.5);
      g.font = '700 9px "Commit Mono", ui-monospace, monospace';
      g.fillStyle = '#22D3EE';
      g.fillText('BEFORE · PLATE A', W * 0.5, H * 0.5 + Math.min(W * 0.17, H * 0.3) * 0.55);
    } else {
      g.fillStyle = '#F59E0B';
      g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(18,13,4,.2)';
      for (let y = 8; y < H; y += 14) {
        for (let x = 8; x < W; x += 14) {
          g.beginPath();
          g.arc(x, y, 1.9, 0, Math.PI * 2);
          g.fill();
        }
      }
      g.fillStyle = '#120D04';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '700 ' + Math.round(Math.min(W * 0.17, H * 0.3)) + 'px "Switzer", "Segoe UI", system-ui, sans-serif';
      g.fillText('REVEALED', W * 0.5, H * 0.5);
      g.font = '700 9px "Commit Mono", ui-monospace, monospace';
      g.fillStyle = '#5A3A05';
      g.fillText('AFTER · PLATE B', W * 0.5, H * 0.5 + Math.min(W * 0.17, H * 0.3) * 0.55);
    }
  }

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    plateA = document.createElement('canvas');
    plateB = document.createElement('canvas');
    plateA.width = plateB.width = Math.round(W * dpr);
    plateA.height = plateB.height = Math.round(H * dpr);
    paintPlate(plateA, 'A');
    paintPlate(plateB, 'B');
    draw();
  }

  function easeOut(x) { return 1 - Math.pow(1 - x, 3); }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const tw = W / COLS, th = H / ROWS;

    if (progress <= 0.001) {
      ctx.drawImage(plateA, 0, 0, W, H);
    } else if (progress >= 0.999) {
      ctx.drawImage(plateB, 0, 0, W, H);
    } else {
      ctx.drawImage(plateA, 0, 0, W, H);
      for (let j = 0; j < ROWS; j += 1) {
        for (let i = 0; i < COLS; i += 1) {
          const hsh = hash(i, j);
          /* sweep bias: left-to-right diagonal bias plus tile hash */
          const bias = (i / COLS) * 0.32 + (j / ROWS) * 0.12;
          const threshold = (hsh * 0.62 + bias) * 0.9;
          const local = Math.max(0, Math.min(1, (progress - threshold) / 0.16));
          if (local <= 0) continue;
          const e = easeOut(local);
          const tx = i * tw, ty = j * th;
          if (local >= 1) {
            ctx.drawImage(plateB, tx * dpr, ty * dpr, tw * dpr, th * dpr, tx, ty, tw, th);
          } else {
            const inset = (1 - e) * Math.min(tw, th) * 0.3;
            ctx.save();
            ctx.beginPath();
            ctx.rect(tx + inset, ty + inset, tw - inset * 2, th - inset * 2);
            ctx.clip();
            ctx.drawImage(plateB, tx * dpr, ty * dpr, tw * dpr, th * dpr, tx, ty, tw, th);
            ctx.restore();
            ctx.strokeStyle = 'rgba(255,255,255,' + (0.34 * (1 - local)).toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.strokeRect(tx + inset + 0.5, ty + inset + 0.5, tw - inset * 2 - 1, th - inset * 2 - 1);
          }
        }
      }
    }
    readEl.textContent = 'PROGRESS ' + String(Math.round(progress * 100)).padStart(2, '0') + '% · ' + (COLS * ROWS) + ' TILES';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    const tgt = pinned || hovering ? 1 : target;
    progress += (tgt - progress) * Math.min(1, dt * 5.5);
    if (Math.abs(tgt - progress) < 0.002) progress = tgt;
    draw();
    if (visible && progress !== tgt) raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || !visible || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function onEnter() { hovering = true; start(); if (reduce) { progress = 1; draw(); } }
  function onLeave() { hovering = false; start(); if (reduce) { progress = pinned ? 1 : target; draw(); } }
  function onCanvasClick() {
    pinned = !pinned;
    wipeBtn.setAttribute('aria-pressed', pinned ? 'true' : 'false');
    start();
    if (reduce) { progress = pinned ? 1 : 0; draw(); }
  }
  function onWipe() {
    pinned = !pinned;
    wipeBtn.setAttribute('aria-pressed', pinned ? 'true' : 'false');
    if (reduce) { progress = pinned ? 1 : 0; draw(); } else start();
  }
  function onReset() {
    pinned = false; hovering = false; target = 0;
    wipeBtn.setAttribute('aria-pressed', 'false');
    if (reduce) { progress = 0; draw(); } else start();
  }

  canvas.addEventListener('pointerenter', onEnter);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('click', onCanvasClick);
  wipeBtn.addEventListener('click', onWipe);
  resetBtn.addEventListener('click', onReset);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      });
    }, { threshold: 0.01 });
    io.observe(root);
  }

  measure();

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    canvas.removeEventListener('pointerenter', onEnter);
    canvas.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('click', onCanvasClick);
    wipeBtn.removeEventListener('click', onWipe);
    resetBtn.removeEventListener('click', onReset);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pdw',
  componentName: 'PixelDissolveWipe'
});

export const mount = component.mount;
export const code = component.code;
export default component;
