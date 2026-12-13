/* Linden Civic Observatory — station matrix.
   Builds the twelve rows, filters by region, opens one row at a time,
   and runs the optional live feed of readings. */

(function () {
  var matrix = document.getElementById('matrix');
  if (!matrix || !window.LINDEN) return;

  var UI = window.LINDEN_UI;
  var stations = window.LINDEN.stations.slice();
  var countEl = document.getElementById('count');
  var liveBtn = document.getElementById('liveToggle');
  var liveLabel = document.getElementById('liveLabel');
  var filter = 'all';
  var openId = null;
  var liveTimer = null;
  var liveOn = false;

  var STATUS = { ok: 'Nominal', watch: 'On watch', off: 'Offline' };

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }

  function rowHTML(s) {
    var statusClass = s.status;
    var id = s.id.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    var vals = [
      { label: 'Air °C', v: s.temp !== null ? s.temp.toFixed(1) : '—', hot: s.temp >= 27 },
      { label: 'PM2.5', v: s.pm25 !== null ? s.pm25.toFixed(1) : '—', hot: s.pm25 > 15 },
      { label: 'Level m', v: s.level !== null ? s.level.toFixed(2) : '—', hot: false }
    ];
    return '' +
      '<div class="st-row" data-region="' + esc(s.region) + '">' +
        '<button class="st-head" type="button" id="st-' + id + '" aria-expanded="false" aria-controls="body-' + id + '">' +
          '<span class="st-name"><span class="code">' + s.id + '</span><span class="nm">' + esc(s.name) + '</span></span>' +
          '<span class="st-region">' + esc(s.region) + '</span>' +
          '<span class="st-vals">' +
            vals.map(function (m) {
              return '<span class="st-val' + (m.hot ? ' hot' : '') + '" data-label="' + m.label + '">' + m.v + '</span>';
            }).join('') +
          '</span>' +
          '<span class="spark-cell"><canvas class="spark" aria-hidden="true"></canvas></span>' +
          '<span class="st-status ' + statusClass + '"><i></i>' + STATUS[statusClass] + '</span>' +
          '<svg class="st-chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>' +
        '</button>' +
        '<div class="st-body" id="body-' + id + '" hidden>' +
          '<div class="st-body-in">' +
            '<h4>Sensor suite</h4>' +
            '<ul class="st-suite">' +
              s.suite.map(function (x) {
                var parts = x.split(', ');
                return '<li><span>' + esc(parts[0]) + '</span><span>' + esc(parts[1] || '') + '</span></li>';
              }).join('') +
            '</ul>' +
            '<div class="st-actions"><button class="st-copy" type="button" data-id="' + s.id + '">Copy station ID</button></div>' +
          '</div>' +
          '<div class="st-chart">' +
            '<h4>Air temperature · 72 h</h4>' +
            '<canvas class="st-chart-canvas" height="112" aria-hidden="true"></canvas>' +
            '<div class="mono" style="margin-top:8px;color:#6a837d" id="rng-' + id + '"></div>' +
          '</div>' +
          '<div class="st-body-in">' +
            '<h4>Calibration</h4>' +
            '<p class="st-note">Last full calibration ' + esc(s.calibration) + '. ' + esc(s.note) + '</p>' +
            (s.level !== null
              ? '<div class="st-gauge"><div class="g-row"><span>Stage</span><div class="g-track"><i class="g-fill' +
                (s.level > s.levelMax * 0.82 ? ' warn' : '') + '" style="width:' +
                Math.min(100, Math.round((s.level / s.levelMax) * 100)) + '%"></i></div><span>' +
                s.level.toFixed(2) + ' / ' + s.levelMax.toFixed(1) + ' m</span></div></div>'
              : '<p class="st-note" style="margin-top:10px">No water gauge at this site.</p>') +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function build() {
    matrix.innerHTML = stations.map(rowHTML).join('');
    matrix.querySelectorAll('.st-row').forEach(function (row) {
      var head = row.querySelector('.st-head');
      var body = row.querySelector('.st-body');
      var id = head.id.replace('st-', '');

      UI.spark(row.querySelector('.spark'), stationById(id).tempTrend, {
        color: stationById(id).status === 'off' ? '#9ca3af' : '#2563eb',
        weight: 1.3,
        pad: 4,
        dot: stationById(id).status === 'off' ? null : '#2563eb'
      });

      head.addEventListener('click', function () {
        if (row.classList.contains('is-open')) closeRow(row);
        else openRow(row);
      });

      var copy = row.querySelector('.st-copy');
      copy.addEventListener('click', function () {
        copyText(copy.getAttribute('data-id'), copy);
      });
    });

    syncCount();
    layoutSparks();

    if (location.hash) {
      var target = document.querySelector(location.hash);
      if (target && target.classList.contains('st-head')) openRow(target.closest('.st-row'), false);
    }
  }

  function stationById(id) {
    var key = 'LN-' + String(id).split('-')[1];
    return stations.filter(function (s) { return s.id === key; })[0] || stations[0];
  }

  function openRow(row, scroll) {
    var head = row.querySelector('.st-head');
    var body = row.querySelector('.st-body');
    document.querySelectorAll('.st-row.is-open').forEach(closeRow);
    row.classList.add('is-open');
    body.hidden = false;
    head.setAttribute('aria-expanded', 'true');
    openId = head.id;
    drawDetail(row);
    if (scroll !== false && window.innerWidth < 900) {
      setTimeout(function () {
        head.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }, 40);
    }
  }

  function closeRow(row) {
    var head = row.querySelector('.st-head');
    row.classList.remove('is-open');
    row.querySelector('.st-body').hidden = true;
    head.setAttribute('aria-expanded', 'false');
    if (openId === head.id) openId = null;
  }

  function drawDetail(row) {
    var head = row.querySelector('.st-head');
    var id = head.id.replace('st-', '');
    var s = stationById(id);
    var canvas = row.querySelector('.st-chart-canvas');
    if (!canvas) return;
    canvas.style.width = '100%';
    UI.spark(canvas, s.history, { color: '#2563eb', weight: 1.6, pad: 6, fill: 'rgba(37,99,235,0.07)', dot: '#2563eb' });
    var rng = row.querySelector('[id^="rng-"]');
    if (rng) {
      var min = Math.min.apply(null, s.history).toFixed(1);
      var max = Math.max.apply(null, s.history).toFixed(1);
      rng.textContent = 'Hourly mean · range ' + min + '–' + max + ' °C';
    }
  }

  function layoutSparks() {
    document.querySelectorAll('.st-row').forEach(function (row) {
      var head = row.querySelector('.st-head');
      var s = stationById(head.id.replace('st-', ''));
      UI.spark(row.querySelector('.spark'), s.tempTrend, {
        color: s.status === 'off' ? '#9ca3af' : '#2563eb',
        weight: 1.3,
        pad: 4,
        dot: s.status === 'off' ? null : '#2563eb'
      });
      if (!row.querySelector('.st-body').hidden) drawDetail(row);
    });
  }

  function syncCount() {
    var shown = document.querySelectorAll('.st-row:not([hidden])').length;
    countEl.textContent = shown + (shown === 1 ? ' station' : ' stations');
  }

  /* ---- filters ---- */
  document.querySelectorAll('.fbtn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.fbtn').forEach(function (b) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      applyFilter();
      if (location.hash) history.replaceState(null, '', location.pathname);
    });
  });

  function applyFilter() {
    document.querySelectorAll('.st-row').forEach(function (row) {
      var match = filter === 'all' || row.getAttribute('data-region') === filter;
      row.hidden = !match;
      if (!match && row.classList.contains('is-open')) closeRow(row);
    });
    syncCount();
    layoutSparks();
  }

  /* ---- live feed ---- */
  function tick() {
    var shown = Array.prototype.filter.call(document.querySelectorAll('.st-row'), function (r) { return !r.hidden; });
    shown.forEach(function (row) {
      var s = stationById(row.querySelector('.st-head').id.replace('st-', ''));
      if (s.status === 'off') return;
      s.temp = +(s.temp + (Math.random() - 0.5) * 0.22).toFixed(1);
      s.pm25 = +Math.max(1, s.pm25 + (Math.random() - 0.5) * 0.9).toFixed(1);
      if (s.level !== null) s.level = +Math.max(0.05, s.level + (Math.random() - 0.5) * 0.02).toFixed(2);
      s.tempTrend.shift();
      s.tempTrend.push(s.temp);

      var vals = row.querySelectorAll('.st-val');
      vals[0].textContent = s.temp.toFixed(1);
      vals[1].textContent = s.pm25.toFixed(1);
      vals[2].textContent = s.level !== null ? s.level.toFixed(2) : '—';
      vals[0].classList.toggle('hot', s.temp >= 27);
      vals[1].classList.toggle('hot', s.pm25 > 15);

      var canvas = row.querySelector('.spark');
      UI.spark(canvas, s.tempTrend, { color: '#2563eb', weight: 1.3, pad: 4, dot: '#2563eb' });
      if (!row.querySelector('.st-body').hidden) drawDetail(row);
    });
  }

  liveBtn.addEventListener('click', function () {
    liveOn = !liveOn;
    liveBtn.setAttribute('aria-pressed', liveOn ? 'true' : 'false');
    liveLabel.textContent = liveOn ? 'Pause live feed' : 'Start live feed';
    if (liveOn) {
      tick();
      liveTimer = setInterval(tick, 2600);
    } else {
      clearInterval(liveTimer);
      liveTimer = null;
    }
  });

  /* ---- copy ---- */
  function copyText(text, btn) {
    function done() {
      btn.textContent = 'Copied ' + text;
      btn.classList.add('done');
      setTimeout(function () {
        btn.textContent = 'Copy station ID';
        btn.classList.remove('done');
      }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
    function fallback() {
      try {
        var t = document.createElement('textarea');
        t.value = text;
        t.setAttribute('readonly', '');
        t.style.position = 'fixed';
        t.style.opacity = '0';
        document.body.appendChild(t);
        t.select();
        document.execCommand('copy');
        document.body.removeChild(t);
      } catch (e) { /* the label still confirms what the ID is */ }
      done();
    }
  }

  /* ---- keyboard ---- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openId) {
      var headEl = document.getElementById(openId);
      if (headEl) {
        closeRow(headEl.closest('.st-row'));
        headEl.focus();
      }
    }
  });

  window.addEventListener('hashchange', function () {
    var t = location.hash ? document.querySelector(location.hash) : null;
    if (t && t.classList.contains('st-head')) openRow(t.closest('.st-row'), false);
  });

  /* ---- resize ---- */
  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(layoutSparks, 160);
  });

  build();
  window.LINDEN_STATIONS = { open: function (id) { var h = document.getElementById('st-' + id); if (h) openRow(h.closest('.st-row')); } };
})();
