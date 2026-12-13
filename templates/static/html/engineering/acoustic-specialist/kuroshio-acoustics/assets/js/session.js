/* Kuroshio Acoustics — sessions
   three-step booking, toggles, validation, live estimate, receipt, accordion. */

import { $, $$, toast, copyText, REDUCED } from './site.js';

const form = $('[data-form]');
const stepper = $('[data-stepper]');
const rail = $('[data-step-rail]');
const panels = $$('[data-panel]');
const receipt = $('[data-receipt]');
let step = 1;

/* ------------------------------------------------------------------ steps */
function showStep(next, moveFocus = true) {
  step = next;
  panels.forEach((p) => {
    const on = Number(p.dataset.panel) === next;
    p.hidden = !on;
    p.classList.toggle('is-open', on);
  });
  $$('.step', stepper).forEach((li) => {
    const n = Number(li.dataset.step);
    li.classList.toggle('is-current', n === next);
    li.classList.toggle('is-done', n < next);
    if (n === next) li.setAttribute('aria-current', 'step');
    else li.removeAttribute('aria-current');
  });
  rail.style.setProperty('--sp', `${(next / 3) * 100}%`);

  const panel = panels.find((p) => Number(p.dataset.panel) === next);
  const focusTarget = moveFocus ? panel?.querySelector('input, select, textarea') : null;
  if (focusTarget) {
    window.setTimeout(() => focusTarget.focus({ preventScroll: true }), 60);
  }
}

$$('[data-next]').forEach((btn) =>
  btn.addEventListener('click', () => {
    const target = Number(btn.dataset.next);
    if (target === 3 && !validateStep2()) return;
    showStep(target);
    scrollToForm();
  })
);

$$('[data-back]').forEach((btn) =>
  btn.addEventListener('click', () => {
    showStep(Number(btn.dataset.back));
    scrollToForm();
  })
);

function scrollToForm() {
  const top = $('.book').getBoundingClientRect().top + window.scrollY - 78;
  window.scrollTo({ top, behavior: REDUCED ? 'auto' : 'smooth' });
}

/* ---------------------------------------------------------------- summary */
const sumMic = $('[data-sum-mic]');
const sumRoom = $('[data-sum-room]');
const sumDate = $('[data-sum-date]');
const sumExtras = $('[data-sum-extras]');
const totalEl = $('[data-total]');

const checked = (name) => form.querySelector(`input[name="${name}"]:checked`);

function updateSummary() {
  const mic = checked('mic');
  const room = checked('room');
  const date = form.querySelector('select[name="date"]');
  if (sumMic) sumMic.textContent = mic ? mic.value : '—';
  if (sumRoom) sumRoom.textContent = room ? room.value : '—';
  if (sumDate && date) sumDate.textContent = date.value.replace(' 2026', '').replace(' 2027', '');

  const extras = [];
  let total = room ? Number(room.dataset.fee) : 0;
  ['baffle', 'engineer', 'loan'].forEach((name) => {
    const box = form.querySelector(`input[name="${name}"]`);
    if (box?.checked) {
      total += Number(box.dataset.fee || 0);
      extras.push(
        name === 'baffle' ? 'Baffle pair' : name === 'engineer' ? 'Engineer' : '48 h loan'
      );
    }
  });
  if (sumExtras) sumExtras.textContent = extras.length ? extras.join(' · ') : '—';
  if (totalEl) totalEl.textContent = '¥' + total.toLocaleString('en-US');
}

$$('input[name="mic"], input[name="room"], input[name="baffle"], input[name="engineer"], input[name="loan"], select[name="date"]').forEach(
  (el) => el.addEventListener('change', updateSummary)
);

/* -------------------------------------------------------------- validation */
const rules = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Give us a name with at least two characters.'),
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'That email will not reach you. Check the address.',
  studio: (v) => (v.trim().length >= 2 ? '' : 'A studio or room name, even “my flat”, is enough.'),
  notes: (v) => (v.length <= 400 ? '' : 'Shorten the note to 400 characters.')
};

const setError = (name, message) => {
  const err = $(`[data-err="${name}"]`);
  const input = form.querySelector(`[name="${name}"]`);
  const field = input?.closest('.field');
  if (err) err.textContent = message;
  if (field) field.classList.toggle('is-invalid', Boolean(message));
  if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
};

function validateField(name) {
  const input = form.querySelector(`[name="${name}"]`);
  if (!input || !rules[name]) return true;
  const message = rules[name](input.value);
  setError(name, message);
  return !message;
}

