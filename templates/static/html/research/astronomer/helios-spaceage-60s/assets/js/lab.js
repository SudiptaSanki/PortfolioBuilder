/* Helios & Sons — telemetry lab.
   Orbital inclination + altitude drive the period, velocity, ground track and
   nodal regression; the dish dial and the light presets grade the dome plate. */

const R = 6371;               /* km */
const MU = 398600.4418;       /* km³/s² */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const state = {
  incl: 64.2,
  alt: 612,
  az: 214,
  aperture: '60',
  light: 'night',
  setting: 1
};

const LIGHTS = {
  night: { label: 'Optical night', note: 'Optical night · sodium lamp on, white light forbidden' },
  sodium: { label: 'Sodium dark', note: 'Sodium dark · the dome in monochrome, dark adaptation intact' },
  twilight: { label: 'Twilight', note: 'Twilight · the sky still brighter than most of what we are looking for' },
  daylight: { label: 'Daylight', note: 'Daylight · dome shut, plate camera capped, nobody on the ladder' }
};

const APERTURE = {
  '60': { label: '60 cm', mag: 15.2 },
  '90': { label: '90 cm', mag: 16.1 },
  schmidt: { label: 'Schmidt', mag: 13.4 }
};

const fmtDur = (sec) => {
  const m = Math.floor(sec / 60);
  const s = Math.round(sec - m * 60);
  return `${m}m ${String(s).padStart(2, '0')}s`;
};

const figures = () => {
  const a = R + state.alt;
  const T = 2 * Math.PI * Math.sqrt((a * a * a) / MU);
  const v = Math.sqrt(MU / a);
  const rev = 86400 / T;
  const maxLat = state.incl <= 90 ? state.incl : 180 - state.incl;
  const nodal = -9.95 * Math.pow(R / a, 3.5) * Math.cos((state.incl * Math.PI) / 180);
  return { a, T, v, rev, maxLat, nodal };
};

/* ------------------------------------------------------------------- orbit */
const orbGroup = $('#orbGroup');
const orbEllipse = $('#orbEllipse');
const orbEllipseIn = $('#orbEllipseIn');
const sat = $('#sat');
const satHalo = $('#satHalo');
const orbLabel = $('#orbLabel');
const trackPath = $('#trackPath');
const trackPathB = $('#trackPathB');
const CX = 320;
const CY = 200;
const RX = 232;

let theta = 0.6;
const paintOrbit = () => {
  const rad = (state.incl * Math.PI) / 180;
  const ry = 14 + 168 * Math.abs(Math.sin(rad));
  if (orbEllipse) {
    orbEllipse.setAttribute('ry', ry.toFixed(1));
    orbEllipseIn.setAttribute('ry', ry.toFixed(1));
  }
  if (orbGroup) {
    const tilt = -12 + (state.incl - 90) * 0.08;
    orbGroup.setAttribute('transform', `rotate(${tilt.toFixed(2)} ${CX} ${CY})`);
  }
  if (orbLabel) orbLabel.textContent = `i ${state.incl.toFixed(1)}°`;
  if (sat) {
    const x = CX + RX * Math.cos(theta);
    const y = CY + ry * Math.sin(theta);
    sat.setAttribute('cx', x.toFixed(1));
    sat.setAttribute('cy', y.toFixed(1));
    satHalo.setAttribute('cx', x.toFixed(1));
    satHalo.setAttribute('cy', y.toFixed(1));
  }
  /* ground track: amplitude follows the maximum latitude reached */
  const { maxLat } = figures();
  const amp = Math.max(2, (maxLat / 90) * 34);
  const pts = [];
  for (let x = 0; x <= 600; x += 8) {
    const y = 42 - amp * Math.sin((x / 600) * Math.PI * 4);
    pts.push(`${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`);
  }
  const ptsB = [];
  for (let x = 0; x <= 600; x += 8) {
    const y = 42 + amp * Math.sin((x / 600) * Math.PI * 4 + 0.9);
    ptsB.push(`${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`);
  }
  if (trackPath) trackPath.setAttribute('d', pts.join(' '));
  if (trackPathB) trackPathB.setAttribute('d', ptsB.join(' '));
};

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reduce.matches) {
  let last = performance.now();
  const tick = (now) => {
    const dt = Math.min(64, now - last);
    last = now;
    theta += (state.incl > 90 ? -1 : 1) * (dt / 2600) * Math.PI * 2;
    paintOrbit();
    window.requestAnimationFrame(tick);
  };
  window.requestAnimationFrame(tick);
} else {
  paintOrbit();
}

