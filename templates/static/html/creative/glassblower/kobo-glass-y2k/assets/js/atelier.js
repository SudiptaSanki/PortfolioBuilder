/* Kobo & Glass — atelier & visits.
   The slot board, the booking dialog with real date rules (Thursday to
   Saturday, two days out, inside ten weeks, closed 29 Dec – 04 Jan) and the
   confirmation state. Nothing is sent anywhere: the form is a request. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ------------------------------------------------------------------ dates */
const DOW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SLOTS = ['10:00', '13:00', '15:30'];

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d, n) => {
  const c = new Date(d.getTime());
  c.setDate(c.getDate() + n);
  return c;
};
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const pretty = (d) => `${DOW[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`;

const today = startOfDay(new Date());
const openFloor = addDays(today, 2);
const ceiling = addDays(today, 90);

/* the atelier closes between 29 December and 4 January */
const closed = (d) => {
  const m = d.getMonth();
  const day = d.getDate();
  return (m === 11 && day >= 29) || (m === 0 && day <= 4);
};
const visitDay = (d) => [4, 5, 6].includes(d.getDay()) && !closed(d);

const nextVisits = (count) => {
  const out = [];
  let cursor = new Date(openFloor.getTime());
  let guard = 0;
  while (out.length < count && guard < 200) {
    if (visitDay(cursor)) out.push(new Date(cursor.getTime()));
    cursor = addDays(cursor, 1);
    guard += 1;
  }
  return out;
};

/* --------------------------------------------------------------- slot board */
const slotsEl = document.querySelector('[data-slots]');
const nextEl = document.querySelector('[data-next-slot]');

/* a fixed pattern of taken slots, so the board is stable between loads */
const taken = (date, slotIndex) => {
  const seed = date.getDate() * 7 + date.getMonth() * 3 + slotIndex * 5;
  return seed % 5 === 0 || (date.getDay() === 6 && slotIndex === 2);
};

let boardDays = [];

if (slotsEl) {
  boardDays = nextVisits(4);
  const rows = [];
  boardDays.forEach((day) => {
    const slotIndex = 0;
    const full = taken(day, slotIndex);
    rows.push(
      `<div class="slot-row${full ? ' is-full' : ''}">
        <b>${pretty(day)}</b>
        <span>10:00 · 13:00 · 15:30</span>
        <span class="slot-tag">${full ? 'Full' : 'Open'}</span>
      </div>`
    );
  });
  slotsEl.innerHTML = rows.join('');

  const firstOpen = boardDays.find((d) => !taken(d, 0));
  if (nextEl && firstOpen) nextEl.textContent = `${pretty(firstOpen)} · 10:00`;
}

/* ------------------------------------------------------------------- dialog */
const dialog = document.getElementById('book-dialog');
const form = document.querySelector('[data-book-form]');
const done = document.querySelector('[data-book-done]');
const dateInput = document.querySelector('[data-bk-date]');
const nameInput = document.getElementById('bk-name');
const emailInput = document.getElementById('bk-email');
const sumEl = document.querySelector('[data-book-sum]');
let lastFocus = null;

const openDialog = (day, slot) => {
  if (!dialog) return;
  lastFocus = document.activeElement;
  if (dateInput) {
    dateInput.min = iso(openFloor);
    dateInput.max = iso(ceiling);
    if (day) dateInput.value = iso(day);
  }
  if (slot) {
    const radio = form.querySelector(`[data-bk-slot][value="${slot}"]`);
    if (radio) radio.checked = true;
  }
  showForm();
  syncSummary();
  dialog.showModal();
  document.body.classList.add('is-locked');
  window.setTimeout(() => {
    const target = dateInput && !dateInput.value ? dateInput : form.querySelector('input, select, textarea');
    if (target) target.focus({ preventScroll: true });
  }, 80);
};

const closeDialog = () => {
  if (!dialog || !dialog.open) return;
  dialog.close();
};

const showForm = () => {
  form.hidden = false;
  if (done) done.hidden = true;
  clearErrors();
};

if (dialog) {
  dialog.addEventListener('close', () => {
    document.body.classList.remove('is-locked');
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeDialog();
  });
}

document.querySelectorAll('[data-open-book]').forEach((btn) => {
  btn.addEventListener('click', () => openDialog());
});
document.querySelectorAll('[data-close-book]').forEach((btn) => {
  btn.addEventListener('click', closeDialog);
});

/* a click on the slot board opens the dialog on that day */
if (slotsEl) {
  slotsEl.addEventListener('click', (e) => {
    const row = e.target.closest('.slot-row');
    if (!row || row.classList.contains('is-full')) return;
    const index = Array.from(slotsEl.children).indexOf(row);
    const day = boardDays[index];
    if (day) openDialog(day, '10:00');
  });
}

/* --------------------------------------------------------------- summaries */
const chosenDate = () => {
  if (!dateInput || !dateInput.value) return null;
  const parts = dateInput.value.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
};
const chosenSlot = () => {
  const r = form && form.querySelector('[data-bk-slot]:checked');
  return r ? r.value : '';
};

const syncSummary = () => {
  if (!sumEl) return;
  const d = chosenDate();
  const s = chosenSlot();
  if (!d && !s) {
    sumEl.textContent = 'Choose a date and a slot.';
    return;
  }
  const bits = [];
  bits.push(d ? pretty(d) : 'no date');
  bits.push(s || 'no slot');
  const party = form.querySelector('#bk-party');
  if (party) bits.push(party.value + (party.value === '1' ? ' person' : ' people'));
  sumEl.textContent = bits.join(' · ');
};

