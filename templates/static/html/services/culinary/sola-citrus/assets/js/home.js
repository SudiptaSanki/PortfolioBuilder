/* Sola Citrus — home page: carbonation canvas, can tilt, pinned flavour strip. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= carbonation field ================= */
  var canvas = document.querySelector('[data-fizz]');
  var hero = document.querySelector('[data-hero]');
  if (canvas && hero && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var w = 0, h = 0, dpr = 1;
    var bubbles = [];
    var pointer = { x: -999, y: -999, on: false };
    var disc = { x: 0, y: 0, r: 0 };
    var vel = 0, lastY = window.scrollY, visible = true;

    function rnd(a, b) { return a + Math.random() * (b - a); }

    function make(fromBottom) {
      var r = rnd(1.4, 5.2);
      return {
        x: rnd(0, w),
        y: fromBottom ? rnd(h, h + 80) : rnd(0, h),
        r: r,
        vy: rnd(0.14, 0.42) + r * 0.05,
        drift: rnd(0.25, 1.1),
        phase: rnd(0, Math.PI * 2),
        wob: rnd(0.006, 0.02),
        a: rnd(0.22, 0.62)
      };
    }

    function seed() {
      var n = Math.round(Math.min(96, Math.max(30, w / 15)));
      bubbles = [];
      for (var i = 0; i < n; i += 1) bubbles.push(make(false));
    }

    function measureCanvas() {
      var rect = hero.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var d = hero.querySelector('.hero__disc');
      if (d) {
        var dr = d.getBoundingClientRect();
        disc.x = dr.left - rect.left + dr.width / 2;
        disc.y = dr.top - rect.top + dr.height / 2;
        disc.r = dr.width / 2;
      }
      seed();
    }

    function paint() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < bubbles.length; i += 1) {
        var b = bubbles[i];
        var overDisc = false;
        if (disc.r > 0) {
          var dx = b.x - disc.x, dy = b.y - disc.y;
          overDisc = dx * dx + dy * dy < disc.r * disc.r;
        }
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        if (overDisc) {
          ctx.fillStyle = 'rgba(255,247,226,' + (b.a * 0.9).toFixed(3) + ')';
        } else {
          ctx.fillStyle = 'rgba(224,78,0,' + (b.a * 0.34).toFixed(3) + ')';
        }
        ctx.fill();
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.28, b.y - b.r * 0.3, b.r * 0.34, 0, Math.PI * 2);
        ctx.fillStyle = overDisc ? 'rgba(255,255,255,.85)' : 'rgba(255,247,226,.5)';
        ctx.fill();
      }
    }

    function step() {
      if (!visible) return;
      for (var i = 0; i < bubbles.length; i += 1) {
        var b = bubbles[i];
        b.phase += b.wob;
        b.y -= b.vy + Math.min(vel * 0.05, 1.6);
        b.x += Math.sin(b.phase) * b.drift * 0.28;
        if (pointer.on) {
          var dx = b.x - pointer.x, dy = b.y - pointer.y;
          var d2 = dx * dx + dy * dy;
          if (d2 < 13000 && d2 > 0.01) {
            var d = Math.sqrt(d2);
            b.x += (dx / d) * (1.7 - d / 120);
            b.y += (dy / d) * (1.7 - d / 120);
          }
        }
        if (b.y < -12 || b.x < -20 || b.x > w + 20) {
          bubbles[i] = make(true);
        }
      }
      vel *= 0.86;
      paint();
      raf = requestAnimationFrame(step);
    }

    var raf = 0;
    function start() { if (!raf && !reduced) raf = requestAnimationFrame(step); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }

    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.on = true;
      if (reduced) paint();
    });
    hero.addEventListener('pointerleave', function () { pointer.on = false; });
    window.addEventListener('scroll', function () {
      vel = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }, { threshold: 0 }).observe(hero);
    }

    measureCanvas();
    paint();
    if (!reduced) start();
    window.addEventListener('resize', function () {
      clearTimeout(canvas._t);
      canvas._t = setTimeout(function () { measureCanvas(); paint(); }, 140);
    });

    /* can tilt */
    var fig = document.querySelector('[data-tilt]');
    if (fig && window.matchMedia('(hover:hover) and (pointer:fine)').matches && !reduced) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        var nx = (e.clientX - r.left) / r.width - 0.5;
        var ny = (e.clientY - r.top) / r.height - 0.5;
        fig.style.transform = 'perspective(900px) rotateY(' + (nx * 7).toFixed(2) + 'deg) rotateX(' +
          (-ny * 5).toFixed(2) + 'deg) translate3d(' + (nx * 8).toFixed(1) + 'px,' + (ny * 6).toFixed(1) + 'px,0)';
      });
      hero.addEventListener('pointerleave', function () { fig.style.transform = ''; });
    }
  }

  /* ================= pinned flavour strip ================= */
  var strip = document.querySelector('[data-strip]');
  if (!strip) return;
  var pin = strip.querySelector('[data-strip-pin]');
  var viewport = strip.querySelector('[data-strip-viewport]');
  var track = strip.querySelector('[data-strip-track]');
  var plates = track ? Array.prototype.slice.call(track.children) : [];
  var dotsWrap = document.querySelector('[data-strip-dots]');
  var bar = document.querySelector('[data-strip-bar]');
  var mq = window.matchMedia('(min-width: 900px)');
  var pinned = false, distance = 0;

  if (dotsWrap) {
    dotsWrap.innerHTML = plates.map(function () { return '<span></span>'; }).join('');
  }
  var dots = dotsWrap ? Array.prototype.slice.call(dotsWrap.children) : [];

  function setIndex(idx) {
    for (var i = 0; i < dots.length; i += 1) {
      dots[i].classList.toggle('is-on', i === idx);
      dots[i].classList.toggle('is-past', i < idx);
    }
  }

  function measure() {
    if (!track || !viewport) return;
    pinned = mq.matches && !reduced;
    strip.classList.toggle('is-free', !pinned);
    if (pinned) {
      strip.style.height = 'auto';
      var headH = document.querySelector('.site-head') ? document.querySelector('.site-head').offsetHeight : 0;
      var pinH = window.innerHeight - headH;
      distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      strip.style.height = Math.round(pinH + distance) + 'px';
      pin.style.height = pinH + 'px';
    } else {
      strip.style.height = '';
      pin.style.height = '';
      track.style.transform = '';
      distance = 0;
    }
    frame();
  }

  function frame() {
    if (!pinned) {
      if (bar) bar.style.width = '25%';
      return;
    }
    var rect = strip.getBoundingClientRect();
    var pinH = pin ? pin.offsetHeight : window.innerHeight;
    var total = Math.max(1, strip.offsetHeight - pinH);
    var passed = Math.min(Math.max(-rect.top, 0), total);
    var p = passed / total;
    track.style.transform = 'translate3d(' + (-p * distance).toFixed(2) + 'px,0,0)';
    var n = plates.length;
    if (bar) bar.style.width = (((p * (n - 1) + 1) / n) * 100).toFixed(1) + '%';
    setIndex(Math.round(p * (n - 1)));
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { frame(); ticking = false; });
  }, { passive: true });

  if (viewport) {
    viewport.addEventListener('scroll', function () {
      if (pinned) return;
      var width = plates.length ? plates[0].getBoundingClientRect().width : 1;
      var idx = Math.min(plates.length - 1, Math.round(viewport.scrollLeft / Math.max(1, width)));
      setIndex(idx);
      var n = plates.length;
      if (bar) bar.style.width = (((idx + 1) / n) * 100).toFixed(1) + '%';
    }, { passive: true });
  }

  document.addEventListener('focusin', function (e) {
    if (!pinned || !strip.contains(e.target)) return;
    var plate = e.target.closest('.plate');
    if (!plate) return;
    var idx = plates.indexOf(plate);
    var pinH = pin ? pin.offsetHeight : window.innerHeight;
    var total = Math.max(1, strip.offsetHeight - pinH);
    var top = strip.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (idx / Math.max(1, plates.length - 1)) * total, behavior: 'smooth' });
  });

  var rt = 0;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(measure, 160);
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { setTimeout(measure, 60); });
  }
  measure();
  window.addEventListener('load', measure);
})();
