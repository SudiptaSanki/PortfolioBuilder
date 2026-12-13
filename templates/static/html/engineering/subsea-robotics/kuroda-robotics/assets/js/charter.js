/* Kuroda Robotics — charter
   3-step stepper, toggles, live estimate, validated form, accordion */

import { $, $$, REDUCED } from './site.js';
import { SITES, VESSELS, ADDONS, ACCORDION } from './data.js';

const MOB = 420000;
const fmt = (n) => `¥${n.toLocaleString('en-US')}`;
const compact = (n) => (n >= 1000000 ? `¥${(n / 1000000).toFixed(2)}M` : fmt(n));

/* --------------------------------------------------------------------------
   state
   -------------------------------------------------------------------------- */
const form = $('[data-charter-form]');
let step = 1;
const TOTAL_STEPS = 3;

const quote = {
  total: $('[data-quote-total]'),
  sub: $('[data-quote-sub]'),
  siteLabel: $('[data-quote-site-label]'),
  site: $('[data-quote-site]'),
  vessel: $('[data-quote-vessel]'),
  days: $('[data-quote-days]'),
  rate: $('[data-quote-rate]'),
  tools: $('[data-quote-tools]'),
  mob: $('[data-quote-mob]'),
  gauge: $('[data-quote-gauge]')
};

const selectedRadio = (name) => form?.querySelector(`input[name="${name}"]:checked`);

function currentQuote() {
  const siteId = selectedRadio('site')?.value;
  const vesselId = selectedRadio('vessel')?.value;
  const site = SITES.find((s) => s.id === siteId);
  const vessel = VESSELS.find((v) => v.id === vesselId);
  const days = Number($('[data-days]')?.value || 3);
  const toggles = $$('[data-toggle]').filter((b) => b.getAttribute('aria-checked') === 'true').map((b) => b.dataset.toggle);
  const toolSum = toggles.reduce((sum, id) => sum + (ADDONS.find((a) => a.id === id)?.price || 0), 0);
  const dayRate = site ? site.dayRate : 0;
  const total = dayRate * days + toolSum + MOB;

  if (quote.total) quote.total.textContent = site ? fmt(total) : '¥0';
  if (quote.sub) quote.sub.textContent = site
    ? `${days} day${days > 1 ? 's' : ''} · ${site.name.split(' ')[0]} · wait for confirmation`
    : 'Select a site to start';
  if (quote.siteLabel) quote.siteLabel.textContent = site ? 'Site' : 'Site';
  if (quote.site) quote.site.textContent = site ? site.name : '—';
  if (quote.vessel) quote.vessel.textContent = vessel ? vessel.name : '—';
  if (quote.days) quote.days.textContent = String(days);
  if (quote.rate) quote.rate.textContent = site ? `${compact(dayRate)} / day` : '—';
  if (quote.tools) quote.tools.textContent = toggles.length ? toggles.map((t) => ADDONS.find((a) => a.id === t).name).join(' + ') : 'None';
  if (quote.mob) quote.mob.textContent = fmt(MOB);
  if (quote.gauge) quote.gauge.style.width = `${Math.min(100, site ? 12 + (total / 12000000) * 88 : 4)}%`;

  return { site, vessel, days, toggles, total };
}

/* --------------------------------------------------------------------------
   stepper
   -------------------------------------------------------------------------- */
const panels = $$('[data-step]');
const tabs = $$('[data-step-tab]');

function go(n, focus = true) {
  step = Math.max(1, Math.min(TOTAL_STEPS, n));
  panels.forEach((p) => {
    const on = Number(p.dataset.step) === step;
    p.hidden = !on;
    p.classList.toggle('is-active', on);
  });
  tabs.forEach((t) => {
    const i = Number(t.dataset.stepTab);
    t.classList.toggle('is-active', i === step);
    t.classList.toggle('is-done', i < step);
    if (i === step) t.setAttribute('aria-current', 'step');
    else t.removeAttribute('aria-current');
  });
  if (focus) {
    const target = panels.find((p) => Number(p.dataset.step) === step)?.querySelector('h2');
    const stepper = $('[data-stepper]');
    if (stepper) {
      const y = stepper.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: y, behavior: REDUCED ? 'auto' : 'smooth' });
    }
    if (target) {
      target.setAttribute('tabindex', '-1');
      setTimeout(() => target.focus({ preventScroll: true }), 220);
    }
  }
}

/* --------------------------------------------------------------------------
   validation
   -------------------------------------------------------------------------- */
const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const PHONE = /^[+()\d][\d\s().-]{6,}$/;

function errEl(name) { return form.querySelector(`[data-err="${name}"]`); }

function setError(name, message) {
  const el = errEl(name);
  const field = form.querySelector(`[name="${name}"]`);
  if (el) {
    el.textContent = message || '';
    el.hidden = !message;
  }
  if (field) {
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }
  const block = form.querySelector(`[data-field="${name}"]`);
  block?.querySelectorAll('.choice').forEach((c) => c.classList.toggle('is-invalid', Boolean(message)));
  return !message;
}

