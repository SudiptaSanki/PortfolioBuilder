/* Nordkapp Solstice — lantern page: wishes, lanterns and fireworks. */
(function () {
  'use strict';

  var NK = window.NK || {};
  var reduced = NK.reducedMotion ? NK.reducedMotion() : false;
  var canvas = document.getElementById('lanternCanvas');
  if (!canvas || !NK.Sky || !NK.Fireworks || !NK.LanternField) return;

  var sky = new NK.Sky(canvas, {
    snow: 32,
    wind: 4,
    aurora: 52,
    sea: true,
    parallax: false,
    seed: 41
  });
  var fireworks = new NK.Fireworks();
  var lanterns = new NK.LanternField();
  var fwTimer = 6;
  var lastTally = 0;
  var STORE = 'nordkapp-solstice-wishes-v1';

  var form = document.querySelector('[data-wish-form]');
  var input = document.getElementById('wishInput');
  var countEl = document.querySelector('[data-wish-count]');
  var confirmEl = document.querySelector('[data-wish-confirm]');
  var aloftEl = document.querySelector('[data-aloft]');
  var keptEl = document.querySelector('[data-kept]');
  var replayBtn = document.querySelector('[data-replay]');

  function readStore() {
    try {
      var raw = window.localStorage.getItem(STORE);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list.filter(function (s) { return typeof s === 'string'; }).slice(-60) : [];
    } catch (e) {
      return [];
    }
  }

  function writeStore(list) {
    try {
      window.localStorage.setItem(STORE, JSON.stringify(list.slice(-60)));
    } catch (e) {
      /* private mode or a blocked store; the page still works, wishes just do not persist */
    }
  }

  var saved = readStore();

  function tally() {
    var aloft = 0;
    for (var i = 0; i < lanterns.items.length; i++) if (lanterns.items[i].delay <= 0) aloft += 1;
    if (aloftEl) aloftEl.textContent = String(aloft);
    if (keptEl) keptEl.textContent = String(saved.length);
    if (replayBtn) replayBtn.disabled = saved.length === 0;
  }

  function spawnY() {
    var dock = document.querySelector('.wish-dock');
    if (!dock) return sky.h * 0.55;
    var d = dock.getBoundingClientRect();
    var c = canvas.getBoundingClientRect();
    return Math.max(sky.h * 0.12, Math.min(sky.h * 0.72, d.top - c.top - 16));
  }

  function release(text, delay) {
    lanterns.release(text, sky.w, sky.h, delay, spawnY());
    if (reduced) {
      var last = lanterns.items[lanterns.items.length - 1];
      if (last) {
        last.y = sky.h * 0.56;
        last.alpha = 1;
        last.delay = 0;
      }
      sky.render();
    }
    tally();
  }

  function burstAt(x, y, scale) {
    fireworks.burst(x, y, scale || 1);
    if (reduced) sky.render();
  }

  sky.onUpdate = function (dt) {
    fireworks.update(dt, sky.w, sky.h);
    lanterns.update(dt, sky.w, sky.h);
    if (!reduced) {
      fwTimer -= dt;
      if (fwTimer <= 0) {
        fwTimer = 9 + Math.random() * 9;
        var x = sky.w * (0.2 + Math.random() * 0.6);
        var y = sky.h * (0.16 + Math.random() * 0.34);
        fireworks.burst(x, y, 0.9 + Math.random() * 0.4);
      }
    }
    if (sky.time - lastTally > 0.45) {
      lastTally = sky.time;
      tally();
    }
  };

  var harbourLights = [
    [0.132, 0.55], [0.152, 0.85], [0.171, 0.42], [0.196, 0.68],
    [0.215, 0.5], [0.596, 0.46], [0.618, 0.66], [0.641, 0.38]
  ];

  var warm = (function () {
    var c = document.createElement('canvas');
    c.width = c.height = 96;
    var x = c.getContext('2d');
    var g = x.createRadialGradient(48, 48, 0, 48, 48, 48);
    g.addColorStop(0, 'rgba(255,199,96,0.85)');
    g.addColorStop(0.4, 'rgba(245,158,11,0.22)');
    g.addColorStop(1, 'rgba(245,158,11,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 96, 96);
    return c;
  })();

  function drawHarbour(ctx, t) {
    var hy = sky.horizon;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.5;
    ctx.drawImage(warm, sky.w * 0.03, hy - 34, sky.w * 0.26, 68);
    ctx.globalAlpha = 1;
    for (var i = 0; i < harbourLights.length; i++) {
      var lx = sky.w * harbourLights[i][0];
      var flick = 0.7 + 0.3 * Math.sin(t * 1.4 + i * 2.1);
      var alpha = harbourLights[i][1] * flick;
      ctx.fillStyle = 'rgba(255,206,120,' + alpha.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(lx, hy - 3, 1.4, 0, 6.2832);
      ctx.fill();
      var refl = ctx.createLinearGradient(0, hy + 2, 0, hy + 26);
      refl.addColorStop(0, 'rgba(255,190,90,' + (alpha * 0.34).toFixed(3) + ')');
      refl.addColorStop(1, 'rgba(255,190,90,0)');
      ctx.fillStyle = refl;
      ctx.fillRect(lx - 1.1, hy + 2, 2.2, 24);
    }
    ctx.restore();
  }

  sky.onDraw = function (ctx, dt, t) {
    drawHarbour(ctx, t);
    fireworks.draw(ctx);
    lanterns.draw(ctx, sky.w, sky.h, t);
  };

  sky.start();

  canvas.addEventListener('click', function (e) {
    var rect = canvas.getBoundingClientRect();
    burstAt(e.clientX - rect.left, e.clientY - rect.top, 1.1);
  });

  var fireBtn = document.querySelector('[data-firework]');
  if (fireBtn) {
    fireBtn.addEventListener('click', function () {
      fireworks.rocket(sky.w * (0.38 + Math.random() * 0.24), sky.w * (0.3 + Math.random() * 0.4), sky.h * (0.2 + Math.random() * 0.18), sky.w, sky.h);
      if (reduced) sky.render();
    });
  }

  if (input && countEl) {
    input.addEventListener('input', function () {
      countEl.textContent = input.value.length + ' / 52';
    });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = (input.value || '').trim().replace(/\s+/g, ' ');
      if (!text) {
        if (confirmEl) confirmEl.textContent = 'The lantern needs one line. Three words will do.';
        input.focus();
        return;
      }
      var line = text.slice(0, 52);
      release(line, 0);
      saved = readStore();
      saved.push(line);
      writeStore(saved);
      tally();
      if (confirmEl) confirmEl.textContent = 'Released: “' + line + '”. Look up.';
      input.value = '';
      if (countEl) countEl.textContent = '0 / 52';
      input.focus();
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', function () {
      var recent = saved.slice(-5);
      if (!recent.length) return;
      recent.forEach(function (wish, i) {
        release(wish, i * 0.5);
      });
      if (confirmEl) confirmEl.textContent = 'Five wishes from the kept pile are on their way up.';
    });
  }

  tally();

  if (saved.length) {
    window.setTimeout(function () {
      saved.slice(-3).forEach(function (wish, i) {
        release(wish, 0.4 + i * 0.6);
      });
    }, 1100);
  }

  window.addEventListener('resize', function () {
    if (reduced) sky.render();
    tally();
  });
})();
