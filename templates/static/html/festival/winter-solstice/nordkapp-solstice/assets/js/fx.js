/* Nordkapp Solstice — fireworks and paper lanterns on Canvas 2D. */
(function () {
  'use strict';

  var NK = (window.NK = window.NK || {});
  var TAU = Math.PI * 2;

  var PALETTES = [
    [[46, 242, 178], [126, 255, 211], [214, 235, 248]],
    [[245, 158, 11], [255, 199, 96], [255, 236, 196]],
    [[126, 214, 255], [214, 235, 248], [46, 242, 178]],
    [[46, 242, 178], [245, 158, 11], [214, 235, 248]]
  ];

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function Fireworks() {
    this.sparks = [];
    this.rockets = [];
    this.flashes = [];
  }

  Fireworks.prototype.burst = function (x, y, scale) {
    var size = scale || 1;
    var palette = pick(PALETTES);
    var count = Math.round(78 + Math.random() * 46);
    this.flashes.push({ x: x, y: y, life: 0.4, max: 0.4, r: 70 * size });
    for (var i = 0; i < count; i++) {
      var angle = (i / count) * TAU + Math.random() * 0.12;
      var speed = (70 + Math.random() * 210) * size;
      var col = palette[i % palette.length];
      this.sparks.push({
        x: x,
        y: y,
        px: x,
        py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.92,
        life: 1.15 + Math.random() * 1.15,
        max: 2.3,
        w: 0.8 + Math.random() * 1.7,
        c: col,
        drag: 1.5 + Math.random() * 0.9,
        grav: 58 + Math.random() * 34
      });
    }
    if (this.sparks.length > 1600) this.sparks.splice(0, this.sparks.length - 1600);
  };

  Fireworks.prototype.rocket = function (fromX, toX, toY, w, h) {
    var speed = 260 + Math.random() * 80;
    var dx = toX - fromX;
    var dy = toY - h;
    var len = Math.max(1, Math.sqrt(dx * dx + dy * dy));
    this.rockets.push({
      x: fromX,
      y: h + 6,
      vx: (dx / len) * speed,
      vy: (dy / len) * speed,
      tx: toX,
      ty: toY,
      trail: []
    });
  };

  Fireworks.prototype.update = function (dt, w, h) {
    var i;
    for (i = this.rockets.length - 1; i >= 0; i--) {
      var r = this.rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 8) r.trail.shift();
      r.x += r.vx * dt;
      r.y += r.vy * dt;
      var reached = r.vy < 0 && r.y <= r.ty;
      if (reached || r.x < -40 || r.x > w + 40) {
        if (r.y > 0 && r.y < h * 0.85) this.burst(r.x, Math.max(40, r.y), 1);
        this.rockets.splice(i, 1);
      }
    }
    for (i = this.sparks.length - 1; i >= 0; i--) {
      var s = this.sparks[i];
      s.px = s.x;
      s.py = s.y;
      s.vx *= 1 - s.drag * dt * 0.55;
      s.vy = s.vy * (1 - s.drag * dt * 0.55) + s.grav * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (s.life <= 0) this.sparks.splice(i, 1);
    }
    for (i = this.flashes.length - 1; i >= 0; i--) {
      this.flashes[i].life -= dt;
      if (this.flashes[i].life <= 0) this.flashes.splice(i, 1);
    }
  };

  Fireworks.prototype.draw = function (ctx) {
    var i;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (i = 0; i < this.flashes.length; i++) {
      var f = this.flashes[i];
      var a = Math.max(0, f.life / f.max);
      var g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.4);
      g.addColorStop(0, 'rgba(255,246,225,' + (0.32 * a).toFixed(3) + ')');
      g.addColorStop(0.4, 'rgba(245,158,11,' + (0.12 * a).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(245,158,11,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r * 2.4, 0, TAU);
      ctx.fill();
    }

    for (i = 0; i < this.rockets.length; i++) {
      var r = this.rockets[i];
      ctx.strokeStyle = 'rgba(255,214,140,0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (var t = 0; t < r.trail.length; t++) {
        if (t === 0) ctx.moveTo(r.trail[t].x, r.trail[t].y);
        else ctx.lineTo(r.trail[t].x, r.trail[t].y);
      }
      ctx.lineTo(r.x, r.y);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,248,232,0.95)';
      ctx.beginPath();
      ctx.arc(r.x, r.y, 2, 0, TAU);
      ctx.fill();
    }

    for (i = 0; i < this.sparks.length; i++) {
      var s = this.sparks[i];
      var life = Math.max(0, s.life) / s.max;
      var alpha = Math.pow(life, 1.25);
      var c = s.c;
      ctx.strokeStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + alpha.toFixed(3) + ')';
      ctx.lineWidth = s.w * (0.4 + life);
      ctx.beginPath();
      ctx.moveTo(s.px, s.py);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();
      if (life > 0.55) {
        ctx.fillStyle = 'rgba(255,252,240,' + (alpha * 0.7).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.w * 0.55, 0, TAU);
        ctx.fill();
      }
    }

    ctx.restore();
  };

  Fireworks.prototype.clear = function () {
    this.sparks.length = 0;
    this.rockets.length = 0;
    this.flashes.length = 0;
  };

  /* ---------------------------------------------------------------- lanterns */
  function glowSprite() {
    var c = document.createElement('canvas');
    c.width = c.height = 128;
    var x = c.getContext('2d');
    var g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,196,110,0.85)');
    g.addColorStop(0.3, 'rgba(245,158,11,0.34)');
    g.addColorStop(0.7, 'rgba(245,158,11,0.08)');
    g.addColorStop(1, 'rgba(245,158,11,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    return c;
  }

  function LanternField() {
    this.items = [];
    this.glow = glowSprite();
  }

  LanternField.prototype.release = function (wish, w, h, delay, startY) {
    var size = 40 + Math.random() * 24;
    this.items.push({
      x: w * (0.22 + Math.random() * 0.56),
      y: startY || h + size * 1.4,
      size: size,
      vy: 20 + Math.random() * 16,
      vx: (Math.random() - 0.5) * 7,
      sway: 8 + Math.random() * 14,
      ph: Math.random() * TAU,
      spin: (Math.random() - 0.5) * 0.12,
      alpha: 0,
      delay: delay || 0,
      wish: (wish || '').slice(0, 52)
    });
    if (this.items.length > 46) this.items.shift();
  };

  LanternField.prototype.update = function (dt, w, h) {
    for (var i = this.items.length - 1; i >= 0; i--) {
      var l = this.items[i];
      if (l.delay > 0) { l.delay -= dt; continue; }
      l.alpha = Math.min(1, l.alpha + dt * 0.8);
      l.y -= l.vy * dt;
      l.x += (l.vx + Math.sin(l.y * 0.006 + l.ph) * l.sway * 0.35) * dt;
      if (l.y < -l.size * 2) this.items.splice(i, 1);
    }
  };

  LanternField.prototype.draw = function (ctx, w, h, t) {
    for (var i = 0; i < this.items.length; i++) {
      var l = this.items[i];
      if (l.delay > 0) continue;
      var s = l.size;
      var tilt = Math.sin(t * 0.6 + l.ph) * 0.05 + l.spin * 0.2;
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(tilt);
      ctx.globalAlpha = l.alpha;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = l.alpha * 0.85;
      ctx.drawImage(this.glow, -s * 3, -s * 3, s * 6, s * 6);
      ctx.restore();

      var body = ctx.createLinearGradient(0, -s * 0.55, 0, s * 0.5);
      body.addColorStop(0, '#ffe6b4');
      body.addColorStop(0.45, '#ffc46e');
      body.addColorStop(1, '#f59e0b');
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.moveTo(-s * 0.4, -s * 0.44);
      ctx.quadraticCurveTo(-s * 0.48, s * 0.26, -s * 0.23, s * 0.46);
      ctx.lineTo(s * 0.23, s * 0.46);
      ctx.quadraticCurveTo(s * 0.48, s * 0.26, s * 0.4, -s * 0.44);
      ctx.quadraticCurveTo(0, -s * 0.58, -s * 0.4, -s * 0.44);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(120,62,6,0.35)';
      ctx.lineWidth = Math.max(0.6, s * 0.012);
      ctx.stroke();

      // paper ribs
      ctx.strokeStyle = 'rgba(150,84,12,0.16)';
      ctx.lineWidth = 1;
      for (var r = 1; r <= 2; r++) {
        var ry = -s * 0.44 + (s * 0.88 * r) / 3;
        var half = s * (0.37 + r * 0.02);
        ctx.beginPath();
        ctx.moveTo(-half, ry);
        ctx.quadraticCurveTo(0, ry + s * 0.03, half, ry);
        ctx.stroke();
      }

      // mouth and flame
      ctx.fillStyle = 'rgba(64,32,4,0.55)';
      ctx.beginPath();
      ctx.ellipse(0, s * 0.44, s * 0.23, s * 0.045, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,236,180,0.9)';
      ctx.beginPath();
      ctx.ellipse(0, s * 0.4, s * 0.1, s * 0.035, 0, 0, TAU);
      ctx.fill();

      // the wish, written on the paper
      if (l.wish) {
        var fs = Math.max(6.5, s * 0.105);
        ctx.fillStyle = 'rgba(72,38,4,0.9)';
        ctx.font = '700 ' + fs.toFixed(1) + 'px "Commit Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        var max = 14;
        var words = l.wish.split(/\s+/);
        var lines = [];
        var line = '';
        for (var wi = 0; wi < words.length; wi++) {
          var test = line ? line + ' ' + words[wi] : words[wi];
          if (test.length > max && line) {
            lines.push(line);
            line = words[wi];
          } else {
            line = test;
          }
        }
        if (line) lines.push(line);
        lines = lines.slice(0, 3);
        var startY = -s * 0.08 - (lines.length - 1) * fs * 0.62;
        for (var li = 0; li < lines.length; li++) {
          ctx.fillText(lines[li], 0, startY + li * fs * 1.24);
        }
      }

      ctx.restore();
    }
  };

  LanternField.prototype.clear = function () {
    this.items.length = 0;
  };

  NK.Fireworks = Fireworks;
  NK.LanternField = LanternField;
})();
