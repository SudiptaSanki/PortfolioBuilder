/* Tala Tea — shared UI: dock, plate deck, reveal, toasts, solstice counter. */
(function () {
  'use strict';

  var T = window.TALA || (window.TALA = {});
  var doc = document;

  function qs(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function qsa(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function clamp(n, a, b) { return n < a ? a : n > b ? b : n; }
  function on(el, ev, fn, opts) { if (el) el.addEventListener(ev, fn, opts); }
  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  function reduced() { return reduceMQ.matches; }

  function focusables(root) {
    return qsa('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', root)
      .filter(function (el) { return el.offsetWidth > 0 || el.offsetHeight > 0 || el === doc.activeElement; });
  }

  /* ---------- toasts ---------- */
  function toast(label, msg, opts) {
    opts = opts || {};
    var host = qs('#toasts');
    if (!host) return null;
    while (host.children.length >= 3) host.removeChild(host.firstElementChild);

    var el = doc.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    var lab = doc.createElement('div');
    lab.className = 'toast__label';
    lab.textContent = label;
    var close = doc.createElement('button');
    close.className = 'toast__close';
    close.type = 'button';
    close.setAttribute('aria-label', 'Dismiss');
    close.innerHTML = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
    var body = doc.createElement('div');
    body.className = 'toast__msg';
    body.innerHTML = msg;
    el.appendChild(lab);
    el.appendChild(close);
    el.appendChild(body);
    host.appendChild(el);

    requestAnimationFrame(function () { el.classList.add('is-in'); });

    var timer = 0;
    function dismiss() {
      if (!el.parentNode) return;
      clearTimeout(timer);
      el.classList.remove('is-in');
      el.classList.add('is-out');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 340);
    }
    function arm() { clearTimeout(timer); timer = setTimeout(dismiss, opts.duration || 6500); }
    close.addEventListener('click', dismiss);
    el.addEventListener('mouseenter', function () { clearTimeout(timer); });
    el.addEventListener('mouseleave', arm);
    el.addEventListener('focusin', function () { clearTimeout(timer); });
    el.addEventListener('focusout', arm);
    arm();
    return { dismiss: dismiss };
  }

  T.ui = {
    qs: qs, qsa: qsa, clamp: clamp, on: on, reduced: reduced,
    toast: toast, focusables: focusables
  };

  /* ---------- floating dock ---------- */
  (function dock() {
    var toggle = qs('.dock__toggle');
    var panel = qs('#dockPanel');
    if (!toggle || !panel) return;
    var lastFocus = null;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.classList.toggle('is-open', open);
      panel.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (open) {
        lastFocus = doc.activeElement;
        var first = focusables(panel)[0];
        if (first) setTimeout(function () { first.focus(); }, 60);
      } else if (lastFocus) {
        lastFocus.focus();
        lastFocus = null;
      }
    }
    function isOpen() { return panel.classList.contains('is-open'); }

    toggle.addEventListener('click', function () { setOpen(!isOpen()); });
    on(qs('.dock__panel-close', panel), 'click', function () { setOpen(false); });
    qsa('a', panel).forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });

    doc.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') { e.preventDefault(); setOpen(false); }
      if (e.key === 'Tab') {
        var f = focusables(panel);
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    doc.addEventListener('pointerdown', function (e) {
      if (!isOpen()) return;
      if (panel.contains(e.target) || toggle.contains(e.target)) return;
      setOpen(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && isOpen()) setOpen(false);
    });
  })();

  /* ---------- dock hides while reading ---------- */
  (function dockAutoHide() {
    var dock = qs('.dock');
    if (!dock) return;
    var lastY = window.pageYOffset;
    var ticking = false;
    var hidden = false;

    function update() {
      ticking = false;
      var y = window.pageYOffset;
      var panel = qs('#dockPanel');
      if (panel && panel.classList.contains('is-open')) {
        if (hidden) { hidden = false; dock.classList.remove('is-hidden'); }
        lastY = y;
        return;
      }
      if (y < 90) hidden = false;
      else if (y > lastY + 6) hidden = true;
      else if (y < lastY - 6) hidden = false;
      lastY = y;
      dock.classList.toggle('is-hidden', hidden);
    }

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });

    dock.addEventListener('focusin', function () {
      hidden = false;
      dock.classList.remove('is-hidden');
    });
  })();

  /* ---------- current page in the dock ---------- */
  (function nav() {
    var page = doc.body.getAttribute('data-page');
    if (!page) return;
    qsa('[data-nav]').forEach(function (a) {
      var isOn = a.getAttribute('data-nav') === page;
      a.classList.toggle('is-active', isOn);
      if (isOn) a.setAttribute('aria-current', 'page');
    });
  })();

  /* ---------- solstice counter ---------- */
  (function solstice() {
    var el = qs('#solstice');
    if (!el) return;
    function nextSolstice(now) {
      var y = now.getFullYear();
      var d = new Date(y, 11, 21, 0, 0, 0);
      if (now.getTime() > d.getTime() + 86400000) d = new Date(y + 1, 11, 21, 0, 0, 0);
      return d;
    }
    function paint() {
      var now = new Date();
      var s = nextSolstice(now);
      var days = Math.round((s - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
      var label;
      if (days === 0) label = 'Solstice today';
      else if (days === 1) label = 'Solstice tomorrow';
      else label = 'Solstice in ' + days + ' days';
      el.textContent = label;
    }
    paint();
    setInterval(paint, 3600000);
  })();

  /* ---------- plate deck ---------- */
  (function deck() {
    var plates = qsa('[data-plate]');
    if (!plates.length) return;
    var root = doc.documentElement;
    var ticking = false;

    function topOffset() {
      var v = getComputedStyle(root).getPropertyValue('--plate-top');
      var n = parseFloat(v);
      return isNaN(n) ? 96 : n;
    }

    function markTall() {
      var limit = window.innerHeight - topOffset() - 26 - 56;
      plates.forEach(function (p) {
        var tall = p.offsetHeight > limit;
        p.classList.toggle('is-tall', tall);
        if (tall) p.style.setProperty('--depth', '0');
      });
    }

    function update() {
      ticking = false;
      if (reduced() || window.innerWidth < 861) {
        plates.forEach(function (p) { p.style.setProperty('--depth', '0'); });
        return;
      }
      var top = topOffset();
      var start = window.innerHeight;
      plates.forEach(function (p, i) {
        var next = plates[i + 1];
        if (!next || p.classList.contains('is-tall')) { p.style.setProperty('--depth', '0'); return; }
        var r = next.getBoundingClientRect();
        var d = clamp((start - r.top) / (start - top), 0, 1);
        p.style.setProperty('--depth', d.toFixed(3));
      });
    }

    function request() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', function () { markTall(); request(); });
    window.addEventListener('load', function () { markTall(); update(); });
    markTall();
    update();
  })();

  /* ---------- reveal ---------- */
  (function reveal() {
    var items = qsa('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || reduced()) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
    // fail open: nothing stays invisible
    setTimeout(function () {
      items.forEach(function (el) { el.classList.add('is-in'); });
      io.disconnect();
    }, 2600);
  })();

  /* ---------- next table ---------- */
  (function nextTable() {
    var el = qs('[data-next]');
    if (!el) return;
    var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 2);
    while ([0, 4, 5, 6].indexOf(d.getDay()) === -1) d.setDate(d.getDate() + 1);
    el.innerHTML = '<span class="mono">Next table</span><b>' + days[d.getDay()] + ' ' + d.getDate() + ' ' + months[d.getMonth()] + ', 18:30</b><span>Ten seats</span>';
  })();

  /* ---------- year ---------- */
  qsa('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- today ---------- */
  (function today() {
    var els = qsa('[data-today]');
    if (!els.length) return;
    var d = new Date();
    var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var text = d.getDate() + ' ' + months[d.getMonth()];
    els.forEach(function (el) { el.textContent = text; });
  })();
})();
