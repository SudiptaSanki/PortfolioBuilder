/* Halcyon Press — commission: three-step brief, validation and the FAQ */

(function () {
  'use strict';

  var ITEMS = {
    'concrete-measures': 'Concrete Measures',
    'twelve-columns': 'Twelve Columns',
    'type-case-96': 'Type Case 96',
    'zurich-pavilions': 'Zürich Pavilions',
    'blueprint-folio': 'Blueprint Folio',
    'impression-book': 'Impression Book',
    'reading-room-index': 'Reading Room Index',
    'paper-standard': 'Paper Standard',
    'section-prints': 'Section Prints'
  };

  /* ---------- requested edition from a catalogue link ---------- */
  var requested = document.getElementById('requested');
  var requestedName = document.getElementById('requested-name');
  var requestedClear = document.getElementById('requested-clear');
  var itemField = document.getElementById('f-item');
  var params = new URLSearchParams(window.location.search);
  var slug = params.get('item');

  function setRequested(title) {
    if (!requested) return;
    if (title) {
      requestedName.textContent = title;
      requested.classList.add('is-on');
      if (itemField) itemField.value = title;
    } else {
      requested.classList.remove('is-on');
      requestedName.textContent = '—';
      if (itemField) itemField.value = '';
    }
  }

  if (slug) setRequested(ITEMS[slug] || decodeURIComponent(slug).replace(/-/g, ' '));
  if (requestedClear) {
    requestedClear.addEventListener('click', function () { setRequested(null); });
  }

  /* ---------- FAQ ---------- */
  var faqList = document.getElementById('faq-list');
  if (faqList) {
    faqList.addEventListener('click', function (e) {
      var q = e.target.closest('.faq__q');
      if (!q) return;
      var panel = document.getElementById(q.getAttribute('aria-controls'));
      var open = q.getAttribute('aria-expanded') === 'true';
      faqList.querySelectorAll('.faq__q').forEach(function (btn) {
        btn.setAttribute('aria-expanded', 'false');
        var p = document.getElementById(btn.getAttribute('aria-controls'));
        if (p) p.classList.remove('is-open');
      });
      if (!open) {
        q.setAttribute('aria-expanded', 'true');
        if (panel) panel.classList.add('is-open');
      }
    });
  }

  /* ---------- modal ---------- */
  var modal = document.getElementById('modal');
  if (!modal) return;

  var panel = modal.querySelector('.modal__panel');
  var openBtn = document.getElementById('open-modal');
  var closeBtn = document.getElementById('modal-close');
  var form = document.getElementById('commission-form');
  var fieldsets = Array.prototype.slice.call(form.querySelectorAll('.fieldset'));
  var stepMarks = Array.prototype.slice.call(modal.querySelectorAll('.step'));
  var foot = document.getElementById('form-foot');
  var stepNote = document.getElementById('step-note');
  var prevBtn = document.getElementById('prev-step');
  var nextBtn = document.getElementById('next-step');
  var sendBtn = document.getElementById('send-brief');
  var done = document.getElementById('done');
  var doneRef = document.getElementById('done-ref');
  var doneClose = document.getElementById('done-close');
  var modalTitle = document.getElementById('modal-title');
  var modalEyebrow = document.getElementById('modal-eyebrow');
  var stepsRow = modal.querySelector('.steps');
  var lastFocus = null;
  var step = 1;

  var TITLES = {
    1: ['Who is the book for?', 'Commission — step 1 of 3', 'Step 1 of 3 — contact'],
    2: ['What are we making?', 'Commission — step 2 of 3', 'Step 2 of 3 — the book'],
    3: ['What should it carry?', 'Commission — step 3 of 3', 'Step 3 of 3 — brief']
  };

  function isOpen() { return modal.classList.contains('is-open'); }

  function openModal() {
    if (isOpen()) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    void modal.offsetHeight;
    modal.classList.add('is-open');
    document.body.classList.add('is-locked');
    window.setTimeout(function () {
      var first = form.querySelector('.fieldset.is-on input:not([type="radio"]), .fieldset.is-on select, .fieldset.is-on textarea');
      if (!first) first = modal.querySelector('.modal__close');
      if (first) first.focus();
    }, reduceModal() ? 0 : 240);
  }

  function closeModal() {
    if (!isOpen()) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    window.setTimeout(function () {
      modal.hidden = true;
      if (!isOpen()) resetModal();
    }, reduceModal() ? 0 : 380);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    else if (openBtn) openBtn.focus();
  }

  function reduceModal() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function resetModal() {
    step = 1;
    form.reset();
    if (slug) setRequested(ITEMS[slug] || '');
    fieldsets.forEach(function (fs, i) { fs.classList.toggle('is-on', i === 0); });
    stepMarks.forEach(function (m, i) {
      m.classList.toggle('is-current', i === 0);
      m.classList.remove('is-done');
    });
    form.querySelectorAll('[aria-invalid="true"]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
    form.querySelectorAll('.err.is-on').forEach(function (el) { el.classList.remove('is-on'); });
    form.hidden = false;
    foot.hidden = false;
    if (stepsRow) stepsRow.hidden = false;
    done.classList.remove('is-on');
    prevBtn.hidden = true;
    nextBtn.hidden = false;
    sendBtn.hidden = true;
    paintStep();
  }

  function paintStep() {
    var t = TITLES[step];
    modalTitle.textContent = t[0];
    modalEyebrow.textContent = t[1];
    stepNote.textContent = t[2];
    stepMarks.forEach(function (m) {
      var n = Number(m.dataset.step);
      m.classList.toggle('is-current', n === step);
      m.classList.toggle('is-done', n < step);
    });
    prevBtn.hidden = step === 1;
    nextBtn.hidden = step === 3;
    sendBtn.hidden = step !== 3;
    fieldsets.forEach(function (fs) {
      fs.classList.toggle('is-on', Number(fs.dataset.panel) === step);
    });
    if (step === 3) fillSummary();
  }

  function fillSummary() {
    var get = function (n) {
      var el = form.querySelector('[name="' + n + '"]');
      return el && el.value ? el.value : '—';
    };
    var checked = form.querySelector('[name="type"]:checked');
    document.getElementById('s-name').textContent = get('name');
    document.getElementById('s-email').textContent = get('email');
    document.getElementById('s-type').textContent = checked ? checked.value : '—';
    document.getElementById('s-format').textContent = get('format');
    document.getElementById('s-qty').textContent = get('qty');
  }

  function setError(id, errEl, on) {
    var el = document.getElementById(id);
    var err = document.getElementById(errEl);
    if (el) {
      if (on) el.setAttribute('aria-invalid', 'true');
      else el.removeAttribute('aria-invalid');
    }
    if (err) err.classList.toggle('is-on', on);
  }

  function validateOne() {
    var ok = true;
    var firstBad = null;

    if (step === 1) {
      var name = document.getElementById('f-name');
      var email = document.getElementById('f-email');
      var nameBad = name.value.trim().length < 2;
      var mailBad = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
      setError('f-name', 'e-name', nameBad);
      setError('f-email', 'e-email', mailBad);
      if (nameBad) firstBad = name; else if (mailBad) firstBad = email;
      ok = !nameBad && !mailBad;
    }

    if (step === 2) {
      var typeBad = !form.querySelector('[name="type"]:checked');
      var qtyEl = document.getElementById('f-qty');
      var qty = Number(qtyEl.value);
      var qtyBad = !(qty >= 50 && qty <= 2000);
      setError('f-qty', 'e-qty', qtyBad);
      var typeErr = document.getElementById('e-type');
      if (typeErr) typeErr.classList.toggle('is-on', typeBad);
      var typeGroup = document.getElementById('l-type');
      if (typeGroup) {
        if (typeBad) typeGroup.setAttribute('aria-invalid', 'true');
        else typeGroup.removeAttribute('aria-invalid');
      }
      if (typeBad) firstBad = form.querySelector('[name="type"]');
      else if (qtyBad) firstBad = qtyEl;
      ok = !typeBad && !qtyBad;
    }

    if (step === 3) {
      var notes = document.getElementById('f-notes');
      var notesBad = notes.value.trim().length < 12;
      setError('f-notes', 'e-notes', notesBad);
      if (notesBad) firstBad = notes;
      ok = !notesBad;
    }

    if (firstBad) {
      firstBad.focus({ preventScroll: false });
      if (firstBad.type === 'radio') {
        var firstRadio = form.querySelector('[name="type"]');
        if (firstRadio) firstRadio.focus();
      }
    }
    return ok;
  }

  function validateAll() {
    var ok = true;
    for (var s = 1; s <= 3; s++) {
      var was = step;
      step = s;
      if (!validateOne()) ok = false;
      step = was;
    }
    if (!ok) {
      var badStep = 1;
      if (form.querySelector('#f-name[aria-invalid], #f-email[aria-invalid]')) badStep = 1;
      else if (form.querySelector('#f-qty[aria-invalid]') || !form.querySelector('[name="type"]:checked')) badStep = 2;
      else badStep = 3;
      step = badStep;
      paintStep();
      validateOne();
    }
    return ok;
  }

  function submit() {
    if (!validateAll()) return;
    var ref = 'HP-64-' + String(Math.floor(1000 + Math.random() * 8999));
    doneRef.textContent = ref;
    form.hidden = true;
    foot.hidden = true;
    if (stepsRow) stepsRow.hidden = true;
    modalTitle.textContent = 'Brief logged';
    modalEyebrow.textContent = 'Commission — received';
    done.classList.add('is-on');
    var first = done.querySelector('button');
    if (first) first.focus();
  }

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (doneClose) doneClose.addEventListener('click', closeModal);
  modal.querySelectorAll('[data-close]').forEach(function (el) {
    el.addEventListener('click', closeModal);
  });

  nextBtn.addEventListener('click', function () {
    if (!validateOne()) return;
    if (step < 3) {
      step++;
      paintStep();
      var panelNow = fieldsets[step - 1];
      var title = panelNow ? panelNow.querySelector('input:not([type="radio"]), select, textarea') : null;
      if (title) title.focus();
    }
  });

  prevBtn.addEventListener('click', function () {
    if (step > 1) {
      step--;
      paintStep();
    }
  });

  sendBtn.addEventListener('click', submit);

  form.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
      if (step < 3) nextBtn.click();
      else sendBtn.click();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (!isOpen()) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key !== 'Tab') return;
    var focusables = panel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])');
    var visible = Array.prototype.filter.call(focusables, function (el) {
      return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
    });
    if (!visible.length) return;
    var first = visible[0];
    var last = visible[visible.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  paintStep();
})();
