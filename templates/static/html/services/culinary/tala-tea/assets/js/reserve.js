/* Tala Tea — reservations: three steps, two switches, one validated form. */
(function () {
  'use strict';

  var form = document.getElementById('reserveForm');
  if (!form) return;
  var ui = (window.TALA && window.TALA.ui) || {};
  var faqs = (window.TALA && window.TALA.faqs) || [];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  var datesEl = document.getElementById('dates');
  var timesEl = document.getElementById('times');
  var partyVal = document.getElementById('partyVal');
  var totalVal = document.getElementById('totalVal');
  var totalNote = document.getElementById('totalNote');
  var summaryEl = document.getElementById('summary');
  var success = document.getElementById('success');
  var successCode = document.getElementById('successCode');
  var successText = document.getElementById('successText');
  var stepItems = Array.prototype.slice.call(document.querySelectorAll('[data-step-item]'));
  var segs = Array.prototype.slice.call(document.querySelectorAll('.segments i'));
  var steps = Array.prototype.slice.call(form.querySelectorAll('.step'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.step'));
  var dateErr = document.getElementById('dateErr');
  var timeErr = document.getElementById('timeErr');
  var consentWrap = document.getElementById('consentWrap');
  var consentErr = document.getElementById('consentErr');

  var state = { date: null, time: null, party: 2, flight: 385, priv: false, matcha: false, step: 1 };
  var dayNames = {};

  /* ---------------- dates ---------------- */
  function buildDates() {
    var out = [];
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 2);
    var guard = 0;
    while (out.length < 8 && guard < 90) {
      guard++;
      var dow = d.getDay();
      if (dow === 0 || dow === 4 || dow === 5 || dow === 6) {
        var copy = new Date(d.getTime());
        var seats = ((copy.getDate() * 7 + (copy.getMonth() + 1) * 5 + copy.getDay()) % 5) + 1;
        out.push({ date: copy, seats: seats });
      }
      d.setDate(d.getDate() + 1);
    }
    return out;
  }

  function labelDay(dt) {
    return DAYS[dt.getDay()] + ' ' + dt.getDate() + ' ' + MONTHS[dt.getMonth()];
  }

  function iso(dt) {
    return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  }

  function renderDates() {
    var list = buildDates();
    list.forEach(function (item) {
      dayNames[iso(item.date)] = item.date;
    });
    datesEl.innerHTML = list.map(function (item) {
      var dt = item.date;
      return '<button class="date" type="button" data-date="' + iso(dt) + '" aria-pressed="false">' +
        '<span>' + DAYS[dt.getDay()] + '</span>' +
        '<b>' + dt.getDate() + '</b>' +
        '<small>' + MONTHS[dt.getMonth()].slice(0, 3) + ' · ' + item.seats + (item.seats === 1 ? ' seat' : ' seats') + '</small>' +
        '</button>';
    }).join('');
  }

  /* ---------------- totals ---------------- */
  function money(n) { return n.toLocaleString('en-GB') + ' kr'; }

  function total() {
    var t = state.flight * state.party;
    if (state.matcha) t += 180 * state.party;
    if (state.priv) t += 450;
    return t;
  }

  function paintTotal() {
    totalVal.textContent = money(total());
    var bits = [state.party + ' × ' + state.flight + ' kr'];
    if (state.matcha) bits.push('matcha ' + state.party + ' × 180');
    if (state.priv) bits.push('private room 450');
    totalNote.textContent = bits.join(' + ');
    paintSummary();
  }

  function paintSummary() {
    if (!summaryEl) return;
    var day = state.date ? labelDay(dayNames[state.date]) : 'No day yet';
    summaryEl.innerHTML =
      '<div><dt>Day</dt><dd>' + day + '</dd></div>' +
      '<div><dt>Sitting</dt><dd>' + (state.time || 'No time yet') + ' · ' + state.party + (state.party === 1 ? ' person' : ' people') + '</dd></div>' +
      '<div><dt>Flight</dt><dd>' + (state.flight === 385 ? 'Solstice, four teas' : 'Short, two teas') + '</dd></div>' +
      '<div><dt>Room</dt><dd>' + (state.priv ? 'Private room' : 'Long table') + (state.matcha ? ' + matcha' : '') + '</dd></div>' +
      '<div><dt>Total</dt><dd>' + money(total()) + ', at the table</dd></div>' +
      '<div><dt>Reference</dt><dd>Written when you send it</dd></div>';
  }

  /* ---------------- steps ---------------- */
  function show(n) {
    state.step = n;
    panels.forEach(function (p) {
      p.classList.toggle('is-active', parseInt(p.getAttribute('data-step'), 10) === n);
    });
    stepItems.forEach(function (it) {
      var k = parseInt(it.getAttribute('data-step-item'), 10);
      it.classList.toggle('is-current', k === n);
      it.classList.toggle('is-done', k < n);
    });
    segs.forEach(function (s, i) { s.classList.toggle('is-on', i < n); });
    var h = form.querySelector('.step[data-step="' + n + '"] h3');
    if (h) setTimeout(function () { h.focus({ preventScroll: true }); }, 40);
    var card = form.closest('.form-card');
    if (card) {
      var r = card.getBoundingClientRect();
      if (r.top < 0) card.scrollIntoView({ behavior: ui.reduced && ui.reduced() ? 'auto' : 'smooth', block: 'start' });
    }
    paintSummary();
  }

  function bad(el, on) {
    var field = el.closest('.field');
    if (field) field.classList.toggle('is-bad', on);
    el.setAttribute('aria-invalid', on ? 'true' : 'false');
  }

  function validateStep1() {
    var ok = true;
    dateErr.classList.toggle('is-on', !state.date);
    if (!state.date) ok = false;
    timeErr.classList.toggle('is-on', !state.time);
    if (!state.time) ok = false;
    return ok;
  }

  function validateStep3() {
    var name = document.getElementById('fName');
    var email = document.getElementById('fEmail');
    var phone = document.getElementById('fPhone');
    var notes = document.getElementById('fNotes');
    var consent = document.getElementById('fConsent');
    var bads = [];

    var nameOk = name.value.trim().length >= 2;
    bad(name, !nameOk);
    if (!nameOk) bads.push(name);

    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
    bad(email, !emailOk);
    if (!emailOk) bads.push(email);

    var digits = phone.value.replace(/[^0-9]/g, '');
    var phoneOk = phone.value.trim() === '' || digits.length >= 6;
    bad(phone, !phoneOk);
    if (!phoneOk) bads.push(phone);

    var notesOk = notes.value.length <= 400;
    bad(notes, !notesOk);
    if (!notesOk) bads.push(notes);

    var consentOk = consent.checked;
    consentWrap.classList.toggle('is-bad', !consentOk);
    consentErr.classList.toggle('is-on', !consentOk);

    if (bads.length) {
      bads[0].focus();
      return false;
    }
    return consentOk;
  }

  /* ---------------- interactions ---------------- */
  datesEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-date]');
    if (!b) return;
    state.date = b.getAttribute('data-date');
    Array.prototype.forEach.call(datesEl.children, function (c) {
      c.setAttribute('aria-pressed', c === b ? 'true' : 'false');
    });
    dateErr.classList.remove('is-on');
    paintSummary();
  });

  timesEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-time]');
    if (!b) return;
    state.time = b.getAttribute('data-time');
    Array.prototype.forEach.call(timesEl.children, function (c) {
      c.setAttribute('aria-pressed', c === b ? 'true' : 'false');
    });
    timeErr.classList.remove('is-on');
    paintSummary();
  });

  document.getElementById('partyMinus').addEventListener('click', function () {
    state.party = Math.max(1, state.party - 1);
    paintParty();
  });
  document.getElementById('partyPlus').addEventListener('click', function () {
    state.party = Math.min(6, state.party + 1);
    paintParty();
  });

  function paintParty() {
    partyVal.textContent = state.party;
    document.getElementById('partyMinus').disabled = state.party <= 1;
    document.getElementById('partyPlus').disabled = state.party >= 6;
    paintTotal();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-flight]'), function (b) {
    b.addEventListener('click', function () {
      state.flight = parseInt(b.getAttribute('data-flight'), 10);
      Array.prototype.forEach.call(document.querySelectorAll('[data-flight]'), function (x) {
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
      paintTotal();
    });
  });

  var privToggle = document.getElementById('privateToggle');
  var matchaToggle = document.getElementById('matchaToggle');
  privToggle.addEventListener('click', function () {
    state.priv = !state.priv;
    privToggle.setAttribute('aria-checked', state.priv ? 'true' : 'false');
    paintTotal();
  });
  matchaToggle.addEventListener('click', function () {
    state.matcha = !state.matcha;
    matchaToggle.setAttribute('aria-checked', state.matcha ? 'true' : 'false');
    paintTotal();
  });

  document.getElementById('toStep2').addEventListener('click', function () {
    if (!validateStep1()) {
      if (!state.date) {
        var first = datesEl.querySelector('[data-date]');
        if (first) first.focus();
      } else {
        var t = timesEl.querySelector('[data-time]');
        if (t) t.focus();
      }
      return;
    }
    show(2);
  });

  document.getElementById('toStep3').addEventListener('click', function () { show(3); });

  Array.prototype.forEach.call(document.querySelectorAll('[data-back]'), function (b) {
    b.addEventListener('click', function () { show(parseInt(b.getAttribute('data-back'), 10)); });
  });

  ['fName', 'fEmail', 'fPhone', 'fNotes'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', function () {
      bad(el, false);
      if (id === 'fNotes' && el.value.length <= 400) bad(el, false);
    });
  });

  document.getElementById('fConsent').addEventListener('change', function () {
    consentWrap.classList.remove('is-bad');
    consentErr.classList.remove('is-on');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validateStep1()) { show(1); return; }
    if (!validateStep3()) return;

    var d = new Date();
    var code = 'TA-' + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '-' +
      Math.random().toString(36).slice(2, 6).toUpperCase();
    successCode.textContent = code;
    var day = state.date ? labelDay(dayNames[state.date]) : 'the day you chose';
    successText.textContent = state.party + (state.party === 1 ? ' seat' : ' seats') + ' on ' + day + ' at ' + (state.time || '15:00') +
      '. The counter will confirm by email. The tea is settled at the table, so bring nothing but an appetite for it.';
    success.classList.add('is-on');
    form.hidden = true;
    stepItems.forEach(function (it) { it.classList.remove('is-current'); it.classList.add('is-done'); });
    segs.forEach(function (s) { s.classList.add('is-on'); });
    document.getElementById('formTitle').textContent = 'Request sent';
    success.scrollIntoView({ behavior: ui.reduced && ui.reduced() ? 'auto' : 'smooth', block: 'center' });
    if (ui.toast) ui.toast('Request sent', 'Reference <b>' + code + '</b>. The counter reads these in the morning.');
  });

  document.getElementById('againBtn').addEventListener('click', function () {
    form.reset();
    form.hidden = false;
    success.classList.remove('is-on');
    document.getElementById('formTitle').textContent = 'Reserve · winter tasting';
    state.date = null;
    state.time = null;
    state.party = 2;
    state.flight = 385;
    state.priv = false;
    state.matcha = false;
    privToggle.setAttribute('aria-checked', 'false');
    matchaToggle.setAttribute('aria-checked', 'false');
    Array.prototype.forEach.call(document.querySelectorAll('[data-flight]'), function (x, i) {
      x.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
    });
    Array.prototype.forEach.call(datesEl.children, function (c) { c.setAttribute('aria-pressed', 'false'); });
    Array.prototype.forEach.call(timesEl.children, function (c) { c.setAttribute('aria-pressed', 'false'); });
    paintParty();
    show(1);
  });

  /* ---------------- faq ---------------- */
  (function faq() {
    var host = document.getElementById('faqList');
    if (!host || !faqs.length) return;
    host.innerHTML = faqs.map(function (f, i) {
      return '<div class="acc-item">' +
        '<button class="acc-btn" type="button" aria-expanded="false" aria-controls="acc' + i + '">' +
        '<span>' + f.q + '</span><span class="acc-btn__icon" aria-hidden="true"></span></button>' +
        '<div class="acc-panel" id="acc' + i + '"><div><p>' + f.a + '</p></div></div>' +
        '</div>';
    }).join('');

    host.addEventListener('click', function (e) {
      var btn = e.target.closest('.acc-btn');
      if (!btn) return;
      var item = btn.closest('.acc-item');
      var open = btn.getAttribute('aria-expanded') === 'true';
      Array.prototype.forEach.call(host.querySelectorAll('.acc-item'), function (it) {
        it.classList.remove('is-open');
        var b = it.querySelector('.acc-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  })();

  renderDates();
  paintParty();
  paintSummary();
})();
