/* Nyx Stage — DMX desk: lux field, ASCII cue sheet, tracking head, looks carousel */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ======================================================================
     Timecode
     ====================================================================== */
  var tcOut = document.querySelector('[data-timecode]');
  if (tcOut) {
    var frames = 0;
    var start = performance.now();
    var fps = 25;
    function pad(n) { return String(n).padStart(2, '0'); }
    function tick(now) {
      frames = Math.floor(((now - start) / 1000) * fps);
      var ff = frames % fps;
      var totalS = Math.floor(frames / fps);
      var ss = totalS % 60;
      var mm = Math.floor(totalS / 60) % 60;
      var hh = Math.floor(totalS / 3600);
      tcOut.textContent = pad(hh) + ':' + pad(mm) + ':' + pad(ss) + ':' + pad(ff);
      requestAnimationFrame(tick);
    }
    if (!reduce) requestAnimationFrame(tick);
    else tcOut.textContent = '00:04:23:12';
  }

  /* ======================================================================
     Lux throw field
     ====================================================================== */
  var heat = document.querySelector('[data-heat]');
  var COLS = 24, ROWS = 16;

  function mix(a, b, t) {
    return [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t)
    ];
  }
  var C_LOW = [238, 243, 249];
  var C_CYAN = [6, 182, 212];
  var C_VIOLET = [139, 92, 246];

  function luxFor(x, y, mode) {
    var nx = x / (COLS - 1), ny = y / (ROWS - 1);
    if (mode === 'pool') {
      // five pools thrown from the FOH truss onto the stage floor
      var centres = [[0.14, 0.52], [0.5, 0.66], [0.86, 0.52], [0.3, 0.2], [0.7, 0.2]];
      var best = 0;
      centres.forEach(function (c) {
        var d = Math.hypot((nx - c[0]) * 1.0, (ny - c[1]) * 0.56);
        var v = Math.max(0, 1 - d / 0.17);
        best = Math.max(best, Math.pow(v, 1.25));
      });
      return Math.min(1, best * 1.08 + 0.015);
    }
    if (mode === 'fan') {
      // six beams fanned from a downstage centre point
      var dx = nx - 0.5;
      var dy = Math.max(0.02, ny);
      var ang = Math.atan2(dx, dy);
      var targets = [-1.05, -0.63, -0.21, 0.21, 0.63, 1.05];
      var v2 = 0;
      targets.forEach(function (t) {
        v2 = Math.max(v2, 1 - Math.abs(ang - t) / 0.16);
      });
      return Math.min(1, Math.max(0, v2) * (0.45 + dy * 0.6));
    }
    // wash: broad centre, stronger at the back wall with a soft vertical falloff
    var d2 = Math.hypot((nx - 0.5) * 1.2, (ny - 0.34) * 0.9);
    var wide = Math.max(0, 1 - d2 / 0.72);
    return Math.min(1, Math.pow(wide, 1.1) * 0.92 + (1 - ny) * 0.1);
  }

  function paint(value) {
    var v = Math.min(1, Math.max(0, value));
    var heat = Math.pow(v, 0.8);
    var col;
    if (heat < 0.5) col = mix(C_LOW, C_CYAN, heat / 0.5);
    else col = mix(C_CYAN, C_VIOLET, (heat - 0.5) / 0.5);
    var alpha = 0.18 + heat * 0.82;
    return 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + alpha.toFixed(3) + ')';
  }

  var cells = [];
  if (heat) {
    var cellOut = document.querySelector('[data-heat-cell]');
    var luxOut = document.querySelector('[data-heat-lux]');
    var headOut = document.querySelector('[data-heat-head]');
    var throwOut = document.querySelector('[data-heat-throw]');
    var mode = 'pool';

    function build(mode) {
      var frag = document.createDocumentFragment();
      cells = [];
      for (var y = 0; y < ROWS; y++) {
        for (var x = 0; x < COLS; x++) {
          var v = luxFor(x, y, mode);
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'heat-cell';
          b.style.backgroundColor = paint(v);
          b.dataset.x = x;
          b.dataset.y = y;
          b.dataset.lux = Math.round(1200 + v * 18800);
          b.setAttribute('aria-label', 'Cell ' + (x + 1) + ', ' + (y + 1) + ': ' + Math.round(1200 + v * 18800) + ' lux');
          frag.appendChild(b);
          cells.push(b);
        }
      }
      heat.innerHTML = '';
      heat.appendChild(frag);
    }

    heat.addEventListener('mouseover', function (e) {
      var c = e.target.closest('.heat-cell');
      if (!c) return;
      var x = Number(c.dataset.x), y = Number(c.dataset.y);
      if (cellOut) cellOut.textContent = String(x + 1).padStart(2, '0') + ' / ' + String(y + 1).padStart(2, '0');
      if (luxOut) luxOut.textContent = Number(c.dataset.lux).toLocaleString('en-GB') + ' lx';
      if (headOut) headOut.textContent = 'H' + String(((x * 3 + y * 5) % 12) + 1).padStart(2, '0');
      if (throwOut) throwOut.textContent = (6 + y * 1.1).toFixed(1) + ' m';
    });
    heat.addEventListener('focusin', function (e) {
      var c = e.target.closest('.heat-cell');
      if (!c) return;
      if (cellOut) cellOut.textContent = String(Number(c.dataset.x) + 1).padStart(2, '0') + ' / ' + String(Number(c.dataset.y) + 1).padStart(2, '0');
      if (luxOut) luxOut.textContent = Number(c.dataset.lux).toLocaleString('en-GB') + ' lx';
    });

    document.querySelectorAll('[data-field-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mode = btn.getAttribute('data-field-mode');
        document.querySelectorAll('[data-field-mode]').forEach(function (b) {
          b.setAttribute('data-on', b === btn ? 'true' : 'false');
        });
        build(mode);
      });
    });

    build(mode);
  }

  /* ======================================================================
     Popover
     ====================================================================== */
  var pop = document.querySelector('[data-pop]');
  var popBtn = document.querySelector('[data-pop-open]');
  if (pop && popBtn) {
    var setPop = function (open) {
      pop.setAttribute('data-open', open ? 'true' : 'false');
      popBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    popBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setPop(pop.getAttribute('data-open') !== 'true');
    });
    document.addEventListener('click', function (e) {
      if (!pop.contains(e.target) && !popBtn.contains(e.target)) setPop(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setPop(false);
    });
  }

  /* ======================================================================
     ASCII cue sheet reveal
     ====================================================================== */
  var cueRows = Array.prototype.slice.call(document.querySelectorAll('[data-cue]'));
  var CHARS = '▓▒░#@%&$01<>[]/\\';

  cueRows.forEach(function (row) {
    row._finals = Array.prototype.slice.call(row.querySelectorAll('.cue-tc, .cue-name, .cue-look'))
      .map(function (el) { return el.textContent; });
    row._fields = Array.prototype.slice.call(row.querySelectorAll('.cue-tc, .cue-name, .cue-look'));
  });

  function revealRow(row, delay) {
    if (row._running) return;
    row._running = true;
    var fields = row._fields;
    var finals = row._finals;

    if (reduce) {
      fields.forEach(function (f, i) { f.textContent = finals[i]; });
      row.classList.add('is-revealed');
      row._running = false;
      return;
    }

    row.classList.add('scrambling');
    var t0 = performance.now() + delay;
    var dur = 820;

    function frame(now) {
      var t = Math.min(1, Math.max(0, (now - t0) / dur));
      fields.forEach(function (f, i) {
        var fin = finals[i];
        var progress = Math.max(0, Math.min(1, t * 1.25 - i * 0.12));
        var keep = Math.floor(fin.length * progress);
        var junk = '';
        var remaining = Math.min(7, fin.length - keep);
        for (var k = 0; k < remaining; k++) {
          junk += CHARS[(k * 5 + Math.floor(now / 38 + i * 7)) % CHARS.length];
        }
        f.textContent = fin.slice(0, keep) + junk;
      });
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        fields.forEach(function (f, i) { f.textContent = finals[i]; });
        row.classList.remove('scrambling');
        row.classList.add('is-revealed');
        row._running = false;
      }
    }
    requestAnimationFrame(frame);
  }

  function resetRows() {
    cueRows.forEach(function (row) {
      row.classList.remove('is-revealed', 'scrambling');
      row._running = false;
      row._fields.forEach(function (f, i) { f.textContent = row._finals[i]; });
    });
  }

  if (cueRows.length) {
    if ('IntersectionObserver' in window && !reduce) {
      var seen = new WeakSet();
      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting || seen.has(en.target)) return;
          seen.add(en.target);
          var idx = cueRows.indexOf(en.target);
          revealRow(en.target, (idx % 3) * 90);
          co.unobserve(en.target);
        });
      }, { threshold: 0.35 });
      cueRows.forEach(function (r) { co.observe(r); });
    } else {
      cueRows.forEach(function (r) { r.classList.add('is-revealed'); });
    }

    var replay = document.querySelector('[data-replay]');
    if (replay) {
      replay.addEventListener('click', function () {
        resetRows();
        cueRows.forEach(function (r, i) {
          window.setTimeout(function () { revealRow(r, 0); }, i * 70);
        });
      });
    }
  }

  /* ======================================================================
     Eyes that follow you
     ====================================================================== */
  var stage = document.querySelector('[data-eye-stage]');
  if (stage) {
    var iris = stage.querySelector('[data-eye-iris]');
    var head = stage.querySelector('[data-eye-head]');
    var beam = stage.querySelector('[data-eye-beam]');
    var panOut = document.querySelector('[data-eye-pan]');
    var tiltOut = document.querySelector('[data-eye-tilt]');
    var lockOut = document.querySelector('[data-eye-lock]');
    var tag = stage.querySelector('[data-eye-tag]');
    var following = false;
    var idleTimer = null;

    function idle(t) {
      if (following || reduce) return;
      var dx = Math.sin(t / 1600) * 2.2;
      var dy = Math.cos(t / 2100) * 1.4;
      if (iris) iris.style.transform = 'translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px)';
      if (beam) beam.style.transform = 'translateX(-50%) rotate(' + (Math.sin(t / 2400) * 3).toFixed(2) + 'deg)';
      if (panOut) panOut.textContent = (Math.sin(t / 1600) * 8).toFixed(1) + '°';
      if (tiltOut) tiltOut.textContent = (Math.cos(t / 2100) * 5).toFixed(1) + '°';
    }
    idleTimer = window.setInterval(function () { idle(performance.now()); }, 90);

    function track(e) {
      var r = stage.getBoundingClientRect();
      var cx = r.left + r.width / 2;
      var cy = r.top + 70;
      var dx = (e.clientX - cx) / (r.width / 2);
      var dy = (e.clientY - cy) / (r.height / 2);
      dx = Math.max(-1, Math.min(1, dx));
      dy = Math.max(-1, Math.min(1, dy));

      following = true;
      window.clearInterval(idleTimer);

      if (iris) iris.style.transform = 'translate(' + (dx * 4.5).toFixed(2) + 'px,' + (dy * 4).toFixed(2) + 'px)';
      if (head) head.style.transform = 'translateX(' + (dx * 9).toFixed(2) + 'px) rotate(' + (dx * 6).toFixed(2) + 'deg)';
      if (beam) beam.style.transform = 'translateX(-50%) rotate(' + (dx * 16).toFixed(2) + 'deg)';
      if (panOut) panOut.textContent = (dx * 62).toFixed(1) + '°';
      if (tiltOut) tiltOut.textContent = (dy * 34).toFixed(1) + '°';
      if (lockOut) lockOut.textContent = 'locked · 44 Hz';
      if (tag) tag.textContent = 'HEAD 07 · LOCKED';
    }

    stage.addEventListener('pointermove', track);
    stage.addEventListener('pointerleave', function () {
      following = false;
      if (lockOut) lockOut.textContent = 'searching';
      if (tag) tag.textContent = 'HEAD 07 · FOLLOW';
      if (head) head.style.transform = '';
      if (beam) beam.style.transform = 'translateX(-50%) rotate(0deg)';
      if (iris) {
        var t = performance.now();
        idle(t);
        idleTimer = window.setInterval(function () { idle(performance.now()); }, 90);
      }
    });

    // touch: tapping the stage counts as attention
    stage.addEventListener('pointerdown', track);
  }

  /* ======================================================================
     Looks carousel
     ====================================================================== */
  var car = document.querySelector('[data-car]');
  if (car) {
    var slides = Array.prototype.slice.call(car.querySelectorAll('.car-slide'));
    var dots = Array.prototype.slice.call(car.querySelectorAll('[data-car-dot]'));
    var prev = car.querySelector('[data-car-prev]');
    var next = car.querySelector('[data-car-next]');
    var countOut = car.querySelector('[data-car-count]');
    var progress = car.querySelector('[data-car-progress]');
    var index = 0;

    function go(n) {
      index = Math.max(0, Math.min(slides.length - 1, n));
      slides.forEach(function (s, i) {
        s.setAttribute('data-on', i === index ? 'true' : 'false');
      });
      dots.forEach(function (d, i) {
        d.setAttribute('data-on', i === index ? 'true' : 'false');
      });
      if (countOut) countOut.textContent = String(index + 1).padStart(2, '0');
      if (progress) progress.style.width = ((index + 1) / slides.length * 100).toFixed(1) + '%';
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === slides.length - 1;
    }

    if (prev) prev.addEventListener('click', function () { go(index - 1); });
    if (next) next.addEventListener('click', function () { go(index + 1); });
    dots.forEach(function (d, i) {
      d.addEventListener('click', function () { go(i); });
    });

    car.setAttribute('tabindex', '0');
    car.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    });

    car.querySelectorAll('[data-recall]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var slide = btn.closest('.car-slide');
        var title = slide ? slide.querySelector('h3') : null;
        var code = slide ? slide.querySelector('.mono') : null;
        if (window.NyxToast) {
          window.NyxToast(
            'Look recalled · ' + (title ? title.textContent : 'look'),
            (code ? code.textContent : '') + ' · 96 heads following'
          );
        }
      });
    });

    // touch swipe
    var sx = null;
    car.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    car.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 42) go(index + (dx < 0 ? 1 : -1));
      sx = null;
    }, { passive: true });

    go(0);
  }
})();
