/* Brume Alpine: shared chrome (rail, drawer, toasts, tooltips, popovers, reveal) */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---------- rail condense ---------- */
  var rail = document.querySelector('.rail');
  function onScroll() {
    if (!rail) return;
    rail.classList.toggle('is-stuck', window.scrollY > 26);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- drawer ---------- */
  var drawer = document.querySelector('[data-drawer]');
  var panel = drawer ? drawer.querySelector('.drawer-panel') : null;
  var openBtn = document.querySelector('[data-menu-open]');
  var closeBtn = document.querySelector('[data-menu-close]');
  var lastFocus = null;

  function focusables(scope) {
    return Array.prototype.slice.call(
      scope.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) { return el.offsetParent !== null; });
  }

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.setAttribute('data-open', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    var first = panel.querySelector('[data-menu-close]');
    window.setTimeout(function () { if (first) first.focus(); }, 90);
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.setAttribute('data-open', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (openBtn) {
      openBtn.setAttribute('aria-expanded', 'false');
      openBtn.focus();
    }
  }

  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer) closeDrawer();
    });
    document.addEventListener('keydown', function (e) {
      if (drawer.getAttribute('data-open') !== 'true') return;
      if (e.key === 'Escape') { closeDrawer(); return; }
      if (e.key === 'Tab') {
        var items = focusables(panel);
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- toasts ---------- */
  var stack = document.querySelector('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    stack.setAttribute('aria-live', 'polite');
    stack.setAttribute('aria-atomic', 'false');
    document.body.appendChild(stack);
  }

  var ICONS = {
    info: '<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><circle cx="6.5" cy="6.5" r="5.6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M6.5 5.7v4" stroke="currentColor" stroke-width="1.3"/><circle cx="6.5" cy="3.9" r=".8" fill="currentColor"/></svg>',
    signal: '<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M6.5 1.4 12 11.2H1L6.5 1.4z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M6.5 5.2v2.9" stroke="currentColor" stroke-width="1.3"/><circle cx="6.5" cy="9.6" r=".7" fill="currentColor"/></svg>',
    check: '<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M2 7l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function toast(opts) {
    var duration = opts.duration || 6000;
    var el = document.createElement('div');
    el.className = 'toast' + (opts.tone === 'signal' ? ' toast--signal' : '');
    el.setAttribute('role', 'status');
    el.style.setProperty('--toast-ms', duration + 'ms');

    var mark = document.createElement('span');
    mark.className = 'toast__mark';
    mark.innerHTML = ICONS[opts.tone === 'signal' ? 'signal' : (opts.tone === 'check' ? 'check' : 'info')];

    var body = document.createElement('div');
    body.className = 'toast__body';
    var title = document.createElement('div');
    title.className = 'toast__title';
    title.textContent = opts.title || 'Lift board';
    var text = document.createElement('div');
    text.className = 'toast__text';
    text.textContent = opts.text || '';
    body.appendChild(title);
    body.appendChild(text);

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'toast__close';
    close.setAttribute('aria-label', 'Dismiss notification');
    close.innerHTML = '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';

    var bar = document.createElement('span');
    bar.className = 'toast__bar';

    el.appendChild(mark);
    el.appendChild(body);
    el.appendChild(close);
    el.appendChild(bar);
    stack.appendChild(el);

    var remaining = duration;
    var started = Date.now();
    var paused = false;
    var timer = window.setTimeout(dismiss, duration);

    function dismiss() {
      window.clearTimeout(timer);
      el.classList.add('is-out');
      window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 240);
    }
    function pause() {
      if (paused) return;
      paused = true;
      remaining = Math.max(600, remaining - (Date.now() - started));
      window.clearTimeout(timer);
      el.classList.add('is-paused');
    }
    function resume() {
      if (!paused) return;
      paused = false;
      started = Date.now();
      el.classList.remove('is-paused');
      timer = window.setTimeout(dismiss, remaining);
    }
    close.addEventListener('click', dismiss);
    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', resume);
    el.addEventListener('focusin', pause);
    el.addEventListener('focusout', function (e) {
      if (!el.contains(e.relatedTarget)) resume();
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) pause(); else resume();
    });

    var all = stack.querySelectorAll('.toast');
    if (all.length > 3) {
      all[0].classList.add('is-out');
      window.setTimeout(function () { if (all[0].parentNode) all[0].parentNode.removeChild(all[0]); }, 240);
    }
    return el;
  }

  /* ---------- tooltips ---------- */
  var tips = Array.prototype.slice.call(document.querySelectorAll('.tip-wrap'));
  var tipTimer = null;
  var lastTipAt = 0;
  var activeTip = null;

  function placeTip(pop, btn) {
    var r = btn.getBoundingClientRect();
    pop.setAttribute('data-open', 'true');
    var pw = pop.offsetWidth;
    var ph = pop.offsetHeight;
    var left = r.left + r.width / 2 - pw / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - pw - 12));
    var top = r.top - ph - 9;
    if (top < 8) top = r.bottom + 9;
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
  }

  function showTip(wrap, immediate) {
    var btn = wrap.querySelector('.tip-btn');
    var pop = wrap.querySelector('.tip-pop');
    if (!btn || !pop) return;
    window.clearTimeout(tipTimer);
    var delay = immediate ? 0 : (Date.now() - lastTipAt > 2500 ? 380 : 0);
    tipTimer = window.setTimeout(function () {
      if (activeTip && activeTip !== pop) activeTip.setAttribute('data-open', 'false');
      placeTip(pop, btn);
      activeTip = pop;
      lastTipAt = Date.now();
    }, delay);
  }
  function hideTip(wrap) {
    window.clearTimeout(tipTimer);
    var pop = wrap.querySelector('.tip-pop');
    if (pop) pop.setAttribute('data-open', 'false');
    if (activeTip === pop) activeTip = null;
  }
  tips.forEach(function (wrap) {
    var btn = wrap.querySelector('.tip-btn');
    if (!btn) return;
    wrap.addEventListener('mouseenter', function () { showTip(wrap, false); });
    wrap.addEventListener('mouseleave', function () { hideTip(wrap); });
    btn.addEventListener('focus', function () { showTip(wrap, true); });
    btn.addEventListener('blur', function () { hideTip(wrap); });
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      showTip(wrap, true);
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      tips.forEach(hideTip);
      closeAllPops();
    }
  });
  window.addEventListener('scroll', function () {
    tips.forEach(hideTip);
    closeAllPops();
  }, { passive: true });

  /* ---------- popovers ---------- */
  var popButtons = Array.prototype.slice.call(document.querySelectorAll('[data-pop-btn]'));

  function closeAllPops(except) {
    popButtons.forEach(function (btn) {
      var id = btn.getAttribute('aria-controls');
      var panel = id ? document.getElementById(id) : null;
      if (!panel || panel === except) return;
      panel.setAttribute('data-open', 'false');
      btn.setAttribute('aria-expanded', 'false');
    });
  }

  function placePop(panel, btn) {
    var r = btn.getBoundingClientRect();
    panel.setAttribute('data-open', 'true');
    var pw = panel.offsetWidth;
    var ph = panel.offsetHeight;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var left = r.left;
    if (left + pw > vw - 12) left = vw - pw - 12;
    left = Math.max(12, left);
    var top = r.bottom + 10;
    if (top + ph > vh - 12) top = Math.max(12, r.top - ph - 10);
    panel.style.left = left + 'px';
    panel.style.top = top + 'px';
    panel.style.setProperty('--pop-origin', Math.min(pw, Math.max(0, r.left + r.width / 2 - left)) + 'px 0');
  }

  popButtons.forEach(function (btn) {
    var id = btn.getAttribute('aria-controls');
    var panel = id ? document.getElementById(id) : null;
    if (!panel) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = panel.getAttribute('data-open') === 'true';
      closeAllPops(panel);
      if (isOpen) {
        panel.setAttribute('data-open', 'false');
        btn.setAttribute('aria-expanded', 'false');
        return;
      }
      placePop(panel, btn);
      btn.setAttribute('aria-expanded', 'true');
    });
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest('.pop-panel') || e.target.closest('[data-pop-btn]')) return;
    closeAllPops();
  });
  document.addEventListener('click', function (e) {
    var close = e.target.closest('[data-pop-close]');
    if (close) {
      var p = close.closest('.pop-panel');
      if (p) {
        p.setAttribute('data-open', 'false');
        var b = document.querySelector('[aria-controls="' + p.id + '"]');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    }
  });
  window.addEventListener('resize', function () { closeAllPops(); });

  /* ---------- reveal ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  // fail open: content must never stay unseen if an observer misses an element
  window.setTimeout(function () {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }, reduceMotion ? 0 : 4200);

  /* ---------- misc ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  window.Brume = {
    toast: toast,
    reduceMotion: reduceMotion,
    closePops: closeAllPops
  };
})();
