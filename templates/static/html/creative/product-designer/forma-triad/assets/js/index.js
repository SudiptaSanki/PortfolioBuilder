/* Forma Triad index: the live triad canvas, odometer metrics, the scope
   selector in the call to action, and the working-loop tabs. */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----------------------------------------------------------------------
     Canvas: three bodies on a shared barycentre, linked by a lattice.
     ---------------------------------------------------------------------- */

  var stage = document.querySelector('[data-stage]');
  var canvas = document.getElementById('triad-canvas');

  if (stage && canvas) {
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var size = { w: 0, h: 0 };
    var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    var t = 0;
    var raf = null;

    var discs = [
      { hue: '#678cec', angle: -Math.PI / 2, drift: 0.0022, tag: 'SYS', phase: 0 },
      { hue: '#d49bae', angle: Math.PI / 6, drift: -0.0018, tag: 'MOT', phase: 2.1 },
      { hue: '#bbcb50', angle: Math.PI * 0.78, drift: 0.0026, tag: 'INT', phase: 4.2 }
    ];

    function resize() {
      var rect = stage.getBoundingClientRect();
      size.w = Math.max(1, rect.width);
      size.h = Math.max(1, rect.height);
      canvas.width = Math.round(size.w * dpr);
      canvas.height = Math.round(size.h * dpr);
      canvas.style.width = size.w + 'px';
      canvas.style.height = size.h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function geometry() {
      var cx = size.w / 2 + pointer.x;
      var cy = size.h / 2 + pointer.y - size.h * 0.02;
      var min = Math.min(size.w, size.h);
      var spread = min * (0.132 + Math.sin(t * 0.0042) * 0.012);
      var radius = min * 0.238 * (1 + Math.sin(t * 0.006 + 1.2) * 0.014);
      return {
        cx: cx,
        cy: cy,
        min: min,
        radius: radius,
        points: discs.map(function (d) {
          var a = d.angle + t * d.drift * 0.35;
          return {
            x: cx + Math.cos(a) * spread,
            y: cy + Math.sin(a) * spread * 0.92,
            hue: d.hue,
            tag: d.tag,
            phase: d.phase
          };
        })
      };
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, size.w, size.h);
      var g = geometry();
      var pts = g.points;

      /* faint measuring grid */
      ctx.save();
      ctx.strokeStyle = 'rgba(24, 32, 51, 0.055)';
      ctx.lineWidth = 1;
      var step = Math.max(20, size.w / 20);
      for (var gx = step; gx < size.w; gx += step) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, size.h); ctx.stroke();
      }
      for (var gy = step; gy < size.h; gy += step) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(size.w, gy); ctx.stroke();
      }
      ctx.restore();

      /* spokes and orbit arc drawn under the colour fields */
      ctx.save();
      ctx.strokeStyle = 'rgba(24, 32, 51, 0.2)';
      ctx.setLineDash([2, 6]);
      pts.forEach(function (p) {
        ctx.beginPath(); ctx.moveTo(g.cx, g.cy); ctx.lineTo(p.x, p.y); ctx.stroke();
      });
      ctx.beginPath();
      ctx.arc(g.cx, g.cy, g.radius * 1.42, t * 0.004, t * 0.004 + Math.PI * 1.45);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      /* the three colour fields, multiplied like overprinted inks */
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      pts.forEach(function (p) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, g.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.hue;
        ctx.fill();
      });
      ctx.restore();

      /* hairlines, satellites and tags */
      pts.forEach(function (p, index) {
        ctx.save();
        ctx.strokeStyle = 'rgba(24, 32, 51, 0.4)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, g.radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(24, 32, 51, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, g.radius + 7, 0, Math.PI * 2);
        ctx.stroke();

        var orbit = t * (0.011 + index * 0.002) + p.phase;
        var sx = p.x + Math.cos(orbit) * g.radius;
        var sy = p.y + Math.sin(orbit) * g.radius;
        ctx.beginPath();
        ctx.arc(sx, sy, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = '#182033';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(sx, sy, 7, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(234, 240, 255, 0.7)';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = 'rgba(24, 32, 51, 0.72)';
        ctx.font = '600 10px "DM Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(p.tag, p.x, p.y + 3.5);

        ctx.fillStyle = 'rgba(24, 32, 51, 0.42)';
        ctx.font = '9px "DM Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('0' + (index + 1), p.x - g.radius * 0.72, p.y - g.radius * 0.52);
        ctx.restore();
      });

      /* barycentre */
      ctx.save();
      ctx.beginPath(); ctx.arc(g.cx, g.cy, 3.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(24, 32, 51, 0.9)'; ctx.fill();
      ctx.beginPath(); ctx.arc(g.cx, g.cy, 12, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(24, 32, 51, 0.32)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.arc(g.cx, g.cy, 22, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(24, 32, 51, 0.12)'; ctx.stroke();
      ctx.restore();

      /* ruler along the bottom */
      ctx.save();
      ctx.strokeStyle = 'rgba(24, 32, 51, 0.26)';
      var startX = size.w * 0.07, endX = size.w * 0.93, y = size.h - 26;
      ctx.beginPath(); ctx.moveTo(startX, y); ctx.lineTo(endX, y); ctx.stroke();
      for (var x = startX; x < endX; x += 14) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + (Math.round((x - startX) / 14) % 5 === 0 ? 6 : 3));
        ctx.stroke();
      }
      ctx.font = '8px "DM Mono", monospace';
      ctx.fillStyle = 'rgba(24, 32, 51, 0.4)';
      ctx.textAlign = 'left';
      ctx.fillText('0', startX, y + 16);
      ctx.textAlign = 'right';
      ctx.fillText('1', endX, y + 16);
      ctx.restore();
    }

    var lastStamp = 0;
    var onScreen = true;

    function frame(stamp) {
      raf = window.requestAnimationFrame(frame);
      if (stamp - lastStamp < 32) return;
      lastStamp = stamp;
      if (!onScreen || document.hidden) return;
      t += 1;
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      draw();
    }

    stage.addEventListener('pointermove', function (event) {
      var rect = stage.getBoundingClientRect();
      pointer.tx = ((event.clientX - rect.left) / rect.width - 0.5) * 22;
      pointer.ty = ((event.clientY - rect.top) / rect.height - 0.5) * 18;
    });
    stage.addEventListener('pointerleave', function () {
      pointer.tx = 0; pointer.ty = 0;
    });

    if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
    else window.addEventListener('resize', resize);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[0].isIntersecting;
      }, { rootMargin: '80px' }).observe(stage);
    }

    resize();
    if (!reduce) raf = window.requestAnimationFrame(frame);
    else draw();
  }

  /* ----------------------------------------------------------------------
     Odometer counters
     ---------------------------------------------------------------------- */

  function group(value) {
    return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function paint(odometer, value, format, animate, cascade) {
    var text = format === 'group' ? group(value) : String(value);
    var suffix = odometer.querySelector('.suffix');
    Array.prototype.slice.call(odometer.querySelectorAll('.odo-digit, .odo-sep')).forEach(function (node) {
      node.parentNode.removeChild(node);
    });

    var reels = [];
    Array.prototype.forEach.call(text, function (ch, index) {
      if (/\d/.test(ch)) {
        var digit = document.createElement('span');
        digit.className = 'odo-digit';
        digit.setAttribute('aria-hidden', 'true');
        var reel = document.createElement('span');
        reel.className = 'odo-reel';
        reel.setAttribute('aria-hidden', 'true');
        for (var i = 0; i <= 9; i += 1) {
          var d = document.createElement('span');
          d.textContent = String(i);
          reel.appendChild(d);
        }
        digit.appendChild(reel);
        odometer.insertBefore(digit, suffix);
        reels.push({ reel: reel, target: Number(ch), index: index });
      } else {
        var sep = document.createElement('span');
        sep.className = 'odo-sep';
        sep.textContent = ch;
        sep.setAttribute('aria-hidden', 'true');
        sep.style.fontFamily = 'var(--display)';
        sep.style.opacity = '0.55';
        odometer.insertBefore(sep, suffix);
      }
    });

    odometer.setAttribute('role', 'img');
    odometer.setAttribute('aria-label', text);

    if (!animate || reduce) {
      reels.forEach(function (item) { item.reel.style.transform = 'translateY(-' + item.target + 'em)'; });
      return;
    }

    reels.forEach(function (item) { item.reel.style.transform = 'translateY(0)'; });
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        reels.forEach(function (item) {
          item.reel.style.transitionDelay = cascade ? (item.index * 70) + 'ms' : '0ms';
          item.reel.style.transform = 'translateY(-' + item.target + 'em)';
        });
      });
    });
  }

  var odometers = Array.prototype.slice.call(document.querySelectorAll('[data-odo], [data-live-count]'));
  var odometerIO = null;

  odometers.forEach(function (el) {
    paint(el, 0, el.getAttribute('data-odo-format'), false, false);
  });

  function startOdometers() {
    odometers.forEach(function (el) {
      var value = Number(el.getAttribute('data-odo') || el.getAttribute('data-live-count') || 0);
      paint(el, value, el.getAttribute('data-odo-format'), true, true);
    });
  }

  if (odometers.length) {
    if ('IntersectionObserver' in window) {
      odometerIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            startOdometers();
            odometerIO.disconnect();
            window.setTimeout(startLive, 1100);
          }
        });
      }, { threshold: 0.25 });
      odometerIO.observe(odometers[0].closest('.metrics-grid') || odometers[0]);
    } else {
      startOdometers();
      startLive();
    }
  }

  var liveEl = document.querySelector('[data-live-count]');
  var liveValue = liveEl ? Number(liveEl.getAttribute('data-live-count')) : 0;
  var liveTimer = null;

  function startLive() {
    if (!liveEl || reduce) return;
    if (liveTimer) return;
    liveTimer = window.setInterval(function () {
      liveValue += 1;
      paint(liveEl, liveValue, 'group', true, false);
    }, 2600);
  }

  /* ----------------------------------------------------------------------
     Scope selector in the call to action
     ---------------------------------------------------------------------- */

  var scopes = {
    audit: {
      name: 'System audit',
      price: '₹1,60,000',
      weeks: '2 weeks',
      cta: 'Book a system audit'
    },
    motion: {
      name: 'Motion kit',
      price: '₹2,40,000',
      weeks: '3 weeks',
      cta: 'Book a motion kit'
    },
    build: {
      name: 'Interactive build',
      price: '₹6,80,000',
      weeks: '8 weeks',
      cta: 'Book an interactive build'
    }
  };

  var scopeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-scope]'));
  var scopeLink = document.querySelector('[data-scope-link]');
  var scopeName = document.querySelector('[data-scope-name]');
  var scopePrice = document.querySelector('[data-scope-price]');
  var scopeWeeks = document.querySelector('[data-scope-weeks]');

  function chooseScope(key) {
    var item = scopes[key];
    if (!item) return;
    scopeButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-scope') === key ? 'true' : 'false');
    });
    if (scopeName) scopeName.textContent = item.name;
    if (scopePrice) scopePrice.textContent = item.price;
    if (scopeWeeks) scopeWeeks.textContent = item.weeks;
    if (scopeLink) {
      scopeLink.setAttribute('href', 'contact.html?scope=' + key);
      scopeLink.childNodes[0].nodeValue = item.cta + ' ';
    }
  }

  scopeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () { chooseScope(btn.getAttribute('data-scope')); });
  });

  /* ----------------------------------------------------------------------
     Working loop tabs
     ---------------------------------------------------------------------- */

  var steps = {
    1: {
      kicker: 'Step 01 / Audit',
      title: 'We read the product before we draw it.',
      copy: 'Two of us join your standup for a week, then sit with the support queue and the last ten bug reports. The audit finds the states your library never named: the network retry, the empty receipt, the card that expires mid payment.',
      list: [
        'Component inventory against your live codebase',
        'State map for every flow you already ship',
        'Keyboard and screen reader pass on the ten busiest screens'
      ],
      out: 'You get: a gap report, 14 to 30 pages, plus a ranked fix list.'
    },
    2: {
      kicker: 'Step 02 / Map',
      title: 'We agree the shapes before anyone draws a screen.',
      copy: 'One wall, one week. We name the tokens, set the density for your tables and phones, and settle how a component is allowed to change across platforms. The map is signed off by the engineer who will maintain it.',
      list: [
        'Token plan with light and dark pairs',
        'Naming rules a new hire can follow',
        'Component boundaries that match your release train'
      ],
      out: 'You get: a signed token file, a component map, and a build order.'
    },
    3: {
      kicker: 'Step 03 / Build',
      title: 'Components and motion, built in your stack.',
      copy: 'We work in your repository, on your branch, with your linter shouting at us. Each component lands with states, tests for the tricky bits, and a story that shows the edge case on purpose.',
      list: [
        'Figma library and production code kept in step',
        'Motion specs with duration, curve and a reduced-motion fallback',
        'A review pass with your accessibility lead'
      ],
      out: 'You get: a tagged release, stories for every state, and a migration guide.'
    },
    4: {
      kicker: 'Step 04 / Handover',
      title: 'Two sessions, then we get out of the way.',
      copy: 'The handover is a working session, not a slide deck. Your team changes a component while we watch, and we fix whatever confuses them on the spot. Thirty days of questions after that are included.',
      list: [
        'A ninety minute walkthrough with the product team',
        'A second session with engineering on the release process',
        'Thirty days of email support while the library beds in'
      ],
      out: 'You get: the repository, the documentation, and a named contact for a month.'
    }
  };

  var stepButtons = Array.prototype.slice.call(document.querySelectorAll('[data-step]'));
  var loopPanel = document.querySelector('[data-loop-panel]');
  var loopKicker = document.querySelector('[data-loop-kicker]');
  var loopTitle = document.querySelector('[data-loop-title]');
  var loopCopy = document.querySelector('[data-loop-copy]');
  var loopList = document.querySelector('[data-loop-list]');
  var loopOut = document.querySelector('[data-loop-out]');

  function selectStep(key, focus) {
    var step = steps[key];
    if (!step || !loopPanel) return;
    stepButtons.forEach(function (btn) {
      var on = btn.getAttribute('data-step') === String(key);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.tabIndex = on ? 0 : -1;
      if (on && focus) btn.focus();
    });
    loopPanel.setAttribute('aria-labelledby', 'step-' + key);
    loopKicker.textContent = step.kicker;
    loopTitle.textContent = step.title;
    loopCopy.textContent = step.copy;
    loopList.innerHTML = '';
    step.list.forEach(function (line) {
      var li = document.createElement('li');
      li.textContent = line;
      loopList.appendChild(li);
    });
    loopOut.textContent = step.out;
  }

  stepButtons.forEach(function (btn, index) {
    btn.addEventListener('click', function () { selectStep(btn.getAttribute('data-step')); });
    btn.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % stepButtons.length;
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + stepButtons.length) % stepButtons.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = stepButtons.length - 1;
      if (next === null) return;
      event.preventDefault();
      selectStep(stepButtons[next].getAttribute('data-step'), true);
    });
  });

  /* ----------------------------------------------------------------------
     Toast helper shared by future actions on this page
     ---------------------------------------------------------------------- */

  var toast = document.querySelector('[data-toast]');
  var toastTimer = null;
  window.FormaTriad = window.FormaTriad || {};
  window.FormaTriad.toast = function (message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('is-on'); }, 3400);
  };
})();
