/* Sorin — home interactions */
(function () {
  'use strict';
  const Sorin = window.Sorin || {};

  /* ---------- hero plate parallax ---------- */
  const hero = document.querySelector('.hero');
  const visual = document.querySelector('.hero-visual');
  if (hero && visual && window.matchMedia('(hover: hover) and (pointer: fine)').matches && !Sorin.reduced?.matches) {
    let raf = 0, tx = 0, ty = 0;
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tx = nx * 14;
      ty = ny * 10;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        visual.style.setProperty('--px', tx.toFixed(1) + 'px');
        visual.style.setProperty('--py', ty.toFixed(1) + 'px');
        raf = 0;
      });
    }, { passive: true });
    hero.addEventListener('pointerleave', () => {
      visual.style.setProperty('--px', '0px');
      visual.style.setProperty('--py', '0px');
    });
  }

  /* ---------- season swap ---------- */
  const SEASONS = {
    winter: {
      title: 'Winter frost',
      note: 'Pineapple lilies keep the east bench green through January. By ten the inside of the glass runs with condensation and the vents stay shut.',
      temp: '21.4 °C', rh: '68%', lux: '400 lux'
    },
    tropical: {
      title: 'Tropical mist',
      note: 'Misters run every nine minutes. Philodendron leaves hold water in the cups where the stem meets the blade, and the floor stays slick all morning.',
      temp: '27.8 °C', rh: '92%', lux: '1,100 lux'
    },
    desert: {
      title: 'Desert dusk',
      note: 'The vents open at noon and the glass cools within the hour. A cactus will take a fortnight to notice that anything has changed.',
      temp: '32.3 °C', rh: '24%', lux: '2,400 lux'
    },
    cloud: {
      title: 'Cloud forest',
      note: 'Fog on the hour, every hour. Moss covers the path stones before the season is out, and the ferns keep dripping until midnight.',
      temp: '18.6 °C', rh: '96%', lux: '620 lux'
    }
  };
  const pane = document.querySelector('[data-season]');
  if (pane) {
    const title = document.querySelector('[data-season-title]');
    const note = document.querySelector('[data-season-note]');
    const temp = document.querySelector('[data-season-temp]');
    const rh = document.querySelector('[data-season-rh]');
    const lux = document.querySelector('[data-season-lux]');
    const tag = document.querySelector('[data-season-tag]');
    const btns = [...document.querySelectorAll('[data-season-btn]')];

    const setSeason = (key, announce) => {
      const s = SEASONS[key];
      if (!s) return;
      pane.dataset.season = key;
      if (title) title.textContent = s.title;
      if (note) note.textContent = s.note;
      if (temp) temp.textContent = s.temp;
      if (rh) rh.textContent = s.rh;
      if (lux) lux.textContent = s.lux;
      if (tag) tag.textContent = s.title;
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.seasonBtn === key)));
      if (announce) {
        Sorin.toast &&
          Sorin.toast({
            title: `${s.title} — ${s.temp}`,
            body: `${s.rh} humidity, ${s.lux}. The pane is showing House ${['winter', 'tropical', 'desert', 'cloud'].indexOf(key) + 1}.`
          });
      }
    };

    btns.forEach((b) => b.addEventListener('click', () => setSeason(b.dataset.seasonBtn, false)));
    setSeason('winter', false);
  }

  /* ---------- dome portal ---------- */
  const HOT = {
    canopy: {
      kicker: 'Hotspot 01 · 4.2 m',
      title: 'The canopy',
      body: 'The iron ribs carry a walkway at four metres. Epiphytes are wired straight to the arch instead of potted, so their roots hang free in the warm air and take what the mist leaves them.',
      items: [
        ['Platycerium bifurcatum', 'staghorn fern'],
        ['Monstera deliciosa', 'fruit at six years'],
        ['Rhipsalis baccifera', 'mistletoe cactus']
      ],
      origin: '38% 26%',
      x: '38%', y: '26%'
    },
    basin: {
      kicker: 'Hotspot 02 · floor level',
      title: 'The basin edge',
      body: 'A single cast-iron trough, relined in 1998. Water comes up from the borehole at fourteen degrees and has cooled to twelve by the time it crosses the house.',
      items: [
        ['Victoria amazonica', 'leaf 1.4 m'],
        ['Nymphaea Arc-en-Ciel', 'flowering'],
        ['Cyperus alternifolius', 'umbrella sedge']
      ],
      origin: '52% 56%',
      x: '52%', y: '56%'
    },
    soil: {
      kicker: 'Hotspot 03 · north wall',
      title: 'The soil bench',
      body: 'Twenty metres of raised bench, heated from below by the same flue that warms the basin. Seed is sown here and moved on once a seedling holds four true leaves.',
      items: [
        ['Coffea arabica', '14 seedlings'],
        ['Piper nigrum', 'trained on wire'],
        ['Vanilla planifolia', 'hand-pollinated']
      ],
      origin: '76% 66%',
      x: '76%', y: '66%'
    }
  };

  const portal = document.querySelector('[data-portal]');
  if (portal) {
    const stage = portal.querySelector('[data-stage]');
    const scene = portal.querySelector('[data-scene]');
    const detail = portal.querySelector('[data-detail]');
    const dKicker = portal.querySelector('[data-detail-kicker]');
    const dTitle = portal.querySelector('[data-detail-title]');
    const dBody = portal.querySelector('[data-detail-body]');
    const dList = portal.querySelector('[data-detail-list]');
    const closeBtn = portal.querySelector('[data-detail-close]');
    const nextBtn = portal.querySelector('[data-detail-next]');
    const hotspots = [...portal.querySelectorAll('[data-hot]')];
    const keys = ['canopy', 'basin', 'soil'];
    let current = null;
    let openTimer = 0;

    const render = (key) => {
      const d = HOT[key];
      current = key;
      dKicker.textContent = d.kicker;
      dTitle.textContent = d.title;
      dBody.textContent = d.body;
      dList.innerHTML = d.items.map((it) => `<li><span>${it[0]}</span><span>${it[1]}</span></li>`).join('');
      scene.style.transformOrigin = d.origin;
      stage.classList.add('is-zoomed');
      detail.classList.add('is-on');
      detail.setAttribute('aria-hidden', 'false');
      clearTimeout(openTimer);
      openTimer = setTimeout(() => closeBtn.focus({ preventScroll: true }), 380);
    };

    const close = (returnFocus) => {
      stage.classList.remove('is-zoomed');
      detail.classList.remove('is-on');
      detail.setAttribute('aria-hidden', 'true');
      current = null;
      if (returnFocus) {
        const b = portal.querySelector(`[data-hot="${returnFocus}"]`);
        if (b) b.focus({ preventScroll: true });
      }
    };

    hotspots.forEach((b) =>
      b.addEventListener('click', () => render(b.dataset.hot))
    );
    closeBtn.addEventListener('click', () => close(current || 'canopy'));
    nextBtn.addEventListener('click', () => {
      const i = keys.indexOf(current);
      const next = keys[(i + 1) % keys.length];
      close();
      setTimeout(() => render(next), 220);
    });
    detail.setAttribute('aria-hidden', 'true');
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && detail.classList.contains('is-on')) close(current || 'canopy');
    });
  }

  /* ---------- house pass toasts ---------- */
  const checkBtn = document.querySelector('[data-house-check]');
  const PASSES = [
    { title: 'Fern walk humidity fell to 62%', body: 'Misters opened for 90 seconds. Back to 78% by 14:12.', type: 'alert' },
    { title: 'North bench clear of pests', body: 'Forty-two pots checked. Two sticky traps, both clean.', type: 'leaf' },
    { title: 'House III vents opened at 12:04', body: 'Air fell from 34.1 to 32.3 °C in eleven minutes.', type: 'leaf' },
    { title: 'Basin temperature steady', body: '12.1 °C at the inlet, 12.0 °C at the far wall.', type: 'leaf' }
  ];
  if (checkBtn) {
    let n = 0;
    checkBtn.addEventListener('click', () => {
      if (!Sorin.toast) return;
      const a = PASSES[n % PASSES.length];
      const b = PASSES[(n + 1) % PASSES.length];
      n += 1;
      Sorin.toast({ title: a.title, body: a.body, type: a.type, timeout: 8000 });
      setTimeout(() => Sorin.toast({ title: b.title, body: b.body, type: b.type, timeout: 8000 }), 420);
    });
  }

  /* ---------- live readouts drift ---------- */
  const tEl = document.querySelector('[data-live-temp]');
  const rEl = document.querySelector('[data-live-rh]');
  const pEl = document.querySelector('[data-live-pond]');
  if (tEl && rEl && pEl && !Sorin.reduced?.matches) {
    setInterval(() => {
      const t = 21.4 + (Math.random() - 0.5) * 0.4;
      const r = 68 + Math.round((Math.random() - 0.5) * 4);
      const p = 12.1 + (Math.random() - 0.5) * 0.3;
      tEl.textContent = t.toFixed(1);
      rEl.textContent = String(r);
      pEl.textContent = p.toFixed(1);
    }, 7000);
  }
})();
