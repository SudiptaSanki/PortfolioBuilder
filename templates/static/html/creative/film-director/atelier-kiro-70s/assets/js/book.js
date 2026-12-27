/* ============================================================================
   ATELIER KIRO · book.js
   Fourteen-day strip, bay rates, the booking sheet (native dialog) with date
   validation, reference number and a prepared mail draft.
   ========================================================================== */
(function () {
  'use strict';

  var RATES = {
    develop: { name: 'Bay A · develop', short: 'Bay A', hour: 4000, sessions: { 2: 8000, 4: 15000, 6: 21000 } },
    print: { name: 'Bay B · print', short: 'Bay B', hour: 5500, sessions: { 2: 11000, 4: 20000, 6: 28000 } },
    master: { name: 'Bay C · master', short: 'Bay C', hour: 8000, sessions: { 2: 16000, 4: 30000, 6: 42000 } }
  };
  var INDUCTION = 3000;
  var SESSION_LABEL = {
    2: '2 hours · 10:00–12:00',
    4: '4 hours · 10:00–14:00',
    6: 'Full day · 6 hours'
  };
  var DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var DAY_SHORT = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function ymd(d) {
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }
  function atNoon(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12, 0, 0, 0);
  }
  function addDays(d, n) {
    var c = new Date(d.getTime());
    c.setDate(c.getDate() + n);
    return c;
  }
  function isClosed(d) {
    var w = d.getDay();
    return w === 0 || w === 1;
  }
  function pretty(d) {
    return DAY_NAMES[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }
  function parseDate(value) {
    if (!value) return null;
    var parts = value.split('-');
    if (parts.length !== 3) return null;
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]), 12, 0, 0, 0);
    return isNaN(d.getTime()) ? null : d;
  }
  function money(n) {
    return '¥' + n.toLocaleString('en-US');
  }

  var today = atNoon(new Date());
  var lead = 2;
  var earliest = addDays(today, lead);
  while (isClosed(earliest)) earliest = addDays(earliest, 1);
  var latest = addDays(today, 90);

  /* ----------------------------------------------------------- avail strip -- */
  (function () {
    var strip = document.querySelector('[data-avail]');
    if (!strip) return;
    var note = document.querySelector('[data-avail-note]');
    if (note) note.textContent = 'Earliest ' + DAY_SHORT[earliest.getDay()] + ' ' + earliest.getDate() + ' ' + MONTHS[earliest.getMonth()] + ' · closed Sundays and Mondays';

    for (var i = 1; i <= 14; i++) {
      var d = addDays(today, i);
      var closed = isClosed(d);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'day';
      btn.disabled = closed;
      btn.setAttribute('data-date', ymd(d));
      var label = DAY_SHORT[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
      btn.setAttribute('aria-label', pretty(d) + (closed ? ' — closed' : ' — open, book this day'));
      btn.innerHTML = '<b>' + DAY_SHORT[d.getDay()] + '</b><span>' + d.getDate() + '</span><em>' + (closed ? 'Closed' : 'Open') + '</em>';
      if (!closed && ymd(d) === ymd(earliest)) btn.classList.add('day--today');
      btn.addEventListener('click', function () {
        openBooking({ date: this.getAttribute('data-date') });
      });
      strip.appendChild(btn);
    }
  })();

  /* ---------------------------------------------------------------- dialog -- */
  var dialog = document.querySelector('[data-dialog]');
  var form = document.querySelector('[data-form]');
  if (!dialog || !form) return;

  var els = {
    date: form.querySelector('#date'),
    session: form.querySelector('#session'),
    name: form.querySelector('#name'),
    email: form.querySelector('#email'),
    qty: form.querySelector('#qty'),
    notes: form.querySelector('#notes'),
    experience: form.querySelector('#experience'),
    total: document.querySelector('[data-total]'),
    sessionPrice: document.querySelector('[data-session-price]'),
    leadLabel: document.querySelector('[data-lead-label]'),
    summary: document.querySelector('[data-errors]'),
    summaryList: document.querySelector('[data-error-list]'),
    success: document.querySelector('[data-success]'),
    foot: document.querySelector('[data-dialog-foot]'),
    ref: document.querySelector('[data-ref]'),
    refNote: document.querySelector('[data-ref-note]'),
    mailto: document.querySelector('[data-mailto]')
  };
  var lastFocus = null;
  var submittedRef = '';

  function bayValue() {
    var checked = form.querySelector('input[name="bay"]:checked');
    return checked ? checked.value : 'develop';
  }

  function total() {
    var rate = RATES[bayValue()];
    var s = parseInt(els.session.value, 10) || 2;
    return rate.sessions[s] + (els.experience.value === 'yes' ? INDUCTION : 0);
  }

  function paintTotal() {
    var rate = RATES[bayValue()];
    var s = parseInt(els.session.value, 10) || 2;
    if (els.total) els.total.textContent = money(total());
    if (els.sessionPrice) els.sessionPrice.textContent = money(rate.sessions[s]);
  }

  function setLimits() {
    if (els.date) {
      els.date.min = ymd(earliest);
      els.date.max = ymd(latest);
    }
    if (els.leadLabel) {
      els.leadLabel.textContent = 'from ' + DAY_SHORT[earliest.getDay()] + ' ' + earliest.getDate() + ' ' + MONTHS[earliest.getMonth()];
    }
  }

  /* ------------------------------------------------------------ validation -- */
  function setError(key, message) {
    var box = form.querySelector('[data-err="' + key + '"]');
    var input = form.querySelector('#' + key);
    if (box) {
      box.textContent = message || '';
      box.classList.toggle('is-on', !!message);
    }
    if (input) {
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
    return message;
  }

  function validate() {
    var errors = [];
    var dateError = '';
    var d = parseDate(els.date.value);
    if (!els.date.value) {
      dateError = 'Pick a date for the session.';
    } else if (!d) {
      dateError = 'That date does not read. Use the day picker.';
    } else if (d < earliest) {
      dateError = 'Two days of notice — the earliest date is ' + pretty(earliest) + '.';
    } else if (d > latest) {
      dateError = 'Bookings run up to 90 days ahead. Pick something before ' + pretty(latest) + '.';
    } else if (isClosed(d)) {
      dateError = 'The lab is closed on ' + DAY_NAMES[d.getDay()] + '. Pick Tuesday to Saturday.';
    }
    if (setError('date', dateError)) errors.push({ key: 'date', msg: dateError });

    var name = els.name.value.trim();
    var nameError = '';
    if (name.length < 2) nameError = 'A name for the bench card, two letters at least.';
    if (setError('name', nameError)) errors.push({ key: 'name', msg: nameError });

    var email = els.email.value.trim();
    var emailError = '';
    if (!email) emailError = 'We send the reference here.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) emailError = 'That address is missing something — check the @ and the domain.';
    if (setError('email', emailError)) errors.push({ key: 'email', msg: emailError });

    var qty = parseInt(els.qty.value, 10);
    var qtyError = '';
    if (!qty || qty < 1) qtyError = 'At least one roll or tape.';
    else if (qty > 40) qtyError = 'More than 40 needs a bulk booking — call the bench.';
    if (setError('qty', qtyError)) errors.push({ key: 'qty', msg: qtyError });

    els.summaryList.innerHTML = '';
    errors.forEach(function (e) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + e.key;
      a.textContent = e.msg;
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        var input = form.querySelector('#' + e.key);
        if (input) input.focus();
      });
      li.appendChild(a);
      els.summaryList.appendChild(li);
    });
    els.summary.classList.toggle('is-on', errors.length > 0);
    if (errors.length) {
      els.summary.focus({ preventScroll: false });
      if (window.kiroSound) window.kiroSound.click('relay');
      return false;
    }
    return true;
  }

  /* --------------------------------------------------------------- success -- */
  function reference(d) {
    var stamp = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    var n = String(100 + Math.floor(Math.random() * 900));
    return 'AK-' + stamp + '-' + n;
  }

  function showSuccess() {
    var d = parseDate(els.date.value);
    var rate = RATES[bayValue()];
    var s = parseInt(els.session.value, 10) || 2;
    submittedRef = reference(d);
    if (els.ref) els.ref.textContent = submittedRef;
    if (els.refNote) els.refNote.textContent = rate.name;
    var map = {
      'data-sum-date': pretty(d),
      'data-sum-session': SESSION_LABEL[s],
      'data-sum-name': els.name.value.trim(),
      'data-sum-qty': els.qty.value + (bayValue() === 'master' ? ' tapes' : ' rolls'),
      'data-sum-total': money(total()),
      'data-sum-reply': pretty(addDays(today, 1)) + ' by 17:00'
    };
    Object.keys(map).forEach(function (key) {
      var el = document.querySelector('[' + key + ']');
      if (el) el.textContent = map[key];
    });

    var body = [
      'Bay request ' + submittedRef,
      '',
      'Bay: ' + rate.name,
      'Date: ' + pretty(d),
      'Session: ' + SESSION_LABEL[s],
      'Rolls / tapes: ' + els.qty.value,
      'First visit: ' + (els.experience.value === 'yes' ? 'yes — induction' : 'no'),
      'Estimated total: ' + money(total()),
      '',
      'Name: ' + els.name.value.trim(),
      'Email: ' + els.email.value.trim(),
      'Notes: ' + (els.notes.value.trim() || '—')
    ].join('\n');

    if (els.mailto) {
      els.mailto.href = 'mailto:bench@atelierkiro.example?subject=' + encodeURIComponent('Bay request ' + submittedRef) + '&body=' + encodeURIComponent(body);
    }

    form.hidden = true;
    els.summary.classList.remove('is-on');
    if (els.foot) els.foot.hidden = true;
    if (els.success) els.success.hidden = false;
    if (els.ref) els.ref.focus && els.ref.focus();
    if (els.ref) {
      els.ref.setAttribute('tabindex', '-1');
      els.ref.focus();
    }
    if (window.kiroSound) window.kiroSound.click('shutter');
  }

  function resetForm() {
    form.reset();
    els.date.value = '';
    els.qty.value = '4';
    ['date', 'name', 'email', 'qty'].forEach(function (k) {
      setError(k, '');
    });
    form.hidden = false;
    els.summary.classList.remove('is-on');
    if (els.success) els.success.hidden = true;
    if (els.foot) els.foot.hidden = false;
    paintTotal();
  }

  /* ------------------------------------------------------------------ open -- */
  function openBooking(opts) {
    opts = opts || {};
    lastFocus = document.activeElement;
    resetForm();
    if (opts.bay) {
      var radio = form.querySelector('input[name="bay"][value="' + opts.bay + '"]');
      if (radio) radio.checked = true;
    }
    if (opts.date && els.date) els.date.value = opts.date;
    paintTotal();
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.body.classList.add('dialog-open');
    window.setTimeout(function () {
      if (els.date && !els.date.value) els.date.focus();
      else if (els.name) els.name.focus();
    }, 80);
  }

  function closeBooking() {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
    document.body.classList.remove('dialog-open');
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-book]'), function (btn) {
    btn.addEventListener('click', function () {
      openBooking({ bay: btn.getAttribute('data-book') });
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-dialog-close]'), function (btn) {
    btn.addEventListener('click', closeBooking);
  });
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) closeBooking();
  });
  dialog.addEventListener('close', function () {
    document.body.classList.remove('dialog-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) return;
    showSuccess();
  });

  form.addEventListener('change', function (e) {
    if (e.target.name === 'bay' || e.target.id === 'session' || e.target.id === 'experience') {
      paintTotal();
    }
  });
  form.addEventListener('input', function (e) {
    if (e.target.getAttribute('aria-invalid') === 'true') {
      setError(e.target.id, '');
    }
  });

  var again = document.querySelector('[data-again]');
  if (again) {
    again.addEventListener('click', function () {
      resetForm();
      if (els.date) els.date.focus();
    });
  }

  /* ------------------------------------------------------------------- FAQ -- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-faq-btn]'), function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq__item');
      var open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && window.kiroSound) window.kiroSound.click('relay');
    });
  });

  setLimits();
  paintTotal();
})();
