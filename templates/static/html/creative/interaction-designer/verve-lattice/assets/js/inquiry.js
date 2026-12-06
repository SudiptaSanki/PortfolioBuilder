/* Verve Lattice — commission enquiry: inline validation and an honest local confirmation. */
(function () {
  'use strict';

  var form = document.querySelector('[data-inquiry]');
  if (!form) return;

  var card = form.closest('.form-card');
  var confirmPanel = card ? card.querySelector('.form-confirm') : null;
  var confirmName = card ? card.querySelector('[data-confirm-name]') : null;
  var againBtn = card ? card.querySelector('[data-form-again]') : null;
  var briefInput = form.querySelector('[data-count]');
  var counter = form.querySelector('[data-count-out]');
  var live = form.querySelector('[data-form-live]');

  var EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

  var RULES = {
    name: function (v) {
      if (!v) return 'Tell us who is writing.';
      if (v.length < 2) return 'A name needs at least two characters.';
      return '';
    },
    email: function (v) {
      if (!v) return 'We need an address to reply to.';
      if (!EMAIL.test(v)) return 'That address looks incomplete.';
      return '';
    },
    scope: function (v) {
      if (!v) return 'Choose the closest kind of work.';
      return '';
    },
    budget: function (v) {
      if (!v) return 'Pick a band, even a rough one.';
      return '';
    },
    brief: function (v) {
      if (!v) return 'A sentence or two is enough to start.';
      if (v.trim().length < 24) return 'A little more detail, 24 characters at least.';
      return '';
    }
  };

  var fields = Object.keys(RULES).map(function (name) {
    return form.querySelector('[name="' + name + '"]');
  }).filter(Boolean);

  function fieldWrap(input) { return input.closest('.f-field'); }
  function errorSlot(input) { return fieldWrap(input) ? fieldWrap(input).querySelector('.f-error') : null; }

  function check(input) {
    var rule = RULES[input.name];
    if (!rule) return true;
    var message = rule(input.value.trim());
    var wrap = fieldWrap(input);
    var slot = errorSlot(input);
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      if (wrap) wrap.classList.add('has-error');
      if (slot) slot.textContent = message;
      return false;
    }
    input.removeAttribute('aria-invalid');
    if (wrap) wrap.classList.remove('has-error');
    if (slot) slot.textContent = '';
    return true;
  }

  var touched = {};

  fields.forEach(function (input) {
    input.addEventListener('blur', function () {
      touched[input.name] = true;
      check(input);
    });
    input.addEventListener('input', function () {
      if (touched[input.name]) check(input);
      if (input === briefInput && counter) {
        counter.textContent = String(input.value.length);
      }
    });
    input.addEventListener('change', function () {
      if (input.tagName === 'SELECT') {
        touched[input.name] = true;
        check(input);
      }
    });
  });

  if (briefInput && counter) {
    counter.textContent = String(briefInput.value.length);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var firstBad = null;
    fields.forEach(function (input) {
      touched[input.name] = true;
      if (!check(input) && !firstBad) firstBad = input;
    });
    if (firstBad) {
      firstBad.focus();
      if (live) live.textContent = 'Some fields need attention before this can be sent.';
      return;
    }
    var name = (form.querySelector('[name="name"]').value || '').trim().split(/\s+/)[0];
    if (confirmName) confirmName.textContent = name || 'there';
    if (card) card.classList.add('is-sent');
    if (live) live.textContent = 'Your brief has been checked. Nothing was transmitted.';
    if (confirmPanel) {
      confirmPanel.setAttribute('tabindex', '-1');
      confirmPanel.focus({ preventScroll: false });
      confirmPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  if (againBtn) {
    againBtn.addEventListener('click', function () {
      form.reset();
      fields.forEach(function (input) {
        input.removeAttribute('aria-invalid');
        var wrap = fieldWrap(input);
        if (wrap) wrap.classList.remove('has-error');
      });
      touched = {};
      if (counter) counter.textContent = '0';
      if (card) card.classList.remove('is-sent');
      var first = form.querySelector('[name="name"]');
      if (first) first.focus();
    });
  }
})();
