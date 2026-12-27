/* ============================================================================
   ATELIER KIRO · home.js
   The curtain wipe, the 4-plane parallax, the VU bank, the tank board, the
   contact sheet, and the next-intake date.
   ========================================================================== */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------- curtain wipe ------- */
  (function () {
    var stage = document.querySelector('[data-stage]');
    var handle = document.querySelector('[data-wipe]');
    if (!stage || !handle) return;

    var readout = document.querySelector('[data-wipe-read]');
    var MIN = 7;
    var MAX = 93;
    var pct = 42;
    var dragging = false;
    var moved = false;

    function paint(value, announce) {
      pct = Math.max(MIN, Math.min(MAX, value));
      stage.style.setProperty('--wipe', pct.toFixed(2) + '%');
      handle.setAttribute('aria-valuenow', String(Math.round(pct)));
      handle.setAttribute('aria-valuetext', 'Curtain at ' + Math.round(pct) + ' percent');
      if (readout) readout.textContent = 'WIPE ' + String(Math.round(pct)).padStart(2, '0') + '%';
      if (announce) {
        var ev = document.createElement('span');
        ev.className = 'sr';
        ev.textContent = Math.round(pct) + ' percent';
      }
    }

    function fromEvent(e) {
      var rect = stage.getBoundingClientRect();
      var x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      return (x / rect.width) * 100;
    }

    function start(e) {
      dragging = true;
      moved = false;
      handle.setPointerCapture && handle.setPointerCapture(e.pointerId);
      document.body.style.cursor = 'col-resize';
      if (e.pointerType === 'mouse') e.preventDefault();
    }
    function move(e) {
      if (!dragging) return;
      moved = true;
      paint(fromEvent(e), false);
    }
    function end() {
      if (!dragging) return;
      dragging = false;
      document.body.style.cursor = '';
      if (moved && window.kiroSound) window.kiroSound.click('shutter');
    }

    handle.addEventListener('pointerdown', start);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);

    handle.addEventListener('keydown', function (e) {
      var step = e.shiftKey ? 10 : 2;
      var next = null;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = pct - step;
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = pct + step;
      else if (e.key === 'Home') next = MIN;
      else if (e.key === 'End') next = MAX;
      else if (e.key === 'PageDown') next = pct - 12;
      else if (e.key === 'PageUp') next = pct + 12;
      if (next === null) return;
      e.preventDefault();
      paint(next, true);
      if (window.kiroSound) window.kiroSound.click('relay');
    });

    // one settle on arrival: the curtain is drawn back a little, then rests
    paint(50, false);
    if (!reduce) {
      var t0 = performance.now();
      var from = 50;
      var to = 42;
      (function settle(now) {
        var t = Math.min(1, (now - t0) / 1100);
        var e = 1 - Math.pow(1 - t, 4);
        paint(from + (to - from) * e, false);
        if (t < 1) requestAnimationFrame(settle);
      })(t0);
    } else {
      paint(42, false);
    }
  })();

  /* ------------------------------------------------------- plane parallax -- */
  (function () {
    var hero = document.querySelector('[data-hero]');
    var stage = document.querySelector('[data-stage]');
    if (!hero || !stage || reduce) return;

    var px = 0;
    var py = 0;
    var tx = 0;
    var ty = 0;
    var raf = null;

    function loop() {
      px += (tx - px) * 0.08;
      py += (ty - py) * 0.08;
      stage.style.setProperty('--px', px.toFixed(4));
      stage.style.setProperty('--py', py.toFixed(4));
      if (Math.abs(tx - px) > 0.001 || Math.abs(ty - py) > 0.001) raf = requestAnimationFrame(loop);
      else raf = null;
    }
    function kick() {
      if (!raf) raf = requestAnimationFrame(loop);
    }

    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      kick();
    });
    hero.addEventListener('pointerleave', function () {
      tx = 0;
      ty = 0;
      kick();
    });

    var lastScroll = -1;
    function scrollPaint() {
      var r = hero.getBoundingClientRect();
      var y = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
      if (Math.abs(y - lastScroll) < 0.002) return;
      lastScroll = y;
      stage.style.setProperty('--sy', y.toFixed(3));
      document.documentElement.style.setProperty('--sy', y.toFixed(3));
    }
    window.addEventListener('scroll', scrollPaint, { passive: true });
    scrollPaint();
  })();

  /* ------------------------------------------------------------ VU bank ---- */
  (function () {
    var bank = document.querySelector('[data-vu]');
    if (!bank) return;
    var needles = Array.prototype.slice.call(bank.querySelectorAll('[data-needle]'));
    var reads = Array.prototype.slice.call(bank.querySelectorAll('[data-vu-read]'));
    if (!needles.length) return;

    var phase = [0.2, 1.7];
    var current = [-14, -12];
    var live = true;

    if ('IntersectionObserver' in window) {
      var vio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          live = e.isIntersecting;
          if (live) requestAnimationFrame(frame);
        });
      }, { threshold: 0.1 });
      vio.observe(bank);
    }
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && live) requestAnimationFrame(frame);
    });

    function frame(t) {
      if (!live || document.hidden) return;
      var live = window.kiroSound && window.kiroSound.isOn();
      needles.forEach(function (needle, i) {
        var target;
        if (reduce) {
          target = -8;
        } else if (live) {
          target = -18 + Math.sin(t / 380 + phase[i]) * 9 + Math.sin(t / 97 + phase[i] * 2) * 4.5;
        } else {
          target = -22 + Math.sin(t / 2600 + phase[i]) * 1.6;
        }
        current[i] += (target - current[i]) * 0.08;
        // -40 dB at -46deg, 0 dB at +32deg, +3 dB at +40deg
        var deg = -46 + ((current[i] + 40) / 40) * 78;
        needle.style.transform = 'rotate(' + Math.max(-47, Math.min(41, deg)).toFixed(2) + 'deg)';
        if (reads[i]) {
          var v = (current[i]).toFixed(1);
          reads[i].textContent = (v > -0.05 ? '+' : '') + v + ' dB';
        }
      });
      if (!reduce) requestAnimationFrame(frame);
    }
    if (!('IntersectionObserver' in window)) requestAnimationFrame(frame);
  })();

  /* ----------------------------------------------------------- tank board -- */
  (function () {
    var rows = document.querySelectorAll('[data-tank]');
    if (!rows.length) return;
    function set(el) {
      var p = el.getAttribute('data-progress') || '0';
      var bar = el.querySelector('.tank__bar i');
      var out = el.querySelector('[data-pct]');
      if (bar) bar.style.width = p + '%';
      if (out) out.textContent = p + '%';
    }
    if (reduce || !('IntersectionObserver' in window)) {
      rows.forEach(set);
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          set(entry.target);
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );
    rows.forEach(function (row) {
      io.observe(row);
    });
  })();

  /* -------------------------------------------------------- contact sheet -- */
  (function () {
    var grid = document.querySelector('[data-sheet]');
    var viewer = document.querySelector('[data-sheet-img]');
    if (!grid || !viewer) return;
    var frames = Array.prototype.slice.call(grid.querySelectorAll('.frame-btn'));
    var stampNo = document.querySelector('[data-sheet-no]');
    var stampFilm = document.querySelector('[data-sheet-film]');
    var mTitle = document.querySelector('[data-sheet-title]');
    var mFilm = document.querySelector('[data-sheet-mfilm]');
    var mExp = document.querySelector('[data-sheet-exp]');
    var mDev = document.querySelector('[data-sheet-dev]');

    function select(btn, focusIt) {
      if (!btn) return;
      frames.forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      var big = btn.getAttribute('data-big');
      if (big) {
        viewer.src = big;
        viewer.alt = btn.getAttribute('data-alt') || '';
      }
      if (stampNo) stampNo.textContent = btn.getAttribute('data-no') || '';
      if (stampFilm) stampFilm.textContent = btn.getAttribute('data-film') || '';
      if (mTitle) mTitle.textContent = btn.getAttribute('data-title') || '';
      if (mFilm) mFilm.textContent = btn.getAttribute('data-film') || '';
      if (mExp) mExp.textContent = btn.getAttribute('data-exp') || '';
      if (mDev) mDev.textContent = btn.getAttribute('data-dev') || '';
      if (focusIt) btn.focus();
      if (window.kiroSound) window.kiroSound.click('relay');
    }

    frames.forEach(function (btn) {
      btn.addEventListener('click', function () {
        select(btn, false);
      });
    });

    grid.addEventListener('keydown', function (e) {
      var i = frames.indexOf(document.activeElement);
      if (i < 0) return;
      var cols = window.matchMedia('(max-width: 620px)').matches ? 2 : window.matchMedia('(max-width: 900px)').matches ? 3 : 4;
      var next = null;
      if (e.key === 'ArrowRight') next = i + 1;
      else if (e.key === 'ArrowLeft') next = i - 1;
      else if (e.key === 'ArrowDown') next = i + cols;
      else if (e.key === 'ArrowUp') next = i - cols;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = frames.length - 1;
      if (next === null || next < 0 || next >= frames.length) return;
      e.preventDefault();
      select(frames[next], true);
    });

    if (frames[0]) select(frames[0], false);
  })();

  /* ------------------------------------------------------- next intake ----- */
  (function () {
    var el = document.querySelector('[data-next-intake]');
    if (!el) return;
    var d = new Date();
    d.setDate(d.getDate() + 2);
    for (var i = 0; i < 21; i++) {
      var day = d.getDay();
      if (day !== 0 && day !== 1) break;
      d.setDate(d.getDate() + 1);
    }
    var dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    var months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    el.textContent = dayNames[d.getDay()] + ' ' + d.getDate() + ' ' + months[d.getMonth()];
  })();

  /* ------------------------------------------------------- ticker resting -- */
  (function () {
    var ticker = document.querySelector('.ticker');
    if (!ticker || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        ticker.classList.toggle('is-paused', !e.isIntersecting);
      }.bind(this));
    }, { threshold: 0 });
    io.observe(ticker);
  })();

  /* ---------------------------------------------------------- details tune -- */
  document.querySelectorAll('.ledger__item').forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open && window.kiroSound) window.kiroSound.click('relay');
    });
  });
})();
