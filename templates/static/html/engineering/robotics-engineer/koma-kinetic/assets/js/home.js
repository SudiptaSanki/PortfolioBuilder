/* KOMA KINETIC LAB — floor page.
   Sky tear, pinned ribbon, spec deck switcher, ledger preview, nested
   zoom portal, fish tank and the galaxy band. */

(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function boot() {
    /* ---------------------------------------------------------- sky tear */
    const tearCanvas = $('#skyTear');
    if (tearCanvas && window.KKS) {
      const tear = KKS.skyTear(tearCanvas);
      const pct = $('#tearPct');
      const peel = $('#tearPeel');
      const close = $('#tearClose');
      if (peel) peel.addEventListener('click', () => tear.peel());
      if (close) close.addEventListener('click', () => tear.close());
      const badge = $('.tear__tag');
      function tick() {
        if (pct) pct.textContent = 'Peel ' + Math.round(tear.get() * 100) + '%';
        if (badge) badge.classList.toggle('badge--coral', tear.get() > 0.7);
        requestAnimationFrame(tick);
      }
      tick();
    }

    /* ----------------------------------------------------------- ribbon */
    const ribbon = $('#ribbon');
    const track = $('#ribbonTrack');
    const viewport = $('#ribbonViewport');
    const scrub = $('#ribbonScrub');
    const bar = $('#ribbonBar');
    const count = $('#ribbonCount');

    $$('[data-mech]').forEach((c) => {
      const i = Number(c.dataset.mech);
      KKS.ribbonArt(c, i);
    });

    if (ribbon && track && viewport) {
      let target = 0;
      let current = 0;
      let maxShift = 0;
      let ticking = false;

      const measure = () => {
        maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);
      };

      const paint = () => {
        if (window.matchMedia('(max-width: 959px)').matches || KKS.calm()) {
          track.style.transform = '';
          return;
        }
        current += (target - current) * 0.14;
        track.style.transform = 'translate3d(' + (-current * maxShift).toFixed(1) + 'px,0,0)';
        const p = maxShift ? current : 0;
        if (bar) bar.style.width = (8 + p * 92) + '%';
        if (count) {
          const n = Math.min(8, Math.max(1, Math.round(p * 7) + 1));
          count.textContent = String(n).padStart(2, '0') + ' / 08';
        }
        requestAnimationFrame(paint);
      };

      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const rect = ribbon.getBoundingClientRect();
          const total = ribbon.offsetHeight - window.innerHeight;
          if (total <= 0) { target = 0; return; }
          target = clamp(-rect.top / total, 0, 1);
          if (scrub && document.activeElement !== scrub) scrub.value = String(Math.round(target * 1000));
        });
      };

      measure();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', () => { measure(); onScroll(); });
      onScroll();
      requestAnimationFrame(paint);

      if (scrub) {
        scrub.addEventListener('input', () => {
          const rect = ribbon.getBoundingClientRect();
          const top = window.scrollY + rect.top;
          const total = ribbon.offsetHeight - window.innerHeight;
          const p = Number(scrub.value) / 1000;
          target = p;
          current = p;
          if (total > 0) window.scrollTo({ top: top + p * total, behavior: 'auto' });
        });
      }
    }

    /* ------------------------------------------------------- spec deck */
    const seg = $('[data-seg]');
    if (seg) {
      const sets = $$('.acc-set');
      seg.addEventListener('segchange', (e) => {
        const value = e.detail.value;
        sets.forEach((s) => { s.hidden = s.dataset.set !== value; });
        if (window.KKS && window.__specItem) {
          const map = {
            arms: { code: 'KX-04', series: 'arm', reach: 1400, payload: 45 },
            haptics: { code: 'HG-09', series: 'teleop', reach: 620, payload: 22 },
            sets: { code: 'SC-14', series: 'stage', reach: 2400, payload: 1400 }
          };
          Object.assign(window.__specItem, map[value]);
          window.__specItem.redraw();
        }
      });
    }

    const specArt = $('#specArt');
    if (specArt && window.KKS) {
      const item = { code: 'KX-04', series: 'arm', reach: 1400, payload: 45 };
      const engine = KKS.schematic(specArt, item);
      item.redraw = () => engine.redraw();
      window.__specItem = item;
    }

    /* ---------------------------------------------------------- ledger */
    const ledger = $('#ledger');
    const preview = $('#ledgerPreview');
    const pCanvas = $('#ledgerCanvas');
    const pName = $('#ledgerName');
    const pMeta = $('#ledgerMeta');
    const rows = $$('.ledger__row');

    if (pCanvas && window.KKS) {
      KKS.plateStill(pCanvas, 0);
    }

    if (ledger && preview && window.KKS && !window.matchMedia('(max-width: 959px)').matches) {
      const meta = [
        ['Fold', 'STAGE / 2025'],
        ['Loop 9', 'FILM / 2025'],
        ['Pallet cell', 'FACTORY / 2024'],
        ['Quiet hours', 'INSTALL / 2023'],
        ['Drift line', 'BIENNALE / 2023']
      ];
      let active = -1;
      let mx = 0;
      let my = 0;
      let shown = false;

      const place = () => {
        preview.style.left = mx + 'px';
        preview.style.top = my + 'px';
      };

      const show = (i) => {
        if (active === i) return;
        active = i;
        KKS.plateStill(pCanvas, i);
        pName.textContent = meta[i][0];
        pMeta.textContent = meta[i][1];
        preview.classList.add('is-on');
        place();
      };

      rows.forEach((row, i) => {
        row.addEventListener('pointerenter', (e) => {
          mx = e.clientX;
          my = e.clientY;
          show(i);
        });
        row.addEventListener('pointermove', (e) => {
          mx = e.clientX;
          my = e.clientY;
          place();
        });
        row.addEventListener('pointerleave', () => {
          active = -1;
          preview.classList.remove('is-on');
        });
        row.addEventListener('focus', () => {
          const r = row.getBoundingClientRect();
          mx = r.left + r.width * 0.6;
          my = r.top + r.height / 2;
          show(i);
        });
        row.addEventListener('blur', () => {
          active = -1;
          preview.classList.remove('is-on');
        });
      });
      window.addEventListener('scroll', () => {
        if (shown) preview.classList.remove('is-on');
      }, { passive: true });
      void shown;
    }

    /* thumbnails on small screens */
    $$('[data-thumb]').forEach((c) => {
      if (window.matchMedia('(max-width: 959px)').matches) {
        KKS.ledgerArt(c, Number(c.dataset.thumb));
      }
    });

    /* ------------------------------------------------------------ zoom */
    const stage = $('#zoomStage');
    const layers = $$('.zoom__layer');
    const depth = $('#zoomDepth');
    const tip = $('#zoomTip');
    const next = $('#zoomNext');
    const back = $('#zoomBack');
    let level = 0;

    const zoomPaint = () => {
      layers.forEach((el, i) => {
        const d = i - level;
        let s = 1;
        let o = 1;
        let b = 0;
        if (d < 0) { s = 2.5; o = 0; b = 3; }
        else if (d === 0) { s = 1; o = 1; b = 0; }
        else if (d === 1) { s = 0.46; o = 0.95; b = 0; }
        else if (d === 2) { s = 0.24; o = 0.5; b = 0; }
        else { s = 0.14; o = 0.24; b = 0; }
        el.style.setProperty('--s', s);
        el.style.setProperty('--o', o);
        el.style.setProperty('--b', b + 'px');
        el.style.zIndex = String(10 - Math.abs(d));
        el.style.pointerEvents = d === 0 ? 'auto' : 'none';
      });
      if (depth) depth.textContent = 'Depth 0' + (level + 1) + ' / 04';
      if (tip) tip.textContent = level === 3 ? 'Last drawing / pull back' : 'Click to step in';
      if (next) next.disabled = level === 3;
      if (back) back.disabled = level === 0;
    };

    const zoomIn = () => { level = Math.min(3, level + 1); zoomPaint(); };
    const zoomOut = () => { level = Math.max(0, level - 1); zoomPaint(); };
    const zoomReset = () => { level = 0; zoomPaint(); };

    if (stage && layers.length) {
      zoomPaint();
      if (next) next.addEventListener('click', zoomIn);
      if (back) back.addEventListener('click', zoomOut);
      stage.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        if (level === 3) zoomReset(); else zoomIn();
      });
      stage.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); zoomIn(); }
        if (e.key === 'Escape') { e.preventDefault(); zoomReset(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); zoomOut(); }
      });
    }

    /* ------------------------------------------------------------ tank */
    const tankCanvas = $('#tank');
    if (tankCanvas && window.KKS) {
      const tank = KKS.tank(tankCanvas, { label: 'TEST TANK 04' });
      const units = $('#tankUnits');
      const fed = $('#tankFed');
      const feed = $('#tankFeed');
      const scatter = $('#tankScatter');
      if (units) units.textContent = String(tank.count());
      if (feed) feed.addEventListener('click', () => {
        const n = tank.feed();
        if (fed) fed.textContent = String(n);
        if (window.KK) KK.toast({ title: 'Pellets dropped', body: 'Twenty-two units are already on their way. Watch the turtle, it always arrives last.', tone: 'accent' });
      });
      if (scatter) scatter.addEventListener('click', () => {
        tank.scatter();
        if (window.KK) KK.toast({ title: 'Scatter pulse', body: 'A soft burst at eight points. The koi regroup in about four seconds.', tone: 'coral' });
      });
    }

    /* ---------------------------------------------------------- galaxy */
    const galaxy = $('#galaxyCanvas');
    if (galaxy && window.KKS) KKS.galaxy(galaxy);

    /* ------------------------------------------------------- lab clock */
    const clock = $('#labClock');
    if (clock) {
      const update = () => {
        const now = new Date();
        const ist = new Date(now.getTime() + (330 + now.getTimezoneOffset()) * 60000);
        clock.textContent = String(ist.getHours()).padStart(2, '0') + ':' + String(ist.getMinutes()).padStart(2, '0');
      };
      update();
      window.setInterval(update, 30000);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
