/* Nori & Co. — commission wizard
   Three gated steps, live estimate, real validation.
   No data leaves the page; the confirmation is local. */
(function () {
  'use strict';

  var form = document.getElementById('commissionForm');
  if (!form) return;

  var panels = Array.prototype.slice.call(form.querySelectorAll('.panel'));
  var stepEls = Array.prototype.slice.call(document.querySelectorAll('[data-step-it]'));
  var bar = document.getElementById('stepBar');
  var status = document.getElementById('stepStatus');
  var backBtn = document.getElementById('backBtn');
  var nextBtn = document.getElementById('nextBtn');
  var navHint = document.getElementById('navHint');
  var formNav = document.getElementById('formNav');
  var success = document.getElementById('success');
  var step = 1;

  var extras = { wrap: 90, card: 40, express: 180, workshop: 450 };
  var labels = { frost: 'Frost & spruce', holly: 'Holly & gold', madder: 'Madder & walnut', indigo: 'Indigo & frost' };

  function kr(n) { return n.toLocaleString('nb-NO').replace(/\u00a0/g, ' ') + ' kr'; }
  function objectOpt() { return form.querySelector('input[name="object"]:checked'); }
  function paletteOpt() { return form.querySelector('input[name="palette"]:checked'); }

  function totals() {
    var o = objectOpt();
    var base = Number(o ? o.dataset.base : 900);
    var pair = document.getElementById('pair').checked;
    var wrap = document.getElementById('wrap').checked;
    var card = document.getElementById('card').checked;
    var express = document.getElementById('express').checked;
    var ws = document.getElementById('workshopSeat').checked;
    var sum = (pair ? Math.round(base * 2 * 0.85) : base) + (wrap ? extras.wrap : 0) +
      (card ? extras.card : 0) + (express ? extras.express : 0) + (ws ? extras.workshop : 0);
    return { base: base, pair: pair, wrap: wrap, card: card, express: express, ws: ws, sum: sum };
  }

  function paintSummary() {
    var t = totals();
    var o = objectOpt();
    var p = paletteOpt();
    document.getElementById('sumObject').textContent = o ? o.dataset.label : '—';
    document.getElementById('sumPalette').textContent = p ? labels[p.value] : '—';
    document.getElementById('sumTotal').textContent = kr(t.sum);
    document.getElementById('revObject').textContent = o ? o.dataset.label : '—';
    document.getElementById('revPalette').textContent = p ? labels[p.value] : '—';
    document.getElementById('revTotal').textContent = kr(t.sum);

    function row(id, on, val) {
      var el = document.getElementById(id);
      el.classList.toggle('is-mut', !on);
      el.querySelector('b').textContent = on ? val : '—';
    }
    row('sumPairRow', t.pair, kr(Math.round(t.base * 2 * 0.85)));
    row('sumWrapRow', t.wrap, kr(extras.wrap));
    row('sumCardRow', t.card, kr(extras.card));
    row('sumExpressRow', t.express, kr(extras.express));
    row('sumWorkshopRow', t.ws, kr(extras.workshop));

    var list = [];
    if (t.pair) list.push('a pair');
    if (t.wrap) list.push('gift wrap');
    if (t.card) list.push('written card');
    if (t.express) list.push('express bench');
    if (t.ws) list.push('workshop seat');
    document.getElementById('revExtras').textContent = list.length ? list.join(' · ') : 'None';
  }

  function setStep(n, focus) {
    step = n;
    panels.forEach(function (p) { p.hidden = Number(p.dataset.panel) !== n; });
    stepEls.forEach(function (el, i) {
      el.classList.toggle('is-on', i + 1 === n);
      el.classList.toggle('is-done', i + 1 < n);
    });
    bar.style.width = (n / 3) * 100 + '%';
    status.textContent = 'Step 0' + n + ' of 03 — ' + (n === 1 ? 'the object' : n === 2 ? 'fibre & palette' : 'details');
    backBtn.hidden = n === 1;
    nextBtn.innerHTML = n === 3
      ? 'Send the commission <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>'
      : 'Continue <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
    navHint.textContent = n === 1 ? 'Step 01 · pick one object' : n === 2 ? 'Step 02 · colour and extras' : 'Step 03 · nothing shared';
    if (focus) {
      var w = document.getElementById('form');
      var top = w.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  backBtn.addEventListener('click', function () { if (step > 1) setStep(step - 1, true); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (step < 3) {
      if (step === 1 && !objectOpt()) {
        window.noriToast('Pick an object', 'Choose the nearest thing; you can describe the rest later.', 'info');
        return;
      }
      setStep(step + 1, true);
      return;
    }
    if (!validate()) {
      window.noriToast('A few fields need a look', 'The line in red says what to change.', 'info');
      return;
    }
    finish();
  });

  /* ---------- validation ---------- */
  function bad(input, message, errId) {
    var field = input.closest('.field') || input.closest('.check');
    if (field) field.classList.add('is-bad');
    input.setAttribute('aria-invalid', 'true');
    var err = document.getElementById(errId);
    if (err) err.textContent = message;
    return false;
  }
  function good(input) {
    var field = input.closest('.field') || input.closest('.check');
    if (field) field.classList.remove('is-bad');
    input.removeAttribute('aria-invalid');
    var err = input.getAttribute('aria-describedby');
    if (err) { var el = document.getElementById(err); if (el) el.textContent = ''; }
    return true;
  }

  var nameEl = document.getElementById('fname');
  var emailEl = document.getElementById('femail');
  var dateEl = document.getElementById('fdate');
  var consentEl = document.getElementById('fconsent');

  function validate() {
    var ok = true;
    if (nameEl.value.trim().length < 2) ok = bad(nameEl, 'Tell us who to address it to.', 'fnameErr');
    else good(nameEl);

    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(emailEl.value.trim())) ok = bad(emailEl, 'That email will not reach you. Check the spelling.', 'femailErr');
    else good(emailEl);

    if (dateEl.value) {
      var d = new Date(dateEl.value + 'T00:00:00');
      var min = new Date(); min.setHours(0, 0, 0, 0);
      if (d < min) ok = bad(dateEl, 'That date has already passed.', 'fdateErr');
      else good(dateEl);
    } else good(dateEl);

    if (!consentEl.checked) {
      consentEl.closest('.check').classList.add('is-bad');
      document.getElementById('fconsentErr').textContent = 'Please tick this so we can write back.';
      ok = false;
    } else {
      consentEl.closest('.check').classList.remove('is-bad');
      document.getElementById('fconsentErr').textContent = '';
    }
    if (!ok) {
      var firstBad = form.querySelector('.is-bad input, .is-bad textarea, input[aria-invalid="true"]');
      if (firstBad) firstBad.focus({ preventScroll: false });
    }
    return ok;
  }

  nameEl.addEventListener('blur', function () {
    if (nameEl.value.trim().length === 0) good(nameEl);
    else if (nameEl.value.trim().length < 2) bad(nameEl, 'Two letters at least.', 'fnameErr');
    else good(nameEl);
  });
  emailEl.addEventListener('blur', function () {
    if (!emailEl.value) return good(emailEl);
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(emailEl.value.trim())) bad(emailEl, 'That email will not reach you.', 'femailErr');
    else good(emailEl);
  });
  consentEl.addEventListener('change', function () {
    if (consentEl.checked) {
      consentEl.closest('.check').classList.remove('is-bad');
      document.getElementById('fconsentErr').textContent = '';
    }
  });

  dateEl.min = new Date().toISOString().slice(0, 10);

  /* ---------- finish ---------- */
  function finish() {
    var t = totals();
    var o = objectOpt();
    var ref = 'N—2612-' + String(12 - Math.floor(Math.random() * 9)).padStart(3, '0');
    document.getElementById('successRef').textContent = ref;
    formNav.style.display = 'none';
    document.getElementById('stepStatus').textContent = 'Received · a person reads it next';
    panels.forEach(function (p) { p.hidden = true; });
    success.classList.add('is-on');
    window.noriToast('Commission received', ref + ' · ' + (o ? o.dataset.label : 'piece') + ' · ' + kr(t.sum) + ' estimated.', 'check');
    document.getElementById('success').scrollIntoView({ behavior: 'smooth', block: 'center' });
    try { sessionStorage.setItem('nori-last-ref', ref); } catch (e) {}
  }

  document.getElementById('againBtn').addEventListener('click', function () {
    success.classList.remove('is-on');
    formNav.style.display = '';
    form.reset();
    document.getElementById('wrap').checked = true;
    paintSummary();
    setStep(1, true);
  });

  /* ---------- live summary ---------- */
  form.addEventListener('change', function (e) {
    if (e.target.matches('input')) paintSummary();
  });
  form.addEventListener('input', function (e) {
    if (e.target === nameEl || e.target === emailEl) paintSummary();
  });

  /* ---------- accordion ---------- */
  var acc = document.getElementById('acc');
  if (acc) {
    acc.addEventListener('click', function (e) {
      var btn = e.target.closest('.acc__btn');
      if (!btn) return;
      var item = btn.closest('.acc__item');
      var open = btn.getAttribute('aria-expanded') === 'true';
      acc.querySelectorAll('.acc__item').forEach(function (it) {
        it.classList.remove('is-open');
        it.querySelector('.acc__btn').setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  /* ---------- workshop ---------- */
  document.getElementById('addWorkshop').addEventListener('click', function () {
    var s = document.getElementById('workshopSeat');
    s.checked = true;
    paintSummary();
    setStep(2, true);
    window.noriToast('Seat added', 'Saturday 20 December, 18:00. Three seats left; it is held with the commission.', 'check');
  });

  paintSummary();
  setStep(1, false);
})();