function validateStep(n) {
  let ok = true;
  let firstBad = null;

  if (n === 1) {
    const site = selectedRadio('site');
    const vessel = selectedRadio('vessel');
    ok = setError('site', site ? '' : 'Choose the site you want surveyed.') && ok;
    if (!site) firstBad = firstBad || form.querySelector('input[name="site"]');
    ok = setError('vessel', vessel ? '' : 'Pick the vehicle that will fly the job.') && ok;
    if (!vessel) firstBad = firstBad || form.querySelector('input[name="vessel"]');
  }

  if (n === 3) {
    const date = $('#date');
    const company = $('#company');
    const name = $('#name');
    const email = $('#email');
    const phone = $('#phone');
    const agree = $('#agree');

    const dateVal = date.value;
    const minDate = date.min;
    const dateOk = Boolean(dateVal) && (!minDate || dateVal >= minDate);
    ok = setError('date', dateOk ? '' : 'Choose a start date on or after 2 March 2027.') && ok;
    if (!dateOk) firstBad = firstBad || date;

    ok = setError('company', company.value.trim().length >= 2 ? '' : 'Add the company or institute chartering the vehicle.') && ok;
    if (company.value.trim().length < 2) firstBad = firstBad || company;

    ok = setError('name', name.value.trim().length >= 2 ? '' : 'Add the name of the person we should reply to.') && ok;
    if (name.value.trim().length < 2) firstBad = firstBad || name;

    ok = setError('email', EMAIL.test(email.value.trim()) ? '' : 'Enter a working email address.') && ok;
    if (!EMAIL.test(email.value.trim())) firstBad = firstBad || email;

    const phoneVal = phone.value.trim();
    const phoneOk = !phoneVal || PHONE.test(phoneVal);
    ok = setError('phone', phoneOk ? '' : 'That phone number does not look complete.') && ok;
    if (!phoneOk) firstBad = firstBad || phone;

    ok = setError('agree', agree.checked ? '' : 'Please accept the terms of charter to continue.') && ok;
    if (!agree.checked) firstBad = firstBad || agree;
  }

  return { ok, firstBad };
}

function showStatus(message) {
  const el = $('[data-form-status]');
  if (!el) return;
  el.textContent = message;
}

/* clear errors as fields change */
form?.addEventListener('input', (e) => {
  const name = e.target.name;
  if (name && errEl(name)) setError(name, '');
  if (name === 'brief') {
    const count = $('[data-brief-count]');
    if (count) count.textContent = `${e.target.value.length} / 600`;
  }
  if (name === 'days') {
    const out = $('[data-days-out]');
    if (out) out.textContent = `${e.target.value} day${Number(e.target.value) > 1 ? 's' : ''}`;
    paintRange(e.target);
    currentQuote();
  }
});

form?.addEventListener('change', (e) => {
  const name = e.target.name;
  if (name && errEl(name)) setError(name, '');
  currentQuote();
});

/* intercept Enter on steps 1–2 */
form?.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const tag = e.target.tagName;
  if (tag === 'TEXTAREA' || tag === 'BUTTON') return;
  if (step < 3) {
    e.preventDefault();
    const res = validateStep(step);
    if (res.ok) go(step + 1);
    else {
      showStatus('A couple of fields need attention before the next step.');
      res.firstBad?.focus();
    }
  }
});

$$('[data-next]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const res = validateStep(step);
    if (res.ok) {
      showStatus('');
      go(step + 1);
    } else {
      showStatus('A couple of fields need attention before the next step.');
      res.firstBad?.focus();
    }
  });
});

$$('[data-back]').forEach((btn) => {
  btn.addEventListener('click', () => {
    showStatus('');
    go(step - 1);
  });
});

/* --------------------------------------------------------------------------
   toggles + range
   -------------------------------------------------------------------------- */
function paintRange(input) {
  if (!input) return;
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const p = ((Number(input.value) - min) / (max - min)) * 100;
  input.style.setProperty('--p', `${p}%`);
}

$$('[data-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-checked') !== 'true';
    btn.setAttribute('aria-checked', String(on));
    btn.closest('.toggle-row')?.classList.toggle('is-on', on);
    currentQuote();
  });
});

const days = $('[data-days]');
if (days) {
  paintRange(days);
  const out = $('[data-days-out]');
  if (out) out.textContent = `${days.value} day${Number(days.value) > 1 ? 's' : ''}`;
}

/* --------------------------------------------------------------------------
   prefill from fleet sheet
   -------------------------------------------------------------------------- */
(function prefill() {
  const params = new URLSearchParams(location.search);
  const wanted = params.get('vehicle');
  if (!wanted) return;
  const map = { 'KR-114': 'hadal', 'KR-212': 'ooyodo', 'KR-307': 'umino' };
  const value = map[wanted.toUpperCase()];
  if (!value) return;
  const radio = form?.querySelector(`input[name="vessel"][value="${value}"]`);
  if (radio) {
    radio.checked = true;
    const note = $('[data-quote-sub]');
    if (note) note.textContent = `${wanted.toUpperCase()} selected from the fleet sheet`;
  }
})();

