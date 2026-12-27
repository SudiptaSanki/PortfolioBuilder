/* Helix & Co. — biomarker bench.
   Five readings in, three readings out. The arithmetic is deliberately
   simple and printed on the page; nothing is stored and nothing is sent. */

const bench = document.querySelector('[data-bench]');
const DEFAULTS = { age: 34, hr: 58, mass: 72, train: 210, sleep: 6.8, wake: '06:45' };

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const pad = (n) => String(n).padStart(2, '0');
const fmtTime = (mins) => {
  const m = ((Math.round(mins) % 1440) + 1440) % 1440;
  return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
};

const read = () => {
  const out = {};
  $$('[data-input]', bench).forEach((el) => {
    out[el.dataset.input] = el.type === 'time' ? el.value : Number(el.value);
  });
  return out;
};

const BANDS = [32, 40, 48, 56];

const bandIndex = (vo2) => {
  if (vo2 < BANDS[0]) return 0;
  if (vo2 < BANDS[1]) return 1;
  if (vo2 < BANDS[2]) return 2;
  if (vo2 < BANDS[3]) return 3;
  return 4;
};
const BAND_NAMES = ['below the house floor', 'fair', 'house median band', 'trained band', 'athlete band'];

const setFill = (el) => {
  const min = Number(el.min);
  const max = Number(el.max);
  const v = Number(el.value);
  const pct = ((v - min) / (max - min)) * 100;
  el.style.setProperty('--fill', `${pct.toFixed(1)}%`);
};

const render = () => {
  const s = read();

  $$('[data-input]', bench).forEach(setFill);

  /* numeric outputs beside each slider */
  const units = { age: 'yrs', hr: 'bpm', mass: 'kg', train: 'min', sleep: 'h' };
  Object.entries(units).forEach(([key, unit]) => {
    const out = $(`[data-out="${key}"]`);
    if (out) out.innerHTML = `${key === 'sleep' ? Number(s[key]).toFixed(1) : s[key]}<small>${unit}</small>`;
  });

  /* ------------------------------------------------------------- water */
  const base = 33 * s.mass;
  const load = ((s.train / 7) / 60) * 500;
  const sleepAdd = s.sleep < 7 ? 250 : 0;
  const ml = Math.round((base + load + sleepAdd) / 50) * 50;
  const litres = (ml / 1000).toFixed(1);

  const waterEl = $('[data-water]');
  if (waterEl) waterEl.textContent = litres;
  const bar = $('[data-water-bar]');
  if (bar) bar.style.width = `${Math.min(100, (ml / 5000) * 100).toFixed(1)}%`;
  const waterNote = $('[data-water-note]');
  if (waterNote) {
    const glasses = Math.round(ml / 250);
    waterNote.innerHTML = `${ml.toLocaleString('en-US')} ml across the day — about <b>${glasses} glasses</b>, and the first one before the coffee.`;
  }

  /* --------------------------------------------------------------- VO₂ */
  const hrMax = 208 - 0.7 * s.age;
  const vo2 = (15 * hrMax) / s.hr;
  const vo2El = $('[data-vo2]');
  if (vo2El) vo2El.textContent = vo2.toFixed(1);
  const idx = bandIndex(vo2);
  $$('[data-band] span').forEach((el, i) => el.classList.toggle('is-on', i <= idx));
  $$('[data-band-labels] span').forEach((el, i) => el.classList.toggle('is-on', i === idx));
  const vo2Note = $('[data-vo2-note]');
  if (vo2Note) {
    vo2Note.innerHTML = `<b>${BAND_NAMES[idx].replace(/^./, (c) => c.toUpperCase())}.</b> An estimate from your resting rate, not a test on the ramp.`;
  }

  /* ---------------------------------------------------------- circadian */
  const wake = s.wake && /^\d{2}:\d{2}$/.test(s.wake) ? s.wake : DEFAULTS.wake;
  const [wh, wm] = wake.split(':').map(Number);
  const wakeMin = wh * 60 + wm;
  const marks = {
    light: wakeMin + 15,
    caffeine: wakeMin + 8 * 60,
    meal: wakeMin + 13 * 60,
    sleep: wakeMin - s.sleep * 60
  };
  Object.entries(marks).forEach(([key, mins]) => {
    const pct = ((((mins % 1440) + 1440) % 1440) / 1440) * 100;
    const dot = $(`[data-mark="${key}"]`);
    const label = $(`[data-label="${key}"]`);
    if (dot) dot.style.left = `${pct.toFixed(2)}%`;
    if (label) {
      label.style.left = `${pct.toFixed(2)}%`;
      label.classList.toggle('is-edge-left', pct < 5);
      label.classList.toggle('is-edge-right', pct > 95);
    }
    const t = $(`[data-t="${key}"]`);
    if (t) t.textContent = fmtTime(mins);
  });
  const circNote = $('[data-circ-note]');
  if (circNote) {
    const h = Math.floor(s.sleep);
    const m = Math.round((s.sleep - h) * 60);
    if (s.sleep < 7) {
      circNote.innerHTML = `Six hours ${m} is under the house floor of seven. The first light hour matters more than the last one.`;
    } else {
      circNote.innerHTML = `${h} hours ${m} a night is above the house floor. Keep the light hour steady and the rest follows.`;
    }
  }
};

