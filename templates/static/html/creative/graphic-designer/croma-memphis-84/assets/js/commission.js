/* ==========================================================================
   STUDIO CROMA 84 — commission.js
   The dated commission sheet: open, validate, compose, copy. Nothing is sent
   anywhere; the sheet is assembled in this page.
   ========================================================================== */
(function () {
  'use strict';

  var API = window.CRM || {};
  var dlg = document.getElementById('sheet');
  if (!dlg) return;

  var form = document.getElementById('comForm');
  var done = document.getElementById('sheetDone');
  var fName = document.getElementById('fName');
  var fEmail = document.getElementById('fEmail');
  var fObject = document.getElementById('fObject');
  var fDate = document.getElementById('fDate');
  var fBudget = document.getElementById('fBudget');
  var fBrief = document.getElementById('fBrief');
  var briefCount = document.getElementById('briefCount');
  var errors = document.getElementById('formErrors');
  var errLead = document.getElementById('errLead');
  var errList = document.getElementById('errList');
  var dateHint = document.getElementById('dateHint');
  var closeBtn = document.getElementById('sheetClose');
  var doneClose = document.getElementById('sheetDoneClose');
  var again = document.getElementById('sheetAgain');
  var copySheet = document.getElementById('copySheet');
  var doneRef = document.getElementById('doneRef');
  var doneSummary = document.getElementById('doneSummary');

  var OBJECT_NAMES = {
    'CR-84/01': 'Tavolo Lume', 'CR-84/02': 'Sedia Bianca', 'CR-84/03': 'Sedia Verde',
    'CR-84/04': 'Libreria Gialla', 'CR-84/05': 'Lampada Cromo', 'CR-84/06': 'Lampada Tre',
    'CR-84/07': 'Lampada Notte', 'CR-84/08': 'Lampada Cupola', 'CR-84/09': 'Vaso Terracotta',
    'CR-84/10': 'Serie Officina', 'CR-84/11': 'Vaso Chalk', 'CR-84/12': 'Vaso Bianco'
  };

  /* --------------------------------------------------------------- dates */
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var earliest = new Date(today);
  earliest.setDate(earliest.getDate() + 21);
  var latest = new Date(today);
  latest.setFullYear(latest.getFullYear() + 1);

  function iso(d) {
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function nice(d) {
    return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }

  fDate.min = iso(earliest);
  fDate.max = iso(latest);
  if (dateHint) dateHint.textContent = 'Earliest kickoff ' + nice(earliest) + ', Tuesday to Friday. No August.';

  function dateProblem(value) {
    if (!value) return 'Pick a kickoff date.';
    var d = new Date(value + 'T00:00:00');
    if (isNaN(d.getTime())) return 'That date does not parse.';
    if (d < earliest) return 'The studio needs 21 days of drawing. Earliest kickoff is ' + nice(earliest) + '.';
    if (d > latest) return 'The diary only runs twelve months ahead.';
    var day = d.getDay();
    if (day === 0 || day === 6) return 'The studio takes kickoffs Tuesday to Friday, not at the weekend.';
    if (day === 1) return 'The studio takes kickoffs Tuesday to Friday; Monday is the workshop\u2019s clean-down.';
    if (d.getMonth() === 7) return 'The studio closes in August and does not draw in that month.';
    return '';
  }

  /* --------------------------------------------------------------- errors */
  function fieldError(input, message) {
    var host = input.closest('.field');
    var note = host ? host.querySelector('.field__err') : null;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      if (!note && host) {
        note = document.createElement('p');
        note.className = 'field__err';
        host.appendChild(note);
      }
      if (note) note.textContent = message;
    } else {
      input.removeAttribute('aria-invalid');
      if (note) note.remove();
    }
  }

  function validName(v) { return v.trim().length >= 2 ? '' : 'A name of two characters or more.'; }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'An address the drawing can reach.'; }

  [fName, fEmail, fDate].forEach(function (el) {
    el.addEventListener('input', function () {
      if (el.getAttribute('aria-invalid') !== 'true') return;
      if (el === fName) fieldError(el, validName(el.value));
      else if (el === fEmail) fieldError(el, validEmail(el.value));
      else fieldError(el, dateProblem(el.value));
    });
    el.addEventListener('blur', function () {
      if (el === fDate && el.value) fieldError(el, dateProblem(el.value));
    });
  });

  if (fBrief) {
    fBrief.addEventListener('input', function () {
      if (briefCount) briefCount.textContent = fBrief.value.length + ' / 600';
    });
  }

  /* ------------------------------------------------------------- compose */
  var lastSheet = '';

  function kind() {
    var checked = form.querySelector('input[name="kind"]:checked');
    return checked ? checked.value : 'Object';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var problems = [];
    if (validName(fName.value)) { problems.push(['fName', 'Name — ' + validName(fName.value)]); fieldError(fName, validName(fName.value)); }
    else fieldError(fName, '');
    if (validEmail(fEmail.value)) { problems.push(['fEmail', 'Email — ' + validEmail(fEmail.value)]); fieldError(fEmail, validEmail(fEmail.value)); }
    else fieldError(fEmail, '');
    var dp = dateProblem(fDate.value);
    if (dp) { problems.push(['fDate', 'Kickoff — ' + dp]); fieldError(fDate, dp); }
    else fieldError(fDate, '');

    if (problems.length) {
      errors.dataset.show = '1';
      if (errLead) {
        errLead.textContent = problems.length === 1
          ? 'One thing needs fixing before the sheet can be composed:'
          : problems.length + ' things need fixing before the sheet can be composed:';
      }
      errList.innerHTML = problems.map(function (p) { return '<li>' + p[1] + '</li>'; }).join('');
      errors.focus({ preventScroll: false });
      if (API.toast) API.toast('The sheet needs ' + problems.length + ' fix' + (problems.length === 1 ? '' : 'es'));
      if (API.pluck) API.pluck(233.08, { gain: 0.12, dur: 0.28, ratio: 2.6 });
      return;
    }
    errors.dataset.show = '0';

    var ref = 'CR-84-' + String(1000 + Math.floor(Math.random() * 8999));
    var d = new Date(fDate.value + 'T00:00:00');
    var obj = fObject.value.trim().toUpperCase();
    var rows = [
      ['Reference', ref],
      ['Name', fName.value.trim()],
      ['Email', fEmail.value.trim()],
      ['Commission', kind()],
      ['Object ref.', obj ? obj + (OBJECT_NAMES[obj] ? ' · ' + OBJECT_NAMES[obj] : '') : 'Not specified'],
      ['Kickoff', nice(d)],
      ['Budget', fBudget.value],
      ['Brief', fBrief.value.trim() || 'Not written yet']
    ];
    doneSummary.innerHTML = rows.map(function (r) {
      return '<div><dt>' + r[0] + '</dt><dd>' + escapeHtml(r[1]) + '</dd></div>';
    }).join('');
    doneRef.textContent = ref;
    lastSheet = 'Studio Croma 84 — commission sheet ' + ref + '\n' +
      rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') + '\n' +
      'Composed in the browser at croma84.example · nothing was sent automatically.';

    form.hidden = true;
    done.hidden = false;
    if (API.pluck) API.chord([392, 493.88, 587.33, 783.99]);
    if (API.toast) API.toast('Sheet composed · ' + ref);
    var focusTarget = document.getElementById('copySheet');
    if (focusTarget) focusTarget.focus({ preventScroll: true });
  });

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  if (copySheet) {
    copySheet.addEventListener('click', function () {
      if (API.copy) API.copy(lastSheet, 'Sheet copied · paste it into a mail');
      if (API.pluck) API.pluck(659.25, { gain: 0.12, dur: 0.3 });
    });
  }

  /* ---------------------------------------------------------- open/close */
  function resetSheet() {
    form.reset();
    form.hidden = false;
    done.hidden = true;
    errors.dataset.show = '0';
    [fName, fEmail, fObject, fDate].forEach(function (el) { fieldError(el, ''); });
    if (briefCount) briefCount.textContent = '0 / 600';
    if (dateHint) dateHint.textContent = 'Earliest kickoff ' + nice(earliest) + ', Tuesday to Friday. No August.';
  }

  function openSheet() {
    resetSheet();
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
    setTimeout(function () { fName.focus({ preventScroll: true }); }, 70);
    if (API.pluck) API.pluck(329.63, { gain: 0.12, dur: 0.32 });
  }
  function closeSheet() {
    if (typeof dlg.close === 'function') dlg.close();
    else dlg.removeAttribute('open');
    document.body.style.overflow = '';
  }

  ['openSheet', 'openSheet2', 'openSheet3'].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener('click', openSheet);
  });
  if (closeBtn) closeBtn.addEventListener('click', closeSheet);
  if (doneClose) doneClose.addEventListener('click', closeSheet);
  if (again) again.addEventListener('click', function () { resetSheet(); fName.focus({ preventScroll: true }); });

  dlg.addEventListener('click', function (e) {
    if (e.target === dlg) closeSheet();
  });
  dlg.addEventListener('close', function () {
    document.body.style.overflow = '';
  });

  /* ------------------------------------------------------------- the faq */
  var qaButtons = document.querySelectorAll('.qa__btn');
  Array.prototype.forEach.call(qaButtons, function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.qa');
      var open = item.classList.contains('is-open');
      Array.prototype.forEach.call(document.querySelectorAll('.qa'), function (other) {
        other.classList.remove('is-open');
        var b = other.querySelector('.qa__btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        if (API.pluck) API.pluck(440, { gain: 0.09, dur: 0.26 });
      }
    });
  });

  /* --------------------------------------------------- catalogue deep link */
  var params = new URLSearchParams(window.location.search);
  var wanted = params.get('object');
  if (wanted) {
    var code = wanted.trim().toUpperCase();
    fObject.value = code;
    openSheet();
    fObject.value = code;
    if (API.toast) API.toast('Sheet opened for ' + code + (OBJECT_NAMES[code] ? ' · ' + OBJECT_NAMES[code] : ''));
  }
})();
