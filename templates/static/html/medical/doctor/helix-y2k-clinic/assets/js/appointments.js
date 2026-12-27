/* Helix & Co. — sittings.
   Booking rules: from tomorrow, ninety days ahead, Sundays and house
   holidays closed, Saturday afternoons off. The request opens a review
   modal and only "confirm" files it. Nothing is sent anywhere. */

const form = document.querySelector('[data-book]');
const dateEl = document.querySelector('[data-date]');
const panelEl = document.querySelector('[data-panel]');
const slotInputs = Array.from(document.querySelectorAll('[data-slot]'));
const consentEl = document.querySelector('[data-consent]');
const errFor = (key) => document.querySelector(`[data-err="${key}"]`);

const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const today = new Date();
today.setHours(0, 0, 0, 0);
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const horizon = new Date(today);
horizon.setDate(horizon.getDate() + 90);

if (dateEl) {
  dateEl.min = iso(tomorrow);
  dateEl.max = iso(horizon);
}

const CLOSED_DAYS = ['12-24', '12-25', '12-26', '01-01'];

const dateProblem = (value) => {
  if (!value) return 'Choose a date for the sitting.';
  const d = new Date(`${value}T00:00:00`);
  if (Number.isNaN(d.getTime())) return 'That date could not be read. Try the calendar.';
  if (d < tomorrow) return 'The house takes sittings from tomorrow.';
  if (d > horizon) return 'The calendar runs ninety days ahead. Choose an earlier date.';
  const md = `${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  if (CLOSED_DAYS.includes(md)) return 'The house closes 24–26 December and 1 January.';
  if (d.getDay() === 0) return 'The house rests on Sundays. Monday to Saturday.';
  return '';
};

/* ------------------------------------------------------------- slot state */
const setSlots = (value) => {
  const d = value ? new Date(`${value}T00:00:00`) : null;
  const valid = d && !Number.isNaN(d.getTime()) ? d : null;
  const saturday = valid && valid.getDay() === 6;
  const open = valid && !dateProblem(value);
  slotInputs.forEach((input) => {
    const afternoon = Number(input.value.split(':')[0]) >= 13;
    input.disabled = !open || (saturday && afternoon);
    if (input.disabled && input.checked) input.checked = false;
  });
};

/* ------------------------------------------------------------------ fees */
const priceOf = () => {
  if (!panelEl) return '—';
  const opt = panelEl.options[panelEl.selectedIndex];
  return opt ? opt.dataset.fee || '—' : '—';
};
const panelLabel = () => {
  if (!panelEl) return '—';
  const opt = panelEl.options[panelEl.selectedIndex];
  return opt ? opt.textContent.trim() : '—';
};

const paintFee = () => {
  const fee = document.querySelector('[data-fee]');
  const name = document.querySelector('[data-fee-name]');
  if (fee) fee.textContent = priceOf();
  if (name) name.textContent = panelEl && panelEl.value !== 'advice' ? `· ${panelEl.value}` : '';
};

/* -------------------------------------------------------------- validation */
const clearErrors = () => {
  document.querySelectorAll('[data-err]').forEach((el) => { el.textContent = ''; });
  document.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
};

const fail = (key, message, el) => {
  const slot = errFor(key);
  if (slot) slot.textContent = message;
  if (el) el.setAttribute('aria-invalid', 'true');
};

let firstBad = null;
const check = (key, message, el, condition) => {
  if (condition) return true;
  fail(key, message, el);
  if (!firstBad) firstBad = el;
  return false;
};

const validate = () => {
  clearErrors();
  firstBad = null;
  const name = form.querySelector('#b-name');
  const phone = form.querySelector('#b-phone');
  const email = form.querySelector('#b-email');
  const checkedSlot = slotInputs.find((i) => i.checked);

  check('name', 'The file needs a name on it.', name, name.value.trim().length >= 2);
  check('phone', 'A number the desk can call, with at least eight digits.', phone, (phone.value.match(/\d/g) || []).length >= 8);
  check('email', 'That email is missing an @ or a dot.', email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()));
  check('date', dateProblem(dateEl.value), dateEl, !dateProblem(dateEl.value));
  check('slot', 'Choose an hour for the sitting.', slotInputs[0], Boolean(checkedSlot));
  check('consent', 'Tick the box so the desk may call you.', consentEl, consentEl.checked);
  return !firstBad;
};

/* ---------------------------------------------------------------- modal */
const modal = document.querySelector('[data-modal]');
const panel = modal ? modal.querySelector('.modal__panel') : null;
const reviewView = modal ? modal.querySelector('[data-modal-view="review"]') : null;
const filedView = modal ? modal.querySelector('[data-modal-view="filed"]') : null;
const modalConsent = modal ? modal.querySelector('[data-modal-consent]') : null;
let lastFocus = null;
let pending = null;

const focusables = () => Array.from(panel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])')).filter((el) => el.offsetParent !== null);

const openModal = () => {
  lastFocus = document.activeElement;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  if (reviewView) reviewView.hidden = false;
  if (filedView) filedView.hidden = true;
  if (modalConsent) { modalConsent.checked = false; modalConsent.removeAttribute('aria-invalid'); }
  const e = errFor('modal-consent');
  if (e) e.textContent = '';
  window.setTimeout(() => { if (modalConsent) modalConsent.focus(); }, 120);
};

const closeModal = () => {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  else if (form) form.querySelector('button[type="submit"]').focus();
};

if (modal) {
  modal.querySelectorAll('[data-modal-close], [data-modal-back]').forEach((el) => el.addEventListener('click', closeModal));

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    const list = focusables();
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  const confirmBtn = modal.querySelector('[data-modal-confirm]');
  if (confirmBtn) confirmBtn.addEventListener('click', () => {
    if (!modalConsent.checked) {
      modalConsent.setAttribute('aria-invalid', 'true');
      const e = errFor('modal-consent');
      if (e) e.textContent = 'Tick the box to file the request.';
      modalConsent.focus();
      return;
    }
    const d = new Date(`${pending.date}T00:00:00`);
    const ref = `HLX-${String(d.getFullYear()).slice(2)}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${Math.floor(Math.random() * 89 + 10)}`;
    const refEl = modal.querySelector('[data-ref]');
    const copyEl = modal.querySelector('[data-filed-copy]');
    const when = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    if (refEl) refEl.textContent = ref;
    if (copyEl) copyEl.textContent = `${pending.name.split(' ')[0]}, the desk will call ${pending.phone} within one working day to confirm ${when} at ${pending.time}.`;
    if (reviewView) reviewView.hidden = true;
    if (filedView) filedView.hidden = false;
    const doneBtn = modal.querySelector('[data-modal-done]');
    if (doneBtn) window.setTimeout(() => doneBtn.focus(), 120);
    const live = document.querySelector('[data-live]');
    if (live) live.textContent = `Reservation filed. Reference ${ref}.`;
    window.HelixBooking = { lastRef: ref };
  });

  const doneBtn = modal.querySelector('[data-modal-done]');
  if (doneBtn) doneBtn.addEventListener('click', () => {
    closeModal();
    if (form) form.reset();
    paintFee();
    setSlots(dateEl.value);
    clearErrors();
    const live = document.querySelector('[data-live]');
    if (live) live.textContent = 'The request is filed. The desk calls within one working day.';
  });
}

/* ------------------------------------------------------------------ form */
if (form) {
  panelEl.addEventListener('change', () => { paintFee(); });

  dateEl.addEventListener('change', () => {
    const problem = dateProblem(dateEl.value);
    const e = errFor('date');
    if (e) e.textContent = problem;
    if (problem) dateEl.setAttribute('aria-invalid', 'true');
    else dateEl.removeAttribute('aria-invalid');
    setSlots(dateEl.value);
  });
  dateEl.addEventListener('input', () => {
    if (errFor('date').textContent) {
      const problem = dateProblem(dateEl.value);
      if (!problem) { errFor('date').textContent = ''; dateEl.removeAttribute('aria-invalid'); }
    }
    setSlots(dateEl.value);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      if (firstBad) firstBad.focus({ preventScroll: false });
      return;
    }
    const checkedSlot = slotInputs.find((i) => i.checked);
    pending = {
      name: form.querySelector('#b-name').value.trim(),
      phone: form.querySelector('#b-phone').value.trim(),
      email: form.querySelector('#b-email').value.trim(),
      date: dateEl.value,
      time: checkedSlot ? checkedSlot.value : '',
      panel: panelLabel(),
      fee: priceOf()
    };
    const d = new Date(`${pending.date}T00:00:00`);
    const set = (key, value) => {
      const el = modal.querySelector(`[data-sum="${key}"]`);
      if (el) el.textContent = value;
    };
    set('name', pending.name);
    set('contact', `${pending.phone} · ${pending.email}`);
    set('panel', pending.panel);
    set('date', d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }));
    set('time', pending.time);
    set('fee', pending.fee);
    openModal();
  });

  ['#b-name', '#b-phone', '#b-email'].forEach((sel) => {
    const el = form.querySelector(sel);
    if (el) el.addEventListener('input', () => {
      const key = sel.slice(3);
      const e = errFor(key);
      if (e && e.textContent) {
        e.textContent = '';
        el.removeAttribute('aria-invalid');
      }
    });
  });

  if (consentEl) consentEl.addEventListener('change', () => {
    const e = errFor('consent');
    if (e && e.textContent && consentEl.checked) { e.textContent = ''; consentEl.removeAttribute('aria-invalid'); }
  });

  slotInputs.forEach((input) => input.addEventListener('change', () => {
    const e = errFor('slot');
    if (e) e.textContent = '';
  }));

  paintFee();
  setSlots(dateEl.value);
}

/* ------------------------------------------------------------------- faq */
const faqButtons = Array.from(document.querySelectorAll('[data-faq]'));
faqButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    faqButtons.forEach((other) => {
      const item = other.closest('.faq__item');
      other.setAttribute('aria-expanded', 'false');
      if (item) item.classList.remove('is-open');
    });
    if (!open) {
      btn.setAttribute('aria-expanded', 'true');
      const item = btn.closest('.faq__item');
      if (item) item.classList.add('is-open');
    }
  });
});

window.HelixBooking = window.HelixBooking || {};