/* ---------------------------------------------------------------- readouts */
const renderAll = () => {
  const f = figures();
  const setText = (name, html) => {
    const el = $(`[data-read="${name}"]`);
    if (el) el.innerHTML = html;
  };
  setText('period', fmtDur(f.T));
  setText('vel', `${f.v.toFixed(2)}<i>km/s</i>`);
  setText('rev', f.rev.toFixed(1));
  setText('lat', `${f.maxLat.toFixed(1)}<i>°</i>`);
  setText('node', `${f.nodal.toFixed(1).replace('-', '−')}<i>°/day</i>`);
  setText('mag', APERTURE[state.aperture].mag.toFixed(1));

  const outIncl = $('[data-out="incl"]');
  if (outIncl) outIncl.innerHTML = `${state.incl.toFixed(1)}<i>°</i>`;
  const outAlt = $('[data-out="alt"]');
  if (outAlt) outAlt.innerHTML = `${state.alt}<i>km</i>`;
  const outAp = $('[data-out="ap"]');
  if (outAp) outAp.textContent = APERTURE[state.aperture].label;
  const outLight = $('[data-out="light"]');
  if (outLight) outLight.textContent = LIGHTS[state.light].label;

  const inclLabel = $('[data-incl-label]');
  if (inclLabel) inclLabel.textContent = `incl. ${state.incl.toFixed(1)}°`;
  const inclRead = $('[data-incl-read]');
  if (inclRead) inclRead.textContent = `${state.incl.toFixed(1)}°`;
  const dir = $('[data-dir]');
  if (dir) dir.textContent = state.incl > 90 ? 'retrograde' : 'prograde';

  const bench = $('[data-bench-no]');
  if (bench) bench.textContent = `Setting ${String(state.setting).padStart(3, '0')}`;

  paintOrbit();
  paintDial();
  paintAim();
  syncOpts();
};

/* ------------------------------------------------------------------- dial */
const dial = $('[data-dial]');
const dialNeedle = $('#dialNeedle');
const dialTicks = $('#dialTicks');

if (dialTicks) {
  const parts = [];
  for (let deg = 0; deg < 360; deg += 10) {
    const major = deg % 30 === 0;
    const r1 = major ? 60 : 64;
    const r2 = 70;
    const a = ((deg - 90) * Math.PI) / 180;
    const x1 = 100 + Math.cos(a) * r1;
    const y1 = 100 + Math.sin(a) * r1;
    const x2 = 100 + Math.cos(a) * r2;
    const y2 = 100 + Math.sin(a) * r2;
    parts.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${major ? 'rgba(243,244,246,.5)' : 'rgba(243,244,246,.22)'}" stroke-width="${major ? 1.2 : 0.8}"/>`);
    if (deg % 90 === 0) {
      const lx = 100 + Math.cos(a) * 50;
      const ly = 100 + Math.sin(a) * 50;
      const label = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' }[deg];
      parts.push(`<text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle" fill="#8d95a8" font-family="DM Mono, monospace" font-size="8">${label}</text>`);
    }
  }
  dialTicks.innerHTML = parts.join('');
}

const paintDial = () => {
  if (dialNeedle) dialNeedle.setAttribute('transform', `rotate(${state.az} 100 100)`);
  const azEl = $('[data-az]');
  if (azEl) azEl.textContent = `${Math.round(state.az)}°`;
  if (dial) {
    dial.setAttribute('aria-valuenow', String(Math.round(state.az)));
    dial.setAttribute('aria-valuetext', `Azimuth ${Math.round(state.az)} degrees`);
  }
};

const elevation = () => 8 + 26 * Math.abs(Math.sin((state.az * Math.PI) / 180));
const signal = () => Math.round(38 + 44 * Math.abs(Math.sin(((state.az + 60) * Math.PI) / 180)));

const paintAim = () => {
  const el = $('[data-el]');
  if (el) el.textContent = `${Math.round(elevation())}°`;
  const s = signal();
  const sig = $('[data-sig]');
  if (sig) sig.textContent = `${s} %`;
  const bar = $('[data-sig-bar]');
  if (bar) bar.style.width = `${s}%`;
  const note = $('[data-light-note]');
  if (note) note.textContent = LIGHTS[state.light].note;
};

const setAz = (deg) => {
  state.az = ((deg % 360) + 360) % 360;
  paintDial();
  paintAim();
};

