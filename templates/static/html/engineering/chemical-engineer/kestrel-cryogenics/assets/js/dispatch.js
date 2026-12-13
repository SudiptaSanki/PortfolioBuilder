/* ==========================================================================
   KESTREL CRYOGENICS — dispatch behaviour
   three-step form · validation · live summary · switches · accordion · receipt
   ========================================================================== */

import { $, $$, toast, audio } from './site.js';

const form = $('[data-form]');
const panels = $$('[data-step-panel]');
const stepItems = $$('[data-step-item]');
const errorBanner = $('[data-form-error]');
const errorList = $('[data-error-list]');
const railBadge = $('[data-rail-badge]');
const railTotal = $('[data-rail-total]');
const railTotalSub = $('[data-rail-total-sub]');
const railScope = $('[data-rail-scope]');
const railUnits = $('[data-rail-units]');
const railProduct = $('[data-rail-product]');
const railSite = $('[data-rail-site]');
const railDate = $('[data-rail-date]');
const railLead = $('[data-rail-lead]');
const railOptions = $('[data-rail-options]');
const railStepEl = $('[data-rail-step]');
const railBar = $('[data-rail-bar]');

const SCOPE_LABEL = {
  'cold-train': 'Cold-train package',
  vessel: 'Vacuum vessel',
  manifold: 'Manifold & battery',
  commission: 'Cool-down & commissioning',
  spares: 'Spares & field service',
};
const SCOPE_BASE = {
  'cold-train': 96000,
  vessel: 52000,
  manifold: 38000,
  commission: 18000,
  spares: 4200,
};
const CAP_FACTOR = { 10: 0.58, 42: 1, 120: 1.72, 200: 2.35 };
const PRODUCT_LABEL = { lng: 'LNG', n2: 'Nitrogen', ar: 'Argon' };

let step = 1;
let submitted = false;

/* ------------------------------------------------------------------ helpers */
const fieldWrap = (el) => el.closest('.field');
const setInvalid = (el, on) => {
  const wrap = fieldWrap(el);
  if (wrap) wrap.dataset.invalid = on ? 'true' : 'false';
};
const money = (n) => '€ ' + new Intl.NumberFormat('en-GB').format(Math.round(n / 100) * 100);

function goTo(next) {
  step = Math.min(3, Math.max(1, next));
  panels.forEach((p) => { p.hidden = Number(p.dataset.stepPanel) !== step; });
  stepItems.forEach((item) => {
    const n = Number(item.dataset.stepItem);
    item.classList.toggle('is-current', n === step);
    item.classList.toggle('is-done', n < step);
  });
  if (railStepEl) railStepEl.textContent = `Step ${step} of 3`;
  if (railBar) railBar.style.width = `${(step / 3) * 100}%`;
  errorBanner.hidden = true;
  const main = document.querySelector('.dispatch-main');
  const y = main.getBoundingClientRect().top + window.scrollY - 92;
  if (window.scrollY > y + 40) window.scrollTo({ top: y, behavior: 'smooth' });
}

