/* Solis Velvet — home: curtains, scent mist, season swap, pinned runway. */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- curtain ---------------- */
  const hero = $('[data-hero]');
  const replay = $('[data-replay]');
  if (hero) {
    const open = () => hero.classList.add('is-open');
    const delay = reduce ? 30 : 430;
    window.setTimeout(open, delay);
    if (replay) {
      replay.addEventListener('click', () => {
        hero.classList.remove('is-open');
        window.setTimeout(open, reduce ? 20 : 780);
        const stage = $('#mood-stage');
        if (stage) stage.scrollIntoView({ block: 'nearest' });
      });
    }
  }

  /* ---------------- season swap ---------------- */
  const SCENTS = {
    pine: {
      name: 'Winter Pine', code: 'No. 01 / 04', stock: '50 ml · in stock', scale: 'edp',
      copy: 'The tree at the edge of the lot, brought inside. Silver fir and cold resin over damp moss, drying down to vetiver and a trace of smoke.',
      notes: ['Silver fir', 'Cold resin', 'Moss', 'Vetiver'],
      spark: '#8FE0B4'
    },
    fig: {
      name: 'Midnight Fig', code: 'No. 02 / 04', stock: '30 ml extrait · 41 left', scale: 'extrait',
      copy: 'Fig picked after dark and split on the branch. Green leaf and black fig, then iris root and a spoon of warm milk. Warmer than it sounds.',
      notes: ['Black fig', 'Fig leaf', 'Iris root', 'Warm milk'],
      spark: '#F0AFCB'
    },
    citrus: {
      name: 'Frosted Citrus', code: 'No. 03 / 04', stock: '50 ml · in stock', scale: 'edp',
      copy: 'Yuzu and bergamot left on the windowsill overnight. Bright for the first hour, quiet after that, which is the part we like.',
      notes: ['Yuzu peel', 'Bergamot', 'Frozen mandarin', 'White musk'],
      spark: '#FFD58C'
    },
    cedar: {
      name: 'Smoked Cedar', code: 'No. 04 / 04', stock: '30 ml extrait · in stock', scale: 'extrait',
      copy: 'Cedar shavings swept from the workshop floor and smoked with cade. The warmest of the four. Wear it to dinner when you want to be remembered.',
      notes: ['Cedar shavings', 'Cade oil', 'Ember', 'Labdanum'],
      spark: '#E8B78B'
    }
  };

  let mood = 'pine';
  const stage = $('#mood-stage');
  const nameEl = $('#mood-name');
  const copyEl = $('#mood-copy');
  const codeEl = $('#mood-code');
  const stockEl = $('#mood-stock');
  const notesEl = $('#mood-notes');
  const seasonBtns = $$('[data-season]');
  const rowBtns = $$('[data-mood-set]');

  function paintMood(key) {
    const s = SCENTS[key];
    if (!s) return;
    mood = key;
    if (nameEl) nameEl.textContent = s.name;
    if (copyEl) copyEl.textContent = s.copy;
    if (codeEl) codeEl.textContent = s.code;
    if (stockEl) stockEl.textContent = s.stock;
    if (notesEl) {
      notesEl.innerHTML = '';
      s.notes.forEach((n) => {
        const el = document.createElement('span');
        el.textContent = n;
        notesEl.appendChild(el);
      });
    }
    seasonBtns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.season === key ? 'true' : 'false'));
    rowBtns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.moodSet === key ? 'true' : 'false'));
    if (window.SVMist) window.SVMist.setTint(s.spark);
  }

  function swapMood(key) {
    if (!stage || key === mood) return;
    stage.classList.add('is-swapping');
    window.setTimeout(() => {
      const art = $('.art', stage);
      if (art) art.remove();
      stage.insertAdjacentHTML('beforeend', window.SV.bottle(key, { scale: SCENTS[key].scale }));
      paintMood(key);
      stage.classList.remove('is-swapping');
    }, reduce ? 10 : 220);
  }

  seasonBtns.forEach((b) => b.addEventListener('click', () => swapMood(b.dataset.season)));
  rowBtns.forEach((b) => b.addEventListener('click', () => {
    swapMood(b.dataset.moodSet);
    if (hero) {
      const y = hero.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    }
  }));

  // hydrate the stage with the first scent
  if (stage) {
    stage.insertAdjacentHTML('beforeend', window.SV.bottle('pine', { scale: 'edp' }));
    paintMood('pine');
  }

  /* ---------------- scent mist / galaxy hover ---------------- */
  (function mist() {
    const canvas = $('#mist');
    if (!canvas || !hero) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0;
    let parts = [];
    let tint = '#8FE0B4';
    const pointer = { x: -999, y: -999, active: false };
    let raf = 0;
    let running = true;

    const palette = ['#F59E0B', '#DB2777', '#FAF5FF', '#C6B4CE'];

    function size() {
      const r = hero.getBoundingClientRect();
      W = Math.max(320, r.width);
      H = Math.max(320, r.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function seed() {
      const count = W < 700 ? 90 : W < 1100 ? 130 : 175;
      parts = [];
      for (let i = 0; i < count; i++) {
        parts.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - .5) * .22,
          vy: -(.05 + Math.random() * .24),
          r: .6 + Math.random() * 1.9,
          base: .1 + Math.random() * .22,
          colour: palette[Math.floor(Math.random() * palette.length)],
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      const time = t || 0;
      for (const p of parts) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const near = pointer.active ? Math.max(0, 1 - dist / 190) : 0;
        if (near > 0) {
          // swirl around the cursor
          const push = near * near * .9;
          p.vx += (-dy / (dist + 24)) * push * .16;
          p.vy += (dx / (dist + 24)) * push * .16;
          p.vx += (dx / (dist + 24)) * push * .05;
          p.vy += (dy / (dist + 24)) * push * .05;
        }
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= .986;
          p.vy *= .986;
          p.vy -= .0015;
        }
        if (p.y < -20) { p.y = H + 10; p.x = Math.random() * W; }
        if (p.x < -20) p.x = W + 10;
        if (p.x > W + 20) p.x = -10;

        const shimmer = .78 + Math.sin(time * .0011 + p.phase) * .22;
        const alpha = Math.min(1, (p.base + near * .85) * shimmer);
        ctx.beginPath();
        ctx.fillStyle = near > .25 ? tint : p.colour;
        ctx.globalAlpha = alpha;
        ctx.arc(p.x, p.y, p.r + near * 1.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // constellation threads among the revealed dots
      if (pointer.active) {
        const near = parts.filter((p) => Math.hypot(p.x - pointer.x, p.y - pointer.y) < 210);
        ctx.lineWidth = .6;
        for (let i = 0; i < near.length; i++) {
          for (let j = i + 1; j < near.length; j++) {
            const d = Math.hypot(near[i].x - near[j].x, near[i].y - near[j].y);
            if (d < 62) {
              ctx.strokeStyle = tint;
              ctx.globalAlpha = (1 - d / 62) * .16;
              ctx.beginPath();
              ctx.moveTo(near[i].x, near[i].y);
              ctx.lineTo(near[j].x, near[j].y);
              ctx.stroke();
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      if (running && !reduce) raf = requestAnimationFrame(draw);
    }

    function onMove(e) {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    }
    function onLeave() { pointer.active = false; pointer.x = -999; pointer.y = -999; }

    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    hero.addEventListener('pointercancel', onLeave);

    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { size(); if (reduce) draw(0); }, 180); });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { running = false; cancelAnimationFrame(raf); }
      else if (!reduce) { running = true; raf = requestAnimationFrame(draw); }
    });

    size();
    draw(0);
    if (!reduce) raf = requestAnimationFrame(draw);

    window.SVMist = {
      setTint(c) { tint = c; if (reduce) draw(0); },
      refresh: size
    };
  })();

  /* ---------------- pinned horizontal runway ---------------- */
  (function runway() {
    const section = $('[data-runway]');
    const track = $('#runway-track');
    const sticky = $('.runway__sticky');
    const progress = $('#runway-progress');
    const indexEl = $('#runway-index');
    const hintEl = $('#runway-hint-label');
    if (!section || !track || !sticky) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    let distance = 0;
    let ticking = false;

    function cards() { return Array.from(track.children); }

    function layout() {
      if (!mq.matches) {
        section.style.height = '';
        track.style.transform = '';
        if (progress) progress.style.transform = 'scaleX(1)';
        if (hintEl) hintEl.textContent = 'Swipe to walk the shelf';
        section.dataset.mode = 'swipe';
        return;
      }
      section.dataset.mode = 'pinned';
      if (hintEl) hintEl.textContent = 'Scroll to walk the shelf';
      track.style.transform = 'translate3d(0,0,0)';
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      section.style.height = Math.round(window.innerHeight + distance) + 'px';
      update();
    }

    function update() {
      ticking = false;
      if (!mq.matches) return;
      const rect = section.getBoundingClientRect();
      const total = Math.max(1, section.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / total));
      track.style.transform = `translate3d(${-p * distance}px,0,0)`;
      if (progress) progress.style.transform = `scaleX(${.06 + p * .94})`;
      const list = cards();
      const idx = Math.min(list.length, Math.round(p * (list.length - 1)) + 1);
      if (indexEl) indexEl.textContent = String(idx).padStart(2, '0');
    }

    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }

    // mobile counter follows the swipe
    track.addEventListener('scroll', () => {
      if (mq.matches) return;
      const list = cards();
      const max = track.scrollWidth - track.clientWidth;
      const p = max > 0 ? track.scrollLeft / max : 0;
      if (progress) progress.style.transform = `scaleX(${.06 + p * .94})`;
      const idx = Math.min(list.length, Math.round(p * (list.length - 1)) + 1);
      if (indexEl) indexEl.textContent = String(idx).padStart(2, '0');
    }, { passive: true });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { layout(); });
    if (mq.addEventListener) mq.addEventListener('change', layout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout).catch(() => {});
    window.addEventListener('load', layout);
    layout();
  })();
})();
