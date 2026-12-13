/* Opaline Recap — cover interactions
   Galaxy hover reveal, zoom into the screen, milestone carousel. */

(function () {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------------- galaxy hover reveal ---------------- */

  (function galaxy() {
    const root = $('#galaxy');
    if (!root) return;
    const dim = $('[data-galaxy-dim]', root);
    const bright = $('[data-galaxy-bright]', root);
    const fill = $('[data-year-fill]', root);
    const hint = $('[data-hint]', root);
    if (!dim || !bright) return;

    const dctx = dim.getContext('2d');
    const bctx = bright.getContext('2d');
    const rand = mulberry32(20261208);
    let stars = [];
    let w = 0, h = 0, dpr = 1;
    let pointer = null;
    let queued = false;

    const palette = ['#F8FAFC', '#F8FAFC', '#F8FAFC', '#BEF264', '#A855F7'];

    function size() {
      const rect = root.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      [dim, bright].forEach((c) => {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      });
      dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      drawDim();
      paint();
    }

    function build() {
      const count = Math.round((w * h) / 3200);
      const r = mulberry32(20261208);
      stars = [];
      for (let i = 0; i < count; i++) {
        const roll = r();
        stars.push({
          x: r() * w,
          y: r() * h,
          s: roll > .93 ? r() * 1.7 + 1.2 : r() * .9 + .35,
          a: .14 + r() * .5,
          c: palette[Math.floor(r() * palette.length)],
          tw: r() * Math.PI * 2
        });
      }
    }

    function drawDim() {
      dctx.clearRect(0, 0, w, h);
      // soft nebula clouds
      const clouds = [
        { x: w * .78, y: h * .18, r: Math.max(w, h) * .42, c: 'rgba(168,85,247,.10)' },
        { x: w * .16, y: h * .86, r: Math.max(w, h) * .38, c: 'rgba(190,242,100,.06)' }
      ];
      clouds.forEach((cl) => {
        const g = dctx.createRadialGradient(cl.x, cl.y, 0, cl.x, cl.y, cl.r);
        g.addColorStop(0, cl.c);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        dctx.fillStyle = g;
        dctx.fillRect(0, 0, w, h);
      });
      stars.forEach((st) => {
        dctx.globalAlpha = st.a * .55;
        dctx.fillStyle = st.c;
        dctx.beginPath();
        dctx.arc(st.x, st.y, st.s, 0, Math.PI * 2);
        dctx.fill();
      });
      dctx.globalAlpha = 1;
    }

    function paint() {
      bctx.clearRect(0, 0, w, h);
      if (!pointer) return;
      const reach = Math.max(150, Math.min(260, w * .24));
      const glow = bctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, reach);
      glow.addColorStop(0, 'rgba(190,242,100,.10)');
      glow.addColorStop(.55, 'rgba(168,85,247,.05)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      bctx.fillStyle = glow;
      bctx.fillRect(0, 0, w, h);

      stars.forEach((st) => {
        const dx = st.x - pointer.x;
        const dy = st.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist > reach) return;
        const k = 1 - dist / reach;
        bctx.globalAlpha = Math.min(1, st.a + k * .85);
        bctx.fillStyle = st.c;
        bctx.beginPath();
        bctx.arc(st.x, st.y, st.s * (1 + k * .9), 0, Math.PI * 2);
        bctx.fill();
        if (k > .55 && st.s > 1.2) {
          bctx.globalAlpha = k * .35;
          bctx.strokeStyle = st.c;
          bctx.lineWidth = .6;
          bctx.beginPath();
          bctx.moveTo(st.x, st.y);
          bctx.lineTo(st.x + dx * .16, st.y + dy * .16);
          bctx.stroke();
        }
      });

      // constellation lines from the pointer to nearby stars
      const near = stars
        .map((st) => ({ st, d: Math.hypot(st.x - pointer.x, st.y - pointer.y) }))
        .filter((o) => o.d < reach * .78)
        .sort((a, b) => a.d - b.d)
        .slice(0, 6);
      bctx.globalAlpha = 1;
      bctx.strokeStyle = 'rgba(248,250,252,.16)';
      bctx.lineWidth = .7;
      near.forEach((o) => {
        bctx.beginPath();
        bctx.moveTo(pointer.x, pointer.y);
        bctx.lineTo(o.st.x, o.st.y);
        bctx.stroke();
      });
      bctx.globalAlpha = 1;
    }

    function setPointer(clientX, clientY) {
      const rect = root.getBoundingClientRect();
      pointer = { x: clientX - rect.left, y: clientY - rect.top };
      const r = Math.max(96, Math.min(210, rect.width * .17));
      root.style.setProperty('--mx', pointer.x + 'px');
      root.style.setProperty('--my', pointer.y + 'px');
      root.style.setProperty('--r', r + 'px');
      if (!queued) {
        queued = true;
        requestAnimationFrame(() => { queued = false; paint(); });
      }
    }

    if (!reduce.matches) {
      root.addEventListener('pointermove', (e) => {
        root.classList.add('is-touched');
        setPointer(e.clientX, e.clientY);
      });
      root.addEventListener('pointerdown', (e) => {
        root.classList.add('is-touched');
        setPointer(e.clientX, e.clientY);
      });
      root.addEventListener('pointerleave', () => {
        pointer = null;
        bctx.clearRect(0, 0, w, h);
        root.style.setProperty('--r', '0px');
      });
    } else if (hint) {
      hint.textContent = 'Stars stay still here';
    }
    if (window.matchMedia('(hover: none)').matches && window.innerWidth < 1024 && hint) {
      hint.textContent = 'Drag a finger across the badge';
    }

    let rsz = 0;
    window.addEventListener('resize', () => {
      clearTimeout(rsz);
      rsz = setTimeout(size, 160);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
    size();
  })();

  /* ---------------- zoom into the screen ---------------- */

  (function zoomScreen() {
    const screen = $('#screen');
    if (!screen) return;
    let zooming = false;
    screen.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      if (zooming) return;
      zooming = true;
      const target = screen.getAttribute('href');
      if (reduce.matches) { location.href = target; return; }
      screen.classList.add('is-zoom');
      const card = screen.closest('.portal-card');
      if (card) card.classList.add('is-zoom');
      setTimeout(() => { location.href = target; }, 560);
    });
  })();

  /* ---------------- milestone carousel ---------------- */

  (function carousel() {
    const root = $('[data-carousel]');
    if (!root) return;
    const track = $('[data-car-track]', root);
    const items = $$('[data-car-item]', root);
    const prev = $('[data-car-prev]', root);
    const next = $('[data-car-next]', root);
    const count = $('[data-car-count]', root);
    const dots = $$('[data-car-dots] button', root);
    if (!track || !items.length) return;

    let index = 0;
    let lock = 0;

    function offsetOf(el) {
      return el.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    }

    function go(i, smooth) {
      index = Math.max(0, Math.min(items.length - 1, i));
      track.scrollTo({ left: offsetOf(items[index]), behavior: smooth === false ? 'auto' : 'smooth' });
      paint();
    }

    function paint() {
      const label = String(index + 1).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
      if (count) count.textContent = label;
      if (prev) prev.disabled = index <= 0;
      if (next) next.disabled = index >= items.length - 1;
      dots.forEach((d, i) => {
        if (i === index) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
    }

    function nearest() {
      if (track.scrollLeft <= 4) return 0;
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) return items.length - 1;
      let best = 0, bestD = Infinity;
      items.forEach((el, i) => {
        const d = Math.abs(offsetOf(el) - track.scrollLeft);
        if (d < bestD) { bestD = d; best = i; }
      });
      return best;
    }

    if (prev) prev.addEventListener('click', () => go(index - 1));
    if (next) next.addEventListener('click', () => go(index + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => go(i)));

    track.addEventListener('scroll', () => {
      if (lock) return;
      lock = requestAnimationFrame(() => {
        lock = 0;
        const n = nearest();
        if (n !== index) { index = n; paint(); }
      });
    }, { passive: true });

    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
      if (e.key === 'Home') { e.preventDefault(); go(0); }
      if (e.key === 'End') { e.preventDefault(); go(items.length - 1); }
    });

    // pointer drag for mouse users
    let dragging = false, startX = 0, startLeft = 0, moved = false;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      dragging = true; moved = false;
      startX = e.clientX; startLeft = track.scrollLeft;
      track.setPointerCapture(e.pointerId);
      track.style.scrollSnapType = 'none';
      track.style.cursor = 'grabbing';
    });
    track.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      track.scrollLeft = startLeft - dx;
    });
    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      track.style.scrollSnapType = '';
      track.style.cursor = '';
      if (track.hasPointerCapture && track.hasPointerCapture(e.pointerId)) track.releasePointerCapture(e.pointerId);
      if (moved) {
        const n = nearest();
        index = n; go(n);
      }
    }
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);

    paint();
  })();
})();