/* ------------------------------------------------------------------ validation */
function validateStep(n, silent = false) {
  const errors = [];
  const panel = panels.find((p) => Number(p.dataset.stepPanel) === n);
  if (!panel) return true;

  $$('[data-required]', panel).forEach((el) => {
    const wrap = fieldWrap(el);
    let ok = true;
    let label = '';

    if (el.type === 'checkbox') {
      ok = el.checked;
      label = wrap?.querySelector('.check span')?.textContent.trim().slice(0, 60) || 'Confirmation';
    } else {
      const val = (el.value || '').trim();
      ok = val.length > 0;
      label = wrap?.querySelector('label')?.textContent.trim().replace(/\s+/g, ' ') || el.name;

      if (ok && el.id === 'units') {
        const num = Number(el.value);
        ok = Number.isFinite(num) && num >= 1 && num <= 12;
      }
      if (ok && el.id === 'email') {
        ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
      }
      if (ok && el.id === 'onsite') {
        const d = new Date(el.value + 'T00:00:00');
        ok = !Number.isNaN(d.getTime()) && d >= new Date('2027-01-01T00:00:00');
      }
      if (ok && el.id === 'city') ok = val.length >= 2;
      if (el.id === 'service' && !ok) label = 'Scope of supply';
    }

    if (!silent) setInvalid(el, !ok);
    if (!ok) errors.push(label || el.name);
  });

  if (errors.length && !silent) {
    errorBanner.hidden = false;
    errorList.innerHTML = errors.map((e) => `<li>${e}</li>`).join('');
    const first = panel.querySelector('[data-invalid="true"] [data-required], [data-invalid="true"] input, [data-invalid="true"] select');
    (first || panel.querySelector('[data-invalid="true"]'))?.focus?.();
  } else if (!silent) {
    errorBanner.hidden = true;
  }
  return errors.length === 0;
}

/* live clearing of the error when the user fixes a field */
if (form) {
  form.addEventListener('input', (e) => {
    const el = e.target;
    if (!el.matches('[data-required], #units, #email, #onsite, #city')) return;
    if (el.type === 'checkbox' ? el.checked : el.value.trim()) setInvalid(el, false);
  });
}

/* ------------------------------------------------------------------ summary */
function readSummary() {
  const service = form?.service?.value || '';
  const units = Math.min(12, Math.max(1, Number(form?.units?.value || 1)));
  const capacity = form?.capacity?.value || '42';
  const product = form?.product?.value || 'lng';
  const country = form?.country?.value || '';
  const city = (form?.city?.value || '').trim();
  const onsite = form?.onsite?.value || '';
  const options = $$('[data-opt]').filter((c) => c.checked).map((c) => ({
    label: c.dataset.opt,
    price: Number(c.dataset.price || 0),
  }));
  const expedite = options.some((o) => o.label === 'Expedited slot');

  let total = service ? (SCOPE_BASE[service] || SCOPE_BASE['cold-train']) * (CAP_FACTOR[capacity] || 1) : 0;
  total *= 1 + (units - 1) * 0.82;
  total += options.reduce((a, o) => a + o.price, 0);

  const lead = service === 'cold-train' || service === 'vessel'
    ? (expedite ? 24 : 30)
    : (expedite ? 14 : 20);

  if (railScope) railScope.textContent = SCOPE_LABEL[service] || 'Not chosen';
  if (railUnits) railUnits.textContent = `${units} × ${capacity} m³`;
  if (railProduct) railProduct.textContent = PRODUCT_LABEL[product] || 'LNG';
  if (railSite) railSite.textContent = city ? `${city}${country ? ', ' + country : ''}` : 'not set';
  if (railDate) railDate.textContent = onsite ? formatDate(onsite) : 'not set';
  if (railLead) railLead.innerHTML = `${lead}&nbsp;weeks`;
  if (railTotal) {
    const next = service ? money(total) : '—';
    if (railTotal.textContent !== next) {
      railTotal.textContent = next;
      railTotal.classList.remove('is-bump');
      void railTotal.offsetWidth;
      railTotal.classList.add('is-bump');
    }
  }
  if (railTotalSub) railTotalSub.textContent = service
    ? `± 12 % · ex works Rotterdam · ${units} unit${units === 1 ? '' : 's'}`
    : 'Choose a scope to price it';
  if (railOptions) {
    railOptions.innerHTML = options.length
      ? options.map((o) => `<li>${o.label}<span>+ ${money(o.price)}</span></li>`).join('')
      : '<li class="rail-empty">None selected</li>';
  }
  return { service, units, capacity, product, country, city, onsite, options, total, lead };
}

function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

if (form) {
  ['input', 'change'].forEach((ev) => form.addEventListener(ev, readSummary));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    for (const n of [1, 2, 3]) {
      if (!validateStep(n, true)) { goTo(n); validateStep(n); return; }
    }
    send();
  });
}

