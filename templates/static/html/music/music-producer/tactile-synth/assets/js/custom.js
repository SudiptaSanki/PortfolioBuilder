/* Tactile Synth — custom builder: colourway, switch weight, details. */

import { boot, $, $$, toast } from './site.js';
import { plate, keycaps } from './hardware.js';

boot();

/* ---------- colourways ---------- */

const COLOURS = {
  ash: {
    label: 'Studio Ash',
    vars: {
      '--plate-1': '#E4E8EC', '--plate-2': '#C2C8CF', '--plate-3': '#A6ADB7', '--plate-edge': '#7C838D',
      '--plate-ink': '#3E434B',
      '--cap-1': '#F2F3F5', '--cap-2': '#D9DDE2', '--cap-ink': '#2B2E34',
      '--cap-accent': '#84CC16', '--cap-accent-ink': '#22280D'
    }
  },
  lime: {
    label: 'Signal Lime',
    vars: {
      '--plate-1': '#CDEB86', '--plate-2': '#A9D94A', '--plate-3': '#87B62C', '--plate-edge': '#5F8A1A',
      '--plate-ink': '#26340B',
      '--cap-1': '#4A4F57', '--cap-2': '#2C3037', '--cap-ink': '#E9EBEE',
      '--cap-accent': '#3B82F6', '--cap-accent-ink': '#FFFFFF'
    }
  },
  cobalt: {
    label: 'Cobalt',
    vars: {
      '--plate-1': '#8FB0F7', '--plate-2': '#4C7FE8', '--plate-3': '#2F5FC9', '--plate-edge': '#1E4292',
      '--plate-ink': '#0E1B33',
      '--cap-1': '#EFF2F6', '--cap-2': '#CFD6DF', '--cap-ink': '#232A33',
      '--cap-accent': '#84CC16', '--cap-accent-ink': '#22280D'
    }
  },
  graphite: {
    label: 'Graphite',
    vars: {
      '--plate-1': '#5A5F66', '--plate-2': '#3C4047', '--plate-3': '#26292E', '--plate-edge': '#15171A',
      '--plate-ink': '#B9BFC7',
      '--cap-1': '#E8EAED', '--cap-2': '#C6CBD2', '--cap-ink': '#23262B',
      '--cap-accent': '#84CC16', '--cap-accent-ink': '#22280D'
    }
  }
};

const state = { colour: 'ash', weight: 45, weightExtra: 0, extras: new Set(), step: 0 };

/* ---------- preview ---------- */

const previewInner = $('[data-preview-inner]');
if (previewInner) {
  previewInner.innerHTML = `${keycaps({ id: 'pv-k' }).replace('class="cutout svg-keys"', 'class="pv-keys"')}
    ${plate({ id: 'pv-p' })}`;
}

function paintPreview() {
  const c = COLOURS[state.colour];
  const box = $('[data-preview]');
  if (box) Object.entries(c.vars).forEach(([k, v]) => box.style.setProperty(k, v));
  const cap = $('[data-preview-caption]');
  if (cap) cap.textContent = `${c.label} · ${state.weight} g`;
}

const WEIGHTS = { 35: 'Feather', 45: 'Standard', 55: 'Firm', 67: 'Heavy' };

function extrasTotal() {
  let sum = 0;
  state.extras.forEach((v) => { sum += v; });
  return sum;
}
function total() {
  const qty = Number($('#bf-qty')?.value || 1);
  return (649 + state.weightExtra + extrasTotal()) * (Number.isFinite(qty) && qty > 0 ? qty : 1);
}

function paintSummary() {
  const c = COLOURS[state.colour];
  const set = (sel, txt) => { const el = $(sel); if (el) el.textContent = txt; };
  set('[data-sum-colour]', c.label);
  set('[data-sum-weight]', `${state.weight} g · ${WEIGHTS[state.weight]}`);
  set('[data-sum-extras]', state.extras.size ? [...state.extras].map((v) => '€' + v).join(' + ') : 'None');
  set('[data-sum-qty]', $('#bf-qty')?.value || '1');
  set('[data-sum-total]', '€' + total().toLocaleString('en-GB'));
  paintPreview();
}

/* ---------- stepper ---------- */

const stepNodes = $$('[data-step-btn]');
const panels = $$('[data-step]');
const lines = $$('[data-step-line]');

