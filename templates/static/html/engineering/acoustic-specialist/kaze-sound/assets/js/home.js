/* Kaze Sound Lab — index behaviours */
import { $, $$, on, clamp, toast, initShell, AudioLab, fitCanvas, prefersReduced, rafThrottle } from './site.js';

initShell();

const hero = $('.hero');
const split = $('[data-split]');
const seam = $('[data-seam]');
const reduced = prefersReduced();

/* ---------------- curtain reveal ---------------- */
if (hero) {
  requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-open')));
  const curtains = $('.hero-curtains');
  setTimeout(() => curtains && curtains.classList.add('done'), reduced ? 40 : 1350);
}

/* ---------------- draggable split ---------------- */
if (split && seam) {
  const setSplit = (pct) => {
    const v = clamp(pct, 38, 68);
    split.style.setProperty('--split', v.toFixed(2) + '%');
    seam.setAttribute('aria-valuenow', String(Math.round(v)));
  };
  let dragging = false;
  const move = (e) => {
    if (!dragging) return;
    const r = split.getBoundingClientRect();
    setSplit(((e.clientX - r.left) / r.width) * 100);
  };
  on(seam, 'pointerdown', (e) => {
    if (window.innerWidth <= 980) return;
    dragging = true;
    hero.classList.add('is-dragging');
    try { seam.setPointerCapture(e.pointerId); } catch (err) {}
    e.preventDefault();
  });
  on(seam, 'pointermove', move);
  const stop = () => { dragging = false; hero.classList.remove('is-dragging'); };
  on(seam, 'pointerup', stop);
  on(seam, 'pointercancel', stop);
  on(seam, 'keydown', (e) => {
    const now = Number(seam.getAttribute('aria-valuenow')) || 54;
    if (e.key === 'ArrowLeft') { setSplit(now - 2); e.preventDefault(); }
    if (e.key === 'ArrowRight') { setSplit(now + 2); e.preventDefault(); }
    if (e.key === 'Home') { setSplit(38); e.preventDefault(); }
    if (e.key === 'End') { setSplit(68); e.preventDefault(); }
  });
}

/* ---------------- oscillator ---------------- */
const state = { wave: 'sine', freq: 220 };
const waveLabel = { sine: 'Sine', triangle: 'Triangle', sawtooth: 'Saw' };
const audio = new AudioLab({ freq: state.freq, type: state.wave });
const canvas = $('[data-scope]');
const freqInput = $('[data-freq-input]');
const freqOut = $('[data-freq-out]');
const freqRead = $('[data-freq-read]');
const peakRead = $('[data-peak-read]');
const soundBtn = $('[data-sound]');
const soundLabel = $('[data-sound-label]');
let scope = null;
let phase = 0;

function syncCurrent() {
  const w = $('[data-current-wave]');
  const f = $('[data-current-freq]');
  if (w) w.textContent = waveLabel[state.wave];
  if (f) f.textContent = state.freq.toFixed(1) + ' Hz';
}

function paintFreq() {
  const v = Number(freqInput.value);
  state.freq = v;
  const p = ((v - 80) / 800) * 100;
  freqInput.style.setProperty('--p', p.toFixed(2) + '%');
  freqOut.textContent = v + ' Hz';
  if (freqRead) freqRead.textContent = v.toFixed(1);
  audio.setFreq(v);
  syncCurrent();
}

