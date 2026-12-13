/* Torino Velodrome — shared behaviour: drawer, toasts, reveal, sound switch */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- drawer */
  var burger = document.querySelector('[data-menu]');
  var drawer = document.querySelector('[data-drawer]');
  var closeBtn = document.querySelector('[data-menu-close]');

  function setDrawer(open) {
    if (!drawer || !burger) return;
    drawer.setAttribute('data-open', open ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.setAttribute('data-lock', open ? '1' : '0');
    if (open) {
      var first = drawer.querySelector('a, button');
      if (first) first.focus({ preventScroll: true });
    } else {
      burger.focus({ preventScroll: true });
    }
  }
  if (burger) burger.addEventListener('click', function () {
    setDrawer(burger.getAttribute('aria-expanded') !== 'true');
  });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  if (drawer) drawer.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setDrawer(false); });
  });

  /* ---------------------------------------------------------------- toasts */
  var host = document.querySelector('[data-toasts]');
  if (!host) {
    host = document.createElement('div');
    host.className = 'toasts';
    host.setAttribute('data-toasts', '');
    host.setAttribute('role', 'status');
    host.setAttribute('aria-live', 'polite');
    document.body.appendChild(host);
  }
  var timer = null;
  function toast(title, sub, tone) {
    var el = document.createElement('div');
    el.className = 'toast';
    if (tone) el.setAttribute('data-tone', tone);
    el.innerHTML = '<div><b></b><span></span></div>';
    el.querySelector('b').textContent = title;
    el.querySelector('span').textContent = sub || '';
    host.appendChild(el);
    while (host.children.length > 3) host.removeChild(host.firstElementChild);
    setTimeout(function () {
      el.classList.add('out');
      setTimeout(function () { el.remove(); }, 320);
    }, 3800);
  }
  window.tvToast = toast;
  document.querySelectorAll('[data-toast]').forEach(function (b) {
    b.addEventListener('click', function () {
      toast(b.getAttribute('data-toast'), b.getAttribute('data-toast-sub') || '', b.getAttribute('data-toast-tone') || '');
    });
  });

  /* ---------------------------------------------------------------- reveal */
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------------------------------------------------------------- sound */
  var sndBtns = document.querySelectorAll('[data-sound]');
  var state = 0;                       // 0 off · 1 freewheel · 2 wind tunnel
  var modes = [
    { label: 'off', msg: ['Sound off', 'Freewheel and tunnel muted'] },
    { label: 'freewheel', msg: ['Freewheel on', '72-tooth hub · coasting'] },
    { label: 'wind tunnel', msg: ['Wind tunnel on', '18 m/s · low turbulence'] }
  ];
  function paint() {
    sndBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', state ? 'true' : 'false');
      b.setAttribute('aria-label', 'Sound: ' + modes[state].label + ' — press to change');
      b.title = 'Sound: ' + modes[state].label;
    });
  }
  sndBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      state = (state + 1) % 3;
      paint();
      if (window.tvAudio) window.tvAudio.set(state);
      toast(modes[state].msg[0], modes[state].msg[1], state === 2 ? 'cyan' : '');
    });
  });
  paint();

  /* pause audio when the tab hides */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && window.tvAudio) window.tvAudio.mute(true);
    else if (window.tvAudio) window.tvAudio.mute(state === 0);
  });

  /* ---------------------------------------------------------------- misc */
  var yr = document.querySelector('[data-year]');
  if (yr) yr.textContent = new Date().getFullYear();

  document.querySelectorAll('[data-scroll-to]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      var t = document.querySelector(a.getAttribute('data-scroll-to'));
      if (!t) return;
      ev.preventDefault();
      t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  });

  window.tvSetDrawer = setDrawer;
})();
