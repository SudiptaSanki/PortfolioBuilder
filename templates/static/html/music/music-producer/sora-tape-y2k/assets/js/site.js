/* ============================================================
   Sora & Tape — site.js
   Masthead drawer, opt-in Y2K loop, hero depth parallax, reveals.
   No dependencies. Everything degrades to a static page.
   ============================================================ */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---------- year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ============================================================
     DRAWER (mobile / tablet navigation)
     ============================================================ */
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  var lastFocus = null;

  function drawerFocusable() {
    if (!drawer) return [];
    return Array.prototype.slice
      .call(drawer.querySelectorAll('a[href], button:not([disabled])'))
      .filter(function (el) { return el.offsetParent !== null; });
  }

  function openDrawer() {
    if (!drawer || !burger) return;
    lastFocus = document.activeElement;
    drawer.hidden = false;
    burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    var f = drawerFocusable();
    if (f.length) f[0].focus();
  }

  function closeDrawer(restore) {
    if (!drawer || !burger || drawer.hidden) return;
    drawer.hidden = true;
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    if (restore !== false) {
      (lastFocus && typeof lastFocus.focus === 'function' ? lastFocus : burger).focus();
    }
  }

  if (burger && drawer) {
    burger.addEventListener('click', function () {
      if (drawer.hidden) openDrawer(); else closeDrawer();
    });
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer) closeDrawer();
    });
    document.addEventListener('keydown', function (e) {
      if (drawer.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
      if (e.key !== 'Tab') return;
      var f = drawerFocusable();
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    drawer.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href]') : null;
      if (a) closeDrawer(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 980) closeDrawer(false);
    });
  }

  /* ============================================================
     OPT-IN WEB AUDIO LOOP  (Y2K 2-step, synthesised)
     Off by default. Only starts from a real click.
     ============================================================ */
  var audioState = { ctx: null, master: null, timer: null, step: 0, next: 0, on: false };

  var toggles = [
    { el: document.getElementById('audioToggle'), kind: 'header' },
    { el: document.getElementById('audioToggleFoot'), kind: 'foot' }
  ].filter(function (t) { return !!t.el; });

  function paintAudio() {
    toggles.forEach(function (t) {
      t.el.setAttribute('aria-pressed', audioState.on ? 'true' : 'false');
      if (t.kind === 'header') {
        var label = t.el.querySelector('.audio__label');
        if (label) label.textContent = audioState.on ? 'Sound on' : 'Sound off';
      } else {
        t.el.textContent = audioState.on ? 'Turn the loop off' : 'Turn the loop on';
      }
    });
  }

  function loopVoices(ctx, out, t, step) {
    // 16-step bar of 2-step at 132 with a dusty pad
    var beat = 60 / 132 / 4;
    var kickSteps = [0, 3, 6, 10, 11, 14];
    var snareSteps = [4, 12];
    var hatSteps = [2, 6, 8, 11, 13, 15];
    var bassNotes = [0, 0, 0, 0, 7, 0, 3, 0, 0, -2, 0, 0, 5, 0, 0, 0];

    if (kickSteps.indexOf(step) > -1) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(128, t);
      o.frequency.exponentialRampToValueAtTime(44, t + 0.13);
      g.gain.setValueAtTime(0.9, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.34);
    }
    if (snareSteps.indexOf(step) > -1) {
      var buf = noiseBuffer(ctx, 0.22), n = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), ng = ctx.createGain();
      n.buffer = buf; bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 0.8;
      ng.gain.setValueAtTime(0.5, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      n.connect(bp); bp.connect(ng); ng.connect(out); n.start(t);
    }
    if (hatSteps.indexOf(step) > -1) {
      var hb = noiseBuffer(ctx, 0.05), h = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), hg = ctx.createGain();
      h.buffer = hb; hp.type = 'highpass'; hp.frequency.value = 7200;
      hg.gain.setValueAtTime(0.16, t); hg.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
      h.connect(hp); hp.connect(hg); hg.connect(out); h.start(t);
    }
    if (bassNotes[step] !== undefined && step % 2 === 0) {
      var b = ctx.createOscillator(), bf = ctx.createBiquadFilter(), bg = ctx.createGain();
      var f = 55 * Math.pow(2, bassNotes[step] / 12);
      b.type = 'sawtooth'; b.frequency.value = f;
      bf.type = 'lowpass'; bf.frequency.setValueAtTime(900, t);
      bf.frequency.exponentialRampToValueAtTime(180, t + beat * 1.6);
      bg.gain.setValueAtTime(0.0001, t);
      bg.gain.exponentialRampToValueAtTime(0.22, t + 0.02);
      bg.gain.exponentialRampToValueAtTime(0.001, t + beat * 1.7);
      b.connect(bf); bf.connect(bg); bg.connect(out); b.start(t); b.stop(t + beat * 1.8);
    }
    if (step === 0) {
      [220, 261.6, 329.6].forEach(function (fr, i) {
        var po = ctx.createOscillator(), pf = ctx.createBiquadFilter(), pg = ctx.createGain();
        po.type = 'triangle'; po.frequency.value = fr; po.detune.value = i * 6 - 6;
        pf.type = 'lowpass'; pf.frequency.value = 1200;
        pg.gain.setValueAtTime(0.0001, t);
        pg.gain.linearRampToValueAtTime(0.045, t + 0.9);
        pg.gain.linearRampToValueAtTime(0.0001, t + beat * 15);
        po.connect(pf); pf.connect(pg); pg.connect(out); po.start(t); po.stop(t + beat * 16);
      });
    }
  }

  var noiseCache = {};
  function noiseBuffer(ctx, dur) {
    var key = String(dur);
    if (noiseCache[key]) return noiseCache[key];
    var len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    noiseCache[key] = buf;
    return buf;
  }

  function audioScheduler() {
    var ctx = audioState.ctx;
    if (!ctx) return;
    var bar = 60 / 132 / 4;
    while (audioState.next < ctx.currentTime + 0.14) {
      loopVoices(ctx, audioState.master, audioState.next, audioState.step % 16);
      audioState.step++;
      audioState.next += bar;
    }
  }

  function audioStart() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    if (!audioState.ctx) {
      audioState.ctx = new AC();
      audioState.master = audioState.ctx.createGain();
      audioState.master.gain.value = 0.34;
      audioState.master.connect(audioState.ctx.destination);
    }
    if (audioState.ctx.state === 'suspended') audioState.ctx.resume();
    audioState.step = 0;
    audioState.next = audioState.ctx.currentTime + 0.08;
    audioState.timer = window.setInterval(audioScheduler, 25);
    audioScheduler();
    audioState.on = true;
    paintAudio();
    return true;
  }

  function audioStop() {
    if (audioState.timer) { window.clearInterval(audioState.timer); audioState.timer = null; }
    audioState.on = false;
    if (audioState.ctx && audioState.ctx.state === 'running') audioState.ctx.suspend();
    paintAudio();
  }

  toggles.forEach(function (t) {
    t.el.addEventListener('click', function () {
      if (audioState.on) audioStop();
      else if (!audioStart()) {
        t.el.textContent = 'This browser has no Web Audio';
      }
    });
  });
  paintAudio();
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && audioState.on) audioStop();
  });

  /* ============================================================
     HERO DEPTH STAGE — pointer + scroll parallax
     ============================================================ */
  var stage = document.getElementById('stage');
  if (stage && !reduced) {
    var target = { x: 0, y: 0 }, current = { x: 0, y: 0 }, raf = null, running = false;

    function tick() {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      stage.style.setProperty('--mx', current.x.toFixed(4));
      stage.style.setProperty('--my', current.y.toFixed(4));
      if (Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001) {
        running = false; raf = null; return;
      }
      raf = window.requestAnimationFrame(tick);
    }
    function kick() {
      if (!running) { running = true; raf = window.requestAnimationFrame(tick); }
    }
    stage.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var r = stage.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      kick();
    });
    stage.addEventListener('pointerleave', function () { target.x = 0; target.y = 0; kick(); });

    var scrollTicking = false;
    window.addEventListener('scroll', function () {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(function () {
        var y = window.scrollY || window.pageYOffset;
        stage.style.setProperty('--sy', Math.min(1, y / Math.max(1, stage.offsetHeight)).toFixed(4));
        scrollTicking = false;
      });
    }, { passive: true });
  }

  /* ============================================================
     REVEAL ON SCROLL
     ============================================================ */
  var revealables = document.querySelectorAll(
    '.sect__head, .ledger__row, .note, .press__row, .batch, .cta__title, .path, .step, .seq, .lab__side, .signal__fig, .signal__text, .rel'
  );
  if ('IntersectionObserver' in window && !reduced && revealables.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '180px 0px 120px 0px', threshold: 0.01 });
    Array.prototype.forEach.call(revealables, function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min(i % 4, 3) * 45 + 'ms';
      io.observe(el);
    });
    // safety net: nothing stays hidden if the observer never fires
    window.setTimeout(function () {
      Array.prototype.forEach.call(revealables, function (el) {
        el.classList.add('is-in');
        el.style.transitionDelay = '0ms';
      });
    }, 3000);
  }

  /* ============================================================
     SHARED HELPERS
     ============================================================ */
  window.ST = {
    reduced: reduced,
    store: {
      get: function (key, fallback) {
        try {
          var raw = window.localStorage.getItem(key);
          return raw ? JSON.parse(raw) : fallback;
        } catch (e) { return fallback; }
      },
      set: function (key, value) {
        try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
      }
    }
  };
})();
