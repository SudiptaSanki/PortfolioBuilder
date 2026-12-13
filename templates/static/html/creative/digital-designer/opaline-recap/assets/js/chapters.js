/* Opaline Recap — chapters interactions
   Quarter swap with season art, the canvas reel, halftone plates and notes. */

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

  /* One ledger behind the chapter numbers, shared with the stats page. */
  (function ledger() {
    const Y = window.OpalineYear;
    if (!Y) return;
    const nf = (n) => Math.round(n).toLocaleString('en-GB');
    const sum = document.querySelector('[data-quarter-sum]');
    document.querySelectorAll('[data-q-hours]').forEach((el) => {
      el.textContent = nf(Y.quarterTotals[+el.getAttribute('data-q-hours')]) + ' h';
    });
    document.querySelectorAll('[data-panel]').forEach((panel, i) => {
      const dd = panel.querySelector('[data-q-hours-dd]');
      if (dd) dd.textContent = nf(Y.quarterTotals[i]);
    });
    const august = Y.monthTotals[7];
    document.querySelectorAll('[data-august-hours]').forEach((el) => { el.textContent = nf(august); });
    document.querySelectorAll('[data-average-month]').forEach((el) => { el.textContent = nf(Y.averageMonth); });
    if (sum) {
      sum.textContent = 'Q1 ' + nf(Y.quarterTotals[0]) + ' + Q2 ' + nf(Y.quarterTotals[1]) + ' + Q3 ' +
        nf(Y.quarterTotals[2]) + ' + Q4 ' + nf(Y.quarterTotals[3]) + ' = ' + nf(Y.total) +
        ' hours. The sum is checked against the tracker, not typed by hand.';
    }
  })();

  const canvases = new Map();

  function fit(canvas) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: rect.width, h: rect.height };
  }

  /* ---------------- season art ---------------- */

  function drawSeason(canvas, mode, t) {
    const box = fit(canvas);
    if (!box) return;
    const { ctx, w, h } = box;
    ctx.clearRect(0, 0, w, h);

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#0B2A21');
    bg.addColorStop(.55, '#071C16');
    bg.addColorStop(1, '#04120D');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // a low sun or moon gives every quarter a horizon
    const disc = {
      winter: ['rgba(168,85,247,.30)', .2],
      spring: ['rgba(190,242,100,.24)', .3],
      summer: ['rgba(190,242,100,.32)', .22],
      autumn: ['rgba(168,85,247,.26)', .26]
    }[mode];
    const dx = mode === 'spring' ? w * .34 : w * .72;
    const dy = h * disc[1];
    const dr = Math.min(w, h) * (mode === 'summer' ? .34 : .24);
    const halo = ctx.createRadialGradient(dx, dy, 0, dx, dy, dr * 2.2);
    halo.addColorStop(0, disc[0]);
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = disc[0];
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(dx, dy, dr, 0, Math.PI * 2);
    ctx.stroke();

    // two soft ridges along the floor
    const ridge = (yBase, amp, color) => {
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, yBase);
      ctx.bezierCurveTo(w * .28, yBase - amp, w * .52, yBase + amp * .7, w * .74, yBase - amp * .3);
      ctx.bezierCurveTo(w * .86, yBase - amp * .8, w * .94, yBase - amp * .2, w, yBase - amp * .5);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };
    ridge(h * .8, h * .06, 'rgba(4,18,13,.55)');
    ridge(h * .89, h * .05, 'rgba(4,18,13,.7)');

    if (mode === 'winter') {
      const r = mulberry32(11);
      ctx.strokeStyle = 'rgba(148,163,184,.55)';
      for (let i = 0; i < 106; i++) {
        const x = r() * (w + 80) - 20;
        const y0 = (r() * h + t * (26 + r() * 60)) % (h + 60);
        const len = 10 + r() * 22;
        ctx.globalAlpha = .12 + r() * .3;
        ctx.lineWidth = r() > .85 ? 1.4 : .7;
        ctx.beginPath();
        ctx.moveTo(x, y0 - len);
        ctx.lineTo(x - len * .32, y0);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = 'rgba(168,85,247,.5)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(w * .82, h * .18, Math.min(w, h) * .34, Math.PI * .6, Math.PI * 1.9);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(248,250,252,.14)';
      ctx.beginPath();
      ctx.arc(w * .82, h * .18, Math.min(w, h) * .44, Math.PI * .7, Math.PI * 1.7);
      ctx.stroke();
    }

    if (mode === 'spring') {
      const r = mulberry32(23);
      const base = h * .92;
      for (let i = 0; i < 14; i++) {
        const x = (i + .6) * (w / 11.5) + (r() - .5) * 10;
        const grow = (.55 + r() * .45) * (1 + Math.sin(t * .6 + i) * .06);
        const top = base - h * .58 * grow;
        ctx.strokeStyle = 'rgba(190,242,100,' + (.2 + r() * .35).toFixed(2) + ')';
        ctx.lineWidth = .9;
        ctx.beginPath();
        ctx.moveTo(x, base);
        ctx.quadraticCurveTo(x + Math.sin(i + t * .4) * 14, (base + top) / 2, x + Math.sin(i) * 8, top);
        ctx.stroke();
        ctx.fillStyle = 'rgba(190,242,100,.75)';
        ctx.beginPath();
        ctx.arc(x + Math.sin(i) * 8, top, 1.6 + r() * 1.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(168,85,247,.4)';
        ctx.beginPath();
        ctx.arc(x + Math.sin(i) * 8 + 5, top + 7, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(248,250,252,.10)';
      ctx.beginPath();
      ctx.moveTo(0, base); ctx.lineTo(w, base); ctx.stroke();
    }

    if (mode === 'summer') {
      const cx = w * .68, cy = h * .38;
      const ring = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h) * .46);
      ring.addColorStop(0, 'rgba(190,242,100,.22)');
      ring.addColorStop(1, 'rgba(190,242,100,0)');
      ctx.fillStyle = ring;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 5; i++) {
        ctx.strokeStyle = 'rgba(190,242,100,' + (.42 - i * .065).toFixed(2) + ')';
        ctx.lineWidth = i === 0 ? 1.3 : .7;
        ctx.beginPath();
        ctx.arc(cx, cy, 26 + i * 22 + Math.sin(t * .7 + i) * 3, 0, Math.PI * 2);
        ctx.stroke();
      }
      const r = mulberry32(37);
      for (let i = 0; i < 38; i++) {
        const a = r() * Math.PI * 2 + t * .12 * (r() > .5 ? 1 : -1);
        const rad = 60 + r() * Math.min(w, h) * .42;
        ctx.fillStyle = r() > .6 ? 'rgba(168,85,247,.6)' : 'rgba(248,250,252,.5)';
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad * .8, .8 + r() * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(248,250,252,.08)';
      ctx.beginPath(); ctx.moveTo(0, h * .84); ctx.lineTo(w, h * .72); ctx.stroke();
    }

    if (mode === 'autumn') {
      const r = mulberry32(53);
      for (let i = 0; i < 52; i++) {
        const x = r() * w;
        const speed = 14 + r() * 34;
        const y = (r() * h + t * speed) % (h + 40) - 20;
        const drift = Math.sin(t * .8 + i) * 9;
        ctx.fillStyle = r() > .55 ? 'rgba(168,85,247,.55)' : 'rgba(190,242,100,.4)';
        ctx.globalAlpha = .4 + r() * .5;
        ctx.beginPath();
        ctx.ellipse(x + drift, y, 2 + r() * 2.4, 1.2 + r() * 1.2, i, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = 'rgba(248,250,252,.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h * .78);
      ctx.bezierCurveTo(w * .3, h * .7, w * .6, h * .88, w, h * .74);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(168,85,247,.35)';
      ctx.beginPath();
      ctx.arc(w * .16, h * .24, Math.min(w, h) * .3, Math.PI * 1.1, Math.PI * 2.1);
      ctx.stroke();
    }
  }

  /* ---------------- season swap ---------------- */

  (function seasons() {
    const tabs = $$('[data-season-tab]');
    const panels = $$('[data-panel]');
    if (!tabs.length || !panels.length) return;
    const stage = $('[data-season-stage]');
    const arts = panels.map((p) => $('canvas[data-season-art]', p));
    const modes = ['winter', 'spring', 'summer', 'autumn'];
    let current = 0;
    let raf = 0;
    const start = performance.now();

    function paintActive() {
      const t = (performance.now() - start) / 1000;
      const canvas = arts[current];
      if (canvas) drawSeason(canvas, modes[current], reduce.matches ? 2.4 : t);
    }

    function loop() {
      paintActive();
      raf = requestAnimationFrame(loop);
    }

    function stop() { cancelAnimationFrame(raf); raf = 0; }

    function activate(next, focusTab) {
      if (next === current) return;
      const dir = next > current ? 1 : -1;
      tabs[current].setAttribute('aria-selected', 'false');
      tabs[current].tabIndex = -1;
      panels[current].classList.remove('is-active');
      panels[current].setAttribute('aria-hidden', 'true');
      panels[current].setAttribute('inert', '');

      current = next;

      tabs[current].setAttribute('aria-selected', 'true');
      tabs[current].tabIndex = 0;
      if (focusTab) tabs[current].focus();
      panels[current].removeAttribute('aria-hidden');
      panels[current].removeAttribute('inert');
      panels[current].style.setProperty('--dir', (dir * 22) + 'px');
      panels[current].classList.add('is-active');

      if (stage) {
        stage.style.setProperty('--flash', '1');
      }
      // wait for layout so the canvas has a size
      requestAnimationFrame(() => {
        paintActive();
        stop();
        if (!reduce.matches) loop();
      });
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activate(i, false));
      tab.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = tabs.length - 1;
        if (next === null) return;
        e.preventDefault();
        activate(next, true);
      });
    });

    $$('[data-season-next]').forEach((btn) => {
      btn.addEventListener('click', () => activate((current + 1) % panels.length, true));
    });

    let rsz = 0;
    window.addEventListener('resize', () => {
      clearTimeout(rsz);
      rsz = setTimeout(() => { paintActive(); }, 180);
    });

    paintActive();
    if (!reduce.matches) loop();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else if (!raf && !reduce.matches) loop();
    });
  })();

  /* ---------------- reel ---------------- */

  const clips = [
    { mode: 'cut', dur: 6 },
    { mode: 'shadow', dur: 5 },
    { mode: 'water', dur: 8 },
    { mode: 'crowd', dur: 7 },
    { mode: 'stack', dur: 6 },
    { mode: 'door', dur: 5 }
  ];

  function drawClip(ctx, mode, t, w, h) {
    ctx.clearRect(0, 0, w, h);
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#061A14');
    bg.addColorStop(1, '#04120D');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    if (mode === 'cut') {
      ctx.strokeStyle = 'rgba(190,242,100,.5)';
      ctx.lineWidth = 1.2;
      const gap = w / 9;
      for (let i = 0; i < 9; i++) {
        const x = i * gap + Math.sin(t * 1.4 + i) * 6;
        ctx.globalAlpha = .25 + Math.abs(Math.sin(t + i)) * .5;
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = 'rgba(248,250,252,.25)';
      ctx.beginPath();
      ctx.arc(w * .5, h * .5, h * .3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(168,85,247,.35)';
      ctx.fillRect(w * .36, h * .44, w * .28, h * .04);
    }

    if (mode === 'shadow') {
      const ang = t * .55;
      ctx.save();
      ctx.translate(w * .5, h * .55);
      ctx.rotate(-.35);
      const len = w * .46;
      ctx.fillStyle = 'rgba(190,242,100,.14)';
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(len, -len * Math.tan(.32)); ctx.lineTo(len, len * Math.tan(.32)); ctx.closePath();
      ctx.fill();
      ctx.rotate(ang * .4);
      ctx.strokeStyle = 'rgba(248,250,252,.5)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-len * .9, 0); ctx.stroke();
      ctx.strokeStyle = 'rgba(168,85,247,.55)';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -len * .55); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = 'rgba(248,250,252,.8)';
      ctx.beginPath(); ctx.arc(w * .5, h * .55, 3, 0, Math.PI * 2); ctx.fill();
    }

    if (mode === 'water') {
      for (let i = 0; i < 7; i++) {
        const p = ((t * .18 + i / 7) % 1);
        ctx.strokeStyle = 'rgba(190,242,100,' + ((1 - p) * .34).toFixed(2) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(w * .5, h * .58, p * w * .46, p * h * .3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(168,85,247,.2)';
      for (let i = 0; i < 4; i++) {
        const p = ((t * .12 + i / 4) % 1);
        ctx.beginPath();
        ctx.ellipse(w * .32, h * .34, p * w * .2, p * h * .18, .4, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(248,250,252,.06)';
      ctx.fillRect(0, h * .62, w, h * .38);
    }

    if (mode === 'crowd') {
      const r = mulberry32(77);
      for (let i = 0; i < 48; i++) {
        const x = r() * w;
        const y = h * .58 + r() * h * .3;
        const bob = Math.sin(t * 1.6 + i * .7) * 3;
        ctx.fillStyle = i % 7 === 0 ? 'rgba(190,242,100,.75)' : 'rgba(248,250,252,' + (.16 + r() * .4).toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(x, y + bob, 3 + r() * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(248,250,252,.12)';
        ctx.beginPath(); ctx.moveTo(x, y + 5); ctx.lineTo(x, h); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(168,85,247,.16)';
      ctx.fillRect(w * .1, h * .16, w * .8, h * .2);
      ctx.strokeStyle = 'rgba(190,242,100,.5)';
      ctx.strokeRect(w * .1, h * .16, w * .8, h * .2);
    }

    if (mode === 'stack') {
      for (let i = 0; i < 4; i++) {
        const wave = Math.sin(t * 1.1 + i * .8);
        const x = w * .24 + i * w * .12;
        const y = h * .3 + i * h * .05 + wave * 8;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(-.08 + i * .03 + wave * .02);
        ctx.fillStyle = 'rgba(12,41,32,.9)';
        ctx.strokeStyle = i === 2 ? 'rgba(190,242,100,.7)' : 'rgba(248,250,252,.22)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(0, 0, w * .34, h * .46, 8);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(248,250,252,.35)';
        ctx.fillRect(14, 16, w * .16, 3);
        ctx.fillRect(14, 26, w * .1, 3);
        ctx.fillStyle = i === 2 ? 'rgba(168,85,247,.7)' : 'rgba(190,242,100,.35)';
        ctx.beginPath(); ctx.arc(w * .28, h * .38, 5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }

    if (mode === 'door') {
      const open = .5 + Math.sin(t * .8) * .5;
      ctx.fillStyle = 'rgba(190,242,100,.14)';
      ctx.beginPath();
      ctx.moveTo(w * .54, h * .18);
      ctx.lineTo(w * .94, h * .06 + open * h * .1);
      ctx.lineTo(w * .94, h * .94);
      ctx.lineTo(w * .54, h * .82);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(190,242,100,.5)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = 'rgba(6,26,20,.92)';
      ctx.fillRect(w * .1, h * .16, w * .44, h * .68);
      ctx.strokeStyle = 'rgba(248,250,252,.3)';
      ctx.strokeRect(w * .1, h * .16, w * .44, h * .68);
      ctx.fillStyle = 'rgba(248,250,252,.5)';
      ctx.beginPath(); ctx.arc(w * .48, h * .5, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(168,85,247,.4)';
      ctx.beginPath(); ctx.moveTo(w * .1, h * .84); ctx.lineTo(w * .54, h * .84); ctx.stroke();
    }
  }

  function drawStill(canvas, mode, t) {
    const box = fit(canvas);
    if (!box) return;
    drawClip(box.ctx, mode, t, box.w, box.h);
  }

  // ribbon thumbnails
  const clipButtons = $$('[data-clip]');
  clipButtons.forEach((btn, i) => {
    const canvas = $('canvas', btn);
    if (!canvas) return;
    let seen = false;
    const paint = () => { drawStill(canvas, clips[i].mode, 1.3 + i * .9); seen = true; };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { paint(); io.disconnect(); } });
      }, { threshold: .2 });
      io.observe(canvas);
    }
    window.addEventListener('resize', () => { if (seen) paint(); });
    paint();
  });

  // player
  (function player() {
    const sheet = $('#reelSheet');
    const canvas = $('[data-reel-canvas]');
    if (!sheet || !canvas) return;
    const title = $('[data-reel-title]', sheet);
    const kicker = $('[data-reel-kicker]', sheet);
    const caption = $('[data-reel-caption]', sheet);
    const playBtn = $('[data-reel-play]', sheet);
    const playLabel = $('[data-play-label]', sheet);
    const bar = $('[data-reel-bar]', sheet);
    const timeEl = $('[data-reel-time]', sheet);
    let currentClip = clips[0];
    let playing = false;
    let raf = 0;
    let t0 = 0;
    let elapsed = 0;

    function tick(now) {
      if (!playing) return;
      if (!t0) t0 = now;
      elapsed = Math.min(currentClip.dur, elapsed + (now - t0) / 1000);
      t0 = now;
      const box = fit(canvas);
      if (box) drawClip(box.ctx, currentClip.mode, elapsed, box.w, box.h);
      if (bar) bar.style.width = (elapsed / currentClip.dur * 100).toFixed(1) + '%';
      if (timeEl) timeEl.textContent = elapsed.toFixed(1).padStart(4, '0') + ' s';
      if (elapsed >= currentClip.dur) {
        playing = false;
        setPlayIcon(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    }

    function start() {
      if (playing) return;
      playing = true;
      t0 = 0;
      if (elapsed >= currentClip.dur) elapsed = 0;
      setPlayIcon(true);
      raf = requestAnimationFrame(tick);
    }

    function pause() {
      playing = false;
      cancelAnimationFrame(raf);
      setPlayIcon(false);
    }

    function setPlayIcon(isPlaying) {
      if (playLabel) playLabel.textContent = isPlaying ? 'Pause' : (elapsed >= currentClip.dur ? 'Replay' : 'Play');
      if (playBtn) playBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
      const icon = $('[data-play-icon]', sheet);
      if (icon) icon.setAttribute('d', isPlaying ? 'M8 5h3v14H8zM13 5h3v14h-3z' : 'M8 5l11 7-11 7V5z');
    }

    function open(btn) {
      const i = parseInt(btn.getAttribute('data-clip'), 10) || 0;
      currentClip = clips[i];
      elapsed = 0;
      if (title) title.textContent = btn.getAttribute('data-title') || 'Clip';
      if (kicker) kicker.textContent = btn.getAttribute('data-kicker') || '';
      if (caption) caption.textContent = btn.getAttribute('data-caption') || '';
      if (bar) bar.style.width = '0%';
      if (timeEl) timeEl.textContent = '00.0 s';
      window.Opaline.sheet.open(sheet, btn);
      requestAnimationFrame(() => {
        const box = fit(canvas);
        if (box) drawClip(box.ctx, currentClip.mode, reduce.matches ? 1.6 : 0, box.w, box.h);
        if (!reduce.matches) start(); else setPlayIcon(false);
      });
    }

    clipButtons.forEach((b) => b.addEventListener('click', () => open(b)));
    if (playBtn) playBtn.addEventListener('click', () => {
      if (playing) pause(); else start();
    });
    document.addEventListener('sheet:close', (e) => {
      if (e.detail && e.detail.id === 'reelSheet') { pause(); elapsed = 0; }
    });
    window.addEventListener('resize', () => {
      const box = fit(canvas);
      if (box) drawClip(box.ctx, currentClip.mode, elapsed, box.w, box.h);
    });
  })();

  /* ---------------- halftone plates ---------------- */

  (function plates() {
    const items = $$('[data-plate]');
    if (!items.length) return;
    const notes = [
      {
        kicker: '22 January · 09:14',
        title: 'First day back, kettle still broken',
        body: ['We opened the studio on 22 January with no briefs on the wall until February and a kettle that had been broken since the Christmas dinner. Ana spent the morning going through the 2025 invoices and found €4,100 of work we had never billed.',
          'That morning set the tone for Q1: fewer pitches, better paperwork. It is also why the year ends with a clean ledger for the first time since 2021.'],
        facts: [['People', '6'], ['Billed late', '€4,100'], ['Briefs', '0']],
        sign: 'Ana, studio lead'
      },
      {
        kicker: '17 March · 16:40',
        title: 'Vela delivered, one typeface over budget',
        body: ['Nine weeks from first call to final files. Three rounds, which is two fewer than we quote for an identity. The extra cost was a typeface licence we did not put in the estimate: €1,800 for a family the client now uses across the whole company.',
          'They have renewed for a packaging system in 2027. We have put the licence line into every identity estimate since.'],
        facts: [['Weeks', '9'], ['Rounds', '3'], ['Overrun', '€1,800']],
        sign: 'Tomás, design'
      },
      {
        kicker: '14 April · 10:05',
        title: 'Inês starts as producer',
        body: ['Our first hire since 2023, and the first person whose job is to say no to things. The Tuesday call rule came from her second week. By June the founders were finishing at 19:00 instead of 23:00, and the studio logged 6% more billable hours than the same period last year.',
          'The hire paid for itself by August.'],
        facts: [['Hire', '1'], ['Output', '+6%'], ['Call day', 'Tuesday']],
        sign: 'Inês, producer'
      },
      {
        kicker: '08 June · 06:20',
        title: 'The pipe above the studio',
        body: ['The building’s riser failed at about six in the morning. By the time anyone opened the door, there were four centimetres of water across the floor and the backup drive under the desk had been sitting in it for two hours.',
          'We lost two weeks of mockups and eleven days of work that was never pushed anywhere else. The insurance paid for the floor and the desks. It did not pay for the files.'],
        facts: [['Days closed', '12'], ['Mockups lost', '2 weeks'], ['Backup age', '21 days']],
        sign: 'Tomás, design'
      },
      {
        kicker: '12 September · 11:48',
        title: 'Copenhagen, first show outside Portugal',
        body: ['We took Ribbon to a two-day product fair in Copenhagen. 240 people used the prototype, 38 left an address that worked, and two of them signed retainers in October. The flight cost less than the booth.',
          'The queue was the useful part: people waited six minutes and still came back after lunch. We have rebuilt the onboarding around what they did in those six minutes.'],
        facts: [['Visitors', '240'], ['Addresses', '38'], ['Clients', '2']],
        sign: 'Marta, product'
      },
      {
        kicker: '21 November · 18:00',
        title: 'Three weeks with the studio closed',
        body: ['We stopped taking briefs on 2 November and spent the next three weeks finishing what was already open. Four projects shipped before the 30th. One retainer, worth €18,000, walked because we would not start before January.',
          'It was the first time we had closed in November. December has been quiet enough to plan 2027 properly, which has not happened for three years.'],
        facts: [['Weeks', '3'], ['Projects', '4'], ['Lost', '€18,000']],
        sign: 'Ana, studio lead'
      }
    ];

    const sheet = $('#noteSheet');
    const titleEl = $('[data-note-title]', sheet);
    const kickerEl = $('[data-note-kicker]', sheet);
    const bodyEl = $('[data-note-body]', sheet);

    function openNote(note, opener) {
      if (!sheet) return;
      kickerEl.textContent = note.kicker;
      titleEl.textContent = note.title;
      bodyEl.innerHTML =
        note.body.map((p) => '<p>' + p + '</p>').join('') +
        '<dl class="note-facts">' + note.facts.map((f) => '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>').join('') + '</dl>' +
        '<p class="note-sign">' + note.sign + '</p>';
      window.Opaline.sheet.open(sheet, opener);
    }

    items.forEach((plate, i) => {
      const dots = $('.plate-dots', plate);
      plate.addEventListener('pointermove', (e) => {
        const r = plate.getBoundingClientRect();
        if (dots) {
          dots.style.setProperty('--px', (e.clientX - r.left) + 'px');
          dots.style.setProperty('--py', (e.clientY - r.top) + 'px');
        }
      });
      plate.addEventListener('pointerleave', () => {
        if (dots) { dots.style.setProperty('--px', '50%'); dots.style.setProperty('--py', '50%'); }
      });
      plate.addEventListener('click', () => openNote(notes[i], plate));
    });

    const method = $('[data-method]');
    if (method) method.addEventListener('click', () => {
      openNote({
        kicker: 'Method · updated 08 December 2026',
        title: 'How the numbers are counted',
        body: ['Hours come from Harvest, one timer per person per project. Holidays, sick days and internal reading are logged but excluded from the client totals, which is why the twelve-month sum is 12,480 rather than 14,976.',
          'Project counts include anything that ran longer than five billable hours. A logo refresh that took an afternoon is not a project; the four-day pitch we lost in March is.',
          'The heat map on the next page uses the same ledger, one cell per day. Days with no entry are shown as empty rather than zero, because those are different things.'],
        facts: [['Source', 'Harvest'], ['Cut-off', '5 h'], ['Pulled', '08.12.2026']],
        sign: 'Opaline studio'
      }, method);
    });
  })();
})();