function setWave(w, { silent = false } = {}) {
  state.wave = w;
  audio.setType(w);
  $$('[data-wave]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.wave === w ? 'true' : 'false'));
  syncCurrent();
  if (!silent) toast({ code: 'OSC 01', title: waveLabel[w] + ' selected', body: 'The trace and the audio output both follow the new shape.', ms: 2600 });
}

function fitScope() {
  if (!canvas) return;
  scope = fitCanvas(canvas);
  drawScope(0);
}
fitScope();
addEventListener('resize', rafThrottle(fitScope));

function drawScope(t) {
  if (!scope) return;
  const { ctx, w, h } = scope;
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2;

  /* grid */
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(103,232,249,0.09)';
  ctx.beginPath();
  for (let i = 1; i < 8; i++) { const x = (w / 8) * i; ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, h); }
  for (let i = 1; i < 4; i++) { const y = (h / 4) * i; ctx.moveTo(0, y + .5); ctx.lineTo(w, y + .5); }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(103,232,249,0.18)';
  ctx.beginPath(); ctx.moveTo(0, cy + .5); ctx.lineTo(w, cy + .5); ctx.stroke();

  /* trace */
  const amp = h * (audio.on ? 0.34 : 0.26);
  const cycles = 2.6;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 1.4) {
    const u = x / w;
    let v;
    const a = phase + u * Math.PI * 2 * cycles;
    if (state.wave === 'sine') v = Math.sin(a);
    else if (state.wave === 'triangle') v = (2 / Math.PI) * Math.asin(Math.sin(a));
    else v = 2 * (((a / (Math.PI * 2)) % 1) - 0.5);
    const y = cy - v * amp;
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = '#22D3EE';
  ctx.lineWidth = 1.7;
  ctx.shadowColor = 'rgba(6,182,212,0.75)';
  ctx.shadowBlur = 9;
  ctx.stroke();
  ctx.shadowBlur = 0;

  /* ghost trace on the second half */
  ctx.beginPath();
  for (let x = 0; x <= w; x += 2) {
    const a = -phase * 0.6 + (x / w) * Math.PI * 2 * cycles;
    const v = state.wave === 'sine' ? Math.sin(a) : Math.sin(a) * 0.6;
    const y = cy - v * amp * 0.55;
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'rgba(234,179,8,0.30)';
  ctx.lineWidth = 1;
  ctx.stroke();

  /* sweep cursor */
  const sx = ((t / 26) % w);
  ctx.fillStyle = 'rgba(103,232,249,0.35)';
  ctx.fillRect(sx, 0, 1, h);
}

let lastPaint = 0;
function loop(t) {
  if (t - lastPaint > 33) {
    lastPaint = t;
    if (!reduced) phase += audio.on ? 0.075 : 0.045;
    drawScope(t);
    if (audio.on && freqRead) {
      const m = audio.meter();
      const db = m.peak > 0.00001 ? 20 * Math.log10(m.peak) : -Infinity;
      const txt = Number.isFinite(db) ? db.toFixed(1) : '--';
      if (peakRead) peakRead.textContent = txt;
      const cp = $('[data-current-peak]');
      if (cp) cp.textContent = txt === '--' ? '--' : txt + ' dBFS';
    } else {
      if (peakRead) peakRead.textContent = '--';
      const cp = $('[data-current-peak]');
      if (cp) cp.textContent = '--';
    }
  }
  requestAnimationFrame(loop);
}
if (canvas) { drawScope(0); requestAnimationFrame(loop); }

if (freqInput) {
  freqInput.value = String(state.freq);
  paintFreq();
  on(freqInput, 'input', paintFreq);
}

$$('[data-wave]').forEach((b) => on(b, 'click', () => setWave(b.dataset.wave)));

if (soundBtn) {
  on(soundBtn, 'click', async () => {
    try {
      if (!audio.on) {
        await audio.enable();
        soundBtn.setAttribute('aria-pressed', 'true');
        soundLabel.textContent = 'Audio on';
        toast({ code: 'OSC 01', title: 'Running', body: waveLabel[state.wave] + ' at ' + state.freq + ' Hz, low pass at 5.2 kHz. Level is held low on purpose.', kind: 'info', ms: 3600 });
      } else {
        audio.disable();
        soundBtn.setAttribute('aria-pressed', 'false');
        soundLabel.textContent = 'Turn audio on';
      }
    } catch (err) {
      toast({ code: 'AUDIO', title: 'The browser refused', body: 'Web Audio did not start. Check the tab sound permission, then press again.', kind: 'signal', ms: 6000 });
    }
  });
}

/* ---------------- tape ribbon ---------------- */
const frames = $$('[data-frame]');
let tapePaused = false;
let tapePhase = 0;

function fitFrames() {
  frames.forEach((c, i) => {
    c._fit = fitCanvas(c);
    drawTapeFrame(i, performance.now());
  });
}
fitFrames();
addEventListener('resize', rafThrottle(fitFrames));

function drawTapeFrame(i, t) {
  const f = frames[i]._fit;
  if (!f) return;
  const { ctx, w, h } = f;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#0A0C10';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(249,250,251,0.05)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let k = 1; k < 6; k++) { const x = (w / 6) * k; ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, h); }
  for (let k = 1; k < 3; k++) { const y = (h / 3) * k; ctx.moveTo(0, y + .5); ctx.lineTo(w, y + .5); }
  ctx.stroke();

  const kind = i % 6;
  const pad = 14;
  if (kind === 0 || kind === 1) {
    /* sine / square-ish trace */
    ctx.beginPath();
    for (let x = 0; x <= w; x += 1.5) {
      const u = (x - pad) / (w - pad * 2);
      if (u < 0 || u > 1) continue;
      const a = tapePhase + u * Math.PI * 2 * (kind === 0 ? 2.4 : 3.2);
      const v = kind === 0 ? Math.sin(a) : Math.tanh(Math.sin(a) * 6) * 0.82;
      const y = h / 2 - v * h * 0.3;
      if (x === pad) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = '#22D3EE';
    ctx.lineWidth = 1.5;
    ctx.shadowColor = 'rgba(6,182,212,.6)';
    ctx.shadowBlur = 6;
    ctx.stroke();
    ctx.shadowBlur = 0;
  } else if (kind === 2 || kind === 4) {
    /* spectrum bars */
    const n = 26;
    const bw = (w - pad * 2) / n;
    for (let b = 0; b < n; b++) {
      const seed = Math.sin(b * 12.9898 + i * 78.233) * 43758.5453;
      const rnd = seed - Math.floor(seed);
      const env = 0.25 + 0.75 * Math.exp(-Math.pow((b - n * 0.42) / (n * 0.3), 2));
      const hgt = env * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(tapePhase * 1.4 + b * 0.5 + rnd * 3))) * (h - pad * 2);
      const x = pad + b * bw;
      const grd = ctx.createLinearGradient(0, h - pad, 0, pad);
      grd.addColorStop(0, 'rgba(6,182,212,.85)');
      grd.addColorStop(0.72, 'rgba(34,211,238,.8)');
      grd.addColorStop(1, '#EAB308');
      ctx.fillStyle = grd;
      ctx.fillRect(x + 1, h - pad - hgt, Math.max(1.5, bw - 2.4), hgt);
    }
  } else if (kind === 3) {
    /* lissajous */
    ctx.beginPath();
    for (let s = 0; s <= 220; s++) {
      const u = s / 220;
      const a = u * Math.PI * 2 * 3 + tapePhase;
      const b = u * Math.PI * 2 * 2;
      const x = w / 2 + Math.sin(a) * (w * 0.34);
      const y = h / 2 + Math.sin(b) * (h * 0.34);
      if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(34,211,238,.85)';
    ctx.lineWidth = 1.4;
    ctx.shadowColor = 'rgba(6,182,212,.5)';
    ctx.shadowBlur = 5;
    ctx.stroke();
    ctx.shadowBlur = 0;
  } else {
    /* decay / print */
    ctx.beginPath();
    const decay = 2.6;
    for (let x = 0; x <= w; x += 1.5) {
      const u = (x - pad) / (w - pad * 2);
      if (u < 0 || u > 1) continue;
      const env = Math.exp(-u * 3.4);
      const v = Math.sin(u * Math.PI * 2 * 22 + tapePhase * 3) * env;
      const y = h / 2 - v * h * 0.34;
      if (x === pad) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(234,179,8,.75)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(34,211,238,.55)';
    ctx.beginPath();
    ctx.moveTo(pad, h - pad); ctx.lineTo(w - pad, h - pad);
    ctx.stroke();
  }

  /* corner ticks */
  ctx.strokeStyle = 'rgba(249,250,251,.22)';
  ctx.lineWidth = 1;
  const c = 6;
  [[pad, pad, 1, 1], [w - pad, pad, -1, 1], [pad, h - pad, 1, -1], [w - pad, h - pad, -1, -1]].forEach(([x, y, dx, dy]) => {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + c * dx, y); ctx.moveTo(x, y); ctx.lineTo(x, y + c * dy); ctx.stroke();
  });
}

let tapeLast = 0;
function tapeLoop(t) {
  if (t - tapeLast > 72) {
    tapeLast = t;
    if (!tapePaused && !reduced) tapePhase += 0.055;
    frames.forEach((c, i) => drawTapeFrame(i, t));
  }
  requestAnimationFrame(tapeLoop);
}
if (frames.length) { frames.forEach((c, i) => drawTapeFrame(i, 0)); requestAnimationFrame(tapeLoop); }

const tapeToggle = $('[data-tape-toggle]');
if (tapeToggle) {
  on(tapeToggle, 'click', () => {
    tapePaused = !tapePaused;
    tapeToggle.setAttribute('aria-pressed', tapePaused ? 'true' : 'false');
    $('[data-tape-label]').textContent = tapePaused ? 'Run tape' : 'Pause tape';
    $('[data-tape-window]').classList.toggle('is-paused', tapePaused);
  });
}

/* ---------------- rack portal ---------------- */
const MODULES = {
  vco: {
    code: 'VCO-2', name: 'Nagi', type: 'Triangle-core oscillator', hp: '18 HP', depth: '38 mm', current: '+12 V 84 mA', price: '¥64,000',
    desc: 'A triangle core with a temperature-compensated octave switch. Fine tune is a 14-turn trim, not a pot, so pitch holds after a van ride. Sync resets on the rising edge and stays quiet when nothing is patched.',
    knobs: [['Freq', -52], ['Fine', -18], ['FM', 34], ['Shape', -8]],
    jacks: ['Sine', 'Tri', 'FM', 'Sync', '1V/Oct'], led: 'Locked to 48 k'
  },
  tide: {
    code: 'TF-4', name: 'Tide', type: 'Four-pole state-variable filter', hp: '14 HP', depth: '32 mm', current: '+12 V 62 mA', price: '¥58,000',
    desc: 'Low, band and high pass at once, with a resonance that stays musical past the point where most filters howl. The cutoff pot has a detent at 440 Hz so you can find it on a dark stage.',
    knobs: [['Cutoff', 38], ['Reso', -14], ['Morph', 52], ['Drive', 6]],
    jacks: ['LP', 'BP', 'HP', 'CV', 'In'], led: 'Self-osc 4.1 k'
  },
  shizuku: {
    code: 'ENV-8', name: 'Shizuku', type: 'Eight-stage envelope', hp: '10 HP', depth: '28 mm', current: '+12 V 38 mA', price: '¥42,000',
    desc: 'Eight segments you draw by hand, then loop from any point. The sliders have a soft detent at zero. Drop a trigger in and it runs once, or hold gate high and it cycles.',
    knobs: [['Time', -22], ['Curve', 18], ['Loop', -44], ['Level', 10]],
    jacks: ['Gate', 'Trig', 'Out', 'Inv', 'Loop'], led: 'Stage 04 of 08'
  },
  field: {
    code: 'SP-1', name: 'Field', type: 'Spatial panner', hp: '16 HP', depth: '42 mm', current: '+12 V 96 mA', price: '¥78,000',
    desc: 'Places one source in a room model instead of a stereo field. Four speaker outs, one distance control, and a room size that goes from dry booth to a hall. The display shows the position in metres.',
    knobs: [['Azimuth', 62], ['Distance', -26], ['Room', 20], ['Width', -6]],
    jacks: ['FL', 'FR', 'RL', 'RR', 'In'], led: 'Room 0.42 s'
  },
  orbit: {
    code: 'PAN-4', name: 'Orbit', type: 'Quad panner', hp: '8 HP', depth: '26 mm', current: '+12 V 30 mA', price: '¥36,000',
    desc: 'A joystick that sends one input around four outputs, with a speed control that can take over from your hand. The path is a circle by default and a figure eight when you patch the shape input.',
    knobs: [['Speed', 44], ['Depth', -12], ['Shape', 28], ['Gain', 2]],
    jacks: ['X', 'Y', 'In', 'Shape'], led: 'Orbit 0.8 Hz'
  },
  kiri: {
    code: 'VCA-6', name: 'Kiri', type: 'Four-channel VCA', hp: '12 HP', depth: '30 mm', current: '+12 V 54 mA', price: '¥46,000',
    desc: 'Four clean VCAs with a shared mix out. The response is exponential so the last third of the knob is where quiet things live. Nothing clips until the meters say it does.',
    knobs: [['Ch 1', -30], ['Ch 2', 12], ['Ch 3', 40], ['Mix', -4]],
    jacks: ['In 1', 'In 2', 'CV', 'Mix', 'Out'], led: 'Headroom 18 dB'
  }
};

const fp = $('[data-faceplate]');
const screen = $('[data-screen]');
const slots = $$('[data-mod]');
let currentMod = 'vco';
let zoomToken = 0;

function renderModule(key, immediate = false) {
  const m = MODULES[key];
  if (!m || !fp) return;
  const screenCode = $('[data-screen-code]');
  const screenHp = $('[data-screen-hp]');
  if (screenCode) screenCode.textContent = m.code + ' / ' + m.name;
  if (screenHp) screenHp.textContent = m.hp;

  fp.querySelector('.fp-code').textContent = 'KAZE / ' + m.code;
  fp.querySelector('.fp-name').textContent = m.name;
  fp.querySelector('.fp-type').textContent = m.type;
  fp.querySelector('.knobs').innerHTML = m.knobs.map(([label, a]) =>
    `<div class="knob"><span class="knob-disc" style="--a:${a}deg"></span><span>${label}</span></div>`).join('');
  fp.querySelector('.jacks').innerHTML = m.jacks.map((j) =>
    `<span class="jack"><i></i><span>${j}</span></span>`).join('');
  fp.querySelector('.fp-led').textContent = m.led;

  const nameEl = $('[data-mod-name]');
  const descEl = $('[data-mod-desc]');
  if (nameEl) nameEl.textContent = m.code + ' ' + m.name;
  if (descEl) descEl.textContent = m.desc;

  const spec = $('[data-mod-spec]');
  if (spec) {
    spec.innerHTML = `
      <div><dt>Width</dt><dd>${m.hp}</dd></div>
      <div><dt>Depth</dt><dd>${m.depth}</dd></div>
      <div><dt>Current</dt><dd>${m.current}</dd></div>
      <div><dt>Price</dt><dd>${m.price}</dd></div>`;
  }

  if (!immediate && screen) {
    screen.classList.remove('is-swapping');
    void screen.offsetWidth;
    screen.classList.add('is-swapping');
    setTimeout(() => screen.classList.remove('is-swapping'), 620);
  }
}

function openSlot(btn) {
  const key = btn.dataset.mod;
  if (!key || !MODULES[key]) return;
  const m = MODULES[key];
  slots.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
  currentMod = key;

  if (!screen || reduced || typeof screen.animate !== 'function') {
    renderModule(key);
    if (window.matchMedia('(max-width: 1040px)').matches && screen) screen.scrollIntoView({ behavior: 'auto', block: 'center' });
    return;
  }

  const from = btn.getBoundingClientRect();
  const to = screen.getBoundingClientRect();
  const token = ++zoomToken;
  const clone = document.createElement('div');
  clone.className = 'zoom-clone';
  clone.style.left = from.left + 'px';
  clone.style.top = from.top + 'px';
  clone.style.width = from.width + 'px';
  clone.style.height = from.height + 'px';
  const slotNo = btn.querySelector('.slot-code') ? btn.querySelector('.slot-code').textContent : '';
  clone.innerHTML = `<div class="zc-inner"><div style="text-align:center">
      <div style="font-family:var(--f-mono);font-size:9px;letter-spacing:.2em;color:#22D3EE;text-transform:uppercase">${m.code}</div>
      <div style="font-size:20px;font-weight:600;letter-spacing:-.02em;color:#F9FAFB">${m.name}</div>
    </div></div><div class="zc-tag">Slot ${slotNo} · opening ${m.code}</div>`;
  document.body.appendChild(clone);

  const dx = to.left - from.left;
  const dy = to.top - from.top;
  const sx = to.width / Math.max(1, from.width);
  const sy = to.height / Math.max(1, from.height);
  const anim = clone.animate([
    { transform: 'translate(0,0) scale(1,1)', opacity: 1 },
    { transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})`, opacity: 1 }
  ], { duration: 480, easing: 'cubic-bezier(.22,.8,.2,1)' });
  anim.onfinish = () => {
    if (token !== zoomToken) { clone.remove(); return; }
    clone.remove();
    renderModule(key);
    if (window.matchMedia('(max-width: 1040px)').matches && screen) {
      screen.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'center' });
    }
  };
  anim.oncancel = () => clone.remove();
}

slots.forEach((b) => on(b, 'click', () => openSlot(b)));

/* ---------------- patch presets + save ---------------- */
function applyPatch({ wave, freq, name, code }) {
  setWave(wave, { silent: true });
  if (freqInput) { freqInput.value = String(freq); paintFreq(); }
  toast({ code: 'PATCH ' + (code || ''), title: name ? name + ' loaded' : 'Patch loaded', body: waveLabel[wave] + ' at ' + freq + ' Hz. Press turn audio on above to hear it.', ms: 3400 });
}

$$('[data-preset]').forEach((b) => on(b, 'click', () => {
  applyPatch({ wave: b.dataset.waveSet, freq: Number(b.dataset.freqSet), name: b.dataset.name, code: b.dataset.code.replace(' ', '') });
}));

const saveBtn = $('[data-save-patch]');
on(saveBtn, 'click', () => {
  let arr = [];
  try { arr = JSON.parse(localStorage.getItem('kaze.patches.v1') || '[]'); } catch (e) { arr = []; }
  if (!Array.isArray(arr)) arr = [];
  arr.push({ wave: state.wave, freq: state.freq, at: new Date().toISOString() });
  arr = arr.slice(-12);
  try { localStorage.setItem('kaze.patches.v1', JSON.stringify(arr)); } catch (e) {}
  toast({
    code: 'Patch ' + String(arr.length).padStart(2, '0'),
    title: 'Saved in this browser',
    body: waveLabel[state.wave] + ' at ' + state.freq + ' Hz. ' + (arr.length === 1 ? 'One patch' : arr.length + ' patches') + ' stored here, nothing sent to a server.',
    kind: 'info', ms: 4600
  });
});

renderModule('vco', true);
syncCurrent();
