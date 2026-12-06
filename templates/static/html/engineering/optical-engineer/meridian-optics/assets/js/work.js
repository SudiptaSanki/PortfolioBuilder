/* Meridian Optics — work page instruments
   Flashlight spotlight, cursor ribbon, procedural plates, plate trail. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     1. Flashlight hero
     --------------------------------------------------------- */
  var hero = document.getElementById('hero');
  if (hero) {
    var toggle = document.getElementById('flashToggle');
    var state = document.getElementById('flashState');
    var hudX = document.getElementById('hudX');
    var hudY = document.getElementById('hudY');
    var hudSpot = document.getElementById('hudSpot');
    var tx = 0.5, ty = 0.46, cx = 0.5, cy = 0.46, raf = 0;
    var spot = window.innerWidth < 760 ? 170 : 250;
    var heroRect = hero.getBoundingClientRect();

    function paint() {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      hero.style.setProperty('--mx', (cx * heroRect.width).toFixed(1) + 'px');
      hero.style.setProperty('--my', (cy * heroRect.height).toFixed(1) + 'px');
      hero.style.setProperty('--spot', spot + 'px');
      if (hudX) hudX.textContent = String(Math.round(cx * 1600)).padStart(4, '0');
      if (hudY) hudY.textContent = String(Math.round(cy * 900)).padStart(4, '0');
      if (Math.abs(tx - cx) > 0.0005 || Math.abs(ty - cy) > 0.0005) {
        raf = requestAnimationFrame(paint);
      } else {
        raf = 0;
      }
    }
    function aim(e) {
      if (!hero.classList.contains('is-armed') && e.pointerType === 'mouse') return;
      var r = hero.getBoundingClientRect();
      heroRect = r;
      tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      if (!raf) raf = requestAnimationFrame(paint);
    }
    hero.addEventListener('pointermove', aim, { passive: true });
    hero.addEventListener('pointerdown', function (e) {
      hero.classList.add('is-armed');
      aim(e);
    });
    // desktop gets a spotlight from the first move, no click needed
    hero.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse') hero.classList.add('is-armed');
    });

    function setFlash(on) {
      hero.classList.toggle('flash-off', !on);
      toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (state) state.textContent = on ? 'ON' : 'OFF';
      if (hudSpot) hudSpot.textContent = on ? spot : '0';
    }
    if (toggle) {
      toggle.addEventListener('click', function () {
        setFlash(toggle.getAttribute('aria-pressed') !== 'true');
      });
    }
    document.addEventListener('keydown', function (e) {
      var t = e.target;
      if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      if ((e.key === 'f' || e.key === 'F') && toggle) {
        e.preventDefault();
        setFlash(toggle.getAttribute('aria-pressed') !== 'true');
      }
    });
    window.addEventListener('resize', function () {
      heroRect = hero.getBoundingClientRect();
      if (!raf) raf = requestAnimationFrame(paint);
    });
    setFlash(true);
  }

  /* ---------------------------------------------------------
     2. Follow ribbon
     --------------------------------------------------------- */
  var ribbon = document.getElementById('ribbon');
  var track = document.getElementById('ribbonTrack');
  if (ribbon && track && !reduced) {
    var singles = Array.prototype.slice.call(track.children);
    var setHTML = singles.map(function (n) { return n.outerHTML; }).join('');
    // three copies make a seamless loop on any viewport
    track.innerHTML = setHTML + setHTML + setHTML;
    var setW = 0;
    var offset = 0, speed = 0.28, infl = 0, inflTarget = 0, tilt = 0, tiltTarget = 0, ry = 0, ryTarget = 0;
    var last = performance.now();

    function measure() {
      setW = track.scrollWidth / 3;
      if (!setW) setW = 1;
    }
    measure();
    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

    ribbon.addEventListener('pointermove', function (e) {
      var r = ribbon.getBoundingClientRect();
      var n = (e.clientX - r.left) / r.width * 2 - 1;
      inflTarget = Math.max(-1, Math.min(1, n)) * 130;
      ryTarget = Math.max(-1, Math.min(1, n)) * 2.2;
      var vt = ((e.clientY - r.top) / r.height) * 2 - 1;
      tiltTarget = Math.max(-1, Math.min(1, vt)) * 3.4;
    }, { passive: true });
    ribbon.addEventListener('pointerleave', function () {
      inflTarget = 0; tiltTarget = 0; ryTarget = 0;
    });

    function loop(now) {
      var dt = Math.min(48, now - last);
      last = now;
      offset -= speed * (dt / 16.7);
      if (offset <= -setW) offset += setW;
      infl += (inflTarget - infl) * 0.07;
      tilt += (tiltTarget - tilt) * 0.07;
      ry += (ryTarget - ry) * 0.06;
      track.style.transform = 'translate3d(' + (offset + infl).toFixed(2) + 'px,' + tilt.toFixed(2) + 'px,0) rotate(' + (ry * 0.25).toFixed(3) + 'deg)';
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* ---------------------------------------------------------
     3. Procedural plate drawings
     --------------------------------------------------------- */
  function plate(i, w, h) {
    w = w || 300; h = h || 400;
    var s = '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">';
    s += '<rect width="' + w + '" height="' + h + '" fill="#071229"/>';
    var c = w / 2;
    if (i === 0) {
      s += '<g fill="none" stroke="#38BDF8" stroke-width="1">';
      [0.62, 0.46, 0.3].forEach(function (k) {
        s += '<circle cx="' + c + '" cy="170" r="' + (120 * k * 2).toFixed(1) + '" opacity="' + (0.7 - k * 0.18).toFixed(2) + '"/>';
      });
      for (var a = 0; a < 6; a++) {
        var ang = (a / 6) * Math.PI * 2 - 0.5;
        var x1 = c + Math.cos(ang) * 148, y1 = 170 + Math.sin(ang) * 148;
        var x2 = c + Math.cos(ang + 1.05) * 148, y2 = 170 + Math.sin(ang + 1.05) * 148;
        s += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="#E8F3FA" opacity=".34"/>';
      }
      s += '<path d="M' + c + ' 300v40M' + (c - 20) + ' 320h40" stroke="#38BDF8" opacity=".5"/></g>';
      s += '<circle cx="' + c + '" cy="170" r="3.4" fill="#C8FF29"/>';
      s += '<g font-family="Commit Mono, monospace" font-size="9" fill="#38BDF8" opacity=".55"><text x="18" y="' + (h - 46) + '">APERTURE 6 BLADE</text><text x="18" y="' + (h - 32) + '">Ø 476 / f 2.8</text></g>';
    } else if (i === 1) {
      s += '<g stroke="#E8F3FA" stroke-width="1">';
      for (var b = 0; b < 15; b++) {
        var bh = 40 + Math.abs(7.5 - b) * 16;
        s += '<path d="M' + (22 + b * 17.4).toFixed(1) + ' ' + (170 - bh).toFixed(1) + 'v' + (bh * 2).toFixed(1) + '" opacity="' + (0.16 + (0.5 - Math.abs(7.5 - b) * 0.05)).toFixed(2) + '"/>';
      }
      s += '</g><path d="M14 170h272" stroke="#38BDF8" opacity=".45"/>';
      s += '<circle cx="150" cy="170" r="16" fill="none" stroke="#C8FF29" opacity=".8"/>';
      s += '<g font-family="Commit Mono, monospace" font-size="9" fill="#38BDF8" opacity=".55"><text x="18" y="' + (h - 46) + '">DIFFRACTION TEST</text><text x="18" y="' + (h - 32) + '">SLIT 0.4 mm</text></g>';
    } else if (i === 2) {
      s += '<path d="M150 96L232 262H68Z" fill="rgba(56,189,248,.10)" stroke="#38BDF8" stroke-width="1"/>';
      s += '<path d="M20 196h96" stroke="#E8F3FA" opacity=".7"/>';
      s += '<path d="M170 214L286 150M174 222L292 196M178 230L290 246M176 226L282 300" stroke="#C8FF29" stroke-width="1" opacity=".8"/>';
      s += '<path d="M170 214L286 150" stroke="#38BDF8" opacity=".6"/>';
      s += '<circle cx="150" cy="96" r="2.4" fill="#C8FF29"/>';
      s += '<g font-family="Commit Mono, monospace" font-size="9" fill="#38BDF8" opacity=".55"><text x="18" y="' + (h - 46) + '">PRISM DISPERSION</text><text x="18" y="' + (h - 32) + '">60° / BK7</text></g>';
    } else if (i === 3) {
      s += '<path d="M150 34L36 300h228Z" fill="rgba(56,189,248,.07)" stroke="#38BDF8" stroke-width="1" opacity=".8"/>';
      s += '<ellipse cx="150" cy="300" rx="114" ry="26" fill="rgba(200,255,41,.08)" stroke="#C8FF29" opacity=".7"/>';
      s += '<path d="M70 188h160M52 244h196" stroke="#E8F3FA" opacity=".24"/>';
      s += '<circle cx="150" cy="34" r="5" fill="#C8FF29"/>';
      s += '<g font-family="Commit Mono, monospace" font-size="9" fill="#38BDF8" opacity=".55"><text x="18" y="' + (h - 46) + '">STAGE CONE</text><text x="18" y="' + (h - 32) + '">28° / 3200 K</text></g>';
    } else if (i === 4) {
      s += '<g stroke="#38BDF8" stroke-width="1" fill="none">';
      s += '<path d="M150 54l86 66 34 118-84 96-96-14-44-104 40-106z" fill="rgba(56,189,248,.06)"/>';
      s += '<path d="M150 54l-14 148M150 54l86 66M236 120l-100 82M150 202l36 132M150 202l-100-44M50 158l136 44M186 334l-36-132M46 262l140-60"/>';
      s += '</g><circle cx="150" cy="202" r="3.2" fill="#C8FF29"/>';
      s += '<g font-family="Commit Mono, monospace" font-size="9" fill="#38BDF8" opacity=".55"><text x="18" y="' + (h - 46) + '">CRYSTAL SECTION</text><text x="18" y="' + (h - 32) + '">FACET 14 / CUT 2</text></g>';
    } else {
      s += '<g fill="none" stroke="#38BDF8" stroke-width="1">';
      for (var r = 0; r < 7; r++) {
        s += '<circle cx="150" cy="180" r="' + (26 + r * 22) + '" opacity="' + (0.66 - r * 0.07).toFixed(2) + '"/>';
      }
      s += '</g><path d="M150 40v300" stroke="#E8F3FA" opacity=".18"/>';
      s += '<path d="M46 180h208" stroke="#E8F3FA" opacity=".18"/>';
      s += '<circle cx="150" cy="180" r="4" fill="#C8FF29"/>';
      s += '<g font-family="Commit Mono, monospace" font-size="9" fill="#38BDF8" opacity=".55"><text x="18" y="' + (h - 46) + '">RIPPLE 0.8 s</text><text x="18" y="' + (h - 32) + '">POOL 4 200 mm</text></g>';
    }
    s += '</svg>';
    return s;
  }

  /* ---------------------------------------------------------
     4. Work ledger preview
     --------------------------------------------------------- */
  var list = document.getElementById('workList');
  var fig = document.getElementById('plateFigure');
  var plateNo = document.getElementById('plateNo');
  var plateName = document.getElementById('plateName');
  if (list && fig) {
    var rows = Array.prototype.slice.call(list.querySelectorAll('.work-row'));
    var current = 0;
    function show(i) {
      var row = rows[i];
      if (!row) return;
      current = i;
      fig.innerHTML = '<div class="plate is-on">' + plate(i) + '</div>';
      if (plateNo) plateNo.textContent = String(i + 1).padStart(2, '0');
      if (plateName) plateName.textContent = row.querySelector('.title').textContent;
      rows.forEach(function (r, k) { r.classList.toggle('is-active', k === i); });
    }
    rows.forEach(function (row, i) {
      row.addEventListener('mouseenter', function () { show(i); });
      row.addEventListener('focus', function () { show(i); });
      row.addEventListener('click', function () { show(i); });
    });
    show(0);
  }

  /* ---------------------------------------------------------
     5. Plate trail stage
     --------------------------------------------------------- */
  var stage = document.getElementById('plateStage');
  var countEl = document.getElementById('plateCount');
  var clearBtn = document.getElementById('trailClear');
  var burstBtn = document.getElementById('trailBurst');
  if (stage) {
    var cards = [];
    var total = 0;
    var lastSpawn = 0, lx = null, ly = null;
    var cursor = { x: 0.5, y: 0.5 };

    function stamp(x, y, persist) {
      var idx = total % 6;
      var card = document.createElement('div');
      card.className = 'plate-card';
      var rot = (Math.random() * 34 - 17).toFixed(1);
      card.style.setProperty('--r', rot + 'deg');
      card.innerHTML = plate(idx, 240, 320) + '<div class="cap"><span>PL. ' + String(total + 1).padStart(3, '0') + '</span><span>' + (['AP', 'DF', 'PR', 'SC', 'CR', 'RP'][idx]) + '</span></div>';
      stage.appendChild(card);
      var cw = card.offsetWidth || 120;
      var ch = card.offsetHeight;
      var estimate = cw * 4 / 3 + 26;
      if (!ch || ch < estimate * 0.85) ch = estimate;
      var px = Math.min(stage.clientWidth - cw - 8, Math.max(8, x - cw / 2));
      var py = Math.min(stage.clientHeight - ch - 8, Math.max(8, y - ch / 2));
      card.style.setProperty('--x', px.toFixed(1) + 'px');
      card.style.setProperty('--y', py.toFixed(1) + 'px');
      cards.push(card);
      total++;
      if (!persist) stage.classList.add('has-plates');
      if (countEl) countEl.textContent = String(total).padStart(3, '0');
      while (cards.length > 24) {
        var old = cards.shift();
        if (old && old.parentNode) old.parentNode.removeChild(old);
      }
      if (persist) return;
      setTimeout(function () { card.classList.add('is-out'); }, 2400 + Math.random() * 500);
      setTimeout(function () {
        if (card.parentNode) card.parentNode.removeChild(card);
        var k = cards.indexOf(card);
        if (k > -1) cards.splice(k, 1);
      }, 3200);
    }

    function at(e) {
      var r = stage.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    stage.addEventListener('pointermove', function (e) {
      var p = at(e);
      cursor.x = p.x / stage.clientWidth;
      cursor.y = p.y / stage.clientHeight;
      var now = performance.now();
      var far = lx === null || Math.hypot(p.x - lx, p.y - ly) > 30;
      if (far && now - lastSpawn > 85) {
        stamp(p.x, p.y);
        lastSpawn = now; lx = p.x; ly = p.y;
      }
    }, { passive: true });

    stage.addEventListener('pointerdown', function (e) {
      var p = at(e);
      for (var k = 0; k < 3; k++) {
        (function (k) {
          setTimeout(function () {
            stamp(p.x + (Math.random() * 90 - 45), p.y + (Math.random() * 90 - 45));
          }, k * 90);
        })(k);
      }
    });

    stage.addEventListener('keydown', function (e) {
      var step = 0.09;
      if (e.key === 'ArrowLeft') cursor.x = Math.max(0.06, cursor.x - step);
      else if (e.key === 'ArrowRight') cursor.x = Math.min(0.94, cursor.x + step);
      else if (e.key === 'ArrowUp') cursor.y = Math.max(0.08, cursor.y - step);
      else if (e.key === 'ArrowDown') cursor.y = Math.min(0.92, cursor.y + step);
      else if (e.key === 'Enter' || e.key === ' ') {
        stamp(cursor.x * stage.clientWidth, cursor.y * stage.clientHeight);
        e.preventDefault();
        return;
      } else return;
      e.preventDefault();
      if (Math.random() > 0.45) stamp(cursor.x * stage.clientWidth, cursor.y * stage.clientHeight);
    });

    if (burstBtn) {
      burstBtn.addEventListener('click', function () {
        for (var k = 0; k < 5; k++) {
          (function (k) {
            setTimeout(function () {
              stamp(stage.clientWidth * (0.2 + Math.random() * 0.6), stage.clientHeight * (0.2 + Math.random() * 0.6));
            }, k * 110);
          })(k);
        }
      });
    }

    // three plates are already on the field, so the archive reads as populated
    setTimeout(function () {
      [[0.24, 0.36], [0.78, 0.3], [0.66, 0.72]].forEach(function (p) {
        stamp(p[0] * stage.clientWidth, p[1] * stage.clientHeight, true);
      });
    }, 500);
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        cards.forEach(function (c) { if (c.parentNode) c.parentNode.removeChild(c); });
        cards.length = 0;
        total = 0;
        stage.classList.remove('has-plates');
        if (countEl) countEl.textContent = '000';
      });
    }
  }
})();
