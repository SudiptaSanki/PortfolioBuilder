/* ==========================================================================
   VESPERA CHRONO — service.js
   The intake dialog with date validation, and the bench FAQ.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ faq */
  var faq = document.getElementById('faqList');
  if (faq) {
    var items = [].slice.call(faq.querySelectorAll('.faq__item'));
    items.forEach(function (item) {
      var q = item.querySelector('.faq__q');
      q.addEventListener('click', function () {
        var open = item.dataset.open === '1';
        items.forEach(function (o) {
          if (o !== item && o.dataset.open === '1') {
            o.dataset.open = '0';
            o.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
          }
        });
        item.dataset.open = open ? '0' : '1';
        q.setAttribute('aria-expanded', open ? 'false' : 'true');
      });
    });
  }

  /* --------------------------------------------------------------- dialog */
  var dlg = document.getElementById('intakeDialog');
  var openBtn = document.getElementById('openIntake');
  if (!dlg || !openBtn) return;

  var form = document.getElementById('intakeForm');
  var success = document.getElementById('success');
  var errorsBox = document.getElementById('formErrors');
  var errorList = document.getElementById('errorList');
  var lastRef = '';

  var fName = document.getElementById('fName');
  var fEmail = document.getElementById('fEmail');
  var fRef = document.getElementById('fRef');
  var fDate = document.getElementById('fDate');
  var fNotes = document.getElementById('fNotes');
  var fConsent = document.getElementById('fConsent');
  var tierInputs = [].slice.call(document.querySelectorAll('input[name="tier"]'));

  var today = new Date();
  today.setHours(0, 0, 0, 0);
  function iso(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  var minD = new Date(today.getTime() + 86400000);
  var maxD = new Date(today.getTime() + 90 * 86400000);
  if (fDate) { fDate.min = iso(minD); fDate.max = iso(maxD); }

  function setErr(id, msg) {
    var input = document.getElementById(id);
    var err = document.getElementById('err-' + id);
    if (err) err.textContent = msg || '';
    if (input) {
      if (msg && input.type !== 'radio' && input.type !== 'checkbox') input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
  }
  function setRadioErr(msg) {
    var err = document.getElementById('err-tier');
    if (err) err.textContent = msg || '';
  }
  function clearAll() {
    ['fName', 'fEmail', 'fRef', 'fDate', 'fNotes', 'fConsent'].forEach(function (id) { setErr(id, ''); });
    setRadioErr('');
    errorsBox.dataset.show = '0';
    errorList.innerHTML = '';
  }

  function chosenTier() {
    var hit = tierInputs.filter(function (i) { return i.checked; })[0];
    return hit ? hit.value : '';
  }

  function dateProblem(value) {
    if (!value) return 'Choose a drop-off date.';
    var d = new Date(value + 'T00:00:00');
    if (isNaN(d.getTime())) return 'That date cannot be read. Use the date picker.';
    var dd = new Date(d.getTime()); dd.setHours(0, 0, 0, 0);
    if (dd < minD) return 'The bench needs a day to prepare. Pick ' + niceDate(minD) + ' or later.';
    if (dd > maxD) return 'The diary runs ninety days out. Pick a date before ' + niceDate(maxD) + '.';
    var day = dd.getDay();
    if (day === 0) return 'The door is closed on Sunday. Tuesday to Saturday only.';
    if (day === 1) return 'The door is closed on Monday. Tuesday to Saturday only.';
    return '';
  }
  function niceDate(d) {
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }

  function validate() {
    clearAll();
    var problems = [];
    if (!fName.value.trim() || fName.value.trim().length < 2) {
      setErr('fName', 'A name, so the bench knows whose watch it is.');
      problems.push(['fName', 'Your name is missing']);
    }
    var email = fEmail.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setErr('fEmail', 'An address the bench can actually reply to.');
      problems.push(['fEmail', 'Email does not look right']);
    }
    if (!chosenTier()) {
      setRadioErr('Choose one tier — the bench can change it later.');
      problems.push(['tierFirst', 'No tier chosen']);
    }
    var dp = dateProblem(fDate.value);
    if (dp) {
      setErr('fDate', dp);
      problems.push(['fDate', dp]);
    }
    if (!fConsent.checked) {
      setErr('fConsent', 'Tick the box so the bench may keep the sheet.');
      problems.push(['fConsent', 'Consent not given']);
    }
    if (problems.length) {
      errorsBox.dataset.show = '1';
      var lead = document.getElementById('errorLead');
      if (lead) {
        lead.textContent = problems.length === 1
          ? 'One thing needs fixing before the sheet can go to the bench:'
          : problems.length + ' things need fixing before the sheet can go to the bench:';
      }
      errorList.innerHTML = problems.map(function (p) { return '<li>' + p[1] + '</li>'; }).join('');
      var first = problems[0][0];
      var focusEl = document.getElementById(first) || tierInputs[0];
      if (focusEl) focusEl.focus({ preventScroll: false });
      return false;
    }
    return true;
  }

  /* live re-validation once a field has failed */
  [fName, fEmail, fDate].forEach(function (el) {
    el.addEventListener('input', function () {
      if (el.getAttribute('aria-invalid') === 'true') {
        if (el === fDate) setErr('fDate', dateProblem(el.value));
        else if (el === fName) setErr('fName', el.value.trim().length >= 2 ? '' : 'A name, please.');
        else setErr('fEmail', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()) ? '' : 'Check the address.');
      }
    });
  });
  tierInputs.forEach(function (i) {
    i.addEventListener('change', function () { setRadioErr(''); });
  });
  fConsent.addEventListener('change', function () { if (fConsent.checked) setErr('fConsent', ''); });

  function randomRef() {
    var n = Math.floor(1000 + Math.random() * 8999);
    return 'VSP-44-' + n;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      window.VSP.toast('The sheet needs two fixes before it goes to the bench');
      return;
    }
    lastRef = randomRef();
    var d = new Date(fDate.value + 'T00:00:00');
    document.getElementById('successRef').textContent = lastRef;
    document.getElementById('successRef2').textContent = (fRef.value.trim() || 'Serial not given') + ' · ' + (fNotes.value.trim() ? 'notes attached' : 'no notes');
    document.getElementById('successTier').textContent = chosenTier();
    document.getElementById('successDate').textContent = niceDate(d);
    document.getElementById('successEmail').textContent = fEmail.value.trim();
    dlg.dataset.done = '1';
    document.getElementById('successClose').focus({ preventScroll: true });
    window.VSP.toast('Sheet opened · ' + lastRef);
  });

  document.getElementById('copyRef').addEventListener('click', function () {
    window.VSP.copy(lastRef + ' — Vespera Chrono bench intake, Atelier 44 Besançon', 'Reference copied');
  });

  /* -------------------------------------------------------- open / close */
  function resetSheet() {
    form.reset();
    clearAll();
    dlg.dataset.done = '0';
    success.setAttribute('aria-hidden', 'true');
  }
  function openSheet() {
    resetSheet();
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
    setTimeout(function () { fName.focus({ preventScroll: true }); }, 60);
  }
  openBtn.addEventListener('click', openSheet);
  document.getElementById('closeIntake').addEventListener('click', function () { dlg.close(); });
  document.getElementById('successClose').addEventListener('click', function () { dlg.close(); });

  dlg.addEventListener('click', function (e) {
    if (e.target === dlg) dlg.close();
  });
  dlg.addEventListener('close', function () {
    resetSheet();
    openBtn.focus({ preventScroll: true });
  });

  /* deep link: service.html#intake opens the sheet only when asked */
  if (location.hash === '#intake-open') openSheet();
})();