currentQuote();

/* --------------------------------------------------------------------------
   submit
   -------------------------------------------------------------------------- */
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const s1 = validateStep(1);
  const s3 = validateStep(3);

  if (!s1.ok || !s3.ok) {
    const firstStep = !s1.ok ? 1 : 3;
    showStatus(!s1.ok ? 'Step 1 needs a site and a vehicle.' : 'Check the highlighted fields in step 3.');
    go(firstStep);
    const res = firstStep === 1 ? s1 : s3;
    setTimeout(() => res.firstBad?.focus(), 260);
    return;
  }

  showStatus('');
  const q = currentQuote();
  const ref = `KD-${String(new Date().getFullYear()).slice(2)}${String(Math.floor(1000 + Math.random() * 8999))}`;
  const dateVal = $('#date').value;
  const pretty = new Date(`${dateVal}T09:00:00`);
  const dateText = pretty.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

  const success = $('[data-success]');
  if (!success) return;

  $('[data-success-ref]').textContent = ref;
  $('[data-success-text]').textContent =
    `${$('#name').value.trim()}, the window is held for ${$('#company').value.trim()} from ${dateText}. ` +
    `A pilot and a scheduler will read the brief and reply to ${$('#email').value.trim()} within two working days. ` +
    `No money has changed hands.`;
  $('[data-success-lines]').innerHTML = `
    <div><dt>Site</dt><dd>${q.site ? q.site.name : '—'}</dd></div>
    <div><dt>Vehicle</dt><dd>${q.vessel ? q.vessel.name : '—'}</dd></div>
    <div><dt>Dive days</dt><dd>${q.days}</dd></div>
    <div><dt>Tools</dt><dd>${q.toggles.length ? q.toggles.map((t) => ADDONS.find((a) => a.id === t).name).join(' + ') : 'None'}</dd></div>
    <div><dt>Estimated total</dt><dd>${fmt(q.total)}</dd></div>
    <div><dt>Starting</dt><dd>${dateText}</dd></div>`;

  form.hidden = true;
  success.hidden = false;
  tabs.forEach((t) => { t.classList.add('is-done'); t.classList.remove('is-active'); });
  currentQuote();
  success.setAttribute('tabindex', '-1');
  success.focus({ preventScroll: true });
  const y = success.getBoundingClientRect().top + window.scrollY - 100;
  window.scrollTo({ top: Math.max(0, y), behavior: REDUCED ? 'auto' : 'smooth' });
});

$('[data-success-again]')?.addEventListener('click', () => {
  const success = $('[data-success]');
  if (success) success.hidden = true;
  if (form) {
    form.hidden = false;
    form.reset();
    $$('[data-toggle]').forEach((b) => {
      b.setAttribute('aria-checked', 'false');
      b.closest('.toggle-row')?.classList.remove('is-on');
    });
    if (days) { days.value = '3'; paintRange(days); }
    const out = $('[data-days-out]');
    if (out) out.textContent = '3 days';
    const count = $('[data-brief-count]');
    if (count) count.textContent = '0 / 600';
    $$('.err').forEach((p) => { p.hidden = true; p.textContent = ''; });
    $$('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
  }
  go(1);
  currentQuote();
});

/* --------------------------------------------------------------------------
   accordion
   -------------------------------------------------------------------------- */
const acc = $('[data-accordion]');
if (acc) {
  acc.innerHTML = ACCORDION.map((item, i) => `
    <div class="acc-item${i === 0 ? ' is-open' : ''}">
      <h3 style="margin:0">
        <button class="acc-btn" type="button" aria-expanded="${i === 0}" aria-controls="acc-p-${i}" id="acc-b-${i}">
          <span>${item.q}</span>
          <span class="acc-icon" aria-hidden="true"></span>
        </button>
      </h3>
      <div class="acc-panel" id="acc-p-${i}" role="region" aria-labelledby="acc-b-${i}">
        <div><p>${item.a}</p></div>
      </div>
    </div>`).join('');

  acc.addEventListener('click', (e) => {
    const btn = e.target.closest('.acc-btn');
    if (!btn) return;
    const item = btn.closest('.acc-item');
    const open = btn.getAttribute('aria-expanded') === 'true';
    $$('.acc-item', acc).forEach((el) => {
      const b = el.querySelector('.acc-btn');
      const isOpen = el === item && !open;
      el.classList.toggle('is-open', isOpen);
      b.setAttribute('aria-expanded', String(isOpen));
    });
  });
}

/* deep link to questions */
if (location.hash === '#questions') {
  setTimeout(() => {
    const el = $('#questions');
    if (el) el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
  }, 300);
}

export { currentQuote };
