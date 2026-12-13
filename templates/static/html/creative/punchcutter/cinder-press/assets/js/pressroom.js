/* Cinder Press — pressroom: season swap, density overlay, carousel, paper popover, loupe */

(function () {
  const CP = window.CP;
  if (!CP) return;

  const name = (k) => (CP.inkName && CP.inkName[k]) || k;

  /* ================= season swap ================= */
  const poster = document.querySelector('[data-season-canvas]');
  const seasonTag = document.querySelector('[data-season-tag]');
  const tempMark = document.querySelector('[data-temp-mark]');
  const tempVal = document.querySelector('[data-temp-val]');
  const inkList = document.querySelector('[data-ink-list]');
  const seasonNote = document.querySelector('[data-season-note]');

  function drawPoster(key) {
    const s = CP.SEASONS[key];
    if (!poster || !s) return;
    const r = poster.getBoundingClientRect();
    CP.drawPlate(poster, {
      w: r.width || 720,
      h: r.height || 720,
      pitch: 5.4,
      kind: 'glyph',
      seed: { spring: 4, summer: 17, autumn: 29, winter: 46 }[key] || 4,
      inkA: CP.inkHex(s.inkA),
      inkB: CP.inkHex(s.inkB),
      paper: CP.paperDeep,
      registration: true
    });
    if (seasonTag) seasonTag.textContent = `${s.label} · ${name(s.inkA)} + ${name(s.inkB)}`;
    if (tempMark) tempMark.style.left = Math.max(2, Math.min(97, s.temp)) + '%';
    if (tempVal) tempVal.textContent = s.temp;
    if (seasonNote) seasonNote.textContent = s.note;
    if (inkList) {
      inkList.innerHTML = `
        <div class="ink-item"><span class="dot" style="background:${CP.inkHex(s.inkA)}"></span>${name(s.inkA)}<b>drum 1</b></div>
        <div class="ink-item"><span class="dot" style="background:${CP.inkHex(s.inkB)}"></span>${name(s.inkB)}<b>drum 2</b></div>
        <div class="ink-item"><span class="dot" style="background:${CP.paperDeep}"></span>Arena 120 uncoated<b>paper</b></div>`;
    }
  }

  document.querySelectorAll('[data-season-seg] button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-season-seg] button').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      drawPoster(btn.dataset.season);
      CP.toast(`${CP.SEASONS[btn.dataset.season].label} inks loaded. The poster is a four-second proof, not a promise.`);
    });
  });

  if (poster) {
    drawPoster('spring');
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => drawPoster(currentSeason()));
  }

  function currentSeason() {
    const on = document.querySelector('[data-season-seg] button[aria-pressed="true"]');
    return on ? on.dataset.season : 'spring';
  }

  /* ================= density overlay ================= */
  const heatBase = document.querySelector('[data-heat-base]');
  const heatOverlay = document.querySelector('[data-heat-overlay]');
  const heatToggle = document.querySelector('[data-heat-toggle]');
  const heatNote = document.querySelector('[data-heat-note]');
  const legendBar = document.querySelector('[data-legend-bar]');
  let heatPlate = null;

  function mixHeat(v) {
    const c1 = [37, 99, 235];
    const c2 = [124, 99, 198];
    const c3 = [220, 38, 38];
    let a, b, t;
    if (v < 0.5) { a = c1; b = c2; t = v / 0.5; } else { a = c2; b = c3; t = (v - 0.5) / 0.5; }
    return `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(a[2] + (b[2] - a[2]) * t)})`;
  }

  function drawHeatMaps() {
    if (!heatBase) return;
    const r = heatBase.getBoundingClientRect();
    heatPlate = CP.drawPlate(heatBase, {
      w: r.width || 760,
      h: r.height || 608,
      pitch: 4.6,
      kind: 'type',
      seed: 88,
      inkA: CP.inkHex('black'),
      inkB: CP.inkHex('aqua'),
      paper: CP.paperDeep
    });
    buildOverlay();
  }

  function buildOverlay() {
    if (!heatPlate || !heatOverlay) return;
    const cssW = heatPlate.w, cssH = heatPlate.h;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    heatOverlay.width = Math.round(cssW * dpr);
    heatOverlay.height = Math.round(cssH * dpr);
    const ctx = heatOverlay.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    const cols = 64, rows = Math.round(cols * (cssH / cssW) * 0.92);
    const cw = cssW / cols, ch = cssH / rows;
    const m1 = heatPlate.masks[0], m2 = heatPlate.masks2;

    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const x = (i + 0.5) / cols;
        const y = (j + 0.5) / rows;
        const a = sampleMax(m1, x, y, 0.09);
        const b = sampleMax(m2, x, y, 0.09);
        const v = Math.min(1, a * 0.82 + b * 0.36);
        if (v < 0.08) continue;
        ctx.fillStyle = mixHeat(v);
        ctx.globalAlpha = 0.06 + v * 0.42;
        const r = Math.cbrt(v) * Math.min(cw, ch) * 0.44;
        ctx.beginPath();
        ctx.arc(i * cw + cw / 2, j * ch + ch / 2, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function sampleMax(m, x, y, span) {
    let best = 0;
    for (let dy = -span; dy <= span; dy += span / 2) {
      for (let dx = -span; dx <= span; dx += span / 2) {
        const mx = Math.round((x + dx) * (m.w - 1));
        const my = Math.round((y + dy) * (m.h - 1));
        if (mx < 0 || my < 0 || mx >= m.w || my >= m.h) continue;
        const v = m.cov[my * m.w + mx];
        if (v > best) best = v;
      }
    }
    return best;
  }

  function sampleAvg(m, x, y, span) {
    let sum = 0, n = 0;
    for (let dy = -span; dy <= span; dy += span / 2) {
      for (let dx = -span; dx <= span; dx += span / 2) {
        const mx = Math.round((x + dx) * (m.w - 1));
        const my = Math.round((y + dy) * (m.h - 1));
        if (mx < 0 || my < 0 || mx >= m.w || my >= m.h) continue;
        sum += m.cov[my * m.w + mx];
        n++;
      }
    }
    return n ? sum / n : 0;
  }

  if (heatBase) {
    drawHeatMaps();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => drawHeatMaps());
    window.addEventListener('resize', debounce(() => {
      drawHeatMaps();
      if (heatToggle && heatToggle.getAttribute('aria-checked') === 'true') {
        heatOverlay.style.display = 'block';
      }
    }, 260));
  }

  if (heatToggle) {
    heatToggle.addEventListener('click', () => {
      const on = heatToggle.getAttribute('aria-checked') !== 'true';
      heatToggle.setAttribute('aria-checked', on ? 'true' : 'false');
      heatOverlay.style.display = on ? 'block' : 'none';
      if (legendBar) legendBar.style.opacity = on ? '1' : '.35';
      if (heatNote) {
        heatNote.textContent = on
          ? 'Overlay on. The solid pass sits top-left where the black screen is densest; the aqua drum thins out toward the right edge.'
          : 'Overlay is off. The sheet is Run 0424, paper trail, black and aqua at 15 and 75 degrees.';
      }
      CP.toast(on ? 'Density overlay on. Red is a solid pass, blue is bare paper.' : 'Density overlay off.');
    });
  }

  /* ================= carousel ================= */
  const viewport = document.querySelector('[data-carousel-viewport]');
  const dots = document.querySelector('[data-dots]');
  const carCount = document.querySelector('[data-carousel-count]');

  if (viewport) {
    viewport.innerHTML = CP.PRESS_SHEETS.map((s, i) => `
      <figure class="slide" data-slide="${i}">
        <div class="slide-plate"><canvas data-slide-canvas="${i}" aria-hidden="true"></canvas></div>
        <figcaption class="slide-cap">
          <strong>${s.title}</strong>
          <span>${s.note}</span>
        </figcaption>
      </figure>`).join('');

    viewport.querySelectorAll('[data-slide-canvas]').forEach((cv) => {
      const s = CP.PRESS_SHEETS[Number(cv.dataset.slideCanvas)];
      const r = cv.getBoundingClientRect();
      CP.drawPlate(cv, {
        w: r.width || 300, h: r.height || 400, pitch: 4.2, kind: s.kind, seed: s.seed,
        inkA: CP.inkHex(s.inks[0]), inkB: CP.inkHex(s.inks[1]), paper: CP.paperDeep
      });
    });

    if (dots) {
      dots.innerHTML = CP.PRESS_SHEETS.map((s, i) => `<button type="button" role="tab" data-dot="${i}" aria-current="${i === 0 ? 'true' : 'false'}" aria-label="Sheet ${i + 1}: ${s.title}"></button>`).join('');
    }

    const slides = () => Array.from(viewport.querySelectorAll('.slide'));

    function goTo(i) {
      const list = slides();
      const target = list[Math.max(0, Math.min(list.length - 1, i))];
      if (!target) return;
      viewport.scrollTo({ left: target.offsetLeft - viewport.offsetLeft, behavior: 'smooth' });
    }

    function indexNow() {
      const list = slides();
      const left = viewport.scrollLeft;
      let best = 0, bestD = Infinity;
      list.forEach((s, i) => {
        const d = Math.abs((s.offsetLeft - viewport.offsetLeft) - left);
        if (d < bestD) { bestD = d; best = i; }
      });
      return best;
    }

    function sync() {
      const i = indexNow();
      if (carCount) carCount.textContent = `${i + 1} / ${slides().length}`;
      if (dots) dots.querySelectorAll('[data-dot]').forEach((d) => d.setAttribute('aria-current', Number(d.dataset.dot) === i ? 'true' : 'false'));
    }

    viewport.addEventListener('scroll', debounce(sync, 90), { passive: true });

    document.querySelectorAll('[data-car-prev]').forEach((b) => b.addEventListener('click', () => goTo(indexNow() - 1)));
    document.querySelectorAll('[data-car-next]').forEach((b) => b.addEventListener('click', () => goTo(indexNow() + 1)));
    if (dots) dots.addEventListener('click', (e) => {
      const d = e.target.closest('[data-dot]');
      if (d) goTo(Number(d.dataset.dot));
    });

    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(indexNow() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(indexNow() - 1); }
    });

    window.addEventListener('resize', debounce(sync, 200));
    setTimeout(sync, 400);
  }

  /* ================= paper weight tooltips ================= */
  const tipButtons = Array.from(document.querySelectorAll('.tip[data-tip]'));
  if (tipButtons.length) {
    const tip = document.createElement('div');
    tip.className = 'tip-tip';
    tip.setAttribute('role', 'tooltip');
    tip.id = 'paper-tip';
    document.body.appendChild(tip);
    let openBtn = null;

    function place(btn) {
      tip.textContent = btn.dataset.tip;
      tip.dataset.on = 'true';
      btn.setAttribute('aria-describedby', 'paper-tip');
      const r = btn.getBoundingClientRect();
      const tw = tip.offsetWidth;
      const th = tip.offsetHeight;
      let left = Math.min(Math.max(8, r.left + r.width / 2 - tw / 2), window.innerWidth - tw - 8);
      let top = r.top - th - 10;
      if (top < 8) top = r.bottom + 10;
      tip.style.left = Math.round(left) + 'px';
      tip.style.top = Math.round(top) + 'px';
    }
    function hide() {
      tip.dataset.on = 'false';
      if (openBtn) {
        openBtn.dataset.open = 'false';
        openBtn.removeAttribute('aria-describedby');
      }
      openBtn = null;
    }
    tipButtons.forEach((btn) => {
      btn.addEventListener('pointerenter', () => {
        hide();
        openBtn = btn;
        btn.dataset.open = 'true';
        place(btn);
      });
      btn.addEventListener('pointerleave', () => { if (openBtn === btn) hide(); });
      btn.addEventListener('focus', () => { hide(); openBtn = btn; btn.dataset.open = 'true'; place(btn); });
      btn.addEventListener('blur', hide);
      btn.addEventListener('click', () => {
        if (openBtn === btn) { hide(); return; }
        hide();
        openBtn = btn;
        btn.dataset.open = 'true';
        place(btn);
      });
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
    window.addEventListener('scroll', hide, { passive: true });
  }

  /* ================= paper popover ================= */
  const popToggle = document.querySelector('[data-pop-toggle]');
  const popover = document.querySelector('[data-popover]');
  const popList = document.querySelector('[data-pop-list]');

  if (popList) {
    popList.innerHTML = CP.PAPERS.map((p) => `
      <div><dt>${p.name} ${p.gsm}</dt><dd>${p.feel}</dd></div>`).join('');
  }

  function setPop(open) {
    if (!popover || !popToggle) return;
    popover.dataset.open = open ? 'true' : 'false';
    popToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!open) popToggle.focus();
  }

  if (popToggle && popover) {
    popToggle.addEventListener('click', () => setPop(popover.dataset.open !== 'true'));
    document.querySelector('[data-pop-close]').addEventListener('click', () => setPop(false));
    document.addEventListener('click', (e) => {
      if (popover.dataset.open === 'true' && !popover.contains(e.target) && !popToggle.contains(e.target)) setPop(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && popover.dataset.open === 'true') setPop(false);
    });
  }

  /* ================= loupe ================= */
  const stage = document.querySelector('[data-loupe]');
  const baseCanvas = document.querySelector('[data-loupe-base]');
  const lens = document.querySelector('[data-lens]');
  const lensCanvas = lens ? lens.querySelector('canvas') : null;
  const outX = document.querySelector('[data-loupe-x]');
  const outY = document.querySelector('[data-loupe-y]');

  if (stage && baseCanvas && lens && lensCanvas) {
    const ZOOM = 4;
    const LENS = 168;
    let lensOn = false;
    let lx = 0, ly = 0;

    function drawBase() {
      const r = baseCanvas.getBoundingClientRect();
      CP.drawPlate(baseCanvas, {
        w: r.width || 760,
        h: r.height || 570,
        pitch: 4.5,
        kind: 'arcs',
        seed: 52,
        inkA: CP.inkHex('cobalt'),
        inkB: CP.inkHex('vermilion'),
        paper: CP.paperDeep,
        registration: true
      });
    }

    function moveLens(x, y) {
      const r = stage.getBoundingClientRect();
      const half = LENS / 2;
      lx = Math.max(half, Math.min(r.width - half, x));
      ly = Math.max(half, Math.min(r.height - half, y));
      lens.style.left = (lx - half) + 'px';
      lens.style.top = (ly - half) + 'px';

      const scale = baseCanvas.width / r.width;
      const srcW = (LENS / ZOOM) * scale;
      const ctx = lensCanvas.getContext('2d');
      ctx.clearRect(0, 0, lensCanvas.width, lensCanvas.height);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        baseCanvas,
        (lx - LENS / ZOOM / 2) * scale,
        (ly - LENS / ZOOM / 2) * scale,
        srcW,
        srcW * (lensCanvas.height / lensCanvas.width),
        0, 0, lensCanvas.width, lensCanvas.height
      );
      if (outX) outX.textContent = Math.round((lx / r.width) * 900);
      if (outY) outY.textContent = Math.round((ly / r.height) * 675);
    }

    function showLens(on) {
      lensOn = on;
      lens.dataset.on = on ? 'true' : 'false';
    }

    drawBase();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawBase);
    window.addEventListener('resize', debounce(() => {
      drawBase();
      if (lensOn) moveLens(lx, ly);
    }, 260));

    stage.addEventListener('pointerenter', (e) => {
      const r = stage.getBoundingClientRect();
      showLens(true);
      moveLens(e.clientX - r.left, e.clientY - r.top);
    });
    stage.addEventListener('pointermove', (e) => {
      if (!lensOn) showLens(true);
      const r = stage.getBoundingClientRect();
      moveLens(e.clientX - r.left, e.clientY - r.top);
    });
    stage.addEventListener('pointerleave', () => showLens(false));

    let cx = 0, cy = 0;
    stage.addEventListener('focus', () => {
      const r = stage.getBoundingClientRect();
      if (!cx) { cx = r.width / 2; cy = r.height / 2; }
      showLens(true);
      moveLens(cx, cy);
    });
    stage.addEventListener('blur', () => showLens(false));
    stage.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 48 : 12;
      const r = stage.getBoundingClientRect();
      let moved = true;
      if (e.key === 'ArrowLeft') cx = Math.max(0, cx - step);
      else if (e.key === 'ArrowRight') cx = Math.min(r.width, cx + step);
      else if (e.key === 'ArrowUp') cy = Math.max(0, cy - step);
      else if (e.key === 'ArrowDown') cy = Math.min(r.height, cy + step);
      else moved = false;
      if (moved) {
        e.preventDefault();
        showLens(true);
        moveLens(cx, cy);
      }
    });
  }

  /* ---------- utils ---------- */
  function debounce(fn, ms) {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), ms);
    };
  }
})();
