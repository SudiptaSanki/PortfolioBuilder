/* Oakhaven & Co. — charter: fare switch, modal docket, date & party validation. */

const BOOKABLE = [
  { code: 'AT-1', name: 'Western Passage', air: 'HX-6 Vesper', seats: 16, fare: 46 },
  { code: 'AT-2', name: 'Shannon Mail', air: 'HX-2 Perdita', seats: 10, fare: 14 },
  { code: 'AT-3', name: 'Azores Passage', air: 'HX-6 Vesper', seats: 16, fare: 58 },
  { code: 'AT-4', name: 'Newfoundland Mail', air: 'HX-6 Vesper', seats: 16, fare: 39 },
  { code: 'AL-1', name: 'Bernese Shelf', air: 'HX-4 Marrow', seats: 4, fare: 17 },
  { code: 'AL-2', name: 'Dolomite Mail', air: 'HX-2 Perdita', seats: 10, fare: 18 },
  { code: 'AL-3', name: 'High Tyrol', air: 'HX-2 Perdita', seats: 10, fare: 16 },
  { code: 'AL-4', name: 'Jura Ridge', air: 'HX-4 Marrow', seats: 4, fare: 12 },
  { code: 'CN-1', name: 'Vienna Vespers', air: 'HX-6 Vesper', seats: 16, fare: 24 },
  { code: 'CN-2', name: 'Loire Valley', air: 'HX-2 Perdita', seats: 10, fare: 13 },
  { code: 'CN-3', name: 'Bay of Biscay', air: 'HX-2 Perdita', seats: 10, fare: 21 },
  { code: 'CN-4', name: 'Bavarian Lakes', air: 'HX-4 Marrow', seats: 4, fare: 15 },
  { code: 'CO-1', name: 'Wight Water', air: 'HX-4 Marrow', seats: 4, fare: 7 },
  { code: 'CO-2', name: 'Hebridean Mail', air: 'HX-4 Marrow', seats: 4, fare: 13 },
  { code: 'CO-3', name: 'Cornish Light', air: 'HX-4 Marrow', seats: 4, fare: 9 },
  { code: 'CO-4', name: 'Frisian Sands', air: 'HX-2 Perdita', seats: 10, fare: 11 }
];

/* --------------------------------------------------------------- fares */
const fareRows = Array.from(document.querySelectorAll('.fare-row'));
const fareBtns = Array.from(document.querySelectorAll('[data-fare]'));
if (fareRows.length && fareBtns.length) {
  fareBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.fare;
      fareBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      fareRows.forEach((row) => {
        row.querySelectorAll('[data-price]').forEach((cell) => {
          const on = cell.dataset.price === mode;
          cell.classList.toggle('is-dim', !on);
        });
      });
    });
  });
}

/* ---------------------------------------------------------------- modal */
const modal = document.querySelector('[data-modal]');
const form = document.querySelector('[data-form]');
const docket = document.querySelector('[data-docket]');

const addDays = (d, n) => {
  const copy = new Date(d.getTime());
  copy.setDate(copy.getDate() + n);
  return copy;
};
const iso = (d) => d.toISOString().slice(0, 10);
const today = () => {
  const n = new Date();
  return new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()));
};

