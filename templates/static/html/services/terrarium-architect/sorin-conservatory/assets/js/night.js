/* Sorin — after dark: spore map, frog, pollen notes, bloom carousel */
(function () {
  'use strict';
  const Sorin = window.Sorin || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ================= galaxy reveal ================= */
  const canvas = $('[data-galaxy]');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const dpr = () => Math.min(window.devicePixelRatio || 1, 1.75);
    let W = 0, H = 0, k = 1;
    let stars = [], spores = [], clusters = [];
    let revealLayer = null;
    let mask = null, maskCtx = null;
    let pointer = { x: 0, y: 0, tx: 0, ty: 0, r: 0, tr: 0 };
    let revealAll = false;
    let raf = 0, last = 0, t0 = 0;
    const stillMode = !!(Sorin.reduced && Sorin.reduced.matches);

    const CLUSTERS = [
      { name: 'Vault · rib 3', at: [0.28, 0.3], r: 0.16, n: 9 },
      { name: 'East aisle', at: [0.62, 0.26], r: 0.13, n: 7 },
      { name: 'Basin rim', at: [0.44, 0.62], r: 0.15, n: 8 },
      { name: 'North bench', at: [0.76, 0.58], r: 0.12, n: 6 },
      { name: 'Fog line', at: [0.2, 0.7], r: 0.1, n: 5 }
    ];

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      W = rect.width; H = rect.height;
      const d = dpr();
      canvas.width = Math.round(W * d);
      canvas.height = Math.round(H * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      k = Math.min(W, H);

      const N = Math.max(120, Math.round((W * H) / 5200));
      stars = Array.from({ length: N }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.4 + Math.random() * 1.3,
        a: 0.16 + Math.random() * 0.55,
        ph: Math.random() * 6.28
      }));

      spores = Array.from({ length: 72 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.9 + Math.random() * 2.4,
        sp: 2 + Math.random() * 7,
        sw: 6 + Math.random() * 18,
        ph: Math.random() * 6.28,
        a: 0.2 + Math.random() * 0.5
      }));

      clusters = CLUSTERS.map((c) => {
        const cx = c.at[0] * W, cy = c.at[1] * H, rr = c.r * k;
        const pts = Array.from({ length: c.n }, (_, i) => {
          const ang = (Math.PI * 2 * i) / c.n + Math.random() * 0.6;
          const rad = rr * (0.25 + Math.random() * 0.8);
          return { x: cx + Math.cos(ang) * rad, y: cy + Math.sin(ang) * rad * 0.8, r: 1.1 + Math.random() * 1.6 };
        });
        return { ...c, cx, cy, rr, pts };
      });

      // pre-render the revealed map
      revealLayer = document.createElement('canvas');
      revealLayer.width = canvas.width;
      revealLayer.height = canvas.height;
      const rc = revealLayer.getContext('2d');
      rc.setTransform(d, 0, 0, d, 0, 0);

      // nebula wash, mint and coral only
      CLUSTERS.forEach((c, i) => {
        const cx = c.at[0] * W, cy = c.at[1] * H, rr = c.r * k * 1.9;
        const g = rc.createRadialGradient(cx, cy, 0, cx, cy, rr);
        const warm = i === 2;
        g.addColorStop(0, warm ? 'rgba(251,113,133,.24)' : 'rgba(52,211,153,.26)');
        g.addColorStop(0.45, warm ? 'rgba(251,113,133,.1)' : 'rgba(16,185,129,.12)');
        g.addColorStop(1, 'rgba(16,185,129,0)');
        rc.fillStyle = g;
        rc.beginPath();
        rc.arc(cx, cy, rr, 0, Math.PI * 2);
        rc.fill();
      });

      rc.lineWidth = 1;
      ctx.font = '10px "Commit Mono", monospace';
      clusters.forEach((c) => {
        // faint orbit ring
        rc.beginPath();
        rc.ellipse(c.cx, c.cy, c.rr, c.rr * 0.82, 0, 0, Math.PI * 2);
        rc.strokeStyle = 'rgba(207,243,232,.16)';
        rc.setLineDash([2, 6]);
        rc.stroke();
        rc.setLineDash([]);

        // constellation
        rc.beginPath();
        c.pts.forEach((p, i) => (i ? rc.lineTo(p.x, p.y) : rc.moveTo(p.x, p.y)));
        rc.strokeStyle = 'rgba(207,243,232,.4)';
        rc.stroke();

        // cluster stars
        c.pts.forEach((p) => {
          rc.beginPath();
          rc.arc(p.x, p.y, p.r + 1.8, 0, Math.PI * 2);
          rc.fillStyle = 'rgba(240,253,249,.95)';
          rc.fill();
          rc.beginPath();
          rc.arc(p.x, p.y, p.r + 7, 0, Math.PI * 2);
          rc.fillStyle = 'rgba(52,211,153,.16)';
          rc.fill();
        });

        // label
        rc.font = '10px "Commit Mono", monospace';
        rc.fillStyle = 'rgba(240,253,249,.72)';
        const label = c.name.toUpperCase();
        rc.fillText(label, c.cx - rc.measureText(label).width / 2, c.cy - c.rr * 0.9 - 10);
        rc.strokeStyle = 'rgba(207,243,232,.3)';
        rc.beginPath();
        rc.moveTo(c.cx, c.cy + c.rr * 0.9 + 4);
        rc.lineTo(c.cx, c.cy + c.rr * 0.9 + 14);
        rc.stroke();
      });

      mask = document.createElement('canvas');
      mask.width = canvas.width;
      mask.height = canvas.height;
      maskCtx = mask.getContext('2d');

      if (pointer.tx === 0 && pointer.ty === 0) {
        pointer = { x: W / 2, y: H / 2, tx: W / 2, ty: H / 2, r: 0, tr: 0 };
      }
    };

    const draw = (now) => {
      if (!t0) t0 = now;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      const t = (now - t0) / 1000;
      if (now - (draw.lastPaint || 0) < 30) {
        raf = requestAnimationFrame(draw);
        return;
      }
      draw.lastPaint = now;

      pointer.x += (pointer.tx - pointer.x) * 0.16;
      pointer.y += (pointer.ty - pointer.y) * 0.16;
      pointer.r += (pointer.tr - pointer.r) * 0.14;

      ctx.clearRect(0, 0, W, H);
      const bg = ctx.createRadialGradient(W * 0.5, H * 0.42, 0, W * 0.5, H * 0.42, Math.max(W, H) * 0.78);
      bg.addColorStop(0, '#0B2420');
      bg.addColorStop(1, '#04110F');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      ctx.globalCompositeOperation = 'lighter';
      for (const s of stars) {
        const a = s.a * (0.55 + 0.45 * Math.sin(t * 0.8 + s.ph));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(207,243,232,${a.toFixed(3)})`;
        ctx.fill();
      }

      for (const sp of spores) {
        sp.y -= sp.sp * dt;
        sp.x += Math.sin(t * 0.5 + sp.ph) * sp.sw * dt;
        if (sp.y < -10) { sp.y = H + 8; sp.x = Math.random() * W; }
        if (sp.x < -10) sp.x = W + 8;
        if (sp.x > W + 10) sp.x = -8;
        const a = sp.a * (0.6 + 0.4 * Math.sin(t * 1.4 + sp.ph));
        const g = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, sp.r * 6);
        g.addColorStop(0, `rgba(240,253,249,${(a * 0.9).toFixed(3)})`);
        g.addColorStop(0.35, `rgba(52,211,153,${(a * 0.35).toFixed(3)})`);
        g.addColorStop(1, 'rgba(16,185,129,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r * 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';

      const R = revealAll ? Math.max(W, H) : pointer.r;
      if (R > 4 && revealLayer) {
        maskCtx.setTransform(1, 0, 0, 1, 0, 0);
        maskCtx.clearRect(0, 0, mask.width, mask.height);
        maskCtx.drawImage(revealLayer, 0, 0);
        maskCtx.globalCompositeOperation = 'destination-in';
        const g = maskCtx.createRadialGradient(
          pointer.x * dpr(), pointer.y * dpr(), 0,
          pointer.x * dpr(), pointer.y * dpr(), R * dpr()
        );
        g.addColorStop(0, 'rgba(0,0,0,1)');
        g.addColorStop(0.62, 'rgba(0,0,0,.92)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        maskCtx.fillStyle = g;
        maskCtx.fillRect(0, 0, mask.width, mask.height);
        maskCtx.globalCompositeOperation = 'source-over';
        ctx.drawImage(mask, 0, 0, W, H);
      }

      if (stillMode) raf = 0;
      else raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const revealBtn = $('[data-reveal]');

    const setPointer = (clientX, clientY) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = clientX - r.left;
      pointer.ty = clientY - r.top;
      pointer.tr = revealAll ? Math.max(W, H) : Math.min(W, H) * 0.34;
    };

    canvas.addEventListener('pointermove', (e) => setPointer(e.clientX, e.clientY), { passive: true });
    canvas.addEventListener('pointerdown', (e) => setPointer(e.clientX, e.clientY));
    canvas.addEventListener('pointerleave', () => { if (!revealAll) pointer.tr = 0; });

    if (stillMode) {
      // one still frame, map visible, no continuous loop
      revealAll = true;
      build();
      const R = Math.max(W, H) * 1.6;
      pointer = { x: W / 2, y: H / 2, tx: W / 2, ty: H / 2, r: R, tr: R };
      draw(performance.now());
    } else {
      build();
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((es) => es.forEach((en) => (en.isIntersecting ? start() : stop())), { rootMargin: '100px' });
        io.observe(canvas);
      } else {
        start();
      }
      document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    }

    if (revealBtn) {
      revealBtn.addEventListener('click', () => {
        revealAll = !revealAll;
        revealBtn.setAttribute('aria-pressed', String(revealAll));
        revealBtn.textContent = revealAll ? 'Hiding the map' : 'Reveal the whole map';
        pointer.tr = revealAll ? Math.max(W, H) : 0;
        if (revealAll) { pointer.tx = pointer.x; pointer.ty = pointer.y; }
        if (stillMode) { pointer.r = pointer.tr; draw(performance.now()); }
        const hint = $('[data-galaxy-hint]');
        if (hint) hint.textContent = revealAll ? 'Map open · press again to dim' : 'Move the pointer to reveal';
      });
    }

    if (stillMode && revealBtn) {
      revealBtn.setAttribute('aria-pressed', 'true');
      revealBtn.textContent = 'Hiding the map';
      const hint0 = $('[data-galaxy-hint]');
      if (hint0) hint0.textContent = 'Map open · press again to dim';
    }

    let resizeT;
    window.addEventListener('resize', () => {
      clearTimeout(resizeT);
      resizeT = setTimeout(() => {
        stop();
        build();
        pointer.x = pointer.tx = W / 2;
        pointer.y = pointer.ty = H / 2;
        pointer.r = revealAll ? Math.max(W, H) : 0;
        if (!revealAll) start();
      }, 200);
    });
  }

  /* ================= frog ================= */
  const frog = $('[data-frog]');
  if (frog) {
    const gazes = $$('.gaze', frog);
    const note = $('[data-frog-note]');
    let blinkTimer = 0;
    let lastMove = 0;

    const look = (clientX, clientY) => {
      const r = frog.getBoundingClientRect();
      const dx = clientX - (r.left + r.width / 2);
      const dy = clientY - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const mx = (dx / dist) * Math.min(9, dist / 22);
      const my = (dy / dist) * Math.min(8, dist / 26);
      gazes.forEach((g) => (g.style.transform = `translate(${mx.toFixed(2)}px, ${my.toFixed(2)}px)`));
      lastMove = performance.now();
    };

    const blink = () => {
      frog.classList.add('is-blinking');
      if (note) note.textContent = 'Eyes closed · back in a moment';
      setTimeout(() => {
        frog.classList.remove('is-blinking');
        if (note) note.textContent = 'Eyes on you · blinking every ' + (4 + Math.floor(Math.random() * 3)) + ' s';
      }, 130);
      blinkTimer = setTimeout(blink, 3600 + Math.random() * 3400);
    };
    blinkTimer = setTimeout(blink, 3200);

    frog.addEventListener('pointermove', (e) => look(e.clientX, e.clientY));
    frog.addEventListener('pointerleave', () => {
      gazes.forEach((g) => (g.style.transform = 'translate(0,0)'));
    });

    // idle drift so the eyes keep some life without a pointer
    if (!(Sorin.reduced && Sorin.reduced.matches)) {
      setInterval(() => {
        if (performance.now() - lastMove < 1400) return;
        const mx = Math.sin(performance.now() / 1400) * 3.2;
        const my = Math.cos(performance.now() / 1900) * 2.2;
        gazes.forEach((g) => (g.style.transform = `translate(${mx.toFixed(2)}px, ${my.toFixed(2)}px)`));
      }, 700);
    }
  }

  /* ================= tooltips + popovers ================= */
  $$('.term--tip').forEach((b) => {
    b.addEventListener('pointerenter', () => document.body.classList.add('tips-warm'), { once: true });
    b.addEventListener('focus', () => document.body.classList.add('tips-warm'), { once: true });
  });

  let openPop = null;
  let popTrigger = null;

  const placePop = (panel, btn) => {
    const r = btn.getBoundingClientRect();
    const pr = panel.getBoundingClientRect();
    const gap = 10;
    let left = r.left + r.width / 2 - pr.width / 2;
    left = Math.max(12, Math.min(window.innerWidth - pr.width - 12, left));
    let top = r.bottom + gap;
    if (top + pr.height > window.innerHeight - 12) top = Math.max(12, r.top - pr.height - gap);
    panel.style.left = left + 'px';
    panel.style.top = top + 'px';
    panel.style.transformOrigin = `${(r.left + r.width / 2 - left).toFixed(0)}px ${(r.bottom - top).toFixed(0)}px`;
  };

  const closePop = (refocus) => {
    if (!openPop) return;
    openPop.classList.remove('is-on');
    if (popTrigger) popTrigger.setAttribute('aria-expanded', 'false');
    const trig = popTrigger;
    openPop = null;
    popTrigger = null;
    if (refocus && trig) trig.focus({ preventScroll: true });
  };

  $$('[data-pop]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = btn.dataset.pop;
      const panel = $(`[data-pop-panel="${key}"]`);
      if (!panel) return;
      if (openPop === panel) { closePop(true); return; }
      closePop(false);
      openPop = panel;
      popTrigger = btn;
      panel.classList.add('is-on');
      btn.setAttribute('aria-expanded', 'true');
      placePop(panel, btn);
      const close = $('[data-pop-close]', panel);
      if (close) setTimeout(() => close.focus({ preventScroll: true }), 60);
    });
  });

  $$('[data-pop-close]').forEach((b) => b.addEventListener('click', () => closePop(true)));
  document.addEventListener('click', (e) => {
    if (!openPop) return;
    if (e.target.closest('.popover') || e.target.closest('[data-pop]')) return;
    closePop(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openPop) { e.stopPropagation(); closePop(true); }
  });
  window.addEventListener('resize', () => { if (openPop && popTrigger) placePop(openPop, popTrigger); });

  /* ================= bloom carousel ================= */
  const BLOOMS = [
    {
      key: 'selenicereus', logLabel: 'Night log 114', log: "Two keepers stayed past close to watch the first petal move at 22:04. It took forty minutes to open the whole way.", name: 'Selenicereus grandiflorus', common: 'Queen of the night', house: 'House IV · Cloud',
      note: 'A single bud on the rafters, closed at noon and pale by six. On the night it opens the whole aisle smells of vanilla, and by breakfast the flower is flat on the bench.',
      peak: 'Opens 22:00', scent: 'Vanilla, heavy', span: 'One night'
    },
    {
      key: 'cereus', logLabel: 'Night log 114', log: "Bud measured at 19 cm on Tuesday and 21.5 cm tonight. Tomas has roped off the bench, which the path already did.", name: 'Cereus hildmannianus', common: 'Night-blooming cereus', house: 'House III · Arid',
      note: 'Three buds on the north spur and the first due tonight at 21:40. The flower reaches 22 cm across and is finished before the lamps go out.',
      peak: 'Opens 21:40', scent: 'Faint, green', span: 'One night'
    },
    {
      key: 'brugmansia', logLabel: 'Night log 109', log: "The scent reaches the fog nozzle at about eight metres. Anyone who bends to the trumpet gets it on their coat for the drive home.", name: 'Brugmansia suaveolens', common: "Angel's trumpet", house: 'House IV · Cloud',
      note: 'Three trumpets hang by the fog bench and the scent arrives before the flower does. The whole plant is poisonous; the panel by the door says so twice.',
      peak: 'Scent from dusk', scent: 'Lemon, musk', span: 'Four nights'
    },
    {
      key: 'victoria', logLabel: 'Night log 111', log: "One child stood on the leaf for the photograph. The rim took it and the leaf is still flat two days later.", name: 'Victoria amazonica', common: 'Giant waterlily', house: 'The basin',
      note: 'The first flower opens white tonight and closes by two. It reopens pink on the second evening, which is when the beetles inside are released to find another flower.',
      peak: 'Opens 20:30', scent: 'Pineapple, once', span: 'Two nights'
    },
    {
      key: 'angraecum', logLabel: 'Night log 107', log: "The spur was measured against the 1862 drawing and matches it within four millimetres. Iris has written the number on the tag in pencil.", name: 'Angraecum sesquipedale', common: 'Comet orchid', house: 'House IV · Cloud',
      note: 'Two flowers on the bark mount, each with a spur 28 cm long. The hawkmoth that pollinates it exists in Madagascar and nowhere else.',
      peak: 'Scent after 21:00', scent: 'White flowers, faint', span: 'Three weeks'
    },
    {
      key: 'orchid', logLabel: 'Night log 105', log: "Three spikes out of nine, which is the best winter since the wall was rebuilt. The oldest flower drops on Sunday.", name: 'Phalaenopsis amabilis', common: 'Moth orchid', house: 'House II · Tropical',
      note: 'Three spikes on the epiphyte wall, cut back in September to bring them into flower for the winter tours. Each flower holds for about eight weeks in this air.',
      peak: 'Open all night', scent: 'None', span: 'Eight weeks'
    }
  ];

  const track = $('[data-bloom-track]');
  if (track) {
    track.innerHTML = BLOOMS.map(
      (b, i) => `<article class="bloom-slide" data-slide="${i}" aria-label="${b.name}">
        <div class="bloom-art" aria-hidden="true">${Sorin.specimenSVG(b.key)}</div>
        <div class="bloom-copy">
          <span class="mono">${b.house}</span>
          <h3>${b.name}</h3>
          <p class="bloom-common">${b.common}</p>
          <p class="bloom-note">${b.note}</p>
          <dl class="bloom-specs">
            <div><dt>Peak</dt><dd>${b.peak}</dd></div>
            <div><dt>Scent</dt><dd>${b.scent}</dd></div>
            <div><dt>Lasts</dt><dd>${b.span}</dd></div>
          </dl>
          <blockquote class="bloom-log">
            <span class="mono">${b.logLabel} · keeper's note</span>
            <p>${b.log}</p>
          </blockquote>
        </div>
      </article>`
    ).join('');

    const dots = $('[data-bloom-dots]');
    const nowEl = $('[data-bloom-now]');
    const slides = $$('.bloom-slide', track);
    let index = 0;

    dots.innerHTML = BLOOMS.map(
      (b, i) => `<button class="bloom-dot" type="button" data-dot="${i}" aria-label="Show ${b.name}" ${i === 0 ? 'aria-current="true"' : ''}></button>`
    ).join('');

    const setIndex = (i, scroll) => {
      index = Math.max(0, Math.min(slides.length - 1, i));
      if (nowEl) nowEl.textContent = String(index + 1).padStart(2, '0');
      $$('.bloom-dot', dots).forEach((d, n) => d.setAttribute('aria-current', String(n === index)));
      if (scroll) track.scrollTo({ left: index * track.clientWidth, behavior: 'smooth' });
    };

    const onScroll = () => {
      const w = track.clientWidth || 1;
      const i = Math.round(track.scrollLeft / w);
      if (i !== index) setIndex(i, false);
    };
    let scrollT = 0;
    track.addEventListener('scroll', () => {
      clearTimeout(scrollT);
      scrollT = setTimeout(onScroll, 80);
    }, { passive: true });

    $('[data-bloom-prev]').addEventListener('click', () => setIndex(index - 1, true));
    $('[data-bloom-next]').addEventListener('click', () => setIndex(index + 1, true));
    $$('.bloom-dot', dots).forEach((d) =>
      d.addEventListener('click', () => setIndex(Number(d.dataset.dot), true))
    );

    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); setIndex(index + 1, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); setIndex(index - 1, true); }
    });

    // drag
    let down = false, startX = 0, startScroll = 0, moved = 0;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      down = true; moved = 0;
      startX = e.clientX;
      startScroll = track.scrollLeft;
    });
    track.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) {
        moved = Math.abs(dx);
        track.classList.add('is-drag');
        track.scrollLeft = startScroll - dx;
      }
    });
    const endDrag = () => {
      if (!down) return;
      down = false;
      track.classList.remove('is-drag');
      if (moved > 5) {
        const w = track.clientWidth || 1;
        const i = Math.round(track.scrollLeft / w);
        setIndex(i, true);
      }
    };
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('pointerleave', endDrag);
    // stop a drag from clicking through
    track.addEventListener('click', (e) => {
      if (moved > 8) { e.preventDefault(); e.stopPropagation(); moved = 0; }
    }, true);

    setIndex(0, false);
    window.addEventListener('resize', () => setIndex(index, false));
  }
})();
