/* Linden Civic Observatory — hero console.
   Reads the station selected on the map and updates the four live values. */

(function () {
  if (!window.LINDEN) return;

  var nameEl = document.getElementById('cName');
  var idEl = document.getElementById('cId');
  var regionEl = document.getElementById('cRegion');
  var timeEl = document.getElementById('cTime');
  var noteEl = document.getElementById('cNote');
  var readings = document.querySelectorAll('.reading');
  if (!nameEl) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var current = null;
  var seq = new WeakMap();

  var SPEC = {
    temp: { max: 40, digits: 1, hot: function (s) { return s.temp >= 27; } },
    pm25: { max: 35, digits: 1, hot: function (s) { return s.pm25 > 15; } },
    rh: { max: 100, digits: 0, hot: function () { return false; } },
    level: { max: null, digits: 2, hot: function (s) { return s.level !== null && s.level > s.levelMax * 0.82; } }
  };

  function fmtDelta(d, digits) {
    if (Math.abs(d) < 0.05) return 'level with 24 h ago';
    return (d > 0 ? '+' : '−') + Math.abs(d).toFixed(digits) + ' vs 24 h';
  }

  function setValue(el, value, digits, animate) {
    if (value === null || value === undefined) { el.textContent = '—'; return; }
    if (!animate || reduced) { el.textContent = value.toFixed(digits); return; }
    var from = parseFloat(el.textContent);
    if (isNaN(from)) from = value;
    var t0 = performance.now();
    var id = (seq.get(el) || 0) + 1;
    seq.set(el, id);
    function step(t) {
      if (seq.get(el) !== id) return;
      var p = Math.min(1, (t - t0) / 420);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = (from + (value - from) * e).toFixed(digits);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function render(s, animate) {
    current = s;
    nameEl.textContent = s.name;
    idEl.textContent = s.id;
    regionEl.textContent = s.region;
    noteEl.textContent = s.note;
    timeEl.textContent = window.LINDEN.meta.lastSync;

    readings.forEach(function (row) {
      var key = row.getAttribute('data-key');
      var spec = SPEC[key];
      var value = s[key];
      var v = row.querySelector('[data-v]');
      var bar = row.querySelector('[data-bar]');
      var delta = row.querySelector('[data-delta]');
      var has = value !== null && value !== undefined;

      setValue(v, value, spec.digits, animate);
      row.classList.toggle('is-hot', has && spec.hot(s));

      if (bar) {
        var max = spec.max || s.levelMax;
        bar.style.width = has ? Math.max(2, Math.min(100, (value / max) * 100)) + '%' : '0%';
      }

      if (delta) {
        if (!has) {
          delta.textContent = 'no gauge at this site';
          delta.classList.remove('up');
        } else {
          var trend = s[key + 'Trend'] || [];
          var d = value - (trend.length ? trend[0] : value);
          delta.textContent = fmtDelta(d, key === 'rh' ? 0 : (key === 'level' ? 2 : 1));
          delta.classList.toggle('up', d > 0 && key !== 'rh');
        }
      }
    });
  }

  window.addEventListener('station:select', function (e) {
    var s = window.LINDEN.stations.filter(function (x) { return x.id === e.detail.id; })[0];
    if (s) render(s, true);
  });

  var first = window.LINDEN.stations.filter(function (s) { return s.id === 'LN-01'; })[0];
  if (first) render(first, false);
})();
