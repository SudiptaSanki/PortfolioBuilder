/* Vireo Botanicals — adoption: stepper, specimen picker, care plan, live total,
   validated form with a written receipt, and the FAQ accordion. */

import { bootSite, toast, sound } from './site.js';
import { specimenSVG } from './art.js';
import { SPECIMENS, ADOPT_IDS, PRICE } from './data.js';

bootSite();

const byId = (id) => SPECIMENS.find((s) => s.id === id);
const money = (n) => PRICE.currency + Number(n).toLocaleString('en-IN');

const state = {
  specimen: null,
  opts: { woolTwin: false, letters: false, visit: false },
  care: 0,
  step: 1,
};

/* ------------------------------------------------------------------ picks -- */
const picksEl = document.querySelector('[data-picks]');
picksEl.innerHTML = ADOPT_IDS.map((id) => {
  const s = byId(id);
  return `
  <label class="pick" data-pick="${s.id}">
    <input type="radio" name="specimen" value="${s.id}">
    <span class="pick-check" aria-hidden="true">
      <svg width="11" height="9" viewBox="0 0 11 9"><path d="M1 4.5L4 7.5 10 1.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
    </span>
    <span class="pick-art" aria-hidden="true">${specimenSVG(s.id)}</span>
    <span class="pick-meta"><b>${s.name}</b><span>${s.acc} · ${s.humidity}% RH · ${s.difficulty}</span></span>
  </label>`;
}).join('');

picksEl.addEventListener('change', (e) => {
  const input = e.target.closest('input[name="specimen"]');
  if (!input) return;
  choose(input.value);
});
function choose(id, { quiet = false } = {}) {
  const s = byId(id);
  if (!s) return;
  state.specimen = id;
  const input = picksEl.querySelector(`input[value="${id}"]`);
  if (input) input.checked = true;
  const hint = document.querySelector('[data-step-hint]');
  if (hint) hint.textContent = `Adopting ${s.name}. Continue when you are ready.`;
  renderSummary();
  if (!quiet) sound.chime(2);
}

/* ---------------------------------------------------------------- summary -- */
const sumArt = document.querySelector('[data-sum-art]');
const sumName = document.querySelector('[data-sum-name]');
const sumAcc = document.querySelector('[data-sum-acc]');
const sumLines = document.querySelector('[data-sum-lines]');
const sumTotal = document.querySelector('[data-sum-total]');
const sumStep = document.querySelector('[data-sum-step]');

function total() {
  return PRICE.base
    + (state.opts.woolTwin ? PRICE.woolTwin : 0)
    + (state.opts.letters ? PRICE.letters : 0)
    + (state.opts.visit ? PRICE.visit : 0)
    + state.care * PRICE.perCareVisit;
}

function renderSummary() {
  const s = state.specimen ? byId(state.specimen) : null;
  sumArt.innerHTML = s ? specimenSVG(s.id) : '<span class="sum-empty">No specimen yet</span>';
  sumName.textContent = s ? s.name : '—';
  sumAcc.textContent = s ? `${s.acc} · ${s.latin}` : 'Choose an accession';
  const lines = [
    `<li class="${s ? '' : 'is-empty'}"><span>Bench &amp; rainwater</span><b>${money(PRICE.base)}</b></li>`,
    `<li class="${state.opts.woolTwin ? '' : 'is-empty'}"><span>Wool twin</span><b>${money(PRICE.woolTwin)}</b></li>`,
    `<li class="${state.opts.letters ? '' : 'is-empty'}"><span>Climate letters</span><b>${money(PRICE.letters)}</b></li>`,
    `<li class="${state.opts.visit ? '' : 'is-empty'}"><span>Glasshouse visit</span><b>${money(PRICE.visit)}</b></li>`,
    `<li class="${state.care ? '' : 'is-empty'}"><span>Care visits × ${state.care}</span><b>${money(state.care * PRICE.perCareVisit)}</b></li>`,
  ];
  sumLines.innerHTML = lines.join('');
  sumTotal.textContent = s ? money(total()) : money(PRICE.base);
  sumStep.textContent = `Step 0${state.step}`;
}

