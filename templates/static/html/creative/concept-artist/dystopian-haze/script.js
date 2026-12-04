/* Dystopian Haze — board mechanics.
   No audio (concept art is not a sound trade; the stub's hover
   glitch synth was deleted). No autoplay. Everything here has a
   job: file the register, walk the stages, file the brief. */
(function () {
  'use strict';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mobile index panel ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var panel = document.getElementById('menuPanel');
  if (menuBtn && panel) {
    var closeBtn = panel.querySelector('.menu-close');
    var lastFocus = null;
    function openMenu() {
      lastFocus = document.activeElement;
      panel.hidden = false;
      /* force a frame so the transition can run */
      void panel.offsetWidth;
      panel.classList.add('open');
      menuBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }
    function closeMenu() {
      panel.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      window.setTimeout(function () { panel.hidden = true; }, reduceMotion ? 0 : 280);
      if (lastFocus) lastFocus.focus();
    }
    menuBtn.addEventListener('click', function () {
      if (panel.hidden) openMenu(); else closeMenu();
    });
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) closeMenu();
    });
  }

  /* ---------- reveal on scroll ---------- */
  var rvEls = document.querySelectorAll('.rv');
  if (rvEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      rvEls.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
      rvEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- production register filter (index) ---------- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var regItems = document.querySelectorAll('.reg-item');
  var filterCount = document.getElementById('filterCount');
  if (filterBtns.length && regItems.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var want = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        var shown = 0;
        regItems.forEach(function (item) {
          var match = want === 'all' || item.getAttribute('data-kind') === want;
          item.hidden = !match;
          if (match) shown++;
        });
        if (filterCount) {
          filterCount.textContent = 'Showing ' + shown + ' of ' + regItems.length + ' productions';
        }
      });
    });
  }

  /* ---------- thumbnail → keyframe → callout stepper (projects) ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.step-tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.step-panel'));
  var prevBtn = document.getElementById('stepPrev');
  var nextBtn = document.getElementById('stepNext');
  var stepLive = document.getElementById('stepLive');
  var current = 0;
  function showStage(i) {
    current = Math.max(0, Math.min(i, tabs.length - 1));
    tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === current ? 'true' : 'false'); });
    panels.forEach(function (p, j) { p.hidden = j !== current; });
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === tabs.length - 1;
    if (stepLive) stepLive.textContent = 'Stage ' + (current + 1) + ' of ' + tabs.length + ': ' + tabs[current].getAttribute('data-stage-name');
  }
  if (tabs.length && panels.length) {
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { showStage(i); }); });
    if (prevBtn) prevBtn.addEventListener('click', function () { showStage(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { showStage(current + 1); });
    showStage(0);
  }

  /* ---------- commission form (contact) — demonstration, sends nothing ---------- */
  var form = document.getElementById('commissionForm');
  if (form) {
    var confirm = document.getElementById('formConfirm');
    function setInvalid(input, bad) {
      var field = input.closest('.field');
      if (field) field.classList.toggle('invalid', bad);
      input.setAttribute('aria-invalid', bad ? 'true' : 'false');
      return !bad;
    }
    function validate(input) {
      var v = (input.value || '').trim();
      if (input.hasAttribute('required') && v === '') return setInvalid(input, true);
      if (input.type === 'email' && v !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return setInvalid(input, true);
      if (input.id === 'f-message' && v !== '' && v.length < 30) return setInvalid(input, true);
      return setInvalid(input, false);
    }
    form.querySelectorAll('input, select, textarea').forEach(function (input) {
      input.addEventListener('blur', function () { validate(input); });
      input.addEventListener('input', function () {
        if (input.closest('.field') && input.closest('.field').classList.contains('invalid')) validate(input);
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, firstBad = null;
      form.querySelectorAll('input, select, textarea').forEach(function (input) {
        if (!validate(input)) { ok = false; if (!firstBad) firstBad = input; }
      });
      if (!ok) { if (firstBad) firstBad.focus(); return; }
      var ref = 'ENV-2026-' + Math.floor(100 + Math.random() * 900);
      var refEl = document.getElementById('refCode');
      if (refEl) refEl.textContent = ref;
      form.style.display = 'none';
      if (confirm) {
        confirm.classList.add('show');
        confirm.setAttribute('tabindex', '-1');
        confirm.focus();
      }
    });
  }
})();