if (form) {
  form.addEventListener('change', syncSummary);
  form.addEventListener('input', syncSummary);
}

/* -------------------------------------------------------------- validation */
const setError = (target, msg) => {
  const box = document.querySelector(target);
  if (!box) return;
  if (msg) {
    box.textContent = msg;
    box.hidden = false;
  } else {
    box.hidden = true;
    box.textContent = '';
  }
};

const clearErrors = () => {
  ['[data-err-date]', '[data-err-slot]', '[data-err-name]', '[data-err-email]'].forEach((sel) => setError(sel, ''));
  [dateInput, nameInput, emailInput].forEach((el) => {
    if (el) el.setAttribute('aria-invalid', 'false');
  });
};

const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

const validate = () => {
  clearErrors();
  let ok = true;
  let firstBad = null;

  const d = chosenDate();
  if (!d) {
    setError('[data-err-date]', 'Pick a date from the calendar.');
    if (dateInput) dateInput.setAttribute('aria-invalid', 'true');
    ok = false;
    firstBad = dateInput;
  } else if (d < openFloor) {
    setError('[data-err-date]', 'Visits need two days of notice — the earliest is ' + pretty(openFloor) + '.');
    dateInput.setAttribute('aria-invalid', 'true');
    ok = false;
    firstBad = dateInput;
  } else if (d > ceiling) {
    setError('[data-err-date]', 'We only take visits ten weeks out, to ' + pretty(ceiling) + '.');
    dateInput.setAttribute('aria-invalid', 'true');
    ok = false;
    firstBad = dateInput;
  } else if (closed(d)) {
    setError('[data-err-date]', 'The atelier is closed 29 December – 4 January. Pick another week.');
    dateInput.setAttribute('aria-invalid', 'true');
    ok = false;
    firstBad = dateInput;
  } else if (![4, 5, 6].includes(d.getDay())) {
    setError('[data-err-date]', 'Visits run Thursday to Saturday. ' + pretty(d) + ' is a ' + DOW[d.getDay()] + '.');
    dateInput.setAttribute('aria-invalid', 'true');
    ok = false;
    firstBad = dateInput;
  }

  if (!chosenSlot()) {
    setError('[data-err-slot]', 'Choose 10:00, 13:00 or 15:30.');
    ok = false;
    if (!firstBad) firstBad = form.querySelector('[data-bk-slot]');
  }

  const name = nameInput ? nameInput.value.trim() : '';
  if (name.length < 2) {
    setError('[data-err-name]', 'A name we can put on the sheet.');
    if (nameInput) nameInput.setAttribute('aria-invalid', 'true');
    ok = false;
    if (!firstBad) firstBad = nameInput;
  }

  const email = emailInput ? emailInput.value.trim() : '';
  if (!validEmail(email)) {
    setError('[data-err-email]', 'A working email, so the desk can confirm.');
    if (emailInput) emailInput.setAttribute('aria-invalid', 'true');
    ok = false;
    if (!firstBad) firstBad = emailInput;
  }

  if (firstBad) {
    const box = firstBad.closest('.field') || firstBad;
    const alert = box.querySelector ? box.querySelector('[role="alert"]:not([hidden])') : null;
    if (alert) alert.textContent = alert.textContent;   /* keep the live region warm */
    firstBad.focus({ preventScroll: true });
  }
  return ok;
};

/* -------------------------------------------------------------- submission */
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      if (window.KoboGlass) window.KoboGlass.chime.ring(659.3, 0.4);
      return;
    }
    const d = chosenDate();
    const slot = chosenSlot();
    const party = form.querySelector('#bk-party').value;
    const interestSel = form.querySelector('#bk-interest');
    const interest = interestSel.options[interestSel.selectedIndex].text;
    const name = nameInput.value.trim();
    const code = `KG-${iso(d).replace(/-/g, '').slice(2)}-${String((d.getDate() * 3) % 89 + 10)}`;

    const copy = done.querySelector('[data-done-copy]');
    if (copy) copy.textContent = `${name.split(' ')[0]}, we hold ${pretty(d)} at ${slot} for one working day. The desk replies to ${emailInput.value.trim()}.`;

    const list = done.querySelector('[data-done-list]');
    if (list) {
      list.innerHTML = `
        <dt>Reference</dt><dd>${code}</dd>
        <dt>Date</dt><dd>${pretty(d)}</dd>
        <dt>Slot</dt><dd>${slot} · 90 minutes</dd>
        <dt>Party</dt><dd>${party} ${party === '1' ? 'person' : 'people'}</dd>
        <dt>Reason</dt><dd>${interest}</dd>`;
    }

    form.hidden = true;
    done.hidden = false;
    const closeBtn = done.querySelector('[data-close-book]');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
    if (window.KoboGlass) {
      window.KoboGlass.chime.ring(1318.5, 0.6);
      window.setTimeout(() => window.KoboGlass.chime.ring(1760, 0.4), 240);
    }
  });
}

const again = document.querySelector('[data-book-again]');
if (again) {
  again.addEventListener('click', () => {
    form.reset();
    clearErrors();
    syncSummary();
    showForm();
    if (dateInput) dateInput.focus({ preventScroll: true });
  });
}

/* public surface for the harness */
window.KoboAtelier = {
  rules: { openFloor, ceiling, closed, visitDay, validEmail },
  open: openDialog,
  validate,
  state: () => ({ date: dateInput ? dateInput.value : '', slot: chosenSlot() })
};

syncSummary();