$$('[data-next]').forEach((btn) => btn.addEventListener('click', () => {
  if (!validateStep(step)) { audio.beep(320, 0.09); return; }
  audio.valve();
  goTo(step + 1);
}));
$$('[data-back]').forEach((btn) => btn.addEventListener('click', () => {
  errorBanner.hidden = true;
  goTo(step - 1);
}));

/* ------------------------------------------------------------------ send */
function send() {
  const s = readSummary();
  const now = new Date();
  const ref = `KC-${now.getFullYear()}-${String(Math.floor(1000 + Math.random() * 8999))}`;
  submitted = true;

  if (railBadge) { railBadge.textContent = 'In review'; railBadge.className = 'badge badge--amber'; }
  if (railTotalSub) railTotalSub.textContent = 'Held for engineer review';

  const receipt = $('[data-receipt]');
  const list = $('[data-receipt-list]');
  const refEl = $('[data-receipt-ref]');
  const dateEl = $('[data-receipt-date]');
  const formEl = $('[data-form]');

  if (refEl) refEl.textContent = ref;
  if (dateEl) dateEl.textContent = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' · ' + now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  if (list) {
    list.innerHTML = [
      ['Scope', SCOPE_LABEL[s.service] || '—'],
      ['Units', `${s.units} × ${s.capacity} m³ · ${PRODUCT_LABEL[s.product]}`],
      ['Site', `${s.city || '—'}${s.country ? ', ' + s.country : ''}`],
      ['On site', s.onsite ? formatDate(s.onsite) : '—'],
      ['Options', s.options.length ? s.options.map((o) => o.label).join(', ') : 'None'],
      ['Lead time', `${s.lead} weeks`],
      ['Indicative range', s.service ? money(s.total) : '—'],
    ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  }

  panels.forEach((p) => { p.hidden = true; });
  stepItems.forEach((item) => item.classList.add('is-done'));
  if (formEl) formEl.hidden = true;
  receipt.hidden = false;
  window.scrollTo({ top: Math.max(0, receipt.getBoundingClientRect().top + window.scrollY - 100), behavior: 'smooth' });
  audio.valve();
  toast({
    label: 'Dispatch recorded',
    msg: `Reference ${ref}. A named engineer replies within two working days — nothing is ordered.`,
    tone: 'cyan',
    life: 7000,
  });
}

/* copy reference */
const copyBtn = $('[data-copy-ref]');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const ref = $('[data-receipt-ref]')?.textContent || '';
    try {
      await navigator.clipboard.writeText(ref);
      copyBtn.textContent = 'Copied';
      setTimeout(() => { copyBtn.textContent = 'Copy reference'; }, 2200);
    } catch {
      toast({ label: 'Copy', msg: `Reference ${ref} — select it above if the clipboard is blocked.`, tone: 'amber' });
    }
  });
}

/* restart */
const restart = $('[data-restart]');
if (restart) {
  restart.addEventListener('click', () => {
    const receipt = $('[data-receipt]');
    const formEl = $('[data-form]');
    formEl.reset();
    formEl.hidden = false;
    receipt.hidden = true;
    submitted = false;
    $$('[data-invalid]').forEach((el) => { el.dataset.invalid = 'false'; });
    if (railBadge) { railBadge.textContent = 'Draft'; railBadge.className = 'badge'; }
    goTo(1);
    readSummary();
    formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

/* ------------------------------------------------------------------ accordion */
const triggers = $$('.acc-trigger');
triggers.forEach((btn) => {
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    triggers.forEach((other) => {
      const panel = document.getElementById(other.getAttribute('aria-controls'));
      const isSelf = other === btn;
      other.setAttribute('aria-expanded', String(!open && isSelf));
      if (panel) panel.dataset.open = String(!open && isSelf);
    });
    audio.beep(open ? 520 : 700, 0.05);
  });
});

/* ------------------------------------------------------------------ boot */
readSummary();
goTo(1);
