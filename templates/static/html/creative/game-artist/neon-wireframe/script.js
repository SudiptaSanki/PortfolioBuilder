/* KOVAC MESH — shared behaviour: mobile panel menu, scroll
   reveals (motion-safe, never gating content), contact form. */
(function () {
  'use strict';

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- mobile panel menu ---------- */
  var btn = document.getElementById('menuBtn');
  var panel = document.getElementById('menuPanel');
  var closeBtn = document.getElementById('menuClose');
  var scrim = document.getElementById('menuScrim');
  if (btn && panel) {
    var lastFocus = null;
    function openMenu() {
      lastFocus = document.activeElement;
      document.body.classList.add('menu-open');
      btn.setAttribute('aria-expanded', 'true');
      panel.setAttribute('aria-hidden', 'false');
      if (closeBtn) closeBtn.focus();
    }
    function closeMenu() {
      document.body.classList.remove('menu-open');
      btn.setAttribute('aria-expanded', 'false');
      panel.setAttribute('aria-hidden', 'true');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    btn.addEventListener('click', function () {
      document.body.classList.contains('menu-open') ? closeMenu() : openMenu();
    });
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    if (scrim) scrim.addEventListener('click', closeMenu);
    panel.querySelectorAll('nav a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) closeMenu();
    });
  }

  /* ---------- reveal on scroll (only when motion is welcome) ---------- */
  var fine = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  var rvEls = document.querySelectorAll('.rv');
  if (fine && 'IntersectionObserver' in window && rvEls.length) {
    document.body.classList.add('rv-armed');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    rvEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- contact form ---------- */
  var form = document.getElementById('enquiryForm');
  if (form) {
    var confirm = document.getElementById('confirmBox');
    function setInvalid(input, bad) {
      var field = input.closest('.field');
      if (field) field.classList.toggle('invalid', bad);
      input.setAttribute('aria-invalid', bad ? 'true' : 'false');
      return !bad;
    }
    function validate(input) {
      var v = (input.value || '').trim();
      if (input.required && !v) return setInvalid(input, true);
      if (input.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return setInvalid(input, true);
      if (input.id === 'fMessage' && v.length > 0 && v.length < 20) return setInvalid(input, true);
      return setInvalid(input, false);
    }
    form.querySelectorAll('input, select, textarea').forEach(function (input) {
      input.addEventListener('blur', function () { validate(input); });
      input.addEventListener('input', function () {
        if (input.closest('.field').classList.contains('invalid')) validate(input);
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, firstBad = null;
      form.querySelectorAll('input, select, textarea').forEach(function (input) {
        if (!validate(input)) { ok = false; if (!firstBad) firstBad = input; }
      });
      if (!ok) { if (firstBad) firstBad.focus(); return; }
      var ref = 'KM-2026-' + Math.floor(100 + Math.random() * 900);
      document.getElementById('confirmRef').textContent = ref;
      var asset = document.getElementById('fType');
      var assetTxt = asset && asset.value ? asset.value : 'your asset';
      document.getElementById('confirmSummary').textContent =
        'Brief received for: ' + assetTxt + '. Expect a stage plan and a fixed quote inside two working days — and remember, this demonstration form transmitted nothing, so for a real brief please also email hello@example.com.';
      form.style.display = 'none';
      confirm.classList.add('show');
      confirm.setAttribute('tabindex', '-1');
      confirm.focus();
    });
  }
})();
