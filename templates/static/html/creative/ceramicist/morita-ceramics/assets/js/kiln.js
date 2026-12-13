/* Morita Kiln & Ceramics — firing schedule timeline + kiln chamber view */
(function () {
  'use strict';
  var M = window.Morita;
  var STAGES = window.MORITA_STAGES;
  var wrap = document.querySelector('[data-stages]');
  if (!M || !STAGES || !wrap) return;

  function peak(str) {
    var m = str.match(/([\d\s]+)\s*°C/g);
    if (!m) return 20;
    var last = m[m.length - 1].replace('°C', '').replace(/\s/g, '');
    return parseInt(last, 10) || 20;
  }

  /* ---------------- markup ---------------- */
  wrap.innerHTML = STAGES.map(function (s, i) {
    return '' +
    '<div class="stage" data-open="false" data-i="' + i + '">' +
      '<button class="stage-head" type="button" aria-expanded="false" aria-controls="stage-body-' + i + '">' +
        '<span class="s-time">' + s.hours + ' h</span>' +
        '<span class="s-name">' + s.name + '</span>' +
        '<span class="s-temp">' + s.temp + '</span>' +
        '<span class="s-plus" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 11 11"><path d="M5.5 0v11M0 5.5h11" stroke="currentColor" stroke-width="1.3"/></svg></span>' +
      '</button>' +
      '<div class="stage-body" id="stage-body-' + i + '">' +
        '<div class="stage-inner">' +
          '<p>' + s.lead + '</p>' +
          '<div class="notes">' +
            s.notes.map(function (n) {
              return '<div><div class="k">' + n[0] + '</div><div>' + n[1] + '</div></div>';
            }).join('') +
            '<div><div class="k">Wood in</div><div>' + s.wood + '</div></div>' +
            '<div><div class="k">Stoke</div><div>' + s.stoke + '</div></div>' +
            '<div><div class="k">Cones</div><div>' + s.cone + '</div></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');

  var stageEls = Array.prototype.slice.call(wrap.querySelectorAll('.stage'));
  var kStage = document.querySelector('[data-k-stage]');
  var kTemp = document.querySelector('[data-k-temp]');
  var kAtmo = document.querySelector('[data-k-atmo]');

  var selected = 0;
  var targetHeat = 0, heat = 0;

  function openStage(el, open) {
    var body = el.querySelector('.stage-body');
    var head = el.querySelector('.stage-head');
    if (open) {
      el.dataset.open = 'true';
      head.setAttribute('aria-expanded', 'true');
      body.style.height = body.scrollHeight + 'px';
      body.addEventListener('transitionend', function done(ev) {
        if (ev.propertyName !== 'height') return;
        if (el.dataset.open === 'true') body.style.height = 'auto';
        body.removeEventListener('transitionend', done);
      });
    } else {
      body.style.height = body.scrollHeight + 'px';
      requestAnimationFrame(function () { body.style.height = '0px'; });
      el.dataset.open = 'false';
      head.setAttribute('aria-expanded', 'false');
    }
  }

  function select(i) {
    selected = i;
    var s = STAGES[i];
    stageEls.forEach(function (el, j) { el.classList.toggle('is-current', j === i); });
    if (kStage) kStage.textContent = s.short;
    if (kTemp) kTemp.innerHTML = s.temp;
    if (kAtmo) kAtmo.textContent = s.atmosphere;
    targetHeat = M.clamp((peak(s.temp) - 20) / 1280, 0, 1);
  }

  stageEls.forEach(function (el, i) {
    var head = el.querySelector('.stage-head');
    head.addEventListener('click', function () {
      var wasOpen = el.dataset.open === 'true';
      select(i);
      openStage(el, !wasOpen);
    });
  });

  /* ---------------- canvas ---------------- */
  var cv = document.querySelector('[data-kiln-canvas]');
  var boxEl = document.querySelector('.kiln-canvas-wrap');
  var size = null;
  var visible = true;
  var V = window.MoritaVessel;

  function geom(w, h) {
    return {
      xL: w * 0.095, xR: w * 0.885,
      floorL: h * 0.855, floorR: h * 0.745,
      springL: h * 0.52, springR: h * 0.57
    };
  }

  function floorAt(g, x) {
    var t = (x - g.xL) / (g.xR - g.xL);
    return M.lerp(g.floorL, g.floorR, M.clamp(t, 0, 1));
  }

  function chamber(ctx, g, w, h) {
    ctx.beginPath();
    ctx.moveTo(g.xL, g.floorL);
    ctx.lineTo(g.xL, g.springL);
    ctx.bezierCurveTo(w * 0.26, h * 0.19, w * 0.66, h * 0.19, g.xR, g.springR);
    ctx.lineTo(g.xR, g.floorR);
    ctx.closePath();
  }

  function fireColor(hv) {
    if (hv < 0.04) return '#0B0E16';
    var a = M.mix('#0B0E16', '#7C2A12', Math.min(1, hv * 2.1));
    return M.mix(a, '#F6CE97', Math.max(0, (hv - 0.5) / 0.5));
  }

  function ware(ctx, key, x, baseY, hgt, hot) {
    if (!V) return;
    var form = V.FORMS[key];
    if (!form) return;
    var S = hgt / form.h;
    ctx.save();
    V.silhouette(ctx, form, x, baseY, S, form.h);
    ctx.fillStyle = '#17130F';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,164,96,' + (0.10 + hot * 0.55) + ')';
    ctx.lineWidth = 1;
    ctx.stroke();
    var rimR = V.sampleProfile(form.profile, 1) * S;
    ctx.beginPath();
    ctx.ellipse(x, baseY - form.h * S, rimR * 0.9, rimR * 0.1, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(9,9,11,0.9)';
    ctx.fill();
    ctx.restore();
  }

  function draw(t) {
    if (!size) return;
    var ctx = size.ctx, w = size.w, h = size.h;
    var g = geom(w, h);
    var hv = heat;
    ctx.clearRect(0, 0, w, h);

    /* masonry mass */
    var bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#232D49');
    bg.addColorStop(1, '#1B2438');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    /* brick courses */
    ctx.strokeStyle = 'rgba(12,16,26,0.5)';
    ctx.lineWidth = 1;
    for (var cy = h * 0.08; cy < h; cy += h * 0.085) {
      ctx.beginPath();
      ctx.moveTo(0, Math.round(cy) + 0.5);
      ctx.lineTo(w, Math.round(cy) + 0.5);
      ctx.stroke();
    }

    /* flue */
    var flX = g.xR - w * 0.028;
    var flW = w * 0.075;
    ctx.fillStyle = '#0C1018';
    ctx.fillRect(flX, h * 0.045, flW, g.floorR - h * 0.045);
    var fg = ctx.createLinearGradient(0, h * 0.045, 0, g.floorR);
    fg.addColorStop(0, 'rgba(9,11,17,0.97)');
    fg.addColorStop(0.7, M.rgba(M.mix(fireColor(hv), '#0B0E16', 0.55), 0.75));
    fg.addColorStop(1, M.rgba(fireColor(hv), 0.7));
    ctx.fillStyle = fg;
    ctx.fillRect(flX + 2, h * 0.045, flW - 4, g.floorR - h * 0.045);

    /* chamber interior */
    ctx.save();
    chamber(ctx, g, w, h);
    ctx.clip();
    var inner = ctx.createLinearGradient(g.xL, 0, g.xR, 0);
    var near = M.mix('#3A1206', '#FFF0D2', hv);
    var mid = M.mix('#5A1A06', '#F09A4A', hv);
    var far = M.mix('#2A0C03', '#B8461A', hv);
    inner.addColorStop(0, near);
    inner.addColorStop(0.42, mid);
    inner.addColorStop(1, far);
    ctx.fillStyle = inner;
    ctx.fillRect(0, 0, w, h);

    /* firebox core */
    if (hv > 0.15) {
      var core = ctx.createRadialGradient(g.xL + w * 0.05, g.floorL - h * 0.02, 0, g.xL + w * 0.05, g.floorL - h * 0.02, w * 0.30);
      core.addColorStop(0, 'rgba(255,236,200,' + (0.55 * hv) + ')');
      core.addColorStop(0.5, 'rgba(255,170,90,' + (0.28 * hv) + ')');
      core.addColorStop(1, 'rgba(255,120,40,0)');
      ctx.fillStyle = core;
      ctx.fillRect(0, h * 0.35, w * 0.55, h * 0.55);
    }

    /* floor line */
    ctx.strokeStyle = 'rgba(10,12,18,0.75)';
    ctx.lineWidth = Math.max(2, h * 0.006);
    ctx.beginPath();
    ctx.moveTo(g.xL, g.floorL);
    ctx.lineTo(g.xR, g.floorR);
    ctx.stroke();

    /* shelves */
    [0.165, 0.335].forEach(function (f) {
      var y1 = g.floorL - h * f + h * 0.006, y2 = g.floorR - h * f + h * 0.006;
      ctx.beginPath();
      ctx.moveTo(w * 0.175, y1);
      ctx.lineTo(w * 0.815, y2);
      ctx.lineTo(w * 0.815, y2 + h * 0.012);
      ctx.lineTo(w * 0.175, y1 + h * 0.012);
      ctx.closePath();
      ctx.fillStyle = '#2E1B10';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,190,130,' + (0.18 + hv * 0.5) + ')';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(w * 0.175, y1);
      ctx.lineTo(w * 0.815, y2);
      ctx.stroke();
    });

    /* ware */
    var hot = hv;
    ware(ctx, 'chawan', w * 0.225, floorAt(g, w * 0.225), h * 0.10, hot);
    ware(ctx, 'tsubo', w * 0.355, floorAt(g, w * 0.355) - h * 0.004, h * 0.135, hot);
    ware(ctx, 'tokkuri', w * 0.50, floorAt(g, w * 0.50) - h * 0.012, h * 0.155, hot);
    ware(ctx, 'chawan', w * 0.64, floorAt(g, w * 0.64) - h * 0.018, h * 0.115, hot);
    ware(ctx, 'yunomi', w * 0.76, floorAt(g, w * 0.76) - h * 0.020, h * 0.10, hot);

    ware(ctx, 'chawan', w * 0.255, g.floorL - h * 0.163, h * 0.075, hot);
    ware(ctx, 'tokkuri', w * 0.395, floorAt(g, w * 0.395) - h * 0.168, h * 0.125, hot);
    ware(ctx, 'chawan', w * 0.545, floorAt(g, w * 0.545) - h * 0.168, h * 0.09, hot);
    ware(ctx, 'tsubo', w * 0.70, floorAt(g, w * 0.70) - h * 0.172, h * 0.12, hot);
    ware(ctx, 'chawan', w * 0.33, g.floorL - h * 0.338, h * 0.085, hot);
    ware(ctx, 'yunomi', w * 0.49, floorAt(g, w * 0.49) - h * 0.335, h * 0.08, hot);
    ware(ctx, 'tokkuri', w * 0.62, floorAt(g, w * 0.62) - h * 0.34, h * 0.10, hot);

    /* flames */
    if (hv > 0.03) {
      ctx.globalCompositeOperation = 'lighter';
      var phase = t * 0.0014;
      for (var f = 0; f < 4; f++) {
        var yBase = g.floorL - h * (0.02 + f * 0.05);
        var amp = h * (0.018 + f * 0.01);
        var alpha = hv * (0.20 - f * 0.035);
        ctx.beginPath();
        for (var i = 0; i <= 26; i++) {
          var u = i / 26;
          var fx = M.lerp(g.xL + w * 0.015, g.xR - w * 0.05, u);
          var fy = yBase - h * u * 0.03 - Math.sin(u * 5.5 + phase * (1.3 + f * 0.4) + f) * amp * u;
          if (i === 0) ctx.moveTo(fx, fy); else ctx.lineTo(fx, fy);
        }
        ctx.strokeStyle = 'rgba(255,152,74,' + alpha + ')';
        ctx.lineWidth = 2 + f * 0.8;
        ctx.stroke();
      }
      var fb = ctx.createRadialGradient(g.xL + w * 0.03, g.floorL - h * 0.06, 0, g.xL + w * 0.03, g.floorL - h * 0.06, w * 0.26);
      fb.addColorStop(0, 'rgba(255,186,110,' + (0.5 * hv) + ')');
      fb.addColorStop(1, 'rgba(255,120,40,0)');
      ctx.fillStyle = fb;
      ctx.fillRect(0, h * 0.25, w * 0.6, h * 0.7);
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.restore();

    /* refractory edge */
    ctx.save();
    chamber(ctx, g, w, h);
    ctx.strokeStyle = '#1B2438';
    ctx.lineWidth = Math.max(9, h * 0.022);
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.strokeStyle = 'rgba(10,12,20,0.85)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    /* stoke door at the firebox end */
    var dY = g.floorL;
    var dH = h * 0.105;
    ctx.beginPath();
    ctx.moveTo(g.xL - w * 0.075, dY);
    ctx.lineTo(g.xL - w * 0.075, dY - dH * 0.62);
    ctx.quadraticCurveTo(g.xL - w * 0.047, dY - dH * 1.12, g.xL - w * 0.014, dY - dH * 0.6);
    ctx.lineTo(g.xL - w * 0.014, dY);
    ctx.closePath();
    ctx.fillStyle = hv > 0.08 ? M.rgba(M.mix(fireColor(hv), '#FFB060', 0.35), 0.95) : '#0B0E16';
    ctx.fill();
    ctx.strokeStyle = 'rgba(16,20,30,0.9)';
    ctx.lineWidth = 2;
    ctx.stroke();

    /* heat halo */
    var halo = ctx.createRadialGradient(g.xL + w * 0.1, g.floorL - h * 0.1, 0, g.xL + w * 0.1, g.floorL - h * 0.1, w * 0.85);
    halo.addColorStop(0, 'rgba(234,88,12,' + (0.12 * hv) + ')');
    halo.addColorStop(1, 'rgba(234,88,12,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);
  }

  function loop(t) {
    heat += (targetHeat - heat) * 0.08;
    if (Math.abs(targetHeat - heat) < 0.002) heat = targetHeat;
    draw(t);
    if (visible && !M.reduced) raf = requestAnimationFrame(loop);
  }

  var raf = 0;
  function restart() {
    if (M.reduced) { heat = targetHeat; draw(0); return; }
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  if (cv && boxEl) {
    M.watchSize(boxEl, function (w, h) {
      size = M.fitCanvas(cv, w, h);
      draw(performance.now());
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) restart();
      }, { rootMargin: '80px' });
      io.observe(boxEl);
    }
    restart();
  }

  select(0);
  openStage(stageEls[0], true);
  stageEls[0].classList.add('is-current');
})();
