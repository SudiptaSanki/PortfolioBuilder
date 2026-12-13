import { paintStill } from './still.js';

const canvas = document.getElementById('labCanvas');
const ctx = canvas.getContext('2d');
const W = 1120;
const H = 630;
canvas.width = W;
canvas.height = H;

const hudFps = document.getElementById('hudFps');
const hudTc = document.getElementById('hudTc');
const hudRec = document.getElementById('hudRec');
const freezeBtn = document.getElementById('freezeBtn');
const resetBtn = document.getElementById('resetBtn');

const controls = {
  fps: document.getElementById('ctlFps'),
  weave: document.getElementById('ctlWeave'),
  grain: document.getElementById('ctlGrain'),
  squeeze: document.getElementById('ctlSqueeze')
};
const outputs = {
  fps: document.getElementById('outFps'),
  weave: document.getElementById('outWeave'),
  grain: document.getElementById('outGrain'),
  squeeze: document.getElementById('outSqueeze')
};
const DEFAULTS = { fps: 24, weave: 18, grain: 30, squeeze: 1 };

const state = { ...DEFAULTS, frozen: false };
let vignetteLayer = null;
let negative = document.createElement('canvas');
negative.width = W * 1.12;
negative.height = H * 1.12;

function renderNegative() {
  const film = { slug: 'night-platform', scene: 'rail', grade: 'steel', ratio: '16:9', year: 2026 };
  paintStill(negative, film, { width: negative.width, height: negative.height, bars: false });
}

// Grain tiles: four pre-drawn noise fields, cycled so the texture crawls.
const tiles = [];
function buildGrain() {
  for (let n = 0; n < 4; n++) {
    const tile = document.createElement('canvas');
    tile.width = Math.round(W * 0.55);
    tile.height = Math.round(H * 0.55);
    const tctx = tile.getContext('2d');
    const img = tctx.createImageData(tile.width, tile.height);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = (Math.random() * 255) | 0;
      d[i] = v; d[i + 1] = v; d[i + 2] = v; d[i + 3] = 255;
    }
    tctx.putImageData(img, 0, 0);
    tiles.push(tile);
  }
}

let started = 0;
let lastRender = 0;
let lastFrameAt = 0;
let rendered = 0;
let meterFrom = 0;
let shownFps = 0;
let scratchX = 0.7;
let displayedFrame = 0;

function pad(n) { return String(n).padStart(2, '0'); }

