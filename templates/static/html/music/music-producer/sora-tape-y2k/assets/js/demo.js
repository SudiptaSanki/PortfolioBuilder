/* ============================================================
   Sora & Tape — demo.js
   Two native <dialog> forms: demo submission and pressing run.
   Inline validation, live run estimate, receipts held in the browser.
   ============================================================ */
(function () {
  'use strict';

  var openers = {};
  var lastOpener = null;

  /* ---------- dialog plumbing ---------- */
  function openDialog(id) {
    var d = document.getElementById(id);
    if (!d || typeof d.showModal !== 'function') return;
    lastOpener = document.activeElement;
    d.showModal();
    document.body.classList.add('is-locked');
    var formWrap = d.querySelector('form') ? d.querySelector('form').parentNode : null;
    var receipt = d.querySelector('.receipt');
    if (formWrap) formWrap.style.display = '';
    if (receipt) receipt.classList.remove('is-on');
    var first = d.querySelector('input, select, textarea, button.modal__x');
    if (first) first.focus({ preventScroll: true });
    if (id === 'pressDialog') updateQuote();
  }

  function closeDialog(id) {
    var d = document.getElementById(id);
    if (!d) return;
    d.close();
    document.body.classList.remove('is-locked');
    if (lastOpener && typeof lastOpener.focus === 'function') lastOpener.focus({ preventScroll: true });
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-open]'), function (btn) {
    openers[btn.getAttribute('data-open')] = btn;
    btn.addEventListener('click', function () { openDialog(btn.getAttribute('data-open')); });
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-close]'), function (btn) {
    btn.addEventListener('click', function () { closeDialog(btn.getAttribute('data-close')); });
  });

  Array.prototype.forEach.call(document.querySelectorAll('dialog.modal'), function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d) closeDialog(d.id);
    });
    d.addEventListener('close', function () {
      document.body.classList.remove('is-locked');
    });
    d.addEventListener('cancel', function () {
      document.body.classList.remove('is-locked');
    });
  });

  /* ---------- validation helpers ---------- */
  function fieldOf(input) { return input.closest('.field'); }

  function mark(input, bad, message) {
    var field = fieldOf(input);
    if (field) {
      field.classList.toggle('is-invalid', bad);
      var err = field.querySelector('.field__err');
      if (err && message) err.textContent = message;
    }
    input.setAttribute('aria-invalid', bad ? 'true' : 'false');
    return !bad;
  }

  function emailOk(v) {
    return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(String(v).trim());
  }

  function urlOk(v) {
    var s = String(v).trim();
    return /^https?:\/\/[^\s.]+\.[^\s]{2,}/i.test(s);
  }

  function focusFirst(dialog) {
    var bad = dialog.querySelector('.is-invalid input, .is-invalid select, .is-invalid textarea, [aria-invalid="true"]');
    if (bad) bad.focus({ preventScroll: false });
  }

  /* ============================================================
     DEMO FORM
     ============================================================ */
  var demoForm = document.getElementById('demoForm');
  var demoWrap = document.getElementById('demoFormWrap');
  var demoReceipt = document.getElementById('demoReceipt');
  var demoRef = document.getElementById('demoRef');
  var demoLine = document.getElementById('demoReceiptLine');
  var dNote = document.getElementById('d-note');
  var dNoteCount = document.getElementById('d-note-count');

  if (dNote && dNoteCount) {
    dNote.addEventListener('input', function () {
      var n = dNote.value.trim().length;
      dNoteCount.textContent = n + ' characters' + (n < 40 ? ', 40 or more helps.' : '. That is plenty.');
    });
  }

  function validateDemo() {
    var ok = true;
    var act = document.getElementById('d-act');
    var email = document.getElementById('d-email');
    var link = document.getElementById('d-link');
    var note = document.getElementById('d-note');
    var rights = document.getElementById('d-rights');
    var rightsErr = document.getElementById('d-rights-err');

    ok = mark(act, act.value.trim().length < 2, 'Tell us what to call the act.') && ok;
    ok = mark(email, !emailOk(email.value), 'That email needs a name, an @ and a domain.') && ok;
    ok = mark(link, !urlOk(link.value), 'Use a full link, starting with https://') && ok;
    ok = mark(note, note.value.trim().length < 40, 'Give us at least forty characters about the music.') && ok;

    var badRights = !rights.checked;
    if (rightsErr) rightsErr.style.display = badRights ? 'block' : 'none';
    rights.setAttribute('aria-invalid', badRights ? 'true' : 'false');
    ok = ok && !badRights;

    return ok;
  }

  if (demoForm) {
    ['d-act', 'd-email', 'd-link', 'd-note'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', function () {
        if (el.closest('.field') && el.closest('.field').classList.contains('is-invalid')) validateDemo();
      });
    });
    var rightsInput = document.getElementById('d-rights');
    if (rightsInput) rightsInput.addEventListener('change', function () {
      var rightsErr = document.getElementById('d-rights-err');
      if (rightsErr) rightsErr.style.display = rightsInput.checked ? 'none' : 'block';
    });

    demoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateDemo()) {
        var d = document.getElementById('demoDialog');
        focusFirst(d);
        return;
      }
      var act = document.getElementById('d-act').value.trim();
      var formatSel = document.getElementById('d-format');
      var formatText = formatSel.options[formatSel.selectedIndex].text;
      var seq = (window.ST && window.ST.store.get('st.demoSeq', 0)) || 0;
      seq += 1;
      if (window.ST) window.ST.store.set('st.demoSeq', seq);
      var ref = 'ST-DEMO-' + String(1200 + seq).slice(-4);

      if (demoRef) demoRef.textContent = ref;
      if (demoLine) {
        demoLine.textContent = act + ', received for ' + formatText.toLowerCase() +
          '. We listen on Tuesdays with the room at the right volume and reply within ten days.';
      }
      if (demoWrap) demoWrap.style.display = 'none';
      if (demoReceipt) {
        demoReceipt.classList.add('is-on');
        var close = demoReceipt.querySelector('button');
        if (close) close.focus({ preventScroll: true });
      }
    });
  }

  /* ============================================================
     PRESSING FORM
     ============================================================ */
  var FORMATS = {
    vinyl12:  { label: '12-inch LP', unit: 4.10, plates: 320, min: 100, max: 2000, step: 50 },
    vinyl7:   { label: '7-inch single', unit: 2.60, plates: 240, min: 300, max: 1500, step: 50 },
    cassette: { label: 'Cassette C-42', unit: 2.40, plates: 150, min: 50, max: 1000, step: 50 },
    minidisc: { label: 'MiniDisc 80', unit: 5.80, plates: 260, min: 50, max: 400, step: 50 },
    cd:       { label: 'CD EP', unit: 1.90, plates: 180, min: 100, max: 1000, step: 50 }
  };

  var pressForm = document.getElementById('pressForm');
  var pressWrap = document.getElementById('pressFormWrap');
  var pressReceipt = document.getElementById('pressReceipt');
  var pressRef = document.getElementById('pressRef');
  var pressLine = document.getElementById('pressReceiptLine');
  var pFormat = document.getElementById('p-format');
  var pQty = document.getElementById('p-qty');
  var pMonth = document.getElementById('p-month');
  var pLacquer = document.getElementById('p-lacquer');
  var quoteTotal = document.getElementById('quoteTotal');
  var quoteUnit = document.getElementById('quoteUnit');
  var qtyHint = document.getElementById('p-qty-hint');

  function euro(n) {
    return '€' + Math.round(n).toLocaleString('en-US');
  }

  function updateQuote() {
    if (!pFormat || !pQty) return;
    var f = FORMATS[pFormat.value];
    var qty = Number(pQty.value);
    if (qtyHint) {
      qtyHint.textContent = f.min.toLocaleString('en-US') + ' to ' + f.max.toLocaleString('en-US') +
        ' for this format, in steps of 50.';
    }
    pQty.setAttribute('min', String(f.min));
    pQty.setAttribute('max', String(f.max));

    if (!qty || qty < f.min || qty > f.max) {
      if (quoteTotal) quoteTotal.textContent = '—';
      if (quoteUnit) quoteUnit.textContent = '—';
      return;
    }
    var total = qty * f.unit + f.plates + (pLacquer && pLacquer.checked ? 90 : 0);
    if (quoteTotal) quoteTotal.textContent = euro(total);
    if (quoteUnit) quoteUnit.textContent = '€' + (total / qty).toFixed(2);
  }

  if (pFormat) pFormat.addEventListener('change', updateQuote);
  if (pQty) pQty.addEventListener('input', updateQuote);
  if (pLacquer) pLacquer.addEventListener('change', updateQuote);

  function validatePress() {
    var ok = true;
    var name = document.getElementById('p-name');
    var email = document.getElementById('p-email');
    var f = FORMATS[pFormat.value];
    var qty = Number(pQty.value);

    ok = mark(name, name.value.trim().length < 2, 'We need a name for the run sheet.') && ok;
    ok = mark(email, !emailOk(email.value), 'That email needs a name, an @ and a domain.') && ok;

    var qtyBad = !qty || qty < f.min || qty > f.max || qty % f.step !== 0;
    ok = mark(pQty, qtyBad,
      'Use ' + f.min + ' to ' + f.max + ' in steps of ' + f.step + ' for a ' + f.label.toLowerCase() + '.') && ok;

    var monthBad = !pMonth.value || pMonth.value < '2027-02' || pMonth.value > '2028-12';
    ok = mark(pMonth, monthBad, 'Pick a month from March 2027 onward.') && ok;

    return ok;
  }

  if (pressForm) {
    ['p-name', 'p-email', 'p-qty', 'p-month'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', function () {
        updateQuote();
        if (el.closest('.field') && el.closest('.field').classList.contains('is-invalid')) validatePress();
      });
    });

    pressForm.addEventListener('submit', function (e) {
      e.preventDefault();
      updateQuote();
      if (!validatePress()) {
        focusFirst(document.getElementById('pressDialog'));
        return;
      }
      var name = document.getElementById('p-name').value.trim();
      var f = FORMATS[pFormat.value];
      var qty = Number(pQty.value);
      var total = qty * f.unit + f.plates + (pLacquer && pLacquer.checked ? 90 : 0);
      var monthLabel = new Date(pMonth.value + '-01T00:00:00').toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

      var seq = (window.ST && window.ST.store.get('st.runSeq', 0)) || 0;
      seq += 1;
      var ref = 'ST-RUN-' + String(4100 + seq).slice(-4);

      if (window.ST) {
        window.ST.store.set('st.runSeq', seq);
        var runs = window.ST.store.get('st.runs', []);
        runs.push({ ref: ref, name: name, format: pFormat.value, qty: qty, month: pMonth.value, at: Date.now() });
        window.ST.store.set('st.runs', runs.slice(-24));
      }

      if (pressRef) pressRef.textContent = ref;
      if (pressLine) {
        pressLine.textContent = qty.toLocaleString('en-US') + ' × ' + f.label.toLowerCase() + ' for ' + monthLabel +
          ', estimate ' + euro(total) + ' before the lacquer reference. ' +
          'We confirm the date and the 40 percent deposit by email.';
      }
      if (pressWrap) pressWrap.style.display = 'none';
      if (pressReceipt) {
        pressReceipt.classList.add('is-on');
        var close = pressReceipt.querySelector('button');
        if (close) close.focus({ preventScroll: true });
      }
    });
  }

  updateQuote();
})();
