/* ==========================================================================
   NORDEN POLAR — charter desk
   stepper · validated form · support toggles · live summary · receipt
   ========================================================================== */

import { toast, $, $$ } from './site.js';

const form = $('[data-form]');
const panels = $$('[data-panel]');
const stepBtns = $$('[data-step]');
const fill = $('[data-step-fill]');
const summaryEls = {
  unit: $('[data-sum-unit]'),
  type: $('[data-sum-type]'),
  dates: $('[data-sum-dates]'),
  days: $('[data-sum-days]'),
  party: $('[data-sum-party]'),
  route: $('[data-sum-route]'),
  support: $('[data-sum-support]'),
  total: $('[data-sum-total]'),
  state: $('[data-summary-state]'),
};

const UNITS = {
  norden: { name: 'MV Norden', type: 'Polar icebreaker · 128 m · 1A Super', base: 42000, berths: 40 },
  varp: { name: 'MV Varp', type: 'Ice-class tug · 34 m · 1A', base: 12000, berths: 12 },
  skarv: { name: 'MV Skarv', type: 'Ice-class tanker · 169 m · 1A', base: 28000, berths: 24 },
  katla: { name: 'RV Katla', type: 'Research catamaran · 46 m · 1C', base: 22000, berths: 26 },
  fonn: { name: 'HV Fonn', type: 'Hovercraft · 18 m · slush', base: 4800, berths: 9 },
  krill: { name: 'AUV Krill', type: 'Autonomous survey · 6 m', base: 3200, berths: 0 },
  boreas: { name: 'ROV Boreas', type: 'Work-class ROV · 3 m', base: 5400, berths: 0 },
};
const ROUTES = {
  svalbard: 'Svalbard archipelago',
  scoresby: 'Greenland Sea',
  nwp: 'Northwest Passage',
  fjl: 'Franz Josef Land',
  kara: 'Kara Sea',
};

const el = {
  unit: $('[data-unit]'),
  start: $('[data-start]'),
  end: $('[data-end]'),
  party: $('[data-party]'),
  role: $('[data-role]'),
  route: $('[data-route]'),
  name: $('[data-name]'),
  org: $('[data-org]'),
  email: $('[data-email]'),
  phone: $('[data-phone]'),
  message: $('[data-message]'),
  consent: $('[data-consent]'),
};

let current = 1;

/* ------------------------------------------------------------------ stepper */
function setStep(n, { focus = true } = {}) {
  current = Math.min(3, Math.max(1, n));
  panels.forEach((p) => { p.hidden = Number(p.dataset.panel) !== current; });
  stepBtns.forEach((b) => {
    const num = Number(b.dataset.step);
    if (num === current) b.setAttribute('aria-current', 'step');
    else b.removeAttribute('aria-current');
    b.dataset.done = String(num < current);
  });
  if (fill) fill.style.width = `${((current - 1) / 2) * 100}%`;
  const panel = panels[current - 1];
  if (focus && panel) {
    const head = panel.querySelector('h2');
    const stepper = $('[data-stepper]');
    (stepper || panel).scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (head) {
      head.setAttribute('tabindex', '-1');
      setTimeout(() => head.focus({ preventScroll: true }), 240);
    }
  }
}

/* ------------------------------------------------------------------ validation */
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim());

function setError(key, msg) {
  const errEl = $(`[data-err-for="${key}"]`);
  if (errEl) errEl.textContent = msg || '';
  const field = $(`[data-${key}]`)?.closest('.field, .consent');
  if (field) field.classList.toggle('is-invalid', Boolean(msg));
  const input = $(`[data-${key}]`);
  if (input) {
    if (msg) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }
}

function validateStep1() {
  const errors = [];
  if (!el.unit.value) { setError('unit', 'Choose a hull or unit from the register.'); errors.push(el.unit); }
  else setError('unit', '');

  if (!el.start.value) { setError('start', 'Give an earliest departure date.'); errors.push(el.start); }
  else setError('start', '');

  if (!el.end.value) { setError('end', 'Give a latest return date.'); errors.push(el.end); }
  else if (el.start.value && el.end.value <= el.start.value) {
    setError('end', 'The return must be after departure.');
    errors.push(el.end);
  } else setError('end', '');

  const party = Number(el.party.value);
  if (!Number.isFinite(party) || party < 1) { setError('party', 'At least one person.'); errors.push(el.party); }
  else if (party > 60) { setError('party', 'Above sixty we need two hulls — tell us in the notes.'); errors.push(el.party); }
  else setError('party', '');

  return errors;
}

