/* Zingara 2026 — index page interactions */
(function () {
  'use strict';
  const $ = ZGUI.$, $$ = ZGUI.$$, reduce = ZGUI.reduce;

  /* =========================================================
     1. Splash gate + procedural light show
     ========================================================= */
  (function gate() {
    const el = $('#gate');
    if (!el) return;
    let saved = false;
    try { saved = sessionStorage.getItem('zg-gate') === '1'; } catch (e) {}
    const params = new URLSearchParams(location.search);
    if (saved || reduce || params.get('nogate') === '1') {
      el.remove();
      return;
    }
    ZGUI.lockScroll(true);
    const canvas = $('#gateCanvas');
    const ctx = canvas.getContext('2d', { alpha: false });
    let w = 0, h = 0, dpr = 1, raf = 0, running = true, start = performance.now();
    const palette = ['#EC4899', '#06B6D4', '#C8FF00', '#6666D9', '#FFD849', '#F32998'];
    const beams = [], dust = [];
    const rand = function (a, b) { return a + Math.random() * (b - a); };

    function build() {
      beams.length = 0; dust.length = 0;
      const n = window.innerWidth < 700 ? 15 : 24;
      for (let i = 0; i < n; i++) {
        beams.push({ a: (i / n) * Math.PI * 2 + rand(-.2, .2), sp: rand(.08, .26), ph: rand(0, 6.28), w: rand(.05, .17), c: palette[i % palette.length] });
      }
      for (let i = 0; i < 70; i++) {
        dust.push({ x: Math.random() * w, y: Math.random() * h, r: rand(.6, 2.6), vx: rand(-.12, .12), vy: rand(-.18, -.03), a: rand(.15, .7), c: palette[i % palette.length] });
      }
    }
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      w = el.clientWidth; h = el.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }
    function poly(cx, cy, r, sides, rot, fill, alpha) {
      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        const a = rot + (i / sides) * Math.PI * 2;
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.globalAlpha = alpha; ctx.fillStyle = fill; ctx.fill(); ctx.globalAlpha = 1;
    }
    function frame(now) {
      if (!running) return;
      const t = (now - start) / 1000;
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#08070C'; ctx.fillRect(0, 0, w, h);
      const cx = w * .5 + Math.sin(t * .14) * w * .055;
      const cy = h * .52 + Math.cos(t * .11) * h * .05;

      // soft stage haze
      let haze = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * .62);
      haze.addColorStop(0, 'rgba(80,22,110,.55)');
      haze.addColorStop(.45, 'rgba(38,8,56,.35)');
      haze.addColorStop(1, 'rgba(8,7,12,0)');
      ctx.fillStyle = haze; ctx.fillRect(0, 0, w, h);

      // sweeping light beams
      ctx.globalCompositeOperation = 'screen';
      const len = Math.hypot(w, h) * .95;
      beams.forEach(function (b) {
        const ang = b.a + Math.sin(t * b.sp + b.ph) * .5 + t * .05;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
        const g = ctx.createLinearGradient(0, 0, len, 0);
        g.addColorStop(0, hexA(b.c, .2)); g.addColorStop(.35, hexA(b.c, .09)); g.addColorStop(1, hexA(b.c, 0));
        ctx.fillStyle = g;
        const spread = b.w;
        ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(len, -len * spread); ctx.lineTo(len, len * spread); ctx.lineTo(0, 3); ctx.closePath(); ctx.fill();
        ctx.restore();
      });

      // stained-glass ring
      const ringR = Math.min(w, h) * .34;
      for (let i = 0; i < 12; i++) {
        const a0 = t * .12 + (i / 12) * Math.PI * 2;
        poly(cx, cy, ringR + 10, 3, a0, palette[i % palette.length], .045);
      }
      ctx.beginPath(); ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(246,188,62,.13)'; ctx.lineWidth = 1; ctx.stroke();

      // drifting dust
      dust.forEach(function (p) {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        ctx.globalAlpha = p.a * (0.55 + Math.sin(t + p.x * .01) * .45);
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(frame);
    }
    function hexA(hex, a) {
      const n = parseInt(hex.slice(1), 16);
      return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
    }
    resize();
    window.addEventListener('resize', resize);
    if (reduce) { frame(start); running = false; } else raf = requestAnimationFrame(frame);

    // focus trap inside the gate
    const focusList = [$('#gateSkip'), $('#gateEnter'), $('#gateExplore')].filter(Boolean);
    function gateKey(e) {
      if (e.key === 'Escape') { close(false); return; }
      if (e.key !== 'Tab') return;
      const first = focusList[0], last = focusList[focusList.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', gateKey);
    setTimeout(function () { $('#gateEnter').focus(); }, 500);

    let closing = false;
    function close(scroll) {
      if (closing) return; closing = true;
      running = false; cancelAnimationFrame(raf);
      document.removeEventListener('keydown', gateKey);
      window.removeEventListener('resize', resize);
      el.classList.add('is-gone');
      ZGUI.lockScroll(false);
      try { sessionStorage.setItem('zg-gate', '1'); } catch (e) {}
      if (scroll) {
        const main = document.getElementById('main');
        if (main) main.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
      setTimeout(function () { el.remove(); }, 780);
    }
    $('#gateEnter').addEventListener('click', function () { close(true); });
    $('#gateSkip').addEventListener('click', function () { close(true); });
    $('#gateExplore').addEventListener('click', function (e) { e.preventDefault(); close(true); });
  })();

  /* =========================================================
     2. Word highlight intro
     ========================================================= */
  (function wordIntro() {
    const copy = $('#introCopy');
    if (!copy) return;
    const hot = (copy.dataset.hot || '').split('|').map(function (s) { return s.toLowerCase(); });
    const raw = copy.textContent.trim();
    copy.textContent = '';
    const words = raw.split(/\s+/);
    words.forEach(function (word, i) {
      const span = document.createElement('span');
      span.className = 'w';
      const clean = word.replace(/[^a-z]/gi, '').toLowerCase();
      if (hot.indexOf(clean) > -1) span.classList.add('hot');
      span.textContent = word;
      copy.appendChild(span);
      if (i < words.length - 1) copy.appendChild(document.createTextNode(' '));
    });
    const spans = $$('.w', copy);
    let ticking = false;
    function update() {
      ticking = false;
      const rect = copy.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh * .84 - rect.top) / (rect.height + vh * .34)));
      const lit = Math.round(p * spans.length);
      spans.forEach(function (s, i) { s.classList.toggle('lit', i < lit); });
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
  })();

  /* =========================================================
     3. Crossing ribbon text
     ========================================================= */
  (function ribbons() {
    const a = ['#ribbonTextA', '#ribbonTextA2', '#ribbonTextA3'].map(function (q) { return $(q); });
    const b = ['#ribbonTextB', '#ribbonTextB2', '#ribbonTextB3'].map(function (q) { return $(q); });
    if (!a[0] || !b[0] || reduce) return;
    const start = performance.now();
    const step = 100 / 3;
    function tick(now) {
      const t = (now - start) / 1000;
      const aBase = (t * 2.1) % step;
      const bBase = (step - ((t * 1.7) % step)) % step;
      a.forEach(function (n, i) { if (n) n.setAttribute('startOffset', (aBase + i * step).toFixed(2) + '%'); });
      b.forEach(function (n, i) { if (n) n.setAttribute('startOffset', (bBase + i * step).toFixed(2) + '%'); });
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  /* =========================================================
     4. Horizontal pinned story strip
     ========================================================= */
  (function story() {
    const section = $('#story');
    const track = $('#storyTrack');
    if (!section || !track) return;
    const fill = $('#storyFill'), count = $('#storyCount');
    let max = 0, ticking = false;
    function measure() {
      max = Math.max(0, track.scrollWidth - window.innerWidth);
    }
    function update() {
      ticking = false;
      const vh = window.innerHeight;
      const top = section.offsetTop;
      const total = section.offsetHeight - vh;
      const p = Math.max(0, Math.min(1, (window.scrollY - top) / Math.max(1, total)));
      track.style.transform = 'translate3d(' + (-p * max).toFixed(1) + 'px,0,0)';
      if (fill) fill.style.transform = 'scaleX(' + p.toFixed(3) + ')';
      if (count) count.textContent = '0' + Math.min(4, Math.floor(p * 4) + 1) + ' / 04';
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    if (reduce) { section.style.height = 'auto'; return; }
    measure(); update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { measure(); update(); });
    window.addEventListener('load', function () { measure(); update(); });
  })();

  /* =========================================================
     5. Orbital 8-card wheel
     ========================================================= */
  (function wheel() {
    const section = $('#wheel'), stage = $('#wheelStage'), ring = $('#wheelRing');
    if (!section || !ring) return;

    function artFor(id, color) {
      const ink = '#1A1020';
      const common = 'fill="none" stroke="' + ink + '" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"';
      switch (id) {
        case 'star-stages':
          return '<svg viewBox="0 0 300 150" aria-hidden="true"><g ' + common + '><path d="M52 146 L92 44 L114 44 L96 146" fill="' + color + '" fill-opacity=".35"/><path d="M248 146 L208 44 L186 44 L204 146" fill="' + color + '" fill-opacity=".35"/><path d="M150 20 l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3z" fill="' + ink + '"/><circle cx="150" cy="70" r="44" stroke-dasharray="3 7"/><path d="M96 122c14-8 30-12 54-12s40 4 54 12"/><path d="M118 132v8M182 132v8"/></g></svg>';
        case 'sonic-lab':
          return '<svg viewBox="0 0 300 150" aria-hidden="true"><g ' + common + '><path d="M0 75c14 0 14-38 28-38s14 76 28 76 14-76 28-76 14 76 28 76 14-76 28-76 14 58 28 58" stroke="' + ink + '" stroke-width="4"/><path d="M0 96c12 0 12-22 24-22s12 44 24 44 12-44 24-44 12 44 24 44 12-44 24-44 12 22 24 22" stroke="' + color + '" stroke-width="5"/><circle cx="248" cy="58" r="26" fill="' + color + '" fill-opacity=".4"/><circle cx="248" cy="58" r="10" fill="' + ink + '"/><circle cx="248" cy="108" r="18"/><path d="M282 30v60" /></g></svg>';
        case 'wordcraft':
          return '<svg viewBox="0 0 300 150" aria-hidden="true"><g ' + common + '><path d="M34 34c-12 6-18 18-18 32v26h34V62H34c0-10 4-16 12-20z" fill="' + ink + '"/><path d="M106 34c-12 6-18 18-18 32v26h34V62h-16c0-10 4-16 12-20z" fill="' + ink + '"/><path d="M168 44h104M168 64h84M168 84h104M168 104h62" stroke="' + color + '" stroke-width="6"/><path d="M168 124h40"/></g></svg>';
        case 'design-arena':
          return '<svg viewBox="0 0 300 150" aria-hidden="true"><g ' + common + '><rect x="34" y="26" width="72" height="72" fill="' + color + '" fill-opacity=".5"/><circle cx="116" cy="82" r="30" fill="' + ink + '" fill-opacity=".85"/><path d="M150 30 L232 30 L256 104 L174 104 Z" fill="none"/><path d="M190 30v74M150 68h106" stroke-dasharray="4 5"/><path d="M36 122h224"/><path d="M44 112l-8 20M256 112l8 20"/></g></svg>';
        case 'street-arts':
          return '<svg viewBox="0 0 300 150" aria-hidden="true"><g ' + common + '><rect x="40" y="34" width="34" height="76" rx="5" fill="' + color + '" fill-opacity=".55"/><path d="M40 50h34M40 58h34M74 44h10v20H74"/><path d="M88 54l10 14"/><path d="M98 68c8 2 8 12 0 14s-8 12 0 14 7 10 0 12" stroke="' + ink + '"/><path d="M126 128l26-66 14 6-26 66z" fill="' + ink + '"/><path d="M190 40l22 0 -6 20 20 0 -30 52 6-32 -22 0z" fill="' + color + '"/><path d="M232 120c10-22 14-40 12-58" stroke-dasharray="5 6"/></g></svg>';
        case 'visuals':
          return '<svg viewBox="0 0 300 150" aria-hidden="true"><g ' + common + '><path d="M26 76c22-30 52-44 86-44s64 14 86 44c-22 30-52 44-86 44s-64-14-86-44z" fill="' + color + '" fill-opacity=".32"/><circle cx="112" cy="76" r="22" fill="' + ink + '"/><circle cx="118" cy="70" r="7" fill="' + color + '"/><rect x="206" y="34" width="54" height="26"/><rect x="206" y="66" width="54" height="26"/><rect x="206" y="98" width="54" height="22"/><path d="M212 40h16M212 72h16M212 104h16"/><path d="M132 20l4-12M100 24l-4-12"/></g></svg>';
        case 'arcade':
          return '<svg viewBox="0 0 300 150" aria-hidden="true"><g ' + common + '><g fill="' + ink + '"><rect x="56" y="50" width="18" height="18"/><rect x="92" y="50" width="18" height="18"/><rect x="128" y="50" width="18" height="18"/><rect x="74" y="68" width="18" height="18"/><rect x="110" y="68" width="18" height="18"/><rect x="92" y="86" width="18" height="18"/><rect x="56" y="104" width="18" height="18"/><rect x="128" y="104" width="18" height="18"/></g><path d="M186 42h20v20h-20zM224 42h20v20h-20z" fill="' + color + '"/><path d="M186 70h58v34h-58z" fill="none"/><path d="M200 86h30"/><path d="M242 116l6 10 6-10 6 10" stroke="' + color + '"/><path d="M24 124h252" stroke-dasharray="2 6"/></g></svg>';
        default:
          return '<svg viewBox="0 0 300 150" aria-hidden="true"><g ' + common + '><ellipse cx="150" cy="78" rx="112" ry="48"/><ellipse cx="150" cy="78" rx="84" ry="34"/><ellipse cx="150" cy="78" rx="54" ry="20" fill="' + color + '" fill-opacity=".4"/><path d="M42 78h216" stroke-dasharray="7 8"/><circle cx="216" cy="52" r="12" fill="' + ink + '"/><path d="M216 44v8l6 4"/><path d="M96 26c0 14 6 24 14 30" /><path d="M110 20l-14 6"/></g></svg>';
      }
    }

    const cards = ZG.CATEGORIES.map(function (cat, i) {
      const count = ZG.EVENTS.filter(function (e) { return e.cat === cat.id; }).length;
      return {
        id: cat.id, name: cat.name, color: cat.color, tag: cat.tag, line: cat.line,
        code: '0' + (i + 1), count: count, frost: cat.id === 'visuals' || cat.id === 'design-arena' ? false : false
      };
    });

    ring.innerHTML = cards.map(function (c, i) {
      const ink = ['#6666D9', '#EC4899'].indexOf(c.color) > -1;
      return '<button class="wcard" type="button" data-cat="' + c.id + '" aria-label="' + c.name + ' — view its events" style="--card:' + c.color + ';color:' + (ink ? '#F4F6FA' : '#151319') + '">' +
        '<span class="wcard__top"><span>ZINGARA 26 — KALEIDOS</span><b>' + c.code + ' / 08</b></span>' +
        '<span class="wcard__art">' + artFor(c.id, c.color) + '</span>' +
        '<span class="wcard__title">' + c.name.toUpperCase() + '</span>' +
        '<span class="wcard__sub">' + c.line + '</span>' +
        '<span class="wcard__foot"><span>' + c.count + ' events</span><span>VIEW <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M4 12L12 4M5 4h7v7"/></svg></span></span>' +
        '</button>';
    }).join('');

    const els = $$('.wcard', ring);
    const noEl = $('#wheelNo'), catEl = $('#wheelCat'), tagEl = $('#wheelTag');
    let radius = 600, current = 0, target = 0, raf = 0, spinning = false;

    function measure() {
      if (!els.length) return;
      const cw = els[0].offsetWidth || 320;
      radius = Math.max(cw * 1.33, 300);
      els.forEach(function (el) { el.style.setProperty('--r', radius + 'px'); });
    }
    function mod(n, m) { return ((n % m) + m) % m; }
    function apply() {
      els.forEach(function (el, i) {
        const deg = i * 45 + current;
        const rad = deg * Math.PI / 180;
        const x = Math.sin(rad) * radius;
        const z = Math.cos(rad) * radius - radius;
        const depth = (Math.cos(rad) + 1) / 2;
        const y = Math.sin(rad * 2) * 7;
        el.style.transform = 'translate(-50%,-50%) translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + z.toFixed(1) + 'px) rotateY(' + (-deg * .62).toFixed(1) + 'deg) rotateZ(' + (Math.sin(rad) * 1.6).toFixed(2) + 'deg)';
        el.style.opacity = '1';
        el.style.filter = 'brightness(' + (0.42 + depth * 0.58).toFixed(3) + ')';
        el.style.zIndex = Math.round(depth * 100);
        el.classList.toggle('is-active', mod(Math.round(-current / 45), 8) === i);
      });
      const active = mod(Math.round(-current / 45), 8);
      if (noEl) noEl.textContent = '0' + (active + 1);
      if (catEl) catEl.textContent = cards[active].name;
      if (tagEl) tagEl.textContent = cards[active].tag;
    }
    function loop() {
      raf = 0;
      const diff = target - current;
      current += diff * 0.09;
      if (Math.abs(diff) < 0.02) { current = target; apply(); return; }
      apply();
      raf = requestAnimationFrame(loop);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(loop); }
    function onScroll() {
      if (reduce) return;
      const vh = window.innerHeight;
      const total = section.offsetHeight - vh;
      const p = Math.max(0, Math.min(1, (window.scrollY - section.offsetTop) / Math.max(1, total)));
      target = -p * 315;
      kick();
    }

    els.forEach(function (el) {
      el.addEventListener('click', function () {
        const cat = el.getAttribute('data-cat');
        location.href = 'events.html?category=' + encodeURIComponent(cat);
      });
    });

    measure(); apply();
    if (!reduce) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', function () { measure(); apply(); });
      onScroll();
    }
    window.addEventListener('load', function () { measure(); apply(); });
  })();

  /* =========================================================
     6. Day selector
     ========================================================= */
  (function days() {
    const grid = $('#daysGrid'), panel = $('#dayPanel'), card = $('#dayCard');
    if (!grid || !card) return;
    grid.innerHTML = ZG.DAYS.map(function (d) {
      return '<button class="day" type="button" style="--c:' + d.color + '" aria-expanded="false" aria-controls="dayPanel" data-day="' + d.n + '">' +
        '<span class="day__no">0' + d.n + '</span>' +
        '<span class="day__name">' + d.name + '</span>' +
        '<span class="day__date">' + d.dates + '</span>' +
        '<span class="day__plus" aria-hidden="true">+</span>' +
        '</button>';
    }).join('');

    const tiles = $$('.day', grid);
    let open = -1;
    function render(n) {
      const d = ZG.dayN(n);
      const evs = ZG.eventsForDay(n).slice().sort(function (a, b) { return a.time.localeCompare(b.time); });
      const shown = evs.slice(0, 4);
      card.innerHTML =
        '<div><h3 id="dayTitle">' + d.name + '</h3><p class="mono">' + d.dateLong + '<br>' + d.note + '</p>' +
        '<a class="btn" style="margin-top:14px" href="schedule.html?day=' + n + '">Full schedule <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M4 12L12 4M5 4h7v7"/></svg></a></div>' +
        '<div><p class="mono" style="margin-bottom:6px">Locked so far · ' + evs.length + ' events</p><ul class="day-panel__list">' +
        shown.map(function (e) {
          return '<li><time>' + e.time + '</time><span style="display:block"><b>' + e.name + '</b><span>' + e.catName + ' · ' + e.stageName + '</span></span></li>';
        }).join('') +
        (evs.length > 4 ? '<li><time>+</time><span style="display:block"><b>' + (evs.length - 4) + ' more</b><span>See the full day grid</span></span></li>' : '') +
        '</ul></div>';
    }
    tiles.forEach(function (tile) {
      tile.addEventListener('click', function () {
        const n = Number(tile.dataset.day);
        if (open === n) {
          panel.classList.remove('is-open');
          tile.setAttribute('aria-expanded', 'false');
          open = -1; return;
        }
        open = n;
        tiles.forEach(function (t) { t.setAttribute('aria-expanded', String(Number(t.dataset.day) === n)); });
        render(n);
        panel.classList.add('is-open');
      });
    });
    render(1);
  })();

  /* =========================================================
     7. Rules modal
     ========================================================= */
  (function rules() {
    const modal = $('#ruleModal'), content = $('#ruleContent');
    if (!modal || !content) return;
    $$('[data-rule]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const r = ZG.RULES[Number(btn.dataset.rule)];
        content.innerHTML =
          '<span class="modal__tag" style="background:' + r.color + '">Rule ' + r.n + ' / 04</span>' +
          '<h3 id="ruleTitle">' + r.title + '</h3>' +
          '<p class="ev-modal__blurb" style="font-size:15px">' + r.intro + '</p>' +
          '<ul>' + r.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' +
          '<div class="ev-modal__cta"><a class="btn" href="register.html">Register a team <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 12L12 4M5 4h7v7"/></svg></a><span class="ev-modal__note">Full handbook at the help desk</span></div>';
        ZGUI.openModal(modal, { focus: '.modal__close' });
      });
    });
  })();

  /* =========================================================
     8. Procedural art gallery
     ========================================================= */
  (function gallery() {
    const rowA = $('#galleryRowA'), rowB = $('#galleryRowB');
    if (!rowA || !rowB) return;
    const names = ['Prism Drift', 'Signal Bloom', 'Quiet Riot', 'Paper Static', 'Chrome Petal', 'Night Cartography', 'Soft Error',
      'Colour Field', 'Second Sun', 'Tape Loop', 'Glass Choir', 'Low Tide', 'False Dawn', 'Open Circuit'];

    function mulberry(seed) {
      let a = seed >>> 0;
      return function () { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    }
    function art(i) {
      const r = mulberry(i * 7919 + 41);
      const P = ['#EC4899', '#06B6D4', '#C8FF00', '#FFD849', '#F58BD1', '#6666D9', '#FF6035', '#5BD7E8'];
      const c1 = P[i % P.length], c2 = P[(i + 3) % P.length], c3 = P[(i + 5) % P.length];
      const kind = i % 7;
      let body = '';
      if (kind === 0) {
        for (let k = 0; k < 11; k++) {
          body += '<circle cx="200" cy="160" r="' + (22 + k * 23) + '" fill="none" stroke="' + (k % 2 ? c1 : c2) + '" stroke-width="' + (3 + (k % 3) * 2) + '" stroke-dasharray="' + (k % 3 === 0 ? '14 10' : 'none') + '" opacity="' + (.35 + k * .05) + '"/>';
        }
        body += '<circle cx="200" cy="160" r="16" fill="' + c3 + '"/>';
      } else if (kind === 1) {
        for (let k = 0; k < 9; k++) {
          const x = -60 + k * 62, w = 36 + r() * 26;
          body += '<polygon points="' + x + ',0 ' + (x + w) + ',0 ' + (x + w + 150) + ',300 ' + (x + 110) + ',300" fill="' + (k % 2 ? c1 : c2) + '" opacity="' + (.16 + r() * .35) + '"/>';
        }
      } else if (kind === 2) {
        for (let row = 0; row < 6; row++) {
          for (let col = 0; col < 8; col++) {
            const rad = 3 + r() * 15;
            body += '<circle cx="' + (28 + col * 49) + '" cy="' + (28 + row * 49) + '" r="' + rad.toFixed(1) + '" fill="' + (r() > .72 ? c1 : (r() > .45 ? c2 : '#F4F6FA')) + '" opacity="' + (.35 + r() * .6).toFixed(2) + '"/>';
          }
        }
      } else if (kind === 3) {
        for (let k = 0; k < 10; k++) {
          let d = 'M-20 ' + (40 + k * 24);
          for (let x = 0; x <= 420; x += 20) {
            const y = 150 + Math.sin((x + k * 34) / 42) * (30 + k * 3) + k * 6;
            d += ' L' + x + ' ' + y.toFixed(1);
          }
          body += '<path d="' + d + '" fill="none" stroke="' + (k % 3 === 0 ? c1 : (k % 3 === 1 ? c2 : '#F4F6FA')) + '" stroke-width="' + (2 + (k % 4)) + '" opacity="' + (.25 + k * .06) + '"/>';
        }
      } else if (kind === 4) {
        for (let row = 0; row < 9; row++) {
          for (let col = 0; col < 12; col++) {
            if (r() > .55) {
              body += '<rect x="' + (col * 35 + 4) + '" y="' + (row * 35 + 4) + '" width="' + (8 + r() * 24).toFixed(1) + '" height="' + (8 + r() * 24).toFixed(1) + '" fill="' + (r() > .6 ? c1 : c2) + '" opacity="' + (.25 + r() * .6).toFixed(2) + '" transform="rotate(' + (r() > .8 ? 45 : 0) + ' ' + (col * 35 + 18) + ' ' + (row * 35 + 18) + ')"/>';
            }
          }
        }
      } else if (kind === 5) {
        for (let k = 0; k < 14; k++) {
          body += '<ellipse cx="200" cy="110" rx="26" ry="86" fill="none" stroke="' + (k % 2 ? c1 : c2) + '" stroke-width="2.4" transform="rotate(' + (k * 13) + ' 200 150)" opacity="' + (.3 + (k % 4) * .12) + '"/>';
        }
        body += '<circle cx="200" cy="150" r="24" fill="' + c3 + '" opacity=".8"/>';
      } else {
        for (let k = 0; k < 6; k++) {
          const s = 30 + k * 30;
          body += '<rect x="' + (200 - s) + '" y="' + (150 - s * .72) + '" width="' + (s * 2) + '" height="' + (s * 1.44) + '" fill="none" stroke="' + (k % 2 ? c1 : c2) + '" stroke-width="2.4" transform="rotate(' + (k * 7 - 12) + ' 200 150)" opacity="' + (.35 + k * .1) + '"/>';
        }
        body += '<line x1="0" y1="150" x2="400" y2="150" stroke="' + c3 + '" stroke-width="2" stroke-dasharray="6 8"/>';
      }
      return '<svg viewBox="0 0 400 300" role="img" aria-label="Procedural artwork ' + (i + 1) + ', ' + names[i] + '"><rect width="400" height="300" fill="#191620"/>' + body + '<text x="24" y="278" fill="#F4F6FA" opacity=".45" font-family="monospace" font-size="11" letter-spacing="2">STUDY ' + String(i + 1).padStart(2, '0') + '</text></svg>';
    }

    function tile(i) {
      return '<button class="gtile" type="button" data-art="' + i + '" aria-label="Enlarge ' + names[i] + '"><span>' + art(i) + '</span><span class="gtile__cap"><span>' + names[i] + '</span><b>' + String(i + 1).padStart(2, '0') + '</b></span></button>';
    }
    rowA.innerHTML = [0, 1, 2, 3, 4, 5, 6].map(tile).join('');
    rowB.innerHTML = [7, 8, 9, 10, 11, 12, 13].map(tile).join('');
    // seamless marquee: duplicate the exact set
    Array.prototype.slice.call(rowA.children).forEach(function (n) {
      const c = n.cloneNode(true);
      c.setAttribute('aria-hidden', 'true'); c.setAttribute('tabindex', '-1'); c.classList.add('is-clone');
      rowA.appendChild(c);
    });
    Array.prototype.slice.call(rowB.children).forEach(function (n) {
      const c = n.cloneNode(true);
      c.setAttribute('aria-hidden', 'true'); c.setAttribute('tabindex', '-1'); c.classList.add('is-clone');
      rowB.appendChild(c);
    });
    if (!reduce) {
      rowA.setAttribute('data-anim', 'on');
      rowB.setAttribute('data-anim', 'on');
    }

    const modal = $('#artModal'), holder = $('#artContent');
    document.querySelectorAll('.gtile').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const i = Number(btn.dataset.art);
        holder.innerHTML = '<div style="border:1px solid rgba(244,246,250,.2);border-radius:10px;overflow:hidden">' + art(i) + '</div>' +
          '<div style="display:flex;justify-content:space-between;gap:12px;margin-top:14px;font-family:\'Commit Mono\',monospace;font-size:10px;letter-spacing:.12em;text-transform:uppercase"><span style="color:var(--lime)">' + names[i] + '</span><span style="color:rgba(244,246,250,.5)">Study ' + String(i + 1).padStart(2, '0') + ' · SVG / procedural</span></div>' +
          '<p style="color:rgba(244,246,250,.6);font-size:13px;margin-top:10px">Generated in the browser from a seeded geometry routine. No source image, no stock, no scan.</p>';
        ZGUI.openModal(modal, { focus: '.modal__close' });
      });
    });
  })();
})();
