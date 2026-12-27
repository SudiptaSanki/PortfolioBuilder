/* critique.html — booking dialog with date rules, error summary, reference card */

(() => {
  'use strict';
  const doc = document;
  const dialog = doc.getElementById('critDialog');
  if (!dialog) return;

  const form = dialog.querySelector('[data-crit-form]');
  const statusEl = dialog.querySelector('[data-form-status]');
  const success = dialog.querySelector('[data-crit-success]');
  const successTitle = dialog.querySelector('[data-success-h]');
  const successDl = dialog.querySelector('[data-success-dl]');

  const FIELDS = ['name', 'email', 'date', 'slot'];
  const field = (k) => dialog.querySelector(`[data-f="${k}"]`);
  const errEl = (k) => dialog.querySelector(`[data-err="${k}"]`);

  function clearError(k) {
    const el = errEl(k), input = field(k);
    if (el) { el.hidden = true; el.textContent = ''; }
    if (input) input.removeAttribute('aria-invalid');
  }

  function showErrors(errors) {
    let first = null;
    FIELDS.forEach((k) => {
      const el = errEl(k), input = field(k);
      if (errors[k]) {
        if (el) { el.textContent = errors[k]; el.hidden = false; }
        if (input) input.setAttribute('aria-invalid', 'true');
        if (!first && input) first = input;
      } else {
        clearError(k);
      }
    });
    const keys = Object.keys(errors);
    if (keys.length) {
      statusEl.hidden = false;
      statusEl.textContent = `${keys.length} field${keys.length === 1 ? ' needs' : 's need'} attention — check the notes marked in red below.`;
      if (first) first.focus({ preventScroll: false });
      return false;
    }
    statusEl.hidden = true;
    statusEl.textContent = '';
    return true;
  }

  function validate(values) {
    const errors = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!values.name || values.name.trim().length < 2) {
      errors.name = 'Give the name we should put on the crit sheet.';
    }
    if (!values.email || !values.email.trim()) {
      errors.email = 'We need an email to send the room and time.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      errors.email = 'That email does not look complete — check for a typo.';
    }
    if (!values.date) {
      errors.date = 'Choose a weekday for the crit.';
    } else {
      const d = new Date(values.date + 'T00:00:00');
      if (isNaN(d.getTime())) {
        errors.date = 'That date is not valid. Use the date picker.';
      } else if (d < today) {
        errors.date = 'That date has passed. Pick a day from tomorrow onward.';
      } else if (d.getDay() === 0 || d.getDay() === 6) {
        errors.date = 'The crit room is closed at weekends. Choose Monday to Friday.';
      } else if ((d.getMonth() === 11 && d.getDate() >= 24) || (d.getMonth() === 0 && d.getDate() <= 3)) {
        errors.date = 'The Institute is closed for the winter recess (24 Dec – 3 Jan). Pick a date from 4 January.';
      } else {
        const max = new Date(today);
        max.setDate(max.getDate() + 84);
        if (d > max) {
          errors.date = 'Bookings open twelve weeks ahead. Choose a closer date.';
        }
      }
    }
    if (!values.slot) {
      errors.slot = 'Choose a time slot.';
    }
    return errors;
  }

  function readValues() {
    const modeEl = form.querySelector('input[name="mode"]:checked');
    return {
      name: field('name') ? field('name').value : '',
      email: field('email') ? field('email').value : '',
      pathway: field('pathway') ? field('pathway').value : '',
      mode: modeEl ? modeEl.value : 'In studio',
      date: field('date') ? field('date').value : '',
      slot: field('slot') ? field('slot').value : '',
      notes: field('notes') ? field('notes').value : ''
    };
  }

  function refFor(name, dateStr, slot) {
    const s = `${name.trim().toLowerCase()}|${dateStr}|${slot}`;
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const code = (h >>> 0).toString(36).toUpperCase().padStart(4, '0').slice(-4);
    return `JV-${dateStr.slice(2, 4)}-${code}`;
  }

  function formatDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    try {
      return new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    } catch (e) {
      return dateStr;
    }
  }

  function showSuccess(v) {
    const ref = refFor(v.name, v.date, v.slot);
    successDl.innerHTML = '';
    [
      ['Name', v.name.trim()],
      ['Critique', v.pathway],
      ['Format', v.mode],
      ['Date', formatDate(v.date)],
      ['Slot', `${v.slot} — 30-minute sheet`],
      ['Reference', ref, 'ref']
    ].forEach(([label, val, cls]) => {
      const dt = doc.createElement('dt');
      dt.textContent = label;
      const dd = doc.createElement('dd');
      dd.textContent = val;
      if (cls) dd.className = cls;
      successDl.appendChild(dt);
      successDl.appendChild(dd);
    });
    success.dataset.ref = ref;
    form.hidden = true;
    success.hidden = false;
    dialog.querySelector('.dialog__in').scrollTop = 0;
    if (successTitle) successTitle.focus({ preventScroll: true });
  }

  function showForm() {
    success.hidden = true;
    form.hidden = false;
    statusEl.hidden = true;
  }

  function resetForm() {
    form.reset();
    FIELDS.forEach(clearError);
    statusEl.hidden = true;
    statusEl.textContent = '';
  }

  function openDialog(pathway) {
    const openDrawer = doc.querySelector('[data-drawer].is-open');
    if (openDrawer) {
      const burger = doc.querySelector('[data-burger]');
      if (burger) burger.click();
    }
    if (!success.hidden) { resetForm(); showForm(); }
    if (pathway && field('pathway')) {
      const opt = Array.from(field('pathway').options).find((o) => o.value === pathway);
      if (opt) field('pathway').value = pathway;
    }
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    doc.body.style.overflow = 'hidden';
    setTimeout(() => {
      const nameEl = field('name');
      if (nameEl && form && !form.hidden) nameEl.focus({ preventScroll: true });
    }, 60);
  }

  function closeDialog() {
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
    doc.body.style.overflow = '';
  }

  /* open triggers */
  doc.querySelectorAll('[data-open-crit]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openDialog(btn.dataset.pathway || null);
    });
  });

  /* close triggers */
  dialog.querySelectorAll('[data-close-crit]').forEach((btn) => {
    btn.addEventListener('click', closeDialog);
  });
  const doneBtn = dialog.querySelector('[data-success-done]');
  if (doneBtn) doneBtn.addEventListener('click', closeDialog);
  const againBtn = dialog.querySelector('[data-success-again]');
  if (againBtn) {
    againBtn.addEventListener('click', () => {
      resetForm();
      showForm();
      const nameEl = field('name');
      if (nameEl) nameEl.focus({ preventScroll: true });
    });
  }

  /* backdrop click + native close */
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeDialog();
  });
  dialog.addEventListener('close', () => {
    doc.body.style.overflow = '';
  });

  /* live error clearing */
  FIELDS.forEach((k) => {
    const input = field(k);
    if (!input) return;
    const evt = input.tagName === 'SELECT' ? 'change' : 'input';
    input.addEventListener(evt, () => clearError(k));
  });

  /* submit */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const values = readValues();
    const errors = validate(values);
    const ok = showErrors(errors);
    if (!ok) return;
    closeErrorsAll();
    showSuccess(values);
  });

  function closeErrorsAll() {
    FIELDS.forEach(clearError);
  }

  // Escape is handled natively by <dialog>; make sure body scroll is restored
  dialog.addEventListener('cancel', () => {
    setTimeout(() => { doc.body.style.overflow = ''; }, 0);
  });

  window.VanceCrit = { open: openDialog, close: closeDialog, validate, refFor };
})();
