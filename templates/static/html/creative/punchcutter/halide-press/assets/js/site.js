/* Halide Press, shared behaviour: header, drawer, reveals, press counter,
   clock, marquee and the footer proof list. */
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
    header.classList.toggle('is-stuck', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------- drawer -------------------------------- */

  function focusables(root) {
    return Array.prototype.filter.call(
      root.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'),
      function (el) { return el.offsetParent !== null || el.getClientRects().length > 0; }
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
      (lastFocus && lastFocus.focus ? lastFocus : toggle).focus();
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
    if (window.innerWidth > 980 && drawer && drawer.classList.contains('is-open')) closeDrawer(false);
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
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(revealables, function (el) { io.observe(el); });
    /* safety net: anything still hidden after five seconds shows up */
    window.setTimeout(function () {
      Array.prototype.forEach.call(revealables, function (el) { el.classList.add('is-in'); });
    }, 5000);
  } else {
    Array.prototype.forEach.call(revealables, function (el) { el.classList.add('is-in'); });
  }

  /* -------------------------------- clock -------------------------------- */

  var clock = document.querySelector('[data-clock]');
  function tickClock() {
    if (!clock) return;
    try {
      clock.textContent = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Europe/London'
      }).format(new Date());
    } catch (err) {
      clock.textContent = new Date().toTimeString().slice(0, 5);
    }
  }
  tickClock();
  window.setInterval(tickClock, 20000);

  /* ------------------------------ marquee -------------------------------- */

  var track = document.querySelector('[data-marquee]');
  if (track) {
    var items = Array.prototype.slice.call(track.children);
    items.forEach(function (item) {
      var copy = item.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      track.appendChild(copy);
    });
  }

  /* --------------------------- press counter ----------------------------- */

  var counterEl = document.querySelector('[data-press-count]');
  var impressions = document.querySelector('[data-impressions]');
  var pullBtn = document.querySelector('[data-pull-proof]');
  var toast = document.querySelector('[data-proof-toast]');
  var count = 148206;
  var toastTimer = null;

  function paint() {
    if (counterEl) counterEl.textContent = count.toLocaleString('en-GB');
  }
  paint();

  if (counterEl && !reduce.matches) {
    window.setInterval(function () {
      count += 1;
      paint();
    }, 1400);
  }

  if (pullBtn) {
    pullBtn.addEventListener('click', function () {
      count += 1;
      paint();
      if (impressions) {
        impressions.classList.remove('is-pulling');
        void impressions.offsetWidth;
        impressions.classList.add('is-pulling');
      }
      if (toast) {
        var ref = 'HP-' + String(2612) + '-' + String(1000 + (count % 9000));
        toast.textContent = 'Proof ' + ref + ' pulled. Sheet on rack 3 to dry.';
        toast.classList.add('is-on');
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(function () { toast.classList.remove('is-on'); }, 4200);
      }
    });
  }

  /* ---------------------------- proof list form -------------------------- */

  var subForm = document.querySelector('[data-sub-form]');
  if (subForm) {
    subForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var input = subForm.querySelector('input[type="email"]');
      var status = document.querySelector('[data-sub-status]');
      if (!input || !status) return;
      var value = input.value.trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      status.textContent = valid
        ? 'On the list. The next letter goes out with the March run.'
        : 'That address needs a domain, like studio.co.uk.';
      if (valid) input.value = '';
    });
  }
})();
