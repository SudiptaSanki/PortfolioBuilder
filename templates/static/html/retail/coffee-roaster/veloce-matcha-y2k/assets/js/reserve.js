/* Veloce — reserve. Seat preselect, real date rules, a generated docket.
   Nothing is sent anywhere: the reference exists only in the page. */

const dlg = document.getElementById('booking');
const form = document.querySelector('[data-book-form]');
const done = document.querySelector('[data-done]');
const SEAT = {
  bench: { name: 'Mill bench', price: 2600, per: 'person', max: 4 },
  counter: { name: 'Chrome counter', price: 1200, per: 'person', max: 6 },
  table: { name: 'Conservatory table', price: 3800, per: 'table', max: 2 }
};
const TIME_LABEL = { '11:00': '11:00 — mid-morning', '15:00': '15:00 — afternoon', '19:00': '19:00 — after dark' };

const f = {
  seat: document.querySelector('[data-f-seat]'),
  count: document.querySelector('[data-f-count]'),
  date: document.querySelector('[data-f-date]'),
  time: document.querySelector('[data-f-time]'),
  name: document.getElementById('bk-name'),
  mail: document.getElementById('bk-mail'),
  note: document.getElementById('bk-note')
};
const errEl = (k) => document.querySelector(`[data-err="${k}"]`);

/* ------------------------------------------------------------- the rules */
const iso = (d) => {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};
const addDays = (d, n) => {
  const c = new Date(d.getTime());
  c.setDate(c.getDate() + n);
  return c;
};
const LEAD = 2;
const WINDOW = 90;

const bounds = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return { min: addDays(today, LEAD), max: addDays(today, WINDOW) };
};

const isMonday = (d) => d.getDay() === 1;

const nextValid = () => {
  const { min } = bounds();
  let d = new Date(min.getTime());
  for (let i = 0; i < 10; i += 1) {
    if (!isMonday(d)) return d;
    d = addDays(d, 1);
  }
  return d;
};

const niceDate = (value) => {
  const d = new Date(value + 'T12:00:00');
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
};

/* -------------------------------------------------------------- summary */
const total = () => {
  const seat = SEAT[f.seat.value] || SEAT.bench;
  const people = +f.count.value;
  return seat.per === 'table' ? seat.price : seat.price * people;
};

const syncSeatLimits = () => {
  const seat = SEAT[f.seat.value] || SEAT.bench;
  Array.from(f.count.options).forEach((o) => {
    o.disabled = +o.value > seat.max;
  });
  if (+f.count.value > seat.max) f.count.value = String(seat.max);
  /* the conservatory table is sold as a table for two */
  if (seat.per === 'table') f.count.value = String(seat.max);
};

const syncSummary = () => {
  const seat = SEAT[f.seat.value] || SEAT.bench;
  const when = f.date.value
    ? `${niceDate(f.date.value)} · ${f.time.value}`
    : `— · ${f.time.value}`;
  document.querySelector('[data-sum-seat]').textContent = seat.name;
  document.querySelector('[data-sum-when]').textContent = when;
  document.querySelector('[data-sum-total]').textContent = '¥' + total().toLocaleString('en-US');
};

/* ------------------------------------------------------------ validation */
const clearErrors = () => {
  ['date', 'time', 'name', 'email', 'form'].forEach((k) => {
    const el = errEl(k);
    if (el) el.textContent = '';
  });
  [f.date, f.name, f.mail].forEach((el) => el.classList.remove('is-bad'));
};

const fail = (k, msg, field) => {
  const el = errEl(k);
  if (el) el.textContent = msg;
  if (field) field.classList.add('is-bad');
  return false;
};

