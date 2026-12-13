/* Kestrel Rail — cabins: three-step booking, extras, validation, live summary. */

import { CABINS, EXTRAS } from '../data/line.js';
import { toast } from './site.js';

const state = {
  step: 1,
  cabin: 'bunk',
  extras: new Set(),
  pax: 1,
  date: '',
  route: 'KX 01',
};

const PLAN = {
  bunk: `<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="1.2">
    <rect x="6" y="8" width="108" height="64"/>
    <path d="M14 26h62M14 42h62M14 58h62" stroke-opacity=".55"/>
    <path d="M14 20h14v6H14zM14 36h14v6H14zM14 52h14v6H14z" fill="currentColor" fill-opacity=".08"/>
    <path d="M92 14v52M102 14v52M92 26h10M92 38h10M92 50h10" stroke-opacity=".7"/>
    <path d="M6 68v-8h108" stroke-opacity=".3"/>
  </svg>`,
  twin: `<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="1.2">
    <rect x="6" y="8" width="108" height="64"/>
    <rect x="14" y="26" width="38" height="38"/>
    <rect x="58" y="26" width="38" height="38"/>
    <path d="M14 32h8v6h-8zM58 32h8v6h-8z" fill="currentColor" fill-opacity=".1"/>
    <path d="M98 24h10v26H98z" stroke-opacity=".7"/>
    <path d="M6 20h108" stroke-opacity=".3"/>
    <path d="M40 64v6M70 64v6" stroke-opacity=".4"/>
  </svg>`,
  suite: `<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="1.2">
    <rect x="6" y="8" width="108" height="64"/>
    <path d="M6 24c-6 6-6 26 0 32" stroke-opacity=".8"/>
    <rect x="16" y="30" width="36" height="34"/>
    <path d="M16 36h8v6h-8z" fill="currentColor" fill-opacity=".1"/>
    <rect x="70" y="40" width="24" height="24" stroke-opacity=".8"/>
    <path d="M70 40l24 24M94 40 70 64" stroke-opacity=".35"/>
    <path d="M18 68h84" stroke-opacity=".3"/>
    <circle cx="104" cy="18" r="3" stroke-opacity=".5"/>
  </svg>`,
  pod: `<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="1.2">
    <rect x="18" y="18" width="84" height="40" rx="20"/>
    <path d="M34 20c6-4 12-6 20-6" stroke-opacity=".5"/>
    <circle cx="72" cy="36" r="9" stroke-opacity=".8"/>
    <path d="M60 58v8M18 58v8M102 58v8" stroke-opacity=".4"/>
    <path d="M28 38h28M28 44h20" stroke-opacity=".45"/>
    <path d="M102 24h10v28h-10z" stroke-opacity=".5"/>
  </svg>`,
};

const euro = (n) => `€${n.toLocaleString('en-GB')}`;

const tomorrowISO = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
};

const prettyDate = (iso) => {
  if (!iso) return '—';
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' });
};

let form, done, summaryEls, paxSelect, dateInput;

function renderCabins() {
  const wrap = document.querySelector('[data-cabins]');
  wrap.innerHTML = CABINS.map((c) => `
    <label class="cabin-opt" data-cabin="${c.id}">
      <span class="cabin-opt__plan" aria-hidden="true">${PLAN[c.plan]}</span>
      <span class="cabin-opt__body">
        <span class="cabin-opt__top">
          <span class="cabin-opt__name">${c.name}</span>
          <span class="cabin-opt__berth">${c.berth}</span>
        </span>
        <span class="cabin-opt__desc">${c.desc}</span>
        <span class="cabin-opt__inc">${c.includes.map((i) => `<span>${i}</span>`).join('')}</span>
      </span>
      <span class="cabin-opt__price"><b>${euro(c.price)}</b><span>per berth</span></span>
      <span class="cabin-opt__dot" aria-hidden="true"></span>
      <input type="radio" name="cabin" value="${c.id}" ${c.id === state.cabin ? 'checked' : ''} aria-label="${c.name}, ${euro(c.price)} per berth">
    </label>`).join('');
}

function selectedCabin() {
  return CABINS.find((c) => c.id === state.cabin) || CABINS[0];
}

function capacity() {
  return selectedCabin().id === 'pod' ? 1 : 2;
}

