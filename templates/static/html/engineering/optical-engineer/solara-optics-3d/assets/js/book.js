/* Solara Optics — bookings.
   Rate basis switch, and a bench dialog with the date rules the desk actually
   applies: Tue–Sat, two working days ahead, four months out. */

const RATES = {
  half: { '03': 480, '07': 620, '09': 390 },
  full: { '03': 860, '07': 1100, '09': 700 }
};
const BAY_NAMES = {
  '03': 'Bay 03 · Collimation & shim',
  '07': 'Bay 07 · Projection & screen',
  '09': 'Bay 09 · Rehousing & mount'
};

const money = (n) => '€' + n.toLocaleString('en-GB');
const eurShort = (n) => (n >= 1000 ? '€' + (n / 1000).toFixed(n % 1000 ? 2 : 0) + 'k' : '€' + n);

/* ------------------------------------------------------------- rate switch */
const rateButtons = Array.from(document.querySelectorAll('[data-rate]'));
let basis = 'half';

const paintRates = () => {
  document.querySelectorAll('[data-price]').forEach((el) => {
    const bay = el.dataset.price;
    el.textContent = money(RATES[basis][bay]);
  });
  document.querySelectorAll('.bay__price span').forEach((el) => {
    el.textContent = basis === 'half' ? 'per half day' : 'per full day';
  });
};

rateButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    basis = btn.dataset.rate;
    rateButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    paintRates();
  });
});
paintRates();

/* -------------------------------------------------------------- date rules */
const today = new Date();
today.setHours(0, 0, 0, 0);

const isOpen = (d) => d.getDay() !== 0 && d.getDay() !== 1; /* Tue–Sat */

const addWorkingDays = (start, n) => {
  const d = new Date(start);
  let added = 0;
  while (added < n) {
    d.setDate(d.getDate() + 1);
    if (isOpen(d)) added += 1;
  }
  return d;
};

const minDate = addWorkingDays(today, 2);
const maxDate = new Date(today);
maxDate.setDate(maxDate.getDate() + 120);

const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const fmtLong = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const fmtShort = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

const fromValue = (value) => {
  if (!value) return null;
  const [y, m, d] = value.split('-').map(Number);
  if (!y || !m || !d) return null;
  const date = new Date(y, m - 1, d);
  date.setHours(0, 0, 0, 0);
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null;
  return date;
};

const validateDate = (value) => {
  const d = fromValue(value);
  if (!d) return 'Choose a date for the bench.';
  if (d < today) return 'That date has already passed.';
  if (!isOpen(d)) return 'The bench is closed on Sunday and Monday — pick a day between Tuesday and Saturday.';
  if (d < minDate) return 'Two working days\' notice, please. The first open date is ' + fmtLong(minDate) + '.';
  if (d > maxDate) return 'Bookings run up to four months ahead — ' + fmtLong(maxDate) + ' at the latest.';
  return '';
};

/* ------------------------------------------------------------------- modal */
const modal = document.querySelector('[data-modal]');
const panel = modal ? modal.querySelector('.modal__panel') : null;
const form = modal ? modal.querySelector('[data-form]') : null;
const confirmBox = modal ? modal.querySelector('[data-confirm]') : null;
const dateInput = modal ? modal.querySelector('[data-f-date]') : null;
let lastFocus = null;

