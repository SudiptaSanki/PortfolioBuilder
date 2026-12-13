/* Onyx Observatory — home page: accordion hero + pour-scroll gauge */
(function () {
  'use strict';

  var reduced = window.Onyx && window.Onyx.reduced;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 4-column accordion ---------- */
  var acc = $('[data-accordion]');
  if (acc) {
    var bands = $$('[data-band]', acc);
    var pinned = 0;

    function setBand(index) {
      bands.forEach(function (band, i) {
        var on = i === index;
        band.classList.toggle('is-open', on);
        var label = $('.band__label', band);
        if (label) label.setAttribute('aria-expanded', on ? 'true' : 'false');
      });
    }

    bands.forEach(function (band, i) {
      var label = $('.band__label', band);
      if (label) {
        label.addEventListener('click', function () {
          pinned = i;
          setBand(i);
        });
      }
      band.addEventListener('pointerenter', function (e) {
        if (e.pointerType !== 'mouse') return;
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        setBand(i);
      });
      band.addEventListener('focusin', function () {
        if (window.innerWidth > 760) setBand(i);
      });
    });

    acc.addEventListener('pointerleave', function (e) {
      if (e.pointerType !== 'mouse') return;
      setBand(pinned);
    });

    // keep aria and visuals together if the document is zoomed past the split
    var mq = window.matchMedia('(max-width: 760px)');
    var onMQ = function () { setBand(pinned); };
    if (mq.addEventListener) mq.addEventListener('change', onMQ);

    setBand(pinned);
  }

  /* ---------- pour-scroll baseline gauge ---------- */
  var pour = $('[data-pour]');
  if (pour) {
    var fill = $('[data-pour-fill]', pour);
    var num = $('[data-pour-num]', pour);
    var cap = $('[data-pour-cap]', pour);
    var pairs = $('[data-pair-count]', pour);
    var ticking = false;

    var CAPS = [
      [0.02, 'Nearest pair · <b>broad structure only</b>'],
      [0.22, 'Short baselines · <b>the galaxy as a wash</b>'],
      [0.48, 'Mid baselines · <b>clouds begin to resolve</b>'],
      [0.74, 'Long baselines · <b>3′ knots and filaments</b>'],
      [0.94, 'Full aperture · <b>1.8′ and nothing softer</b>']
    ];

    function update() {
      ticking = false;
      var rect = pour.getBoundingClientRect();
      var travel = rect.height - window.innerHeight;
      var p = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
      var metres = Math.round(38 + p * (412 - 38));
      var count = Math.round(1 + p * 119);
      if (fill) fill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (num) num.textContent = String(metres);
      if (pairs) pairs.textContent = count + ' / 120';
      if (cap) {
        var text = CAPS[0][1];
        for (var i = 0; i < CAPS.length; i += 1) { if (p >= CAPS[i][0]) text = CAPS[i][1]; }
        if (cap.getAttribute('data-last') !== text) {
          cap.innerHTML = text;
          cap.setAttribute('data-last', text);
        }
      }
    }

    function request() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();
  }

  /* ---------- target chips ---------- */
  var targetRow = $('[data-targets]');
  if (targetRow) {
    var chips = $$('[data-az-target]', targetRow);
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.toggle('is-on', c === chip); });
        var detail = {
          id: chip.getAttribute('data-target'),
          az: parseFloat(chip.getAttribute('data-az-target')),
          el: parseFloat(chip.getAttribute('data-el-target')),
          name: chip.textContent.trim().replace(/\s+/g, ' ').replace(/ [0-9.]+ Jy$| cal$/, '')
        };
        document.dispatchEvent(new CustomEvent('onyx:target', { detail: detail }));
      });
    });
  }
})();