const validate = () => {
  clearErrors();
  let ok = true;
  let firstBad = null;

  const value = f.date.value;
  if (!value) { ok = fail('date', 'Pick the day you want the seat.', f.date); firstBad = firstBad || f.date; }
  else {
    const d = new Date(value + 'T12:00:00');
    const { min, max } = bounds();
    if (Number.isNaN(d.getTime())) { ok = fail('date', 'That date cannot be read. Use the picker.', f.date); firstBad = firstBad || f.date; }
    else if (isMonday(d)) { ok = fail('date', 'Mondays are mill service — the deck is dark. Choose Tuesday to Sunday.', f.date); firstBad = firstBad || f.date; }
    else if (d < min) { ok = fail('date', 'Bookings open two days ahead. The earliest seat is ' + niceDate(iso(min)) + '.', f.date); firstBad = firstBad || f.date; }
    else if (d > max) { ok = fail('date', 'The desk takes bookings ninety days out. Try a date before ' + niceDate(iso(max)) + '.', f.date); firstBad = firstBad || f.date; }
  }

  if (!TIME_LABEL[f.time.value]) { ok = fail('time', 'Choose one of the three sittings.', f.time); firstBad = firstBad || f.time; }

  if (f.name.value.trim().length < 2) { ok = fail('name', 'The seat needs a name of at least two letters.', f.name); firstBad = firstBad || f.name; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.mail.value.trim())) {
    ok = fail('email', 'That email does not look complete — the confirmation goes there.', f.mail);
    firstBad = firstBad || f.mail;
  }

  const seat = SEAT[f.seat.value] || SEAT.bench;
  if (+f.count.value > seat.max) {
    ok = fail('form', `The ${seat.name.toLowerCase()} holds ${seat.max}.`, null);
  }

  if (!ok && firstBad) firstBad.focus();
  return ok;
};

/* ----------------------------------------------------------- the docket */
const reference = (value) => {
  const d = new Date(value + 'T12:00:00');
  const p = (n) => String(n).padStart(2, '0');
  const stamp = `${p(d.getFullYear() % 100)}${p(d.getMonth() + 1)}${p(d.getDate())}`;
  const tail = String(Math.floor(1000 + Math.random() * 9000));
  return `VLC-${stamp}-${tail}`;
};

const showDone = () => {
  const seat = SEAT[f.seat.value] || SEAT.bench;
  document.querySelector('[data-d-ref]').textContent = reference(f.date.value);
  document.querySelector('[data-d-seat]').textContent = seat.name;
  document.querySelector('[data-d-when]').textContent = `${niceDate(f.date.value)} · ${f.time.value}`;
  document.querySelector('[data-d-people]').textContent = String(f.count.value);
  document.querySelector('[data-d-total]').textContent = '¥' + total().toLocaleString('en-US');
  form.querySelector('.book__body').hidden = true;
  done.hidden = false;
  done.querySelector('.book__h').focus?.();
  if (window.VeloceSite) window.VeloceSite.sound.clink();
};

const backToForm = () => {
  done.hidden = true;
  form.querySelector('.book__body').hidden = false;
  clearErrors();
  f.name.value = '';
  f.mail.value = '';
  f.note.value = '';
  f.name.focus();
};

/* ---------------------------------------------------------------- events */
const openDialog = (seatKey) => {
  const { min, max } = bounds();
  f.date.min = iso(min);
  f.date.max = iso(max);
  if (!f.date.value) f.date.value = iso(nextValid());
  if (seatKey && SEAT[seatKey]) f.seat.value = seatKey;
  syncSeatLimits();
  syncSummary();
  backToForm();
  if (typeof dlg.showModal === 'function') dlg.showModal();
  else dlg.setAttribute('open', '');
  document.body.classList.add('is-locked');
  window.setTimeout(() => f.date.focus(), 60);
};

const closeDialog = () => {
  if (typeof dlg.close === 'function') dlg.close();
  else dlg.removeAttribute('open');
  document.body.classList.remove('is-locked');
};

document.querySelectorAll('[data-book]').forEach((btn) => {
  btn.addEventListener('click', () => openDialog(btn.dataset.book));
});

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', closeDialog);
});

if (dlg) {
  dlg.addEventListener('cancel', () => document.body.classList.remove('is-locked'));
  dlg.addEventListener('close', () => document.body.classList.remove('is-locked'));
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) closeDialog();
  });
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      if (window.VeloceSite) window.VeloceSite.sound.clink();
      return;
    }
    showDone();
  });

  [f.seat, f.count].forEach((el) => el.addEventListener('change', () => {
    syncSeatLimits();
    syncSummary();
  }));
  [f.date, f.time].forEach((el) => el.addEventListener('change', () => {
    if (f.date.value) f.date.classList.remove('is-bad');
    syncSummary();
  }));
  [f.name, f.mail].forEach((el) => el.addEventListener('input', () => el.classList.remove('is-bad')));

  const again = document.querySelector('[data-again]');
  if (again) again.addEventListener('click', backToForm);

  // deep-link: #book opens the form
  if (window.location.hash === '#book') window.setTimeout(() => openDialog('bench'), 220);
}

/* live minimum on the date field, so the picker greys out what it should */
if (f.date) {
  const { min, max } = bounds();
  f.date.min = iso(min);
  f.date.max = iso(max);
}

window.VeloceBooking = { openDialog, validate, bounds, total };
