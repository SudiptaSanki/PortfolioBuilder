/* Forma Triad shared behaviour: sticky header, mobile drawer with a focus trap,
   scroll reveals, the Bengaluru clock, and the copy-to-clipboard helper. */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var header = document.querySelector('[data-header]');
  var toggle = document.querySelector('[data-nav-toggle]');
  var drawer = document.querySelector('[data-drawer]');
  var closeBtn = document.querySelector('[data-drawer-close]');
  var lastFocus = null;

  /* ------------------------------- header -------------------------------- */

  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-stuck', window.scrollY > 6);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------- drawer -------------------------------- */

  function focusables(root) {
    return Array.prototype.filter.call(
      root.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'),
      function (el) { return el.getClientRects().length > 0; }
    );
  }

  function openDrawer() {
    if (!drawer || !toggle) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.removeAttribute('inert');
    drawer.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('is-locked');
    var first = drawer.querySelector('.drawer-close');
    if (first) first.focus();
  }

  function closeDrawer(returnFocus) {
    if (!drawer || !toggle) return;
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('is-locked');
    if (returnFocus !== false) {
      var target = (lastFocus && lastFocus.focus) ? lastFocus : toggle;
      target.focus();
    }
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeDrawer();
      else openDrawer();
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', function () { closeDrawer(); });

  if (drawer) {
    drawer.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeDrawer();
        return;
      }
      if (event.key !== 'Tab') return;
      var items = focusables(drawer);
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
    });
    drawer.addEventListener('click', function (event) {
      var link = event.target.closest('a[href]');
      if (link) closeDrawer(false);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && drawer && drawer.classList.contains('is-open')) closeDrawer();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 900 && drawer && drawer.classList.contains('is-open')) closeDrawer(false);
  });

  /* ------------------------------- reveals ------------------------------- */

  var revealables = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0.06 });
    Array.prototype.forEach.call(revealables, function (el) { io.observe(el); });
    window.setTimeout(function () {
      Array.prototype.forEach.call(revealables, function (el) { el.classList.add('is-in'); });
    }, 6000);
  } else {
    Array.prototype.forEach.call(revealables, function (el) { el.classList.add('is-in'); });
  }

  /* -------------------------------- clock -------------------------------- */

  var clock = document.querySelector('[data-clock]');
  function tickClock() {
    if (!clock) return;
    try {
      clock.textContent = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata'
      }).format(new Date());
    } catch (err) {
      clock.textContent = new Date().toTimeString().slice(0, 5);
    }
  }
  tickClock();
  window.setInterval(tickClock, 15000);

  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ------------------------------- clipboard ------------------------------ */

  function copyText(text, onDone) {
    function fallback() {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); } catch (err) { /* no clipboard, no promise */ }
      document.body.removeChild(area);
      if (onDone) onDone();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { if (onDone) onDone(); }, fallback);
    } else {
      fallback();
    }
  }

  window.FormaTriad = window.FormaTriad || {};
  window.FormaTriad.copy = copyText;
  window.FormaTriad.reduceMotion = reduce.matches;
})();
