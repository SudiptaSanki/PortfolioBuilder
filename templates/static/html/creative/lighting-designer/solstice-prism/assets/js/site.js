/* Solstice Prism — shared behaviour: solar phase, navigation, reveals. */
(function () {
  'use strict';

  var root = document.documentElement;
  var PHASES = ['day', 'dusk', 'deep'];
  var META = {
    day: { full: 'Daylight Glacier', short: 'Daylight' },
    dusk: { full: 'Dusk Cobalt', short: 'Dusk' },
    deep: { full: 'Deep Slate-Teal', short: 'Deep slate' }
  };
  var STORE_KEY = 'sp-solar-phase';
  var current = 'day';

  function readStored() {
    try {
      var value = window.localStorage.getItem(STORE_KEY);
      return PHASES.indexOf(value) >= 0 ? value : null;
    } catch (err) {
      return null;
    }
  }

  function store(phase) {
    try { window.localStorage.setItem(STORE_KEY, phase); } catch (err) { /* file:// or private mode */ }
  }

  function applyPhase(phase, options) {
    if (PHASES.indexOf(phase) < 0) return;
    current = phase;
    root.setAttribute('data-phase', phase);
    var meta = META[phase];
    var next = PHASES[(PHASES.indexOf(phase) + 1) % PHASES.length];

    Array.prototype.forEach.call(document.querySelectorAll('[data-phase-text]'), function (el) {
      el.textContent = meta.short;
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-phase-dial]'), function (el) {
      el.setAttribute('aria-label', 'Solar phase: ' + meta.full + '. Switch to ' + META[next].full);
      el.setAttribute('title', 'Solar phase: ' + meta.full);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-phase-choice]'), function (el) {
      el.setAttribute('aria-pressed', el.getAttribute('data-phase-choice') === phase ? 'true' : 'false');
    });

    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', phase === 'day' ? '#E6F2F4' : phase === 'dusk' ? '#1B2F6E' : '#0F292E');
    }

    if (!options || !options.silent) store(phase);
    document.dispatchEvent(new CustomEvent('sp:phase', { detail: { phase: phase } }));
  }

  function cyclePhase() {
    applyPhase(PHASES[(PHASES.indexOf(current) + 1) % PHASES.length]);
  }

  /* --- phase controls --- */
  document.addEventListener('click', function (event) {
    var dial = event.target.closest('[data-phase-dial]');
    if (dial) {
      cyclePhase();
      return;
    }
    var choice = event.target.closest('[data-phase-choice]');
    if (choice) {
      applyPhase(choice.getAttribute('data-phase-choice'));
    }
  });

  document.addEventListener('keydown', function (event) {
    var dial = event.target.closest && event.target.closest('[data-phase-dial]');
    if (!dial) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      cyclePhase();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      var index = (PHASES.indexOf(current) - 1 + PHASES.length) % PHASES.length;
      applyPhase(PHASES[index]);
    }
  });

  applyPhase(readStored() || 'day', { silent: true });

  /* --- mobile navigation --- */
  var panel = document.getElementById('navPanel');
  var scrim = document.querySelector('.nav-scrim');
  var openBtn = document.querySelector('[data-nav-open]');
  var lastFocus = null;

  function focusables() {
    if (!panel) return [];
    return Array.prototype.slice.call(panel.querySelectorAll('a[href], button:not([disabled])')).filter(function (el) {
      return el.offsetParent !== null;
    });
  }

  function openNav() {
    if (!panel) return;
    lastFocus = document.activeElement;
    panel.classList.add('is-open');
    if (scrim) scrim.classList.add('is-open');
    document.body.classList.add('is-locked');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    var close = panel.querySelector('.nav-close');
    if (close) close.focus();
  }

  function closeNav() {
    if (!panel || !panel.classList.contains('is-open')) return;
    panel.classList.remove('is-open');
    if (scrim) scrim.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (openBtn) openBtn.addEventListener('click', openNav);
  Array.prototype.forEach.call(document.querySelectorAll('[data-nav-close]'), function (el) {
    el.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', function (event) {
    if (!panel || !panel.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeNav();
      return;
    }
    if (event.key === 'Tab') {
      var items = focusables();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 980 && panel && panel.classList.contains('is-open')) closeNav();
  });

  /* close the sheet after following a link */
  if (panel) {
    Array.prototype.forEach.call(panel.querySelectorAll('a[href]'), function (link) {
      link.addEventListener('click', function () {
        panel.classList.remove('is-open');
        if (scrim) scrim.classList.remove('is-open');
        document.body.classList.remove('is-locked');
        if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --- header state --- */
  var head = document.getElementById('siteHead');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* --- reveals --- */
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealed = document.querySelectorAll('[data-reveal]');
  if (reduced || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(revealed, function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(revealed, function (el) { io.observe(el); });
  }

  window.SP = {
    phases: PHASES.slice(),
    meta: META,
    getPhase: function () { return current; },
    setPhase: function (phase) { applyPhase(phase); },
    reducedMotion: reduced
  };
})();
