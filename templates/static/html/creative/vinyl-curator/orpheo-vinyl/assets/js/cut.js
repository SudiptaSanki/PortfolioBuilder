/* ORPHEO VINYL — cut order: stepper, toggles, summary, validation, receipt, accordion */
(function () {
  'use strict';

  var reduce = window.Orpheo && window.Orpheo.reduce;
  var form = document.getElementById('cutForm');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.step'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.step-panel'));
  var nextBtn = document.getElementById('nextBtn');
  var backBtn = document.getElementById('backBtn');
  var submitBtn = document.getElementById('submitBtn');
  var formatBtns = Array.prototype.slice.call(document.querySelectorAll('.opt[data-format]'));
  var formatHint = document.getElementById('formatHint');
  var rpmBtns = Array.prototype.slice.call(document.querySelectorAll('#rpmGroup button'));
  var durRange = document.getElementById('durRange2');
  var durOut = document.getElementById('durOut2');
  var errDur = document.getElementById('err-dur');
  var half = document.getElementById('halfSpeed');
  var press = document.getElementById('press180');
  var receiptHost = document.getElementById('receiptHost');
  var summaryRef = document.getElementById('summaryRef');

  var state = { step: 0, format: null, price: 0, max: 0, name: '', rpm: 33.33, dur: 18, half: false, press: false };

  function fmtMoney(n) { return '€' + n.toLocaleString('en-GB'); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* --------------------------------------------------------------- summary */
  function updateSummary() {
    var total = 0;
    var fname = 'Not chosen';
    if (state.format) {
      var b = formatBtns.filter(function (x) { return x.dataset.format === state.format; })[0];
      if (b) fname = b.querySelector('.opt__name').textContent.replace(/\s+/g, ' ');
      total += state.price;
    }
    if (state.half && state.format) total += 25;
    if (state.press && state.format) total += 420;

    set('sumFormat', fname);
    set('sumRpm', state.rpm === 45 ? '45 rpm' : '33.33 rpm');
    set('sumDur', state.dur + ' min');
    set('sumHalf', state.half ? '+ €25' : 'No');
    set('sumPress', state.press ? '+ €420' : 'No');
    set('sumTotal', fmtMoney(total));
    set('stepSum0', state.format ? fname : 'Not chosen');
    set('stepSum1', (state.rpm === 45 ? '45' : '33.33') + ' · ' + state.dur + ' min');
    var nameEl = document.getElementById('fName');
    set('stepSum2', nameEl && nameEl.value.trim() ? nameEl.value.trim() : 'Name & email');
    set('msFormat', state.format ? fname : 'Not chosen');
    set('msOptions', (state.rpm === 45 ? '45 rpm' : '33.33 rpm') + ' · ' + state.dur + ' min' + (state.half ? ' · half-speed' : '') + (state.press ? ' · 180 g' : ''));
    var msTotal = document.getElementById('msTotal');
    if (msTotal) msTotal.textContent = fmtMoney(total);
    if (summaryRef) summaryRef.textContent = state.format ? 'DRAFT · ' + state.format : 'DRAFT';
  }
  function set(id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; }

  /* ----------------------------------------------------------------- steps */
  function goStep(i, focusPanel) {
    if (i < 0 || i >= panels.length) return;
    state.step = i;
    panels.forEach(function (p, idx) {
      p.hidden = idx !== i;
      p.classList.toggle('is-active', idx === i);
    });
    tabs.forEach(function (t, idx) {
      t.setAttribute('aria-selected', String(idx === i));
      t.tabIndex = idx === i ? 0 : -1;
      t.classList.toggle('is-done', idx < i);
    });
    if (backBtn) backBtn.style.visibility = i === 0 ? 'hidden' : 'visible';
    if (nextBtn) nextBtn.style.display = i === 2 ? 'none' : 'inline-flex';
    if (submitBtn) submitBtn.style.display = i === 2 ? 'inline-flex' : 'none';
    if (focusPanel) {
      var head = panels[i].querySelector('h2');
      if (head) {
        head.setAttribute('tabindex', '-1');
        head.focus({ preventScroll: true });
      }
    }
    var top = document.querySelector('.stepper').getBoundingClientRect().top + window.scrollY - 100;
    if (window.scrollY > top) window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
  }

  function validateStep(i, silent) {
    if (i === 0) {
      if (!state.format) {
        if (!silent && formatHint) {
          formatHint.textContent = 'Choose one format to continue.';
          formatHint.style.color = 'var(--crimson-hi)';
          formatBtns[0].focus();
        }
        return false;
      }
      if (formatHint) { formatHint.style.color = ''; }
      return true;
    }
    if (i === 1) {
      if (state.dur > state.max) {
        if (errDur) errDur.textContent = 'This format cuts up to ' + state.max + ' min a side. Shorten the cut or choose a 12″.';
        if (!silent && durRange) durRange.focus();
        return false;
      }
      if (errDur) errDur.textContent = '';
      return true;
    }
    return true;
  }

  formatBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      formatBtns.forEach(function (o) { o.setAttribute('aria-checked', String(o === b)); });
      state.format = b.dataset.format;
      state.price = Number(b.dataset.price);
      state.max = Number(b.dataset.max);
      if (state.dur > state.max) state.dur = state.max;
      if (durRange) { durRange.value = String(state.dur); }
      if (durOut) durOut.textContent = state.dur + ' min';
      if (errDur) errDur.textContent = '';
      if (formatHint) {
        formatHint.style.color = '';
        formatHint.textContent = 'Up to ' + state.max + ' minutes a side · ' + fmtMoney(state.price) + ' per plate.';
      }
      updateSummary();
      validateStep(0, true);
    });
  });

  rpmBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      rpmBtns.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      state.rpm = Number(b.dataset.rpm);
      updateSummary();
    });
  });

  if (durRange) {
    durRange.addEventListener('input', function () {
      state.dur = Number(durRange.value);
      if (durOut) durOut.textContent = state.dur + ' min';
      if (state.dur > state.max) {
        if (errDur) errDur.textContent = 'This format cuts up to ' + state.max + ' min a side.';
      } else if (errDur) errDur.textContent = '';
      updateSummary();
    });
  }

  function bindSwitch(el, key) {
    if (!el) return;
    el.addEventListener('click', function () {
      var on = el.getAttribute('aria-checked') !== 'true';
      el.setAttribute('aria-checked', String(on));
      state[key] = on;
      updateSummary();
    });
  }
  bindSwitch(half, 'half');
  bindSwitch(press, 'press');

  /* nav */
  document.querySelectorAll('[data-nav]').forEach(function (b) {
    b.addEventListener('click', function () {
      var dir = b.getAttribute('data-nav');
      if (dir === 'next') {
        if (validateStep(state.step)) goStep(state.step + 1, true);
      } else {
        goStep(state.step - 1, true);
      }
    });
  });

  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      var i = Number(t.dataset.step);
      if (i <= state.step) goStep(i);
      else if (validateStep(state.step)) goStep(Math.min(i, state.step + 1));
    });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var i = Number(t.dataset.step) + (e.key === 'ArrowRight' ? 1 : -1);
      i = Math.max(0, Math.min(tabs.length - 1, i));
      tabs[i].focus();
    });
  });

  /* ------------------------------------------------------------ validation */
  var FIELDS = {
    name: { el: 'fName', err: 'err-name', test: function (v) { return v.trim().length >= 2; }, msg: 'Tell us who the plate is for.' },
    email: { el: 'fEmail', err: 'err-email', test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }, msg: 'A working email — the slot confirmation goes there.' },
    project: { el: 'fProject', err: 'err-project', test: function (v) { return v.trim().length >= 2; }, msg: 'Artist or release title, so the plate is labelled right.' }
  };

  function checkField(key, show) {
    var cfg = FIELDS[key];
    var input = document.getElementById(cfg.el);
    var err = document.getElementById(cfg.err);
    if (!input) return true;
    var ok = cfg.test(input.value);
    if (show) {
      err.textContent = ok ? '' : cfg.msg;
      input.setAttribute('aria-invalid', String(!ok));
      input.closest('.field').classList.toggle('has-err', !ok);
    }
    return ok;
  }

  Object.keys(FIELDS).forEach(function (key) {
    var input = document.getElementById(FIELDS[key].el);
    if (!input) return;
    input.addEventListener('blur', function () { checkField(key, true); });
    input.addEventListener('input', function () {
      if (input.closest('.field').classList.contains('has-err')) checkField(key, true);
      updateSummary();
    });
  });

  var terms = document.getElementById('terms');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      var firstBad = null;
      Object.keys(FIELDS).forEach(function (key) {
        var good = checkField(key, true);
        if (!good) { ok = false; if (!firstBad) firstBad = document.getElementById(FIELDS[key].el); }
      });
      var errTerms = document.getElementById('err-terms');
      if (terms && !terms.checked) {
        ok = false;
        if (errTerms) errTerms.textContent = 'Please confirm you understand a one-off wears out.';
        if (!firstBad) firstBad = terms;
      } else if (errTerms) errTerms.textContent = '';

      if (!ok) {
        if (firstBad) firstBad.focus();
        return;
      }
      placeOrder();
    });
  }

  /* --------------------------------------------------------------- receipt */
  function placeOrder() {
    var name = document.getElementById('fName').value.trim();
    var email = document.getElementById('fEmail').value.trim();
    var project = document.getElementById('fProject').value.trim();
    var b = formatBtns.filter(function (x) { return x.dataset.format === state.format; })[0];
    var fname = b ? b.querySelector('.opt__name').textContent.trim() : 'Cut';
    var total = state.price + (state.half ? 25 : 0) + (state.press ? 420 : 0);
    var ref = 'ORP-26-' + pad(new Date().getDate()) + pad(1 + Math.floor(Math.random() * 9)) + String.fromCharCode(65 + Math.floor(Math.random() * 6));

    receiptHost.innerHTML =
      '<div class="receipt" style="margin-top:26px">' +
        '<span class="kicker" style="color:var(--text-2)">Order received</span>' +
        '<div class="receipt__no">' + ref + '</div>' +
        '<p>Thank you, ' + escapeHtml(name.split(' ')[0]) + '. The bench has ' + escapeHtml(project) + ' — ' +
          fname + ' at ' + (state.rpm === 45 ? '45' : '33.33') + ' rpm, ' + state.dur + ' minutes' +
          (state.half ? ', half-speed' : '') + (state.press ? ', with a 180 g press run' : '') + '.</p>' +
        '<div class="summary__list" style="max-width:420px">' +
          '<div><span>Total</span><span>' + fmtMoney(total) + '</span></div>' +
          '<div><span>Slot</span><span>Thu 12 Dec · 14:00</span></div>' +
          '<div><span>Confirmation</span><span>' + escapeHtml(email) + '</span></div>' +
        '</div>' +
        '<p class="summary__note">This reference is held on this page for the demo — no email is sent and no payment is taken.</p>' +
        '<div class="receipt__acts">' +
          '<button class="btn btn--sm" type="button" id="copyRef">Copy reference</button>' +
          '<button class="btn btn--ghost btn--sm" type="button" id="newOrder">Start another order</button>' +
          '<a class="btn btn--ghost btn--sm" href="index.html">Back to the room</a>' +
        '</div>' +
      '</div>';

    form.style.display = 'none';
    var stepper = document.querySelector('.stepper');
    if (stepper) stepper.style.display = 'none';
    receiptHost.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    window.Orpheo.toast({ title: 'Cut order ' + ref, tag: 'DRAFT', tone: 'ok', msg: 'Reference saved on this page. Nothing was sent or charged.', life: 7000 });

    var copy = document.getElementById('copyRef');
    if (copy) copy.addEventListener('click', function () {
      var done = function () { copy.textContent = 'Copied'; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ref).then(done, done);
      } else { done(); }
    });
    var again = document.getElementById('newOrder');
    if (again) again.addEventListener('click', function () { window.location.reload(); });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ------------------------------------------------------------- accordion */
  document.querySelectorAll('.acc__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.acc__item');
      var open = btn.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.acc__btn').forEach(function (b) {
        b.setAttribute('aria-expanded', 'false');
        b.closest('.acc__item').classList.remove('is-open');
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        item.classList.add('is-open');
      }
    });
  });

  /* ----------------------------------------------------------------- start */
  goStep(0);
  updateSummary();
})();
