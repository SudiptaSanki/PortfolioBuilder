/* Onyx Observatory — observe page: stepper, validation, toggles, FAQ */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var toast = function (m) { if (window.Onyx) window.Onyx.toast(m); };

  var form = $('[data-form]');
  if (!form) return;
  var panels = $$('[data-panel]');
  var nodes = $$('[data-node]');
  var nextBtn = $('[data-next]');
  var backBtn = $('[data-back]');
  var submitBtn = $('[data-submit]');
  var rail = $('[data-rail]');
  var success = $('[data-success]');
  var step = 1;
  var maxStep = 3;

  var fields = {
    name: $('#f-name'),
    email: $('#f-email'),
    target: $('#f-target'),
    notes: $('#f-notes'),
    hours: $('#f-hours'),
    date: $('#f-date'),
    window: $('#f-window')
  };

  // dates cannot be in the past
  if (fields.date) {
    var now = new Date();
    var iso = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
    fields.date.min = iso;
  }

  var MESSAGES = {
    name: 'Tell us what to call you (two characters is enough).',
    email: 'That email will not reach you. Check the spelling.',
    target: 'Choose a source, or pick “my own coordinates”.',
    notes: 'Give the operator a sentence or two — at least 10 characters.',
    hours: 'Between 1 and 8 hours, in half-hour steps.',
    date: 'Choose a date from today onward.',
    window: 'Choose one of the four windows.'
  };

  function setError(key, message) {
    var input = fields[key];
    var err = $('[data-err-for="' + key + '"]');
    if (input) {
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
    if (err) err.textContent = message || '';
  }

  function readField(key) {
    var input = fields[key];
    if (!input) return '';
    return (input.value || '').trim();
  }

  function check(key) {
    if (key === 'name') return readField('name').length >= 2 ? '' : MESSAGES.name;
    if (key === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(readField('email')) ? '' : MESSAGES.email;
    if (key === 'target') return readField('target') ? '' : MESSAGES.target;
    if (key === 'notes') return readField('notes').length >= 10 ? '' : MESSAGES.notes;
    if (key === 'hours') {
      var h = Number(readField('hours'));
      return h >= 1 && h <= 8 ? '' : MESSAGES.hours;
    }
    if (key === 'date') {
      var v = readField('date');
      if (!v) return MESSAGES.date;
      if (fields.date.min && v < fields.date.min) return MESSAGES.date;
      return '';
    }
    if (key === 'window') return readField('window') ? '' : MESSAGES.window;
    return '';
  }

  var STEP_FIELDS = { 1: ['name', 'email', 'target'], 2: ['notes', 'hours'], 3: ['date', 'window'] };

  function validate(stepNo, focus) {
    var badKey = null;
    STEP_FIELDS[stepNo].forEach(function (key) {
      var msg = check(key);
      setError(key, msg);
      if (msg && !badKey) badKey = key;
    });
    if (badKey && focus && fields[badKey]) fields[badKey].focus({ preventScroll: false });
    return !badKey;
  }

  function reviewHtml() {
    var rows = [
      ['Name', readField('name') || '—'],
      ['Target', readField('target') || '—'],
      ['Receiver', (form.querySelector('input[name="receiver"]:checked') || {}).value || 'L-band'],
      ['Date', readField('date') || '—'],
      ['Window', readField('window') || '—'],
      ['Integration', (readField('hours') || '2') + ' h']
    ];
    return rows.map(function (r) {
      return '<div><dt>' + r[0] + '</dt><dd>' + r[1].replace(/[<>]/g, '') + '</dd></div>';
    }).join('');
  }

  function showStep(n) {
    step = Math.max(1, Math.min(maxStep, n));
    panels.forEach(function (p) { p.classList.toggle('is-on', Number(p.getAttribute('data-panel')) === step); });
    nodes.forEach(function (node) {
      var i = Number(node.getAttribute('data-node'));
      node.classList.toggle('is-on', i === step);
      node.classList.toggle('is-done', i < step);
    });
    if (backBtn) backBtn.hidden = step === 1;
    if (nextBtn) nextBtn.hidden = step === maxStep;
    if (submitBtn) submitBtn.hidden = step !== maxStep;
    if (nextBtn) nextBtn.textContent = step === maxStep - 1 ? 'Review' : 'Continue';
    if (step === 3) {
      var rev = $('[data-review]');
      if (rev) rev.innerHTML = reviewHtml();
    }
    var active = $('.step-panel.is-on', form);
    if (active) {
      var first = active.querySelector('input, select, textarea');
      if (first && step > 1) first.focus({ preventScroll: true });
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      if (!validate(step, true)) { toast('error'); return; }
      if (step < maxStep) showStep(step + 1);
    });
  }
  if (backBtn) backBtn.addEventListener('click', function () { showStep(step - 1); });

  form.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
      if (step < maxStep) { if (nextBtn) nextBtn.click(); }
      else if (submitBtn) submitBtn.click();
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstBad = 0;
    for (var s = 1; s <= maxStep; s += 1) {
      var ok = validate(s, false);
      if (!ok && !firstBad) firstBad = s;
    }
    if (firstBad) {
      showStep(firstBad);
      validate(firstBad, true);
      toast('error');
      return;
    }
    var name = readField('name');
    var rev = $('[data-success-review]');
    if (rev) rev.innerHTML = reviewHtml();
    var copy = $('[data-success-copy]');
    if (copy) copy.textContent = 'Thank you, ' + name.split(/\s+/)[0] + '. Your request is in the queue and a night operator will confirm by email within one working day. If the weather takes your night, you keep your place.';
    if (success) success.classList.add('is-on');
    form.hidden = true;
    if (rail) rail.hidden = true;
    if (backBtn) backBtn.hidden = true;
    if (nextBtn) nextBtn.hidden = true;
    if (submitBtn) submitBtn.hidden = true;
    toast({ title: 'Request logged', body: readField('target') + ' · ' + readField('date') + ' · awaiting a night operator.', tone: 'lime' });
    if (success) success.scrollIntoView({ block: 'center', behavior: window.Onyx && window.Onyx.reduced ? 'auto' : 'smooth' });
  });

  var again = $('[data-again]');
  if (again) {
    again.addEventListener('click', function () {
      form.reset();
      form.hidden = false;
      if (rail) rail.hidden = false;
      if (success) success.classList.remove('is-on');
      Object.keys(fields).forEach(function (k) { setError(k, ''); });
      showStep(1);
      if (fields.name) fields.name.focus({ preventScroll: true });
    });
  }

  var hold = $('[data-hold]');
  if (hold) hold.addEventListener('click', function () { toast('hold'); });

  showStep(1);

  /* ---------- toggles ---------- */
  var SWITCH_COPY = {
    cryo: ['Cryogenic cooling on', 'The first amplifier stays at 15 K. Noise floor unchanged.'],
    park: ['Auto-park armed', 'All sixteen dishes stow above 14 m/s. This cannot be switched off on site.'],
    rfi: ['RFI alerts on', 'One message, only when the highway is loud enough to matter.']
  };
  $$('[data-switch]').forEach(function (sw) {
    sw.addEventListener('click', function () {
      var on = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', on ? 'true' : 'false');
      var key = sw.getAttribute('data-switch');
      var copy = SWITCH_COPY[key];
      if (copy && on) toast({ title: copy[0], body: copy[1], tone: key === 'park' ? 'cyan' : 'lime' });
    });
  });

  /* ---------- FAQ accordion ---------- */
  var faq = $('[data-faq]');
  if (faq) {
    var items = $$('[data-faq-item]', faq);
    items.forEach(function (item) {
      var btn = $('.faq__btn', item);
      if (!btn) return;
      btn.addEventListener('click', function () {
        var open = !item.classList.contains('is-open');
        items.forEach(function (other) {
          other.classList.remove('is-open');
          var b = $('.faq__btn', other);
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (open) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }
})();
