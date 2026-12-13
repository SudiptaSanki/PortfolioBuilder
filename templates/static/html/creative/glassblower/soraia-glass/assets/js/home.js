/* Soraia Glass — home sheet behaviour: projected ledger, pour-scroll gauge,
   kiln-cycle toasts. */

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------------- hero ledger → projection ---------------- */
const note = document.querySelector('[data-stage-note]');
const rows = Array.from(document.querySelectorAll('.ledger-row'));
let stage = null;
let lastChime = 0;

function activate(row, silent) {
  if (!row) return;
  const key = row.dataset.variant;
  rows.forEach((r) => {
    r.dataset.active = r === row ? 'true' : 'false';
  });

  if (note) {
    const idx = rows.indexOf(row) + 1;
    const set = (sel, val) => {
      const el = note.querySelector(sel);
      if (el) el.textContent = val;
    };
    set('[data-note-idx]', 'Projection 0' + idx + ' / 04');
    set('[data-note-name]', row.dataset.name || '');
    set('[data-note-text]', row.dataset.text || '');
    set('[data-note-ior]', row.dataset.ior || '');
    set('[data-note-shift]', row.dataset.shift || '');
    set('[data-note-section]', row.dataset.section || '');
    note.style.borderLeftColor = key === 'cast' ? 'var(--amber)' : 'var(--cyan)';
  }

  if (stage) stage.setVariant(key);

  const now = performance.now();
  if (!silent && now - lastChime > 700 && window.Soraia) {
    lastChime = now;
    window.Soraia.chime('row');
  }
}

rows.forEach((row) => {
  row.addEventListener('pointerenter', () => activate(row));
  row.addEventListener('focus', () => activate(row));
});

/* load the sculpture only if the browser can carry it */
(async () => {
  const canvas = document.querySelector('[data-hero-canvas]');
  if (!canvas) return;
  try {
    const mod = await import('./hero3d.js');
    stage = mod.initHero(canvas);
    if (!stage) {
      const live = document.querySelector('[data-note-live]');
      if (live) live.textContent = 'Static · no WebGL';
    }
  } catch (err) {
    const live = document.querySelector('[data-note-live]');
    if (live) live.textContent = 'Static · no WebGL';
  }
})();

/* ---------------- pour-scroll kiln ---------------- */
const kiln = document.querySelector('[data-kiln]');
const fill = document.querySelector('[data-gauge-fill]');
const tempEl = document.querySelector('[data-kiln-temp]');
const phaseEl = document.querySelector('[data-kiln-phase]');
const textEl = document.querySelector('[data-kiln-text]');
const clockEl = document.querySelector('[data-kiln-clock]');
const phaseRows = Array.from(document.querySelectorAll('[data-kc]'));

const STOPS = [
  [0.0, 20], [0.2, 520], [0.3, 620], [0.46, 620],
  [0.7, 480], [0.88, 120], [1.0, 38]
];

const PHASES = [
  {
    id: 0, label: 'Ramp — heating',
    html: 'Forno 2 climbs at <b>3.5 °C a minute</b>. The stack sits on a bed of calcium sulphate so nothing drags as it softens.'
  },
  {
    id: 1, label: 'Soak — 620 °C held',
    html: 'Forty-two minutes at temperature. The dichroic film was bonded weeks ago; here the sheet only <b>relaxes into its own weight</b>.'
  },
  {
    id: 2, label: 'Anneal — strain point',
    html: 'The part that decides whether the piece survives: down through the strain point at <b>0.8 °C a minute</b>, both faces even.'
  },
  {
    id: 3, label: 'Cool — door sealed',
    html: 'Eleven hours to room temperature. The door stays shut. <b>Every crack we have ever had</b> came from opening it an hour early.'
  }
];

const ALERTS = [
  { at: 0.31, key: 'soak', head: 'Cycle 14 · soak complete', body: '620 °C held for <b>42 minutes</b>. Anneal ramp starts at 0.8 °C/min.' },
  { at: 0.58, key: 'anneal', head: 'Anneal window open', body: 'Hold <b>480 °C for six hours</b>. Door remains sealed until 05:40.' },
  { at: 0.87, key: 'cool', head: 'Cool-down normal', body: '<b>120 °C</b> and falling. Sheet 14 clears the bed at 08:20.' }
];

function tempAt(p) {
  for (let i = 1; i < STOPS.length; i++) {
    if (p <= STOPS[i][0]) {
      const [p0, t0] = STOPS[i - 1];
      const [p1, t1] = STOPS[i];
      const f = (p - p0) / (p1 - p0 || 1);
      return t0 + (t1 - t0) * clamp(f, 0, 1);
    }
  }
  return STOPS[STOPS.length - 1][1];
}

function phaseAt(p) {
  if (p < 0.2) return 0;
  if (p < 0.46) return 1;
  if (p < 0.7) return 2;
  return 3;
}

let lastPhase = -1;
function updateKiln() {
  if (!kiln) return;
  const rect = kiln.getBoundingClientRect();
  const total = Math.max(1, kiln.offsetHeight - window.innerHeight);
  const p = clamp(-rect.top / total, 0, 1);

  const t = Math.round(tempAt(p));
  if (tempEl) tempEl.textContent = String(t);
  if (fill) fill.style.height = (3 + (t / 620) * 97).toFixed(2) + '%';
  if (clockEl) {
    const mins = Math.round(p * 1740);
    clockEl.textContent = String(Math.floor(mins / 60)).padStart(2, '0') + ':' + String(mins % 60).padStart(2, '0');
  }

  const ph = phaseAt(p);
  if (ph !== lastPhase) {
    lastPhase = ph;
    const data = PHASES[ph];
    if (phaseEl) phaseEl.textContent = data.label;
    if (textEl) textEl.innerHTML = data.html;
    phaseRows.forEach((row, i) => {
      row.dataset.done = i < ph ? 'true' : 'false';
      row.dataset.current = i === ph ? 'true' : 'false';
    });
    if (ph > 0 && window.Soraia) window.Soraia.chime('alert');
  }

  if (window.Soraia) {
    ALERTS.forEach((a) => {
      if (p >= a.at) window.Soraia.toast({ key: a.key, head: a.head, body: a.body, timeout: 7200 });
    });
  }
}

if (kiln) {
  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      updateKiln();
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateKiln();
}

/* keyboard: let the ledger rows be read as a set */
document.addEventListener('keydown', (e) => {
  if (!rows.length) return;
  const idx = rows.indexOf(document.activeElement);
  if (idx === -1) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault();
    (rows[idx + 1] || rows[0]).focus();
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    (rows[idx - 1] || rows[rows.length - 1]).focus();
  }
});
