/* Morita Kiln & Ceramics — procedural vessel drawing (canvas 2D) */
(function () {
  'use strict';

  var GLAZES = window.MORITA_GLAZES || {};

  var FORMS = {
    chawan: {
      label: 'Chawan, tea bowl', h: 0.60,
      profile: [[0, 0.20], [0.06, 0.245], [0.18, 0.315], [0.45, 0.435], [0.72, 0.50], [0.9, 0.525], [1, 0.508]],
      open: true, foot: 0.72
    },
    yunomi: {
      label: 'Yunomi, tea cup', h: 0.74,
      profile: [[0, 0.275], [0.1, 0.30], [0.5, 0.345], [0.85, 0.365], [1, 0.35]],
      open: true, foot: 0.82
    },
    guinomi: {
      label: 'Guinomi, sake cup', h: 0.44,
      profile: [[0, 0.24], [0.1, 0.28], [0.45, 0.34], [0.8, 0.375], [1, 0.36]],
      open: true, foot: 0.80
    },
    tokkuri: {
      label: 'Tokkuri, sake bottle', h: 1.06,
      profile: [[0, 0.255], [0.08, 0.30], [0.26, 0.365], [0.42, 0.315], [0.55, 0.205], [0.7, 0.135], [0.9, 0.128], [1, 0.15]],
      open: true, foot: 0.78
    },
    tsubo: {
      label: 'Tsubo, jar', h: 0.88,
      profile: [[0, 0.235], [0.1, 0.30], [0.34, 0.425], [0.58, 0.445], [0.78, 0.355], [0.9, 0.29], [1, 0.30]],
      open: true, foot: 0.74
    },
    hanaire: {
      label: 'Hanaire, flower vase', h: 1.06,
      profile: [[0, 0.15], [0.07, 0.175], [0.34, 0.222], [0.6, 0.242], [0.84, 0.222], [0.93, 0.183], [1, 0.196]],
      open: true, foot: 0.9
    },
    mizusashi: {
      label: 'Mizusashi, water jar', h: 0.80,
      profile: [[0, 0.30], [0.09, 0.345], [0.4, 0.44], [0.72, 0.43], [0.9, 0.36], [1, 0.345]],
      open: true, foot: 0.76
    },
    plate: {
      label: 'Plate', h: 0.235,
      profile: [[0, 0.22], [0.18, 0.38], [0.5, 0.495], [0.8, 0.535], [1, 0.52]],
      open: true, foot: 0.66
    }
  };

  function sampleProfile(pts, t) {
    var n = pts.length;
    var i = 0;
    while (i < n - 2 && t > pts[i + 1][0]) i++;
    var p1 = pts[i], p2 = pts[i + 1] || pts[i];
    var p0 = pts[i - 1] || p1;
    var p3 = pts[i + 2] || p2;
    var dt = p2[0] - p1[0];
    if (dt <= 0) return p1[1];
    var u = Math.min(1, Math.max(0, (t - p1[0]) / dt));
    var m1 = ((p2[1] - p0[1]) / ((p2[0] - p0[0]) || 1)) * dt;
    var m2 = ((p3[1] - p1[1]) / ((p3[0] - p1[0]) || 1)) * dt;
    var u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * p1[1] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * p2[1] + (u3 - u2) * m2;
  }

  function hexA(hex, a) {
    if (!hex) return 'rgba(0,0,0,' + a + ')';
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return 'rgba(' + parseInt(h.slice(0, 2), 16) + ',' + parseInt(h.slice(2, 4), 16) + ',' + parseInt(h.slice(4, 6), 16) + ',' + a + ')';
  }

  function silhouette(ctx, form, cx, baseT, S, hU) {
    var prof = form.profile;
    var N = 56;
    var i, t, r;
    ctx.beginPath();
    for (i = 0; i <= N; i++) {
      t = i / N;
      r = sampleProfile(prof, t) * S;
      if (i === 0) ctx.moveTo(cx - r, baseT); else ctx.lineTo(cx - r, baseT - t * hU * S);
    }
    var rimR = sampleProfile(prof, 1) * S;
    var rimY = baseT - hU * S;
    ctx.quadraticCurveTo(cx, rimY - rimR * 0.34, cx + rimR, rimY);
    for (i = N; i >= 0; i--) {
      t = i / N;
      r = sampleProfile(prof, t) * S;
      ctx.lineTo(cx + r, baseT - t * hU * S);
    }
    ctx.quadraticCurveTo(cx, baseT + rimR * 0.16, cx - sampleProfile(prof, 0) * S, baseT);
    ctx.closePath();
  }

  /**
   * Draw a vessel.
   * opts: { form (key|obj), glaze (key|obj), raw, seed, pad, noShadow, rimY }
   */
  function draw(ctx, w, h, opts) {
    opts = opts || {};
    var form = typeof opts.form === 'string' ? FORMS[opts.form] : (opts.form || FORMS.chawan);
    var glaze = typeof opts.glaze === 'string' ? GLAZES[opts.glaze] : (opts.glaze || GLAZES.celadon);
    if (!form || !glaze) return;
    var raw = !!opts.raw;
    var seed = opts.seed == null ? glaze.seed || 7 : opts.seed;
    var pad = opts.pad == null ? 0.07 : opts.pad;

    var prof = form.profile;
    var maxR = 0;
    for (var k = 0; k < prof.length; k++) maxR = Math.max(maxR, prof[k][1]);
    var hU = form.h;
    var S = Math.min((w * (1 - pad * 2)) / (2 * maxR), (h * (1 - pad * 2)) / hU);
    var cx = w / 2;
    var baseT = h / 2 + (hU * S) / 2;

    if (opts.clear !== false) ctx.clearRect(0, 0, w, h);

    /* shadow */
    if (!opts.noShadow) {
      var sy = baseT + S * 0.02;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, sy, maxR * S * 1.5, maxR * S * 0.20, 0, 0, Math.PI * 2);
      var gr = ctx.createRadialGradient(cx, sy, 0, cx, sy, maxR * S * 1.5);
      gr.addColorStop(0, 'rgba(16,21,34,0.18)');
      gr.addColorStop(0.6, 'rgba(16,21,34,0.05)');
      gr.addColorStop(1, 'rgba(16,21,34,0)');
      ctx.fillStyle = gr;
      ctx.fill();
      ctx.restore();
    }

    /* body + glaze, clipped to silhouette */
    ctx.save();
    silhouette(ctx, form, cx, baseT, S, hU);
    ctx.clip();

    var left = cx - maxR * S * 1.3, wide = maxR * S * 2.6;
    var top = baseT - hU * S * 1.35, tall = hU * S * 1.5 + S * 0.3;

    var bodyTop = raw ? '#D2DCD5' : '#544E43';
    var bodyBot = raw ? '#B2C0B9' : '#38332B';
    var bg = ctx.createLinearGradient(cx - maxR * S, 0, cx + maxR * S, 0);
    bg.addColorStop(0, bodyBot);
    bg.addColorStop(0.26, bodyTop);
    bg.addColorStop(0.64, bodyTop);
    bg.addColorStop(1, bodyBot);
    ctx.fillStyle = bg;
    ctx.fillRect(left, top, wide, tall);

    if (raw) {
      ctx.strokeStyle = 'rgba(16,21,34,0.075)';
      ctx.lineWidth = Math.max(0.6, S * 0.004);
      for (var ri = 1; ri < 15; ri++) {
        var ty = baseT - (ri / 15) * (hU * S);
        var rr = sampleProfile(prof, 1 - ri / 15) * S;
        if (rr < 1) continue;
        ctx.beginPath();
        ctx.ellipse(cx, ty, rr, rr * 0.12, 0, 0, Math.PI);
        ctx.stroke();
      }
      /* clay sheen */
      var cg = ctx.createLinearGradient(cx - maxR * S, 0, cx + maxR * S, 0);
      cg.addColorStop(0, 'rgba(255,255,255,0)');
      cg.addColorStop(0.3, 'rgba(255,255,255,0.30)');
      cg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = cg;
      ctx.fillRect(left, top, wide, tall);
    } else {
      var lg = ctx.createLinearGradient(0, baseT - hU * S * 1.02, 0, baseT);
      lg.addColorStop(0, glaze.light);
      lg.addColorStop(0.32, glaze.mid);
      lg.addColorStop(0.76, glaze.mid);
      lg.addColorStop(1, glaze.dark);
      ctx.fillStyle = lg;
      ctx.fillRect(left, top, wide, tall);

      /* flame bands */
      var nBands = 4;
      for (var b = 0; b < nBands; b++) {
        var yy = baseT - (b + 0.5) * (hU * S) / nBands;
        var bh = (hU * S) / nBands * 0.7;
        var gb = ctx.createLinearGradient(0, yy - bh / 2, 0, yy + bh / 2);
        var tone = (b + seed) % 2 === 0 ? glaze.light : glaze.dark;
        gb.addColorStop(0, 'rgba(255,255,255,0)');
        gb.addColorStop(0.5, hexA(tone, 0.09));
        gb.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = gb;
        ctx.fillRect(left, yy - bh / 2, wide, bh);
      }

      /* sheen */
      var sg = ctx.createLinearGradient(cx - maxR * S, 0, cx + maxR * S * 0.3, 0);
      sg.addColorStop(0, 'rgba(255,255,255,0)');
      sg.addColorStop(0.36, 'rgba(255,255,255,0.22)');
      sg.addColorStop(0.58, 'rgba(255,255,255,0.04)');
      sg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(cx - maxR * S, baseT - hU * S, maxR * S * 1.4, hU * S);

      /* pooling above the foot */
      var poolH = (glaze.pool == null ? 0.18 : glaze.pool) * hU * S;
      ctx.beginPath();
      ctx.moveTo(left, baseT + S * 0.08);
      for (var px = -1.3; px <= 1.3; px += 0.012) {
        var wave = Math.sin(px * 3.4 + seed) * 0.16 + Math.sin(px * 8.1 + seed * 2.3) * 0.05;
        ctx.lineTo(cx + px * maxR * S, baseT - poolH * (0.74 + wave));
      }
      ctx.lineTo(cx + maxR * S * 1.3, baseT + S * 0.08);
      ctx.closePath();
      var pgr = ctx.createLinearGradient(0, baseT - poolH * 1.1, 0, baseT + S * 0.05);
      pgr.addColorStop(0, hexA(glaze.dark, 0.05));
      pgr.addColorStop(0.45, hexA(glaze.dark, 0.34));
      pgr.addColorStop(1, hexA(glaze.dark, 0.62));
      ctx.fillStyle = pgr;
      ctx.fill();
      /* wet edge of the pool */
      ctx.beginPath();
      for (var pw = -1.3; pw <= 1.3; pw += 0.012) {
        var wv = Math.sin(pw * 3.4 + seed) * 0.16 + Math.sin(pw * 8.1 + seed * 2.3) * 0.05;
        var py2 = baseT - poolH * (0.74 + wv);
        if (pw === -1.3) ctx.moveTo(cx + pw * maxR * S, py2);
        else ctx.lineTo(cx + pw * maxR * S, py2);
      }
      ctx.strokeStyle = hexA(glaze.rim || glaze.light, 0.20);
      ctx.lineWidth = Math.max(1, S * 0.008);
      ctx.stroke();

      /* drips from the rim */
      var dripN = glaze.drips == null ? 3 : glaze.drips;
      var dripLen = (glaze.drip == null ? 0.4 : glaze.drip) * hU * S;
      for (var d = 0; d < dripN; d++) {
        var fx = ((d + 0.5) / dripN) + (Math.sin(seed + d * 2.1) * 0.05);
        var dr = sampleProfile(prof, 0.9) * S;
        var dx = cx + (fx * 2 - 1) * dr;
        var len = dripLen * (0.5 + 0.5 * Math.abs(Math.sin(seed * 3 + d * 1.7)));
        var wdt = Math.max(1, S * 0.013);
        var t0 = baseT - hU * S * 0.93;
        var dg = ctx.createLinearGradient(0, t0, 0, t0 + len);
        dg.addColorStop(0, hexA(glaze.dark, 0.72));
        dg.addColorStop(0.6, hexA(glaze.dark, 0.5));
        dg.addColorStop(1, hexA(glaze.dark, 0.05));
        ctx.fillStyle = dg;
        ctx.beginPath();
        ctx.moveTo(dx - wdt, t0);
        ctx.bezierCurveTo(dx - wdt * 0.7, t0 + len * 0.45, dx - wdt * 1.15, t0 + len * 0.82, dx, t0 + len);
        ctx.bezierCurveTo(dx + wdt * 1.15, t0 + len * 0.82, dx + wdt * 0.7, t0 + len * 0.45, dx + wdt, t0);
        ctx.closePath();
        ctx.fill();
      }
    }

    /* right side shadow */
    var sh = ctx.createLinearGradient(cx - maxR * S * 0.15, 0, cx + maxR * S, 0);
    sh.addColorStop(0, 'rgba(16,21,34,0)');
    sh.addColorStop(1, 'rgba(16,21,34,0.36)');
    ctx.fillStyle = sh;
    ctx.fillRect(cx - maxR * S * 0.15, top, maxR * S * 1.5, tall);

    /* unglazed foot */
    if (!raw && form.foot) {
      var footR = sampleProfile(prof, 0.02) * S;
      ctx.fillStyle = 'rgba(64,58,49,0.95)';
      ctx.beginPath();
      ctx.ellipse(cx, baseT - S * 0.006, footR * form.foot, footR * form.foot * 0.15, 0, 0, Math.PI);
      ctx.fill();
    }
    ctx.restore();

    /* rim ring + open mouth */
    var rimR2 = sampleProfile(prof, 1) * S;
    var rimY2 = baseT - hU * S;
    if (form.open !== false) {
      ctx.beginPath();
      ctx.ellipse(cx, rimY2, rimR2 * 0.97, rimR2 * 0.155, 0, 0, Math.PI * 2);
      var mg = ctx.createLinearGradient(0, rimY2 - rimR2 * 0.16, 0, rimY2 + rimR2 * 0.16);
      mg.addColorStop(0, raw ? '#9FAFA8' : hexA(glaze.dark, 0.95));
      mg.addColorStop(1, raw ? '#8C9C95' : hexA(glaze.dark, 0.5));
      ctx.fillStyle = mg;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.ellipse(cx, rimY2, rimR2, rimR2 * 0.16, 0, 0, Math.PI * 2);
    ctx.strokeStyle = raw ? 'rgba(16,21,34,0.24)' : hexA(glaze.rim || glaze.light, 0.8);
    ctx.lineWidth = Math.max(0.9, S * 0.007);
    ctx.stroke();
  }

  window.MoritaVessel = { FORMS: FORMS, draw: draw, sampleProfile: sampleProfile, hexA: hexA, silhouette: silhouette };
})();
