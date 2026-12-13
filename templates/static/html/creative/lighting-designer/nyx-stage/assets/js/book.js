/* Nyx Stage — reservation: stepper, package, switches, summary, accordion, validation */
(function () {
  'use strict';

  var PRICES = { beams: 2400, wash: 1900, hybrid: 3600 };
  var HEADS = { beams: 18, wash: 26, hybrid: 46 };
  var NAMES = { beams: 'Beam array', wash: 'Wash wall', hybrid: 'Hybrid full' };
  var HAZE = 480;
  var CONSOLE = 1150;

  var state = { step: 0, pkg: null, haze: false, console: false };

  var form = document.querySelector('[data-form]');
  var panels = Array.prototype.slice.call(document.querySelectorAll('[data-step]'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('[data-step-dot]'));
  var stepper = document.querySelector('[data-stepper]');
  var confirm = document.querySelector('[data-confirm]');

  var sumPkg = document.querySelector('[data-sum-package]');
  var sumHeads = document.querySelector('[data-sum-heads]');
  var sumVenue = document.querySelector('[data-sum-venue]');
  var sumDate = document.querySelector('[data-sum-date]');
  var sumHaze = document.querySelector('[data-sum-haze]');
  var sumConsole = document.querySelector('[data-sum-console]');
  var sumTotal = document.querySelector('[data-sum-total]');

  var fVenue = document.getElementById('fVenue');
  var fCity = document.getElementById('fCity');
  var fDate = document.getElementById('fDate');
  var fName = document.getElementById('fName');
  var fEmail = document.getElementById('fEmail');
  var fTerms = document.getElementById('fTerms');

  /* ---------- summary ---------- */
  function money(n) { return '€' + n.toLocaleString('en-GB'); }

  function formatDate(v) {
    if (!v) return '—';
    var d = new Date(v + 'T12:00:00');
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  }

  function updateSummary() {
    if (sumPkg) sumPkg.textContent = state.pkg ? NAMES[state.pkg] : 'Not chosen';
    if (sumHeads) sumHeads.textContent = state.pkg ? HEADS[state.pkg] + ' heads' : '—';
    if (sumVenue) {
      var v = (fVenue && fVenue.value.trim()) || '';
      var c = (fCity && fCity.value.trim()) || '';
      sumVenue.textContent = v ? (c ? v + ', ' + c : v) : '—';
    }
    if (sumDate) sumDate.textContent = formatDate(fDate && fDate.value);
    if (sumHaze) sumHaze.textContent = state.haze ? '+ ' + money(HAZE) : '—';
    if (sumConsole) sumConsole.textContent = state.console ? '+ ' + money(CONSOLE) : '—';
    var total = state.pkg ? PRICES[state.pkg] : 0;
    if (state.haze) total += HAZE;
    if (state.console) total += CONSOLE;
    if (sumTotal) sumTotal.textContent = total ? money(total) : '—';
  }

  /* ---------- steps ---------- */
  function goStep(n, opts) {
    opts = opts || {};
    state.step = Math.max(0, Math.min(2, n));
    panels.forEach(function (p, i) {
      if (i === state.step) p.removeAttribute('hidden');
      else p.setAttribute('hidden', '');
    });
    dots.forEach(function (d, i) {
      var s = i === state.step ? 'active' : (i < state.step ? 'done' : 'todo');
      d.setAttribute('data-state', s);
      if (i === state.step) d.setAttribute('aria-current', 'step');
      else d.removeAttribute('aria-current');
    });
    if (!opts.silent) {
      var head = panels[state.step].querySelector('.step-head');
      var y = (head || panels[state.step]).getBoundingClientRect().top + window.scrollY - 96;
      if (window.scrollY > y + 40 || window.scrollY < y - 400) {
        window.scrollTo({ top: Math.max(0, y), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    }
    var first = panels[state.step].querySelector('input:not([type=radio]):not([type=checkbox]), select, textarea');
    if (opts.focusFirst && first) window.setTimeout(function () { first.focus({ preventScroll: true }); }, 160);
  }

  function markField(name, invalid) {
    var f = document.querySelector('[data-field="' + name + '"]');
    if (f) f.setAttribute('data-invalid', invalid ? 'true' : 'false');
    return f;
  }

  function validateStep(n) {
    var bad = null;
    if (n === 0) {
      [['venue', fVenue], ['city', fCity], ['date', fDate]].forEach(function (pair) {
        var ok = pair[1] && pair[1].value.trim().length > 0;
        markField(pair[0], !ok);
        if (!ok && !bad) bad = pair[1];
      });
    }
    if (n === 1) {
      var err = document.querySelector('[data-package-err]');
      if (!state.pkg) { if (err) err.hidden = false; bad = document.querySelector('[data-package-input]'); }
      else if (err) err.hidden = true;
    }
    if (n === 2) {
      var nameOk = fName && fName.value.trim().length > 1;
      var mailOk = fEmail && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fEmail.value.trim());
      var termsOk = fTerms && fTerms.checked;
      markField('name', !nameOk);
      markField('email', !mailOk);
      var tf = document.querySelector('[data-field="terms"]');
      if (tf) tf.setAttribute('data-invalid', termsOk ? 'false' : 'true');
      if (!nameOk) bad = fName;
      else if (!mailOk) bad = fEmail;
      else if (!termsOk) bad = fTerms;
    }
    if (bad && bad.focus) bad.focus({ preventScroll: false });
    return !bad;
  }

  panels.forEach(function (panel, i) {
    var next = panel.querySelector('[data-step-next]');
    var back = panel.querySelector('[data-step-back]');
    if (next) next.addEventListener('click', function () {
      if (i === 1 && !state.pkg) {
        var err = document.querySelector('[data-package-err]');
        if (err) err.hidden = false;
        var firstPkg = document.querySelector('[data-package-input]');
        if (firstPkg) firstPkg.focus();
        return;
      }
      if (!validateStep(i)) return;
      if (i === 1) {
        var err2 = document.querySelector('[data-package-err]');
        if (err2) err2.hidden = true;
      }
      goStep(i + 1, { focusFirst: true });
    });
    if (back) back.addEventListener('click', function () { goStep(i - 1); });
  });

  /* step dots: back always, forward only when the current step is valid */
  dots.forEach(function (dot, i) {
    dot.setAttribute('role', 'button');
    dot.setAttribute('tabindex', '0');
    function jump() {
      if (i === state.step) return;
      if (i < state.step) { goStep(i); return; }
      for (var s = state.step; s < i; s++) { if (!validateStep(s)) return; }
      goStep(i);
    }
    dot.addEventListener('click', jump);
    dot.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); jump(); }
    });
  });

  /* ---------- package + switches ---------- */
  document.querySelectorAll('[data-package-input]').forEach(function (input) {
    input.addEventListener('change', function () {
      if (input.checked) {
        state.pkg = input.value;
        var err = document.querySelector('[data-package-err]');
        if (err) err.hidden = true;
        updateSummary();
      }
    });
  });

  document.querySelectorAll('[data-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-toggle');
      var on = btn.getAttribute('aria-checked') !== 'true';
      btn.setAttribute('aria-checked', on ? 'true' : 'false');
      if (key === 'haze') state.haze = on;
      if (key === 'console') state.console = on;
      updateSummary();
      if (window.NyxToast) {
        window.NyxToast(
          (key === 'haze' ? 'Haze package ' : 'Redundant console ') + (on ? 'added' : 'removed'),
          (key === 'haze' ? '+ €480 / day' : '+ €1,150 / day') + ' · summary updated'
        );
      }
    });
  });

  /* ---------- live summary from fields ---------- */
  [fVenue, fCity, fDate].forEach(function (el) {
    if (!el) return;
    el.addEventListener('input', function () {
      var name = el === fVenue ? 'venue' : (el === fCity ? 'city' : 'date');
      markField(name, false);
      updateSummary();
    });
    el.addEventListener('change', updateSummary);
  });
  [fName, fEmail].forEach(function (el) {
    if (!el) return;
    el.addEventListener('input', function () {
      markField(el === fName ? 'name' : 'email', false);
    });
  });
  if (fTerms) fTerms.addEventListener('change', function () {
    var tf = document.querySelector('[data-field="terms"]');
    if (tf) tf.setAttribute('data-invalid', 'false');
  });

  /* ---------- submit ---------- */
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // a raw submit from any step validates everything behind it first
      for (var s = 0; s <= 2; s++) {
        if (!validateStep(s)) { goStep(s, { focusFirst: true }); return; }
      }
      var btn = form.querySelector('[data-submit]');
      if (btn) {
        btn.disabled = true;
        btn.dataset.label = btn.textContent.trim();
        btn.textContent = 'Holding the kit…';
      }
      window.setTimeout(function () {
        if (form) form.setAttribute('hidden', '');
        if (stepper) stepper.setAttribute('hidden', '');
        if (confirm) {
          confirm.removeAttribute('hidden');
          var ref = 'NYX-2624-' + String(Math.floor(100 + Math.random() * 899));
          var refOut = confirm.querySelector('[data-confirm-ref]');
          if (refOut) refOut.textContent = ref;
          var live = document.querySelector('[data-sum-live]');
          if (live) live.innerHTML = '<i class="dot"></i><span>Hold placed · ' + ref + '</span>';
          var top = confirm.getBoundingClientRect().top + window.scrollY - 96;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
        updateSummary();
        if (window.NyxToast) {
          window.NyxToast('Reservation received', 'Hold NYX-2624 · reply within one working day');
        }
      }, 1200);
    });
  }

  /* ---------- accordion ---------- */
  var acc = document.querySelector('[data-acc]');
  if (acc) {
    var buttons = Array.prototype.slice.call(acc.querySelectorAll('.acc-btn'));

    function panelOf(btn) { return document.getElementById(btn.getAttribute('aria-controls')); }

    function openPanel(btn, open) {
      var panel = panelOf(btn);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!panel) return;
      panel.setAttribute('data-open', open ? 'true' : 'false');
      panel.style.maxHeight = open ? panel.scrollHeight + 'px' : '0px';
    }

    buttons.forEach(function (btn) {
      // normalise initial heights (first item ships open)
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      var panel = panelOf(btn);
      if (panel) panel.style.maxHeight = isOpen ? panel.scrollHeight + 'px' : '0px';
      btn.addEventListener('click', function () {
        var willOpen = btn.getAttribute('aria-expanded') !== 'true';
        buttons.forEach(function (b) {
          if (b !== btn) openPanel(b, false);
        });
        openPanel(btn, willOpen);
      });
    });

    window.addEventListener('resize', function () {
      buttons.forEach(function (btn) {
        if (btn.getAttribute('aria-expanded') === 'true') openPanel(btn, true);
      });
    });
  }

  goStep(0, { silent: true });
  updateSummary();
})();