/* ----------------------------------------------------------------- steps --- */
const panels = Array.from(document.querySelectorAll('.step-panel[data-step]'));
const stepItems = Array.from(document.querySelectorAll('[data-st]'));
const stepLine = document.querySelector('[data-stepper-line]');
const form = document.querySelector('[data-form]');

function goStep(n, { focus = true } = {}) {
  if (n > 1 && !state.specimen) {
    const hint = document.querySelector('[data-step-hint]');
    if (hint) {
      hint.textContent = 'Pick a specimen first — any of the six will do.';
      hint.style.color = 'var(--coral-d)';
      setTimeout(() => { hint.style.color = ''; }, 2200);
    }
    const first = picksEl.querySelector('.pick');
    first?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  state.step = n;
  panels.forEach((p) => { p.hidden = Number(p.dataset.step) !== n; });
  stepItems.forEach((li) => {
    const k = Number(li.dataset.st);
    li.classList.toggle('is-current', k === n);
    li.classList.toggle('is-done', k < n);
  });
  if (stepLine) stepLine.style.width = `${((n - 1) / 2) * 100}%`;
  sumStep.textContent = `Step 0${n}`;
  if (n > 1) {
    document.querySelector('.stepper-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  const heading = panels.find((p) => Number(p.dataset.step) === n)?.querySelector('h2');
  if (heading && focus) setTimeout(() => { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }, 220);
}

document.querySelectorAll('[data-next]').forEach((b) => b.addEventListener('click', () => goStep(state.step + 1)));
document.querySelectorAll('[data-back]').forEach((b) => b.addEventListener('click', () => goStep(Math.max(1, state.step - 1))));

/* plan controls */
document.querySelectorAll('[data-opt]').forEach((input) => {
  input.addEventListener('change', () => {
    state.opts[input.dataset.opt] = input.checked;
    renderSummary();
    sound.chime(input.checked ? 3 : 0);
  });
});
const careInput = document.querySelector('[data-care]');
const careVal = document.querySelector('[data-care-val]');
function paintCare() {
  const v = Number(careInput.value);
  state.care = v;
  careVal.textContent = v === 0 ? 'none' : `${v} a year`;
  const p = ((v - 0) / 4) * 100;
  careInput.style.setProperty('--fill', p + '%');
  renderSummary();
}
careInput.addEventListener('input', paintCare);
paintCare();

/* -------------------------------------------------------------- validation -- */
const fields = {
  name: document.querySelector('[data-field="name"]'),
  email: document.querySelector('[data-field="email"]'),
  postal: document.querySelector('[data-field="postal"]'),
  plaque: document.querySelector('[data-field="plaque"]'),
  note: document.querySelector('[data-field="note"]'),
};
const consent = document.querySelector('[data-consent]');

const checks = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Two letters at least. It goes on a letter.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'That address will not take a letter.'),
  postal: (v) => (/^[A-Za-z0-9][A-Za-z0-9 -]{3,7}$/.test(v.trim()) ? '' : 'Four to eight letters or digits.'),
  plaque: (v) => (v.trim().length <= 24 ? '' : 'Twenty-four characters is the width of the tag.'),
};

function setError(key, msg) {
  const errEl = document.querySelector(`[data-err="${key}"]`);
  if (errEl) errEl.textContent = msg;
  const input = fields[key];
  if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
}

function validate() {
  let ok = true;
  let first = null;
  Object.entries(checks).forEach(([key, fn]) => {
    const input = fields[key];
    if (!input) return;
    const msg = fn(input.value);
    setError(key, msg);
    if (msg && !first) first = input;
    if (msg) ok = false;
  });
  if (!consent.checked) {
    setError('consent', 'We need this one — it is the whole point of the archive.');
    ok = false;
    if (!first) first = consent;
  } else {
    setError('consent', '');
  }
  if (first) {
    first.focus({ preventScroll: false });
    first.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  return ok;
}

Object.entries(fields).forEach(([key, input]) => {
  if (!input || !checks[key]) return;
  input.addEventListener('blur', () => setError(key, checks[key](input.value)));
  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') setError(key, checks[key](input.value));
  });
});
consent.addEventListener('change', () => {
  if (consent.checked) setError('consent', '');
});