function validateStep3() {
  const errors = [];
  if (el.name.value.trim().length < 2) { setError('name', 'A name we can put on the reply.'); errors.push(el.name); }
  else setError('name', '');

  if (el.org.value.trim().length < 2) { setError('org', 'An institute, company or vessel name.'); errors.push(el.org); }
  else setError('org', '');

  if (!isEmail(el.email.value)) { setError('email', 'A working email address, please.'); errors.push(el.email); }
  else setError('email', '');

  if (!el.consent.checked) { errors.push(el.consent); }

  return errors;
}

const summary = $('[data-error-summary]');
function reportErrors(errors) {
  if (!errors.length) {
    summary.hidden = true;
    return false;
  }
  summary.hidden = false;
  $('[data-error-text]', summary).textContent = `${errors.length} field${errors.length > 1 ? 's need' : ' needs'} attention before we can move on.`;
  const first = errors[0];
  first.focus({ preventScroll: true });
  first.scrollIntoView({ behavior: 'smooth', block: 'center' });
  return true;
}

/* ------------------------------------------------------------------ navigation */
$$('[data-next-step]').forEach((b) => b.addEventListener('click', () => {
  const errors = current === 1 ? validateStep1() : current === 2 ? [] : validateStep3();
  if (reportErrors(errors)) return;
  setStep(current + 1);
}));
$$('[data-prev-step]').forEach((b) => b.addEventListener('click', () => setStep(current - 1)));
stepBtns.forEach((b) => b.addEventListener('click', () => {
  const target = Number(b.dataset.step);
  if (target <= current) { setStep(target); return; }
  if (current === 1) {
    const errors = validateStep1();
    if (reportErrors(errors)) return;
  }
  if (current === 2 && target === 3) { setStep(3); return; }
  setStep(target);
}));

/* party stepper */
$('[data-party-up]')?.addEventListener('click', () => {
  el.party.value = String(Math.min(60, Number(el.party.value || 1) + 1));
  el.party.dispatchEvent(new Event('input', { bubbles: true }));
});
$('[data-party-down]')?.addEventListener('click', () => {
  el.party.value = String(Math.max(1, Number(el.party.value || 1) - 1));
  el.party.dispatchEvent(new Event('input', { bubbles: true }));
});

/* ------------------------------------------------------------------ summary */
function days() {
  if (!el.start.value || !el.end.value) return 0;
  const a = new Date(el.start.value);
  const b = new Date(el.end.value);
  const d = Math.round((b - a) / 86400000);
  return d > 0 ? d : 0;
}
const fmtDate = (v) => {
  if (!v) return '—';
  const d = new Date(v);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }).toUpperCase();
};
const money = (n) => `€${n.toLocaleString('en-GB')}`;

function updateSummary() {
  const u = UNITS[el.unit.value];
  summaryEls.unit.textContent = u ? u.name : 'No hull selected';
  summaryEls.type.textContent = u ? u.type : '—';
  summaryEls.dates.textContent = el.start.value || el.end.value
    ? `${fmtDate(el.start.value)} → ${fmtDate(el.end.value)}`
    : '—';
  summaryEls.days.textContent = days() ? `${days()} days` : '—';
  summaryEls.party.textContent = `${el.party.value || 0} people`;
  summaryEls.route.textContent = ROUTES[el.route.value] || '—';

  const active = $$('[data-support][aria-checked="true"]');
  summaryEls.support.textContent = active.length
    ? active.map((b) => b.querySelector('strong').textContent).join(', ')
    : 'None';

  const base = u ? u.base : 0;
  const extras = active.reduce((sum, b) => sum + Number(b.dataset.price || 0), 0);
  summaryEls.total.textContent = money(base + extras);
  summaryEls.state.querySelector('span').textContent = u ? 'Ready' : 'Draft';
  summaryEls.state.dataset.state = u ? 'go' : 'charter';
}

['unit', 'start', 'end', 'party', 'route'].forEach((k) => {
  el[k]?.addEventListener('input', updateSummary);
  el[k]?.addEventListener('change', updateSummary);
});

/* support toggles */
$$('[data-support]').forEach((b) => {
  b.addEventListener('click', () => {
    const on = b.getAttribute('aria-checked') === 'true';
    b.setAttribute('aria-checked', String(!on));
    updateSummary();
  });
});

