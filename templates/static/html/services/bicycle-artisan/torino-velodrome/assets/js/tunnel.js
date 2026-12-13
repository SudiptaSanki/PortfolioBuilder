/* Torino Velodrome — tunnel page: heat matrix, ASCII wake, tracking optics, carousel */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------ heat matrix */
  var heat = document.getElementById('heat');
  var SPEEDS = [30, 40, 50, 60, 70];
  var YAWS = [-15, -11.25, -7.5, -3.75, 0, 3.75, 7.5, 11.25, 15];
  var state = { yaw: 0, speed: 50 };

  function cda(yaw, speed) {
    var base = 0.1598 + Math.pow((speed - 30) / 10, 1.42) * 0.0042;
    var side = Math.pow(Math.abs(yaw) / 3.75, 1.28) * 0.0078;
    var asym = yaw > 0 ? 0.0012 * (yaw / 3.75) : 0;
    return base + side + asym;
  }
  function drag(c, speed) {
    var v = speed / 3.6;
    return 0.5 * 1.225 * c * v * v * v;
  }
  function colour(c) {
    var t = Math.max(0, Math.min(1, (c - 0.166) / (0.214 - 0.166)));
    var r = Math.round(30 + t * 206);
    var g = Math.round(64 + t * 12);
    var b = Math.round(140 + t * 78);
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  function fmt(c) { return c.toFixed(3); }

  if (heat) {
    var thead = document.createElement('thead');
    var hr = document.createElement('tr');
    var corner = document.createElement('th');
    corner.className = 'rowh';
    corner.innerHTML = '<span class="eyebrow" style="font-size:8px">km/h / yaw</span>';
    hr.appendChild(corner);
    YAWS.forEach(function (y) {
      var th = document.createElement('th');
      th.scope = 'col';
      th.textContent = (y > 0 ? '+' : '') + y;
      th.title = y + ' degrees yaw';
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    heat.appendChild(thead);

    var tbody = document.createElement('tbody');
    SPEEDS.forEach(function (sp) {
      var tr = document.createElement('tr');
      var th = document.createElement('th');
      th.scope = 'row';
      th.className = 'rowh';
      th.textContent = sp;
      tr.appendChild(th);
      YAWS.forEach(function (y) {
        var c = cda(y, sp);
        var td = document.createElement('td');
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.style.setProperty('--cell', colour(c));
        btn.textContent = fmt(c).slice(1);
        btn.setAttribute('aria-label', 'Yaw ' + y + ' degrees, ' + sp + ' km/h, CdA ' + fmt(c));
        btn.setAttribute('aria-pressed', (y === 0 && sp === 50) ? 'true' : 'false');
        btn.dataset.yaw = y; btn.dataset.speed = sp; btn.dataset.c = c;
        btn.addEventListener('pointerenter', function () { read(y, sp, c, false); });
        btn.addEventListener('focus', function () { read(y, sp, c, false); });
        btn.addEventListener('click', function () { read(y, sp, c, true); });
        td.appendChild(btn);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    heat.appendChild(tbody);
  }

  var noteFor = function (yaw, sp) {
    if (yaw === 0) return 'Zero yaw, head still. This is the number we quote on a build sheet.';
    if (Math.abs(yaw) <= 3.75) return 'A normal gust on the back straight. The disc still behaves.';
    if (Math.abs(yaw) <= 7.5) return 'The disc starts to sail. This is where a lenticular front earns its place.';
    return 'Heavy yaw. Most riders lose more in the head than the wheels gain.';
  };

  function read(yaw, speed, c, pin) {
    if (!heat) return;
    state.yaw = yaw; state.speed = speed;
    document.getElementById('cdaVal').textContent = fmt(c);
    document.getElementById('dragVal').textContent = Math.round(drag(c, speed)) + ' W';
    document.getElementById('yawVal').textContent = (yaw > 0 ? '+' : '') + Number(yaw).toFixed(2).replace(/\.00$/, '.0') + '°';
    document.getElementById('spdVal').textContent = speed + ' km/h';
    document.getElementById('cellNote').textContent = noteFor(yaw, speed);
    if (pin) {
      heat.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', (Number(b.dataset.yaw) === yaw && Number(b.dataset.speed) === speed) ? 'true' : 'false');
      });
    }
  }
  read(0, 50, cda(0, 50), true);

  /* ------------------------------------------------------------ ascii wake */
  var pre = document.getElementById('ascii');
  var stateEl = document.getElementById('asciiState');
  var replay = document.getElementById('asciiReplay');

  function buildArt() {
    var W = 92, H = 22;
    var chars = ' .:-=+*#%@';
    var lines = [];
    var seed = 20260311;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    for (var r = 0; r < H; r++) {
      var row = '';
      var lat = (r - (H - 1) / 2) / ((H - 1) / 2);   /* -1 .. 1 across the tunnel */
      for (var x = 0; x < W; x++) {
        var u = x / (W - 1);                          /* 0 at the wheel, 1 downstream */
        var core = Math.exp(-Math.pow(lat / (0.16 + u * 0.34), 2));
        var edge = Math.exp(-Math.pow((Math.abs(lat) - (0.24 + u * 0.22)) / 0.12, 2)) * 0.55;
        var decay = Math.pow(1 - u, 0.62);
        var vort = 0.5 + 0.5 * Math.sin(lat * 13 + u * 9);
        var v = (core * decay * 1.15 + edge * decay * vort) * (0.82 + rnd() * 0.36);
        v = Math.max(0, Math.min(0.999, v));
        var idx = Math.floor(v * chars.length);
        row += chars[idx];
      }
      lines.push(row);
    }
    return lines.join('\n');
  }
  var ART = buildArt();
  if (pre) {
    pre.setAttribute('data-art', ART);
    pre.textContent = reduce ? ART : '';
  }

  var playing = false;
  function play() {
    if (!pre || playing) return;
    playing = true;
    if (stateEl) stateEl.textContent = 'Surveying · 200 points';
    var n = 0, total = ART.length;
    var step = Math.ceil(total / (reduce ? 1 : 70));
    (function frame() {
      n = Math.min(total, n + step);
      pre.textContent = ART.slice(0, n);
      if (n < total) requestAnimationFrame(frame);
      else {
        playing = false;
        if (stateEl) stateEl.textContent = 'Survey complete · 200 points · 1.2 m behind the BB';
      }
    })();
  }
  if (pre && !reduce && 'IntersectionObserver' in window) {
    var seen = false;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && !seen) { seen = true; play(); io.disconnect(); }
      });
    }, { threshold: .35 });
    io.observe(pre);
  } else if (pre) {
    if (stateEl) stateEl.textContent = 'Survey complete · 200 points · 1.2 m behind the BB';
  }
  if (replay) replay.addEventListener('click', function () { playing = false; play(); });

  /* ------------------------------------------------------------ eyes */
  var stage = document.getElementById('eyes');
  if (stage) {
    var eyes = [].slice.call(stage.querySelectorAll('.eye'));
    var t0 = performance.now();
    var pointer = null;

    function place() {
      var now = performance.now();
      eyes.forEach(function (eye, i) {
        var r = eye.getBoundingClientRect();
        var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        var dx, dy;
        if (pointer) {
          dx = (pointer.x - cx) / Math.max(120, r.width / 2);
          dy = (pointer.y - cy) / Math.max(90, r.height / 2);
        } else {
          var t = (now - t0) / 1000;
          dx = Math.sin(t * 0.7 + i * 1.6) * 0.55;
          dy = Math.cos(t * 0.9 + i) * 0.4;
        }
        dx = Math.max(-1, Math.min(1, dx));
        dy = Math.max(-1, Math.min(1, dy));
        var pupil = eye.querySelector('.pupil');
        if (pupil) pupil.style.transform = 'translate(' + (dx * 15).toFixed(2) + 'px,' + (dy * 11).toFixed(2) + 'px)';
        var val = eye.querySelector('[data-eye-val]');
        if (val) val.textContent = (dx * 2.6 >= 0 ? '+' : '') + (dx * 2.6).toFixed(1) + '°';
      });
      if (!reduce) requestAnimationFrame(place);
    }
    place();
    stage.addEventListener('pointermove', function (e) { pointer = { x: e.clientX, y: e.clientY }; });
    stage.addEventListener('pointerleave', function () { pointer = null; });
  }

  /* ------------------------------------------------------------ popover */
  var popBtn = document.getElementById('yawBtn');
  var pop = document.getElementById('yawPop');
  function setPop(open) {
    if (!pop || !popBtn) return;
    pop.setAttribute('data-open', open ? 'true' : 'false');
    popBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (popBtn) popBtn.addEventListener('click', function () {
    setPop(popBtn.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('click', function (e) {
    if (pop && pop.getAttribute('data-open') === 'true' && !e.target.closest('#yawPop') && !e.target.closest('#yawBtn')) setPop(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setPop(false);
  });

  /* ------------------------------------------------------------ carousel */
  var track = document.getElementById('carTrack');
  var dots = document.getElementById('carDots');
  var slides = track ? [].slice.call(track.children) : [];
  var idx = 0;

  function go(i) {
    if (!track || !slides.length) return;
    idx = (i + slides.length) % slides.length;
    track.style.transform = 'translateX(' + (-idx * 100) + '%)';
    [].slice.call(dots.children).forEach(function (d, k) {
      d.setAttribute('aria-current', k === idx ? 'true' : 'false');
      d.setAttribute('aria-selected', k === idx ? 'true' : 'false');
    });
    slides.forEach(function (s, k) { s.setAttribute('aria-hidden', k === idx ? 'false' : 'true'); });
  }
  if (dots && slides.length) {
    slides.forEach(function (s, i) {
      var d = document.createElement('button');
      d.type = 'button';
      d.setAttribute('role', 'tab');
      d.setAttribute('aria-label', 'Session ' + (i + 1));
      d.addEventListener('click', function () { go(i); });
      dots.appendChild(d);
    });
    document.getElementById('carPrev').addEventListener('click', function () { go(idx - 1); });
    document.getElementById('carNext').addEventListener('click', function () { go(idx + 1); });
    document.getElementById('carousel').addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { go(idx + 1); }
      if (e.key === 'ArrowLeft') { go(idx - 1); }
    });
    go(0);
  }
})();
