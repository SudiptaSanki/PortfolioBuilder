/* ==========================================================================
   studio.js — Klangwerk 11 studio page: unit toggle, 14-day availability,
   FAQ accordion, native <dialog> booking with real date validation + ticket
   ========================================================================== */
(function () {
  'use strict';
  var d = document;
  var dialog = d.querySelector('[data-booking]');
  if (!dialog) return;

  var form = dialog.querySelector('[data-booking-form]');
  var success = dialog.querySelector('[data-booking-success]');
  var errorsBox = dialog.querySelector('[data-errors]');
  var errorsList = dialog.querySelector('[data-errors-list]');
  var nameInput = dialog.querySelector('#bk-name');
  var emailInput = dialog.querySelector('#bk-email');
  var roomSel = dialog.querySelector('#bk-room');
  var unitSel = dialog.querySelector('#bk-unit');
  var dateInput = dialog.querySelector('#bk-date');
  var timeSel = dialog.querySelector('#bk-time');
  var notesInput = dialog.querySelector('#bk-notes');
  var consent = dialog.querySelector('#bk-consent');
  var dateHint = dialog.querySelector('[data-date-hint]');
  var totalEl = dialog.querySelector('[data-booking-total]');
  var ticketRef = dialog.querySelector('[data-ticket-ref]');
  var ticketSummary = dialog.querySelector('[data-ticket-summary]');
  var ticketTotal = dialog.querySelector('[data-ticket-total]');
  var refChip = dialog.querySelector('[data-ref-chip]');
  var refText = dialog.querySelector('[data-ref-text]');
  var refClear = dialog.querySelector('[data-ref-clear]');

  var ROOMS = {
    control: { name: 'Kontrollraum A', half: 240, full: 420 },
    live: { name: 'Aufnahmeraum B', half: 180, full: 320 },
    bench: { name: 'Werkbank C', half: 120, full: 210 }
  };
  var MODULES = {
    'KW-11': 'Elf', 'KW-07': 'Drehbank', 'KM-01': 'Kante', 'KM-02': 'Kerbe',
    'KW-03': 'Blech', 'KM-04': 'Puls', 'KM-06': 'Schlag', 'KM-07': 'Rausch',
    'KM-08': 'Zug', 'KM-09': 'Dreh', 'KM-10': 'Brücke', 'KW-15': 'Halle'
  };
  var WD_SHORT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  var WD_LONG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var MO_SHORT = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  var MO_LONG = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  var HOLIDAYS = { '12-24': 'Heiligabend', '12-25': '1. Weihnachtstag', '12-26': '2. Weihnachtstag', '12-31': 'Silvester', '01-01': 'Neujahr' };

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function todayMidnight() { var t = new Date(); t.setHours(0, 0, 0, 0); return t; }
  var TODAY = todayMidnight();

  function ymd(dt) { return dt.getFullYear() + '-' + pad2(dt.getMonth() + 1) + '-' + pad2(dt.getDate()); }
  function parseYmd(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s || '')) return null;
    var p = s.split('-').map(Number);
    var dt = new Date(p[0], p[1] - 1, p[2]);
    if (dt.getFullYear() !== p[0] || dt.getMonth() !== p[1] - 1 || dt.getDate() !== p[2]) return null;
    dt.setHours(0, 0, 0, 0);
    return dt;
  }
  function addDays(dt, n) { var x = new Date(dt.getTime()); x.setDate(x.getDate() + n); x.setHours(0, 0, 0, 0); return x; }
  function dayDiff(a, b) { return Math.round((b - a) / 86400000); }
  function holidayName(dt) { return HOLIDAYS[pad2(dt.getMonth() + 1) + '-' + pad2(dt.getDate())] || null; }
  function fmtLong(dt) { return WD_LONG[dt.getDay()] + ', ' + dt.getDate() + '. ' + MO_LONG[dt.getMonth()] + ' ' + dt.getFullYear(); }
  function slotsFor(dt) {
    if (!dt) return ['10:00', '12:00', '14:00', '16:00'];
    if (dt.getDay() === 6) return ['11:00', '13:00'];
    return ['10:00', '12:00', '14:00', '16:00'];
  }
  function dateIssue(dt) {
    var diff = dayDiff(TODAY, dt);
    if (diff < 3) return 'Buchungen sind erst ab drei Tagen Vorlauf möglich (frühestens ' + fmtLong(addDays(TODAY, 3)) + ').';
    if (diff > 120) return 'Buchungen sind bis 120 Tage im Voraus möglich.';
    if (dt.getDay() === 0) return 'Sonntag ist das Haus geschlossen.';
    if (dt.getDay() === 1) return 'Montag ist das Haus geschlossen.';
    var h = holidayName(dt);
    if (h) return h + ' ist das Haus geschlossen.';
    return null;
  }

  /* ---------------- date input bounds ---------------- */
  dateInput.min = ymd(addDays(TODAY, 3));
  dateInput.max = ymd(addDays(TODAY, 120));

  /* ---------------- unit toggle on the rate cards ---------------- */
  var unitBtns = Array.prototype.slice.call(d.querySelectorAll('[data-unit-toggle]'));
  function setUnit(u) {
    unitBtns.forEach(function (b) {
      var on = b.getAttribute('data-unit-toggle') === u;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    Array.prototype.forEach.call(d.querySelectorAll('[data-price]'), function (el) {
      var v = el.getAttribute('data-' + u);
      if (v) el.textContent = '€ ' + v;
    });
    Array.prototype.forEach.call(d.querySelectorAll('[data-price-note]'), function (el) {
      el.textContent = u === 'full' ? 'Ganztag · 8 Stunden' : 'Halbtag · 4 Stunden';
    });
  }
  unitBtns.forEach(function (b) {
    b.addEventListener('click', function () { setUnit(b.getAttribute('data-unit-toggle')); });
  });

  /* ---------------- 14-day availability strip ---------------- */
  function renderAvail() {
    var wrap = d.querySelector('[data-avail]');
    if (!wrap) return;
    wrap.innerHTML = '';
    for (var i = 0; i < 14; i++) {
      (function (diff) {
        var day = addDays(TODAY, diff);
        var hol = holidayName(day);
        var closed = day.getDay() === 0 || day.getDay() === 1 || !!hol;
        var el, cls, status, led;
        if (closed) {
          el = d.createElement('div');
          cls = 'day-card day-card--closed';
          status = hol ? 'Feiertag' : 'zu';
          led = 'led led--off';
        } else if (diff < 3) {
          el = d.createElement('div');
          cls = 'day-card day-card--early';
          status = 'Vorlauf';
          led = 'led led--off';
        } else {
          el = d.createElement('button');
          el.type = 'button';
          var tight = diff % 4 === 2;
          cls = 'day-card ' + (tight ? 'day-card--tight' : 'day-card--open');
          status = tight ? 'knapp' : 'frei';
          led = tight ? 'led' : 'led led--em';
          el.setAttribute('data-day', ymd(day));
          el.setAttribute('aria-label', 'Termin am ' + fmtLong(day) + ' — ' + status + ', Datum in Anfrage übernehmen');
          el.addEventListener('click', function () {
            openModal({ date: el.getAttribute('data-day') });
          });
        }
        if (diff === 0) cls += ' day-card--today';
        el.className = cls;

        var wd = d.createElement('span'); wd.className = 'day-wd'; wd.textContent = WD_SHORT[day.getDay()];
        var num = d.createElement('b'); num.className = 'day-num'; num.textContent = String(day.getDate());
        var mo = d.createElement('span'); mo.className = 'day-mo'; mo.textContent = MO_SHORT[day.getMonth()];
        var st = d.createElement('span'); st.className = 'day-st';
        var ledEl = d.createElement('i'); ledEl.className = led;
        st.appendChild(ledEl);
        st.appendChild(d.createTextNode(status));
        el.appendChild(wd); el.appendChild(num); el.appendChild(mo); el.appendChild(st);
        wrap.appendChild(el);
      })(i);
    }
    var todayEl = d.querySelector('[data-avail-today]');
    if (todayEl) {
      todayEl.textContent = 'Heute: ' + WD_SHORT[TODAY.getDay()] + ', ' + TODAY.getDate() + '. ' + MO_SHORT[TODAY.getMonth()] + ' ' + TODAY.getFullYear() + ' · Zeitzone des Geräts';
    }
  }
  renderAvail();

  /* ---------------- FAQ accordion ---------------- */
  var faqBtns = Array.prototype.slice.call(d.querySelectorAll('[data-faq-btn]'));
  faqBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wasOpen = btn.getAttribute('aria-expanded') === 'true';
      faqBtns.forEach(function (b) {
        b.setAttribute('aria-expanded', 'false');
        var p = d.getElementById(b.getAttribute('aria-controls'));
        if (p) p.hidden = true;
      });
      if (!wasOpen) {
        btn.setAttribute('aria-expanded', 'true');
        var panel = d.getElementById(btn.getAttribute('aria-controls'));
        if (panel) panel.hidden = false;
      }
    });
  });

  /* ---------------- module reference (?ref=KW-11) ---------------- */
  var stateRef = null;
  function setRef(code) {
    code = String(code || '').toUpperCase();
    if (!MODULES[code]) return;
    stateRef = code;
    if (refChip) refChip.hidden = false;
    if (refText) refText.textContent = 'Modul-Anfrage: ' + code + ' · ' + MODULES[code] + ' vorgemerkt';
    var auto = 'Anfrage zu Modul ' + code + ' (' + MODULES[code] + '): ';
    if (notesInput && !notesInput.value.trim()) notesInput.value = auto;
    else if (notesInput && notesInput.value.indexOf('Anfrage zu Modul') !== 0) notesInput.value = auto + notesInput.value;
  }
  if (refClear) {
    refClear.addEventListener('click', function () {
      if (stateRef && notesInput) {
        var auto = 'Anfrage zu Modul ' + stateRef;
        if (notesInput.value.indexOf(auto) === 0) notesInput.value = '';
      }
      stateRef = null;
      if (refChip) refChip.hidden = true;
    });
  }
  try {
    var params = new URLSearchParams(location.search);
    var refParam = params.get('ref');
    if (refParam) setRef(refParam);
  } catch (e) {}

  /* ---------------- time slots + hints + total ---------------- */
  function rebuildTimes(dateStr) {
    var cur = timeSel.value;
    var day = parseYmd(dateStr);
    var slots = slotsFor(day);
    timeSel.innerHTML = '';
    var ph = d.createElement('option');
    ph.value = ''; ph.textContent = 'Beginn wählen …';
    timeSel.appendChild(ph);
    slots.forEach(function (s) {
      var o = d.createElement('option');
      o.value = s; o.textContent = s + ' Uhr';
      timeSel.appendChild(o);
    });
    timeSel.value = slots.indexOf(cur) !== -1 ? cur : '';
  }

  function updateDateHint() {
    if (!dateHint) return;
    dateHint.classList.remove('is-bad');
    var raw = dateInput.value;
    if (!raw) { dateHint.textContent = 'Drei bis 120 Tage im Voraus · So/Mo geschlossen'; return; }
    var day = parseYmd(raw);
    if (!day) { dateHint.textContent = 'Bitte ein gültiges Datum wählen.'; dateHint.classList.add('is-bad'); return; }
    var issue = dateIssue(day);
    if (issue) { dateHint.textContent = issue; dateHint.classList.add('is-bad'); return; }
    dateHint.textContent = fmtLong(day) + ' · ' + slotsFor(day).length + ' Zeitfenster frei';
  }

  function selectedRoom() { return ROOMS[roomSel.value] || null; }
  function unitKey() { return unitSel.value === 'full' ? 'full' : 'half'; }
  function unitLabel() { return unitKey() === 'full' ? 'Ganztag · 8 Stunden' : 'Halbtag · 4 Stunden'; }
  function currentTotal() {
    var r = selectedRoom();
    return r ? r[unitKey()] : null;
  }
  function updateTotal() {
    var t = currentTotal();
    if (totalEl) totalEl.textContent = t == null ? '—' : '€ ' + t;
  }

  /* ---------------- validation ---------------- */
  var FIELDS = ['name', 'email', 'room', 'date', 'time', 'consent'];
  function fieldEl(f) { return dialog.querySelector('[data-field="' + f + '"]'); }
  function validateField(f) {
    if (f === 'name') {
      if (nameInput.value.trim().length < 2) return 'Bitte gib deinen Namen an (mindestens 2 Zeichen).';
    } else if (f === 'email') {
      var v = emailInput.value.trim();
      if (!v) return 'Bitte gib deine E-Mail-Adresse an.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Bitte gib eine gültige E-Mail-Adresse an (z. B. du@beispiel.de).';
    } else if (f === 'room') {
      if (!ROOMS[roomSel.value]) return 'Bitte wähle einen Raum.';
    } else if (f === 'date') {
      var raw = dateInput.value;
      if (!raw) return 'Bitte wähle ein Datum.';
      var day = parseYmd(raw);
      if (!day) return 'Bitte gib ein gültiges Datum ein.';
      var issue = dateIssue(day);
      if (issue) return issue;
    } else if (f === 'time') {
      var t = timeSel.value;
      var day2 = parseYmd(dateInput.value);
      if (!t) return 'Bitte wähle eine Startzeit.';
      if (day2 && slotsFor(day2).indexOf(t) === -1) return 'Diese Startzeit ist an diesem Tag nicht verfügbar.';
    } else if (f === 'consent') {
      if (!consent.checked) return 'Bitte bestätige die Stornofrist.';
    }
    return null;
  }
  function showFieldError(f, msg) {
    var errEl = dialog.querySelector('[data-err="' + f + '"]');
    if (errEl) { errEl.textContent = msg || ''; errEl.hidden = !msg; }
    var input = fieldEl(f);
    if (input) {
      if (msg) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
  }
  function clearErrors() {
    FIELDS.forEach(function (f) { showFieldError(f, ''); });
    if (errorsBox) errorsBox.hidden = true;
    if (errorsList) errorsList.innerHTML = '';
  }

  /* ---------------- dialog open / close / views ---------------- */
  function showFormView() { form.hidden = false; success.hidden = true; }
  function showSuccessView() { form.hidden = true; success.hidden = false; }
  function resetForm(clearRef) {
    form.reset();
    rebuildTimes('');
    updateDateHint();
    updateTotal();
    clearErrors();
    if (clearRef) {
      stateRef = null;
      if (refChip) refChip.hidden = true;
    } else if (stateRef) {
      // keep the module reference chip and re-add the auto note after a reset
      setRef(stateRef);
    }
  }
  function openModal(opts) {
    opts = opts || {};
    showFormView();
    if (opts.room && ROOMS[opts.room]) roomSel.value = opts.room;
    if (opts.date) {
      dateInput.value = opts.date;
      rebuildTimes(opts.date);
      updateDateHint();
    }
    updateTotal();
    clearErrors();
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      d.body.style.overflow = 'hidden';
    }
    window.setTimeout(function () {
      if (dialog.open && form && !form.hidden) nameInput.focus();
    }, 70);
  }
  function closeModal() {
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else { dialog.removeAttribute('open'); onClosed(); }
  }
  function onClosed() {
    d.body.style.overflow = '';
    if (success && !success.hidden) resetForm(true);
    else clearErrors();
  }
  dialog.addEventListener('close', onClosed);
  dialog.addEventListener('cancel', function () {
    // native Escape: allow default close; 'close' event handles cleanup
  });
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) closeModal();
  });

  /* ---------------- openers + close buttons ---------------- */
  Array.prototype.forEach.call(d.querySelectorAll('[data-open-booking]'), function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var drawer = d.querySelector('[data-drawer]');
      if (drawer && drawer.getAttribute('data-open') === 'true') {
        var dc = d.querySelector('[data-menu-close]');
        if (dc) dc.click();
      }
      openModal({ room: btn.getAttribute('data-room') || '', date: btn.getAttribute('data-day') || '' });
    });
  });
  Array.prototype.forEach.call(dialog.querySelectorAll('[data-close-booking]'), function (btn) {
    btn.addEventListener('click', function (e) { e.preventDefault(); closeModal(); });
  });

  /* ---------------- live field handling ---------------- */
  function liveClear(f) {
    var input = fieldEl(f);
    if (input && input.getAttribute('aria-invalid') === 'true') showFieldError(f, validateField(f));
  }
  nameInput.addEventListener('input', function () { liveClear('name'); });
  emailInput.addEventListener('input', function () { liveClear('email'); });
  roomSel.addEventListener('change', function () { updateTotal(); liveClear('room'); });
  unitSel.addEventListener('change', function () { updateTotal(); });
  timeSel.addEventListener('change', function () { liveClear('time'); });
  consent.addEventListener('change', function () { liveClear('consent'); });
  dateInput.addEventListener('input', onDateChange);
  dateInput.addEventListener('change', onDateChange);
  function onDateChange() {
    rebuildTimes(dateInput.value);
    updateDateHint();
    liveClear('date');
    liveClear('time');
  }

  /* ---------------- submit -> ticket ---------------- */
  var lastTicketText = '';
  function buildTicket() {
    var day = parseYmd(dateInput.value);
    var room = selectedRoom();
    var total = currentTotal();
    var ref = 'KW11-' + String(day.getFullYear()).slice(2) + pad2(day.getMonth() + 1) + pad2(day.getDate()) + '-' + String(Math.floor(100 + Math.random() * 900));
    var time = timeSel.value + ' Uhr · ' + unitLabel();
    if (ticketRef) ticketRef.textContent = ref;
    if (ticketTotal) ticketTotal.textContent = '€ ' + total;

    var rows = [
      ['Raum', room.name],
      ['Datum', fmtLong(day)],
      ['Beginn', time],
      ['Name', nameInput.value.trim()],
      ['E-Mail', emailInput.value.trim()]
    ];
    if (notesInput && notesInput.value.trim()) rows.push(['Notiz', notesInput.value.trim()]);

    if (ticketSummary) {
      ticketSummary.innerHTML = '';
      rows.forEach(function (r) {
        var div = d.createElement('div');
        var dt = d.createElement('dt'); dt.textContent = r[0];
        var dd = d.createElement('dd'); dd.textContent = r[1];
        div.appendChild(dt); div.appendChild(dd);
        ticketSummary.appendChild(div);
      });
    }
    lastTicketText = 'KLANGWERK 11 · Raumbuchung\n' +
      'Referenz: ' + ref + '\n' +
      'Raum: ' + room.name + '\n' +
      'Datum: ' + fmtLong(day) + '\n' +
      'Beginn: ' + time + '\n' +
      'Summe: € ' + total + ' (inkl. 19 % USt.)\n' +
      'Name: ' + nameInput.value.trim() + '\n' +
      'E-Mail: ' + emailInput.value.trim() +
      (notesInput && notesInput.value.trim() ? '\nNotiz: ' + notesInput.value.trim() : '');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var errs = [];
    FIELDS.forEach(function (f) {
      var msg = validateField(f);
      showFieldError(f, msg);
      if (msg) errs.push(msg);
    });
    if (errs.length) {
      errorsList.innerHTML = '';
      errs.forEach(function (msg) {
        var li = d.createElement('li');
        li.textContent = msg;
        errorsList.appendChild(li);
      });
      errorsBox.hidden = false;
      errorsBox.focus();
      errorsBox.scrollIntoView({ block: 'nearest' });
      return;
    }
    errorsBox.hidden = true;
    buildTicket();
    showSuccessView();
    success.focus();
    dialog.querySelector('.booking-shell').scrollTop = 0;
  });

  var editBtn = dialog.querySelector('[data-edit-booking]');
  if (editBtn) {
    editBtn.addEventListener('click', function () {
      showFormView();
      nameInput.focus();
    });
  }
  var copyBtn = dialog.querySelector('[data-copy-ticket]');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      if (!lastTicketText) return;
      Promise.resolve(window.KWcopy ? window.KWcopy(lastTicketText) : false).then(function (ok) {
        window.KWtoast(ok ? 'Ticket in die Zwischenablage kopiert' : 'Kopieren nicht möglich');
      });
    });
  }

  /* ---------------- initial state ---------------- */
  rebuildTimes('');
  updateDateHint();
  updateTotal();

  function openFromHash() {
    if (location.hash === '#buchen') openModal({});
  }
  window.addEventListener('hashchange', openFromHash);
  if (location.hash === '#buchen') {
    window.setTimeout(openFromHash, 320);
  }
})();
