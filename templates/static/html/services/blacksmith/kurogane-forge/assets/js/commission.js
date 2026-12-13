/* Kurogane Forge — commission: stepper, switches, validation, summary */

import './site.js';
import { bladeSVG } from './blade-art.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const FORM_LABEL = {
  gyuto: 'Gyuto', santoku: 'Santoku', nakiri: 'Nakiri',
  sujihiki: 'Sujihiki', petty: 'Petty', chuka: 'Chūka'
};
const FORM_BLADE = {
  gyuto: 'Kaze', santoku: 'Sumi', nakiri: 'Tsuru',
  sujihiki: 'Kage', petty: 'Hana', chuka: 'Mori'
};
const BASE = { gyuto: 52000, santoku: 42000, nakiri: 45000, sujihiki: 66000, petty: 29000, chuka: 50000 };
const STEEL_ADD = { 'Aogami Super': 9000, 'Aogami #2': 5000, 'Shirogami #1': 6000, 'Ginsan': 2000 };

const state = {
  step: 1,
  form: 'gyuto',
  steel: 'Aogami Super',
  length: 210,
  handle: true,
  saya: true,
  left: false,
  engraving: '',
  handleSize: 'Standard, 130 mm'
};

/* ---------- stepper ---------- */

const panels = $$('[data-panel]');
const tabs = $$('[data-step-tab]');
const fill = $('[data-step-fill]');
const formEl = $('[data-ord-form]');
const doneEl = $('[data-done]');

