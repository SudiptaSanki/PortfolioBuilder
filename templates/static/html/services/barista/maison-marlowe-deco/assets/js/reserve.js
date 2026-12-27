/* Maison Marlowe — reservations
   date validation · confirmation modal · FAQ accordion */

(function () {
  'use strict';

  var form = document.getElementById('booking');
  var arrival = document.getElementById('arrival');
  var departure = document.getElementById('departure');
  var guests = document.getElementById('guests');
  var suite = document.getElementById('suite');
  var nameField = document.getElementById('name');
  var emailField = document.getElementById('email');
  var status = document.getElementById('form-status');
  var submitBtn = document.getElementById('submit-btn');

  var modal = document.getElementById('modal');
  var modalClose = document.getElementById('modal-close');
  var modalDone = document.getElementById('modal-done');
  var lastFocus = null;

  var NAMES = {
    '101': 'Suite 101 · La Marée',
    '108': 'Suite 108 · Fern',
    '204': 'Suite 204 · Corvane',
    '303': 'Suite 303 · Solaire',
    '307': 'Suite 307 · Glasshouse',
    '402': 'Suite 402 · Marlowe',
    '501': 'Suite 501 · Cobalt',
    'palm-court': 'Salon · Palm Court',
    'brass-bar': 'Salon · Brass Bar',
    'reading-room': 'Salon · Reading Room',
    '': 'Chosen by the desk'
  };

  function iso(d) {
    return d.toISOString().slice(0, 10);
  }
  function today() {
    var t = new Date();
    t.setHours(0, 0, 0, 0);
    return t;
  }
  function parse(v) {
    if (!v) return null;
    var parts = v.split('-');
    if (parts.length !== 3) return null;
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return isNaN(d.getTime()) ? null : d;
  }
  function nights(a, b) {
    return Math.round((b - a) / 86400000);
  }
  function pretty(d) {
    if (!d) return '—';
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'long', year: 'numeric' });
  }

  var start = today();
  if (arrival) arrival.min = iso(start);
  if (departure) departure.min = iso(new Date(start.getTime() + 86400000));

  if (arrival) {
    arrival.addEventListener('change', function () {
      var a = parse(arrival.value);
      if (a) {
        departure.min = iso(new Date(a.getTime() + 86400000));
        if (parse(departure.value) && parse(departure.value) <= a) departure.value = '';
      }
      validateField(arrival);
      if (departure.value) validateField(departure);
    });
  }
  if (departure) departure.addEventListener('change', function () { validateField(departure); });
  if (guests) guests.addEventListener('change', function () { validateField(guests); });
  if (suite) suite.addEventListener('change', function () { validateField(suite); });
  if (nameField) nameField.addEventListener('blur', function () { validateField(nameField); });
  if (emailField) emailField.addEventListener('blur', function () { validateField(emailField); });

  function setError(field, message) {
    var wrapper = field.closest('.field');
    var err = wrapper ? wrapper.querySelector('.err') : null;
    if (message) {
      if (wrapper) wrapper.classList.add('is-invalid');
      field.setAttribute('aria-invalid', 'true');
      if (err) err.textContent = message;
      if (err && err.id) field.setAttribute('aria-describedby', err.id);
    } else {
      if (wrapper) wrapper.classList.remove('is-invalid');
      field.removeAttribute('aria-invalid');
      if (err) err.textContent = '';
    }
    return !message;
  }

  function validateField(field) {
    var v = (field.value || '').trim();
    switch (field.id) {
      case 'arrival': {
        var a = parse(v);
        if (!v) return setError(field, 'Choose an arrival date.');
        if (!a) return setError(field, 'That date is not a date.');
        if (a < today()) return setError(field, 'The house is not quite that far back. Choose today or later.');
        if (nights(today(), a) > 365) return setError(field, 'Rooms open twelve months ahead.');
        return setError(field, '');
      }
      case 'departure': {
        var d = parse(v);
        var arr = parse(arrival.value);
        if (!v) return setError(field, 'Choose a departure date.');
        if (!d) return setError(field, 'That date is not a date.');
        if (arr && d <= arr) return setError(field, 'Departure has to be after arrival.');
        if (arr && nights(arr, d) > 21) return setError(field, 'Twenty-one nights is the longest single booking. Split it and telephone.');
        return setError(field, '');
      }
      case 'guests':
        if (!v) return setError(field, 'How many are coming?');
        return setError(field, '');
      case 'suite':
        return setError(field, '');
      case 'name':
        if (!v) return setError(field, 'The ledger needs a name.');
        if (v.length < 2) return setError(field, 'A name, however short.');
        return setError(field, '');
      case 'email':
        if (!v) return setError(field, 'An address to reply to.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return setError(field, 'That address will not reach you.');
        return setError(field, '');
      default:
        return true;
    }
  }

  function reference() {
    var chars = 'ACDEFHJKLMNPRTUVWXY34679';
    var out = '';
    for (var i = 0; i < 4; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return 'MM-' + out;
  }

  function openModal(data) {
    if (!modal) return;
    document.getElementById('m-ref').textContent = data.ref;
    document.getElementById('m-arrival').textContent = pretty(data.arrival);
    document.getElementById('m-departure').textContent = pretty(data.departure);
    document.getElementById('m-nights').textContent = data.nights + (data.nights === 1 ? ' night' : ' nights');
    document.getElementById('m-suite').textContent = data.suiteName;
    document.getElementById('m-guests').textContent = data.guests === 1 ? 'One guest' : data.guests + ' guests';
    document.getElementById('m-name').textContent = data.name;
    document.getElementById('m-email').textContent = data.email;

    lastFocus = document.activeElement;
    modal.hidden = false;
    window.requestAnimationFrame(function () {
      modal.classList.add('is-open');
      if (modalDone) modalDone.focus();
    });
    document.body.classList.add('is-locked');
  }

  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    window.setTimeout(function () {
      modal.hidden = true;
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }, 320);
  }

  [modalClose, modalDone].forEach(function (b) {
    if (b) b.addEventListener('click', closeModal);
  });
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
    modal.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = Array.prototype.slice.call(modal.querySelectorAll('a[href], button:not([disabled])'));
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fields = [arrival, departure, guests, suite, nameField, emailField];
      var ok = fields.map(function (f) { return validateField(f); }).every(Boolean);

      if (!ok) {
        if (status) {
          status.textContent = 'Two or three things still need a look — the marked fields above.';
          status.classList.add('is-on');
        }
        var firstBad = form.querySelector('.field.is-invalid input, .field.is-invalid select');
        if (firstBad) firstBad.focus();
        return;
      }
      if (status) { status.classList.remove('is-on'); status.textContent = ''; }

      var a = parse(arrival.value), d = parse(departure.value);
      var data = {
        ref: reference(),
        arrival: a,
        departure: d,
        nights: nights(a, d),
        suiteName: NAMES[suite.value] || 'Chosen by the desk',
        guests: Number(guests.value),
        name: nameField.value.trim(),
        email: emailField.value.trim()
      };

      if (submitBtn) submitBtn.disabled = true;
      openModal(data);
      window.setTimeout(function () { if (submitBtn) submitBtn.disabled = false; }, 600);
    });
  }

  /* ---------- prefill from the suites page ---------- */
  var params = new URLSearchParams(window.location.search);
  var pre = params.get('suite') || params.get('salon');
  if (pre && suite) {
    var found = Array.prototype.some.call(suite.options, function (opt) { return opt.value === pre; });
    if (found) suite.value = pre;
  }

  /* ---------- faq ---------- */
  var faq = document.getElementById('faq');
  if (faq) {
    var qs = Array.prototype.slice.call(faq.querySelectorAll('.faq__q'));
    var close = function (btn) {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', 'false');
      if (panel) panel.style.height = '0px';
    };
    qs.forEach(function (btn) {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.style.height = '0px';
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') === 'true';
        qs.forEach(function (other) { if (other !== btn) close(other); });
        if (open) { close(btn); return; }
        btn.setAttribute('aria-expanded', 'true');
        if (panel) panel.style.height = panel.scrollHeight + 'px';
      });
    });
    var onResize = function () {
      qs.forEach(function (btn) {
        if (btn.getAttribute('aria-expanded') !== 'true') return;
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        if (panel) { panel.style.height = 'auto'; panel.style.height = panel.scrollHeight + 'px'; }
      });
    };
    window.addEventListener('resize', onResize);
  }
})();
