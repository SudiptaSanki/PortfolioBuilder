/* Cairn Editions. Manuscript intake: blur validation, a live character
   counter, inline errors, and a numbered receipt. Nothing leaves the page. */
(function () {
  'use strict';

  var form = document.querySelector('[data-intake]');
  if (!form) return;

  var receipt = document.querySelector('[data-receipt]');
  var fields = Array.prototype.slice.call(form.querySelectorAll('[data-field]'));
  var counter = form.querySelector('[data-counter]');
  var textarea = form.querySelector('#note');
  var max = textarea ? parseInt(textarea.getAttribute('maxlength') || '1200', 10) : 1200;

  var messages = {
    name: 'Add the name we should write on the envelope.',
    email: 'That address is missing an @ or a domain.',
    type: 'Choose the kind of book you are bringing us.',
    title: 'A working title, even a rough one, keeps the file straight.',
    extent: 'Extent is a number of pages or plates. Leave it blank if it is still open.',
    note: 'Tell us what the book is and where the work stands. Forty characters at least.'
  };

  function fieldWrap(name) {
    return form.querySelector('[data-field="' + name + '"]');
  }

  function setError(wrap, on, message) {
    if (!wrap) return;
    wrap.classList.toggle('has-error', !!on);
    var input = wrap.querySelector('input, select, textarea');
    if (input) input.setAttribute('aria-invalid', on ? 'true' : 'false');
    var err = wrap.querySelector('.field__error');
    if (err && message) err.textContent = message;
  }

  function validateOne(name) {
    var wrap = fieldWrap(name);
    if (!wrap) return true;
    var input = wrap.querySelector('input, select, textarea');
    var v = input.value.trim();
    var ok = true;
    var msg = messages[name] || 'Check this field.';

    if (name === 'name') ok = v.length >= 2;
    if (name === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (name === 'type') ok = v !== '';
    if (name === 'title') ok = v.length >= 3;
    if (name === 'extent') ok = v === '' || /^\d{1,4}$/.test(v);
    if (name === 'note') ok = v.length >= 40 && v.length <= max;

    if (!ok) setError(wrap, true, msg);
    else setError(wrap, false);
    return ok;
  }

  fields.forEach(function (wrap) {
    var input = wrap.querySelector('input, select, textarea');
    if (!input) return;
    var name = wrap.getAttribute('data-field');
    input.addEventListener('blur', function () {
      if (input.value.trim() || name === 'type') validateOne(name);
    });
    input.addEventListener('input', function () {
      if (wrap.classList.contains('has-error') && validateOne(name)) {
        setError(wrap, false);
      }
    });
    if (input.tagName === 'SELECT') {
      input.addEventListener('change', function () { validateOne(name); });
    }
  });

  if (counter && textarea) {
    var syncCount = function () {
      var n = textarea.value.length;
      counter.textContent = n + ' / ' + max;
      counter.classList.toggle('is-near', n > max - 120);
    };
    textarea.addEventListener('input', syncCount);
    syncCount();
  }

  function receiptNo() {
    var n = Math.floor(Math.random() * 9000) + 1000;
    return 'CE-26-' + n;
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var valid = true;
    var firstBad = null;
    fields.forEach(function (wrap) {
      var name = wrap.getAttribute('data-field');
      var ok = validateOne(name);
      if (!ok) {
        valid = false;
        if (!firstBad) firstBad = wrap;
      }
    });

    if (!valid) {
      if (firstBad) {
        var input = firstBad.querySelector('input, select, textarea');
        if (input) input.focus({ preventScroll: false });
      }
      return;
    }

    var name = form.querySelector('#name').value.trim();
    var email = form.querySelector('#email').value.trim();
    var type = form.querySelector('#type');
    var typeLabel = type.options[type.selectedIndex].text;
    var title = form.querySelector('#title').value.trim();
    var extent = form.querySelector('#extent').value.trim();
    var now = new Date();
    var date = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    var time = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

    if (receipt) {
      var no = receiptNo();
      receipt.innerHTML =
        '<div class="receipt__head">' +
          '<div><span class="kicker">Intake logged</span>' +
            '<h3>Thank you, ' + name.split(' ')[0] + '.</h3></div>' +
          '<div class="receipt__stamp" aria-hidden="true">CAIRN<br>RECEIVED</div>' +
        '</div>' +
        '<div class="receipt__no"><span>Receipt</span><b>' + no + '</b></div>' +
        '<dl>' +
          '<div><dt>Project</dt><dd>' + title + '</dd></div>' +
          '<div><dt>Intake</dt><dd>' + typeLabel + '</dd></div>' +
          '<div><dt>Extent</dt><dd>' + (extent ? extent + ' pages or plates' : 'To be confirmed') + '</dd></div>' +
          '<div><dt>Reply to</dt><dd>' + email + '</dd></div>' +
          '<div><dt>Logged</dt><dd>' + date + ', ' + time + '</dd></div>' +
        '</dl>' +
        '<p class="spec-drawer__note">A reading copy goes to the desk on Monday. If the proposal is a fit for the 2027 list, you will hear from Nell or Iain within three weeks.</p>' +
        '<div class="receipt__foot">' +
          '<button class="btn btn--jade" type="button" data-receipt-reset>Start another</button>' +
          '<button class="btn btn--ghost btn--sm" type="button" data-copy="' + no + '">Copy number</button>' +
        '</div>';
      receipt.classList.add('is-on');
      receipt.setAttribute('aria-live', 'polite');
      receipt.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      var resetBtn = receipt.querySelector('[data-receipt-reset]');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          form.reset();
          fields.forEach(function (wrap) { setError(wrap, false); });
          receipt.classList.remove('is-on');
          receipt.innerHTML = '';
          if (counter) {
            counter.textContent = '0 / ' + max;
            counter.classList.remove('is-near');
          }
          form.querySelector('#name').focus();
        });
      }

      var copyBtn = receipt.querySelector('[data-copy]');
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          var text = copyBtn.getAttribute('data-copy');
          var done = function () {
            var old = copyBtn.textContent;
            copyBtn.textContent = 'Copied';
            window.setTimeout(function () { copyBtn.textContent = old; }, 1500);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done, done);
          } else {
            done();
          }
        });
      }
    }
  });
})();