/* --------------------------------------------------------------- actions */
$$('[data-input]', bench).forEach((el) => {
  el.addEventListener('input', render);
  el.addEventListener('change', render);
});

const reset = $('[data-reset]');
if (reset) reset.addEventListener('click', () => {
  Object.entries(DEFAULTS).forEach(([key, value]) => {
    const el = $(`[data-input="${key}"]`, bench);
    if (el) el.value = String(value);
  });
  render();
  const first = $('[data-input]', bench);
  if (first) first.focus({ preventScroll: true });
  const copied = $('[data-copied]');
  if (copied) { copied.textContent = 'Bench reset'; window.setTimeout(() => { if (copied.textContent === 'Bench reset') copied.textContent = ''; }, 2400); }
});

const copyBtn = $('[data-copy]');
if (copyBtn) copyBtn.addEventListener('click', async () => {
  const s = read();
  const ml = Number(($('[data-water]') || {}).textContent || 0) * 1000;
  const text = [
    'Helix & Co. — bench readings',
    `Age ${s.age} · resting ${s.hr} bpm · ${s.mass} kg`,
    `Training ${s.train} min/week · sleep ${Number(s.sleep).toFixed(1)} h · wake ${s.wake}`,
    `Water ${($('[data-water]') || {}).textContent} L (${Math.round(ml)} ml)`,
    `VO2 max ≈ ${($('[data-vo2]') || {}).textContent} ml/kg/min`,
    `Light ${($('[data-t="light"]') || {}).textContent} · caffeine ${($('[data-t="caffeine"]') || {}).textContent} · meal ${($('[data-t="meal"]') || {}).textContent} · sleep ${($('[data-t="sleep"]') || {}).textContent}`
  ].join('\n');
  const status = $('[data-copied]');
  try {
    await navigator.clipboard.writeText(text);
    if (status) status.textContent = 'Copied to the clipboard';
  } catch (err) {
    if (status) status.textContent = 'Copy blocked by the browser — readings stay on screen';
  }
  window.setTimeout(() => { if (status) status.textContent = ''; }, 4200);
});

/* ---------------------------------------------------------- bench lights */
const stage = $('[data-stage]');
const lightBtns = $$('[data-preset]');
const PRESETS = {
  clinic: { k: '6500 K', label: 'Cool clinic', note: '6500 K · 420 lux · the reading room default' },
  noon: { k: '5600 K', label: 'Aqua noon', note: '5600 K · 1,200 lux · the glass atrium at midday' },
  dusk: { k: '3400 K', label: 'Mint dusk', note: '3400 K · 180 lux · the bench as the house closes' },
  night: { k: '2400 K', label: 'Cobalt night', note: '2400 K · 40 lux · the hour before sleep' }
};

if (stage) {
  const apply = (key) => {
    const preset = PRESETS[key] || PRESETS.clinic;
    stage.dataset.light = key;
    const k = $('[data-stage-k]');
    const label = $('[data-stage-label]');
    const note = $('[data-light-note]');
    if (k) k.textContent = preset.k;
    if (label) label.textContent = preset.label;
    if (note) note.textContent = preset.note;
    lightBtns.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.preset === key)));
  };
  lightBtns.forEach((btn) => btn.addEventListener('click', () => apply(btn.dataset.preset)));
  stage.dataset.light = 'clinic';
}

render();

window.HelixLab = { render, read };