function goTo(step) {
  state.step = clamp(step, 1, 3);
  panels.forEach((p) => { p.hidden = Number(p.dataset.panel) !== state.step; });
  tabs.forEach((t) => {
    const n = Number(t.dataset.stepTab);
    if (n === state.step) t.setAttribute('aria-current', 'step');
    else t.removeAttribute('aria-current');
    t.dataset.complete = n < state.step ? 'true' : 'false';
  });
  fill.style.width = `${(state.step / 3) * 100}%`;
  if (state.step > 1) {
    const top = $('.stepper').getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
}

tabs.forEach((t) => {
  t.addEventListener('click', () => {
    const n = Number(t.dataset.stepTab);
    if (n < state.step) goTo(n);
  });
});

$$('[data-next]').forEach((b) => b.addEventListener('click', () => goTo(state.step + 1)));
$$('[data-back]').forEach((b) => b.addEventListener('click', () => goTo(state.step - 1)));

/* ---------- radios, slider, switches ---------- */

const sumName = $('[data-sum-name]');
const sumArt = $('[data-sum-art]');
const sumSteel = $('[data-sum-steel]');
const sumLen = $('[data-sum-len]');
const sumHandle = $('[data-sum-handle]');
const sumSaya = $('[data-sum-saya]');
const sumGrind = $('[data-sum-grind]');
const sumEngrave = $('[data-sum-engrave]');
const sumPrice = $('[data-sum-price]');
const lenVal = $('[data-len-val]');
const lenInput = $('[data-ord-length]');

function money(n) { return `¥${Math.round(n / 1000) * 1000}`.replace(/^¥(\d+)/, (m, d) => `¥${Number(d).toLocaleString('en-US')}`); }

function estimate() {
  let p = BASE[state.form] + STEEL_ADD[state.steel];
  p += (state.length - 210) * 120;
  if (state.handle) p += 6000;
  if (state.saya) p += 8000;
  return [p, p + 8000];
}

function paintSummary() {
  const name = `${FORM_BLADE[state.form]} — ${FORM_LABEL[state.form]}`;
  sumName.textContent = name;
  sumArt.innerHTML = bladeSVG({ type: state.form, id: 'summary', halftone: false, label: `${FORM_LABEL[state.form]} drawing` });
  sumSteel.textContent = state.steel;
  sumLen.textContent = `${state.length} mm`;
  sumHandle.textContent = state.handle ? `Octagonal bog oak, ${state.handleSize.split(',')[0].toLowerCase()}` : 'Round ho wood';
  sumSaya.textContent = state.saya ? 'Magnolia saya' : 'None';
  sumGrind.textContent = state.left ? 'Left-handed' : 'Right-handed';
  sumEngrave.textContent = state.engraving.trim() || 'None';
  const [lo, hi] = estimate();
  sumPrice.textContent = `${money(lo)} – ${money(hi)}`;
  lenVal.textContent = `${state.length} mm`;
  lenInput.value = String(state.length);
}

$$('input[name="form"]').forEach((r) => {
  r.addEventListener('change', () => {
    if (!r.checked) return;
    state.form = r.value;
    paintSummary();
  });
});

$$('input[name="steel"]').forEach((r) => {
  r.addEventListener('change', () => {
    if (!r.checked) return;
    state.steel = r.value;
    paintSummary();
  });
});

lenInput.addEventListener('input', () => {
  state.length = Number(lenInput.value);
  paintSummary();
});

$$('[data-switch]').forEach((sw) => {
  sw.addEventListener('click', () => {
    const key = sw.dataset.switch;
    state[key] = !state[key];
    sw.setAttribute('aria-checked', state[key] ? 'true' : 'false');
    paintSummary();
  });
});

$('[data-handle-size]').addEventListener('change', (e) => {
  state.handleSize = e.target.value;
  paintSummary();
});

$('[data-engrave]').addEventListener('input', (e) => {
  state.engraving = e.target.value.slice(0, 16);
  sumEngrave.textContent = state.engraving.trim() || 'None';
});

/* pre-select a form from the bench dialog */
try {
  const q = new URLSearchParams(location.search).get('form');
  if (q && FORM_LABEL[q]) {
    const radio = document.querySelector(`input[name="form"][value="${q}"]`);
    if (radio) { radio.checked = true; state.form = q; }
  }
} catch (e) { /* no URLSearchParams */ }

paintSummary();
goTo(1);

/* ---------- validation ---------- */

const fields = {
  name: { el: $('#ordName'), test: (v) => v.trim().length >= 2 || 'Please give a name we can write on the drawing.' },
  email: { el: $('#ordEmail'), test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'That email will not reach you. Check the address.' },
  city: { el: $('#ordCity'), test: (v) => v.trim().length >= 2 || 'A city or town helps with shipping and tax.' },
  message: { el: $('#ordMsg'), test: (v) => v.trim().length >= 10 || 'A line about the kitchen and the cut — ten characters at least.' }
};
const consent = $('[data-consent]');
const consentRow = consent.closest('.consent');
const errNodes = $$('[data-err]');

function setError(key, msg) {
  const node = document.querySelector(`[data-err="${key}"]`);
  const el = fields[key]?.el;
  if (node) node.textContent = msg || '';
  if (el) {
    const field = el.closest('.field');
    field.dataset.invalid = msg ? 'true' : 'false';
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  if (key === 'consent') {
    consentRow.dataset.invalid = msg ? 'true' : 'false';
    consent.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
}

function validateKey(key) {
  const f = fields[key];
  if (!f) return true;
  const res = f.test(f.el.value);
  const ok = res === true;
  setError(key, ok ? '' : res);
  return ok;
}

function validateStep3({ focus = false } = {}) {
  let ok = true;
  let first = null;
  Object.keys(fields).forEach((key) => {
    if (!validateKey(key)) {
      ok = false;
      if (!first) first = fields[key].el;
    }
  });
  if (!consent.checked) {
    setError('consent', 'Please tick the note about the lead time and deposit.');
    ok = false;
    if (!first) first = consent;
  } else {
    setError('consent', '');
  }
  if (!ok && focus && first) {
    first.focus({ preventScroll: false });
    first.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  return ok;
}

Object.keys(fields).forEach((key) => {
  const el = fields[key].el;
  el.addEventListener('blur', () => { if (el.value.trim()) validateKey(key); });
  el.addEventListener('input', () => {
    const field = el.closest('.field');
    if (field.dataset.invalid === 'true') validateKey(key);
  });
});
consent.addEventListener('change', () => { if (consent.checked) setError('consent', ''); });

/* ---------- submit ---------- */

let sending = false;
formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  if (sending) return;
  if (state.step !== 3) return;
  if (!validateStep3({ focus: true })) return;

  sending = true;
  const submit = $('[data-submit]');
  const label = submit.innerHTML.trim();
  submit.innerHTML = 'Sending…';
  submit.setAttribute('aria-disabled', 'true');

  setTimeout(() => {
    const ref = `KG-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 900))}`;
    $('[data-ref]').textContent = ref;
    const [lo, hi] = estimate();
    $('[data-done-sum]').innerHTML = [
      ['Reference', ref],
      ['Blade', `${FORM_BLADE[state.form]} ${FORM_LABEL[state.form]}, ${state.length} mm`],
      ['Steel', state.steel],
      ['Handle', state.handle ? 'Octagonal bog oak' : 'Round ho wood'],
      ['Scabbard', state.saya ? 'Magnolia saya' : 'None'],
      ['Estimate', `${money(lo)} – ${money(hi)}`]
    ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    panels.forEach((p) => { p.hidden = true; });
    const stepper = document.querySelector('.stepper');
    if (stepper) stepper.hidden = true;
    doneEl.hidden = false;
    doneEl.setAttribute('tabindex', '-1');
    doneEl.focus({ preventScroll: true });
    doneEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
    submit.innerHTML = label;
    submit.removeAttribute('aria-disabled');
    sending = false;
  }, 900);
});

void errNodes;

/* ---------- accordion ---------- */

$$('[data-acc-btn]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    btn.closest('.acc').dataset.open = open ? 'false' : 'true';
  });
});
