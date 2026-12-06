/* Paloma Studio — shared behaviour: nav, drawer, progress, reveals, loom canvas */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- header + progress ---------- */
  var header = document.querySelector('.site-header');
  var progress = document.querySelector('.progress span');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || 0;
      if (header) header.classList.toggle('is-scrolled', y > 12);
      if (progress) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- drawer ---------- */
  var drawer = document.getElementById('drawer');
  var burger = document.querySelector('.burger');
  var lastFocused = null;
  var closeTimer = null;

  function focusables() {
    if (!drawer) return [];
    return Array.prototype.slice.call(
      drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) { return el.offsetParent !== null; });
  }

  function onDrawerKey(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDrawer(true);
      return;
    }
    if (e.key !== 'Tab') return;
    var items = focusables();
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function openDrawer() {
    if (!drawer || !drawer.hidden) return;
    lastFocused = document.activeElement;
    drawer.hidden = false;
    document.body.classList.add('nav-open');
    if (burger){
      burger.setAttribute('aria-expanded', 'true');
      burger.setAttribute('aria-label', 'Close menu');
    }
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { drawer.classList.add('is-open'); });
    });
    var close = drawer.querySelector('.drawer__close');
    if (close) close.focus({ preventScroll: true });
    document.addEventListener('keydown', onDrawerKey);
  }

  function closeDrawer(restore) {
    if (!drawer || drawer.hidden) return;
    drawer.classList.remove('is-open');
    document.body.classList.remove('nav-open');
    if (burger) {
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Open menu');
    }
    document.removeEventListener('keydown', onDrawerKey);
    var panel = drawer.querySelector('.drawer__panel');
    var done = function () {
      if (!drawer.classList.contains('is-open')) drawer.hidden = true;
    };
    clearTimeout(closeTimer);
    if (panel && !reduce) {
      var handler = function (e) {
        if (e.target === panel) {
          panel.removeEventListener('transitionend', handler);
          done();
        }
      };
      panel.addEventListener('transitionend', handler);
      closeTimer = setTimeout(function () { done(); }, 520);
    } else {
      done();
    }
    if (restore && lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
  }

  if (burger && drawer) {
    burger.addEventListener('click', function () {
      if (drawer.hidden) openDrawer(); else closeDrawer(true);
    });
    drawer.querySelectorAll('[data-close-drawer]').forEach(function (el) {
      el.addEventListener('click', function () { closeDrawer(true); });
    });
    drawer.querySelectorAll('.drawer__nav a').forEach(function (a) {
      a.addEventListener('click', function () { closeDrawer(false); });
    });
  }

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (drawer && !drawer.hidden && window.innerWidth > 900) closeDrawer(false);
    }, 120);
  });

  /* ---------- ticker duplication ---------- */
  var track = document.getElementById('ticker-track');
  if (track) {
    var group = track.querySelector('.ticker__group');
    if (group) {
      var copy = group.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      track.appendChild(copy);
    }
  }

  /* ---------- reveal ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (revealEls.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- magnetic split pills ---------- */
  if (fine && !reduce) {
    document.querySelectorAll('.btn--pill').forEach(function (btn) {
      var raf = null;
      btn.addEventListener('pointermove', function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          var r = btn.getBoundingClientRect();
          var dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
          var dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
          btn.style.setProperty('--mx', (dx * 4).toFixed(2) + 'px');
          btn.style.setProperty('--my', (dy * 3).toFixed(2) + 'px');
          raf = null;
        });
      });
      btn.addEventListener('pointerleave', function () {
        btn.style.setProperty('--mx', '0px');
        btn.style.setProperty('--my', '0px');
      });
    });
  }

  /* ---------- footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- woven sample card ---------- */
  var canvas = document.getElementById('loom');
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext('2d');
  var weave = document.createElement('canvas');
  var wctx = weave.getContext('2d');
  var soft = document.createElement('canvas');
  var sctx = soft.getContext('2d');
  var W = 0, H = 0, dpr = 1, cols = 0, rows = 0, cell = 8;
  var pointer = { x: 0.7, y: 0.28, tx: 0.7, ty: 0.28 };
  var phase = 0;
  var started = 0;
  var running = true;

  var stripes = [
    { at: 0.00, h: 0.05, c: '#c7395f' },
    { at: 0.10, h: 0.03, c: '#e8ba40' },
    { at: 0.28, h: 0.05, c: '#3a2347' },
    { at: 0.40, h: 0.02, c: '#e8ba40' },
    { at: 0.55, h: 0.06, c: '#c7395f' },
    { at: 0.67, h: 0.015, c: '#f3eef8' },
    { at: 0.80, h: 0.03, c: '#e8ba40' },
    { at: 0.90, h: 0.04, c: '#321f42' }
  ];

  function bandColor(v) {
    for (var i = 0; i < stripes.length; i++) {
      if (v >= stripes[i].at && v < stripes[i].at + stripes[i].h) return stripes[i].c;
    }
    return '#3b2549';
  }

  function hash(x, y) {
    var n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return n - Math.floor(n);
  }

  function buildWeave() {
    var rect = canvas.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    /* the cloth is woven at twice the display size, then softened and downsampled */
    var SS = 2;
    weave.width = Math.round(W * dpr * SS);
    weave.height = Math.round(H * dpr * SS);
    wctx.setTransform(dpr * SS, 0, 0, dpr * SS, 0, 0);

    cell = Math.max(2.4, W / 230);
    var g = wctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#33213f');
    g.addColorStop(0.55, '#281833');
    g.addColorStop(1, '#1e1228');
    wctx.fillStyle = g;
    wctx.fillRect(0, 0, W, H);

    var warpShades = ['#bda8d2', '#ab93c2', '#977cb0', '#c8b6da'];
    var x, y, i;

    /* warp: long vertical threads with a slight bow */
    for (x = 0; x < W; x += cell) {
      var h = hash(x, 1);
      wctx.strokeStyle = warpShades[Math.floor(h * 4) % 4];
      wctx.globalAlpha = 0.16 + h * 0.24;
      wctx.lineWidth = cell * (0.55 + hash(x, 5) * 0.35);
      wctx.beginPath();
      wctx.moveTo(x, 0);
      wctx.quadraticCurveTo(x + (h - 0.5) * 2.2, H / 2, x + (hash(x, 7) - 0.5) * 1.4, H);
      wctx.stroke();
    }

    /* weft: horizontal bands, each row a single thread pass */
    for (y = 0; y < H; y += cell) {
      var v = y / H;
      var hw = hash(y, 2);
      wctx.strokeStyle = bandColor(v);
      wctx.globalAlpha = 0.26 + hw * 0.22;
      wctx.lineWidth = cell * (0.58 + hash(y, 8) * 0.3);
      wctx.beginPath();
      wctx.moveTo(0, y);
      wctx.quadraticCurveTo(W / 2, y + (hw - 0.5) * 1.6, W, y + (hash(y, 4) - 0.5) * 1.2);
      wctx.stroke();
    }

    /* interlace: raised nodes where the warp crosses the weft */
    var pitch = cell * 3;
    for (y = 0; y < H; y += pitch) {
      var row = Math.round(y / pitch);
      for (x = 0; x < W; x += pitch) {
        var col = Math.round(x / pitch);
        var over = ((col + row * 2) % 5) < 3;
        var n = hash(col, row);
        if (over) {
          wctx.fillStyle = warpShades[Math.floor(n * 4) % 4];
          wctx.globalAlpha = 0.2 + n * 0.2;
          wctx.fillRect(x - cell * 0.45, y - cell * 0.3, cell * 0.95, cell * 1.9);
        } else {
          wctx.fillStyle = bandColor(y / H);
          wctx.globalAlpha = 0.2 + n * 0.2;
          wctx.fillRect(x - cell * 0.3, y - cell * 0.45, cell * 1.9, cell * 0.95);
        }
      }
    }
    wctx.globalAlpha = 1;

    /* slub threads, a little thicker and brighter */
    for (i = 0; i < 6; i++) {
      var sx = (i + 0.4) * W / 6;
      wctx.strokeStyle = '#e2d5ee';
      wctx.globalAlpha = 0.12;
      wctx.lineWidth = cell * 1.6;
      wctx.beginPath();
      wctx.moveTo(sx, 0);
      wctx.lineTo(sx + 2, H);
      wctx.stroke();
    }
    wctx.globalAlpha = 1;

    /* sashiko: two vertical running stitches and a mended cross */
    wctx.strokeStyle = 'rgba(232,186,64,.62)';
    wctx.lineWidth = 1.5;
    wctx.setLineDash([7, 6]);
    [0.30, 0.78].forEach(function (px) {
      wctx.beginPath();
      wctx.moveTo(W * px, 0);
      wctx.lineTo(W * px, H);
      wctx.stroke();
    });
    wctx.setLineDash([]);
    wctx.strokeStyle = 'rgba(243,238,248,.5)';
    wctx.lineWidth = 1.2;
    wctx.beginPath();
    wctx.moveTo(W * 0.30 - 9, H * 0.18);
    wctx.lineTo(W * 0.30 + 9, H * 0.18);
    wctx.moveTo(W * 0.30, H * 0.18 - 9);
    wctx.lineTo(W * 0.30, H * 0.18 + 9);
    wctx.stroke();

    /* soft fold shadows at the selvedges */
    var fold = wctx.createLinearGradient(0, 0, W, 0);
    fold.addColorStop(0, 'rgba(20,10,28,.62)');
    fold.addColorStop(0.1, 'rgba(20,10,28,0)');
    fold.addColorStop(0.8, 'rgba(20,10,28,0)');
    fold.addColorStop(0.93, 'rgba(20,10,28,.3)');
    fold.addColorStop(1, 'rgba(20,10,28,.64)');
    wctx.fillStyle = fold;
    wctx.fillRect(0, 0, W, H);

    /* bottom fringe */
    wctx.strokeStyle = 'rgba(198,179,218,.45)';
    wctx.lineWidth = 1.2;
    for (i = 0; i < W; i += cell * 2) {
      var len = 6 + hash(i, 4) * 11;
      wctx.beginPath();
      wctx.moveTo(i, H - 1);
      wctx.lineTo(i + (hash(i, 9) - 0.5) * 3, H - len);
      wctx.stroke();
    }

    /* one softening pass, cached for cheap animation frames */
    soft.width = canvas.width;
    soft.height = canvas.height;
    sctx.setTransform(1, 0, 0, 1, 0, 0);
    sctx.clearRect(0, 0, soft.width, soft.height);
    sctx.filter = 'blur(1.1px)';
    sctx.drawImage(weave, 0, 0, soft.width, soft.height);
    sctx.filter = 'none';
  }

  function paint(t) {
    if (!W) return;
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(soft, 0, 0, W, H);

    var shift = Math.sin(phase) * 0.04;
    var sheen = ctx.createLinearGradient(W * (0.1 + shift), 0, W * (0.9 + shift), H);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.42, 'rgba(255,241,208,.10)');
    sheen.addColorStop(0.52, 'rgba(255,241,208,.18)');
    sheen.addColorStop(0.64, 'rgba(255,255,255,0)');
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    pointer.x += (pointer.tx - pointer.x) * 0.08;
    pointer.y += (pointer.ty - pointer.y) * 0.08;
    var light = ctx.createRadialGradient(pointer.x * W, pointer.y * H, 0, pointer.x * W, pointer.y * H, W * 0.62);
    light.addColorStop(0, 'rgba(255,246,224,.20)');
    light.addColorStop(0.5, 'rgba(232,186,64,.07)');
    light.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    var vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.78);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(18,9,26,.46)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);
  }

  function frame(now) {
    if (!running) return;
    if (!started) started = now;
    if (now - started > 40) {
      started = now;
      phase += 0.012;
      paint(now);
    }
    requestAnimationFrame(frame);
  }

  canvas.addEventListener('pointermove', function (e) {
    var r = canvas.getBoundingClientRect();
    pointer.tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    pointer.ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
  });
  canvas.addEventListener('pointerleave', function () {
    pointer.tx = 0.68;
    pointer.ty = 0.3;
  });

  function rebuild() {
    buildWeave();
    paint(performance.now());
  }

  var rebuildTimer = null;
  function scheduleRebuild() {
    clearTimeout(rebuildTimer);
    rebuildTimer = setTimeout(rebuild, 120);
  }
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(scheduleRebuild);
    ro.observe(canvas);
  } else {
    window.addEventListener('resize', scheduleRebuild);
  }

  buildWeave();
  paint(performance.now());
  if (!reduce) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !running) {
          running = true;
          requestAnimationFrame(frame);
        } else if (!entry.isIntersecting) {
          running = false;
        }
      });
    }, { threshold: 0 });
    io2.observe(canvas);
    running = true;
    requestAnimationFrame(frame);
  }
})();