function updateSummary() {
  const cabin = selectedCabin();
  const extras = CABINS.length ? [...state.extras] : [];
  summaryEls.cabin.textContent = cabin.name;
  summaryEls.pax.textContent = `${state.pax} ${state.pax === 1 ? 'passenger' : 'passengers'}`;
  summaryEls.date.textContent = prettyDate(state.date);

  const map = {
    lounge: [summaryEls.rowLounge, summaryEls.lounge],
    breakfast: [summaryEls.rowBreakfast, summaryEls.breakfast],
    dining: [summaryEls.rowDining, summaryEls.dining],
  };

  Object.entries(map).forEach(([key, [row, val]]) => {
    const on = state.extras.has(key);
    row.hidden = !on;
    if (on) val.textContent = `${euro(EXTRAS.find((e) => e.id === key)?.price || 0)} × ${state.pax}`;
  });

  const extrasTotal = extras.reduce((sum, id) => sum + (EXTRAS.find((e) => e.id === id)?.price || 0), 0);
  const total = (cabin.price + extrasTotal) * state.pax;
  summaryEls.total.textContent = euro(total);

  const head = document.querySelector('.booking__head p');
  if (head) head.textContent = `${state.route} · 23:40 · platform 4`;

  // pax options
  const max = capacity();
  [...paxSelect.options].forEach((o) => { o.disabled = Number(o.value) > max; });
  if (state.pax > max) {
    state.pax = max;
    paxSelect.value = String(max);
    summaryEls.pax.textContent = `${max} passenger${max > 1 ? 's' : ''}`;
    summaryEls.total.textContent = euro((cabin.price + extrasTotal) * max);
  }
}

function setStep(n) {
  state.step = Math.min(3, Math.max(1, n));
  document.querySelectorAll('[data-step]').forEach((s) => s.classList.toggle('is-on', Number(s.dataset.step) === state.step));
  document.querySelectorAll('[data-step-i]').forEach((li) => {
    const i = Number(li.dataset.stepI);
    li.classList.toggle('is-on', i === state.step);
    li.classList.toggle('is-done', i < state.step);
  });
  const bar = document.querySelector('[data-stepper-bar]');
  if (bar) bar.style.width = `${(state.step / 3) * 100}%`;
  document.querySelector('[data-back]').hidden = state.step === 1;
  document.querySelector('[data-next]').hidden = state.step === 3;
  document.querySelector('[data-submit]').hidden = state.step !== 3;
  if (state.step === 3) setTimeout(() => document.querySelector('#f-name').focus(), 120);
}

/* --------------------------------- validate -------------------------------- */
function setInvalid(name, on) {
  const field = document.querySelector(`[data-field="${name}"]`);
  if (field) field.dataset.invalid = String(on);
}

