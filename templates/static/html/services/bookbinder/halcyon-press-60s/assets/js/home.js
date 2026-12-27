/* Halcyon Press — index page: plate stage, parallax, tilt, ledger */

(function () {
  'use strict';

  var reduce = window.HP && window.HP.reduceMotion ? window.HP.reduceMotion : function () { return false; };
  var hero = document.querySelector('.hero');
  var stage = document.getElementById('stage');
  var cutout = document.getElementById('cutout');
  var readout = document.getElementById('plate-readout');
  var plates = Array.prototype.slice.call(document.querySelectorAll('.plate'));
  var btns = Array.prototype.slice.call(document.querySelectorAll('[data-plate-btn]'));

  var COPY = {
    1: 'Plate 01 · Edifice — a curved concrete shell on the Binzstrasse, poured 1964, the year the press was founded.',
    2: 'Plate 02 · Letterpress — the Heidelberg cylinder, rebuilt in 1962 and still carrying every letterpress signature in the house.',
    3: 'Plate 03 · Type archive — 214 cases of foundry sorts, catalogued by size, from 6 pt footnote to 72 pt poster.',
    4: 'Plate 04 · Paper store — eight held stocks, checked for bulk, opacity and grain before any imposition is drawn.',
    5: 'Plate 05 · Reading room — 2,400 reference volumes, shelved by height then subject, indexed in a printed book.',
    6: 'Plate 06 · Drawing office — where measure, margin and baseline are fixed against the stock before a word is set.'
  };

  var committed = 1;

  function paint(n) {
    plates.forEach(function (img) {
      img.classList.toggle('is-on', Number(img.dataset.plate) === n);
    });
    if (readout && COPY[n]) readout.textContent = COPY[n];
  }

  btns.forEach(function (btn) {
    var n = Number(btn.dataset.plateBtn);

    btn.addEventListener('click', function () {
      committed = n;
      btns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (on) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
      });
      paint(n);
    });

    /* pointer preview on fine pointers only — never changes the pressed state */
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      btn.addEventListener('mouseenter', function () { paint(n); });
      btn.addEventListener('mouseleave', function () { paint(committed); });
      btn.addEventListener('focus', function () { paint(n); });
      btn.addEventListener('blur', function () { paint(committed); });
    }
  });

  /* ---- scroll parallax across the four planes ---- */
  var heroTop = 0;
  var heroH = 0;
  var band = document.querySelector('.studio');

  function measure() {
    if (hero) {
      var r = hero.getBoundingClientRect();
      heroTop = r.top + window.scrollY;
      heroH = r.height;
    }
  }
  measure();
  window.addEventListener('resize', measure);

  var ticking = false;
  function frame() {
    ticking = false;
    if (reduce()) return;
    if (hero && stage) {
      var y = window.scrollY - heroTop;
      if (y > -200 && y < heroH + 200) {
        var sy = Math.max(-160, Math.min(heroH, y));
        stage.style.setProperty('--sy', sy.toFixed(1) + 'px');
      }
    }
    if (band) {
      var br = band.getBoundingClientRect();
      if (br.top < window.innerHeight && br.bottom > 0) {
        var mid = br.top + br.height / 2 - window.innerHeight / 2;
        band.style.setProperty('--band-sy', mid.toFixed(1) + 'px');
      }
    }
  }
  function queue() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(frame);
    }
  }
  window.addEventListener('scroll', queue, { passive: true });
  frame();

  /* ---- pointer tilt on the cut-out artefact ---- */
  if (stage && cutout && !reduce() && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var target = { x: 0, y: 0 };
    var current = { x: 0, y: 0 };
    var raf = null;

    function loop() {
      current.x += (target.x - current.x) * 0.12;
      current.y += (target.y - current.y) * 0.12;
      cutout.style.setProperty('--mx', current.x.toFixed(3));
      cutout.style.setProperty('--my', current.y.toFixed(3));
      if (Math.abs(target.x - current.x) > 0.001 || Math.abs(target.y - current.y) > 0.001) {
        raf = window.requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    }
    function setTarget(e) {
      var r = hero.getBoundingClientRect();
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      if (!raf) raf = window.requestAnimationFrame(loop);
    }
    hero.addEventListener('pointermove', setTarget);
    hero.addEventListener('pointerleave', function () {
      target.x = 0;
      target.y = 0;
      if (!raf) raf = window.requestAnimationFrame(loop);
    });
  }

  /* ---- monograph ledger: sort + colophon panels ---- */
  var tbody = document.getElementById('ledger-body');
  var sorters = Array.prototype.slice.call(document.querySelectorAll('[data-sort]'));

  if (tbody) {
    var rows = Array.prototype.slice.call(tbody.querySelectorAll('.ledger__row'));

    sorters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.dataset.sort;
        sorters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        var sorted = rows.slice().sort(function (a, b) {
          if (key === 'title') return a.dataset.title.localeCompare(b.dataset.title);
          if (key === 'price') return Number(a.dataset.price) - Number(b.dataset.price);
          return Number(b.dataset.year) - Number(a.dataset.year);
        });
        sorted.forEach(function (tr) { tbody.appendChild(tr); });
      });
    });

    tbody.addEventListener('click', function (e) {
      var btn = e.target.closest('.ledger__row-btn');
      if (!btn) return;
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      var open = btn.getAttribute('aria-expanded') === 'true';

      /* close every other colophon first */
      tbody.querySelectorAll('.ledger__row-btn').forEach(function (b) {
        if (b === btn) return;
        b.setAttribute('aria-expanded', 'false');
        var p = document.getElementById(b.getAttribute('aria-controls'));
        if (p) p.classList.remove('is-open');
      });

      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (panel) panel.classList.toggle('is-open', !open);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var openBtn = tbody.querySelector('.ledger__row-btn[aria-expanded="true"]');
      if (!openBtn) return;
      var panel = document.getElementById(openBtn.getAttribute('aria-controls'));
      openBtn.setAttribute('aria-expanded', 'false');
      if (panel) panel.classList.remove('is-open');
      openBtn.focus();
    });
  }
})();
