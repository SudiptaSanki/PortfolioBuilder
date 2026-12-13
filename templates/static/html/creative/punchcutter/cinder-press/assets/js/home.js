/* Cinder Press — home page interactions */

(function () {
  const CP = window.CP;
  if (!CP) return;

  /* ---------- plates ---------- */
  CP.autoDraw(document);

  /* ---------- mascot: eyes follow the pointer ---------- */
  const pupils = document.querySelector('[data-mascot-pupils]');
  const mascot = document.querySelector('.mascot-svg');
  if (pupils && mascot) {
    let px = 0, py = 0, tx = 0, ty = 0, raf = 0;
    const max = 4.6;
    function loop() {
      px += (tx - px) * 0.18;
      py += (ty - py) * 0.18;
      pupils.style.transform = `translate(${px.toFixed(2)}px, ${py.toFixed(2)}px)`;
      if (Math.abs(tx - px) > 0.02 || Math.abs(ty - py) > 0.02) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    }
    window.addEventListener('pointermove', (e) => {
      const r = mascot.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.53;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 260);
      tx = (dx / d) * max * k;
      ty = (dy / d) * max * k;
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
  }

  /* ---------- ASCII plate ---------- */
  const ascii = document.querySelector('[data-ascii]');
  const asciiWrap = document.querySelector('[data-ascii-wrap]');
  const asciiHint = document.querySelector('[data-ascii-hint]');
  if (ascii && asciiWrap) {
    const opts = JSON.parse(ascii.dataset.asciiOpts || '{}');
    const coarse = ' .:-=+*#%@';
    const fine = " .'`^\",:;Il!i~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";
    const draw = (ramp) => {
      const r = asciiWrap.getBoundingClientRect();
      const fs = 6;
      const cols = Math.max(26, Math.floor((r.width - 28) / (fs * 0.6)));
      CP.drawAscii(ascii, Object.assign({}, opts, { ramp, cols, w: r.width, h: r.height }));
    };
    draw(coarse);
    let busy = false;
    const resolve = () => {
      if (busy) return;
      busy = true;
      draw(fine);
      if (asciiHint) asciiHint.textContent = 'resolved / 92 tone';
    };
    const relax = () => {
      busy = false;
      draw(coarse);
      if (asciiHint) asciiHint.textContent = 'hover to resolve';
    };
    asciiWrap.addEventListener('pointerenter', resolve);
    asciiWrap.addEventListener('pointerleave', relax);
    let rt = 0;
    const redraw = () => draw(busy ? fine : coarse);
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(redraw, 160); });
    if ('ResizeObserver' in window) {
      let last = asciiWrap.getBoundingClientRect().height;
      new ResizeObserver(() => {
        const h = asciiWrap.getBoundingClientRect().height;
        if (Math.abs(h - last) > 6) { last = h; clearTimeout(rt); rt = setTimeout(redraw, 120); }
      }).observe(asciiWrap);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(redraw, 60));
  }

  /* ---------- ribbon: scroll and frames ---------- */
  const ribbon = document.querySelector('[data-ribbon]');
  const track = document.querySelector('[data-ribbon-track]');
  const frames = document.querySelectorAll('[data-ribbon-frame]');
  const frameCount = document.querySelector('[data-frame-count]');

  if (frames.length) {
    const seeds = [21, 33, 8, 45, 62, 18];
    const cache = seeds.map((seed) => {
      const c = document.createElement('canvas');
      c.width = 108; c.height = 68;
      CP.drawPlate(c, {
        w: 108, h: 68, pitch: 3.1, kind: ['burst', 'bands', 'glyph', 'grid', 'arcs', 'wave'][seeds.indexOf(seed)],
        seed, inkA: CP.inks.vermilion, inkB: CP.inks.cobalt, paper: '#1B2431', grain: false
      });
      return c;
    });
    let f = 0;
    const paint = () => {
      frames.forEach((cv, i) => {
        const src = cache[(f + i) % cache.length];
        const ctx = cv.getContext('2d');
        ctx.clearRect(0, 0, cv.width, cv.height);
        ctx.drawImage(src, 0, 0);
      });
      if (frameCount) frameCount.textContent = String(1 + (f % cache.length)).padStart(3, '0');
    };
    paint();
    setInterval(() => {
      if (document.hidden) return;
      f = (f + 1) % cache.length;
      paint();
    }, 760);
  }

  if (ribbon && track) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      let x = 0, last = performance.now(), paused = false;
      const half = () => track.scrollWidth / 2;
      ribbon.addEventListener('pointerenter', () => (paused = true));
      ribbon.addEventListener('pointerleave', () => (paused = false));
      const step = (now) => {
        const dt = Math.min(64, now - last);
        last = now;
        if (!paused && !document.hidden) {
          x -= (dt / 1000) * 54;
          if (-x >= half()) x += half();
          track.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
        }
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }

  /* ---------- ledger ---------- */
  const ledger = document.querySelector('[data-ledger]');
  if (ledger) {
    const rows = CP.EDITIONS.slice(0, 6);
    const list = CP.EDITIONS;
    const canvas = document.querySelector('[data-ledger-canvas]');
    const titleEl = document.querySelector('[data-ledger-title]');
    const noteEl = document.querySelector('[data-ledger-note]');
    const inksEl = document.querySelector('[data-ledger-inks]');
    const sizeEl = document.querySelector('[data-ledger-size]');
    const edEl = document.querySelector('[data-ledger-edition]');
    const name = (k) => (CP.inkName && CP.inkName[k]) || k;
    let current = null;

    rows.forEach((ed, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ledger-row';
      b.setAttribute('aria-label', `${ed.title}, ${ed.size}, edition of ${ed.edition}, £${ed.price}`);
      b.dataset.id = ed.id;
      b.innerHTML = `
        <span class="ledger-swatch"><canvas data-thumb="${ed.id}" width="84" height="84" aria-hidden="true"></canvas></span>
        <span class="ledger-name">${ed.title}<small>${ed.face} &middot; ${ed.year}</small></span>
        <span class="ledger-cell ink-cell"><span class="sw" style="background:${CP.inkHex(ed.inks[0])}"></span><span class="sw" style="background:${CP.inkHex(ed.inks[1])}"></span>${name(ed.inks[0])}</span>
        <span class="ledger-cell">${ed.size}</span>
        <span class="ledger-cell">${ed.edition}</span>
        <span class="ledger-price">&pound;${ed.price}</span>
        <span class="ledger-arrow" aria-hidden="true"><svg width="15" height="9" viewBox="0 0 15 9"><path d="M0 4.5h13M9 1l4 3.5-4 3.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></span>`;
      ledger.appendChild(b);

      const thumb = b.querySelector('canvas');
      CP.drawPlate(thumb, { w: 84, h: 84, pitch: 2.6, kind: ed.art.kind, seed: ed.art.seed, inkA: CP.inkHex(ed.inks[0]), inkB: CP.inkHex(ed.inks[1]), paper: CP.paperDeep, grain: false });

      const show = () => {
        if (current === ed.id) return;
        current = ed.id;
        ledger.querySelectorAll('.ledger-row').forEach((r) => r.dataset.active = r === b ? 'true' : 'false');
        CP.drawPlate(canvas, {
          w: 372, h: 465, pitch: 4.6, kind: ed.art.kind, seed: ed.art.seed,
          inkA: CP.inkHex(ed.inks[0]), inkB: CP.inkHex(ed.inks[1]), paper: CP.paperDeep, registration: true
        });
        titleEl.textContent = ed.title;
        noteEl.textContent = ed.note;
        inksEl.textContent = name(ed.inks[0]) + ', ' + name(ed.inks[1]);
        sizeEl.textContent = ed.size;
        edEl.textContent = 'Edition of ' + ed.edition;
      };
      b.addEventListener('pointerenter', show);
      b.addEventListener('focus', show);
      b.addEventListener('click', () => { window.location.href = 'editions.html#' + ed.id; });
      if (i === 0) show();
    });

    /* the preview plate needs a size once the panel is laid out */
    if (canvas) {
      const first = rows[0];
      CP.drawPlate(canvas, {
        w: 372, h: 465, pitch: 4.6, kind: first.art.kind, seed: first.art.seed,
        inkA: CP.inkHex(first.inks[0]), inkB: CP.inkHex(first.inks[1]), paper: CP.paperDeep, registration: true
      });
    }
  }

  /* ---------- save plate ---------- */
  const saveBtns = document.querySelectorAll('[data-save-plate]');
  saveBtns.forEach((btn, i) => {
    const id = 'specimen-04';
    const sync = () => {
      const on = CP.proof.has(id);
      btn.style.color = on ? 'var(--vermilion)' : '';
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    };
    sync();
    btn.addEventListener('click', () => {
      const on = CP.proof.toggle(id);
      sync();
      CP.toast(on ? 'Specimen 04 saved in this browser. Nothing has been sent.' : 'Specimen 04 removed from this browser.');
    });
  });

  /* ---------- copy email ---------- */
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', () => CP.copy('studio@cinderpress.co.uk', 'studio@cinderpress.co.uk copied'));
  });

  /* ---------- weight chips ---------- */
  document.querySelectorAll('.stack-weights .wt').forEach((wt) => {
    wt.addEventListener('click', () => {
      const group = wt.parentElement;
      group.querySelectorAll('.wt').forEach((w) => (w.dataset.on = w === wt ? 'true' : 'false'));
    });
  });
})();
