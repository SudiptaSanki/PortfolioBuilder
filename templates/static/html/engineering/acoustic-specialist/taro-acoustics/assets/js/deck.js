/* Taro Acoustics · sticky deck rail + scroll-drawn signal path. */
(function () {
  'use strict';

  var headH = function () {
    var v = getComputedStyle(document.documentElement).getPropertyValue('--head-h').trim();
    return parseFloat(v) || 66;
  };

  /* ---------- deck rail ---------- */
  var plates = Array.prototype.slice.call(document.querySelectorAll('.plate'));
  var rail = document.querySelector('.deck-rail');
  var deck = document.getElementById('deck');
  var railLinks = Array.prototype.slice.call(document.querySelectorAll('[data-rail]'));
  var railCurrent = 0;

  function setRail() {
    if (!plates.length || !railLinks.length) return;
    if (rail && deck) {
      var dr = deck.getBoundingClientRect();
      var live = dr.top < window.innerHeight * 0.5 && dr.bottom > window.innerHeight * 0.5;
      rail.classList.toggle('is-live', live);
    }
    var probe = headH() + 70;
    var active = 0;
    plates.forEach(function (p, i) {
      var top = p.getBoundingClientRect().top;
      if (top <= probe) active = i;
    });
    if (active === railCurrent) return;
    railCurrent = active;
    railLinks.forEach(function (a, i) {
      if (i === active) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  /* ---------- signal path ---------- */
  var track = document.querySelector('[data-sig-track]');
  var path = document.getElementById('sig-path');
  var pulse = document.getElementById('sig-pulse');
  var stepEl = document.querySelector('[data-sig-step]');
  var lenEl = document.querySelector('[data-sig-len]');
  var msEl = document.querySelector('[data-sig-ms]');
  var hits = Array.prototype.slice.call(document.querySelectorAll('.sig-hit'));

  var PX_PER_M = 40;
  var SPEED = 343;
  var PTS = [[180, 430], [560, 190], [680, 470], [810, 300], [600, 414]];
  var CUMS = [0];
  for (var i = 1; i < PTS.length; i++) {
    var dx = PTS[i][0] - PTS[i - 1][0];
    var dy = PTS[i][1] - PTS[i - 1][1];
    CUMS.push(CUMS[i - 1] + Math.sqrt(dx * dx + dy * dy));
  }
  var TOTAL = CUMS[CUMS.length - 1];
  var DIRECT = Math.sqrt(Math.pow(PTS[4][0] - PTS[0][0], 2) + Math.pow(PTS[4][1] - PTS[0][1], 2));
  var STEPS = [
    { label: 'Direct sound', d: DIRECT },
    { label: 'Ceiling cloud', d: CUMS[1] },
    { label: 'Floor, row 4', d: CUMS[2] },
    { label: 'Rear wall', d: CUMS[3] },
    { label: 'Seat 12', d: CUMS[4] }
  ];
  var FRACS = [0, CUMS[1] / TOTAL, CUMS[2] / TOTAL, CUMS[3] / TOTAL, 1];

  function metres(px) { return px / PX_PER_M; }
  function millis(px) { return (metres(px) / SPEED) * 1000; }

  function fmtM(px) { return metres(px).toFixed(1) + ' m'; }
  function fmtMs(px) { return Math.round(millis(px)) + ' ms'; }

  /* write measured delays onto the reflection labels */
  hits.forEach(function (hit, idx) {
    var label = hit.querySelector('[data-ms]');
    if (label && CUMS[idx + 1]) label.textContent = fmtMs(CUMS[idx + 1]);
  });

  var pathLen = path ? path.getTotalLength() : 0;
  var lastP = -1;

  function setProgress(p) {
    if (!path) return;
    path.style.strokeDashoffset = String(100 - p * 100);

    var step = 0;
    for (var k = 1; k < FRACS.length; k++) {
      if (p >= FRACS[k] - 0.004) step = k;
    }
    hits.forEach(function (hit, idx) {
      if (p >= FRACS[idx + 1] - 0.004) hit.classList.add('is-on');
      else hit.classList.remove('is-on');
    });

    if (stepEl) stepEl.textContent = STEPS[step].label;
    if (lenEl) lenEl.textContent = fmtM(STEPS[step].d);
    if (msEl) msEl.textContent = fmtMs(STEPS[step].d);

    if (pulse && pathLen) {
      var pt = path.getPointAtLength(Math.max(0, Math.min(1, p)) * pathLen);
      pulse.setAttribute('cx', pt.x.toFixed(1));
      pulse.setAttribute('cy', pt.y.toFixed(1));
      pulse.setAttribute('opacity', p > 0.008 && p < 0.996 ? '1' : '0');
    }
    lastP = p;
  }

  function signalProgress() {
    if (!track) return 0;
    var rect = track.getBoundingClientRect();
    var scrollable = track.offsetHeight - window.innerHeight;
    if (scrollable <= 40) {
      return rect.top < window.innerHeight * 0.45 ? 1 : 0;
    }
    var p = (headH() - rect.top) / scrollable;
    return Math.max(0, Math.min(1, p));
  }

  var ticking = false;
  function onFrame() {
    ticking = false;
    setRail();
    var p = signalProgress();
    if (Math.abs(p - lastP) > 0.0005) setProgress(p);
  }
  function requestFrame() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(onFrame);
  }

  window.addEventListener('scroll', requestFrame, { passive: true });
  window.addEventListener('resize', requestFrame);

  window.addEventListener('load', function () {
    setRail();
    setProgress(signalProgress());
  });

  setRail();
  setProgress(0);
})();
