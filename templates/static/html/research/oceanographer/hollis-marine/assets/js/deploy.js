/* Hollis Marine — three-step coastal sensor deployment booking */
(function () {
  'use strict';

  var grid = document.getElementById('deployGrid');
  if (!grid) return;

  var steps = Array.prototype.slice.call(document.querySelectorAll('.step'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.step-panel'));
  var form = document.getElementById('charterForm');
  var summary = document.getElementById('summary');
  var confirmPanel = document.getElementById('confirmPanel');
  var state = { step: 1, station: null, sat: false, copper: false, interval: 15 };

  var MOBILISATION = 1900;

  function money(n) {
    return '$' + n.toLocaleString('en-US');
  }

  function panelFor(n) {
    return panels.filter(function (p) { return Number(p.dataset.panel) === n; })[0];
  }

  function setStep(n, focus) {
    state.step = n;
    panels.forEach(function (p) {
      var active = Number(p.dataset.panel) === n;
      p.classList.toggle('is-active', active);
      if (active) p.removeAttribute('hidden'); else p.setAttribute('hidden', '');
    });
    steps.forEach(function (s) {
      var i = Number(s.dataset.goto);
      s.toggleAttribute('aria-current', i === n);
      if (i === n) s.setAttribute('aria-current', 'step');
      s.classList.toggle('is-done', i < n);
      s.disabled = i >= n;
    });
    var status = document.getElementById('sumStatus');
    if (status) status.textContent = 'Step ' + n + ' / 3';
    var bar = document.getElementById('sumBar');
    if (bar) bar.style.width = (n === 1 ? 16 : n === 2 ? 50 : 84) + '%';
    if (focus) {
      var h = panelFor(n) && panelFor(n).querySelector('h2');
      if (h) {
        h.setAttribute('tabindex', '-1');
        h.focus({ preventScroll: false });
      }
    }
  }

  function updateSummary() {
    var base = state.station ? state.station.price : 0;
    var total = base + (state.sat ? 480 : 0) + (state.copper ? 320 : 0);
    var sumStation = document.getElementById('sumStation');
    var sumBase = document.getElementById('sumBase');
    var sumTotal = document.getElementById('sumTotal');
    var sumSat = document.getElementById('sumSat');
    var sumCopper = document.getElementById('sumCopper');
    var rowSat = document.getElementById('rowSat');
    var rowCopper = document.getElementById('rowCopper');
    var note = document.getElementById('sumNote');

    if (sumStation) sumStation.textContent = state.station ? state.station.name : 'Not chosen';
    if (sumBase) sumBase.textContent = base ? money(base) + ' /mo' : '—';
    if (sumSat) sumSat.textContent = '+$480';
    if (sumCopper) sumCopper.textContent = '+$320';
    if (rowSat) rowSat.classList.toggle('is-off', !state.sat);
    if (rowCopper) rowCopper.classList.toggle('is-off', !state.copper);
    if (sumTotal) sumTotal.innerHTML = (total ? money(total) : '$0') + '<small>/mo</small>';
    if (note) {
      note.textContent = state.station
        ? 'Mobilisation ' + money(MOBILISATION) + ' once · first service visit included · logger at ' + state.interval + ' min, quoted at 15 min.'
        : 'Choose a station to see the monthly charter. Prices exclude tax and haul-out repairs.';
    }
  }

  /* station radios */
  document.querySelectorAll('input[name="station"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
      state.station = { name: radio.dataset.name, price: Number(radio.dataset.price), key: radio.value };
      document.getElementById('step1Error').textContent = '';
      updateSummary();
    });
  });

  /* switches */
  document.querySelectorAll('.switch').forEach(function (sw) {
    sw.addEventListener('click', function () {
      var on = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(on));
      if (sw.dataset.toggle === 'sat') state.sat = on;
      if (sw.dataset.toggle === 'copper') state.copper = on;
      updateSummary();
    });
    sw.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        sw.click();
      }
    });
  });

  /* interval */
  document.querySelectorAll('[data-interval]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.interval = Number(btn.dataset.interval);
      document.querySelectorAll('[data-interval]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      updateSummary();
    });
  });

  /* next */
  document.querySelectorAll('[data-next]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = Number(btn.dataset.next);
      if (state.step === 1 && !state.station) {
        var err = document.getElementById('step1Error');
        if (err) err.textContent = 'Pick one of the four stations before continuing.';
        var first = document.querySelector('input[name="station"]');
        if (first) first.focus();
        return;
      }
      setStep(target, true);
    });
  });

  /* back */
  document.querySelectorAll('[data-back]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setStep(Number(btn.dataset.back), true);
    });
  });

  /* stepper label clicks: backward only */
  steps.forEach(function (s) {
    s.addEventListener('click', function () {
      var target = Number(s.dataset.goto);
      if (target < state.step) setStep(target, true);
    });
  });

  /* ---------------- validation ---------------- */
  var msgs = {
    name: 'A name is needed on the charter.',
    org: 'Tell us who the charter is for.',
    email: 'That email does not look complete.',
    phone: 'Use digits, spaces or a leading + only.',
    date: 'Pick a date at least ten days out.',
    depth: 'Between 5 and 400 metres, if you know it.',
    consent: 'Please confirm the weather and deposit terms.'
  };

  function fieldWrap(el) { return el.closest('.field'); }

  function setError(el, key, message) {
    var wrap = el.id === 'fConsent' ? null : fieldWrap(el);
    if (wrap) wrap.classList.toggle('has-error', Boolean(message));
    el.setAttribute('aria-invalid', message ? 'true' : 'false');
    var e = document.getElementById(key);
    if (e) e.textContent = message || '';
  }

  function validate(showAll) {
    var out = [];
    var name = document.getElementById('fName');
    var org = document.getElementById('fOrg');
    var email = document.getElementById('fEmail');
    var phone = document.getElementById('fPhone');
    var date = document.getElementById('fDate');
    var depth = document.getElementById('fDepth');
    var consent = document.getElementById('fConsent');

    var checks = [
      { el: name, key: 'eName', ok: name.value.trim().length >= 2 },
      { el: org, key: 'eOrg', ok: org.value.trim().length >= 2 },
      { el: email, key: 'eEmail', ok: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) },
      { el: phone, key: 'ePhone', ok: phone.value.trim() === '' || /^[+()\d\s.-]{7,}$/.test(phone.value.trim()) },
      { el: date, key: 'eDate', ok: Boolean(date.value) && new Date(date.value + 'T00:00:00') >= minDate() },
      { el: depth, key: 'eDepth', ok: depth.value === '' || (Number(depth.value) >= 5 && Number(depth.value) <= 400) },
      { el: consent, key: 'eConsent', ok: consent.checked }
    ];

    checks.forEach(function (c) {
      if (c.ok) {
        if (showAll) setError(c.el, c.key, '');
        return;
      }
      out.push(c);
      if (showAll) setError(c.el, c.key, msgs[c.key.replace('e', '').toLowerCase()] || 'Check this field.');
    });
    return out;
  }

  function minDate() {
    var d = new Date();
    d.setDate(d.getDate() + 10);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  var dateInput = document.getElementById('fDate');
  if (dateInput) {
    var m = minDate();
    var iso = m.getFullYear() + '-' + String(m.getMonth() + 1).padStart(2, '0') + '-' + String(m.getDate()).padStart(2, '0');
    dateInput.min = iso;
  }

  ['fName', 'fOrg', 'fEmail', 'fPhone', 'fDate', 'fDepth'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('blur', function () { validate(true); });
    el.addEventListener('input', function () {
      if (fieldWrap(el) && fieldWrap(el).classList.contains('has-error')) validate(true);
    });
  });
  var consent = document.getElementById('fConsent');
  if (consent) consent.addEventListener('change', function () { validate(true); });

  /* ---------------- submit ---------------- */
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = validate(true);
      if (bad.length) {
        var first = bad[0].el;
        if (first.focus) first.focus();
        return;
      }
      var btn = document.getElementById('submitBtn');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Reserving…';
      }
      setTimeout(function () {
        finish();
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = 'Reserve survey window <svg viewBox="0 0 14 10" fill="none" aria-hidden="true"><path d="M1 5h11M8 1l4 4-4 4" stroke="currentColor" stroke-width="1.3"/></svg>';
        }
      }, 620);
    });
  }

  function finish() {
    var year = new Date().getFullYear().toString().slice(-2);
    var month = String(new Date().getMonth() + 1).padStart(2, '0');
    var ref = 'HM-DEP-' + year + month + '-' + String(Math.floor(100 + Math.random() * 900));
    var total = (state.station ? state.station.price : 0) + (state.sat ? 480 : 0) + (state.copper ? 320 : 0);
    var date = document.getElementById('fDate').value;
    var pretty = date ? new Date(date + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
    var payload = ['Iridium core'];
    if (state.sat) payload.push('satellite telemetry');
    if (state.copper) payload.push('copper antifoul');
    payload.push(state.interval + ' min logger');

    document.getElementById('confirmRef').textContent = ref;
    document.getElementById('confirmRefSmall').textContent = ref;
    document.getElementById('confirmList').innerHTML =
      '<dt>Station</dt><dd>' + (state.station ? state.station.name : '—') + '</dd>' +
      '<dt>Payload</dt><dd>' + payload.join(', ') + '</dd>' +
      '<dt>Window</dt><dd>' + pretty + '</dd>' +
      '<dt>Charter</dt><dd>' + money(total) + ' per month, plus ' + money(MOBILISATION) + ' mobilisation</dd>' +
      '<dt>Contact</dt><dd>' + document.getElementById('fName').value.trim() + ' · ' + document.getElementById('fEmail').value.trim() + '</dd>';

    panels.forEach(function (p) { p.setAttribute('hidden', ''); p.classList.remove('is-active'); });
    grid.classList.add('is-done');
    if (summary) summary.hidden = true;
    confirmPanel.removeAttribute('hidden');
    var bar = document.getElementById('sumBar');
    if (bar) bar.style.width = '100%';
    var status = document.getElementById('sumStatus');
    if (status) status.textContent = 'Reserved';
    confirmPanel.setAttribute('tabindex', '-1');
    confirmPanel.focus({ preventScroll: true });
    confirmPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (window.HMToast) {
      window.HMToast({ id: ref, body: 'Survey window reserved. We will call within one working day.' });
    }
  }

  var startOver = document.getElementById('startOver');
  if (startOver) {
    startOver.addEventListener('click', function () {
      form.reset();
      state = { step: 1, station: null, sat: false, copper: false, interval: 15 };
      document.querySelectorAll('.switch').forEach(function (s) { s.setAttribute('aria-checked', 'false'); });
      document.querySelectorAll('[data-interval]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.dataset.interval === '15'));
      });
      document.querySelectorAll('.field').forEach(function (f) { f.classList.remove('has-error'); });
      document.querySelectorAll('.err').forEach(function (e) { e.textContent = ''; });
      grid.classList.remove('is-done');
      if (summary) summary.hidden = false;
      confirmPanel.setAttribute('hidden', '');
      updateSummary();
      setStep(1, true);
    });
  }

  /* ---------------- accordion ---------------- */
  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var open = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('is-open');
        i.querySelector('.faq-btn').setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  setStep(1, false);
  updateSummary();
})();