/* live validation as fields are corrected */
['unit', 'start', 'end', 'party'].forEach((k) => {
  el[k]?.addEventListener('change', () => {
    if (current === 1) validateStep1();
  });
});
['name', 'org', 'email'].forEach((k) => {
  el[k]?.addEventListener('blur', () => {
    if (k === 'email') {
      setError('email', el.email.value && !isEmail(el.email.value) ? 'A working email address, please.' : '');
    }
    if (current === 3) validateStep3();
  });
});
el.consent?.addEventListener('change', () => {
  const box = el.consent.closest('.consent');
  if (box) box.classList.toggle('is-invalid', !el.consent.checked);
  const e = $('[data-err-for="consent"]');
  if (e) e.textContent = '';
});

/* ------------------------------------------------------------------ submit */
const receipt = $('[data-receipt]');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const errors = [...validateStep1(), ...validateStep3()];
  const consentBox = el.consent.closest('.consent');
  if (!el.consent.checked) {
    if (consentBox) consentBox.classList.add('is-invalid');
    const ce = $('[data-err-for="consent"]');
    if (ce) ce.textContent = 'Please confirm you understand this is a request.';
  } else if (consentBox) {
    consentBox.classList.remove('is-invalid');
    const ce = $('[data-err-for="consent"]');
    if (ce) ce.textContent = '';
  }
  if (errors.length) {
    const step1Bad = validateStep1().length > 0;
    if (step1Bad) setStep(1, { focus: false });
    reportErrors(errors);
    return;
  }
  const ref = `NP-${String(1000 + Math.floor(Math.random() * 8999))}`;
  const u = UNITS[el.unit.value];
  const active = $$('[data-support][aria-checked="true"]').map((b) => b.querySelector('strong').textContent);
  const rows = [
    ['Reference', ref],
    ['Unit', u.name],
    ['Window', `${fmtDate(el.start.value)} → ${fmtDate(el.end.value)} · ${days()} days`],
    ['Party', `${el.party.value} · ${el.role.options[el.role.selectedIndex].text}`],
    ['Lane', ROUTES[el.route.value]],
    ['Support', active.length ? active.join(', ') : 'None'],
    ['Indicative', (summaryEls.total.textContent || '')],
    ['Contact', el.email.value],
  ];
  $('[data-ref]', receipt).textContent = ref;
  $('[data-receipt-rows]', receipt).innerHTML = rows
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  form.hidden = true;
  $('[data-stepper]').hidden = true;
  $('.charter-aside').hidden = true;
  const grid = $('.charter-grid');
  if (grid) grid.classList.add('is-done');
  receipt.hidden = false;
  receipt.scrollIntoView({ behavior: 'smooth', block: 'center' });
  toast({
    label: `Request ${ref}`,
    msg: `${u.name} · ${fmtDate(el.start.value)} → ${fmtDate(el.end.value)}. A named ice master replies within one working day.`,
  });
  const h = receipt.querySelector('h2');
  h.setAttribute('tabindex', '-1');
  setTimeout(() => h.focus({ preventScroll: true }), 300);
});

/* ------------------------------------------------------------------ accordion */
const accBtns = $$('.acc-btn');
accBtns.forEach((b) => {
  b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    accBtns.forEach((other) => {
      const panel = document.getElementById(other.getAttribute('aria-controls'));
      const isSame = other === b;
      const nextOpen = isSame ? !open : false;
      other.setAttribute('aria-expanded', String(nextOpen));
      if (panel) panel.hidden = !nextOpen;
    });
  });
});

/* ------------------------------------------------------------------ deep links */
const params = new URLSearchParams(location.search);
const unitParam = params.get('unit');
if (unitParam && UNITS[unitParam]) {
  el.unit.value = unitParam;
  const u = UNITS[unitParam];
  toast({ label: 'Hull pre-filled', msg: `${u.name} · ${u.type}. Set the window to hold it.`, life: 4200 });
}
const routeParam = params.get('route');
if (routeParam && ROUTES[routeParam]) el.route.value = routeParam;

/* dates: never in the past, keep the return after departure */
const today = new Date();
el.start.min = today.toISOString().slice(0, 10);
el.end.min = today.toISOString().slice(0, 10);
el.start.addEventListener('change', () => {
  if (el.start.value) {
    const d = new Date(el.start.value);
    d.setDate(d.getDate() + 1);
    el.end.min = d.toISOString().slice(0, 10);
    if (el.end.value && el.end.value < el.end.min) el.end.value = el.end.min;
  }
  updateSummary();
});

updateSummary();
setStep(1, { focus: false });

/* unload guard once the form has content */
let dirty = false;
if (form) {
  form.addEventListener('input', () => { dirty = true; });
  window.addEventListener('beforeunload', (e) => {
    if (!dirty || form.hidden) return;
    e.preventDefault();
    e.returnValue = '';
  });
}
