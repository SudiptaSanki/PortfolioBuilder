/* Atelier Champlevé — interactions.
   No audio anywhere: enamelling is not a sound profession.
   Everything below is guarded so each page only runs what it has. */
(function () {
  'use strict';

  /* ---------- mobile nav: enamel-dot button + bottom sheet ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var navSheet = document.getElementById('mobile-sheet');
  var navScrim = document.getElementById('nav-scrim');
  if (navToggle && navSheet && navScrim) {
    var sheetLinks = navSheet.querySelectorAll('a');
    var navOpen = false;
    function setNav(open) {
      navOpen = open;
      navSheet.classList.toggle('open', open);
      navScrim.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      navSheet.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && sheetLinks.length) sheetLinks[0].focus();
      if (!open) navToggle.focus();
    }
    navToggle.addEventListener('click', function () { setNav(!navOpen); });
    navScrim.addEventListener('click', function () { setNav(false); });
    sheetLinks.forEach(function (a) {
      a.addEventListener('click', function () { setNav(false); });
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && navOpen) setNav(false);
    });
    window.addEventListener('resize', function () {
      if (navOpen && window.innerWidth > 700) setNav(false);
    });
    navSheet.setAttribute('aria-hidden', 'true');
  }

  /* ---------- footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- reveal on scroll (skipped for reduced motion) ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (revealEls.length && 'IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
    /* Safety net: content must never stay invisible. Anything already
       scrolled past gets revealed even if the observer is throttled
       (fast scrolling, headless renderers, exotic browsers). */
    var safety = function () {
      revealEls.forEach(function (el) {
        if (!el.classList.contains('in') &&
            el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add('in'); io.unobserve(el);
        }
      });
    };
    window.addEventListener('scroll', safety, { passive: true });
    setTimeout(safety, 2500);
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- gallery filter ---------- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var pieces = Array.prototype.slice.call(document.querySelectorAll('.piece'));
  if (filterBtns.length && pieces.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');
        var f = btn.getAttribute('data-filter');
        pieces.forEach(function (p) {
          p.hidden = (f !== 'all' && p.getAttribute('data-technique') !== f);
        });
        refreshVisible();
      });
    });
  }

  /* ---------- lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  var visible = pieces.slice();
  function refreshVisible() {
    visible = pieces.filter(function (p) { return !p.hidden; });
  }
  if (lightbox && pieces.length) {
    var lbImg = document.getElementById('lbImg');
    var lbTitle = document.getElementById('lbTitle');
    var lbTomb = document.getElementById('lbTomb');
    var lbNote = document.getElementById('lbNote');
    var lbCaption = document.getElementById('lbCaption');
    var lbCount = document.getElementById('lbCount');
    var lbClose = document.getElementById('lbClose');
    var lbPrev = document.getElementById('lbPrev');
    var lbNext = document.getElementById('lbNext');
    var current = 0;
    var lastFocus = null;

    function show(i) {
      current = (i + visible.length) % visible.length;
      var fig = visible[current].querySelector('figure');
      lbImg.src = fig.getAttribute('data-full');
      lbImg.alt = fig.querySelector('img').alt;
      lbTitle.textContent = fig.getAttribute('data-title');
      lbTomb.textContent = fig.getAttribute('data-tomb');
      lbNote.textContent = fig.getAttribute('data-note');
      lbCaption.textContent = fig.getAttribute('data-caption');
      lbCount.textContent = (current + 1) + ' / ' + visible.length;
    }
    function open(fig) {
      refreshVisible();
      var piece = fig.closest('.piece');
      var idx = visible.indexOf(piece);
      lastFocus = fig;
      lightbox.hidden = false;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
      show(idx >= 0 ? idx : 0);
      lbClose.focus();
    }
    function close() {
      lightbox.classList.remove('open');
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }
    pieces.forEach(function (p) {
      var fig = p.querySelector('figure');
      fig.addEventListener('click', function () { open(fig); });
      fig.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); open(fig); }
      });
    });
    lbClose.addEventListener('click', close);
    lbPrev.addEventListener('click', function () { show(current - 1); });
    lbNext.addEventListener('click', function () { show(current + 1); });
    lightbox.addEventListener('click', function (ev) {
      if (ev.target === lightbox) close();
    });
    document.addEventListener('keydown', function (ev) {
      if (!lightbox.classList.contains('open')) return;
      if (ev.key === 'Escape') close();
      if (ev.key === 'ArrowLeft') show(current - 1);
      if (ev.key === 'ArrowRight') show(current + 1);
    });
  }

  /* ---------- enquiry form ---------- */
  var form = document.getElementById('enquiryForm');
  if (form) {
    var success = document.getElementById('formSuccess');
    var fields = {
      fName: { test: function (v) { return v.trim().length >= 2; }, err: 'eName' },
      fEmail: { test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }, err: 'eEmail' },
      fType: { test: function (v) { return v !== ''; }, err: 'eType' },
      fMsg: { test: function (v) { return v.trim().length >= 10; }, err: 'eMsg' }
    };
    function validate(id) {
      var input = document.getElementById(id);
      var rule = fields[id];
      var ok = rule.test(input.value);
      input.setAttribute('aria-invalid', ok ? 'false' : 'true');
      document.getElementById(rule.err).classList.toggle('show', !ok);
      return ok;
    }
    Object.keys(fields).forEach(function (id) {
      var input = document.getElementById(id);
      input.addEventListener('blur', function () { validate(id); });
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') validate(id);
      });
    });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var results = Object.keys(fields).map(validate);
      if (results.indexOf(false) !== -1) {
        var firstBad = form.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        return;
      }
      /* Demonstration only: nothing is transmitted or stored. */
      form.style.display = 'none';
      success.classList.add('show');
      success.focus();
    });
  }
})();
