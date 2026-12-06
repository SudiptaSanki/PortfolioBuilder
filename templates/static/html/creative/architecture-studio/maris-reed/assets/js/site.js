/* Maris & Reed, site scripts.
   Each module waits for its own elements, so one file serves all four pages. */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var INK = '#182635';
  var PAPER = '#cee6f2';
  var WHITE = '#ffffff';

  /* --------------------------------------------------------------- header */
  var head = $('#site-head');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* --------------------------------------------------------------- drawer */
  var drawer = $('#drawer');
  var menuOpen = $('#menu-open');
  var menuClose = $('#menu-close');
  var menuIsOpen = false;

  function setMenu(open, returnFocus) {
    if (!drawer || !menuOpen) return;
    menuIsOpen = open;
    drawer.dataset.open = open ? 'true' : 'false';
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    menuOpen.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuOpen.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Open menu';
    if (open) {
      drawer.removeAttribute('inert');
      document.body.style.overflow = 'hidden';
      var first = drawer.querySelector('.drawer-nav a');
      if (first) window.setTimeout(function () { first.focus(); }, 90);
    } else {
      drawer.setAttribute('inert', '');
      if (!document.body.classList.contains('spec-open')) document.body.style.overflow = '';
      if (returnFocus) menuOpen.focus();
    }
  }

  if (menuOpen) menuOpen.addEventListener('click', function () { setMenu(true, false); });
  if (menuClose) menuClose.addEventListener('click', function () { setMenu(false, true); });
  if (drawer) {
    $$('.drawer-nav a', drawer).forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false, false); });
    });
    drawer.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var items = $$('a[href], button:not([disabled])', drawer).filter(function (el) {
        return el.offsetParent !== null;
      });
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  var lastWidth = window.innerWidth;
  window.addEventListener('resize', function () {
    var width = window.innerWidth;
    if (width !== lastWidth) {
      lastWidth = width;
      if (menuIsOpen && width > 980) setMenu(false, false);
      if (specIsOpen && width > 720) { /* the sheet stays useful on a wide screen */ }
    }
  });

  /* --------------------------------------------------------------- reveals */
  var revealEls = $$('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      var revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revealIO.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
      revealEls.forEach(function (el) { revealIO.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  /* ---------------------------------------------------------- tide section */
  function initTide() {
    var canvas = $('#tide-section');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var W = 0, H = 0, raf = null, visible = true, start = performance.now();

    function size() {
      var rect = canvas.getBoundingClientRect();
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(280, rect.width);
      H = Math.max(150, rect.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function text(str, x, y, opts) {
      var o = opts || {};
      ctx.save();
      ctx.font = (o.weight || 500) + ' ' + (o.size || 8) + 'px "JetBrains Mono", ui-monospace, monospace';
      if (ctx.letterSpacing !== undefined) ctx.letterSpacing = (o.track || 0.08) + 'em';
      ctx.fillStyle = o.color || 'rgba(24,38,53,.72)';
      ctx.textAlign = o.align || 'left';
      ctx.textBaseline = o.baseline || 'alphabetic';
      ctx.fillText(str, x, y);
      ctx.restore();
    }

    function paint(now) {
      ctx.clearRect(0, 0, W, H);

      var padL = Math.max(28, W * 0.042);
      var padR = Math.max(36, W * 0.05);
      var padT = Math.max(26, H * 0.1);
      var padB = Math.max(40, H * 0.13);
      var deckY = padT + (H - padT - padB) * 0.22;
      var bedY = H - padB * 0.62;
      var wallX = padL + (W - padL - padR) * 0.33;
      var waterRight = W - padR;
      var highY = deckY + (bedY - deckY) * 0.26;
      var lowY = deckY + (bedY - deckY) * 0.58;

      // drawing grid
      ctx.save();
      ctx.strokeStyle = 'rgba(24,38,53,.055)';
      ctx.lineWidth = 1;
      for (var gx = padL; gx < waterRight; gx += 26) {
        ctx.beginPath(); ctx.moveTo(Math.round(gx) + 0.5, padT - 6); ctx.lineTo(Math.round(gx) + 0.5, bedY + 10); ctx.stroke();
      }
      for (var gy = padT - 6; gy < bedY + 10; gy += 26) {
        ctx.beginPath(); ctx.moveTo(padL, Math.round(gy) + 0.5); ctx.lineTo(waterRight, Math.round(gy) + 0.5); ctx.stroke();
      }
      ctx.restore();

      var t = reduce ? 0.66 : ((now - start) / 1000 % 15) / 15;
      var tide = 0.5 - 0.5 * Math.cos(t * Math.PI * 2); // 0 at low, 1 at high
      var levelY = lowY - (lowY - highY) * tide;

      // water
      var grad = ctx.createLinearGradient(0, levelY, 0, bedY);
      grad.addColorStop(0, 'oklch(0.9 0.04 232)');
      grad.addColorStop(1, 'oklch(0.73 0.08 236)');
      ctx.save();
      ctx.beginPath();
      ctx.rect(wallX, levelY, waterRight - wallX, bedY - levelY);
      ctx.clip();
      ctx.fillStyle = grad;
      ctx.fillRect(wallX, levelY, waterRight - wallX, bedY - levelY);
      ctx.strokeStyle = 'rgba(255,255,255,.45)';
      ctx.lineWidth = 1;
      for (var wl = 1; wl <= 3; wl++) {
        var wy = levelY + wl * ((bedY - levelY) / 5);
        ctx.beginPath();
        for (var wx = wallX; wx <= waterRight; wx += 4) {
          var amp = 2.2 - wl * 0.45;
          var yy = wy + Math.sin((wx + now / 90 + wl * 40) / 26) * amp;
          if (wx === wallX) ctx.moveTo(wx, yy); else ctx.lineTo(wx, yy);
        }
        ctx.stroke();
      }
      ctx.restore();

      // wall mass
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(padL, deckY);
      ctx.lineTo(wallX, deckY);
      ctx.lineTo(wallX, bedY);
      ctx.lineTo(padL, bedY);
      ctx.closePath();
      ctx.fillStyle = '#e3eff7';
      ctx.fill();
      ctx.clip();
      ctx.strokeStyle = 'rgba(24,38,53,.22)';
      ctx.lineWidth = 0.7;
      for (var hx = padL - (bedY - deckY); hx < wallX + 20; hx += 12) {
        ctx.beginPath();
        ctx.moveTo(hx, bedY);
        ctx.lineTo(hx + (bedY - deckY) + 20, deckY - 12);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(24,38,53,.16)';
      for (var cy = deckY + 34; cy < bedY; cy += 38) {
        ctx.beginPath();
        ctx.moveTo(padL, cy); ctx.lineTo(wallX, cy);
        ctx.stroke();
      }
      ctx.restore();

      // culvert through the wall, with the gate flap
      var midY = (highY + lowY) / 2;
      var gateH = Math.max(11, (bedY - deckY) * 0.1);
      var gateTop = midY - gateH / 2;
      var gateBot = midY + gateH / 2;
      ctx.save();
      ctx.fillStyle = '#e9f4fa';
      ctx.fillRect(padL + 22, gateTop, wallX - (padL + 22), gateH);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(padL + 22, gateTop); ctx.lineTo(wallX, gateTop);
      ctx.moveTo(padL + 22, gateBot); ctx.lineTo(wallX, gateBot);
      ctx.stroke();
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(wallX - 15, gateTop + 1); ctx.lineTo(wallX - 2, gateBot - 1);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(wallX - 3, gateTop + 1.5, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = '#e3867d';
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // coping, wall face, ground
      ctx.save();
      ctx.fillStyle = '#f4fafd';
      ctx.fillRect(padL - 5, deckY - 9, wallX - padL + 15, 9);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.1;
      ctx.strokeRect(padL - 5, deckY - 9, wallX - padL + 15, 9);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(wallX, deckY - 9); ctx.lineTo(wallX, bedY);
      ctx.stroke();
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padL - 12, deckY - 9); ctx.lineTo(padL - 5, deckY - 9);
      ctx.stroke();
      ctx.restore();

      // railing
      ctx.save();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      var railTop = deckY - 42;
      for (var rx = padL + 8; rx < wallX - 8; rx += 34) {
        ctx.beginPath(); ctx.moveTo(rx, deckY - 9); ctx.lineTo(rx, railTop); ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(padL + 2, railTop); ctx.lineTo(wallX - 2, railTop);
      ctx.moveTo(padL + 2, railTop + 16); ctx.lineTo(wallX - 2, railTop + 16);
      ctx.stroke();
      ctx.restore();

      // seabed
      ctx.save();
      ctx.strokeStyle = INK;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(wallX, bedY);
      ctx.lineTo(waterRight, bedY);
      ctx.stroke();
      ctx.restore();

      // riprap at the foot of the wall
      ctx.save();
      ctx.fillStyle = '#b7d2e2';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 0.8;
      [[wallX + 4, bedY - 4, 15, 7], [wallX + 22, bedY - 2, 19, 9], [wallX + 42, bedY - 5, 11, 6]].forEach(function (st) {
        ctx.beginPath();
        ctx.ellipse(st[0], st[1], st[2], st[3], -0.16, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      });
      ctx.restore();

      // tide line
      ctx.save();
      ctx.strokeStyle = '#e3867d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wallX, levelY);
      ctx.lineTo(waterRight, levelY);
      ctx.stroke();
      ctx.setLineDash([3, 4]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(waterRight, levelY);
      ctx.lineTo(waterRight + 18, levelY);
      ctx.stroke();
      ctx.restore();

      // high and low water marks
      ctx.save();
      ctx.strokeStyle = 'rgba(24,38,53,.34)';
      ctx.lineWidth = 0.8;
      ctx.setLineDash([2, 4]);
      [highY, lowY].forEach(function (y) {
        ctx.beginPath();
        ctx.moveTo(wallX + 8, y);
        ctx.lineTo(waterRight, y);
        ctx.stroke();
      });
      ctx.restore();
      text('MHW 3.1', waterRight - 4, highY - 6, { size: 6.5, track: 0.06, align: 'right' });
      text('MLW 0.4', waterRight - 4, lowY - 6, { size: 6.5, track: 0.06, align: 'right' });

      // dimension line
      var dimX = W - 13;
      ctx.save();
      ctx.strokeStyle = 'rgba(24,38,53,.5)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(dimX, deckY - 9); ctx.lineTo(dimX, bedY);
      ctx.moveTo(dimX - 4, deckY - 9); ctx.lineTo(dimX + 1, deckY - 9);
      ctx.moveTo(dimX - 4, bedY); ctx.lineTo(dimX + 1, bedY);
      ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.translate(dimX - 5, (deckY + bedY) / 2);
      ctx.rotate(-Math.PI / 2);
      text('4.2 m', 0, 0, { size: 6.5, align: 'center', track: 0.06 });
      ctx.restore();

      // scale bar
      var sbX = padL;
      var sbY = H - 10;
      ctx.save();
      ctx.strokeStyle = 'rgba(24,38,53,.6)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(sbX, sbY); ctx.lineTo(sbX + 90, sbY);
      ctx.moveTo(sbX, sbY - 4); ctx.lineTo(sbX, sbY + 3);
      ctx.moveTo(sbX + 45, sbY - 4); ctx.lineTo(sbX + 45, sbY + 3);
      ctx.moveTo(sbX + 90, sbY - 4); ctx.lineTo(sbX + 90, sbY + 3);
      ctx.stroke();
      ctx.restore();
      text('0', sbX - 1, sbY - 6, { size: 6 });
      text('1 m', sbX + 82, sbY - 6, { size: 6 });

      // section markers
      ctx.save();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(padL + 8, padT - 12, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      text('A', padL + 8, padT - 9, { size: 7, align: 'center', color: INK });
      text('SECTION A-A  /  TIDE GATE', padL + 24, padT - 9, { size: 7, color: 'rgba(24,38,53,.6)' });
    }

    function loop(now) {
      paint(now);
      raf = null;
      if (!reduce && visible) raf = requestAnimationFrame(loop);
    }

    size();
    loop(performance.now());

    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(function () { size(); if (!raf) paint(performance.now()); });
      ro.observe(canvas.parentElement);
    } else {
      window.addEventListener('resize', function () { size(); if (!raf) paint(performance.now()); });
    }

    if ('IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible = entry.isIntersecting;
          if (visible && !raf && !reduce) raf = requestAnimationFrame(loop);
        });
      }, { threshold: 0.01 });
      cio.observe(canvas);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        visible = false;
        if (raf) { cancelAnimationFrame(raf); raf = null; }
      } else if (!reduce) {
        visible = true;
        if (!raf) raf = requestAnimationFrame(loop);
      }
    });
  }
  initTide();

  /* ------------------------------------------------------- filters + specs */
  var rows = $$('.row');
  var chips = $$('.chip[data-filter]');
  var countEl = $('#count');
  var emptyEl = $('#empty');

  function visibleRows() {
    return rows.filter(function (row) {
      var li = row.closest('li');
      return li && !li.hidden;
    });
  }

  function applyFilter(name) {
    var shown = 0;
    rows.forEach(function (row) {
      var li = row.closest('li');
      var match = name === 'all' || row.dataset.catkey === name;
      if (li) li.hidden = !match;
      if (match) shown += 1;
    });
    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.dataset.filter === name ? 'true' : 'false');
    });
    if (countEl) {
      countEl.innerHTML = '<b>' + shown + '</b> ' + (shown === 1 ? 'project' : 'projects');
    }
    if (emptyEl) emptyEl.hidden = shown !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () { applyFilter(chip.dataset.filter); });
  });
  if (rows.length && chips.length) applyFilter('all');

  var spec = $('#spec');
  var specBackdrop = $('#spec-backdrop');
  var specClose = $('#spec-close');
  var specNext = $('#spec-next');
  var specScroll = $('#spec-scroll');
  var specIsOpen = false;
  var lastTrigger = null;
  var currentIndex = -1;

  function fillSpec(row) {
    var d = row.dataset;
    var set = function (id, value) {
      var el = document.getElementById(id);
      if (el) el.textContent = value || '';
    };
    var cat = d.cat || '';
    var year = d.year || '';
    set('spec-num', (row.querySelector('.row-num') ? row.querySelector('.row-num').textContent : '') + ' / ' + String(rows.length).padStart(2, '0'));
    set('spec-cat', cat + ' \u00b7 ' + year);
    set('spec-title', d.title);
    set('spec-client', (d.client || '') + (d.loc ? ', ' + d.loc : ''));
    set('spec-d-client', d.client);
    set('spec-d-loc', d.loc);
    set('spec-d-role', d.role);
    set('spec-d-mat', d.materials);
    set('spec-d-dim', d.dimensions);
    set('spec-d-status', d.status);
    set('spec-p1', d.desc1);
    set('spec-p2', d.desc2);

    var fig = $('#spec-figure');
    var source = row.querySelector('.row-media svg');
    if (fig && source) {
      fig.innerHTML = '';
      var clone = source.cloneNode(true);
      clone.removeAttribute('aria-hidden');
      clone.setAttribute('aria-hidden', 'true');
      fig.appendChild(clone);
    }
    if (specScroll) specScroll.scrollTop = 0;
  }

  function openSpec(row) {
    if (!spec || !specBackdrop) return;
    lastTrigger = row;
    currentIndex = visibleRows().indexOf(row);
    fillSpec(row);
    specBackdrop.hidden = false;
    spec.removeAttribute('inert');
    spec.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('spec-open');
    requestAnimationFrame(function () {
      spec.dataset.open = 'true';
      specBackdrop.dataset.open = 'true';
      specIsOpen = true;
      var title = $('#spec-title');
      window.setTimeout(function () { if (title) title.focus(); }, 80);
    });
  }

  function closeSpec() {
    if (!spec || !specBackdrop || !specIsOpen) return;
    specIsOpen = false;
    spec.dataset.open = 'false';
    specBackdrop.dataset.open = 'false';
    spec.setAttribute('aria-hidden', 'true');
    spec.setAttribute('inert', '');
    document.body.classList.remove('spec-open');
    if (!menuIsOpen) document.body.style.overflow = '';
    window.setTimeout(function () { specBackdrop.hidden = true; }, 360);
    if (lastTrigger) lastTrigger.focus();
  }

  rows.forEach(function (row) {
    row.addEventListener('click', function () { openSpec(row); });
  });
  if (specClose) specClose.addEventListener('click', closeSpec);
  if (specBackdrop) specBackdrop.addEventListener('click', closeSpec);
  if (specNext) {
    specNext.addEventListener('click', function () {
      var list = visibleRows();
      if (!list.length) return;
      currentIndex = (currentIndex + 1) % list.length;
      var row = list[currentIndex];
      fillSpec(row);
      if (specScroll) specScroll.scrollTop = 0;
      var title = $('#spec-title');
      if (title) { title.setAttribute('tabindex', '-1'); title.focus(); }
    });
  }

  if (spec) {
    spec.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeSpec(); return; }
      if (e.key !== 'Tab') return;
      var items = $$('a[href], button:not([disabled])', spec).filter(function (el) { return el.offsetParent !== null; });
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (specIsOpen) { e.preventDefault(); closeSpec(); }
    else if (menuIsOpen) { e.preventDefault(); setMenu(false, true); }
  });

  /* ------------------------------------------------------------- contrast */
  function readColor(str) {
    if (!str) return null;
    var m = str.match(/rgba?\(([^)]+)\)/i);
    if (!m) {
      var probe = document.createElement('span');
      probe.style.color = str;
      document.body.appendChild(probe);
      var resolved = getComputedStyle(probe).color;
      probe.remove();
      m = resolved.match(/rgba?\(([^)]+)\)/i);
      if (!m) return null;
    }
    var parts = m[1].split(/[,\s/]+/).filter(Boolean).map(parseFloat);
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  }

  function over(fg, bg) {
    var a = fg.a + bg.a * (1 - fg.a);
    if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
    return {
      r: (fg.r * fg.a + bg.r * bg.a * (1 - fg.a)) / a,
      g: (fg.g * fg.a + bg.g * bg.a * (1 - fg.a)) / a,
      b: (fg.b * fg.a + bg.b * bg.a * (1 - fg.a)) / a,
      a: a
    };
  }

  function surfaceOf(el) {
    var node = el;
    var stack = [];
    while (node && node.nodeType === 1) {
      var c = readColor(getComputedStyle(node).backgroundColor);
      if (c && c.a > 0) {
        stack.push(c);
        if (c.a >= 0.999) break;
      }
      node = node.parentElement;
    }
    if (!stack.length) return { r: 255, g: 255, b: 255, a: 1 };
    var base = stack[stack.length - 1];
    if (base.a < 1) base = { r: 255, g: 255, b: 255, a: 1 };
    for (var i = stack.length - 2; i >= 0; i--) base = over(stack[i], base);
    return base;
  }

  function luminance(c) {
    var f = function (v) {
      v = v / 255;
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }

  function contrast(a, b) {
    var la = luminance(a), lb = luminance(b);
    var hi = Math.max(la, lb), lo = Math.min(la, lb);
    return (hi + 0.05) / (lo + 0.05);
  }

  function css(c) {
    return 'rgb(' + Math.round(c.r) + ',' + Math.round(c.g) + ',' + Math.round(c.b) + ')';
  }

  function badgeFor(ratio) {
    if (ratio >= 7) return { level: 'AAA', text: 'AAA' };
    if (ratio >= 4.5) return { level: 'AA', text: 'AA' };
    if (ratio >= 3) return { level: 'large', text: 'AA large' };
    return { level: 'fail', text: 'fail' };
  }

  /* -------------------------------------------------------------- button lab */
  var lab = $('[data-lab]');
  var labNote = $('#lab-note');
  var labNotes = {
    ruby: 'Perforated stamp buttons. Ruby ground, white label, a dashed inner rule that tightens on hover.',
    coral: 'Soft pill controls. Coral and peach grounds with an ink label and a full radius.',
    outline: 'Outline controls that fill from the bottom on hover. Ink label, ink rule, no fill at rest.'
  };

  function measure() {
    if (!lab) return;
    var pairs = [
      ['.lab-primary', '[data-ratio]', '[data-badge]', '[data-chip="label"]', '[data-chip="surface"]'],
      ['.lab-secondary', '[data-ratio2]', '[data-badge2]', '[data-chip="label2"]', '[data-chip="surface2"]'],
      ['.lab-ghost', '[data-ratio3]', '[data-badge3]', '[data-chip="label3"]', '[data-chip="surface3"]']
    ];
    pairs.forEach(function (p) {
      var btn = lab.querySelector(p[0]);
      if (!btn) return;
      var label = readColor(getComputedStyle(btn).color) || { r: 0, g: 0, b: 0, a: 1 };
      var surface = surfaceOf(btn);
      var ratio = contrast(label, surface);
      var ratioEl = lab.querySelector(p[1]);
      var badgeEl = lab.querySelector(p[2]);
      var chipLabel = lab.querySelector(p[3]);
      var chipSurface = lab.querySelector(p[4]);
      if (ratioEl) ratioEl.textContent = ratio.toFixed(2) + ':1';
      if (badgeEl) {
        var b = badgeFor(ratio);
        badgeEl.textContent = b.text;
        badgeEl.dataset.level = b.level;
      }
      if (chipLabel) chipLabel.style.background = css(label);
      if (chipSurface) chipSurface.style.background = css(surface);
    });

    var primary = lab.querySelector('.lab-primary');
    var borderEl = lab.querySelector('[data-border-ratio]');
    if (primary && borderEl) {
      var bc = readColor(getComputedStyle(primary).borderTopColor);
      var bg = surfaceOf(primary);
      if (!bc || bc.a === 0) {
        borderEl.textContent = 'none';
      } else {
        var solid = over(bc, bg);
        var br = contrast(solid, bg);
        borderEl.textContent = br <= 1.05 ? 'same as surface' : br.toFixed(2) + ':1';
      }
    }
  }

  function setSkin(name) {
    if (!lab) return;
    lab.classList.add('is-measuring');
    lab.dataset.skin = name;
    void lab.offsetWidth;
    $$('[data-skin-set]', lab).forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.skinSet === name ? 'true' : 'false');
    });
    if (labNote && labNotes[name]) labNote.textContent = labNotes[name];
    measure();
    void lab.offsetWidth;
    lab.classList.remove('is-measuring');
  }

  if (lab) {
    $$('[data-skin-set]', lab).forEach(function (b) {
      b.addEventListener('click', function () { setSkin(b.dataset.skinSet); });
    });
    // measure after layout and after fonts settle
    measure();
    window.setTimeout(measure, 120);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  }

  /* ------------------------------------------------------------ swatches */
  var swatches = $$('[data-swatch-ink], [data-swatch-paper], [data-swatch-white]');
  swatches.forEach(function (el) {
    var hex = el.dataset.swatchInk || el.dataset.swatchPaper || el.dataset.swatchWhite;
    var against = el.dataset.swatchInk ? INK : el.dataset.swatchPaper ? PAPER : WHITE;
    var fg = readColor(hex), bg = readColor(against);
    if (!fg || !bg) return;
    var r = contrast(fg, bg).toFixed(2);
    var prefix = el.dataset.swatchInk ? 'Ink ' : el.dataset.swatchPaper ? 'Paper ' : 'White ';
    el.textContent = prefix + r + ':1';
  });

  /* ------------------------------------------------------------------ form */
  var form = $('#brief');
  if (form) {
    var status = $('#form-status');
    var submit = $('#submit-brief');
    var counter = $('#message-count');
    var message = $('#message');
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    var rules = {
      name: function (el) { return el.value.trim().length >= 2 ? '' : 'Please add a name.'; },
      email: function (el) { return emailRe.test(el.value.trim()) ? '' : 'That email looks incomplete.'; },
      type: function (el) { return el.value ? '' : 'Choose the kind of project.'; },
      budget: function (el) { return el.value ? '' : 'Choose a range, or pick Not sure yet.'; },
      timeline: function (el) { return el.value ? '' : 'Choose a timing.'; },
      message: function (el) { return el.value.trim().length >= 20 ? '' : 'A sentence or two, at least 20 characters.'; },
      consent: function (el) { return el.checked ? '' : 'Tick the box so we can keep and answer this.'; }
    };

    var fieldIds = ['name', 'email', 'type', 'budget', 'timeline', 'message', 'consent'];

    function showError(el) {
      var rule = rules[el.id];
      if (!rule) return true;
      var msg = rule(el);
      var wrap = el.closest('[data-field]');
      var err = document.getElementById(el.id + '-err');
      if (wrap) wrap.dataset.invalid = msg ? 'true' : 'false';
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg;
      return !msg;
    }

    fieldIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('blur', function () { showError(el); });
      var evt = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, function () {
        if (el.getAttribute('aria-invalid') === 'true') showError(el);
      });
    });

    if (message && counter) {
      var updateCount = function () {
        counter.textContent = message.value.length + ' / 1200';
      };
      message.addEventListener('input', updateCount);
      updateCount();
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      var bad = 0;
      fieldIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        if (!showError(el)) {
          bad += 1;
          if (!firstBad) firstBad = el;
        }
      });
      if (firstBad) {
        if (status) status.textContent = bad + (bad === 1 ? ' field needs a look.' : ' fields need a look.');
        firstBad.focus();
        return;
      }
      if (status) status.textContent = '';

      var original = submit ? submit.innerHTML : '';
      if (submit) {
        submit.disabled = true;
        submit.innerHTML = 'Sending';
      }

      window.setTimeout(function () {
        var get = function (id) {
          var el = document.getElementById(id);
          return el ? el.value.trim() : '';
        };
        var ref = 'MR-26-' + String(Math.floor(1000 + Math.random() * 8999));
        var set = function (id, value) {
          var el = document.getElementById(id);
          if (el) el.textContent = value;
        };
        set('ref-code', ref);
        set('sum-name', get('name'));
        set('sum-email', get('email'));
        set('sum-type', get('type'));
        set('sum-budget', get('budget'));
        set('sum-timeline', get('timeline'));

        var body = [
          'Name: ' + get('name'),
          'Email: ' + get('email'),
          get('org') ? 'Harbour or company: ' + get('org') : '',
          'Project: ' + get('type'),
          'Budget: ' + get('budget'),
          'Timing: ' + get('timeline'),
          'Reference: ' + ref,
          '',
          get('message')
        ].filter(function (line) { return line !== ''; }).join('\n');

        var mail = $('#send-mail');
        if (mail) {
          mail.href = 'mailto:studio@marisreed.com?subject=' +
            encodeURIComponent('Project brief: ' + get('type') + ', ' + get('name')) +
            '&body=' + encodeURIComponent(body);
        }

        form.hidden = true;
        var done = $('#success');
        if (done) {
          done.hidden = false;
          var heading = $('#done-title');
          if (heading) {
            heading.setAttribute('tabindex', '-1');
            heading.focus();
          }
          done.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
        if (submit) {
          submit.disabled = false;
          submit.innerHTML = original;
        }
      }, 650);
    });

    var edit = $('#edit-brief');
    if (edit) {
      edit.addEventListener('click', function () {
        var done = $('#success');
        if (done) done.hidden = true;
        form.hidden = false;
        var name = $('#name');
        if (name) name.focus();
      });
    }
  }
})();
