/* ==========================================================================
   shoot.js — booking modal, date rules, request ticket
   ========================================================================== */
(function () {
  'use strict';
  var d = document;
  var dlg = d.querySelector('[data-booking]');
  if (!dlg) return;

  var form = d.querySelector('[data-book-form]');
  var ticket = d.querySelector('[data-ticket]');
  var dateInput = d.querySelector('#bk-date');
  var dateNote = d.querySelector('[data-date-note]');
  var toast = d.querySelector('[data-toast]');
  var toastTimer = null;
  var opener = null;

  var LOCATIONS = {
    ocean: 'Ocean Beach — surf',
    third: 'Third Street Bowl — skate',
    bolinas: 'Bolinas Point — surf, long lens',
    annex: 'The Annex — studio',
    undecided: 'Not sure yet — studio to pick'
  };
  var SESSIONS = {
    half: 'Half day · $480 · 4 hrs',
    full: 'Full day · $860 · 8 hrs',
    feature: 'Zine feature · $1,400 · 2 days'
  };
  var LEAD_DAYS = 5;
  var MAX_DAYS = 180;
  var CLOSED = ['12-25', '01-01'];

  function startOfToday() {
    var n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }
  function isoDate(date) {
    var m = String(date.getMonth() + 1).padStart(2, '0');
    var day = String(date.getDate()).padStart(2, '0');
    return date.getFullYear() + '-' + m + '-' + day;
  }
  function addDays(date, n) {
    var c = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    c.setDate(c.getDate() + n);
    return c;
  }
  function parseISO(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
    var p = value.split('-').map(Number);
    var dt = new Date(p[0], p[1] - 1, p[2]);
    if (dt.getFullYear() !== p[0] || dt.getMonth() !== p[1] - 1 || dt.getDate() !== p[2]) return null;
    return dt;
  }
  function longDate(dt) {
    try {
      return dt.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) {
      return isoDate(dt);
    }
  }
  function shortDate(dt) {
    try {
      return dt.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) {
      return isoDate(dt);
    }
  }

  var minDate = addDays(startOfToday(), LEAD_DAYS);
  var maxDate = addDays(startOfToday(), MAX_DAYS);
  if (dateInput) {
    dateInput.min = isoDate(minDate);
    dateInput.max = isoDate(maxDate);
  }

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.setAttribute('data-show', 'true');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.removeAttribute('data-show'); }, 2600);
  }

  /* ---------------- validation ---------------- */
  function setError(name, msg) {
    var field = d.querySelector('[data-field="' + name + '"]');
    var err = d.querySelector('[data-err="' + name + '"]');
    if (err) err.textContent = msg || '';
    if (field) {
      if (msg) field.setAttribute('data-bad', 'true'); else field.removeAttribute('data-bad');
      var input = field.querySelector('input,select,textarea');
      if (input) {
        if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
      }
    }
  }

  function dateProblem(value) {
    var dt = parseISO(value);
    if (!dt) return 'Give us a date — the picker sets the format.';
    if (dt < minDate) return 'The studio needs at least ' + LEAD_DAYS + ' days. Try ' + shortDate(minDate) + ' or later.';
    if (dt > maxDate) return 'That is more than six months out. Ask us again closer to the date.';
    if (dt.getDay() === 1) return 'Mondays are closed — the darkroom gets the day off. Try Tuesday ' + shortDate(addDays(dt, 1)).split(' ').slice(1).join(' ') + '.';
    var key = String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
    if (CLOSED.indexOf(key) !== -1) return 'We are closed that day. Pick another and we will write back.';
    return '';
  }

  function liveNote() {
    if (!dateNote) return;
    var value = dateInput ? dateInput.value : '';
    if (!value) { dateNote.textContent = ''; dateNote.removeAttribute('data-ok'); dateNote.removeAttribute('data-bad'); return; }
    var problem = dateProblem(value);
    var dt = parseISO(value);
    dateNote.removeAttribute('data-ok');
    dateNote.removeAttribute('data-bad');
    if (problem) {
      dateNote.textContent = problem;
      dateNote.setAttribute('data-bad', 'true');
    } else {
      dateNote.textContent = shortDate(dt) + ' — the studio is open. We will check the tide.';
      dateNote.setAttribute('data-ok', 'true');
    }
  }
  if (dateInput) {
    dateInput.addEventListener('change', liveNote);
    dateInput.addEventListener('input', liveNote);
  }

  function validate() {
    var ok = true;
    var first = null;
    var name = d.querySelector('#bk-name');
    var email = d.querySelector('#bk-email');
    var loc = d.querySelector('#bk-location');

    if (!name || name.value.trim().length < 2) {
      setError('name', 'A name, so we know who to write to.');
      ok = false; first = first || name;
    } else setError('name', '');

    var ev = email ? email.value.trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ev)) {
      setError('email', 'That email does not look finished.');
      ok = false; first = first || email;
    } else setError('email', '');

    if (!loc || !loc.value) {
      setError('location', 'Pick a location, or let us choose.');
      ok = false; first = first || loc;
    } else setError('location', '');

    var dp = dateProblem(dateInput ? dateInput.value : '');
    if (dp) {
      setError('date', dp);
      ok = false; first = first || dateInput;
    } else setError('date', '');

    var sess = d.querySelector('input[name="session"]:checked');
    if (!sess) {
      setError('session', 'Pick a session length.');
      ok = false;
    } else setError('session', '');

    if (!ok && first && first.focus) first.focus();
    return ok;
  }

  /* ---------------- ticket ---------------- */
  var lastRequest = '';

  function buildRequest() {
    var name = d.querySelector('#bk-name').value.trim();
    var email = d.querySelector('#bk-email').value.trim();
    var locKey = d.querySelector('#bk-location').value;
    var dt = parseISO(dateInput.value);
    var sess = d.querySelector('input[name="session"]:checked');
    var notes = d.querySelector('#bk-notes').value.trim();
    var no = 'S&M-BK-' + isoDate(dt).slice(2).replace(/-/g, '') + '-' + Math.random().toString(36).slice(2, 4).toUpperCase();

    d.querySelector('[data-ticket-no]').textContent = no;
    d.querySelector('[data-t-name]').textContent = name;
    d.querySelector('[data-t-email]').textContent = email;
    d.querySelector('[data-t-location]').textContent = LOCATIONS[locKey] || locKey;
    d.querySelector('[data-t-date]').textContent = longDate(dt);
    d.querySelector('[data-t-session]').textContent = SESSIONS[sess ? sess.value : 'half'] || '—';
    d.querySelector('[data-t-notes]').textContent = notes || 'No notes';

    lastRequest =
      'SHOOT REQUEST — ' + no + '\n' +
      'Name: ' + name + '\n' +
      'Email: ' + email + '\n' +
      'Location: ' + (LOCATIONS[locKey] || locKey) + '\n' +
      'Date: ' + longDate(dt) + '\n' +
      'Session: ' + (SESSIONS[sess ? sess.value : 'half'] || '—') + '\n' +
      'Notes: ' + (notes || '—') + '\n' +
      'Sent from the Solis & Mar booking form.';

    var mail = d.querySelector('[data-ticket-mail]');
    if (mail) {
      mail.href = 'mailto:desk@solisandmar.example?subject=' +
        encodeURIComponent('Shoot request — ' + longDate(dt)) +
        '&body=' + encodeURIComponent(lastRequest);
    }
  }

  function showTicket() {
    buildRequest();
    if (form) form.hidden = true;
    if (ticket) ticket.setAttribute('data-on', 'true');
    var head = d.querySelector('#bk-title');
    if (head) head.textContent = 'The date looks open.';
    var first = ticket && ticket.querySelector('[data-ticket-copy]');
    if (first) first.focus();
  }

  function showForm() {
    if (ticket) ticket.removeAttribute('data-on');
    if (form) form.hidden = false;
    var head = d.querySelector('#bk-title');
    if (head) head.textContent = 'Tell us the date';
    var name = d.querySelector('#bk-name');
    if (name) name.focus();
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      showTicket();
      if (window.SMsfx) window.SMsfx();
    });
  }

  var copyBtn = d.querySelector('[data-ticket-copy]');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      window.SMcopy(lastRequest).then(function (ok) {
        showToast(ok ? 'Request copied — paste it anywhere' : 'Copy failed — select the request');
      });
    });
  }

  var editBtn = d.querySelector('[data-ticket-edit]');
  if (editBtn) editBtn.addEventListener('click', showForm);

  /* ---------------- open / close ---------------- */
  function openBooking(trigger) {
    opener = trigger || d.activeElement;
    showForm();
    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
    var loc = trigger && trigger.getAttribute('data-location');
    var sess = trigger && trigger.getAttribute('data-session');
    if (loc) {
      var sel = d.querySelector('#bk-location');
      if (sel) sel.value = loc;
    }
    if (sess) {
      var radio = d.querySelector('input[name="session"][value="' + sess + '"]');
      if (radio) radio.checked = true;
    }
    liveNote();
    window.setTimeout(function () {
      var name = d.querySelector('#bk-name');
      if (name) name.focus();
    }, 60);
  }

  function closeBooking() {
    if (dlg.open) dlg.close();
  }

  d.querySelectorAll('[data-open-booking]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openBooking(btn);
    });
  });

  d.querySelectorAll('[data-bk-close]').forEach(function (btn) {
    btn.addEventListener('click', closeBooking);
  });

  dlg.addEventListener('click', function (e) {
    if (e.target === dlg) closeBooking();
  });

  dlg.addEventListener('close', function () {
    if (opener && opener.focus) opener.focus();
  });
  dlg.addEventListener('cancel', function () {
    /* native Escape: close and return focus through the close event */
    if (opener && opener.focus) opener.focus();
  });
})();