if (modal && form) {
  const panel = modal.querySelector('.modal__panel');
  const select = form.querySelector('[data-route]');
  const dateInput = form.querySelector('[data-date]');
  const paxInput = form.querySelector('[data-pax]');
  const nameInput = form.querySelector('[data-name]');
  const emailInput = form.querySelector('[data-email]');
  const weather = form.querySelector('[data-weather]');
  const noteInput = form.querySelector('[data-note]');
  const airHint = form.querySelector('[data-aircraft-hint]');
  const paxHint = form.querySelector('[data-pax-hint]');
  const dateHint = form.querySelector('[data-date-hint]');
  const formError = form.querySelector('[data-form-error]');
  const estimate = form.querySelector('[data-estimate]');
  const estimateNote = form.querySelector('[data-estimate-note]');
  let lastFocus = null;

  const HINTS = {
    air: airHint ? airHint.textContent : '',
    pax: paxHint ? paxHint.textContent : '',
    date: dateHint ? dateHint.textContent : ''
  };

  /* route options */
  BOOKABLE.forEach((r) => {
    const o = document.createElement('option');
    o.value = r.code;
    o.textContent = `${r.code} · ${r.name} · ${r.air}`;
    select.appendChild(o);
  });
  const other = document.createElement('option');
  other.value = 'charter';
  other.textContent = 'Unprinted charter · quote by the hour';
  select.appendChild(other);

  if (dateInput) {
    dateInput.min = iso(addDays(today(), 3));
    dateInput.max = iso(addDays(today(), 180));
    dateInput.value = iso(addDays(today(), 6));
  }

  const current = () => BOOKABLE.find((r) => r.code === select.value) || null;

  const syncRoute = () => {
    const r = current();
    if (r) {
      if (airHint) airHint.textContent = `${r.air} · ${r.seats} seats · printed fare £${r.fare}`;
      if (paxInput) paxInput.max = String(r.seats);
      if (paxHint) paxHint.textContent = `${r.seats} seats on this airframe.`;
    } else if (select.value === 'charter') {
      if (airHint) airHint.textContent = 'Any airframe · quoted by the hour, three-hour minimum.';
      if (paxInput) paxInput.max = '16';
      if (paxHint) paxHint.textContent = 'Up to sixteen, depending on the aeroplane.';
    } else {
      if (airHint) airHint.textContent = HINTS.air;
      if (paxInput) paxInput.max = '16';
      if (paxHint) paxHint.textContent = HINTS.pax;
    }
    syncEstimate();
  };

  const syncEstimate = () => {
    if (!estimate) return;
    const r = current();
    const pax = Math.max(1, Number(paxInput?.value || 1));
    if (r) {
      estimate.textContent = `£${r.fare * pax}`;
      if (estimateNote) estimateNote.textContent = `${pax} × £${r.fare} per seat, single · luggage included`;
    } else if (select.value === 'charter') {
      estimate.textContent = 'By the hour';
      if (estimateNote) estimateNote.textContent = '£11–£28 per hour · three-hour minimum';
    } else {
      estimate.textContent = '—';
      if (estimateNote) estimateNote.textContent = 'Per seat, single · luggage included';
    }
  };

  select.addEventListener('change', syncRoute);
  paxInput?.addEventListener('input', syncEstimate);

  /* validation */
  const setError = (el, message) => {
    const field = el.closest('.field') || el.closest('.check');
    if (field) field.classList.add('has-error');
    el.setAttribute('aria-invalid', 'true');
    if (el === select && airHint) airHint.textContent = message;
    else if (el === paxInput && paxHint) paxHint.textContent = message;
    else if (el === dateInput && dateHint) dateHint.textContent = message;
  };
  const clearError = (el) => {
    const field = el.closest('.field') || el.closest('.check');
    if (field) field.classList.remove('has-error');
    el.removeAttribute('aria-invalid');
    if (el === select && airHint) airHint.textContent = HINTS.air;
    if (el === paxInput && paxHint) paxHint.textContent = HINTS.pax;
    if (el === dateInput && dateHint) dateHint.textContent = HINTS.date;
  };

  const validateDate = () => {
    const value = dateInput.value;
    if (!value) return 'Choose a departure day.';
    const picked = new Date(`${value}T12:00:00Z`);
    if (Number.isNaN(picked.getTime())) return 'That date could not be read.';
    const base = today();
    if (picked < addDays(base, 3)) return 'The desk needs three days to load a route. Choose a later day.';
    if (picked > addDays(base, 180)) return 'The card is printed 180 days ahead. Choose a nearer day.';
    if (picked.getUTCDay() === 0) return 'The field closes on Sundays. Choose Saturday or Monday.';
    return '';
  };

  const validate = () => {
    const errors = [];
    [select, dateInput, paxInput, nameInput, emailInput, weather].forEach(clearError);
    clearError(dateInput); clearError(paxInput);

    if (!select.value) { setError(select, 'Choose a printed route, or ask for an unprinted charter.'); errors.push('Choose a route.'); }

    const dMsg = validateDate();
    if (dMsg) { setError(dateInput, dMsg); errors.push(dMsg); }

    const r = current();
    const pax = Number(paxInput.value);
    if (!Number.isInteger(pax) || pax < 1) {
      setError(paxInput, 'A party is at least one person.');
      errors.push('A party is at least one person.');
    } else if (r && pax > r.seats) {
      const msg = `${r.air} seats ${r.seats}. Reduce the party or choose another route.`;
      setError(paxInput, msg);
      errors.push(msg);
    }

    if (nameInput.value.trim().length < 2) { setError(nameInput, 'A name, as it should appear on the docket.'); errors.push('Add the passenger name.'); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.value.trim())) { setError(emailInput, 'A wire address the desk can answer.'); errors.push('Add a usable email address.'); }
    if (!weather.checked) { setError(weather, 'The weather clause must be accepted.'); errors.push('Accept the weather clause.'); }

    return errors;
  };

  const openModal = () => {
    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    window.setTimeout(() => {
      (select.value ? nameInput : select).focus({ preventScroll: true });
    }, 120);
    syncRoute();
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  };

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
      if (btn.hasAttribute('data-focus-note')) window.setTimeout(() => select.focus(), 200);
    });
  });

  modal.querySelectorAll('[data-modal-close]').forEach((el) => el.addEventListener('click', closeModal));

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    const list = Array.from(panel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'))
      .filter((el) => el.offsetParent !== null);
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* submit */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const errors = validate();
    if (errors.length) {
      if (formError) {
        formError.hidden = false;
        formError.textContent = errors.length === 1 ? errors[0] : `${errors[0]} (${errors.length - 1} more to fix.)`;
      }
      const firstBad = form.querySelector('.has-error input, .has-error select, .has-error textarea');
      if (firstBad) firstBad.focus({ preventScroll: false });
      return;
    }
    if (formError) formError.hidden = true;

    const r = current();
    const pax = Number(paxInput.value);
    const when = new Date(`${dateInput.value}T12:00:00Z`);
    const dateText = when.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const ref = 'OKC-' + Date.now().toString(36).slice(-4).toUpperCase() + '-' + Math.floor(Math.random() * 9000 + 1000);

    const set = (sel, text) => { const el = docket.querySelector(sel); if (el) el.textContent = text; };
    set('[data-docket-name]', nameInput.value.trim().split(' ')[0] + ', your docket');
    set('[data-docket-route]', r ? `${r.code} · ${r.name} — ${r.air}` : 'Unprinted charter — the desk will propose an airframe');
    set('[data-docket-ref]', ref);
    set('[data-docket-date]', dateText);
    set('[data-docket-pax]', `${pax} ${pax === 1 ? 'passenger' : 'passengers'}`);
    set('[data-docket-air]', r ? `${r.air} · ${r.seats} seats` : 'To be agreed');
    set('[data-docket-fare]', r ? `£${r.fare * pax} (${pax} × £${r.fare})` : 'By the hour, quoted in writing');
    if (noteInput && noteInput.value.trim()) {
      /* keep the note in the docket's confirmation line only if short */
    }

    form.hidden = true;
    docket.hidden = false;
    panel.scrollTop = 0;
    const copyBtn = docket.querySelector('[data-copy]');
    if (copyBtn) copyBtn.focus({ preventScroll: true });
  });

  const copyBtn = docket?.querySelector('[data-copy]');
  const copied = docket?.querySelector('[data-copied]');
  copyBtn?.addEventListener('click', async () => {
    const text = Array.from(docket.querySelectorAll('.docket__rows div'))
      .map((row) => `${row.querySelector('dt').textContent}: ${row.querySelector('dd').textContent}`)
      .join('\n');
    const body = `Oakhaven & Co. — charter request\n${docket.querySelector('[data-docket-route]').textContent}\n${text}`;
    try {
      await navigator.clipboard.writeText(body);
      if (copied) { copied.hidden = false; window.setTimeout(() => { copied.hidden = true; }, 2600); }
    } catch {
      if (copied) { copied.textContent = 'Copy blocked by the browser — select the docket by hand.'; copied.hidden = false; }
    }
  });

  /* restore the form when the docket is dismissed */
  const resetView = () => {
    if (docket && !docket.hidden) {
      docket.hidden = true;
      form.hidden = false;
      form.reset();
      if (paxInput) paxInput.value = '2';
      if (dateInput) dateInput.value = iso(addDays(today(), 6));
      syncRoute();
    }
  };
  modal.querySelectorAll('[data-modal-close]').forEach((el) => el.addEventListener('click', resetView));

  /* pre-select a route from ?route=AT-1 */
  const wanted = new URLSearchParams(window.location.search).get('route');
  if (wanted) {
    const match = BOOKABLE.find((r) => r.code.toLowerCase() === wanted.toLowerCase());
    if (match) {
      select.value = match.code;
      syncRoute();
      window.setTimeout(() => {
        if (window.location.hash === '#book') openModal();
        else document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
  }

  syncRoute();
  window.OakhavenCharter = { validate, openModal, closeModal, state: { routes: BOOKABLE.length } };
}