['name', 'email', 'studio'].forEach((name) => {
  const input = form.querySelector(`[name="${name}"]`);
  input.addEventListener('blur', () => validateField(name));
  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') validateField(name);
  });
});

const notes = form.querySelector('[name="notes"]');
const counter = $('[data-counter]');
if (notes && counter) {
  const paint = () => {
    counter.textContent = `${notes.value.length} / 400`;
  };
  notes.addEventListener('input', paint);
  paint();
}

function validateStep2() {
  const date = form.querySelector('select[name="date"]');
  if (!date || !date.value) {
    toast('Choose a Friday', 'Step 02 needs a date before we can hold it', 'warn');
    date?.focus();
    return false;
  }
  return true;
}

const consentErr = (message) => {
  const err = $('[data-err="consent"]');
  if (err) err.textContent = message;
};

function validateAll() {
  const results = ['name', 'email', 'studio'].map((name) => validateField(name));
  const consent = form.querySelector('[name="consent"]');
  if (!consent.checked) {
    consentErr('Tick the line so we know you have read the loan condition.');
    results.push(false);
  } else {
    consentErr('');
  }
  const dateOk = validateStep2();
  if (!results.every(Boolean) || !dateOk) {
    const firstBad = form.querySelector('[aria-invalid="true"], [name="consent"]:not(:checked)');
    firstBad?.focus();
    return false;
  }
  return true;
}

/* ----------------------------------------------------------------- submit */
const receiptCode = $('[data-receipt-code]');
const receiptList = $('[data-receipt-list]');
const receiptLine = $('[data-receipt-line]');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validateAll()) {
    toast('Check three fields', 'The form marks what needs attention', 'warn');
    return;
  }

  const mic = checked('mic')?.value || '—';
  const room = checked('room')?.value || '—';
  const date = form.querySelector('select[name="date"]')?.value || '—';
  const name = form.querySelector('[name="name"]').value.trim();
  const email = form.querySelector('[name="email"]').value.trim();
  const extras = [];
  ['baffle', 'engineer', 'loan'].forEach((key) => {
    const box = form.querySelector(`input[name="${key}"]`);
    if (box?.checked) extras.push(key === 'baffle' ? 'Baffle pair' : key === 'engineer' ? 'Engineer' : '48 h loan');
  });

  const code = 'KS-26-' + String(Math.floor(1000 + Math.random() * 8999));
  if (receiptCode) receiptCode.textContent = code;
  const roomPhrase = room.startsWith('The ') ? room.toLowerCase() : room;
  if (receiptLine) receiptLine.textContent = `${name}, we have your hour at ${roomPhrase} on ${date}. A reply follows within two working days, with the chamber plot of the ${mic}.`;
  if (receiptList) {
    receiptList.innerHTML = [
      ['Body', mic],
      ['Room', room],
      ['Friday', date],
      ['Extras', extras.length ? extras.join(' · ') : 'None'],
      ['Reply to', email],
      ['Reference', code]
    ]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join('');
  }

  form.hidden = true;
  stepper.hidden = true;
  rail.hidden = true;
  receipt.hidden = false;
  receipt.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'center' });
  toast('Request logged', `${code} · ${mic} · ${room}`);
});

/* ------------------------------------------------------------------ after */
$('[data-copy]')?.addEventListener('click', () => copyText(receiptCode?.textContent || 'KS-26'));

$('[data-again]')?.addEventListener('click', () => {
  form.reset();
  ['name', 'email', 'studio', 'notes'].forEach((n) => setError(n, ''));
  consentErr('');
  updateSummary();
  if (notes && counter) counter.textContent = '0 / 400';
  form.hidden = false;
  stepper.hidden = false;
  rail.hidden = false;
  receipt.hidden = true;
  showStep(1, false);
  scrollToForm();
});

/* --------------------------------------------------------------- accordion */
$$('.acc-btn').forEach((btn) => {
  const panel = document.getElementById(btn.getAttribute('aria-controls'));
  if (!panel) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    $$('.acc-btn').forEach((other) => {
      if (other === btn) return;
      other.setAttribute('aria-expanded', 'false');
      const p = document.getElementById(other.getAttribute('aria-controls'));
      if (p) p.hidden = true;
    });
    btn.setAttribute('aria-expanded', String(!open));
    panel.hidden = open;
  });
});

/* ------------------------------------------------------------------- boot */
updateSummary();
showStep(1, false);
