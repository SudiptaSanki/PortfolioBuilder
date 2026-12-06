/* Solstice Prism — inquiry form: blur validation, inline errors,
   and an in-place confirmation. Nothing leaves the page. */
(function () {
  'use strict';

  var form = document.getElementById('inquiryForm');
  if (!form) return;

  var confirmBox = document.getElementById('formConfirm');
  var confirmText = document.getElementById('confirmText');
  var sendAnother = document.getElementById('sendAnother');
  var fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    kind: document.getElementById('kind'),
    timing: document.getElementById('timing'),
    message: document.getElementById('message')
  };

  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function fieldWrap(el) {
    return el ? el.closest('.field') : null;
  }

  function validators() {
    return {
      name: function (value) { return value.trim().length >= 2; },
      email: function (value) { return EMAIL.test(value.trim()); },
      kind: function () { return true; },
      timing: function () { return true; },
      message: function (value) { return value.trim().length >= 12; }
    };
  }

  function check(key) {
    var el = fields[key];
    if (!el) return true;
    var ok = validators()[key](el.value);
    var wrap = fieldWrap(el);
    if (wrap) wrap.classList.toggle('has-error', !ok && el.value.trim().length > 0);
    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    return ok;
  }

  Object.keys(fields).forEach(function (key) {
    var el = fields[key];
    if (!el) return;
    el.addEventListener('blur', function () { check(key); });
    el.addEventListener('input', function () {
      var wrap = fieldWrap(el);
      if (wrap && wrap.classList.contains('has-error')) check(key);
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var ok = true;
    var firstBad = null;

    Object.keys(fields).forEach(function (key) {
      var el = fields[key];
      if (!el) return;
      var valid = validators()[key](el.value);
      var wrap = fieldWrap(el);
      if (wrap) wrap.classList.toggle('has-error', !valid);
      el.setAttribute('aria-invalid', valid ? 'false' : 'true');
      if (!valid) {
        ok = false;
        if (!firstBad) firstBad = el;
      }
    });

    if (!ok) {
      if (firstBad) firstBad.focus();
      return;
    }

    var name = fields.name.value.trim().split(/\s+/)[0];
    if (confirmText) {
      confirmText.textContent = 'Thank you, ' + name + '. We read every note on the day it arrives and answer within two working days.';
    }
    form.classList.add('is-sent');
    if (confirmBox) confirmBox.classList.add('is-on');
    if (sendAnother) {
      sendAnother.focus({ preventScroll: true });
    } else if (confirmBox) {
      confirmBox.setAttribute('tabindex', '-1');
      confirmBox.focus({ preventScroll: true });
    }
  });

  if (sendAnother) {
    sendAnother.addEventListener('click', function () {
      form.reset();
      Object.keys(fields).forEach(function (key) {
        var el = fields[key];
        if (el) {
          el.setAttribute('aria-invalid', 'false');
          var wrap = fieldWrap(el);
          if (wrap) wrap.classList.remove('has-error');
        }
      });
      form.classList.remove('is-sent');
      if (confirmBox) confirmBox.classList.remove('is-on');
      if (fields.name) fields.name.focus();
    });
  }
})();
