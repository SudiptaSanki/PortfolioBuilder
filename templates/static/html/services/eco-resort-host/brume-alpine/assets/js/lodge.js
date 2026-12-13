/* Brume Alpine: webcam ticker, owl eyes, hut carousel, beds */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- webcam ticker ---------------- */
  var CAMS = [
    { name: 'Village square', alt: '1,640 m', kind: 'village', chip: 'CAM 01' },
    { name: 'Belvédère deck', alt: '2,120 m', kind: 'mid', chip: 'CAM 02' },
    { name: 'Summit ridge', alt: '2,858 m', kind: 'summit', chip: 'CAM 03' },
    { name: 'Gondola line', alt: '1,880 m', kind: 'cable', chip: 'CAM 04' },
    { name: 'North face', alt: '2,400 m', kind: 'north', chip: 'CAM 05' },
    { name: 'Lodge terrace', alt: '2,120 m', kind: 'terrace', chip: 'CAM 06' }
  ];

  var FEATURES = {
    village:
      '<g><rect x="22" y="104" width="24" height="16" fill="#1B2B44"/><path d="M18 104 34 92l16 12z" fill="#F8FCFF"/>' +
      '<rect x="28" y="109" width="5" height="6" fill="#F97316"/><rect x="38" y="109" width="5" height="6" fill="#F97316"/>' +
      '<rect x="58" y="108" width="30" height="14" fill="#243B55"/><path d="M54 108 73 96l19 12z" fill="#EAF3F9"/>' +
      '<rect x="64" y="112" width="6" height="6" fill="#F97316"/><rect x="78" y="112" width="6" height="6" fill="#F97316"/>' +
      '<path d="M104 124l7-24 7 24zM120 126l8-30 8 30z" fill="#122033"/></g>',
    mid:
      '<g><path d="M112 90v34" stroke="#0F172A" stroke-width="1.4"/><path d="M105 124 112 96l7 28" stroke="#0F172A" stroke-width="1.2" fill="none"/>' +
      '<rect x="150" y="102" width="56" height="22" fill="#1D3048"/><path d="M144 102 178 84l34 18z" fill="#F8FCFF"/>' +
      '<rect x="160" y="108" width="7" height="7" fill="#F97316"/><rect x="176" y="108" width="7" height="7" fill="#F97316"/><rect x="190" y="108" width="7" height="7" fill="#F97316"/>' +
      '<path d="M0 132h252" stroke="#EAF3F9" stroke-width="2"/></g>',
    summit:
      '<g><path d="M196 118V68" stroke="#0F172A" stroke-width="2"/><path d="M188 74h16M192 82h8M190 90h12" stroke="#0F172A" stroke-width="1.2"/>' +
      '<circle cx="196" cy="66" r="3" fill="#F97316"/><path d="M212 122l8-18 8 18z" fill="#DCE9F2" opacity=".7"/>' +
      '<path d="M0 84 62 40 118 86 174 52 252 92" fill="none" stroke="#0F172A" stroke-width="1.2" opacity=".5"/>' +
      '<path d="M0 87 62 43 118 89 174 55 252 95" fill="none" stroke="#0F172A" stroke-width="1" opacity=".35"/></g>',
    cable:
      '<g><path d="M-4 36 256 74" stroke="#0F172A" stroke-width="1.3" opacity=".6"/>' +
      '<path d="M-4 40 256 78" stroke="#0F172A" stroke-width="1" opacity=".4"/>' +
      '<path d="M58 132V70" stroke="#0F172A" stroke-width="2"/><path d="M52 132 58 86l6 46" stroke="#0F172A" stroke-width="1.2" fill="none"/>' +
      '<rect x="112" y="50" width="18" height="12" rx="2" fill="#F97316"/><path d="M121 50v-6" stroke="#0F172A" stroke-width="1.2"/>' +
      '<rect x="192" y="62" width="18" height="12" rx="2" fill="#F97316"/><path d="M201 62v-6" stroke="#0F172A" stroke-width="1.2"/>' +
      '<path d="M0 128h252" stroke="#EAF3F9" stroke-width="2"/></g>',
    north:
      '<g><path d="M84 128 150 44l46 84z" fill="#1B2B44" opacity=".55"/>' +
      '<path d="M150 44c-8 10-12 18-12 26 8-4 16-4 24 0 0-10-4-18-12-26z" fill="#F8FCFF" opacity=".85"/>' +
      '<path d="M180 128V96" stroke="#0F172A" stroke-width="1"/><path d="M180 96l6-8" stroke="#F97316" stroke-width="2"/>' +
      '<path d="M0 134h252" stroke="#EAF3F9" stroke-width="2"/></g>',
    terrace:
      '<g><path d="M22 112h208" stroke="#0F172A" stroke-width="2"/><path d="M34 112v10M98 112v10M162 112v10M226 112v10" stroke="#0F172A" stroke-width="1.3"/>' +
      '<rect x="140" y="88" width="46" height="8" fill="#1D3048"/><rect x="144" y="96" width="5" height="16" fill="#1D3048"/><rect x="178" y="96" width="5" height="16" fill="#1D3048"/>' +
      '<circle cx="204" cy="82" r="4" fill="#F97316" opacity=".9"/><path d="M204 86v12" stroke="#0F172A" stroke-width="1.2"/>' +
      '<path d="M64 104l6-12 6 12" fill="none" stroke="#0F172A" stroke-width="1.2"/></g>'
  };

  var PALETTE = {
    village: ['#385875', '#7996AF', '#4A6784', '#263F58'],
    mid: ['#2F4C69', '#6E8CA6', '#425E7B', '#223A52'],
    summit: ['#24405F', '#8CAABF', '#527394', '#1E3550'],
    cable: ['#3A5B77', '#7B98AF', '#4C6A86', '#274159'],
    north: ['#22394F', '#5E7C96', '#3A5670', '#1A2E44'],
    terrace: ['#3D5D78', '#82A0B6', '#526F8B', '#2A4359']
  };

  function camScene(kind) {
    var p = PALETTE[kind] || PALETTE.village;
    return '<svg viewBox="0 0 252 138" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="252" height="138" fill="' + p[0] + '"/>' +
      '<circle cx="198" cy="30" r="24" fill="#F8FBFF" opacity=".22"/>' +
      '<circle cx="198" cy="30" r="13" fill="#F8FBFF" opacity=".5"/>' +
      '<path d="M0 74 42 42 84 74 126 40 168 76 208 50 252 78V138H0Z" fill="' + p[1] + '"/>' +
      '<path d="M0 100Q56 82 118 96T252 92V138H0Z" fill="' + p[2] + '"/>' +
      '<path d="M0 120Q70 108 148 118T252 116V138H0Z" fill="' + p[3] + '"/>' +
      (FEATURES[kind] || '') +
      '</svg>';
  }

  function camHTML(cam, dupe) {
    return '<figure class="cam"' + (dupe ? ' aria-hidden="true"' : '') + '>' +
      '<div class="cam-scene">' +
        camScene(cam.kind) +
        '<span class="cam-chip"><i></i>' + cam.chip + '</span>' +
      '</div>' +
      '<figcaption><b>' + cam.name + '</b><span>' + cam.alt + ' · <span data-cam-time>08:42:10</span></span></figcaption>' +
    '</figure>';
  }

  var track = document.querySelector('[data-cam-track]');
  var ribbon = document.querySelector('[data-ribbon]');
  var toggle = document.querySelector('[data-ribbon-toggle]');
  var toggleLabel = document.querySelector('[data-ribbon-label]');
  var toggleIcon = document.querySelector('[data-ribbon-icon]');

  function clock() {
    var d = new Date();
    var p = function (n) { return n < 10 ? '0' + n : '' + n; };
    return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }
  function tickTimes() {
    document.querySelectorAll('[data-cam-time], [data-cam-updated]').forEach(function (el) {
      el.textContent = clock();
    });
  }

  if (track) {
    var html = CAMS.map(function (c) { return camHTML(c, false); }).join('');
    var dup = CAMS.map(function (c) { return camHTML(c, true); }).join('');
    track.innerHTML = html + dup;
    tickTimes();
    window.setInterval(tickTimes, 1000);

    var offset = 0, last = 0, raf = 0, paused = false, hover = false, visible = false;

    function wrapAt() {
      var el = track.children[CAMS.length];
      return el ? el.offsetLeft : track.scrollWidth / 2;
    }
    function frame(ts) {
      if (!last) last = ts;
      var dt = Math.min(0.06, (ts - last) / 1000);
      last = ts;
      if (!paused && !hover && visible) {
        offset += 22 * dt;
        var limit = wrapAt();
        if (offset >= limit) offset -= limit;
        track.style.transform = 'translate3d(' + (-offset).toFixed(1) + 'px,0,0)';
      }
      raf = window.requestAnimationFrame(frame);
    }
    function start() {
      if (reduce || raf) return;
      last = 0;
      raf = window.requestAnimationFrame(frame);
    }
    function stop() {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    }

    if (reduce) {
      if (toggle) { toggle.disabled = true; toggle.setAttribute('aria-pressed', 'true'); }
      if (toggleLabel) toggleLabel.textContent = 'Motion off';
    } else if (toggle) {
      toggle.addEventListener('click', function () {
        paused = !paused;
        toggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
        toggleLabel.textContent = paused ? 'Play' : 'Pause';
        toggleIcon.innerHTML = paused
          ? '<path d="M2 1l7 4-7 4z" fill="currentColor"/>'
          : '<path d="M2 1h2v8H2zM6 1h2v8H6z" fill="currentColor"/>';
      });
    }

    ribbon.addEventListener('mouseenter', function () { hover = true; });
    ribbon.addEventListener('mouseleave', function () { hover = false; });
    ribbon.addEventListener('focusin', function () { hover = true; });
    ribbon.addEventListener('focusout', function () { hover = false; });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible && !document.hidden) start(); else stop();
      }, { threshold: 0.05 });
      io.observe(ribbon);
    } else {
      visible = true;
      start();
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else if (visible) start();
    });
    window.addEventListener('resize', function () { offset = 0; track.style.transform = 'translate3d(0,0,0)'; });
  }

  /* ---------------- owl eyes ---------------- */
  var badge = document.querySelector('[data-owl]');
  if (badge) {
    var pupils = Array.prototype.slice.call(badge.querySelectorAll('[data-pupil]'));
    var bases = pupils.map(function (g) {
      var c = g.querySelector('circle');
      return { cx: Number(c.getAttribute('cx')), cy: Number(c.getAttribute('cy')) };
    });
    var fine = true;

    function trackEyes(e) {
      if (reduce || !fine) return;
      var r = badge.getBoundingClientRect();
      var cx = r.left + r.width / 2;
      var cy = r.top + r.height * 0.51;
      var dx = e.clientX - cx;
      var dy = e.clientY - cy;
      var dist = Math.sqrt(dx * dx + dy * dy) || 1;
      var mag = Math.min(7, dist / 26);
      var x = dx / dist * mag;
      var y = dy / dist * mag;
      pupils.forEach(function (g, i) {
        g.setAttribute('transform', 'translate(' + x.toFixed(2) + ' ' + y.toFixed(2) + ')');
      });
    }
    function resetEyes() {
      pupils.forEach(function (g) { g.setAttribute('transform', 'translate(0 0)'); });
    }
    window.addEventListener('pointermove', trackEyes, { passive: true });
    document.addEventListener('mouseleave', resetEyes);
    badge.addEventListener('pointerleave', resetEyes);
  }

  /* ---------------- hut carousel ---------------- */
  var hutTrack = document.querySelector('[data-hut-track]');
  if (hutTrack) {
    var cards = Array.prototype.slice.call(hutTrack.children);
    var prev = document.querySelector('[data-hut-prev]');
    var next = document.querySelector('[data-hut-next]');
    var dotsHost = document.querySelector('[data-hut-dots]');
    var counter = document.querySelector('[data-hut-count]');
    var index = 0;

    function perView() {
      var w = window.innerWidth;
      if (w <= 680) return 1;
      if (w <= 1020) return 2;
      return 3;
    }
    function maxIndex() { return Math.max(0, cards.length - perView()); }

    function layout(animate) {
      index = Math.max(0, Math.min(index, maxIndex()));
      var card = cards[0];
      var gap = 16;
      var step = card ? card.getBoundingClientRect().width + gap : 0;
      hutTrack.style.transition = animate === false || reduce ? 'none' : '';
      hutTrack.style.transform = 'translate3d(' + (-index * step).toFixed(1) + 'px,0,0)';
      prev.disabled = index === 0;
      next.disabled = index === maxIndex();
      if (counter) counter.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(cards.length).padStart(2, '0');
      renderDots();
    }

    function renderDots() {
      dotsHost.innerHTML = '';
      var pages = maxIndex() + 1;
      for (var i = 0; i < pages; i++) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'hut-dot';
        dot.setAttribute('aria-label', 'Show huts page ' + (i + 1));
        dot.setAttribute('aria-current', i === index ? 'true' : 'false');
        (function (n) {
          dot.addEventListener('click', function () { index = n; layout(); });
        })(i);
        dotsHost.appendChild(dot);
      }
    }

    prev.addEventListener('click', function () { if (index > 0) { index -= 1; layout(); } });
    next.addEventListener('click', function () { if (index < maxIndex()) { index += 1; layout(); } });
    hutTrack.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); if (index < maxIndex()) { index += 1; layout(); } }
      if (e.key === 'ArrowLeft') { e.preventDefault(); if (index > 0) { index -= 1; layout(); } }
    });
    window.addEventListener('resize', function () { layout(false); });
    layout(false);
  }

  /* ---------------- hut beds ---------------- */
  document.querySelectorAll('[data-hut-book]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!window.Brume) return;
      window.Brume.toast({
        title: btn.getAttribute('data-hut-book'),
        text: btn.getAttribute('data-availability'),
        tone: 'check',
        duration: 6500
      });
    });
  });

  var checkBtn = document.querySelector('[data-check-beds]');
  var bedStatus = document.querySelector('[data-bed-status]');
  var bedSets = [
    '11 beds free tonight · 4 doubles',
    '9 beds free tonight · 1 double · dinner 19:30',
    '4 beds free · no doubles · warden confirms by 17:00'
  ];
  var bedIndex = 0;
  if (checkBtn && bedStatus) {
    checkBtn.addEventListener('click', function () {
      bedIndex = (bedIndex + 1) % bedSets.length;
      bedStatus.textContent = bedSets[bedIndex];
      if (window.Brume) {
        window.Brume.toast({
          title: 'Refuge des Brumes · tonight',
          text: bedSets[bedIndex] + '. The warden answers the desk phone until 21:00.',
          tone: bedIndex === 2 ? 'signal' : 'check',
          duration: 6000
        });
      }
    });
  }
})();
