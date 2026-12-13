/* Bramwell Clockworks — shared chrome, toasts, and the 28,800 vph escapement. */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- header ---------------- */
  var header = $('[data-header]');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-solid', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- drawer ---------------- */
  var drawer = $('[data-drawer]');
  var menuBtn = $('[data-menu-open]');
  function setDrawer(open) {
    if (!drawer || !menuBtn) return;
    drawer.setAttribute('data-open', open ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) {
      var first = drawer.querySelector('a, button');
      if (first) first.focus({ preventScroll: true });
    } else {
      menuBtn.focus({ preventScroll: true });
    }
  }
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      setDrawer(drawer.getAttribute('data-open') !== 'true');
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) setDrawer(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.getAttribute('data-open') === 'true') setDrawer(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080 && drawer.getAttribute('data-open') === 'true') setDrawer(false);
    });
  }

  /* ---------------- toasts ---------------- */
  var host = $('[data-toasts]');
  var icons = {
    ok: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M4.8 8.2 6.9 10.3 11.3 5.6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    info: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 7v4.4M8 4.6v.8" stroke="currentColor" stroke-width="1.5"/></svg>',
    warn: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 15 14H1L8 1.8Z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 6v3.6M8 11.6v.6" stroke="currentColor" stroke-width="1.5"/></svg>'
  };

  function toast(opts) {
    if (!host) return;
    opts = opts || {};
    var el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('data-kind', opts.kind || 'ok');
    el.setAttribute('role', 'status');
    el.innerHTML =
      '<span class="t-ico">' + (icons[opts.kind] || icons.ok) + '</span>' +
      '<span class="t-body"><span class="t-title"></span><span class="t-msg"></span></span>' +
      '<button class="t-close" type="button" aria-label="Dismiss notification"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1 1 9" stroke="currentColor" stroke-width="1.3"/></svg></button>';
    el.querySelector('.t-title').textContent = opts.title || '';
    el.querySelector('.t-msg').textContent = opts.msg || '';
    host.appendChild(el);
    while (host.children.length > 3) host.removeChild(host.firstElementChild);
    var kill = function () {
      if (el.classList.contains('is-out')) return;
      el.classList.add('is-out');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 240);
    };
    el.querySelector('.t-close').addEventListener('click', kill);
    setTimeout(kill, opts.ms || 5200);
    return el;
  }
  window.BramwellToast = toast;

  var COPY_TOASTS = {
    dossier: {
      kind: 'info',
      title: 'Dossier, posted',
      msg: 'Thirty-eight pages on the BW-04, printed and bound. Write to bench@bramwellclockworks.co.uk with a postal address and one goes in the post.'
    },
    audio: {
      kind: 'ok',
      title: 'Escapement running',
      msg: '28,800 vibrations an hour, eight beats a second. Synthesised at the bench, not sampled.'
    },
    'copy-fail': {
      kind: 'warn',
      title: 'Clipboard blocked',
      msg: 'Select the spec text and copy it by hand — this browser refused the clipboard request.'
    }
  };
  $$('[data-toast-key]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-toast-key');
      if (COPY_TOASTS[key]) toast(COPY_TOASTS[key]);
    });
  });

  /* ---------------- clipboard ---------------- */
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text, done) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacyCopy(text)); });
    } else {
      done(legacyCopy(text));
    }
  }
  $$('[data-copy-spec]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      copyText(btn.getAttribute('data-copy-spec'), function (ok) {
        btn.blur();
        if (ok) toast({ kind: 'ok', title: 'Spec copied', msg: btn.getAttribute('data-copy-spec') });
        else toast(COPY_TOASTS['copy-fail']);
      });
    });
  });

  /* ---------------- saved calibres ---------------- */
  var KEY = 'bramwell.saved.v1';
  function readSaved() {
    try { var raw = localStorage.getItem(KEY); var arr = raw ? JSON.parse(raw) : []; return Array.isArray(arr) ? arr : []; }
    catch (e) { return []; }
  }
  function writeSaved(arr) {
    try { localStorage.setItem(KEY, JSON.stringify(arr)); } catch (e) {}
    document.dispatchEvent(new CustomEvent('bramwell:saved', { detail: arr }));
  }
  window.BramwellSaved = {
    list: readSaved,
    has: function (id) { return readSaved().indexOf(id) > -1; },
    toggle: function (id) {
      var arr = readSaved();
      var i = arr.indexOf(id);
      if (i > -1) arr.splice(i, 1); else arr.push(id);
      writeSaved(arr);
      return arr.indexOf(id) > -1;
    }
  };
  function syncSaved() {
    var n = readSaved().length;
    $$('[data-saved-count]').forEach(function (el) { el.textContent = n ? n + (n === 1 ? ' saved' : ' saved') : 'Nothing saved'; });
    $$('[data-save-id]').forEach(function (btn) {
      var on = window.BramwellSaved.has(btn.getAttribute('data-save-id'));
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      var label = btn.querySelector('[data-save-label]');
      if (label) label.textContent = on ? 'Saved' : 'Save';
    });
  }
  document.addEventListener('bramwell:saved', syncSaved);
  syncSaved();

  /* ---------------- 28,800 vph escapement ---------------- */
  var Sfx = (function () {
    var ctx = null, master = null, noise = null, timer = null, nextAt = 0, on = false, beat = 0, firstRun = true;
    function ensure() {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      if (!ctx) {
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0;
        master.connect(ctx.destination);
        var len = Math.floor(ctx.sampleRate * 0.05);
        noise = ctx.createBuffer(1, len, ctx.sampleRate);
        var d = noise.getChannelData(0);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
      }
      if (ctx.state === 'suspended') ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.16, ctx.currentTime, 0.05);
      return true;
    }
    function click(t, accent) {
      var src = ctx.createBufferSource(); src.buffer = noise;
      var bp = ctx.createBiquadFilter(); bp.type = 'bandpass';
      bp.frequency.value = accent ? 3900 : 2900; bp.Q.value = 4.6;
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.5, t);
      g.gain.exponentialRampToValueAtTime(0.0006, t + 0.032);
      src.connect(bp); bp.connect(g); g.connect(master);
      src.start(t); src.stop(t + 0.05);

      var osc = ctx.createOscillator(); osc.type = 'triangle';
      osc.frequency.setValueAtTime(accent ? 205 : 158, t);
      osc.frequency.exponentialRampToValueAtTime(84, t + 0.055);
      var g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.0001, t);
      g2.gain.exponentialRampToValueAtTime(0.2, t + 0.004);
      g2.gain.exponentialRampToValueAtTime(0.0006, t + 0.07);
      osc.connect(g2); g2.connect(master);
      osc.start(t); osc.stop(t + 0.08);
    }
    function schedule() {
      if (!ctx) return;
      while (nextAt < ctx.currentTime + 0.18) {
        click(nextAt, beat % 2 === 0);
        beat++;
        nextAt += 0.125; /* 8 beats a second = 28,800 vph */
      }
    }
    function start() {
      if (!ensure()) { toast({ kind: 'warn', title: 'No audio here', msg: 'This browser does not expose the Web Audio API, so the escapement stays silent.' }); return false; }
      if (timer) clearInterval(timer);
      beat = 0; nextAt = ctx.currentTime + 0.08;
      schedule();
      timer = setInterval(schedule, 40);
      on = true;
      document.documentElement.classList.add('is-ticking');
      if (firstRun) { firstRun = false; toast(COPY_TOASTS.audio); }
      return true;
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      if (ctx && master) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
        if (ctx.state === 'running') { setTimeout(function () { if (!on && ctx && ctx.state === 'running') ctx.suspend(); }, 240); }
      }
      on = false;
      document.documentElement.classList.remove('is-ticking');
    }
    function toggle() {
      var next = !on;
      if (next) { if (!start()) next = false; } else { stop(); }
      sync();
      return next;
    }
    function sync() {
      $$('[data-audio-toggle]').forEach(function (btn) {
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.setAttribute('aria-label', on ? 'Turn escapement tick off' : 'Turn escapement tick on');
        var lab = btn.querySelector('[data-audio-label]');
        if (lab) lab.textContent = (lab.closest('.drawer') ? 'Escapement tick: ' : 'Tick ') + (on ? 'on' : 'off');
      });
    }
    return { toggle: toggle, sync: sync, isOn: function () { return on; } };
  })();
  $$('[data-audio-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () { Sfx.toggle(); });
  });

  /* ---------------- reveal on scroll ---------------- */
  var revealables = $$('[data-reveal]');
  if (revealables.length && !reduced && 'IntersectionObserver' in window) {
    revealables.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { io.observe(el); });
  }

  window.Bramwell = { $: $, $$: $$, toast: toast, copyText: copyText, reduced: reduced };
})();
