/* Aurum Atelier, commission form.
   Blur validation, inline errors, a character counter and a receipt
   with a reference in the AA-26-#### series. Nothing is sent anywhere. */
(function () {
  'use strict';

  var form = document.querySelector('[data-brief-form]');
  if (!form) return;

  var panel = form.closest('.form-panel');
  var summary = document.querySelector('[data-form-summary]');
  var summaryList = document.querySelector('[data-summary-list]');
  var receipt = document.querySelector('[data-receipt]');
  var counter = document.querySelector('[data-counter]');
  var notes = form.querySelector('#notes');
  var submitBtn = form.querySelector('[data-submit]');

  var PIECES = {
    'AA-014': 'Lumen Ring',
    'AA-072': 'Thorn Collar',
    'AA-103': 'Halo Signet',
    'AA-118': 'Seed Climbers',
    'AA-031': 'Bough Cuff',
    'AA-207': 'Cyma Handle',
    'AA-212': 'Quarto Hinge',
    'AA-219': 'Ridge Pull',
    'AA-226': 'Rosehead Nails',
    'AA-301': 'Cinder Vessel No. 4',
    'AA-306': 'Well Bowl',
    'AA-312': 'Ash Cellar'
  };

  var pieceId = new URLSearchParams(location.search).get('piece');
  var pieceName = pieceId && PIECES[pieceId] ? PIECES[pieceId] : null;
  if (pieceName) {
    var note = document.querySelector('[data-piece-note]');
    document.querySelector('[data-piece-id]').textContent = pieceId;
    document.querySelector('[data-piece-name]').textContent = 'Regarding the ' + pieceName + ' from the archive.';
    note.classList.add('is-visible');
  }

  var FIELDS = ['name', 'email', 'phone', 'type', 'budget', 'timeline', 'notes'];

  function fieldEl(key) { return form.querySelector('[data-field="' + key + '"]'); }
  function control(key) { return form.querySelector('#' + key); }
  function errorEl(key) { return form.querySelector('#' + key + '-error'); }

  var RULES = {
    name: function (v) {
      if (!v.trim()) return 'Give us a name to put on the envelope.';
      if (v.trim().length < 2) return 'That looks a letter short.';
      return '';
    },
    email: function (v) {
      if (!v.trim()) return 'We need an address to write back to.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return 'That address is missing an @ or a domain.';
      return '';
    },
    phone: function (v) {
      if (!v.trim()) return '';
      var digits = v.replace(/[^\d]/g, '');
      if (digits.length < 7) return 'A telephone number needs at least seven digits, or leave it blank.';
      if (digits.length > 15) return 'That is more digits than an international number can hold.';
      return '';
    },
    type: function (v) { return v ? '' : 'Choose the kind of commission.'; },
    budget: function (v) { return v ? '' : 'A band helps us answer honestly.'; },
    timeline: function (v) { return v ? '' : 'Tell us roughly when you need it.'; },
    notes: function (v) {
      var t = v.trim();
      if (t.length < 20) return 'A sentence or two about the piece helps, twenty characters at least.';
      if (t.length > 400) return 'Trim it to 400 characters. We can ask for the rest.';
      return '';
    }
  };

  function setState(key, message) {
    var wrap = fieldEl(key);
    var input = control(key);
    var err = errorEl(key);
    if (!wrap || !input || !err) return;
    var invalid = Boolean(message);
    wrap.setAttribute('data-invalid', String(invalid));
    input.setAttribute('aria-invalid', String(invalid));
    err.textContent = message;
    if (invalid) {
      err.classList.add('is-shown');
      input.setAttribute('aria-describedby', key + '-error');
    } else {
      err.classList.remove('is-shown');
      input.removeAttribute('aria-describedby');
    }
  }

  function validate(key, show) {
    var input = control(key);
    if (!input) return true;
    var message = RULES[key](input.value);
    if (show) setState(key, message);
    return !message;
  }

  FIELDS.forEach(function (key) {
    var input = control(key);
    if (!input) return;
    input.addEventListener('blur', function () { validate(key, true); });
    input.addEventListener('input', function () {
      if (fieldEl(key).getAttribute('data-invalid') === 'true') validate(key, true);
    });
    input.addEventListener('change', function () {
      if (fieldEl(key).getAttribute('data-invalid') === 'true') validate(key, true);
    });
  });

  /* character counter */
  function paintCounter() {
    if (!counter || !notes) return;
    var n = notes.value.length;
    counter.textContent = n + ' / 400';
    counter.classList.toggle('is-near', n > 330 && n <= 400);
    counter.classList.toggle('is-over', n > 400);
  }
  if (notes) {
    notes.addEventListener('input', paintCounter);
    paintCounter();
  }

  /* show errors on submit */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = [];
    FIELDS.forEach(function (key) {
      if (!validate(key, true)) bad.push(key);
    });

    if (bad.length) {
      if (summaryList) {
        summaryList.innerHTML = bad.map(function (key) {
          var label = control(key).closest('.field').querySelector('label').textContent.replace(/\s+/g, ' ').trim();
          return '<li><a href="#' + key + '">' + label + ': ' + errorEl(key).textContent + '</a></li>';
        }).join('');
      }
      summary.classList.add('is-visible');
      summary.focus({ preventScroll: false });
      if (control(bad[0])) {
        control(bad[0]).focus({ preventScroll: true });
      }
      return;
    }

    summary.classList.remove('is-visible');
    showReceipt();
  });

  function ref() {
    var n = 1000 + Math.floor(Math.random() * 9000);
    return 'AA-26-' + n;
  }

  function showReceipt() {
    var data = {
      name: control('name').value.trim(),
      email: control('email').value.trim(),
      phone: control('phone').value.trim(),
      type: control('type').value,
      budget: control('budget').value,
      timeline: control('timeline').value,
      notes: notes.value.trim(),
      reference: ref(),
      piece: pieceName ? pieceName + ' (' + pieceId + ')' : ''
    };

    var refEl = receipt.querySelector('[data-receipt-ref]');
    var title = receipt.querySelector('[data-receipt-title]');
    var list = receipt.querySelector('[data-receipt-list]');

    refEl.textContent = data.reference;
    title.textContent = 'Thank you, ' + data.name.split(' ')[0] + '. The letter is on the bench.';

    var rows = [
      ['Commission', data.type],
      ['Budget', data.budget],
      ['When', data.timeline],
      ['Reply to', data.email + (data.phone ? ' · ' + data.phone : '')]
    ];
    if (data.piece) rows.push(['Piece', data.piece]);

    list.innerHTML = rows.map(function (row) {
      return '<div><dt>' + row[0] + '</dt><dd>' + row[1] + '</dd></div>';
    }).join('');

    panel.style.display = 'none';
    receipt.classList.add('is-visible');
    receipt.setAttribute('tabindex', '-1');
    receipt.focus({ preventScroll: true });
    receipt.scrollIntoView({ behavior: 'smooth', block: 'center' });

    /* a fresh reference each time the form is submitted again */
    receipt.setAttribute('data-reference', data.reference);
  }

  var reset = document.querySelector('[data-receipt-reset]');
  if (reset) {
    reset.addEventListener('click', function () {
      form.reset();
      FIELDS.forEach(function (key) { setState(key, ''); });
      if (summary) summary.classList.remove('is-visible');
      paintCounter();
      receipt.classList.remove('is-visible');
      panel.style.display = '';
      var first = control('name');
      if (first) first.focus({ preventScroll: false });
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
})();
