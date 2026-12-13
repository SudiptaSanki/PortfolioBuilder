/* Commission flow: stepper, validation, live estimate, accordion, success */
(function () {
  'use strict';

  var form = document.getElementById('commission-form');
  var panels = document.querySelectorAll('[data-panel]');
  var steps = document.querySelectorAll('.step');
  var bars = document.querySelectorAll('.step__bar');
  var step = 1;

  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

  /* ---------- estimate ---------- */
  var lip = document.getElementById('lip');
  var profile = document.getElementById('profile');
  var note = document.getElementById('note');
  var alloy = document.getElementById('alloy');
  var win = document.getElementById('window');
  var delivery = document.getElementById('delivery');
  var optClapper = document.getElementById('opt-clapper');
  var optRecord = document.getElementById('opt-record');
  var optTune = document.getElementById('opt-tune');

  var PROFILE_NAME = { bourdon: 'Bourdon', church: 'Church bell', carillon: 'Carillon bell', clock: 'Clock bell' };

  function massNow() {
    var mm = Number(lip.value) || 0;
    var kg = Math.pow(mm / 1000, 3) * 480;
    if (profile.value === 'bourdon') kg *= 1.12;
    if (profile.value === 'carillon') kg *= 0.82;
    if (profile.value === 'clock') kg *= 0.9;
    return Math.max(20, Math.round(kg / 5) * 5);
  }

  function updateSummary() {
    var mass = massNow();
    var alloyName = alloy.value === 'cusn20' ? 'CuSn20' : alloy.value === 'cusn24' ? 'CuSn24' : 'CuSn22';
    var lo = mass * 280, hi = mass * 340;
    if (alloy.value === 'cusn20') { lo *= 1.04; hi *= 1.04; }
    if (alloy.value === 'cusn24') { lo *= 1.07; hi *= 1.08; }
    if (!optClapper.checked) { lo -= mass * 14; hi -= mass * 14; }
    if (delivery.value === 'Collection, Malmö') { lo -= 18000; hi -= 18000; }
    if (delivery.value === 'Rigging, Nordics') { lo += 45000; hi += 52000; }
    if (optRecord.checked) { lo += 24000; hi += 24000; }
    if (optTune.checked) { lo += 38000; hi += 42000; }
    lo = Math.max(0, Math.round(lo / 1000) * 1000);
    hi = Math.max(0, Math.round(hi / 1000) * 1000);

    var extras = (optClapper.checked ? 1 : 0) + (optRecord.checked ? 1 : 0) + (optTune.checked ? 1 : 0);
    var weeks = 14 + (optTune.checked ? 3 : 0) + (optRecord.checked ? 2 : 0) + (delivery.value === 'Rigging, Nordics' ? 2 : delivery.value === 'Rigging, Sweden' ? 1 : 0);

    document.getElementById('sum-profile').textContent = PROFILE_NAME[profile.value] || 'Bell';
    document.getElementById('sum-note').textContent = note.value;
    document.getElementById('sum-lip').textContent = fmt(Number(lip.value) || 0) + ' mm';
    document.getElementById('sum-mass').textContent = fmt(mass) + ' kg';
    document.getElementById('sum-alloy').textContent = alloyName;
    document.getElementById('sum-pour').textContent = (win.value || 'Apr 2027').replace(' 20', ' \u2019');
    document.getElementById('sum-extras').textContent = extras + ' of 3';
    document.getElementById('sum-price').textContent = fmt(lo) + ' – ' + fmt(hi) + ' SEK';
    document.getElementById('sum-lead').textContent = weeks + ' weeks';
  }

  [profile, note, alloy, win, delivery, optClapper, optRecord, optTune].forEach(function (el) {
    el.addEventListener('change', updateSummary);
  });
  lip.addEventListener('input', updateSummary);
  updateSummary();

  /* ---------- validation ---------- */
  function fieldError(input, errId, msg) {
    input.setAttribute('aria-invalid', 'true');
    var e = errId ? document.getElementById(errId) : null;
    if (e) e.textContent = msg;
  }
  function clearError(input, errId) {
    input.removeAttribute('aria-invalid');
    var e = errId ? document.getElementById(errId) : null;
    if (e) e.textContent = '';
  }
  function validLip() {
    var v = Number(lip.value);
    if (!lip.value || isNaN(v)) { fieldError(lip, 'lip-err', 'Give the lip diameter in millimetres.'); return false; }
    if (v < 300 || v > 2400) { fieldError(lip, 'lip-err', 'The bay casts between 300 and 2 400 mm.'); return false; }
    clearError(lip, 'lip-err');
    return true;
  }
  function validName() {
    if (!document.getElementById('name').value.trim()) {
      fieldError(document.getElementById('name'), 'name-err', 'A name lets us address the drawing.');
      return false;
    }
    clearError(document.getElementById('name'), 'name-err');
    return true;
  }
  function validEmail() {
    var el = document.getElementById('email');
    var v = el.value.trim();
    if (!v) { fieldError(el, 'email-err', 'We send the quote here.'); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { fieldError(el, 'email-err', 'That address looks incomplete.'); return false; }
    clearError(el, 'email-err');
    return true;
  }
  function validConsent() {
    var c = document.getElementById('consent');
    var e = document.getElementById('consent-err');
    if (!c.checked) { e.textContent = 'Please tick the contact consent so we may reply.'; return false; }
    e.textContent = '';
    return true;
  }

  lip.addEventListener('blur', validLip);
  lip.addEventListener('input', function () { if (lip.getAttribute('aria-invalid') === 'true') validLip(); });
  document.getElementById('name').addEventListener('blur', validName);
  document.getElementById('name').addEventListener('input', function () { if (this.getAttribute('aria-invalid') === 'true') validName(); });
  document.getElementById('email').addEventListener('blur', validEmail);
  document.getElementById('email').addEventListener('input', function () { if (this.getAttribute('aria-invalid') === 'true') validEmail(); });
  document.getElementById('consent').addEventListener('change', validConsent);

  /* ---------- steps ---------- */
  function paintSteps() {
    for (var i = 0; i < steps.length; i++) {
      var n = Number(steps[i].getAttribute('data-step'));
      if (n === step) steps[i].setAttribute('aria-current', 'step');
      else steps[i].removeAttribute('aria-current');
      if (n < step) steps[i].setAttribute('data-done', 'true');
      else steps[i].removeAttribute('data-done');
    }
    for (var j = 0; j < bars.length; j++) {
      var b = Number(bars[j].getAttribute('data-bar'));
      if (b < step) bars[j].setAttribute('data-done', 'true');
      else bars[j].removeAttribute('data-done');
    }
    for (var k = 0; k < panels.length; k++) {
      panels[k].hidden = Number(panels[k].getAttribute('data-panel')) !== step;
    }
    var anchor = document.querySelector('.stepper');
    if (anchor && step > 1) {
      var top = anchor.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: top, behavior: (window.MB && window.MB.reduce) ? 'auto' : 'smooth' });
    }
  }
  function go(n) {
    step = n;
    paintSteps();
    var current = document.querySelector('[data-panel="' + n + '"]');
    if (current) {
      var h = current.querySelector('h2');
      if (h) h.setAttribute('tabindex', '-1');
    }
  }

  document.getElementById('to-step-2').addEventListener('click', function () {
    if (!validLip()) { lip.focus(); document.getElementById('status-1').textContent = 'Check the lip diameter.'; return; }
    document.getElementById('status-1').textContent = '';
    go(2);
  });
  document.getElementById('to-step-3').addEventListener('click', function () { go(3); });
  document.getElementById('back-1').addEventListener('click', function () { go(1); });
  document.getElementById('back-2').addEventListener('click', function () { go(2); });

  /* ---------- submit ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var okLip = validLip();
    var okName = validName();
    var okEmail = validEmail();
    var okConsent = validConsent();
    if (!okLip || !okName || !okEmail || !okConsent) {
      go(okLip ? 3 : 1);
      var target = !okLip ? lip : !okName ? document.getElementById('name') : !okEmail ? document.getElementById('email') : document.getElementById('consent');
      setTimeout(function () { target.focus(); }, 260);
      document.getElementById('status-3').textContent = 'Some details need a look before this can go.';
      return;
    }
    var btn = document.getElementById('submit-btn');
    btn.disabled = true;
    btn.textContent = 'Sending…';
    document.getElementById('status-3').textContent = '';

    window.setTimeout(function () {
      form.hidden = true;
      document.querySelector('.stepper').hidden = true;
      var done = document.getElementById('done');
      done.hidden = false;
      var email = document.getElementById('email').value.trim();
      var d = new Date();
      var ref = 'MB-' + String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(Math.floor(1000 + Math.random() * 9000));
      document.getElementById('done-ref').textContent = ref;
      document.getElementById('done-pour').textContent = win.value;
      document.getElementById('done-email').textContent = email;
      document.getElementById('done-what').textContent = 'a ' + note.value + ' ' + (PROFILE_NAME[profile.value] || 'bell').toLowerCase() + ', ' + fmt(massNow()) + ' kg at the pour';
      done.scrollIntoView({ behavior: (window.MB && window.MB.reduce) ? 'auto' : 'smooth', block: 'center' });
      if (window.MBToast) window.MBToast('Commission request sent', 'Ref ' + ref + ' · reply within two working days');
      btn.textContent = 'Send commission request';
      btn.disabled = false;
    }, 900);
  });

  /* ---------- carry a profile draft ---------- */
  try {
    var carried = JSON.parse(sessionStorage.getItem('mb-draft') || '[]');
    if (carried.length) {
      window.setTimeout(function () {
        if (window.MBToast) window.MBToast('Draft carried over', carried.length + ' component' + (carried.length === 1 ? '' : 's') + ' from Profiles · adjust the switches');
      }, 700);
    }
  } catch (err) {}

  /* ---------- accordion ---------- */
  var accBtns = document.querySelectorAll('.acc__btn');
  for (var a = 0; a < accBtns.length; a++) {
    accBtns[a].addEventListener('click', function (e) {
      var btn = e.currentTarget;
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (open) {
        panel.style.height = panel.scrollHeight + 'px';
        requestAnimationFrame(function () { panel.style.height = '0px'; });
      } else {
        panel.style.height = panel.scrollHeight + 'px';
        panel.addEventListener('transitionend', function once() {
          panel.removeEventListener('transitionend', once);
          if (btn.getAttribute('aria-expanded') === 'true') panel.style.height = 'auto';
        });
      }
    });
  }
  window.addEventListener('resize', function () {
    for (var i = 0; i < accBtns.length; i++) {
      if (accBtns[i].getAttribute('aria-expanded') === 'true') {
        var p = document.getElementById(accBtns[i].getAttribute('aria-controls'));
        p.style.height = 'auto';
      }
    }
  });
})();