if (dial) {
  let dragging = false;
  const fromEvent = (e) => {
    const rect = dial.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const deg = (Math.atan2(dx, -dy) * 180) / Math.PI;
    setAz(deg);
  };
  dial.addEventListener('pointerdown', (e) => {
    dragging = true;
    dial.setPointerCapture?.(e.pointerId);
    fromEvent(e);
  });
  dial.addEventListener('pointermove', (e) => { if (dragging) fromEvent(e); });
  dial.addEventListener('pointerup', () => { dragging = false; });
  dial.addEventListener('pointercancel', () => { dragging = false; });
  dial.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 10 : 1;
    const map = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step };
    if (e.key in map) {
      e.preventDefault();
      setAz(state.az + map[e.key]);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setAz(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setAz(359);
    } else if (e.key === 'PageUp' || e.key === 'PageDown') {
      e.preventDefault();
      setAz(state.az + (e.key === 'PageUp' ? 15 : -15));
    }
  });
}

/* ---------------------------------------------------------------- controls */
const syncOpts = () => {
  $$('[data-aperture]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.aperture === state.aperture)));
  $$('[data-light-opt]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lightOpt === state.light)));
  const dome = $('[data-dome]');
  if (dome) dome.dataset.light = state.light;
};

const bump = () => {
  state.setting += 1;
  const bench = $('[data-bench-no]');
  if (bench) bench.textContent = `Setting ${String(state.setting).padStart(3, '0')}`;
};

const fillRange = (input) => {
  const min = Number(input.min);
  const max = Number(input.max);
  const p = ((Number(input.value) - min) / (max - min)) * 100;
  input.style.setProperty('--fill', `${p}%`);
};

const inclInput = $('[data-incl]');
const altInput = $('[data-alt]');

if (inclInput) {
  fillRange(inclInput);
  inclInput.addEventListener('input', () => {
    state.incl = Number(inclInput.value);
    fillRange(inclInput);
    renderAll();
  });
  inclInput.addEventListener('change', bump);
}

if (altInput) {
  fillRange(altInput);
  altInput.addEventListener('input', () => {
    state.alt = Number(altInput.value);
    fillRange(altInput);
    renderAll();
  });
  altInput.addEventListener('change', bump);
}

$$('[data-aperture]').forEach((b) => {
  b.addEventListener('click', () => {
    state.aperture = b.dataset.aperture;
    bump();
    renderAll();
  });
});

$$('[data-light-opt]').forEach((b) => {
  b.addEventListener('click', () => {
    state.light = b.dataset.lightOpt;
    bump();
    renderAll();
  });
});

/* -------------------------------------------------------------------- log */
const logBody = $('[data-log-body]');
const logCount = $('[data-log-count]');
const entries = [];

const stamp = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())}`;
};

const renderLog = () => {
  if (!logBody) return;
  if (!entries.length) {
    logBody.innerHTML = '<p class="benchlog__empty">No readings recorded this watch. Set the bench, then press “Record reading”.</p>';
  } else {
    logBody.innerHTML = entries
      .slice()
      .reverse()
      .map((e) => `<p><time>${e.t}</time><span>${e.text}</span></p>`)
      .join('');
  }
  if (logCount) logCount.textContent = `${entries.length} ${entries.length === 1 ? 'reading' : 'readings'}`;
};

const addBtn = $('[data-log-add]');
if (addBtn) {
  addBtn.addEventListener('click', () => {
    const f = figures();
    entries.push({
      t: stamp(),
      text: `LACERTA 3 · i ${state.incl.toFixed(1)}° · h ${state.alt} km · T ${fmtDur(f.T)} · az ${Math.round(state.az)}° · ${LIGHTS[state.light].label.toLowerCase()}`
    });
    renderLog();
  });
}

const clearBtn = $('[data-log-clear]');
if (clearBtn) {
  clearBtn.addEventListener('click', () => {
    entries.length = 0;
    renderLog();
  });
}

/* ------------------------------------------------------------------ reset */
const resetBtn = $('[data-reset]');
if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    state.incl = 64.2;
    state.alt = 612;
    state.az = 214;
    state.aperture = '60';
    state.light = 'night';
    if (inclInput) { inclInput.value = '64.2'; fillRange(inclInput); }
    if (altInput) { altInput.value = '612'; fillRange(altInput); }
    bump();
    renderAll();
  });
}

renderAll();
renderLog();

window.HeliosLab = { state, figures, get entries() { return entries.length; } };
