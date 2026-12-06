/* Paloma Studio — commission form: blur validation and confirmation */
(function () {
  'use strict';

  var form = document.getElementById('commission-form');
  if (!form) return;

  var card = document.getElementById('form-card');
  var success = document.getElementById('form-success');
  var summary = document.getElementById('form-summary');
  var brief = document.getElementById('f-brief');
  var counter = document.getElementById('brief-count');
  var refEl = document.getElementById('success-ref');
  var sendAnother = document.getElementById('send-another');

  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var fields = {
    name: {
      input: document.getElementById('f-name'),
      error: document.getElementById('e-name'),
      test: function (v) { return v.trim().length >= 2; },
      message: 'Please add a name we can reply to.'
    },
    email: {
      input: document.getElementById('f-email'),
      error: document.getElementById('e-email'),
      test: function (v) { return EMAIL.test(v.trim()); },
      message: 'That address looks incomplete. Check for a typo.'
    },
    type: {
      input: document.getElementById('f-type'),
      error: document.getElementById('e-type'),
      test: function (v) { return v !== ''; },
      message: 'Choose the closest discipline.'
    },
    brief: {
      input: brief,
      error: document.getElementById('e-brief'),
      test: function (v) { return v.trim().length >= 40; },
      message: 'A couple of sentences is enough. Forty characters minimum.'
    }
  };

  function wrapper(input) {
    return input.closest('.field');
  }

  function setError(key, show) {
    var field = fields[key];
    var wrap = wrapper(field.input);
    if (!wrap) return;
    wrap.classList.toggle('is-invalid', show);
    field.input.setAttribute('aria-invalid', show ? 'true' : 'false');
    field.error.textContent = show ? field.message : '';
  }

  function validate(key, silent) {
    var field = fields[key];
    var ok = field.test(field.input.value);
    if (!silent) setError(key, !ok);
    return ok;
  }

  Object.keys(fields).forEach(function (key) {
    var input = fields[key].input;
    if (!input) return;
    input.addEventListener('blur', function () { validate(key, false); });
    input.addEventListener('input', function () {
      if (wrapper(input).classList.contains('is-invalid')) validate(key, false);
    });
    input.addEventListener('change', function () {
      if (wrapper(input).classList.contains('is-invalid')) validate(key, false);
    });
  });

  if (brief && counter) {
    brief.addEventListener('input', function () {
      counter.textContent = brief.value.length + ' / 700';
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = [];
    Object.keys(fields).forEach(function (key) {
      if (!validate(key, false)) bad.push(key);
    });

    if (bad.length) {
      summary.textContent = bad.length === 1
        ? 'One field needs attention. It is marked below.'
        : bad.length + ' fields need attention. They are marked below.';
      summary.classList.add('is-shown');
      var first = fields[bad[0]].input;
      if (first) first.focus({ preventScroll: false });
      return;
    }

    summary.classList.remove('is-shown');
    var now = new Date();
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var dd = String(now.getDate()).padStart(2, '0');
    var ticket = String(Math.floor(Math.random() * 90) + 10);
    if (refEl) refEl.textContent = 'Reference \u00B7 PS-' + mm + dd + '-' + ticket;

    if (card) card.style.display = 'none';
    if (success) {
      success.classList.add('is-shown');
      success.focus({ preventScroll: true });
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  if (sendAnother) {
    sendAnother.addEventListener('click', function () {
      form.reset();
      Object.keys(fields).forEach(function (key) {
        setError(key, false);
        var input = fields[key].input;
        if (input) input.removeAttribute('aria-invalid');
      });
      if (counter) counter.textContent = '0 / 700';
      if (success) success.classList.remove('is-shown');
      if (card) card.style.display = '';
      var name = document.getElementById('f-name');
      if (name) name.focus({ preventScroll: false });
    });
  }
})();
