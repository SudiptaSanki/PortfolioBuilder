/* Prof. Henrik Lindholm — QED · Office hours.
   Today highlight in the timetable + thesis advising <dialog> with date
   validation (weekday, not past, ≤ 8 weeks ahead, holiday blackout). */

const pad = (n) => String(n).padStart(2, '0');
const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/* ══════════════════════════════════════════════════════════════ 1 · TODAY */
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const now = new Date();
const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const todayIdx = now.getDay();

document.querySelectorAll('[data-day]').forEach((el) => {
  const isToday = Number(el.dataset.day) === todayIdx;
  el.classList.toggle('is-today', isToday);
  if (isToday) el.setAttribute('aria-current', 'date');
});
const todayLabel = document.querySelector('[data-today-label]');
if (todayLabel) {
  todayLabel.textContent = (todayIdx === 0 || todayIdx === 6) ? 'weekend · no hours' : `today · ${DAYS[todayIdx]}`;
}

/* ══════════════════════════════════════════════════════════════ 2 · BOOKING DIALOG */
const dialog = document.getElementById('bookDialog');

if (dialog) {
  const form = dialog.querySelector('[data-book-form]');
  const body = dialog.querySelector('[data-book-body]');
  const done = dialog.querySelector('[data-book-done]');
  const msg = dialog.querySelector('[data-book-msg]');
  const nameInput = dialog.querySelector('#bkName');
  const emailInput = dialog.querySelector('#bkEmail');
  const topicInput = dialog.querySelector('#bkTopic');
  const dateInput = dialog.querySelector('#bkDate');
  const slotInput = dialog.querySelector('#bkSlot');
  const refEl = dialog.querySelector('[data-book-ref]');
  const sumEl = dialog.querySelector('[data-book-sum]');

  const FIELDS = { name: nameInput, email: emailInput, topic: topicInput, date: dateInput, slot: slotInput };
  const MAX_DAYS = 60;                                   // eight weeks ahead
  const BLACKOUT_START = new Date(2026, 11, 24);         // 24 Dec 2026
  const BLACKOUT_END = new Date(2027, 0, 4);             // closed through 3 Jan, reopens 4 Jan

  const TOPICS = {
    'thesis-msc': 'Thesis advising · MSc',
    'thesis-bsc': 'Thesis advising · BSc',
    'course': 'Course question · PHY 201 / 214',
    'lab': 'Lab safety sign-off · Bench 07',
    'letter': 'Reference letter request',
    'other': 'Something else'
  };

  const maxDate = new Date(todayStart);
  maxDate.setDate(maxDate.getDate() + MAX_DAYS);
  dateInput.min = toISO(todayStart);
  dateInput.max = toISO(maxDate);

  let lastFocus = null;
  let lastBooking = null;

  const clearError = (key) => {
    const el = FIELDS[key];
    const err = dialog.querySelector(`[data-err-for="${el.id}"]`);
    el.removeAttribute('aria-invalid');
    if (err) { err.hidden = true; err.textContent = ''; }
  };
  const clearAllErrors = () => Object.keys(FIELDS).forEach(clearError);
  const setError = (key, text) => {
    const el = FIELDS[key];
    const err = dialog.querySelector(`[data-err-for="${el.id}"]`);
    el.setAttribute('aria-invalid', 'true');
    if (err) { err.textContent = text; err.hidden = false; }
  };

  const validate = () => {
    const errors = {};
    const name = nameInput.value.trim();
    if (name.length < 2) errors.name = 'Write your full name so I know who is coming.';
    const email = emailInput.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'That email looks incomplete — e.g. name@student.nordhavn.example';
    if (!topicInput.value) errors.topic = 'Pick what the hour is for.';
    if (!slotInput.value) errors.slot = 'Choose a time slot.';

    const raw = dateInput.value;
    if (!raw) {
      errors.date = 'Choose a date for the slot.';
    } else {
      const [y, m, d] = raw.split('-').map(Number);
      const picked = new Date(y, m - 1, d);
      if (isNaN(picked.getTime())) {
        errors.date = 'That date could not be read — pick it from the calendar.';
      } else {
        const day = picked.getDay();
        const diff = Math.round((picked - todayStart) / 86400000);
        if (diff < 0) {
          errors.date = 'That date has already passed. Choose today or a later weekday.';
        } else if (day === 0 || day === 6) {
          errors.date = 'Advising runs on weekdays — Saturday and Sunday are for the bench only.';
        } else if (diff > MAX_DAYS) {
          errors.date = `Bookings open eight weeks ahead — choose a date on or before ${maxDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}.`;
        } else if (picked >= BLACKOUT_START && picked < BLACKOUT_END) {
          errors.date = 'The department is closed 24 December – 3 January for the holiday. Choose a date from 4 January.';
        }
      }
    }
    return errors;
  };

  const resetForm = () => {
    form.reset();
    clearAllErrors();
    body.hidden = false;
    done.hidden = true;
    if (msg) { msg.hidden = true; msg.textContent = ''; }
  };

  const openDialog = () => {
    lastFocus = document.activeElement;
    resetForm();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    document.body.classList.add('is-locked');
    window.setTimeout(() => nameInput.focus(), 60);
  };

  const closeDialog = () => {
    if (typeof dialog.close === 'function') dialog.close();
    else {
      dialog.removeAttribute('open');
      document.body.classList.remove('is-locked');
    }
  };

  document.querySelectorAll('[data-open-dialog], [data-open-dialog-top]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openDialog();
    });
  });

  dialog.querySelectorAll('[data-close-dialog]').forEach((b) => b.addEventListener('click', closeDialog));

  dialog.addEventListener('close', () => {
    document.body.classList.remove('is-locked');
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  });

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeDialog();          // backdrop click
  });

  dialog.querySelector('[data-book-again]')?.addEventListener('click', () => {
    resetForm();
    nameInput.focus();
  });

  Object.keys(FIELDS).forEach((key) => {
    const el = FIELDS[key];
    el.addEventListener('input', () => clearError(key));
    el.addEventListener('change', () => clearError(key));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearAllErrors();
    if (msg) { msg.hidden = true; msg.textContent = ''; }
    const errors = validate();
    const keys = Object.keys(errors);
    if (keys.length) {
      keys.forEach((k) => setError(k, errors[k]));
      if (msg) {
        msg.textContent = `Nothing sent yet — fix the ${keys.length} field${keys.length > 1 ? 's' : ''} marked in amber.`;
        msg.hidden = false;
      }
      FIELDS[keys[0]].focus();
      return;
    }

    const raw = dateInput.value;
    const [y, m, d] = raw.split('-').map(Number);
    const picked = new Date(y, m - 1, d);
    const dateText = picked.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const mode = form.querySelector('input[name="mode"]:checked')?.value === 'video' ? 'Video link' : 'In person · Room C-412';
    const topic = TOPICS[topicInput.value] || topicInput.value;
    const seed = raw.replace(/-/g, '') + slotInput.value.replace(':', '');
    let hash = 7;
    for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) % 1679616;
    const ref = `QED-${hash.toString(36).toUpperCase().padStart(4, '0')}`;

    if (refEl) refEl.textContent = ref;
    if (sumEl) {
      sumEl.innerHTML = `<b>${topic}</b> with Prof. H. Lindholm — <b>${dateText}</b> at <b>${slotInput.value}</b>, ${mode}. Your reference is <b>${ref}</b>.`;
    }
    body.hidden = true;
    done.hidden = false;
    lastBooking = { ref, date: raw, slot: slotInput.value, topic: topicInput.value, mode, name: nameInput.value.trim() };
    if (window.LindholmSound && window.LindholmSound.running) window.LindholmSound.tick(0.4);
    const okBtn = done.querySelector('[data-close-dialog]');
    if (okBtn) okBtn.focus();
  });

  window.LindholmBooking = {
    today: toISO(todayStart),
    open: openDialog,
    close: closeDialog,
    validate,
    last: () => lastBooking
  };
}