/* ----------------------------------------------------------------- submit -- */
const success = document.querySelector('[data-success]');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (state.step !== 3) return;
  if (!validate()) {
    toast('CHECK THE FORM', 'One or two fields need a second look before this can be signed.', { tone: 'coral' });
    return;
  }
  const s = byId(state.specimen);
  const receipt = 'VB-AD-2026-' + String(Math.floor(1000 + Math.random() * 9000));
  document.querySelector('[data-receipt]').textContent = receipt;
  const first = fields.name.value.trim().split(/\s+/)[0];
  document.querySelector('[data-success-name]').textContent = first;
  document.querySelector('[data-success-line]').textContent =
    `The first letter for ${s.name} follows on Thursday. The plant does not know yet, which is the point.`;

  const rows = [
    ['Accession', `${s.name} · ${s.acc}`],
    ['Bench', s.bench],
    ['Plaque', fields.plaque.value.trim() || `${first}'s accession`],
    ['Plan', [
      state.opts.woolTwin ? 'wool twin' : null,
      state.opts.letters ? 'climate letters' : null,
      state.opts.visit ? 'visit for two' : null,
      state.care ? `${state.care} care visit${state.care > 1 ? 's' : ''}` : null,
    ].filter(Boolean).join(' · ') || 'bench only'],
    ['Postal code', fields.postal.value.trim()],
    ['First year', money(total())],
  ];
  document.querySelector('[data-success-list]').innerHTML =
    rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');

  panels.forEach((p) => { p.hidden = true; });
  success.hidden = false;
  stepItems.forEach((li) => li.classList.add('is-done'));
  stepItems.forEach((li) => li.classList.remove('is-current'));
  if (stepLine) stepLine.style.width = '100%';
  sound.chime(5);
  toast('ADOPTION RECORDED', `${s.name} is now under your name. Receipt ${receipt}.`, { ttl: 7000 });
  success.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.querySelector('[data-restart]')?.addEventListener('click', () => {
  state.specimen = null;
  state.opts = { woolTwin: false, letters: false, visit: false };
  state.care = 0;
  form.reset();
  picksEl.querySelectorAll('input').forEach((i) => { i.checked = false; });
  document.querySelectorAll('[data-opt]').forEach((i) => { i.checked = false; });
  careInput.value = '0';
  paintCare();
  Object.keys(checks).forEach((k) => setError(k, ''));
  setError('consent', '');
  success.hidden = true;
  goStep(1);
  renderSummary();
  toast('SHEET CLEARED', 'Pick another plant when you are ready.');
});

/* --------------------------------------------------------------- accordion -- */
const accBtns = Array.from(document.querySelectorAll('[data-acc]'));
function closeAcc(btn, panel) {
  btn.setAttribute('aria-expanded', 'false');
  panel.style.maxHeight = '0px';
}
accBtns.forEach((btn) => {
  const panel = document.getElementById(btn.getAttribute('aria-controls'));
  if (!panel) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    accBtns.forEach((other) => {
      const p = document.getElementById(other.getAttribute('aria-controls'));
      if (other !== btn) closeAcc(other, p);
    });
    if (open) closeAcc(btn, panel);
    else {
      btn.setAttribute('aria-expanded', 'true');
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
});

/* --------------------------------------------------------------- prefill --- */
const params = new URLSearchParams(location.search);
const wanted = params.get('spec');
if (wanted && ADOPT_IDS.includes(wanted)) {
  choose(wanted, { quiet: true });
  setTimeout(() => {
    const s = byId(wanted);
    toast('FROM THE ARCHIVE', `${s.name} is on your sheet. Set the care plan when you are ready.`, { ttl: 6000 });
  }, 900);
}

renderSummary();
goStep(1, { focus: false });