const focusables = () => Array.from(panel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter((el) => el.offsetParent !== null);

const openModal = (bay) => {
  if (!modal) return;
  lastFocus = document.activeElement;
  if (dateInput) {
    dateInput.min = iso(minDate);
    dateInput.max = iso(maxDate);
  }
  const baySelect = modal.querySelector('[data-f-bay]');
  if (bay && baySelect && BAY_NAMES[bay]) baySelect.value = bay;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  const first = form && !form.hidden ? modal.querySelector('[data-f-bay]') : null;
  window.setTimeout(() => {
    (first || panel).focus({ preventScroll: true });
  }, 80);
};

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (window.location.hash === '#book') {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
};

document.querySelectorAll('[data-modal-open]').forEach((btn) => {
  btn.addEventListener('click', (event) => {
    event.preventDefault();
    openModal(btn.dataset.bay);
  });
});

modal?.querySelectorAll('[data-modal-close]').forEach((btn) => {
  btn.addEventListener('click', closeModal);
});

document.addEventListener('keydown', (event) => {
  if (!modal || !modal.classList.contains('is-open')) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    closeModal();
    return;
  }
  if (event.key !== 'Tab') return;
  const list = focusables();
  if (!list.length) return;
  const first = list[0];
  const last = list[list.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

/* -------------------------------------------------------------------- form */
const setError = (name, message) => {
  const err = modal.querySelector('[data-error-for="' + name + '"]');
  if (err) err.textContent = message;
  const field = modal.querySelector('[data-f-' + name + ']');
  if (field) field.setAttribute('aria-invalid', message ? 'true' : 'false');
};

const clearErrors = () => {
  ['date', 'name', 'email'].forEach((n) => setError(n, ''));
};

if (dateInput) {
  dateInput.addEventListener('input', () => setError('date', ''));
  const slot = document.querySelector('[data-next-slot]');
  if (slot) slot.textContent = fmtShort(minDate);
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    const data = {
      bay: modal.querySelector('[data-f-bay]').value,
      session: modal.querySelector('[data-f-session]').value,
      date: dateInput.value,
      name: modal.querySelector('[data-f-name]').value.trim(),
      production: modal.querySelector('[data-f-prod]').value.trim(),
      email: modal.querySelector('[data-f-email]').value.trim(),
      phone: modal.querySelector('[data-f-phone]').value.trim(),
      lens: modal.querySelector('[data-f-lens]').value,
      notes: modal.querySelector('[data-f-notes]').value.trim()
    };

    const errors = [];
    const dateError = validateDate(data.date);
    if (dateError) {
      setError('date', dateError);
      errors.push(dateInput);
    }
    if (data.name.length < 2) {
      setError('name', 'A name, so the technician knows who to expect.');
      errors.push(modal.querySelector('[data-f-name]'));
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
      setError('email', 'A working email — the docket goes there.');
      errors.push(modal.querySelector('[data-f-email]'));
    }

    if (errors.length) {
      errors[0].focus();
      return;
    }

    const d = fromValue(data.date);
    const sessionText = data.session === 'full'
      ? 'Full day · 08:00 — 17:00'
      : data.session === 'am' ? 'Morning · 08:00 — 12:00' : 'Afternoon · 13:00 — 17:00';
    const rate = RATES[data.session === 'full' ? 'full' : 'half'][data.bay];
    const ref = 'SOL-B' + data.bay + '-' + String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '-' + Math.random().toString(36).slice(2, 4).toUpperCase();

    modal.querySelector('[data-ref]').textContent = ref;
    modal.querySelector('[data-c-bay]').textContent = BAY_NAMES[data.bay];
    modal.querySelector('[data-c-date]').textContent = fmtLong(d);
    modal.querySelector('[data-c-session]').textContent = sessionText;
    modal.querySelector('[data-c-rate]').textContent = money(rate) + (data.session === 'full' ? ' · full day' : ' · half day');
    modal.querySelector('[data-c-lens]').textContent = data.lens === 'none' ? 'Bringing my own' : data.lens;
    modal.querySelector('[data-c-name]').textContent = data.name + (data.production ? ' · ' + data.production : '');

    form.hidden = true;
    confirmBox.hidden = false;
    panel.scrollTop = 0;
    const heading = confirmBox.querySelector('h3');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
    if (window.SolaraSite && window.SolaraSite.sound) window.SolaraSite.sound.shutter();
  });
}

modal?.querySelector('[data-confirm-close]')?.addEventListener('click', closeModal);

modal?.querySelector('[data-again]')?.addEventListener('click', () => {
  if (!form) return;
  form.reset();
  clearErrors();
  confirmBox.hidden = true;
  form.hidden = false;
  panel.scrollTop = 0;
  const bay = modal.querySelector('[data-f-bay]');
  if (bay) bay.focus({ preventScroll: true });
});

/* deep link from the nav and the footer */
if (window.location.hash === '#book') openModal('07');
window.addEventListener('hashchange', () => {
  if (window.location.hash === '#book') openModal('07');
});