function validate() {
  const name = document.querySelector('#f-name');
  const email = document.querySelector('#f-email');
  const date = document.querySelector('#f-date');
  const agree = document.querySelector('[data-agree]');
  let first = null;

  const checks = [
    ['name', name.value.trim().length >= 3],
    ['email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())],
    ['date', Boolean(date.value) && date.value >= tomorrowISO()],
    ['pax', Number(paxSelect.value) <= capacity()],
  ];

  checks.forEach(([key, ok]) => {
    setInvalid(key, !ok);
    if (!ok && !first) first = document.querySelector(`[data-field="${key}"] input, [data-field="${key}"] select`);
  });

  const agreeErr = document.querySelector('[data-agree-err]');
  agreeErr.classList.toggle('is-on', !agree.checked);
  if (!agree.checked && !first) first = agree;

  if (first) {
    first.focus();
    first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return false;
  }
  return true;
}

/* ---------------------------------- init ---------------------------------- */
export function initCabins() {
  form = document.querySelector('[data-form]');
  if (!form) return;
  done = document.querySelector('[data-done]');

  summaryEls = {
    cabin: document.querySelector('[data-s-cabin]'),
    pax: document.querySelector('[data-s-pax]'),
    date: document.querySelector('[data-s-date]'),
    total: document.querySelector('[data-total]'),
    rowLounge: document.querySelector('[data-s-extra-row]'),
    lounge: document.querySelector('[data-s-lounge]'),
    rowBreakfast: document.querySelector('[data-s-extra-row2]'),
    breakfast: document.querySelector('[data-s-breakfast]'),
    rowDining: document.querySelector('[data-s-extra-row3]'),
    dining: document.querySelector('[data-s-dining]'),
  };

  paxSelect = document.querySelector('#f-pax');
  dateInput = document.querySelector('#f-date');

  const hash = window.location.hash.replace('#', '');
  if (CABINS.some((c) => c.id === hash)) state.cabin = hash;

  renderCabins();
  state.date = tomorrowISO();
  dateInput.min = tomorrowISO();
  dateInput.value = state.date;

  updateSummary();
  setStep(1);

  document.querySelector('[data-cabins]').addEventListener('change', (e) => {
    const input = e.target.closest('input[name="cabin"]');
    if (!input) return;
    state.cabin = input.value;
    if (state.pax > capacity()) state.pax = capacity();
    paxSelect.value = String(state.pax);
    updateSummary();
  });

  document.querySelectorAll('[data-extra]').forEach((sw) => {
    sw.addEventListener('change', () => {
      if (sw.checked) state.extras.add(sw.dataset.extra);
      else state.extras.delete(sw.dataset.extra);
      updateSummary();
    });
  });

  paxSelect.addEventListener('change', () => {
    state.pax = Number(paxSelect.value);
    updateSummary();
  });

  dateInput.addEventListener('change', () => {
    state.date = dateInput.value;
    updateSummary();
    setInvalid('date', false);
  });

  const routeSel = document.querySelector('[data-route]');
  routeSel.addEventListener('change', () => {
    state.route = routeSel.value;
    updateSummary();
  });

  document.querySelector('[data-next]').addEventListener('click', () => setStep(state.step + 1));
  document.querySelector('[data-back]').addEventListener('click', () => setStep(state.step - 1));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      toast('Two fields need attention before the hold can be made.', { label: 'Check the form', kind: 'amber' });
      return;
    }
    const ref = `KR-${String(1000 + Math.floor(Math.random() * 8999))}`;
    document.querySelector('[data-ref]').textContent = ref;
    document.querySelector('[data-done-title]').textContent = `Cabin held for ${document.querySelector('#f-name').value.trim()}.`;
    document.querySelector('[data-done-email]').textContent = document.querySelector('#f-email').value.trim();
    document.querySelector('[data-done-cabin]').textContent = selectedCabin().name;
    document.querySelector('[data-done-total]').textContent = summaryEls.total.textContent;
    document.querySelector('[data-summary-state]').textContent = 'Held';
    document.querySelector('.stepper').hidden = true;
    form.hidden = true;
    done.hidden = false;
    document.querySelector('.summary__note').textContent = `Reference ${ref}. Held for 24 hours; nothing has been charged.`;
    toast(`Berth held · <b>${ref}</b> · ${selectedCabin().name}, ${prettyDate(state.date)}.`, { label: 'Reservation', icon: 'check' });
    done.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.querySelector('[data-again]').addEventListener('click', () => {
    document.querySelector('.stepper').hidden = false;
    form.hidden = false;
    done.hidden = true;
    document.querySelector('[data-summary-state]').textContent = 'Draft';
    document.querySelector('.summary__note').textContent = 'Fares include the berth, bedding and station taxes. No card is charged now.';
    document.querySelector('[data-agree]').checked = false;
    document.querySelector('#f-name').value = '';
    document.querySelector('#f-email').value = '';
    setInvalid('name', false); setInvalid('email', false); setInvalid('date', false); setInvalid('pax', false);
    document.querySelector('[data-agree-err]').classList.remove('is-on');
    setStep(1);
  });

  document.querySelectorAll('[data-field] input, [data-field] select').forEach((el) => {
    el.addEventListener('input', () => {
      const field = el.closest('[data-field]');
      if (field) field.dataset.invalid = 'false';
    });
  });

  // accordion
  const acc = document.querySelector('[data-acc]');
  acc.addEventListener('click', (e) => {
    const btn = e.target.closest('.acc__btn');
    if (!btn) return;
    const open = btn.getAttribute('aria-expanded') === 'true';
    acc.querySelectorAll('.acc__btn').forEach((b) => {
      b.setAttribute('aria-expanded', 'false');
      const panel = document.getElementById(b.getAttribute('aria-controls'));
      if (panel) panel.hidden = true;
    });
    if (!open) {
      btn.setAttribute('aria-expanded', 'true');
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.hidden = false;
    }
  });
}
