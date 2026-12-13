/* Brume Alpine: three-step pass builder */
(function () {
  'use strict';

  var PASS = {
    day: { label: 'Day pass', price: 54, days: 1 },
    three: { label: '3-day pass', price: 148, days: 3 },
    night: { label: 'Night pass', price: 22, days: 1 },
    season: { label: 'Season pass', price: 690, days: 3 }
  };
  var RENT = {
    skis: { label: 'Skis and boots', price: 34 },
    board: { label: 'Board and boots', price: 38 },
    own: { label: 'Own kit', price: 0 }
  };
  var HELMET = 6;
  var BEACON = 12;
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var state = {
    step: 1, maxStep: 1, pass: 'day', skiers: 2, rental: 'skis', boot: '42',
    ability: 'blue', helmet: false, beacon: false, done: false
  };

  var form = document.querySelector('[data-booking]');
  var panels = Array.prototype.slice.call(document.querySelectorAll('[data-panel]'));
  var stepBtns = Array.prototype.slice.call(document.querySelectorAll('[data-step-go]'));
  var nav = document.querySelector('[data-nav]');
  var backBtn = document.querySelector('[data-back]');
  var nextBtn = document.querySelector('[data-next]');
  var submitBtn = document.querySelector('[data-submit]');
  var progress = document.querySelector('[data-progress]');
  var summaryLines = document.querySelector('[data-summary-lines]');
  var totalEl = document.querySelector('[data-total]');
  var metaEl = document.querySelector('[data-summary-meta]');
  var summaryState = document.querySelector('[data-summary-state]');
  var success = document.querySelector('[data-success]');
  var skiersOut = document.querySelector('[data-skiers]');
  var bootSelect = document.querySelector('[data-boot]');
  var dateInput = document.querySelector('#f-date');

  function money(n) { return n.toLocaleString('en-US'); }
  function dateLabel() {
    var v = dateInput.value;
    if (!v) return 'date to choose';
    var parts = v.split('-');
    return Number(parts[2]) + ' ' + MONTHS[Number(parts[1]) - 1] + ' ' + parts[0];
  }
  function rentalDays() { return PASS[state.pass].days; }

  function totals() {
    var p = PASS[state.pass];
    var r = RENT[state.rental];
    var days = rentalDays();
    var items = [];
    items.push({ label: p.label, sub: state.skiers + (state.skiers === 1 ? ' skier' : ' skiers'), amount: p.price * state.skiers });
    if (state.rental !== 'own') {
      items.push({ label: r.label, sub: state.skiers + ' × ' + days + ' rental ' + (days === 1 ? 'day' : 'days'), amount: r.price * state.skiers * days });
    }
    if (state.helmet) items.push({ label: 'Helmet', sub: state.skiers + ' × ' + days + ' rental ' + (days === 1 ? 'day' : 'days'), amount: HELMET * state.skiers * days });
    if (state.beacon) items.push({ label: 'Avalanche beacon', sub: state.skiers + ' × ' + days + ' rental ' + (days === 1 ? 'day' : 'days'), amount: BEACON * state.skiers * days });
    var total = items.reduce(function (sum, i) { return sum + i.amount; }, 0);
    return { items: items, total: total, days: days };
  }

  function renderSummary() {
    var t = totals();
    summaryLines.innerHTML = t.items.map(function (i) {
      return '<div class="sum-line"><div><span>' + i.label + '</span><small>' + i.sub + '</small></div><b>€' + money(i.amount) + '</b></div>';
    }).join('');
    totalEl.textContent = money(t.total);
    metaEl.textContent = state.skiers + (state.skiers === 1 ? ' skier' : ' skiers') + ' · ' + PASS[state.pass].label + ' · ' + RENT[state.rental].label + ' · ' + dateLabel();
    summaryState.textContent = state.done ? 'Confirmed · held 48 h' : 'Step ' + state.step + ' of 3';
    var formSummary = document.querySelector('[data-form-summary]');
    if (formSummary) {
      formSummary.textContent = state.skiers + (state.skiers === 1 ? ' skier' : ' skiers') + ' · ' + PASS[state.pass].label + ' · ' + RENT[state.rental].label + ' · ' + dateLabel();
    }
    if (bootSelect) bootSelect.disabled = state.rental === 'own';
  }

  function setStep(n) {
    state.step = n;
    panels.forEach(function (p) { p.hidden = Number(p.getAttribute('data-panel')) !== n; });
    stepBtns.forEach(function (btn) {
      var num = Number(btn.getAttribute('data-step-go'));
      btn.setAttribute('aria-current', num === n ? 'step' : 'false');
      btn.setAttribute('data-done', num < n ? 'true' : 'false');
      btn.disabled = num > state.maxStep;
      btn.querySelector('.num').textContent = num < n ? '✓' : '0' + num;
    });
    backBtn.hidden = n === 1;
    nextBtn.hidden = n === 3;
    submitBtn.hidden = n !== 3;
    progress.textContent = 'Step ' + n + ' of 3 · ' + (n === 1 ? 'Pass' : (n === 2 ? 'Rental' : 'Details'));
    renderSummary();
  }

  function goNext() {
    if (state.step < 3) {
      state.maxStep = Math.max(state.maxStep, state.step + 1);
      setStep(state.step + 1);
      return;
    }
    submit();
  }

  /* pass and rental radios */
  document.querySelectorAll('input[name="pass"]').forEach(function (input) {
    input.addEventListener('change', function () {
      state.pass = form.querySelector('input[name="pass"]:checked').value;
      renderSummary();
    });
  });
  document.querySelectorAll('input[name="rental"]').forEach(function (input) {
    input.addEventListener('change', function () {
      state.rental = form.querySelector('input[name="rental"]:checked').value;
      renderSummary();
    });
  });

  /* skiers */
  document.querySelector('[data-skiers-down]').addEventListener('click', function () {
    state.skiers = Math.max(1, state.skiers - 1);
    skiersOut.textContent = state.skiers;
    renderSummary();
    syncSkiers();
  });
  document.querySelector('[data-skiers-up]').addEventListener('click', function () {
    state.skiers = Math.min(6, state.skiers + 1);
    skiersOut.textContent = state.skiers;
    renderSummary();
    syncSkiers();
  });
  function syncSkiers() {
    document.querySelector('[data-skiers-down]').disabled = state.skiers === 1;
    document.querySelector('[data-skiers-up]').disabled = state.skiers === 6;
  }

  /* boot */
  if (bootSelect) {
    bootSelect.addEventListener('change', function () { state.boot = bootSelect.value; });
  }

  /* ability */
  document.querySelectorAll('[data-ability]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.ability = btn.getAttribute('data-ability');
      document.querySelectorAll('[data-ability]').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
    });
  });

  /* toggles */
  document.querySelectorAll('[data-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-toggle');
      state[key] = !state[key];
      btn.setAttribute('aria-checked', state[key] ? 'true' : 'false');
      renderSummary();
    });
  });

  /* date */
  var today = new Date();
  var iso = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
  dateInput.min = iso;
  if (dateInput.value < iso) {
    var soon = new Date(today.getTime() + 7 * 864e5);
    dateInput.value = soon.getFullYear() + '-' + String(soon.getMonth() + 1).padStart(2, '0') + '-' + String(soon.getDate()).padStart(2, '0');
  }
  dateInput.addEventListener('change', renderSummary);

  /* stepper navigation */
  stepBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var n = Number(btn.getAttribute('data-step-go'));
      if (n <= state.maxStep) setStep(n);
    });
  });
  backBtn.addEventListener('click', function () {
    if (state.step > 1) setStep(state.step - 1);
  });
  nextBtn.addEventListener('click', goNext);

  /* validation */
  var fields = [
    { id: 'f-name', key: 'name', ok: function (v) { return v.trim().length >= 2; } },
    { id: 'f-email', key: 'email', ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); } },
    { id: 'f-phone', key: 'phone', ok: function (v) { return v.replace(/\D/g, '').length >= 8; } },
    { id: 'f-date', key: 'date', ok: function (v) { return !!v && v >= iso; } },
    { id: 'f-contact', key: 'contact', ok: function (v) { return v.trim().length >= 3; } }
  ];

  function setFieldError(field, invalid) {
    var input = document.getElementById(field.id);
    var err = document.getElementById('err-' + field.key);
    input.setAttribute('aria-invalid', invalid ? 'true' : 'false');
    if (err) err.setAttribute('data-show', invalid ? 'true' : 'false');
  }

  fields.forEach(function (field) {
    var input = document.getElementById(field.id);
    input.addEventListener('blur', function () { setFieldError(field, !field.ok(input.value)); });
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') setFieldError(field, !field.ok(input.value));
    });
  });
  var terms = document.getElementById('f-terms');
  terms.addEventListener('change', function () {
    document.getElementById('err-terms').setAttribute('data-show', terms.checked ? 'false' : 'true');
  });

  function validateForm() {
    var firstBad = null;
    fields.forEach(function (field) {
      var input = document.getElementById(field.id);
      var good = field.ok(input.value);
      setFieldError(field, !good);
      if (!good && !firstBad) firstBad = input;
    });
    document.getElementById('err-terms').setAttribute('data-show', terms.checked ? 'false' : 'true');
    if (!terms.checked && !firstBad) firstBad = terms;
    if (firstBad) {
      firstBad.focus();
      return false;
    }
    return true;
  }

  function submit() {
    if (!validateForm()) return;
    submitBtn.disabled = true;
    submitBtn.setAttribute('aria-busy', 'true');
    var original = submitBtn.textContent;
    submitBtn.textContent = 'Checking availability…';

    window.setTimeout(function () {
      var parts = dateInput.value.split('-');
      var ref = 'BR-' + parts[1] + parts[2] + '-' + String(1000 + Math.floor(Math.random() * 8999));
      document.querySelector('[data-success-ref]').textContent = ref;
      var name = document.getElementById('f-name').value.trim();
      document.querySelector('[data-success-copy]').textContent = state.skiers + (state.skiers === 1 ? ' pass' : ' passes') + ' for ' + name + ', arriving ' + dateLabel() + '. Show this reference at the ticket hall after 07:45, or at the Belvédère from 08:15. The desk holds the booking for 48 hours.';

      state.done = true;
      panels.forEach(function (p) { p.hidden = true; });
      success.hidden = false;
      nav.hidden = true;
      stepBtns.forEach(function (btn) {
        btn.disabled = true;
        btn.setAttribute('data-done', 'true');
        btn.setAttribute('aria-current', 'false');
        btn.querySelector('.num').textContent = '✓';
      });
      summaryState.textContent = 'Confirmed · held 48 h';
      submitBtn.disabled = false;
      submitBtn.removeAttribute('aria-busy');
      submitBtn.textContent = original;
      if (window.Brume) {
        window.Brume.toast({ title: 'Booking held · ' + ref, text: 'The desk confirms by email within one working day.', tone: 'check', duration: 7000 });
      }
    }, 950);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (state.step === 3) submit();
  });

  document.querySelector('[data-start-over]').addEventListener('click', function () {
    state.done = false;
    state.maxStep = 1;
    success.hidden = true;
    nav.hidden = false;
    document.getElementById('f-name').value = '';
    document.getElementById('f-email').value = '';
    document.getElementById('f-phone').value = '';
    document.getElementById('f-contact').value = '';
    terms.checked = false;
    fields.forEach(function (f) { setFieldError(f, false); });
    document.getElementById('err-terms').setAttribute('data-show', 'false');
    setStep(1);
    renderSummary();
    document.querySelector('.builder').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* accordion */
  document.querySelectorAll('.acc-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.acc-item');
      var open = item.getAttribute('data-open') === 'true';
      document.querySelectorAll('.acc-item').forEach(function (it) {
        it.setAttribute('data-open', 'false');
        it.querySelector('.acc-btn').setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.setAttribute('data-open', 'true');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* rail CTA goes to builder */
  document.querySelectorAll('a[href="#builder"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.getElementById('builder');
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var first = target.querySelector('input:checked');
      if (first) first.focus({ preventScroll: true });
    });
  });

  syncSkiers();
  setStep(1);
  renderSummary();
})();
