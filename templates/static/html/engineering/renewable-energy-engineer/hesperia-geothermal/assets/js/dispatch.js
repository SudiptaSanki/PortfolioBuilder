/* Hesperia Geothermal — dispatch request
   3-step stepper · validated fields · toggles · accordion · success state */
(function () {
  'use strict';
  var H = window.Hesperia || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var form = $('[data-dispatch-form]');
  var shell = $('[data-form]');
  var done = $('[data-done]');
  var steps = $$('[data-step]');
  var panels = $$('[data-panel]');
  var current = 1;
  var lodged = false;

  /* dates: earliest is three days out */
  var dateInput = $('#f-date');
  function isoPlus(days) {
    var d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }
  if (dateInput) { dateInput.min = isoPlus(3); }

  /* ---------- validation ---------- */
  var checks = {
    name: function (v) { return v.trim().length >= 2; },
    op: function (v) { return v.trim().length >= 4; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
    date: function (v) { return !!v && v >= isoPlus(3); },
    window: function (v) { return !!v; },
    mw: function (v) { var n = Number(v); return v !== '' && n >= 1 && n <= 25; },
    people: function (v) { var n = Number(v); return v !== '' && n >= 1 && n <= 14; }
  };
  var fieldMap = { name: 'f-name', op: 'f-op', email: 'f-email', date: 'f-date', window: 'f-window', mw: 'f-mw', people: 'f-people' };

  function mark(key, ok) {
    var input = document.getElementById(fieldMap[key]);
    if (!input) return ok;
    var field = input.closest('.field');
    field.classList.toggle('is-bad', !ok);
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    return ok;
  }

  function validate(step) {
    var ok = true;
    if (step === 1) {
      ok = mark('name', checks.name($('#f-name').value)) && ok;
      ok = mark('op', checks.op($('#f-op').value)) && ok;
      ok = mark('email', checks.email($('#f-email').value)) && ok;
    }
    if (step === 2) {
      ok = mark('date', checks.date($('#f-date').value)) && ok;
      ok = mark('window', checks.window($('#f-window').value)) && ok;
      ok = mark('mw', checks.mw($('#f-mw').value)) && ok;
      ok = mark('people', checks.people($('#f-people').value)) && ok;
    }
    return ok;
  }

  /* clear the error as soon as the field is corrected */
  Object.keys(fieldMap).forEach(function (key) {
    var input = document.getElementById(fieldMap[key]);
    if (!input) return;
    input.addEventListener('input', function () {
      if (checks[key](input.value)) mark(key, true);
    });
    input.addEventListener('change', function () {
      if (checks[key](input.value)) mark(key, true);
    });
  });

  /* ---------- stepper ---------- */
  function go(step, forced) {
    if (!forced && step > current && !validate(current)) {
      H.toast('error');
      var bad = $('.field.is-bad .input, .field.is-bad .select');
      if (bad) bad.focus();
      return;
    }
    current = step;
    panels.forEach(function (p) { p.classList.toggle('is-on', Number(p.dataset.panel) === step); });
    steps.forEach(function (s) {
      var n = Number(s.dataset.step);
      s.classList.toggle('is-active', n === step);
      s.classList.toggle('is-done', n < step);
      if (n === step) s.setAttribute('aria-current', 'step');
      else s.removeAttribute('aria-current');
    });
    if (step === 3) buildReview();
    var panel = $('[data-panel="' + step + '"]');
    if (panel) {
      var top = shell.getBoundingClientRect().top + window.scrollY - 110;
      if (window.scrollY > top - 10) window.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  $$('[data-next]').forEach(function (b) {
    b.addEventListener('click', function () { go(Number(b.dataset.next)); });
  });
  $$('[data-back]').forEach(function (b) {
    b.addEventListener('click', function () { go(Number(b.dataset.back), true); });
  });

  /* ---------- review ---------- */
  function fmtDate(value) {
    if (!value) return '—';
    var d = new Date(value + 'T00:00:00');
    if (isNaN(d)) return value;
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
  }

  function buildReview() {
    var host = $('[data-review]');
    if (!host) return;
    var reinj = form.querySelector('[name="reinj"]').checked;
    var purge = form.querySelector('[name="purge"]').checked;
    var grid = form.querySelector('[name="grid"]').checked;
    var rows = [
      ['Name', $('#f-name').value || '—'],
      ['Company', $('#f-company').value || '—'],
      ['Operator ID', $('#f-op').value || '—'],
      ['Email', $('#f-email').value || '—'],
      ['First day', fmtDate($('#f-date').value)],
      ['Window', $('#f-window').value || '—'],
      ['Load', ($('#f-mw').value || '—') + ' MWe'],
      ['People', ($('#f-people').value || '—') + ' on deck'],
      ['Reinjection loop', reinj ? 'running' : 'held'],
      ['Night purge', purge ? 'requested' : 'not requested'],
      ['Grid priority', grid ? 'hold 18.4 MWe' : 'flexible']
    ];
    host.innerHTML = rows.map(function (row, i) {
      return '<div><dt>' + row[0] + '</dt><dd>' + escapeHtml(row[1]) +
        (i < 8 ? '<a class="review__edit" href="#" data-jump="' + (i < 4 ? 1 : 2) + '">edit</a>' : '') + '</dd></div>';
    }).join('');
    $$('[data-jump]', host).forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); go(Number(a.dataset.jump), true); });
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
    });
  }

  /* ---------- accordion ---------- */
  $$('[data-acc-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.acc2__item');
      var open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* ---------- submit ---------- */
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (lodged) return;
      if (!validate(1) || !validate(2)) {
        H.toast('error');
        return;
      }
      lodged = true;
      var now = new Date();
      var ref = 'HG-' + String(now.getFullYear()).slice(2) + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(Math.floor(100 + Math.random() * 899));
      $('[data-ref]').textContent = ref;
      var name = $('#f-name').value.trim().split(' ')[0] || 'Your crew';
      $('[data-done-copy]').textContent = name + ', the field office has the request for ' + fmtDate($('#f-date').value) + ', ' + $('#f-window').value + '. Someone from the shift will answer within one working day, usually the same afternoon. Keep the reference — it is how the gate list gets matched to your crew.';
      form.style.display = 'none';
      done.classList.add('is-on');
      H.toast({ title: 'Dispatch request lodged', body: 'Reference ' + ref + '. The field office answers within one working day.', tone: 'magenta', ttl: 7000 });
      var top = shell.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  }

  var again = $('[data-again]');
  if (again) again.addEventListener('click', function () {
    lodged = false;
    form.reset();
    form.style.display = '';
    done.classList.remove('is-on');
    $$('.field').forEach(function (f) { f.classList.remove('is-bad'); });
    $$('.input, .select').forEach(function (i) { i.setAttribute('aria-invalid', 'false'); });
    go(1, true);
    $('#f-name').focus({ preventScroll: true });
  });
})();
