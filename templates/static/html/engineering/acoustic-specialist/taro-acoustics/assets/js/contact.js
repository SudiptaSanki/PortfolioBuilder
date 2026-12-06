/* Taro Acoustics · acoustic brief form: blur validation, counter, receipt, reset. */
(function () {
  'use strict';

  var form = document.getElementById('brief');
  if (!form) return;

  var receipt = document.getElementById('receipt');
  var status = form.querySelector('[data-status]');
  var card = document.querySelector('.form-card');
  var touched = {};
  var receiptNumber = '';

  var fields = {
    name: document.getElementById('f-name'),
    email: document.getElementById('f-email'),
    org: document.getElementById('f-org'),
    type: document.getElementById('f-type'),
    volume: document.getElementById('f-volume'),
    when: document.getElementById('f-when'),
    message: document.getElementById('f-message')
  };

  function wrapOf(name) { return form.querySelector('[data-field="' + name + '"]'); }
  function errOf(name) { return document.getElementById('err-' + name); }

  function setError(name, message) {
    var wrap = wrapOf(name);
    var err = errOf(name);
    var input = fields[name];
    if (!wrap || !err || !input) return;
    if (message) {
      wrap.setAttribute('data-invalid', 'true');
      err.textContent = message;
      err.hidden = false;
      input.setAttribute('aria-invalid', 'true');
    } else {
      wrap.removeAttribute('data-invalid');
      err.textContent = '';
      err.hidden = true;
      input.removeAttribute('aria-invalid');
    }
  }

  function validate(name) {
    var v = (fields[name].value || '').trim();
    if (name === 'name') {
      if (!v) return 'Enter the name we should reply to.';
      if (v.length < 2) return 'That name is too short. Two characters or more, please.';
      return '';
    }
    if (name === 'email') {
      if (!v) return 'Enter an email address for the reply.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'That address is missing an @ or a domain. Check it once.';
      return '';
    }
    if (name === 'type') {
      if (!v) return 'Choose the kind of room or project.';
      return '';
    }
    if (name === 'volume') {
      if (!v) return '';
      var n = Number(v);
      if (!isFinite(n) || n < 20 || n > 20000) return 'Enter a volume between 20 and 20,000 m³, or leave it blank.';
      return '';
    }
    if (name === 'message') {
      if (!v) return 'Tell us what the room has to do.';
      if (v.length < 40) return 'A few more words. At least 40 characters helps us reply properly.';
      if (v.length > 900) return 'That is over 900 characters. Trim it, or email the long version to the studio.';
      return '';
    }
    return '';
  }

  function check(name) {
    var msg = validate(name);
    setError(name, msg);
    return !msg;
  }

  /* only validate a field once the person has left it, then live after that */
  ['name', 'email', 'org', 'type', 'volume', 'when', 'message'].forEach(function (name) {
    var input = fields[name];
    if (!input) return;
    input.addEventListener('blur', function () {
      touched[name] = true;
      if (name === 'org' || name === 'when') return;
      check(name);
    });
    input.addEventListener('input', function () {
      if (name === 'message') updateCounter();
      if (touched[name] && name !== 'org' && name !== 'when') check(name);
      if (status) status.textContent = '';
    });
    input.addEventListener('change', function () {
      if (touched[name] && name !== 'org' && name !== 'when') check(name);
    });
  });

  /* counter */
  var counter = document.getElementById('counter');
  var countEl = counter ? counter.querySelector('[data-count]') : null;
  var counterLead = counter ? counter.querySelector('span') : null;

  function updateCounter() {
    var len = fields.message.value.length;
    if (countEl) countEl.textContent = len + ' / 900';
    if (counter) {
      counter.classList.toggle('is-near', len >= 800 && len <= 900);
      counter.classList.toggle('is-over', len > 900);
    }
    if (counterLead) {
      if (len === 0) counterLead.textContent = 'At least 40 characters';
      else if (len < 40) counterLead.textContent = (40 - len) + ' characters to go';
      else if (len > 900) counterLead.textContent = (len - 900) + ' over the limit';
      else counterLead.textContent = 'Ready for the studio';
    }
  }
  updateCounter();

  function clearAll() {
    touched = {};
    Object.keys(fields).forEach(function (name) {
      if (fields[name]) fields[name].removeAttribute('aria-invalid');
      setError(name, '');
    });
    updateCounter();
    if (status) status.textContent = '';
  }

  /* submit */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var names = ['name', 'email', 'type', 'volume', 'message'];
    var bad = [];
    names.forEach(function (name) {
      touched[name] = true;
      if (!check(name)) bad.push(name);
    });

    if (bad.length) {
      if (status) {
        status.removeAttribute('data-tone');
        status.textContent = bad.length + (bad.length === 1 ? ' field needs' : ' fields need') + ' attention. Start with the highlighted one.';
      }
      var first = fields[bad[0]];
      if (first) {
        first.focus();
        first.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
      return;
    }

    if (status) status.textContent = '';
    showReceipt();
  });

  form.addEventListener('reset', function () {
    window.setTimeout(clearAll, 0);
  });

  function digits(seed) { return String(1000 + (seed % 9000)); }

  function showReceipt() {
    var name = fields.name.value.trim();
    var email = fields.email.value.trim();
    var type = fields.type.value;
    var volume = fields.volume.value.trim();
    var when = fields.when.value;
    var msg = fields.message.value.trim();

    var seed = 0;
    var stem = name + email + type + msg + String(Date.now());
    for (var i = 0; i < stem.length; i++) seed = (seed + stem.charCodeAt(i) * (i + 3)) % 99991;
    receiptNumber = 'TA-26-' + digits(seed);

    var map = {
      '[data-receipt-name]': name.split(/\s+/)[0],
      '[data-receipt-no]': receiptNumber,
      '[data-receipt-type]': type,
      '[data-receipt-volume]': volume ? volume + ' m³' : 'Not given',
      '[data-receipt-when]': when || 'No date yet',
      '[data-receipt-email]': email,
      '[data-receipt-msg]': msg.length > 120 ? msg.slice(0, 117).trim() + '…' : msg
    };
    Object.keys(map).forEach(function (sel) {
      var el = receipt.querySelector(sel);
      if (el) el.textContent = map[sel];
    });

    form.hidden = true;
    receipt.hidden = false;
    var title = document.getElementById('receipt-title');
    if (title) {
      title.setAttribute('tabindex', '-1');
      title.focus();
    }
    if (card) card.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }

  function resetToForm() {
    form.reset();
    clearAll();
    receipt.hidden = true;
    form.hidden = false;
    if (fields.name) {
      fields.name.focus();
      fields.name.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }

  var again = receipt.querySelector('[data-again]');
  if (again) again.addEventListener('click', resetToForm);

  var copy = receipt.querySelector('[data-copy]');
  var copyStatus = receipt.querySelector('[data-copy-status]');
  if (copy) {
    copy.addEventListener('click', function () {
      if (!receiptNumber) return;
      var done = function () { if (copyStatus) copyStatus.textContent = 'Receipt number copied: ' + receiptNumber; };
      var fail = function () { if (copyStatus) copyStatus.textContent = 'Copy by hand: ' + receiptNumber; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(receiptNumber).then(done).catch(fail);
      } else {
        fail();
      }
    });
  }
})();
