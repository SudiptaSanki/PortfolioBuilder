/* Torino Velodrome — fitting: stepper, switches, accordion, validated form */
(function () {
  'use strict';

  var steps = [].slice.call(document.querySelectorAll('[data-step]'));
  var panels = [].slice.call(document.querySelectorAll('.step-panel'));
  var current = 1;
  var done = { 1: false, 2: false };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(n) {
    current = n;
    steps.forEach(function (s) {
      var v = Number(s.getAttribute('data-step'));
      s.setAttribute('aria-selected', v === n ? 'true' : 'false');
      s.setAttribute('data-done', done[v] ? 'true' : 'false');
      s.tabIndex = v === n ? 0 : -1;
    });
    panels.forEach(function (p, i) {
      p.hidden = i + 1 !== n;
    });
    var h = panels[n - 1].querySelector('h2');
    if (h) h.setAttribute('tabindex', '-1');
    if (!reduce) panels[n - 1].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  steps.forEach(function (s) {
    s.addEventListener('click', function () {
      var v = Number(s.getAttribute('data-step'));
      if (v > current && !done[1] && v === 3) { toast('Fill step one first', 'Height and inseam', ''); return; }
      show(v);
    });
  });

  /* ------------------------------------------------------------ switches */
  var toggles = { pursuit: false, tunnel: true, bb: false, hire: false };
  [].slice.call(document.querySelectorAll('[data-toggle]')).forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-toggle');
      toggles[k] = !toggles[k];
      b.setAttribute('aria-checked', toggles[k] ? 'true' : 'false');
      summary();
    });
  });

  /* ------------------------------------------------------------ fields */
  var height = document.getElementById('f-height');
  var inseam = document.getElementById('f-inseam');
  var reach = document.querySelector('[data-reach]');
  var reachVal = document.querySelector('[data-reach-val]');
  var ring = document.querySelector('[data-ring]');
  var cog = document.querySelector('[data-cog]');

  function err(name, msg) {
    var e = document.querySelector('[data-err="' + name + '"]');
    var f = document.querySelector('[data-field="' + name + '"]');
    if (e) e.textContent = msg || '';
    if (f) f.setAttribute('data-bad', msg ? 'true' : 'false');
    return !msg;
  }

  function num(el) { return Number(String(el.value).replace(/[^\d.]/g, '')); }

  function validOne() {
    var h = num(height), i = num(inseam);
    var ok = true;
    ok = err('height', (h >= 140 && h <= 210) ? '' : 'Between 140 and 210 cm') && ok;
    ok = err('inseam', (i >= 60 && i <= 105) ? '' : 'Between 60 and 105 cm') && ok;
    if (ok && i >= h - 20) { err('inseam', 'Inseam should be at least 20 cm under height'); ok = false; }
    return ok;
  }

  function validThree() {
    var name = document.getElementById('f-name');
    var email = document.getElementById('f-email');
    var date = document.getElementById('f-date');
    var consent = document.getElementById('f-consent');
    var ok = true;
    ok = err('name', name.value.trim().length > 1 ? '' : 'Your name, please') && ok;
    ok = err('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) ? '' : 'A working email address') && ok;
    ok = err('date', date.value ? '' : 'Pick a date') && ok;
    ok = err('consent', consent.checked ? '' : 'We need your agreement to call you') && ok;
    return ok;
  }

  [].slice.call(document.querySelectorAll('[data-next]')).forEach(function (b) {
    b.addEventListener('click', function () {
      if (current === 1 && !validOne()) { toast('Check the two measurements', 'Height and inseam', ''); return; }
      done[current] = true;
      if (current === 2) summary();
      show(current + 1);
    });
  });
  [].slice.call(document.querySelectorAll('[data-back]')).forEach(function (b) {
    b.addEventListener('click', function () { show(Math.max(1, current - 1)); });
  });

  function gearCalc() {
    var r = Number(ring.value), c = Number(cog.value);
    var ratio = r / c;
    var roll = ratio * 2.133;                       /* 700c circumference, metres */
    var inches = ratio * 26.7;
    return { r: r, c: c, roll: roll, inches: inches };
  }

  function summary() {
    var i = num(inseam) || 86;
    var h = num(height) || 182;
    var frameSize = Math.round((i * 6.65) / 5) * 5;
    var saddle = Math.round(i * 8.83);
    var g = gearCalc();
    var set = function (sel, txt) { var el = document.querySelector(sel); if (el) el.textContent = txt; };
    set('[data-sum-frame]', frameSize + ' mm');
    set('[data-sum-saddle]', saddle + ' mm');
    set('[data-sum-reach]', (reach ? reach.value : 96) + ' cm');
    set('[data-sum-gear]', g.r + ' × ' + g.c);
    set('[data-sum-roll]', g.roll.toFixed(2) + ' m');
    var dparts = (document.getElementById('f-date').value || '2026-12-18').split('-');
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var when = dparts.length === 3 ? Number(dparts[2]) + ' ' + months[Number(dparts[1]) - 1] : '18 Dec';
    set('[data-sum-slot]', when + ' · ' + (document.getElementById('f-slot').value || '09:00').slice(0, 5));
    var price = 320 + (toggles.tunnel ? 0 : -60) + (toggles.pursuit ? 40 : 0) + (toggles.bb ? 180 : 0) + (toggles.hire ? 60 : 0);
    set('[data-sum-price]', '€ ' + price);
    var ro = document.getElementById('rollout');
    if (ro) ro.textContent = g.r + ' × ' + g.c + ' · ' + g.roll.toFixed(2) + ' m per rev · ' + g.inches.toFixed(0) + ' gear inches';
  }

  if (height) height.addEventListener('input', function () { err('height', ''); summary(); });
  if (inseam) inseam.addEventListener('input', function () { err('inseam', ''); summary(); });
  if (reach) reach.addEventListener('input', function () {
    if (reachVal) reachVal.textContent = reach.value;
    summary();
  });
  if (ring) ring.addEventListener('change', summary);
  if (cog) cog.addEventListener('change', summary);
  ['f-date', 'f-slot'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('change', summary);
  });

  /* ------------------------------------------------------------ submit */
  var form = document.getElementById('fitForm');
  var success = document.getElementById('fitSuccess');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validOne()) { show(1); toast('Step one needs numbers', 'Height and inseam', ''); return; }
    if (!validThree()) { toast('Check the contact fields', 'Two fields need attention', ''); return; }
    var code = 'TV-2026-' + String(Math.floor(1000 + Math.random() * 8999));
    document.getElementById('fitCode').textContent = code;
    form.style.display = 'none';
    success.classList.add('is-on');
    success.focus && success.focus();
    toast('Fitting requested', code + ' · we call within two days', 'cyan');
  });
  var again = document.getElementById('fitAgain');
  if (again) again.addEventListener('click', function () {
    success.classList.remove('is-on');
    form.style.display = '';
    show(1);
  });

  /* ------------------------------------------------------------ accordion */
  [].slice.call(document.querySelectorAll('.acc-btn')).forEach(function (b) {
    var panel = document.getElementById(b.getAttribute('aria-controls'));
    if (!panel) return;
    function set(open) {
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.style.height = open ? panel.scrollHeight + 'px' : '0px';
    }
    set(b.getAttribute('aria-expanded') === 'true');
    b.addEventListener('click', function () { set(b.getAttribute('aria-expanded') !== 'true'); });
    window.addEventListener('resize', function () {
      if (b.getAttribute('aria-expanded') === 'true') panel.style.height = panel.scrollHeight + 'px';
    });
  });

  function toast(t, s) { if (window.tvToast) window.tvToast(t, s); }

  summary();
  show(1);
})();