function drawFrame(now) {
  const fps = state.fps;
  const weave = state.weave / 100;
  const jitterX = (Math.random() - 0.5) * W * 0.006 * weave + Math.sin(now / 900) * W * 0.0012 * weave;
  const jitterY = (Math.random() - 0.5) * H * 0.009 * weave + Math.cos(now / 640) * H * 0.0016 * weave;

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#07080C';
  ctx.fillRect(0, 0, W, H);

  // the negative is overscanned so a woven gate never shows the frame edge
  const squeeze = state.squeeze;
  const dw = W * 1.12 * squeeze;
  const dh = H * 1.12;
  const dx = (W - dw) / 2 + jitterX;
  const dy = (H - dh) / 2 + jitterY;
  ctx.drawImage(negative, dx, dy, dw, dh);

  // gate vignette (cached)
  if (!vignetteLayer) {
    vignetteLayer = document.createElement('canvas');
    vignetteLayer.width = W;
    vignetteLayer.height = H;
    const vg = vignetteLayer.getContext('2d').createRadialGradient(W / 2, H / 2, H * 0.32, W / 2, H / 2, H * 0.78);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,0.55)');
    const vctx = vignetteLayer.getContext('2d');
    vctx.fillStyle = vg;
    vctx.fillRect(0, 0, W, H);
  }
  ctx.drawImage(vignetteLayer, 0, 0);

  // flicker: a projector lamp is never quite steady
  const flicker = (Math.random() - 0.5) * 0.05 * weave;
  if (flicker > 0) {
    ctx.fillStyle = `rgba(255,255,255,${flicker})`;
  } else {
    ctx.fillStyle = `rgba(0,0,0,${-flicker})`;
  }
  ctx.fillRect(0, 0, W, H);

  // grain
  const density = state.grain / 100;
  if (density > 0) {
    const tile = tiles[Math.floor(Math.random() * tiles.length)];
    ctx.globalCompositeOperation = 'overlay';
    ctx.globalAlpha = 0.12 + density * 0.62;
    ctx.save();
    ctx.translate(Math.random() * 40 - 20, Math.random() * 40 - 20);
    ctx.drawImage(tile, -20, -20, W + 40, H + 40);
    ctx.restore();
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  // an emulsion scratch, only once the grain is up
  if (density > 0.35) {
    scratchX += (Math.random() - 0.5) * 0.002;
    if (scratchX < 0.12) scratchX = 0.12;
    if (scratchX > 0.88) scratchX = 0.88;
    ctx.strokeStyle = `rgba(238,241,245,${0.04 + Math.random() * 0.1 * density})`;
    ctx.lineWidth = Math.max(1, W * 0.0014);
    ctx.beginPath();
    ctx.moveTo(scratchX * W, 0);
    for (let y = 0; y <= H; y += H / 5) {
      ctx.lineTo(scratchX * W + (Math.random() - 0.5) * 5, y);
    }
    ctx.stroke();
  }

  const elapsed = (now - started) / 1000;
  displayedFrame = Math.floor(elapsed * fps);
  const ff = displayedFrame % fps;
  const ss = Math.floor(elapsed) % 60;
  const mm = Math.floor(elapsed / 60) % 60;
  const hh = Math.floor(elapsed / 3600);
  hudTc.textContent = `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;

  rendered++;
  if (now - meterFrom >= 500) {
    shownFps = Math.round((rendered * 1000) / (now - meterFrom));
    rendered = 0;
    meterFrom = now;
    hudFps.textContent = `${shownFps} fps`;
  }
}

function loop(now) {
  if (!started) {
    started = now;
    lastRender = now;
    meterFrom = now;
  }
  if (!state.frozen) {
    const interval = 1000 / state.fps;
    if (now - lastRender >= interval * 0.92) {
      lastRender = now;
      drawFrame(now);
    }
  }
  requestAnimationFrame(loop);
}

// ---- controls
function syncControl(input, key) {
  const value = key === 'squeeze' ? Number(input.value) : Number(input.value);
  state[key] = value;
  const min = Number(input.min);
  const max = Number(input.max);
  input.style.setProperty('--fill', `${((value - min) / (max - min)) * 100}%`);
  if (key === 'fps') outputs.fps.textContent = `${value} fps`;
  if (key === 'weave') outputs.weave.textContent = `${value}`;
  if (key === 'grain') outputs.grain.textContent = `${value}%`;
  if (key === 'squeeze') outputs.squeeze.textContent = `${value.toFixed(2)}×`;
}

Object.entries(controls).forEach(([key, input]) => {
  input.value = String(DEFAULTS[key]);
  syncControl(input, key);
  input.addEventListener('input', () => syncControl(input, key));
});

freezeBtn.addEventListener('click', () => {
  state.frozen = !state.frozen;
  freezeBtn.setAttribute('aria-pressed', String(state.frozen));
  hudRec.classList.toggle('frozen', state.frozen);
  hudRec.innerHTML = state.frozen
    ? '<span class="rec-dot"></span>Hold'
    : '<span class="rec-dot"></span>Rec';
});

resetBtn.addEventListener('click', () => {
  Object.entries(controls).forEach(([key, input]) => {
    input.value = String(DEFAULTS[key]);
    syncControl(input, key);
  });
  if (state.frozen) {
    state.frozen = false;
    freezeBtn.setAttribute('aria-pressed', 'false');
    hudRec.classList.remove('frozen');
    hudRec.innerHTML = '<span class="rec-dot"></span>Rec';
  }
  started = 0;
});

window.addEventListener('keydown', (e) => {
  if (e.key === ' ' && e.target === document.body) {
    e.preventDefault();
    freezeBtn.click();
  }
});

// ---- boot
buildGrain();
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    renderNegative();
    requestAnimationFrame(loop);
  });
} else {
  renderNegative();
  requestAnimationFrame(loop);
}
