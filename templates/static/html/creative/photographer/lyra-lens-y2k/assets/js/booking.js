/* ==========================================================================
   LYRA & LENS — booking.js
   Native <dialog> sitting request with live date validation and a
   confirmation receipt. No backend: the page issues a reference locally.
   ========================================================================== */
(function () {
  'use strict';

  var dialog = document.querySelector('[data-dialog]');
  if (!dialog) return;

  var form = dialog.querySelector('[data-form]');
  var confirmBox = dialog.querySelector('[data-confirm]');
  var status = dialog.querySelector('[data-status]');
  var openers = Array.prototype.slice.call(document.querySelectorAll('[data-open-booking]'));
  var closeBtns = Array.prototype.slice.call(dialog.querySelectorAll('[data-dialog-close]'));
  var againBtn = dialog.querySelector('[data-again]');
  var dateInput = dialog.querySelector('#f-date');
  var typeSelect = dialog.querySelector('#f-type');

  var TYPES = { portrait: 'Test roll · 45 min', editorial: 'Editorial · 2 hr', zine: 'Zine cover · 4 hr' };

  function startOfDay(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  var today = startOfDay(new Date());
  var minDate = new Date(today.getTime() + 24 * 60 * 60 * 1000);
  var maxDate = new Date(today.getTime() + 120 * 24 * 60 * 60 * 1000);

  function iso(d) {
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  if (dateInput) {
    dateInput.min = iso(minDate);
    dateInput.max = iso(maxDate);
  }

  function parseDate(value) {
    if (!value) return null;
    var parts = value.split('-').map(Number);
    if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function prettyDate(d) {
    var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return days[d.getDay()] + ' ' + d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }

  function setError(name, message) {
    var field = dialog.querySelector('[data-field="' + name + '"]');
    var err = dialog.querySelector('[data-err="' + name + '"]');
    if (err) err.textContent = message || '';
    if (field) field.classList.toggle('is-invalid', Boolean(message));
  }

  function validate() {
    var errors = 0;
    var nameVal = dialog.querySelector('#f-name').value.trim();
    var emailVal = dialog.querySelector('#f-email').value.trim();
    var timeVal = dialog.querySelector('#f-time').value;
    var dateVal = dateInput ? dateInput.value : '';
    var date = parseDate(dateVal);

    if (nameVal.length < 2) {
      setError('name', 'Give us a name to put on the call sheet.');
      errors++;
    } else setError('name', '');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) {
      setError('email', 'That email will not reach you. Check it.');
      errors++;
    } else setError('email', '');

    if (!date) {
      setError('date', 'Pick a date. The studio takes sittings up to four months out.');
      errors++;
    } else if (date < minDate) {
      setError('date', 'Tomorrow is the soonest we can light the room.');
      errors++;
    } else if (date > maxDate) {
      setError('date', 'That is past our booking window. Write to us for a later date.');
      errors++;
    } else if (date.getDay() === 1) {
      setError('date', 'Mondays are the darkroom day. Choose Tuesday to Sunday.');
      errors++;
    } else {
      setError('date', '');
    }

    if (!timeVal) {
      setError('time', 'Pick a start time.');
      errors++;
    } else setError('time', '');

    setError('type', '');
    return errors === 0;
  }

  function prefill(type) {
    if (!type || !typeSelect) return;
    var exists = Array.prototype.some.call(typeSelect.options, function (o) { return o.value === type; });
    if (exists) typeSelect.value = type;
  }

  function openDialog(type) {
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.body.classList.add('is-locked');
    prefill(type);
    if (status) status.textContent = '';
    if (form) form.hidden = false;
    if (confirmBox) confirmBox.hidden = true;
    window.setTimeout(function () {
      var first = dialog.querySelector('#f-name');
      if (first && dialog.open) first.focus();
    }, 60);
  }

  function closeDialog() {
    if (dialog.open) dialog.close();
    else dialog.removeAttribute('open');
    document.body.classList.remove('is-locked');
  }

  openers.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var type = btn.getAttribute('data-type');
      if (!type) {
        var params = new URLSearchParams(window.location.search);
        type = params.get('type');
      }
      openDialog(type);
    });
  });

  closeBtns.forEach(function (btn) {
    btn.addEventListener('click', closeDialog);
  });

  dialog.addEventListener('click', function (e) {
    // click on the backdrop (the dialog element itself) closes
    if (e.target === dialog) closeDialog();
  });

  dialog.addEventListener('close', function () {
    document.body.classList.remove('is-locked');
  });

  dialog.addEventListener('cancel', function () {
    document.body.classList.remove('is-locked');
  });

  if (againBtn) {
    againBtn.addEventListener('click', function () {
      if (confirmBox) confirmBox.hidden = true;
      if (form) form.hidden = false;
      var first = dialog.querySelector('#f-name');
      if (first) first.focus();
    });
  }

  if (dateInput) {
    dateInput.addEventListener('change', function () {
      var d = parseDate(dateInput.value);
      if (!d) { setError('date', ''); return; }
      if (d.getDay() === 1) setError('date', 'Mondays are the darkroom day. Choose Tuesday to Sunday.');
      else if (d < minDate) setError('date', 'Tomorrow is the soonest we can light the room.');
      else setError('date', '');
    });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) {
        if (status) status.textContent = 'Two or three fields need a look before we can hold the slot.';
        var firstBad = dialog.querySelector('.is-invalid input, .is-invalid select');
        if (firstBad) firstBad.focus();
        return;
      }
      if (status) status.textContent = '';

      var nameVal = dialog.querySelector('#f-name').value.trim();
      var date = parseDate(dateInput.value);
      var timeVal = dialog.querySelector('#f-time').value;
      var framesVal = dialog.querySelector('#f-frames').value;
      var typeVal = typeSelect.value;
      var ref = 'LL-2K-' + String(400 + Math.floor(Math.random() * 600));

      dialog.querySelector('[data-ref]').textContent = ref;
      dialog.querySelector('[data-c-type]').textContent = TYPES[typeVal] || typeVal;
      dialog.querySelector('[data-c-date]').textContent = prettyDate(date);
      dialog.querySelector('[data-c-time]').textContent = timeVal;
      dialog.querySelector('[data-c-frames]').textContent = framesVal + ' frames';
      dialog.querySelector('[data-confirm-copy]').textContent =
        nameVal + ', the room is pencilled in. We confirm by email within one working day — no deposit is taken here.';

      form.hidden = true;
      confirmBox.hidden = false;
      confirmBox.setAttribute('tabindex', '-1');
      confirmBox.focus();
    });
  }

  // deep link support: /booking.html?type=zine opens the form ready to fill
  var params = new URLSearchParams(window.location.search);
  var deepType = params.get('type');
  if (deepType) prefill(deepType);

  window.__booking = {
    open: openDialog,
    close: closeDialog,
    validate: validate,
    minDate: iso(minDate)
  };
})();
