/* Aurum Atelier. Shared page behaviour: header, mobile drawer, reveals,
   the liquid-gold light study, and the elastic bench columns.
   Classic script, deferred, no dependencies. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ---------- header shadow ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var setStuck = function () {
      header.classList.toggle('is-stuck', window.scrollY > 10);
    };
    setStuck();
    window.addEventListener('scroll', setStuck, { passive: true });
  }

  /* ---------- mobile drawer ---------- */
  var drawer = document.querySelector('[data-nav-drawer]');
  var toggle = document.querySelector('[data-nav-toggle]');
  if (drawer && toggle) {
    var panel = drawer.querySelector('.site-drawer__panel');
    var scrim = drawer.querySelector('.site-drawer__scrim');
    var closeBtn = drawer.querySelector('[data-nav-close]');
    var links = Array.prototype.slice.call(drawer.querySelectorAll('a[href]'));
    var lastFocus = null;
    var deskQuery = window.matchMedia('(min-width: 981px)');

    var focusables = function () {
      return Array.prototype.slice.call(
        panel.querySelectorAll('a[href], button:not([disabled])')
      ).filter(function (el) { return el.offsetParent !== null; });
    };

    var openDrawer = function () {
      lastFocus = document.activeElement;
      document.body.classList.add('nav-open');
      toggle.setAttribute('aria-expanded', 'true');
      drawer.removeAttribute('aria-hidden');
      drawer.removeAttribute('inert');
      var f = focusables();
      if (f.length) f[0].focus({ preventScroll: true });
      document.addEventListener('keydown', onKey);
    };

    var closeDrawer = function (returnFocus) {
      if (!document.body.classList.contains('nav-open')) return;
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      document.removeEventListener('keydown', onKey);
      if (returnFocus && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    };

    var onKey = function (e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer(true);
        return;
      }
      if (e.key !== 'Tab') return;
      var f = focusables();
      if (!f.length) return;
      var first = f[0];
      var last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    toggle.addEventListener('click', function () {
      if (document.body.classList.contains('nav-open')) closeDrawer(true);
      else openDrawer();
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { closeDrawer(true); });
    if (scrim) scrim.addEventListener('click', function () { closeDrawer(true); });
    links.forEach(function (a) {
      a.addEventListener('click', function () { closeDrawer(false); });
    });

    var onDeskChange = function (e) {
      if (e.matches) closeDrawer(false);
    };
    if (deskQuery.addEventListener) deskQuery.addEventListener('change', onDeskChange);
    else deskQuery.addListener(onDeskChange);

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 981) closeDrawer(false);
    }, { passive: true });
  }

  /* ---------- reveal on scroll ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (revealItems.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- split pill thumb ---------- */
  function placeThumb(pill) {
    if (!pill) return;
    var thumb = pill.querySelector('.split-pill__thumb');
    var active = pill.querySelector('[aria-checked="true"], [aria-selected="true"], .is-active');
    if (!thumb || !active) return;
    var pr = pill.getBoundingClientRect();
    var ar = active.getBoundingClientRect();
    thumb.style.width = ar.width + 'px';
    thumb.style.transform = 'translateX(' + (ar.left - pr.left) + 'px)';
  }
  function refreshPills() {
    Array.prototype.forEach.call(document.querySelectorAll('.split-pill'), placeThumb);
  }
  window.AurumUI = { placeThumb: placeThumb, refreshPills: refreshPills };
  window.addEventListener('resize', function () {
    window.requestAnimationFrame(refreshPills);
  }, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshPills);
  }
  window.setTimeout(refreshPills, 60);

  /* ---------- liquid gold study ---------- */
  var study = document.querySelector('[data-study]');
  if (study) {
    var canvas = study.querySelector('canvas');
    var ctx = canvas.getContext('2d', { alpha: false });
    var captionAngle = study.querySelector('[data-study-angle]');
    var captionSheen = study.querySelector('[data-study-sheen]');
    var pauseBtn = study.querySelector('[data-study-toggle]');
    var useEl = pauseBtn ? pauseBtn.querySelector('use') : null;

    var state = {
      w: 1, h: 1, dpr: 1, t: 0, raf: 0,
      playing: !reduceMotion.matches,
      visible: true,
      px: 0.72, py: 0.4, tx: 0.72, ty: 0.4,
      hasPointer: false
    };

    var gold = [216, 173, 86];
    var pale = [239, 220, 178];
    var cream = [253, 246, 228];
    var lilac = [211, 202, 226];
    var bronze = [122, 83, 34];

    var mix = function (a, b, t) {
      return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)];
    };
    var rgba = function (c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; };
    var hash = function (n) {
      var x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    };

    var RIBBONS = 54;

    function resize() {
      var rect = study.getBoundingClientRect();
      state.dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.w = Math.max(1, Math.round(rect.width));
      state.h = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(state.w * state.dpr);
      canvas.height = Math.round(state.h * state.dpr);
      canvas.style.width = state.w + 'px';
      canvas.style.height = state.h + 'px';
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
      draw();
    }

    function draw() {
      var w = state.w;
      var h = state.h;
      var t = state.t;

      state.px += (state.tx - state.px) * 0.05;
      state.py += (state.ty - state.py) * 0.05;

      var cx = w * (0.5 + (state.px - 0.5) * 0.16);
      var cy = h * (0.52 + (state.py - 0.5) * 0.12);
      var R = Math.max(w, h) * 0.96;

      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#150e08';
      ctx.fillRect(0, 0, w, h);

      /* the disc of metal: bright at the centre, deep bronze at the rim */
      var disc = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
      disc.addColorStop(0, '#d9b268');
      disc.addColorStop(0.1, '#cf9f4d');
      disc.addColorStop(0.26, '#bd8a38');
      disc.addColorStop(0.44, '#a3772d');
      disc.addColorStop(0.6, '#825c24');
      disc.addColorStop(0.76, '#5a3e1a');
      disc.addColorStop(0.9, '#332210');
      disc.addColorStop(1, '#150e07');
      ctx.fillStyle = disc;
      ctx.fillRect(0, 0, w, h);

      /* lamp direction, for the specular side of every ripple */
      var lampX = state.px * w;
      var lampY = state.py * h * 0.72;
      var lightAngle = Math.atan2(lampY - cy, lampX - cx);
      var la = Math.cos(lightAngle);
      var lb = Math.sin(lightAngle);

      /* concentric ripples, compressed toward the rim */
      var N = 46;
      for (var i = 0; i < N; i += 1) {
        var u = (i + 0.6) / N;
        var r = 8 + Math.pow(u, 1.55) * R * 1.02;
        var seed = hash(i * 1.7 + 4);
        var wob = 0.006 + u * 0.02;
        var phase = t * (0.16 + seed * 0.22) + i * 0.55;

        var g = ctx.createLinearGradient(cx - la * r, cy - lb * r, cx + la * r, cy + lb * r);
        var a1 = (0.08 + Math.sin(Math.PI * u) * 0.36) * (0.6 + seed * 0.9);
        var inner = r < R * 0.52;
        var tone = inner ? [122, 83, 34] : cream;
        g.addColorStop(0, rgba(tone, 0));
        g.addColorStop(0.28, rgba(tone, a1 * 0.5));
        g.addColorStop(0.5, rgba(tone, a1 * (inner ? 1.9 : 1)));
        g.addColorStop(0.72, rgba(tone, a1 * 0.45));
        g.addColorStop(1, rgba(tone, 0));

        ctx.strokeStyle = g;
        ctx.lineWidth = 0.8 + (1 - u) * 2 + seed * 2.2;
        ctx.beginPath();
        for (var a = 0; a <= 360; a += 4) {
          var rad = a * Math.PI / 180;
          var rr = r * (1 + Math.sin(a * 0.052 + phase) * wob + Math.sin(a * 0.13 - phase * 0.7 + i) * wob * 0.5);
          var x = cx + Math.cos(rad) * rr;
          var y = cy + Math.sin(rad) * rr;
          if (a === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();

        /* a brighter specular arc on the side facing the lamp */
        if (u < 0.92) {
          ctx.strokeStyle = rgba(cream, 0.03 + (1 - u) * 0.1 * (0.5 + seed));
          ctx.lineWidth = 0.8 + (1 - u) * 3.2;
          ctx.beginPath();
          ctx.arc(cx, cy, r, lightAngle - 0.5 - seed * 0.3, lightAngle + 0.5 + seed * 0.3);
          ctx.stroke();
        }
      }

      /* finer grooves, the marks of a polished surface */
      for (var m = 0; m < 96; m += 1) {
        var mu = (m + 0.5) / 96;
        var mr = 6 + Math.pow(mu, 1.35) * R;
        var ms = hash(m * 2.3 + 17);
        ctx.strokeStyle = rgba(cream, 0.018 + ms * 0.035);
        ctx.lineWidth = 0.4 + ms * 0.9;
        ctx.beginPath();
        ctx.arc(cx, cy, mr, 0, Math.PI * 2);
        ctx.stroke();
      }

      /* one broad sheet of reflected light lying across the pool */
      var bandAngle = -0.5 + Math.sin(t * 0.1) * 0.08;
      var bx = Math.cos(bandAngle);
      var by = Math.sin(bandAngle);
      var band = ctx.createLinearGradient(cx - by * R * 0.6, cy + bx * R * 0.6, cx + by * R * 0.6, cy - bx * R * 0.6);
      band.addColorStop(0, rgba(cream, 0));
      band.addColorStop(0.42, rgba(cream, 0.02));
      band.addColorStop(0.5, rgba(cream, 0.07));
      band.addColorStop(0.58, rgba(cream, 0.02));
      band.addColorStop(1, rgba(cream, 0));
      ctx.fillStyle = band;
      ctx.fillRect(0, 0, w, h);

      /* the lamp's hot spot and halo */
      ctx.globalCompositeOperation = 'lighter';
      var hot = ctx.createRadialGradient(lampX, lampY, 0, lampX, lampY, R * 0.24);
      hot.addColorStop(0, rgba(cream, 0.09));
      hot.addColorStop(0.4, rgba(pale, 0.04));
      hot.addColorStop(1, rgba(gold, 0));
      ctx.fillStyle = hot;
      ctx.fillRect(0, 0, w, h);

      /* fine dust of highlights */
      for (var d = 0; d < 60; d += 1) {
        var ds = hash(d * 3.7 + 9);
        var ang = ds * Math.PI * 2 + t * 0.02;
        var dist = Math.pow(hash(d * 1.3 + 2), 0.7) * R * 0.85;
        var hx = cx + Math.cos(ang) * dist;
        var hy = cy + Math.sin(ang) * dist;
        var flick = 0.5 + 0.5 * Math.sin(t * (0.8 + ds) + d);
        ctx.fillStyle = rgba(cream, 0.04 + flick * 0.12);
        ctx.beginPath();
        ctx.ellipse(hx, hy, 0.8 + ds * 1.6, 0.5 + ds * 0.7, ang, 0, Math.PI * 2);
        ctx.fill();
      }

      /* rim light: the edge of the pool catching the lamp */
      ctx.globalCompositeOperation = 'lighter';
      [[0.64, 0.055, 0.16], [0.86, 0.035, 0.1]].forEach(function (rim) {
        ctx.strokeStyle = rgba(cream, rim[2]);
        ctx.lineWidth = R * rim[1];
        ctx.beginPath();
        ctx.arc(cx, cy, R * rim[0], lightAngle - 1.15, lightAngle + 1.15);
        ctx.stroke();
      });

      /* vignette holds the eye in the metal */
      ctx.globalCompositeOperation = 'source-over';
      var vig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.35, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
      vig.addColorStop(0, 'rgba(12,8,4,0)');
      vig.addColorStop(1, 'rgba(12,8,4,0.55)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      if (captionAngle) {
        var deg = Math.round(state.px * 74 - 12);
        var tilt = Math.round((0.5 - state.py) * 34);
        captionAngle.textContent = deg + '\u00b0 / ' + tilt + '\u00b0';
      }
      if (captionSheen) {
        captionSheen.textContent = Math.round(38 + (0.5 - state.py) * 46 + state.px * 18) + '%';
      }
    }

    var last = 0;
    function frame(now) {
      state.raf = 0;
      if (!state.playing || !state.visible) return;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      state.t += dt;
      draw();
      state.raf = window.requestAnimationFrame(frame);
    }

    function play() {
      if (state.playing && state.raf) return;
      state.playing = true;
      last = 0;
      if (!state.raf) state.raf = window.requestAnimationFrame(frame);
      if (pauseBtn) {
        pauseBtn.setAttribute('aria-pressed', 'true');
        pauseBtn.setAttribute('aria-label', 'Pause the light study');
        if (useEl) useEl.setAttribute('href', '#ico-pause');
      }
    }

    function pause() {
      state.playing = false;
      if (state.raf) window.cancelAnimationFrame(state.raf);
      state.raf = 0;
      last = 0;
      if (pauseBtn) {
        pauseBtn.setAttribute('aria-pressed', 'false');
        pauseBtn.setAttribute('aria-label', 'Play the light study');
        if (useEl) useEl.setAttribute('href', '#ico-play');
      }
    }

    if (pauseBtn) {
      pauseBtn.setAttribute('aria-pressed', state.playing ? 'true' : 'false');
      if (!state.playing && useEl) useEl.setAttribute('href', '#ico-play');
      pauseBtn.addEventListener('click', function () {
        if (state.playing) pause(); else play();
      });
    }

    var onMove = function (e) {
      var r = study.getBoundingClientRect();
      var point = e.touches ? e.touches[0] : e;
      state.tx = Math.min(1, Math.max(0, (point.clientX - r.left) / r.width));
      state.ty = Math.min(1, Math.max(0, (point.clientY - r.top) / r.height));
      state.hasPointer = true;
    };
    study.addEventListener('pointermove', onMove, { passive: true });
    study.addEventListener('pointerdown', onMove, { passive: true });

    if ('ResizeObserver' in window) {
      new ResizeObserver(function () {
        resize();
      }).observe(study);
    } else {
      window.addEventListener('resize', resize);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        state.visible = entries[0].isIntersecting;
        if (state.visible && state.playing && !state.raf) {
          last = 0;
          state.raf = window.requestAnimationFrame(frame);
        }
      }, { threshold: 0.01 }).observe(study);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) pause();
      else if (!reduceMotion.matches && pauseBtn && pauseBtn.getAttribute('aria-pressed') === 'false') {
        /* stays paused if the visitor paused it; only resumes after a hidden tab */
      }
    });

    var onReduceChange = function () {
      if (reduceMotion.matches) {
        pause();
        draw();
      }
    };
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', onReduceChange);
    else reduceMotion.addListener(onReduceChange);

    resize();
    if (state.playing) state.raf = window.requestAnimationFrame(frame);
  }

  /* ---------- elastic bench columns ---------- */
  var bench = document.querySelector('[data-bench]');
  if (bench && !reduceMotion.matches) {
    var columns = Array.prototype.slice.call(bench.querySelectorAll('[data-bench-col]'));
    var cols = [];

    columns.forEach(function (col) {
      var track = col.querySelector('.bench__track');
      if (!track) return;
      var original = Array.prototype.slice.call(track.children);
      if (!original.length) return;
      var originalHeight = track.scrollHeight;
      var copies = Math.max(2, Math.ceil((col.clientHeight * 2) / Math.max(1, originalHeight)) + 1);
      for (var c = 1; c < copies; c += 1) {
        original.forEach(function (node) {
          var clone = node.cloneNode(true);
          clone.setAttribute('aria-hidden', 'true');
          track.appendChild(clone);
        });
      }
      var item = {
        track: track,
        period: originalHeight,
        offset: 0,
        speed: parseFloat(col.getAttribute('data-speed') || '18'),
        impulse: 0,
        hovered: false,
        height: col.clientHeight
      };
      cols.push(item);

      col.addEventListener('pointerenter', function () { item.hovered = true; });
      col.addEventListener('pointerleave', function () { item.hovered = false; });
      col.addEventListener('wheel', function (e) {
        item.impulse += Math.max(-260, Math.min(260, e.deltaY * 0.9));
      }, { passive: true });

      var drag = null;
      col.addEventListener('pointerdown', function (e) {
        drag = { y: e.clientY };
      });
      col.addEventListener('pointermove', function (e) {
        if (!drag) return;
        item.impulse += (e.clientY - drag.y) * 6;
        item.impulse = Math.max(-320, Math.min(320, item.impulse));
        drag.y = e.clientY;
      });
      var endDrag = function () { drag = null; };
      col.addEventListener('pointerup', endDrag);
      col.addEventListener('pointercancel', endDrag);
      col.addEventListener('pointerleave', endDrag);
    });

    var lastBench = 0;
    var benchVisible = true;

    function benchFrame(now) {
      var dt = lastBench ? Math.min(0.05, (now - lastBench) / 1000) : 0.016;
      lastBench = now;
      if (!benchVisible) {
        window.requestAnimationFrame(benchFrame);
        return;
      }
      cols.forEach(function (item) {
        var base = item.speed * (item.hovered ? 0.28 : 1);
        item.offset += (base + item.impulse) * dt;
        item.impulse *= Math.pow(0.14, dt);
        if (Math.abs(item.impulse) < 0.4) item.impulse = 0;
        var period = item.period || 1;
        var wrapped = ((item.offset % period) + period) % period;
        item.track.style.transform = 'translate3d(0,' + (-wrapped) + 'px,0)';
      });
      window.requestAnimationFrame(benchFrame);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        benchVisible = entries[0].isIntersecting;
        lastBench = 0;
      }, { threshold: 0 }).observe(bench);
    }

    window.requestAnimationFrame(benchFrame);

    var onBenchResize = function () {
      cols.forEach(function (item) {
        item.height = item.track.parentElement.clientHeight;
      });
    };
    window.addEventListener('resize', onBenchResize, { passive: true });
  }
})();
