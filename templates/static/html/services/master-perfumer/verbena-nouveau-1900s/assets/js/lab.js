/* ==========================================================================
   MAISON VERBENA — lab.js
   L'Alambic interactif : Canvas 2D copper still, charge / macération / steam
   temperature, 4 light presets, distillation run + journal.
   ========================================================================== */
(function () {
  'use strict';

  var LIGHTS = {
    aurore: { name: 'Aurore', caption: "Lumière rose d'aube — lecture des notes de tête", bg1: '#35192a', bg2: '#0a1612', glow: '#E8609A', accent: '#F0A6C4', steam: '#F8DCE8', flame: '#FFB36B', brick1: '#4a2430', brick2: '#1c0f16', c: ['#5c2c22', '#c0705a', '#f5bfa8', '#7a3c30'] },
    verriere: { name: 'Verrière', caption: 'Jour diffus sous verrière — distillation de référence', bg1: '#122b21', bg2: '#060f0c', glow: '#D49B38', accent: '#E8C57C', steam: '#EAF2EA', flame: '#FFA83C', brick1: '#3f2c1c', brick2: '#1a110b', c: ['#6b3616', '#d08040', '#ffd39c', '#8a451d'] },
    bougie: { name: 'Bougie', caption: 'Bougie de cire — macération hivernale', bg1: '#301c0b', bg2: '#0b0f0c', glow: '#F5A93B', accent: '#F5C173', steam: '#FFE2B8', flame: '#FF9A36', brick1: '#4a2a15', brick2: '#1e120a', c: ['#6a3412', '#d68536', '#ffd08a', '#8a4218'] },
    crepuscule: { name: 'Crépuscule', caption: 'Crépuscule ambré — lecture des notes de fond', bg1: '#20163a', bg2: '#08110f', glow: '#A78BFA', accent: '#C9B4FA', steam: '#DDCFF5', flame: '#FF9E62', brick1: '#32244a', brick2: '#130e20', c: ['#502818', '#a95c3e', '#eba478', '#6c361e'] }
  };

  var CHARGES = {
    iris: { name: 'Iris Pallida', optimal: [96, 106], macIdeal: 18, yieldBase: 0.14, note: 'Violette poudrée', hue: '#9b7ac7' },
    jasmin: { name: 'Jasmin', optimal: [92, 102], macIdeal: 12, yieldBase: 0.32, note: 'Jasmin indolé', hue: '#e6dfb8' },
    rose: { name: 'Rose Centifolia', optimal: [86, 96], macIdeal: 8, yieldBase: 0.10, note: 'Rose miel', hue: '#e79aaa' },
    lavande: { name: 'Lavande Fine', optimal: [100, 110], macIdeal: 14, yieldBase: 0.48, note: 'Lavande foin', hue: '#8ea7dc' }
  };

  var W = 900, H = 740, DURATION = 6500;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var state = {
    charge: 'lavande', macera: 14, temp: 104, light: 'verriere',
    running: false, progress: 0, runStart: 0, journal: 0
  };

  var canvas, ctx, stageEl, rafId = null;
  var el = {};

  /* ---------- helpers ---------- */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function fmt(v, d) { return v.toFixed(d).replace('.', ','); }
  function hexA(hex, a) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /* ---------- calculations ---------- */
  function factors() {
    var c = CHARGES[state.charge];
    var mid = (c.optimal[0] + c.optimal[1]) / 2;
    var voltF = clamp(1 - Math.abs(state.temp - mid) / 30, 0.25, 1);
    var macF = clamp(1 - Math.abs(state.macera - c.macIdeal) / (c.macIdeal + 8), 0.2, 1);
    return { c: c, voltF: voltF, macF: macF };
  }
  function compute() {
    var f = factors(), c = f.c;
    var yieldPct = c.yieldBase * f.voltF * f.macF;
    var debit = Math.round((state.temp - 55) * 1.9 * (0.6 + 0.4 * f.macF));
    var phase = state.temp < 80 ? 'Macération tiède' : state.temp < 100 ? 'Hydrodistillation douce' : state.temp <= 115 ? 'Entraînement vapeur' : 'Feu trop vif';
    var note = state.temp < 92 ? 'Tête — fleur vive' : state.temp <= 112 ? c.note : 'Fond — résine brûlée';
    return { yieldPct: yieldPct, debit: debit, phase: phase, note: note, voltF: f.voltF, macF: f.macF, c: c };
  }
  function qualityFor() {
    var m = compute();
    if (state.temp > 118) return { label: 'Brûlée', cls: 'grade--brulee', alert: true };
    if (m.voltF > 0.86 && m.macF > 0.86) return { label: 'Première', cls: 'grade--premiere', alert: false };
    if (m.voltF > 0.58 && m.macF > 0.5) return { label: 'Fleur', cls: 'grade--fleur', alert: false };
    return { label: 'Seconde', cls: 'grade--seconde', alert: false };
  }

  /* ---------- canvas scene ---------- */
  function resize() {
    if (!canvas) return;
    var rect = stageEl.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cw = Math.max(1, Math.round(rect.width * dpr));
    var ch = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    draw(reduce ? 0.6 : performance.now() / 1000);
  }

  function potPath() {
    ctx.beginPath();
    ctx.moveTo(316, 356);
    ctx.bezierCurveTo(298, 400, 238, 432, 250, 512);
    ctx.bezierCurveTo(258, 566, 300, 590, 350, 590);
    ctx.bezierCurveTo(400, 590, 442, 566, 450, 512);
    ctx.bezierCurveTo(462, 432, 402, 400, 384, 356);
    ctx.closePath();
  }
  function mouthPath() {
    ctx.beginPath();
    ctx.moveTo(288, 712); ctx.lineTo(288, 658);
    ctx.bezierCurveTo(288, 612, 412, 612, 412, 658);
    ctx.lineTo(412, 712); ctx.closePath();
  }
  function flaskPath() {
    ctx.beginPath();
    ctx.moveTo(758, 470); ctx.lineTo(758, 516);
    ctx.bezierCurveTo(716, 536, 700, 574, 714, 608);
    ctx.bezierCurveTo(724, 636, 752, 648, 780, 648);
    ctx.bezierCurveTo(808, 648, 836, 636, 846, 608);
    ctx.bezierCurveTo(860, 574, 844, 536, 802, 516);
    ctx.lineTo(802, 470);
    ctx.closePath();
  }
  function softShadow(cx, cy, rx, ry, a) {
    ctx.save();
    ctx.translate(cx, cy); ctx.scale(1, ry / rx);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, 'rgba(0,0,0,' + a + ')'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function draw(t) {
    if (!ctx) return;
    var L = LIGHTS[state.light], C = CHARGES[state.charge];
    var heat = clamp((state.temp - 60) / 70, 0, 1);
    var run = state.running ? 1 : 0;
    var prog = state.progress;

    ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    ctx.clearRect(0, 0, W, H);
    /* on narrow stages scale the still down so it clears the caption overlay */
    if (canvas.clientWidth > 0 && canvas.clientWidth < 520) {
      ctx.translate(W * 0.5, 8); ctx.scale(0.76, 0.76); ctx.translate(-W * 0.5, 0);
    }
    /* lift the whole still clear of the caption bar at the bottom of the stage */
    ctx.translate(0, -44);

    /* halo */
    var bg = ctx.createRadialGradient(300, 150, 20, 300, 150, 580);
    bg.addColorStop(0, hexA(L.glow, 0.2));
    bg.addColorStop(0.5, hexA(L.glow, 0.06));
    bg.addColorStop(1, hexA(L.glow, 0));
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    /* art-nouveau arcs */
    ctx.save();
    ctx.strokeStyle = hexA(L.accent, 0.16); ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(450, 770, 640, Math.PI * 1.14, Math.PI * 1.86); ctx.stroke();
    ctx.beginPath(); ctx.arc(450, 770, 594, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
    ctx.strokeStyle = hexA(L.accent, 0.1);
    ctx.beginPath(); ctx.arc(450, 770, 690, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke();
    ctx.restore();

    /* shelf & shadows */
    var shelf = ctx.createLinearGradient(0, 686, 0, 760);
    shelf.addColorStop(0, 'rgba(0,0,0,0)'); shelf.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = shelf; ctx.fillRect(0, 686, W, 170);
    softShadow(350, 714, 220, 20, 0.55);
    softShadow(780, 650, 108, 15, 0.45);
    softShadow(636, 690, 62, 10, 0.3);

    /* ---- furnace ---- */
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(170, 712); ctx.lineTo(170, 632);
    ctx.quadraticCurveTo(170, 586, 218, 586);
    ctx.lineTo(482, 586);
    ctx.quadraticCurveTo(530, 586, 530, 632);
    ctx.lineTo(530, 712); ctx.closePath();
    var fg = ctx.createLinearGradient(170, 586, 530, 712);
    fg.addColorStop(0, hexA(L.brick1, 1)); fg.addColorStop(1, hexA(L.brick2, 1));
    ctx.fillStyle = fg; ctx.fill();
    ctx.strokeStyle = hexA(L.accent, 0.3); ctx.lineWidth = 1.4; ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 1.4;
    for (var by = 612; by < 712; by += 20) { ctx.beginPath(); ctx.moveTo(176, by); ctx.lineTo(524, by); ctx.stroke(); }
    for (var r = 0; r < 5; r++) {
      var yy = 612 + r * 20;
      for (var bx = 200 + (r % 2) * 30; bx < 520; bx += 60) {
        ctx.beginPath(); ctx.moveTo(bx, yy); ctx.lineTo(bx, Math.min(yy + 20, 712)); ctx.stroke();
      }
    }
    mouthPath();
    ctx.fillStyle = '#0b0604'; ctx.fill();
    ctx.strokeStyle = hexA(L.accent, 0.5); ctx.lineWidth = 2.2; ctx.stroke();
    /* inner glow */
    if (heat > 0.05) {
      ctx.save(); mouthPath(); ctx.clip();
      var gl = ctx.createRadialGradient(350, 706, 8, 350, 690, 120);
      gl.addColorStop(0, hexA(L.flame, 0.6 * heat + 0.16 * run));
      gl.addColorStop(1, hexA(L.flame, 0));
      ctx.fillStyle = gl; ctx.fillRect(288, 612, 124, 100);
      /* flames */
      var strength = clamp((state.temp - 72) / 50, 0, 1) * (state.running ? 1 : 0.72);
      if (strength > 0.02) {
        for (var i = 0; i < 5; i++) {
          var fx = 305 + i * 22;
          var fh = (24 + 42 * strength) * (0.72 + 0.28 * Math.sin(t * 7 + i * 1.7));
          var sway = Math.sin(t * 5 + i * 2.1) * 8 * strength;
          ctx.beginPath();
          ctx.moveTo(fx - 10, 713);
          ctx.quadraticCurveTo(fx - 14, 713 - fh * 0.55, fx + sway, 713 - fh);
          ctx.quadraticCurveTo(fx + 14, 713 - fh * 0.5, fx + 10, 713);
          ctx.closePath();
          var fl = ctx.createLinearGradient(0, 713, 0, 713 - fh);
          fl.addColorStop(0, hexA('#ff8a2a', 0.88 * strength));
          fl.addColorStop(0.55, hexA(L.flame, 0.72 * strength));
          fl.addColorStop(1, hexA('#ffe9b0', 0.18 * strength));
          ctx.fillStyle = fl; ctx.fill();
        }
      }
      ctx.restore();
    }
    ctx.restore();

    /* ---- condenser tank (behind swan neck) ---- */
    ctx.save();
    rr(588, 296, 96, 268, 16);
    var tg = ctx.createLinearGradient(588, 296, 684, 564);
    tg.addColorStop(0, 'rgba(24,58,68,.94)'); tg.addColorStop(1, 'rgba(8,26,30,.94)');
    ctx.fillStyle = tg; ctx.fill();
    ctx.strokeStyle = hexA(L.accent, 0.6); ctx.lineWidth = 2.6; ctx.stroke();
    ctx.save(); rr(588, 296, 96, 268, 16); ctx.clip();
    ctx.fillStyle = 'rgba(80,160,170,.16)'; ctx.fillRect(588, 332, 96, 236);
    ctx.beginPath();
    var xa = 610, xb = 662, y0 = 318, step = 28;
    ctx.moveTo(636, 292); ctx.lineTo(636, y0); ctx.lineTo(xa, y0);
    var yy2 = y0, dir = 1;
    for (var k = 0; k < 8; k++) {
      var nx = dir > 0 ? xb : xa;
      var bulge = dir > 0 ? 24 : -24;
      ctx.bezierCurveTo((xa + xb) / 2 + bulge, yy2 + 4, (xa + xb) / 2 + bulge, yy2 + step - 4, nx, yy2 + step);
      yy2 += step; dir = -dir;
    }
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(15,8,4,.6)'; ctx.lineWidth = 11; ctx.stroke();
    ctx.strokeStyle = L.c[2]; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = hexA('#ffffff', 0.3); ctx.lineWidth = 1.6; ctx.stroke();
    ctx.restore();
    ctx.fillStyle = L.c[1]; rr(578, 288, 116, 12, 6); ctx.fill();
    rr(578, 558, 116, 12, 6); ctx.fill();
    ctx.restore();

    /* ---- cucurbit pot ---- */
    potPath();
    var pg = ctx.createLinearGradient(240, 470, 460, 470);
    pg.addColorStop(0, L.c[0]); pg.addColorStop(0.28, L.c[1]); pg.addColorStop(0.5, L.c[2]); pg.addColorStop(0.74, L.c[1]); pg.addColorStop(1, L.c[3]);
    ctx.fillStyle = pg; ctx.fill();
    ctx.strokeStyle = 'rgba(20,10,5,.55)'; ctx.lineWidth = 2.2; ctx.stroke();

    ctx.save();
    potPath(); ctx.clip();
    /* copper shine */
    ctx.strokeStyle = 'rgba(255,236,200,.34)'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(300, 432); ctx.quadraticCurveTo(280, 472, 288, 522); ctx.stroke();
    /* liquid */
    var level = 528 - prog * 84;
    ctx.fillStyle = hexA(C.hue, 0.5);
    ctx.fillRect(228, level, 244, 600 - level);
    ctx.fillStyle = hexA('#ffffff', 0.18);
    ctx.beginPath(); ctx.ellipse(350, level, 78, 8, 0, 0, Math.PI * 2); ctx.fill();
    /* bubbles */
    if (heat > 0.22) {
      ctx.fillStyle = 'rgba(255,255,255,.52)';
      var span = Math.max(590 - level, 10);
      for (var b = 0; b < 13; b++) {
        var sp = 14 + heat * 42 + (b % 3) * 8;
        var bY = 590 - ((t * sp + b * 47) % span);
        var bX = 298 + ((b * 37) % 104) + Math.sin(t * 2 + b) * 4;
        var bR = 2 + (b % 3);
        ctx.beginPath(); ctx.arc(bX, bY, bR, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();

    /* rim */
    ctx.beginPath(); ctx.ellipse(350, 356, 38, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = L.c[2]; ctx.fill();
    ctx.strokeStyle = 'rgba(20,10,5,.5)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(350, 357, 29, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = hexA(C.hue, 0.4); ctx.fill();
    /* belly band */
    ctx.beginPath(); ctx.moveTo(252, 502); ctx.bezierCurveTo(300, 520, 400, 520, 448, 502);
    ctx.strokeStyle = 'rgba(30,15,8,.4)'; ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(252, 500); ctx.bezierCurveTo(300, 518, 400, 518, 448, 500);
    ctx.strokeStyle = 'rgba(255,220,170,.3)'; ctx.lineWidth = 2; ctx.stroke();

    /* ---- still head + swan neck ---- */
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(315, 356);
    ctx.bezierCurveTo(304, 320, 326, 298, 350, 298);
    ctx.bezierCurveTo(374, 298, 396, 320, 385, 356);
    ctx.closePath();
    var hg = ctx.createLinearGradient(310, 298, 390, 356);
    hg.addColorStop(0, L.c[1]); hg.addColorStop(0.45, L.c[2]); hg.addColorStop(1, L.c[3]);
    ctx.fillStyle = hg; ctx.fill();
    ctx.strokeStyle = 'rgba(20,10,5,.5)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(350, 290, 12, 0, Math.PI * 2); ctx.fillStyle = L.c[2]; ctx.fill(); ctx.stroke();

    var ng = ctx.createLinearGradient(380, 280, 616, 320);
    ng.addColorStop(0, L.c[1]); ng.addColorStop(0.4, L.c[2]); ng.addColorStop(1, L.c[1]);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(380, 330); ctx.bezierCurveTo(432, 286, 520, 276, 618, 300);
    ctx.strokeStyle = 'rgba(20,10,5,.55)'; ctx.lineWidth = 30; ctx.stroke();
    ctx.strokeStyle = ng; ctx.lineWidth = 24; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(384, 322); ctx.bezierCurveTo(432, 278, 520, 268, 614, 292);
    ctx.strokeStyle = 'rgba(255,240,210,.4)'; ctx.lineWidth = 4; ctx.stroke();
    ctx.restore();

    /* ---- essencier (Florentine vase) ---- */
    ctx.save();
    /* feed pipe */
    ctx.beginPath(); ctx.moveTo(636, 564); ctx.bezierCurveTo(658, 612, 722, 592, 778, 498);
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(20,10,5,.55)'; ctx.lineWidth = 14; ctx.stroke();
    ctx.strokeStyle = L.c[2]; ctx.lineWidth = 8; ctx.stroke();
    /* glass */
    flaskPath();
    ctx.fillStyle = 'rgba(241,245,242,.1)'; ctx.fill();
    ctx.strokeStyle = 'rgba(241,245,242,.58)'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.save(); flaskPath(); ctx.clip();
    var fl = 640 - prog * 98;
    ctx.fillStyle = hexA('#cfd9e8', 0.34); ctx.fillRect(700, fl, 172, 664 - fl);
    if (prog > 0.02) {
      var oilH = 4 + prog * 15;
      ctx.fillStyle = hexA(L.glow, 0.85); ctx.fillRect(700, fl, 172, oilH);
      ctx.fillStyle = 'rgba(255,245,220,.55)'; ctx.fillRect(700, fl, 172, 1.6);
    }
    ctx.strokeStyle = 'rgba(255,255,255,.32)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(736, 560); ctx.quadraticCurveTo(724, 588, 732, 612); ctx.stroke();
    ctx.restore();
    /* stopper + spout */
    ctx.beginPath(); ctx.ellipse(780, 468, 23, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = L.c[1]; ctx.fill(); ctx.strokeStyle = 'rgba(20,10,5,.5)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(780, 455, 7, 0, Math.PI * 2); ctx.fillStyle = L.c[2]; ctx.fill();
    ctx.beginPath(); ctx.moveTo(846, 588); ctx.lineTo(874, 576);
    ctx.strokeStyle = 'rgba(241,245,242,.55)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.stroke();
    /* droplets */
    if (run) {
      for (var d = 0; d < 3; d++) {
        var ph = ((t * 0.9 + d / 3) % 1);
        var cx = (1 - ph) * (1 - ph) * 636 + 2 * (1 - ph) * ph * 716 + ph * ph * 780;
        var cy = (1 - ph) * (1 - ph) * 566 + 2 * (1 - ph) * ph * 612 + ph * ph * 478;
        ctx.beginPath(); ctx.arc(cx, cy, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = hexA(L.glow, 0.92 * (1 - ph * 0.35)); ctx.fill();
      }
    }
    ctx.restore();

    /* ---- steam wisps ---- */
    var amt = clamp((state.temp - 68) / 55, 0, 1) * 0.5 + (state.running ? 0.45 : 0);
    if (amt > 0.03) {
      ctx.save(); ctx.lineCap = 'round';
      for (var s = 0; s < 4; s++) {
        var sx = 392 + s * 12, sy = 290 - (s % 2) * 6;
        var wob = Math.sin(t * 0.9 + s * 1.3) * 14;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.bezierCurveTo(sx + 22 + wob, sy - 40, sx - 16 + wob, sy - 84, sx + 14 + wob * 1.5, sy - 128);
        ctx.strokeStyle = hexA(L.steam, 0.16 * amt + (s % 2) * 0.02);
        ctx.lineWidth = 12 - s * 2; ctx.stroke();
      }
      var wob2 = Math.sin(t * 0.8) * 10;
      ctx.beginPath(); ctx.moveTo(780, 446); ctx.bezierCurveTo(760 + wob2, 420, 800 - wob2, 396, 774 + wob2, 358);
      ctx.strokeStyle = hexA(L.steam, 0.1 * amt); ctx.lineWidth = 10; ctx.stroke();
      ctx.restore();
    }

    /* ---- gilded motes ---- */
    ctx.save();
    for (var m = 0; m < 14; m++) {
      var mx = 90 + ((m * 131) % 760);
      var my = 120 + ((m * 77) % 420) + Math.sin(t * 0.5 + m) * 10;
      var ma = 0.1 + 0.22 * Math.abs(Math.sin(t * 0.9 + m * 1.7));
      ctx.beginPath(); ctx.arc(mx, my, 1 + (m % 3) * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = hexA(L.accent, ma); ctx.fill();
    }
    ctx.restore();
  }

  /* ---------- UI updates ---------- */
  function setStatus(text, alert) {
    if (!el.status) return;
    el.status.textContent = text;
    el.status.classList.toggle('is-alert', !!alert);
  }

  function updateAll() {
    var m = compute(), c = m.c, L = LIGHTS[state.light];

    /* charges */
    Array.prototype.forEach.call(document.querySelectorAll('[data-charge]'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-charge') === state.charge ? 'true' : 'false');
    });
    /* lights */
    Array.prototype.forEach.call(document.querySelectorAll('[data-light-btn]'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-light-btn') === state.light ? 'true' : 'false');
    });
    if (stageEl) {
      stageEl.setAttribute('data-light', state.light);
      stageEl.style.setProperty('--lab-bg1', L.bg1);
      stageEl.style.setProperty('--lab-bg2', L.bg2);
    }
    if (el.lightName) el.lightName.textContent = L.name;
    if (el.lightCaption) el.lightCaption.textContent = L.caption;

    /* sliders + outputs */
    if (el.macera) {
      el.macera.style.setProperty('--fill', (state.macera / 21 * 100).toFixed(1) + '%');
      el.maceraOut.textContent = state.macera + (state.macera > 1 ? ' jours' : ' jour');
    }
    if (el.temp) {
      var pct = (state.temp - 60) / 70 * 100;
      el.temp.style.setProperty('--fill', pct.toFixed(1) + '%');
      el.tempOut.textContent = state.temp + ' °C';
      if (el.zoneMarker) el.zoneMarker.style.left = pct.toFixed(1) + '%';
      if (el.stageTemp) el.stageTemp.textContent = String(state.temp);
    }
    if (el.zoneDesc) el.zoneDesc.textContent = "Zone d'équilibre de la charge : " + c.optimal[0] + '–' + c.optimal[1] + ' °C.';
    if (el.maceraHint) el.maceraHint.textContent = "Jour juste pour " + c.name + " : " + c.macIdeal + ' jours de macération.';

    /* metrics */
    if (el.debitOut) el.debitOut.textContent = String(m.debit);
    if (el.yieldOut) el.yieldOut.textContent = fmt(m.yieldPct, 2);
    if (el.noteOut) el.noteOut.textContent = m.note;
    if (el.phaseOut) el.phaseOut.textContent = m.phase;
    var phaseMetric = el.phaseOut ? el.phaseOut.closest('.metric') : null;
    if (phaseMetric) phaseMetric.classList.toggle('is-alert', state.temp > 115);
    var noteMetric = el.noteOut ? el.noteOut.closest('.metric') : null;
    if (noteMetric) noteMetric.classList.toggle('is-alert', state.temp > 112);
  }

  function lockControls(lock) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-charge]'), function (b) { b.disabled = lock; });
    if (el.macera) el.macera.disabled = lock;
    if (el.temp) el.temp.disabled = lock;
  }

  function addJournalRow(quality) {
    var m = compute();
    if (el.emptyRow && el.emptyRow.parentNode) el.emptyRow.parentNode.removeChild(el.emptyRow);
    el.emptyRow = null;
    var now = new Date();
    var time = now.toLocaleTimeString('fr-FR', { hour12: false });
    var tr = document.createElement('tr');
    tr.className = 'is-new';
    tr.innerHTML =
      '<td data-label="Heure" class="j-time">' + time + '</td>' +
      '<td data-label="Charge"><strong>' + m.c.name + '</strong></td>' +
      '<td data-label="Macération" class="j-num">' + state.macera + (state.macera > 1 ? ' jours' : ' jour') + '</td>' +
      '<td data-label="Température" class="j-num">' + state.temp + ' °C</td>' +
      '<td data-label="Rendement" class="j-num">' + fmt(m.yieldPct, 2) + ' %</td>' +
      '<td data-label="Qualité"><span class="grade ' + quality.cls + '">' + quality.label + '</span></td>';
    el.journalBody.insertBefore(tr, el.journalBody.firstChild);
    state.journal++;
    if (el.journalCount) el.journalCount.textContent = String(state.journal);
  }

  function finishRun() {
    if (!state.running) return;
    state.running = false;
    state.progress = 1;
    if (stageEl) stageEl.classList.remove('is-running');
    lockControls(false);
    if (el.runBtn) { el.runBtn.disabled = false; el.runBtn.textContent = 'Relancer la distillation'; }
    if (el.stopBtn) el.stopBtn.disabled = true;
    var q = qualityFor();
    addJournalRow(q);
    var m = compute();
    if (q.alert) {
      setStatus('Distillation terminée : ' + q.label + ' — la fleur a brûlé au-delà de 118 °C, le lot est à rejeter.', true);
    } else {
      setStatus('Distillation terminée : qualité ' + q.label + ' — rendement ' + fmt(m.yieldPct, 2) + ' %, débit ' + m.debit + ' ml/h.', false);
    }
    if (reduce) draw(0.6);
  }

  function startRun() {
    if (state.running) return;
    state.running = true;
    state.progress = 0;
    state.runStart = performance.now();
    if (stageEl) stageEl.classList.add('is-running');
    lockControls(true);
    if (el.runBtn) el.runBtn.disabled = true;
    if (el.stopBtn) el.stopBtn.disabled = false;
    setStatus('Distillation en cours — la vapeur monte dans le col de cygne…', false);
    if (reduce) {
      state.progress = 1;
      draw(0.6);
      setTimeout(finishRun, 220);
    }
  }

  function stopRun() {
    if (!state.running) return;
    state.running = false;
    if (stageEl) stageEl.classList.remove('is-running');
    lockControls(false);
    if (el.runBtn) { el.runBtn.disabled = false; el.runBtn.textContent = 'Lancer la distillation'; }
    if (el.stopBtn) el.stopBtn.disabled = true;
    setStatus('Distillation interrompue à mi-chauffe — la charge reste dans le cucurbit.', false);
    if (reduce) draw(0.6);
  }

  function resetAll() {
    state.running = false;
    state.progress = 0;
    state.charge = 'lavande';
    state.macera = 14;
    state.temp = 104;
    state.light = 'verriere';
    if (el.macera) el.macera.value = '14';
    if (el.temp) el.temp.value = '104';
    if (stageEl) stageEl.classList.remove('is-running');
    lockControls(false);
    if (el.runBtn) { el.runBtn.disabled = false; el.runBtn.textContent = 'Lancer la distillation'; }
    if (el.stopBtn) el.stopBtn.disabled = true;
    updateAll();
    setStatus('Alambic au repos — prêt pour une charge de lavande.', false);
    if (reduce) draw(0.6);
  }

  function loop(now) {
    if (state.running) {
      var p = (now - state.runStart) / DURATION;
      if (p >= 1) {
        state.progress = 1;
        finishRun();
      } else {
        state.progress = p;
      }
    }
    draw(now / 1000);
    rafId = requestAnimationFrame(loop);
  }

  /* ---------- boot ---------- */
  function boot() {
    stageEl = document.getElementById('labStage');
    canvas = document.getElementById('alembicCanvas');
    if (!stageEl || !canvas) return;
    ctx = canvas.getContext('2d');

    el.macera = document.getElementById('maceraRange');
    el.maceraOut = document.getElementById('maceraOut');
    el.maceraHint = document.getElementById('maceraHint');
    el.temp = document.getElementById('tempRange');
    el.tempOut = document.getElementById('tempOut');
    el.zoneMarker = document.getElementById('zoneMarker');
    el.zoneDesc = document.getElementById('zoneDesc');
    el.stageTemp = document.getElementById('stageTemp');
    el.debitOut = document.getElementById('debitOut');
    el.yieldOut = document.getElementById('yieldOut');
    el.noteOut = document.getElementById('noteOut');
    el.phaseOut = document.getElementById('phaseOut');
    el.status = document.getElementById('stillStatus');
    el.runBtn = document.getElementById('runBtn');
    el.stopBtn = document.getElementById('stopBtn');
    el.resetBtn = document.getElementById('resetBtn');
    el.lightName = document.getElementById('lightName');
    el.lightCaption = document.getElementById('lightCaption');
    el.journalBody = document.getElementById('journalBody');
    el.journalCount = document.getElementById('journalCount');
    el.emptyRow = document.getElementById('journalEmpty');

    Array.prototype.forEach.call(document.querySelectorAll('[data-charge]'), function (b) {
      b.addEventListener('click', function () {
        if (state.running) return;
        state.charge = b.getAttribute('data-charge');
        updateAll();
        setStatus('Alambic au repos — prêt pour une charge de ' + CHARGES[state.charge].name.toLowerCase() + '.', false);
        if (reduce) draw(0.6);
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-light-btn]'), function (b) {
      b.addEventListener('click', function () {
        state.light = b.getAttribute('data-light-btn');
        updateAll();
        if (reduce) draw(0.6);
      });
    });
    if (el.macera) {
      el.macera.addEventListener('input', function () {
        state.macera = parseInt(el.macera.value, 10) || 0;
        updateAll();
        if (reduce) draw(0.6);
      });
    }
    if (el.temp) {
      el.temp.addEventListener('input', function () {
        state.temp = parseInt(el.temp.value, 10) || 60;
        updateAll();
        if (reduce) draw(0.6);
      });
    }
    if (el.runBtn) el.runBtn.addEventListener('click', startRun);
    if (el.stopBtn) el.stopBtn.addEventListener('click', stopRun);
    if (el.resetBtn) el.resetBtn.addEventListener('click', resetAll);

    window.addEventListener('resize', resize);
    if ('ResizeObserver' in window) {
      try { new ResizeObserver(resize).observe(stageEl); } catch (e) { /* noop */ }
    }

    updateAll();
    resize();
    if (!reduce && rafId === null) rafId = requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
