/* Onyx Observatory — shared site behaviour
   header, drawer, toasts, reveal, clock, pulsar-sweep audio */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- clock ---------- */
  function tick() {
    var now = new Date();
    var hh = String(now.getUTCHours()).padStart(2, '0');
    var mm = String(now.getUTCMinutes()).padStart(2, '0');
    var ss = String(now.getUTCSeconds()).padStart(2, '0');
    $$('[data-utc]').forEach(function (el) { el.textContent = hh + ':' + mm + ':' + ss; });
  }
  tick();
  setInterval(tick, 1000);

  $$('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ---------- header ---------- */
  var head = $('[data-head]');
  if (head) {
    var onScroll = function () { head.classList.toggle('is-scrolled', window.scrollY > 10); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- drawer ---------- */
  var drawer = $('[data-drawer]');
  var burger = $('[data-burger]');
  var lastFocus = null;

  function drawerOpen() {
    if (!drawer || !burger) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    var close = $('[data-drawer-close]', drawer);
    if (close) close.focus({ preventScroll: true });
  }
  function drawerClose() {
    if (!drawer || !burger) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  if (burger) {
    burger.addEventListener('click', function () {
      if (drawer && drawer.classList.contains('is-open')) drawerClose(); else drawerOpen();
    });
  }
  $$('[data-drawer-close]').forEach(function (b) { b.addEventListener('click', drawerClose); });
  if (drawer) {
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', drawerClose); });
  }
  window.addEventListener('resize', function () {
    if (window.innerWidth > 980 && drawer && drawer.classList.contains('is-open')) drawerClose();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (drawer && drawer.classList.contains('is-open')) { drawerClose(); return; }
    $$('[data-close-on-esc]').forEach(function (el) { el.click(); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || !drawer || !drawer.classList.contains('is-open')) return;
    var items = $$('a, button', drawer).filter(function (el) { return el.offsetParent !== null; });
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- reveal on scroll ---------- */
  var reveals = $$('[data-reveal]');
  if (reveals.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      reveals.forEach(function (el, i) {
        el.style.setProperty('--d', (i % 4) * 70 + 'ms');
        io.observe(el);
      });
    }
  }

  /* ---------- toasts ---------- */
  var host = $('[data-toasts]');
  var MESSAGES = {
    slew: { title: 'Slew queued', body: 'All sixteen dishes are moving to Cassiopeia A. Settle in 42 seconds.', tone: 'lime' },
    ping: { title: 'Control room pinged', body: 'A night operator will answer within one pass, usually under 10 minutes.', tone: 'cyan' },
    park: { title: 'Array parked', body: 'All dishes stowed at zenith. Tracking is released until the next command.', tone: 'cyan' },
    track: { title: 'Tracking engaged', body: 'Beams locked to the requested source. Azimuth and elevation are live below.', tone: 'lime' },
    sweep: { title: 'Beam sweep on', body: 'The array is sweeping elevation 18°–78°. Press again to settle.', tone: 'cyan' },
    saved: { title: 'Dish added to watch list', body: 'You will get a single email the next time this receiver cools down.', tone: 'lime' },
    copy: { title: 'Coordinates copied', body: '34.1300 N, 107.6200 W — paste them into any telescope scheduler.', tone: 'cyan' },
    scan: { title: 'Diagnostic complete', body: '16 of 16 dishes nominal. Cryostat B is 0.4 K warmer than the rest.', tone: 'lime' },
    hold: { title: 'Window held', body: 'Your observation is held for 20 minutes while you finish the request.', tone: 'lime' },
    error: { title: 'Not yet', body: 'A few fields still need an answer before this can be sent.', tone: 'warn' }
  };

  var ICONS = {
    cyan: '<svg class="toast__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M10 6v5l3 2"/></svg>',
    lime: '<svg class="toast__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m3.5 10.5 4.2 4.2 8.8-9"/></svg>',
    warn: '<svg class="toast__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M10 3.2 18 17H2Z"/><path d="M10 8v4M10 14.2v.2"/></svg>'
  };

  function toast(opts) {
    if (!host) return null;
    var o = typeof opts === 'string' ? (MESSAGES[opts] || { title: opts }) : (opts || {});
    var tone = o.tone || 'cyan';
    var el = document.createElement('div');
    el.className = 'toast toast--' + tone;
    el.setAttribute('role', 'status');
    var time = new Date();
    el.innerHTML =
      (ICONS[tone] || ICONS.cyan) +
      '<div><p class="toast__title"></p><p class="toast__body"></p><p class="toast__time">' +
        String(time.getUTCHours()).padStart(2, '0') + ':' + String(time.getUTCMinutes()).padStart(2, '0') + ' UTC · logged</p></div>' +
      '<button class="toast__x" type="button" aria-label="Dismiss notification"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13"/></svg></button>';
    $('.toast__title', el).textContent = o.title || 'Notice';
    $('.toast__body', el).textContent = o.body || '';
    host.appendChild(el);
    while (host.children.length > 3) host.removeChild(host.firstElementChild);

    var timer = null;
    var ttl = o.ttl || 5200;
    var start = function () { timer = setTimeout(dismiss, ttl); };
    var dismiss = function () {
      if (!el.parentNode) return;
      clearTimeout(timer);
      el.classList.remove('is-in');
      el.classList.add('is-out');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 420);
    };
    $('.toast__x', el).addEventListener('click', dismiss);
    el.addEventListener('mouseenter', function () { clearTimeout(timer); });
    el.addEventListener('mouseleave', start);
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('is-in'); }); });
    start();
    return el;
  }

  $$('[data-toast-trigger]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-toast') || 'ping';
      var base = MESSAGES[key] || {};
      toast({
        title: btn.getAttribute('data-toast-title') || base.title,
        body: btn.getAttribute('data-toast-body') || base.body,
        tone: btn.getAttribute('data-toast-tone') || base.tone || 'cyan'
      });
    });
  });

  /* ---------- pulsar sweep audio ---------- */
  var audioOn = false;
  var ctx = null;
  var master = null;
  var loop = null;
  var audioBtns = $$('[data-audio]');

  function sweep(ctxRef, out) {
    var t = ctxRef.currentTime;
    var filter = ctxRef.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 6;
    filter.frequency.setValueAtTime(1600, t);
    filter.frequency.exponentialRampToValueAtTime(150, t + 1.9);

    var gane = ctxRef.createGain();
    gane.gain.setValueAtTime(0.0001, t);
    gane.gain.exponentialRampToValueAtTime(0.16, t + 0.05);
    gane.gain.exponentialRampToValueAtTime(0.0001, t + 2.0);

    var osc = ctxRef.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(680, t);
    osc.frequency.exponentialRampToValueAtTime(120, t + 1.9);

    var sub = ctxRef.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(340, t);
    sub.frequency.exponentialRampToValueAtTime(60, t + 1.9);
    var subGain = ctxRef.createGain();
    subGain.gain.value = 0.5;

    osc.connect(filter);
    sub.connect(subGain);
    subGain.connect(filter);
    filter.connect(gane);
    gane.connect(out);

    osc.start(t);
    sub.start(t);
    osc.stop(t + 2.05);
    sub.stop(t + 2.05);
  }

  function setAudio(on) {
    audioOn = on;
    audioBtns.forEach(function (b) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    if (on) {
      try {
        if (!ctx) {
          var AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          ctx = new AC();
          master = ctx.createGain();
          master.gain.value = 0.55;
          master.connect(ctx.destination);
        }
        if (ctx.state === 'suspended') ctx.resume();
        sweep(ctx, master);
        clearInterval(loop);
        loop = setInterval(function () { if (audioOn && ctx && ctx.state === 'running') sweep(ctx, master); }, 2600);
      } catch (err) {
        audioOn = false;
        audioBtns.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      }
    } else {
      clearInterval(loop);
      loop = null;
      if (ctx && ctx.state === 'running') {
        // let the current sweep ring out, then quiet the graph
        setTimeout(function () { if (!audioOn && ctx && ctx.state === 'running') ctx.suspend(); }, 2200);
      }
    }
  }

  audioBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setAudio(!audioOn);
      if (audioOn) toast({ title: 'Pulsar sweep on', body: 'A synthetic chirp every 2.6 seconds, standing in for B0329+54.', tone: 'cyan', ttl: 3600 });
    });
  });

  /* ---------- expose ---------- */
  window.Onyx = {
    toast: toast,
    audio: {
      toggle: function (on) { setAudio(typeof on === 'boolean' ? on : !audioOn); },
      get state() { return audioOn ? 'on' : 'off'; }
    },
    reduced: reduced
  };
})();
