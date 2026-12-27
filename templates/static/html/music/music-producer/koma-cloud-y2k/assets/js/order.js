/* ==========================================================================
   KOMA & CLOUD — order.js
   Batch reservation modal: model/batch cross-check, date window with Sundays
   closed, unit capacity, inline errors, receipt. FAQ accordion.
   ========================================================================== */
(function () {
  'use strict';

  var CAP = 40, BASE_TAKEN = 33;
  /* month is zero-based: 01 Jan, 03 Mar, 06 Jun */
  var BATCHES = {
    '04': { close: [2027, 0, 9], ship: [2027, 0, 26], open: 7 },
    '05': { close: [2027, 2, 6], ship: [2027, 2, 16], open: 40 },
    '06': { close: [2027, 5, 5], ship: [2027, 5, 8], open: 40 }
  };
  var MODELS = {
    kx4: { name: 'KX-4 pocket synth', price: 640, batches: ['04', '05'] },
    kx7: { name: 'KX-7 poly tablet', price: 1180, batches: ['04'] },
    kx2: { name: 'KX-2 micro synth', price: 380, batches: ['05'] },
    ks9: { name: 'KS-9 tabletop sampler', price: 1450, batches: ['04'] },
    ks3: { name: 'KS-3 palm sampler', price: 520, batches: ['05'] },
    ks12: { name: 'KS-12 rack sampler', price: 990, batches: ['04'] },
    kc2: { name: 'KC-2 mini-disc deck', price: 460, batches: ['04'] },
    kc5: { name: 'KC-5 sports MD', price: 290, batches: ['05'] },
    kc8: { name: 'KC-8 MD studio deck', price: 820, batches: ['05'] }
  };

  function extraUnits() {
    try { return parseInt(window.localStorage.getItem('koma.batch04.extra') || '0', 10) || 0; } catch (e) { return 0; }
  }
  function openUnits(batch) {
    var base = BATCHES[batch] ? BATCHES[batch].open : 0;
    if (batch === '04') return Math.max(0, base - extraUnits());
    return base;
  }

  /* --- keep the page counter honest */
  var leftEl = document.querySelector('[data-b04-left]');
  var fillEl = document.querySelector('[data-b04-fill]');
  var open04 = openUnits('04');
  if (leftEl) leftEl.textContent = open04 < 10 ? '0' + open04 : String(open04);
  if (fillEl) fillEl.style.setProperty('--fill', ((CAP - open04) / CAP * 100).toFixed(1) + '%');

  /* --- modal */
  var modal = document.getElementById('reserve');
  var form = document.getElementById('resForm');
  var receipt = document.getElementById('receipt');
  var lastFocus = null;

  var fModel = document.getElementById('f-model');
  var fBatch = document.getElementById('f-batch');
  var fUnits = document.getElementById('f-units');
  var fDate = document.getElementById('f-date');
  var fName = document.getElementById('f-name');
  var fEmail = document.getElementById('f-email');
  var dateHint = document.getElementById('date-hint');

  function dayName(d) {
    return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d.getDay()];
  }
  function fmt(d) {
    return dayName(d).slice(0, 3) + ' ' + d.getDate() + ' ' +
      ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getFullYear();
  }
  function iso(d) {
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }
  function parseISO(v) {
    if (!v) return null;
    var p = v.split('-').map(Number);
    if (p.length !== 3 || !p[0] || !p[1] || !p[2]) return null;
    return new Date(p[0], p[1] - 1, p[2]);
  }
  function addDays(d, n) {
    var c = new Date(d.getTime());
    c.setDate(c.getDate() + n);
    return c;
  }

  function windowFor(batch) {
    var b = BATCHES[batch] || BATCHES['04'];
    var ship = new Date(b.ship[0], b.ship[1], b.ship[2]);
    return { ship: ship, min: addDays(ship, 2), max: addDays(ship, 21) };
  }

  function refreshDateWindow(keepValue) {
    var w = windowFor(fBatch.value);
    fDate.min = iso(w.min);
    fDate.max = iso(w.max);
    var suggested = w.min;
    while (suggested.getDay() === 0) suggested = addDays(suggested, 1);
    if (!keepValue || !fDate.value) fDate.value = iso(suggested);
    if (dateHint) {
      dateHint.textContent = 'Between ' + fmt(w.min) + ' and ' + fmt(w.max) + '. Sundays closed. Dispatch ' + fmt(w.ship) + '.';
    }
  }

  function setErr(input, msg) {
    var err = document.getElementById('e-' + input.id.slice(2));
    if (err) err.textContent = msg || '';
    if (msg) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    input.classList.toggle('is-bad', !!msg);
    return !msg;
  }

  function validate() {
    var ok = true;
    var firstBad = null;

    var model = fModel.value ? MODELS[fModel.value] : null;
    if (!model) {
      ok = setErr(fModel, 'Pick a model from the list.') && ok;
      firstBad = firstBad || fModel;
    } else if (model.batches.indexOf(fBatch.value) === -1) {
      ok = setErr(fModel, model.name + ' runs in batch ' + model.batches.join(' or ') + ' only. Change the batch or the model.') && ok;
      firstBad = firstBad || fModel;
    } else {
      setErr(fModel, '');
    }

    if (!BATCHES[fBatch.value]) {
      ok = setErr(fBatch, 'Choose a batch.') && ok;
      firstBad = firstBad || fBatch;
    } else {
      setErr(fBatch, '');
    }

    var units = Number(fUnits.value);
    var open = openUnits(fBatch.value);
    if (!units || units < 1 || units > 4 || Math.floor(units) !== units) {
      ok = setErr(fUnits, 'Between 1 and 4 units per reservation.') && ok;
      firstBad = firstBad || fUnits;
    } else if (units > open) {
      ok = setErr(fUnits, 'Batch ' + fBatch.value + ' has ' + open + ' unit' + (open === 1 ? '' : 's') + ' open. Lower the count or pick another batch.') && ok;
      firstBad = firstBad || fUnits;
    } else {
      setErr(fUnits, '');
    }

    var w = windowFor(fBatch.value);
    var d = parseISO(fDate.value);
    if (!d) {
      ok = setErr(fDate, 'Choose a delivery date inside the window.') && ok;
      firstBad = firstBad || fDate;
    } else if (d < w.min || d > w.max) {
      ok = setErr(fDate, 'Outside this batch window (' + fmt(w.min) + ' to ' + fmt(w.max) + ').') && ok;
      firstBad = firstBad || fDate;
    } else if (d.getDay() === 0) {
      ok = setErr(fDate, 'Sundays are closed. Pick the Saturday or the Monday.') && ok;
      firstBad = firstBad || fDate;
    } else {
      setErr(fDate, '');
    }

    if (!fName.value.trim() || fName.value.trim().length < 2) {
      ok = setErr(fName, 'A name for the invoice.') && ok;
      firstBad = firstBad || fName;
    } else {
      setErr(fName, '');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fEmail.value.trim())) {
      ok = setErr(fEmail, 'An email we can reply to.') && ok;
      firstBad = firstBad || fEmail;
    } else {
      setErr(fEmail, '');
    }

    if (firstBad) firstBad.focus();
    return ok;
  }

  function openModal() {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.inert = false;
    document.body.style.overflow = 'hidden';
    if (form) form.hidden = false;
    if (receipt) receipt.hidden = true;
    refreshDateWindow(true);
    window.setTimeout(function () { if (fModel) fModel.focus(); }, 80);
    if (window.KomaSound) window.KomaSound.chime(1.6);
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.inert = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  if (modal) {
    modal.inert = true;
    document.querySelectorAll('[data-open-reserve]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        openModal();
      });
    });
    document.querySelectorAll('[data-close-reserve]').forEach(function (b) {
      b.addEventListener('click', closeModal);
    });
    modal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(
        modal.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])'),
        function (el) { return el.offsetParent !== null; }
      );
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    if (window.location.hash === '#reserve') openModal();
    /* in-page links and back/forward that only change the hash */
    window.addEventListener('hashchange', function () {
      if (window.location.hash === '#reserve' && !modal.classList.contains('is-open')) openModal();
    });
  }

  if (fBatch) {
    fBatch.addEventListener('change', function () {
      refreshDateWindow(false);
      if (fModel.value) validate();
    });
  }
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;

      var model = MODELS[fModel.value];
      var units = Number(fUnits.value);
      var w = windowFor(fBatch.value);
      var d = parseISO(fDate.value);
      var ref = 'KC-' + fBatch.value + '-' + String(2000 + Math.floor(Math.random() * 7999));
      var total = model.price * units;

      var refEl = document.getElementById('receiptRef');
      if (refEl) refEl.textContent = ref;
      var list = document.getElementById('receiptList');
      if (list) {
        list.innerHTML = '';
        [
          ['Model', model.name],
          ['Batch', '0' + fBatch.value.replace(/^0/, '') + ' — dispatch ' + fmt(w.ship)],
          ['Units', units + (units === 1 ? ' unit' : ' units')],
          ['Delivery', fmt(d)],
          ['Invoice', '€' + total.toLocaleString('en-GB') + ' on dispatch'],
          ['Name', fName.value.trim()]
        ].forEach(function (row) {
          var div = document.createElement('div');
          var dt = document.createElement('dt');
          var dd = document.createElement('dd');
          dt.textContent = row[0];
          dd.textContent = row[1];
          div.appendChild(dt); div.appendChild(dd);
          list.appendChild(div);
        });
      }
      var mail = document.getElementById('receiptMail');
      if (mail) mail.textContent = fEmail.value.trim();

      if (fBatch.value === '04') {
        try {
          window.localStorage.setItem('koma.batch04.extra', String(extraUnits() + units));
        } catch (err) { /* private mode: the counter just will not persist */ }
        var newOpen = openUnits('04');
        if (leftEl) leftEl.textContent = newOpen < 10 ? '0' + newOpen : String(newOpen);
        if (fillEl) fillEl.style.setProperty('--fill', ((CAP - newOpen) / CAP * 100).toFixed(1) + '%');
      }

      if (form) form.hidden = true;
      if (receipt) {
        receipt.hidden = false;
        var closeBtn = receipt.querySelector('[data-close-reserve]');
        if (closeBtn) closeBtn.focus();
      }
      if (window.KomaSound) window.KomaSound.chime(2);
    });
  }

  var again = document.getElementById('receiptAgain');
  if (again) {
    again.addEventListener('click', function () {
      if (receipt) receipt.hidden = true;
      if (form) {
        form.hidden = false;
        form.reset();
        refreshDateWindow(false);
        document.querySelectorAll('.field__err').forEach(function (e2) { e2.textContent = ''; });
        document.querySelectorAll('.field__input').forEach(function (e3) { e3.classList.remove('is-bad'); e3.removeAttribute('aria-invalid'); });
        fModel.focus();
      }
    });
  }

  /* --- FAQ accordion */
  var faq = document.getElementById('faq');
  if (faq) {
    var qs = Array.prototype.slice.call(faq.querySelectorAll('.faq__q'));
    qs.forEach(function (q) {
      q.addEventListener('click', function () {
        var panel = q.closest('.faq__item').querySelector('.faq__a');
        var open = q.getAttribute('aria-expanded') === 'true';
        qs.forEach(function (o) {
          o.setAttribute('aria-expanded', 'false');
          var p = o.closest('.faq__item').querySelector('.faq__a');
          if (p) p.hidden = true;
          o.closest('.faq__item').classList.remove('is-open');
        });
        if (!open && panel) {
          q.setAttribute('aria-expanded', 'true');
          panel.hidden = false;
          q.closest('.faq__item').classList.add('is-open');
        }
      });
    });
  }
})();