function goStep(i, { focus = true } = {}) {
  state.step = Math.max(0, Math.min(2, i));
  panels.forEach((p) => { p.dataset.active = String(Number(p.dataset.step) === state.step); });
  stepNodes.forEach((b) => {
    const idx = Number(b.dataset.stepBtn);
    b.setAttribute('aria-current', idx === state.step ? 'step' : 'false');
    b.dataset.done = String(idx < state.step);
  });
  lines.forEach((l) => {
    const idx = Number(l.dataset.stepLine);
    l.style.setProperty('--p', idx < state.step ? '1' : '0');
  });
  const btn = $('[data-summary-go]');
  if (btn) btn.textContent = state.step === 2 ? 'Jump to details' : 'Continue';
  if (focus) {
    const panel = panels[state.step];
    panel?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
}

$$('[data-next]').forEach((b) => b.addEventListener('click', () => goStep(state.step + 1)));
$$('[data-back]').forEach((b) => b.addEventListener('click', () => goStep(state.step - 1)));
stepNodes.forEach((b) => b.addEventListener('click', () => goStep(Number(b.dataset.stepBtn))));
$('[data-summary-go]')?.addEventListener('click', () => {
  goStep(state.step + 1);
});

/* ---------- choices ---------- */

$$('[data-colour]').forEach((b) => b.addEventListener('click', () => {
  state.colour = b.dataset.colour;
  $$('[data-colour]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  paintSummary();
}));

$$('[data-weight]').forEach((b) => b.addEventListener('click', () => {
  state.weight = Number(b.dataset.weight);
  state.weightExtra = Number(b.dataset.extra || 0);
  $$('[data-weight]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  paintSummary();
}));

$$('[data-extra-toggle]').forEach((b) => b.addEventListener('click', () => {
  const v = Number(b.dataset.extraToggle);
  const on = b.getAttribute('aria-checked') === 'true';
  b.setAttribute('aria-checked', String(!on));
  if (on) state.extras.delete(v); else state.extras.add(v);
  paintSummary();
}));

$('#bf-qty')?.addEventListener('input', paintSummary);

/* ---------- accordion ---------- */

$$('[data-acc] .acc-item').forEach((item) => {
  const q = item.querySelector('.acc-q');
  q.addEventListener('click', () => {
    const open = item.dataset.open === 'true';
    $$('[data-acc] .acc-item').forEach((other) => {
      other.dataset.open = 'false';
      other.querySelector('.acc-q').setAttribute('aria-expanded', 'false');
    });
    if (!open) {
      item.dataset.open = 'true';
      q.setAttribute('aria-expanded', 'true');
    }
  });
});

/* ---------- form ---------- */

const form = $('[data-form]');
const RULES = {
  name: (v) => v.trim().length >= 2 || 'Please give us a name to print.',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'That email will not reach you. Check it.',
  city: (v) => v.trim().length >= 2 || 'We need a city for the shipping quote.',
  qty: (v) => {
    const n = Number(v);
    return (Number.isInteger(n) && n >= 1 && n <= 5) || 'Between one and five per request.';
  }
};

function validateField(name) {
  const input = form?.elements[name];
  if (!input || !RULES[name]) return true;
  const msg = RULES[name](input.value);
  const field = input.closest('.field');
  const err = $(`[data-err-for="${name}"]`);
  const ok = msg === true;
  if (field) field.dataset.invalid = ok ? 'false' : 'true';
  input.setAttribute('aria-invalid', ok ? 'false' : 'true');
  if (err) err.textContent = ok ? '' : msg;
  return ok;
}

if (form) {
  ['name', 'email', 'city', 'qty'].forEach((n) => {
    const el = form.elements[n];
    el?.addEventListener('blur', () => validateField(n));
    el?.addEventListener('input', () => {
      if (el.closest('.field')?.dataset.invalid === 'true') validateField(n);
      if (n === 'qty') paintSummary();
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const names = ['name', 'email', 'city', 'qty'];
    const results = names.map(validateField);
    const status = $('[data-form-status]');
    if (results.includes(false)) {
      if (status) status.textContent = 'Two or three fields still need a look — they are marked below.';
      const firstBad = names.find((n, i) => !results[i]);
      form.elements[firstBad]?.focus();
      return;
    }
    if (status) status.textContent = '';
    const code = `TS6—${state.colour.slice(0, 3).toUpperCase()}—${state.weight}—${Math.floor(1000 + Math.random() * 8999)}`;
    const codeEl = $('[data-build-code]');
    if (codeEl) codeEl.textContent = code;
    const success = $('[data-success]');
    if (success) success.dataset.show = 'true';
    toast({ title: 'Build request noted', msg: `Code ${code} · ${COLOURS[state.colour].label}, ${state.weight} g`, tone: 'lime' });
    success?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
}

/* ---------- boot ---------- */

paintSummary();
goStep(0, { focus: false });
