/* Tala Tea — ceremony: steam field reveal, the pot that watches, glaze popovers, teaware rail. */
(function () {
  'use strict';

  var ui = (window.TALA && window.TALA.ui) || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- steam field ---------------- */
  (function field() {
    var host = document.getElementById('galaxy');
    var canvas = document.getElementById('galaxyCanvas');
    if (!host || !canvas) return;
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 1, H = 1, raf = 0, running = false, t = 0, last = 0;
    var motes = [];
    var mouse = { x: -999, y: -999, on: false };
    var COLORS = ['#CFEDE2', '#CFEDE2', '#CFEDE2', '#8BE0D2', '#F2A9BC'];

    function build() {
      var r = host.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      motes = [];
      var n = W < 560 ? 240 : 420;
      var cx = W * 0.66, cy = H * 0.34;
      var maxR = Math.min(W, H) * 0.46;
      for (var i = 0; i < n; i++) {
        var arm = i % 3;
        var rr = Math.pow(Math.random(), 0.62) * maxR + 16;
        var spin = rr * 0.013;
        motes.push({
          r: rr,
          a: arm * 2.094 + spin + (Math.random() - 0.5) * 0.55,
          sp: (0.05 + Math.random() * 0.16) * (rr / maxR + 0.3),
          size: 0.4 + Math.random() * 1.7,
          base: 0.05 + Math.random() * 0.16,
          tw: Math.random() * 6.28,
          col: COLORS[Math.floor(Math.random() * COLORS.length)]
        });
      }
      return { cx: cx, cy: cy };
    }

    var centre = build();

    function draw(time) {
      if (!W || !H) return;
      ctx.clearRect(0, 0, W, H);
      var cx = centre.cx, cy = centre.cy;
      var i, m, x, y;

      // soft core
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * 0.5);
      g.addColorStop(0, 'rgba(127,215,204,0.09)');
      g.addColorStop(0.55, 'rgba(127,215,204,0.03)');
      g.addColorStop(1, 'rgba(127,215,204,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      ctx.globalCompositeOperation = 'lighter';
      for (i = 0; i < motes.length; i++) {
        m = motes[i];
        var ang = m.a + (reduce ? 0 : time * m.sp * 0.06);
        x = cx + Math.cos(ang) * m.r;
        y = cy + Math.sin(ang) * m.r * 0.62;
        var near = 0;
        if (mouse.on) {
          var d = Math.hypot(x - mouse.x, y - mouse.y);
          near = Math.max(0, 1 - d / 190);
          near = near * near;
        }
        var a = m.base * (0.7 + 0.3 * Math.sin(time * 0.6 + m.tw)) + near * 0.9;
        var s = m.size * (1 + near * 1.5);
        ctx.globalAlpha = Math.min(1, a);
        ctx.fillStyle = m.col;
        ctx.beginPath();
        ctx.arc(x, y, s, 0, 6.28);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    function loop(now) {
      if (!running) return;
      t += Math.min(64, now - last || 16) / 1000;
      last = now;
      draw(t);
      raf = requestAnimationFrame(loop);
    }

    function start() {
      if (running || reduce) { draw(t); return; }
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
    function stop() { running = false; cancelAnimationFrame(raf); }

    host.addEventListener('pointermove', function (e) {
      var r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
      host.style.setProperty('--mx', ((mouse.x / W) * 100).toFixed(2) + '%');
      host.style.setProperty('--my', ((mouse.y / H) * 100).toFixed(2) + '%');
    }, { passive: true });
    host.addEventListener('pointerleave', function () {
      mouse.on = false;
      host.style.setProperty('--mx', '50%');
      host.style.setProperty('--my', '50%');
    });

    window.addEventListener('resize', function () {
      clearTimeout(canvas._rt);
      canvas._rt = setTimeout(function () { centre = build(); draw(t); }, 160);
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        en.forEach(function (e) { if (e.isIntersecting) start(); else stop(); });
      }, { threshold: 0.02 }).observe(host);
    } else { start(); }

    host.style.setProperty('--mx', '50%');
    host.style.setProperty('--my', '50%');
    draw(0);
    start();
  })();

  /* ---------------- the pot's eyes ---------------- */
  (function mascot() {
    var svg = document.getElementById('mascot');
    if (!svg) return;
    var pupils = [document.getElementById('pupilL'), document.getElementById('pupilR')];
    var raf = 0, target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    var nose = { x: 170, y: 180 };

    function move(e) {
      var r = svg.getBoundingClientRect();
      var mx = e.clientX - r.left;
      var my = e.clientY - r.top;
      var ox = (mx / r.width) * 340 - nose.x;
      var oy = (my / r.height) * 300 - nose.y;
      var len = Math.hypot(ox, oy) || 1;
      var pull = Math.min(1, len / 140);
      target.x = (ox / len) * 4.2 * pull;
      target.y = (oy / len) * 3.2 * pull;
      kick();
    }

    function kick() {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        cur.x += (target.x - cur.x) * 0.18;
        cur.y += (target.y - cur.y) * 0.18;
        pupils.forEach(function (p) {
          if (p) p.setAttribute('transform', 'translate(' + cur.x.toFixed(2) + ' ' + cur.y.toFixed(2) + ')');
        });
        if (Math.abs(target.x - cur.x) > 0.05 || Math.abs(target.y - cur.y) > 0.05) kick();
      });
    }

    document.addEventListener('pointermove', move, { passive: true });

    svg.addEventListener('click', function () {
      svg.classList.remove('is-pouring');
      void svg.offsetWidth;
      svg.classList.add('is-pouring');
      if (ui.toast) ui.toast('Poured', '<b>Tsubo</b> tips forward. Ninety seconds on the leaf, then it is yours.');
      setTimeout(function () { svg.classList.remove('is-pouring'); }, 1300);
    });
  })();

  /* ---------------- glaze popovers ---------------- */
  (function glazes() {
    var data = (window.TALA && window.TALA.glazes) || [];
    var grid = document.getElementById('glazeGrid');
    var pop = document.getElementById('glazePopover');
    if (!grid || !pop || !data.length) return;
    var openId = null;
    var lastBtn = null;

    function place(btn) {
      var r = btn.getBoundingClientRect();
      var w = Math.min(300, window.innerWidth - 24);
      pop.style.width = w + 'px';
      var ph = pop.offsetHeight || 200;
      var left = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), window.innerWidth - w - 12);
      var top = r.bottom + 10;
      if (top + ph > window.innerHeight - 12) top = Math.max(12, r.top - ph - 10);
      pop.style.left = Math.round(left) + 'px';
      pop.style.top = Math.round(top) + 'px';
    }

    function close() {
      if (!openId) return;
      pop.classList.remove('is-open');
      pop.setAttribute('aria-hidden', 'true');
      var btn = grid.querySelector('[data-glaze="' + openId + '"]');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      openId = null;
    }

    function open(btn) {
      var g = data.filter(function (x) { return x.id === btn.getAttribute('data-glaze'); })[0];
      if (!g) return;
      close();
      openId = g.id;
      lastBtn = btn;
      document.getElementById('popTitle').textContent = g.name;
      document.getElementById('popNote').textContent = g.note;
      document.getElementById('popFiring').textContent = g.firing;
      document.getElementById('popClay').textContent = g.clay;
      document.getElementById('popThick').textContent = g.thickness;
      btn.setAttribute('aria-expanded', 'true');
      pop.classList.add('is-open');
      pop.setAttribute('aria-hidden', 'false');
      place(btn);
    }

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-glaze]');
      if (!btn) return;
      if (openId === btn.getAttribute('data-glaze')) { close(); return; }
      open(btn);
    });

    document.getElementById('popClose').addEventListener('click', close);

    document.addEventListener('pointerdown', function (e) {
      if (!openId) return;
      if (pop.contains(e.target)) return;
      if (e.target.closest && e.target.closest('[data-glaze]')) return;
      close();
    });

    document.addEventListener('keydown', function (e) {
      if (!openId) return;
      if (e.key === 'Escape') { close(); if (lastBtn) lastBtn.focus(); }
    });

    var placeRaf = 0;
    function follow() {
      if (placeRaf) return;
      placeRaf = requestAnimationFrame(function () {
        placeRaf = 0;
        if (!openId || !lastBtn) return;
        var r = lastBtn.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) { close(); return; }
        place(lastBtn);
      });
    }

    window.addEventListener('resize', function () {
      if (openId && lastBtn) place(lastBtn); else if (openId) close();
    });
    window.addEventListener('scroll', follow, { passive: true });
  })();

  /* ---------------- teaware rail ---------------- */
  (function rail() {
    var data = (window.TALA && window.TALA.teaware) || [];
    var host = document.getElementById('rail');
    if (!host || !data.length) return;
    var dots = document.getElementById('railDots');
    var nowEl = document.getElementById('railNow');
    var totalEl = document.getElementById('railTotal');
    var prev = document.getElementById('railPrev');
    var next = document.getElementById('railNext');

    function art(kind) {
      var stroke = 'fill="none" stroke="#7E9480" stroke-width="2" stroke-linejoin="round"';
      var body = 'fill="#E9F0E3"';
      var shade = 'fill="#CBD9C3"';
      switch (kind) {
        case 'kyusu':
          return '<svg viewBox="0 0 200 200" aria-hidden="true">' +
            '<ellipse cx="100" cy="158" rx="60" ry="7" fill="#14261C" opacity="0.08"/>' +
            '<path d="M48 112c0-24 24-36 52-36s52 12 52 36c0 26-24 40-52 40s-52-14-52-40Z" ' + body + ' stroke="#7E9480" stroke-width="2"/>' +
            '<ellipse cx="100" cy="77" rx="30" ry="7" fill="#D7E3CE" stroke="#7E9480" stroke-width="2"/>' +
            '<circle cx="100" cy="69" r="5" fill="#B7C9AF" stroke="#7E9480" stroke-width="1.6"/>' +
            '<path d="M150 100c30-2 34 22 20 30" ' + stroke + ' stroke-linecap="round" stroke-width="9"/>' +
            '<path d="M52 104c-18 2-26 12-28 24-2 8 6 10 9 4 3-7 7-13 19-15" ' + body + ' stroke="#7E9480" stroke-width="2"/>' +
            '<path d="M70 152h60" stroke="#7E9480" stroke-width="1.2" opacity="0.5"/></svg>';
        case 'yunomi':
          return '<svg viewBox="0 0 200 200" aria-hidden="true">' +
            '<ellipse cx="70" cy="158" rx="26" ry="6" fill="#14261C" opacity="0.08"/>' +
            '<ellipse cx="128" cy="166" rx="26" ry="6" fill="#14261C" opacity="0.08"/>' +
            '<path d="M48 74c0 46 6 74 22 74s22-28 22-74Z" ' + body + ' stroke="#7E9480" stroke-width="2"/>' +
            '<ellipse cx="70" cy="74" rx="22" ry="6" fill="#D7E3CE" stroke="#7E9480" stroke-width="2"/>' +
            '<path d="M106 82c0 46 6 74 22 74s22-28 22-74Z" ' + body + ' stroke="#7E9480" stroke-width="2"/>' +
            '<ellipse cx="128" cy="82" rx="22" ry="6" fill="#D7E3CE" stroke="#7E9480" stroke-width="2"/>' +
            '<path d="M48 118h44M106 124h44" stroke="#7E9480" stroke-width="1" opacity="0.4"/></svg>';
        case 'pitcher':
          return '<svg viewBox="0 0 200 200" aria-hidden="true">' +
            '<ellipse cx="100" cy="166" rx="40" ry="7" fill="#14261C" opacity="0.08"/>' +
            '<path d="M68 66h64l-4 88c-1 9-56 9-56 0Z" ' + body + ' stroke="#7E9480" stroke-width="2"/>' +
            '<path d="M68 66c0 12 64 12 64 0" fill="#D7E3CE" stroke="#7E9480" stroke-width="2"/>' +
            '<path d="M58 68c0 12 84 12 84 0" ' + stroke + '/>' +
            '<path d="M132 70c16 2 20 14 18 26-2 10-10 14-16 14" ' + stroke + ' stroke-width="7"/>' +
            '<path d="M72 154h56" stroke="#7E9480" stroke-width="1" opacity="0.45"/></svg>';
        case 'gaiwan':
          return '<svg viewBox="0 0 200 200" aria-hidden="true">' +
            '<ellipse cx="100" cy="158" rx="62" ry="9" fill="#14261C" opacity="0.07"/>' +
            '<ellipse cx="100" cy="146" rx="52" ry="12" ' + body + ' stroke="#7E9480" stroke-width="2"/>' +
            '<path d="M52 120c4 18 22 26 48 26s44-8 48-26Z" ' + body + ' stroke="#7E9480" stroke-width="2"/>' +
            '<ellipse cx="100" cy="120" rx="48" ry="12" fill="#D7E3CE" stroke="#7E9480" stroke-width="2"/>' +
            '<path d="M58 98c4-16 80-16 84 0" fill="#E9F0E3" stroke="#7E9480" stroke-width="2"/>' +
            '<ellipse cx="100" cy="98" rx="42" ry="9" fill="#D7E3CE" stroke="#7E9480" stroke-width="2"/>' +
            '<circle cx="100" cy="84" r="7" fill="#B7C9AF" stroke="#7E9480" stroke-width="1.8"/></svg>';
        case 'vase':
          return '<svg viewBox="0 0 200 200" aria-hidden="true">' +
            '<ellipse cx="100" cy="172" rx="34" ry="6" fill="#14261C" opacity="0.08"/>' +
            '<path d="M84 44h32c2 20-6 28-4 44 4 30 16 46 12 70-2 12-44 12-46 0-4-24 8-40 12-70 2-16-8-24-6-44Z" ' + body + ' stroke="#7E9480" stroke-width="2"/>' +
            '<ellipse cx="100" cy="44" rx="16" ry="5" fill="#D7E3CE" stroke="#7E9480" stroke-width="2"/>' +
            '<path d="M76 112c16 10 32 10 48 0" ' + stroke + ' opacity="0.5"/>' +
            '<path d="M80 152c14 6 26 6 40 0" stroke="#7E9480" stroke-width="1" opacity="0.4"/></svg>';
        default:
          return '<svg viewBox="0 0 200 200" aria-hidden="true">' +
            '<ellipse cx="100" cy="156" rx="56" ry="7" fill="#14261C" opacity="0.08"/>' +
            '<path d="M44 100c2 32 26 50 56 50s54-18 56-50Z" ' + body + ' stroke="#7E9480" stroke-width="2"/>' +
            '<ellipse cx="100" cy="100" rx="56" ry="14" fill="#D7E3CE" stroke="#7E9480" stroke-width="2"/>' +
            '<ellipse cx="100" cy="102" rx="45" ry="10" fill="#C3D2BB"/>' +
            '<path d="M74 148c8 6 44 6 52 0" ' + stroke + '/>' +
            '<path d="M84 86c-6-8 6-12 0-20M108 82c-6-8 6-12 0-20" stroke="#7E9480" stroke-width="1.4" fill="none" opacity="0.45" stroke-linecap="round"/></svg>';
      }
    }

    function card(t, i) {
      return '<article class="rail__item" data-slide="' + i + '">' +
        '<div class="rail__fig">' + art(t.art) + '</div>' +
        '<div class="rail__meta"><h3>' + t.name + '</h3><span>' + t.kind + '</span></div>' +
        '<p>' + t.text + '</p>' +
        '<p class="rail__price">' + t.price + ' kr <em>' + t.spec + '</em></p>' +
        '</article>';
    }

    host.innerHTML = data.map(card).join('');
    totalEl.textContent = String(data.length).padStart(2, '0');

    function step() {
      var first = host.querySelector('.rail__item');
      var gap = parseFloat(getComputedStyle(host).columnGap || getComputedStyle(host).gap) || 16;
      return first ? first.getBoundingClientRect().width + gap : 300;
    }

    function positions() {
      var usable = host.scrollWidth - host.clientWidth;
      if (usable <= 4) return 1;
      return Math.ceil(usable / step()) + 1;
    }

    function buildDots() {
      var n = positions();
      dots.innerHTML = '';
      for (var i = 0; i < n; i++) {
        var b = document.createElement('button');
        b.className = 'dot';
        b.type = 'button';
        b.setAttribute('data-dot', String(i));
        b.setAttribute('aria-label', 'Scroll position ' + (i + 1) + ' of ' + n);
        b.setAttribute('aria-current', i === 0 ? 'true' : 'false');
        dots.appendChild(b);
      }
      totalEl.textContent = String(n).padStart(2, '0');
      paint(index());
    }

    function index() {
      var usable = host.scrollWidth - host.clientWidth;
      var n = positions();
      if (usable <= 4) return 0;
      if (host.scrollLeft >= usable - 4) return n - 1;
      var i = Math.round(host.scrollLeft / step());
      return Math.min(n - 1, Math.max(0, i));
    }

    function paint(i) {
      var n = positions();
      i = Math.min(n - 1, Math.max(0, i));
      nowEl.textContent = String(i + 1).padStart(2, '0');
      Array.prototype.forEach.call(dots.children, function (d, k) {
        d.setAttribute('aria-current', k === i ? 'true' : 'false');
        d.setAttribute('aria-selected', k === i ? 'true' : 'false');
      });
      prev.disabled = i === 0;
      next.disabled = i === n - 1;
    }

    if (dots.hasAttribute('role')) dots.setAttribute('role', 'group');

    function go(i) {
      var n = positions();
      i = Math.min(n - 1, Math.max(0, i));
      host.scrollTo({ left: i * step(), behavior: reduce ? 'auto' : 'smooth' });
      paint(i);
    }

    prev.addEventListener('click', function () { go(index() - 1); });
    next.addEventListener('click', function () { go(index() + 1); });
    dots.addEventListener('click', function (e) {
      var d = e.target.closest('[data-dot]');
      if (d) go(parseInt(d.getAttribute('data-dot'), 10));
    });

    host.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index() - 1); }
      if (e.key === 'Home') { e.preventDefault(); go(0); }
      if (e.key === 'End') { e.preventDefault(); go(data.length - 1); }
    });

    var st = 0;
    host.addEventListener('scroll', function () {
      clearTimeout(st);
      st = setTimeout(function () { paint(index()); }, 80);
    }, { passive: true });

    window.addEventListener('resize', function () { buildDots(); });
    buildDots();
  })();
})();
