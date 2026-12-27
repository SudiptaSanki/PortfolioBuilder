/* ============================================================
   Sora & Tape — home.js
   Release-ledger drawer preview, batch meter, hero cut-out tilt.
   ============================================================ */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- ledger cover preview ---------- */
  var list = document.getElementById('ledgerList');
  var pull = document.getElementById('ledgerPull');

  if (list && pull) {
    var img = pull.querySelector('img');
    var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var raf = null, px = 0, py = 0, cx = 0, cy = 0, visible = false;

    function paint() {
      cx += (px - cx) * 0.18;
      cy += (py - cy) * 0.18;
      pull.style.left = cx.toFixed(1) + 'px';
      pull.style.top = cy.toFixed(1) + 'px';
      if (Math.abs(px - cx) > 0.5 || Math.abs(py - cy) > 0.5) raf = requestAnimationFrame(paint);
      else raf = null;
    }

    function show(row, e) {
      var cover = row.getAttribute('data-cover');
      if (!cover) return;
      if (img.getAttribute('src') !== cover) img.setAttribute('src', cover);
      px = cx = e.clientX + 150;
      py = cy = e.clientY;
      pull.classList.add('is-on');
      visible = true;
      if (!reduced && !raf) raf = requestAnimationFrame(paint);
      else { pull.style.left = px + 'px'; pull.style.top = py + 'px'; }
    }

    function hide() {
      visible = false;
      pull.classList.remove('is-on');
    }

    if (canHover && !reduced) {
      Array.prototype.forEach.call(list.querySelectorAll('.ledger__row'), function (row) {
        row.addEventListener('mouseenter', function (e) { show(row, e); });
        row.addEventListener('mousemove', function (e) {
          if (!visible) return;
          px = e.clientX + 150;
          py = e.clientY;
          if (!raf) raf = requestAnimationFrame(paint);
        });
        row.addEventListener('mouseleave', hide);
        row.addEventListener('focus', function () { hide(); });
      });
    } else {
      pull.style.display = 'none';
    }
  }

  /* ---------- batch 041 meter ---------- */
  var fill = document.getElementById('meterFill');
  var unitsEl = document.getElementById('meterUnits');
  var extraEl = document.getElementById('meterExtra');
  var hudPressed = document.getElementById('hudPressed');

  if (fill && unitsEl) {
    var base = 212;
    var cap = 300;
    var bookings = (window.ST && window.ST.store.get('st.runs', [])) || [];
    var mine = bookings.filter(function (b) { return String(b.format || '') === 'cassette'; }).pop();
    var units = base;
    var pct = (units / cap) * 100;

    unitsEl.textContent = units.toLocaleString('en-US');
    if (extraEl && mine) {
      var when = new Date(String(mine.month) + '-01T00:00:00');
      var label = isNaN(when.getTime()) ? 'a later batch'
        : when.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
      extraEl.textContent = ' · your ' + Number(mine.qty).toLocaleString('en-US') + ' C-42s are held for ' + label;
    }

    window.requestAnimationFrame(function () {
      window.setTimeout(function () { fill.style.right = (100 - pct).toFixed(1) + '%'; }, 120);
    });
    fill.style.right = '100%';
  }

  /* ---------- hero: a touch of independent drift on the two cut-outs ---------- */
  var phones = document.getElementById('cutPhones');
  var tape = document.getElementById('cutTape');
  if (phones && tape && !reduced && window.matchMedia('(hover: hover)').matches) {
    // the CSS already follows --mx/--my; this adds a slow idle rotation per object
    var t0 = performance.now();
    (function idle(now) {
      var t = (now - t0) / 1000;
      phones.style.setProperty('--idle', (Math.sin(t / 6) * 1.1).toFixed(2) + 'deg');
      requestAnimationFrame(idle);
    })(t0);
  }
})();
