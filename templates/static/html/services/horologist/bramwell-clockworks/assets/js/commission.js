/* Bramwell Clockworks — commission: three-step sheet, switches, live estimate,
   validation, accordion. */
(function () {
  'use strict';
  var $ = window.Bramwell.$;
  var $$ = window.Bramwell.$$;
  var toast = window.Bramwell.toast;
  var reduced = window.Bramwell.reduced;

  var form = $('[data-comm-form]');
  if (!form) return;

  var steps = $$('.form-step', form);
  var step = 1;
  var dial = 'Silver opaline';
  var money = function (v) {
    return '£' + Math.round(v).toLocaleString('en-GB');
  };

  /* ---------- state ---------- */
  function calibre() {
    var checked = form.querySelector('input[name="calibre"]:checked');
    if (!checked) return null;
    return {
      id: checked.value,
      name: checked.getAttribute('data-name'),
      price: +checked.getAttribute('data-price')
    };
  }
  function metal() {
    var sel = $('[data-metal]', form);
    var opt = sel.options[sel.selectedIndex];
    return { label: opt.textContent.replace(/\s*·.*$/, ''), price: +opt.getAttribute('data-price') };
  }
  function activeSwitches() {
    return $$('[data-switch]', form).filter(function (b) { return b.getAttribute('aria-checked') === 'true'; });
  }
  function optionsTotal() {
    return activeSwitches().reduce(function (a, b) { return a + (+b.getAttribute('data-price')); }, 0);
  }
  function total() {
    var c = calibre();
    return (c ? c.price : 0) + metal().price + optionsTotal();
  }

  /* ---------- summary ---------- */
  function paintSummary() {
    var c = calibre();
    $('[data-sum-title]').textContent = c ? c.name : 'No calibre yet';
    $('[data-sum-calibre]').textContent = c ? c.id : '—';
    $('[data-sum-metal]').textContent = metal().label;
    $('[data-sum-size]').textContent = $('#size').value;
    $('[data-sum-dial]').textContent = dial;
    var opts = activeSwitches().map(function (b) { return b.getAttribute('data-label'); });
    $('[data-sum-options]').textContent = opts.length ? opts.join(', ') : 'None';
    var t = total();
    $('[data-sum-total]').textContent = c ? money(t) : '—';
    $('[data-sum-deposit]').textContent = c ? money(t * 0.3) : '£0';
    $('[data-sum-step]').textContent = 'Step ' + step;
    var next = $('[data-sum-next]');
    if (next) next.textContent = step === 3 ? 'Send the request' : 'Continue';
  }

  /* ---------- steps ---------- */
  function showStep(n, doScroll) {
    step = Math.max(1, Math.min(3, n));
    steps.forEach(function (fs) {
      fs.hidden = +fs.getAttribute('data-step') !== step;
    });
    $$('[data-st]').forEach(function (s) {
      var sn = +s.getAttribute('data-st');
      s.classList.toggle('is-active', sn === step);
      s.classList.toggle('is-done', sn < step);
    });
    paintSummary();
    if (doScroll !== false) {
      var top = $('.stepper').getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: top, behavior: reduced ? 'auto' : 'smooth' });
    }
    if (doScroll !== false) {
      var h = form.querySelector('[data-step="' + step + '"] h2');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
  }

  /* ---------- errors ---------- */
  function setErr(key, msg, input) {
    var el = $('[data-err="' + key + '"]');
    if (el) el.textContent = msg;
    if (input) {
      var field = input.closest('.field') || input.closest('.form-step');
      if (field) field.classList.toggle('has-err', !!msg);
    }
  }
  function validate(n, focus) {
    var bad = [];
    if (n === 1) {
      if (!calibre()) {
        var errBox = $('[data-err="calibre"]');
        errBox.textContent = 'Choose one of the four movements before continuing.';
        bad.push($('[data-calibre-group] input') || errBox);
      } else {
        $('[data-err="calibre"]').textContent = '';
      }
    }
    if (n === 2) {
      var initialsOn = $('[data-switch="initials"]').getAttribute('aria-checked') === 'true';
      var ini = $('#initials');
      var ie = $('[data-err="initials"]');
      if (initialsOn) {
        var v = ini.value.trim();
        if (!v.length) { ie.textContent = 'Add the initials, or switch the engraving off.'; ini.closest('.field').classList.add('has-err'); bad.push(ini); }
        else if (v.length > 3) { ie.textContent = 'Three characters is the limit.'; ini.closest('.field').classList.add('has-err'); bad.push(ini); }
        else { ie.textContent = ''; ini.closest('.field').classList.remove('has-err'); }
      } else {
        ie.textContent = '';
        ini.closest('.field').classList.remove('has-err');
      }
    }
    if (n === 3) {
      var name = $('#name'), email = $('#email'), city = $('#city'), country = $('#country'), consent = $('#consent');
      function badField(input, key, msg) {
        setErr(key, msg, input);
        bad.push(input);
      }
      if (name.value.trim().length < 2) badField(name, 'name', 'A name, so the letter is addressed properly.');
      else setErr('name', '', name);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) badField(email, 'email', 'That email does not look complete.');
      else setErr('email', '', email);
      if (city.value.trim().length < 2) badField(city, 'city', 'A city helps us quote carriage and duty.');
      else setErr('city', '', city);
      if (!country.value) badField(country, 'country', 'Choose a country from the list.');
      else setErr('country', '', country);
      if (!consent.checked) {
        $('[data-err="consent"]').textContent = 'Please agree before the sheet is sent.';
        bad.push(consent);
      } else $('[data-err="consent"]').textContent = '';
    }
    if (bad.length && focus && bad[0].focus) bad[0].focus({ preventScroll: false });
    return bad.length === 0;
  }

  /* ---------- wiring ---------- */
  $$('[data-next]', form).forEach(function (b) {
    b.addEventListener('click', function () {
      if (validate(step, true)) showStep(step + 1);
    });
  });
  $$('[data-back]', form).forEach(function (b) {
    b.addEventListener('click', function () { showStep(step - 1); });
  });
  var sumNext = $('[data-sum-next]');
  if (sumNext) {
    sumNext.addEventListener('click', function () {
      if (step === 3) {
        if (validate(3, true)) submit();
        else showStep(3, false);
      } else if (validate(step, true)) {
        showStep(step + 1);
      }
    });
  }

  form.addEventListener('change', function (e) {
    if (e.target.name === 'calibre') {
      $('[data-err="calibre"]').textContent = '';
      $('#size').value = ({ 'BW-04': '40 mm', 'BW-11': '39 mm', 'BW-21': '42 mm', 'BW-42': '44 mm' })[e.target.value] || $('#size').value;
    }
    paintSummary();
  });
  form.addEventListener('input', function (e) {
    paintSummary();
    var key = e.target.id;
    if (key && $('[data-err="' + key + '"]')) {
      $('[data-err="' + key + '"]').textContent = '';
      var f = e.target.closest('.field');
      if (f) f.classList.remove('has-err');
    }
  });

  $$('[data-switch]', form).forEach(function (sw) {
    sw.addEventListener('click', function () {
      var on = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', on ? 'true' : 'false');
      if (sw.getAttribute('data-switch') === 'initials') {
        var field = $('[data-initials-field]');
        field.hidden = !on;
        if (on) $('#initials').focus({ preventScroll: true });
      }
      paintSummary();
    });
  });

  $$('[data-dial]', form).forEach(function (chip) {
    chip.addEventListener('click', function () {
      dial = chip.getAttribute('data-dial');
      $$('[data-dial]', form).forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      paintSummary();
    });
  });

  /* accordion */
  $$('[data-acc]').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      panel.style.height = open ? '0px' : panel.scrollHeight + 'px';
    });
  });
  window.addEventListener('resize', function () {
    $$('[data-acc]').forEach(function (btn) {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel && btn.getAttribute('aria-expanded') === 'true') panel.style.height = panel.scrollHeight + 'px';
    });
  });

  /* submit */
  function submit() {
    if (!validate(1) || !validate(2) || !validate(3, true)) return;
    var c = calibre();
    var name = $('#name').value.trim().split(/\s+/)[0];
    var ref = 'BW-C-' + String(4000 + Math.floor(Math.random() * 5000));
    $('[data-success-name]').textContent = name || 'friend';
    $('[data-success-ref]').textContent = ref;
    var opts = activeSwitches().map(function (b) { return b.getAttribute('data-label'); });
    var lines = [
      ['Calibre', c.id + ' · ' + c.name.replace(/^BW-\d+\s/, '')],
      ['Case', metal().label + ' · ' + $('#size').value],
      ['Dial', dial],
      ['Options', opts.length ? opts.join(', ') : 'None'],
      ['Estimate', money(total())],
      ['Deposit at 30%', money(total() * 0.3)]
    ];
    $('[data-success-lines]').innerHTML = lines.map(function (l) {
      return '<div><dt>' + l[0] + '</dt><dd>' + l[1] + '</dd></div>';
    }).join('');
    $('.stepper').hidden = true;
    form.hidden = true;
    $('[data-success]').hidden = false;
    $('[data-sum-step]').textContent = 'Sent';
    if (sumNext) sumNext.hidden = true;
    var top = $('#request').getBoundingClientRect().top + window.scrollY - 20;
    window.scrollTo({ top: top, behavior: reduced ? 'auto' : 'smooth' });
    toast({ kind: 'ok', title: 'Request logged · ' + ref, msg: 'The bench replies in writing within two working days. Nothing has been charged.' });
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    submit();
  });

  /* restart */
  var restart = $('[data-restart]');
  if (restart) {
    restart.addEventListener('click', function () {
      form.reset();
      $$('[data-switch]', form).forEach(function (s) { s.setAttribute('aria-checked', 'false'); });
      $('[data-initials-field]').hidden = true;
      $$('[data-dial]', form).forEach(function (c, i) { c.setAttribute('aria-pressed', i === 0 ? 'true' : 'false'); });
      dial = 'Silver opaline';
      $$('.err').forEach(function (e) { e.textContent = ''; });
      $$('.has-err').forEach(function (e) { e.classList.remove('has-err'); });
      $('[data-success]').hidden = true;
      $('.stepper').hidden = false;
      form.hidden = false;
      if (sumNext) sumNext.hidden = false;
      showStep(1);
      paintSummary();
    });
  }

  paintSummary();
  showStep(1, false);
})();
