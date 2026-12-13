/* Sorin — specimen index: chips, range filters, halftone plates, dialog, paging */
(function () {
  'use strict';
  const Sorin = window.Sorin || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const HOUSES = {
    temperate: { label: 'House I · Temperate', short: 'House I', temp: 21.4, hum: 68, lux: '400 lux' },
    tropical: { label: 'House II · Tropical', short: 'House II', temp: 27.8, hum: 92, lux: '1,100 lux' },
    arid: { label: 'House III · Arid', short: 'House III', temp: 32.3, hum: 24, lux: '2,400 lux' },
    cloud: { label: 'House IV · Cloud', short: 'House IV', temp: 18.6, hum: 96, lux: '620 lux' },
    basin: { label: 'The basin', short: 'Basin', temp: 12.1, hum: 100, lux: '900 lux' }
  };

  const SPECIMENS = [
    { key: 'strelitzia', name: 'Strelitzia nicolai', common: 'White bird of paradise', house: 'temperate', family: 'Strelitziaceae', acc: 'SOR-1887-0412', origin: 'KwaZulu-Natal', status: 'In bloom · 6 spikes',
      note: 'Six spikes open this week, the oldest fading at the lower bract. The clump was split in 2019 and has flowered every winter since, even through the cold snap of 2022.',
      care: 'Keep the root ball crowded. Water twice a week in winter and let the top inch of compost dry between visits.' },
    { key: 'passiflora', name: 'Passiflora caerulea', common: 'Blue passionflower', house: 'temperate', family: 'Passifloraceae', acc: 'SOR-1994-0118', origin: 'Southern Brazil', status: 'Fruiting',
      note: 'Trained along the west wall rib, where it reaches the second glazing bar by June. The fruit is orange and bland; the flowers are the reason it stays.',
      care: 'Cut back hard in February. It will not flower on last year\'s wood, so leave two buds per spur.' },
    { key: 'paphiopedilum', name: 'Paphiopedilum insigne', common: 'Slipper orchid', house: 'temperate', family: 'Orchidaceae', acc: 'SOR-1962-0044', origin: 'Meghalaya', status: 'In bloom · 1 flower',
      note: 'A single flower on the north bench, open since 21 November. The pouch traps a bee for about twenty minutes and releases it through the back of the lip.',
      care: 'Cool and shaded, never below 16 °C at the roots. Water with rainwater at the rim, not the crown.' },
    { key: 'dracaena', name: 'Dracaena draco', common: 'Dragon tree', house: 'temperate', family: 'Asparagaceae', acc: 'SOR-1887-0006', origin: 'Canary Islands', status: 'Resting',
      note: 'The oldest plant in the house, though it spent the first winter in a tub in the boiler yard. Its sap oxidises to a red resin that the Victorians sold as dragon\'s blood.',
      care: 'Almost no water between November and March. One soak in April is enough to carry it through.' },

    { key: 'monstera', name: 'Monstera deliciosa', common: 'Swiss cheese plant', house: 'tropical', family: 'Araceae', acc: 'SOR-1971-0233', origin: 'Chiapas, Mexico', status: 'Fruiting',
      note: 'The fruit on the east wall will not ripen before February, and it must be ripe: unripe it burns the throat for a day. Leaves perforate as they expand, not after.',
      care: 'Climb it on damp moss. The aerial roots feed the leaf size more than any fertiliser does.' },
    { key: 'platycerium', name: 'Platycerium bifurcatum', common: 'Staghorn fern', house: 'tropical', family: 'Polypodiaceae', acc: 'SOR-1988-0371', origin: 'Queensland', status: 'Growing',
      note: 'Wired to the third arch rather than potted, so the shield fronds can cup their own leaf litter. The antler fronds carry spores on the underside from October.',
      care: 'Never water the shield frond directly. Dunk the whole mount for ten seconds and hang it to drain.' },
    { key: 'rhipsalis', name: 'Rhipsalis baccifera', common: 'Mistletoe cactus', house: 'tropical', family: 'Cactaceae', acc: 'SOR-2003-0187', origin: 'Madagascar', status: 'Fruiting',
      note: 'The only cactus that occurs wild outside the Americas, which the 1887 catalogue found worth a footnote. White berries follow the small flowers in January.',
      care: 'Bright but never direct. It grows in leaf litter in the wild, so keep the compost loose and lean.' },
    { key: 'coffea', name: 'Coffea arabica', common: 'Arabica coffee', house: 'tropical', family: 'Rubiaceae', acc: 'SOR-1991-0092', origin: 'Ethiopian highlands', status: 'Fruiting',
      note: 'Fourteen seedlings on the propagation bench, three of them carrying cherries. The house is too warm for a good cup, but the flowers smell of jasmine for a fortnight.',
      care: 'Steady warmth and filtered light. A cold draught in flower drops the whole crop in a day.' },
    { key: 'nepenthes', name: 'Nepenthes sanguinea', common: 'Pitcher plant', house: 'tropical', family: 'Nepenthaceae', acc: 'SOR-2009-0254', origin: 'Malay Peninsula', status: 'Pitchers open',
      note: 'Two pitchers open on the hanging wire. The fluid in each is slightly acidic and holds a community of mosquito larvae that never leave.',
      care: 'Rainwater only, standing in a shallow tray. Tap water will burn the roots within a season.' },
    { key: 'orchid', name: 'Phalaenopsis amabilis', common: 'Moth orchid', house: 'tropical', family: 'Orchidaceae', acc: 'SOR-2014-0310', origin: 'Moluccas', status: 'In bloom · 3 spikes',
      note: 'Three spikes on the epiphyte wall, cut back in September to force a winter flush. Each flower lasts about eight weeks in this air.',
      care: 'Water in the morning so the crown dries by night. Never let water sit in the leaf axils.' },
    { key: 'calathea', name: 'Calathea orbifolia', common: 'Prayer plant', house: 'tropical', family: 'Marantaceae', acc: 'SOR-2017-0402', origin: 'Bolivia', status: 'Growing',
      note: 'Leaves fold at dusk and open again by nine, which makes it the most watched plant on the evening tour. The pale banding fades if the air drops below 60%.',
      care: 'Humidity above 70% or the leaf edges crisp. Distilled water, and no direct sun at any hour.' },
    { key: 'anthurium', name: 'Anthurium andraeanum', common: 'Flamingo flower', house: 'tropical', family: 'Araceae', acc: 'SOR-1998-0143', origin: 'Colombia', status: 'In bloom · 2',
      note: 'Two spathes open beside the door to House III, where the warm air spills through. The red comes from the spathe; the flower itself is the tiny spike at its centre.',
      care: 'Warm and humid, with an open compost. It resents being moved and will sulk for a season.' },

    { key: 'cereus', name: 'Cereus hildmannianus', common: 'Night-blooming cereus', house: 'arid', family: 'Cactaceae', acc: 'SOR-1968-0011', origin: 'Uruguay', status: 'Buds 3 · opens 21:40',
      note: 'Three buds on the north spur, the first due to open tonight and close before dawn. The flower is 22 cm across and lasts one night only.',
      care: 'Dry from October to March, then one heavy soak. Too much winter water and the spur rots from the tip.' },
    { key: 'agave', name: 'Agave americana', common: 'Century plant', house: 'arid', family: 'Asparagaceae', acc: 'SOR-1887-0021', origin: 'Mexico', status: 'Resting',
      note: 'The rosette against the south wall is 1.9 m across and has not flowered in thirty-nine years. When it does, the spike will go through the roof vent.',
      care: 'Full sun, grit, and no kindness. It has survived two roof repairs and one fallen gutter.' },
    { key: 'tillandsia', name: 'Tillandsia xerographica', common: 'Air plant', house: 'arid', family: 'Bromeliaceae', acc: 'SOR-2011-0288', origin: 'Guatemala', status: 'Growing',
      note: 'Mounted on cork at eye level so visitors can see the silver trichomes that drink the air. It is dunked on Mondays and hung upside down until dry.',
      care: 'Soak for twenty minutes a fortnight, then dry within four hours. Still air is what kills it.' },
    { key: 'pachypodium', name: 'Pachypodium lamerei', common: 'Madagascar palm', house: 'arid', family: 'Apocynaceae', acc: 'SOR-2006-0166', origin: 'Madagascar', status: 'Resting',
      note: 'Spines on the trunk, leaves only at the crown, and a caudex that stores enough water to last a winter. The sap is toxic and the gloves stay on.',
      care: 'Water only when the crown is in leaf. In winter, a dry pot at 10 °C is exactly what it wants.' },
    { key: 'euphorbia', name: 'Euphorbia obesa', common: 'Baseball plant', house: 'arid', family: 'Euphorbiaceae', acc: 'SOR-2018-0455', origin: 'Eastern Cape', status: 'Growing',
      note: 'A single sphere on the grit bench, seven years old and still under 9 cm. The markings are a sun screen, denser on the south side.',
      care: 'Grit, sun, and a pot that dries in two days. One watering in winter is one too many.' },
    { key: 'mangave', name: 'Mangave \'Maverick\'', common: 'Mangave', house: 'arid', family: 'Asparagaceae', acc: 'SOR-2020-0501', origin: 'Garden hybrid', status: 'Growing',
      note: 'A cross between Manfreda and Agave, bred for the spotted leaf and the speed. It reached 40 cm in one season, which no agave here has managed.',
      care: 'Sharp drainage and a dry crown. It tolerates rain better than either parent, but not wet feet.' },
    { key: 'stapelia', name: 'Stapelia gigantea', common: 'Carrion flower', house: 'arid', family: 'Apocynaceae', acc: 'SOR-1996-0129', origin: 'Tanzania', status: 'In bloom · 2',
      note: 'Two flowers open on the low bench, 26 cm across, smelling of a bad dustbin. The flies that pollinate it arrive within the hour and stay for the day.',
      care: 'Lean compost, water in summer only. The smell is strongest at midday, which is not an accident.' },

    { key: 'brugmansia', name: 'Brugmansia suaveolens', common: 'Angel\'s trumpet', house: 'cloud', family: 'Solanaceae', acc: 'SOR-2001-0177', origin: 'South-east Brazil', status: 'In bloom · 3',
      note: 'Three trumpets hang by the fog bench, scented from dusk. The whole plant is poisonous, and the interpretation panel says so twice.',
      care: 'Cool roots, damp air, and a lot of water. Prune to a frame in March and it will reach the glass by July.' },
    { key: 'dionaea', name: 'Dionaea muscipula', common: 'Venus flytrap', house: 'cloud', family: 'Droseraceae', acc: 'SOR-2013-0301', origin: 'Carolinas', status: 'Growing',
      note: 'A tray of twelve on the bog bench, each trap fired twice this month and now closed for a week. The trigger hairs need two touches within twenty seconds.',
      care: 'Rainwater, full sun, and a winter dormancy at 5 °C. Feeding it is the fastest way to kill it.' },
    { key: 'angraecum', name: 'Angraecum sesquipedale', common: 'Comet orchid', house: 'cloud', family: 'Orchidaceae', acc: 'SOR-1979-0058', origin: 'Madagascar', status: 'In bloom · 2',
      note: 'The spur is 28 cm long, and Darwin predicted a moth with a tongue to match it. The moth was found forty years after his death.',
      care: 'Cool nights, high humidity, and a bark mount. The roots want air more than they want water.' },
    { key: 'asplenium', name: 'Asplenium nidus', common: 'Bird\'s nest fern', house: 'cloud', family: 'Aspleniaceae', acc: 'SOR-1985-0203', origin: 'South-east Asia', status: 'Growing',
      note: 'Fronds unfurl from the crown in a spiral that stays visible for a fortnight. The house\'s oldest specimen sits at the fog nozzle and holds water in its crown.',
      care: 'Never pour water into the crown. Keep the air at 90% and the light indirect and it will not stop.' },
    { key: 'cyathea', name: 'Cyathea cooperi', common: 'Australian tree fern', house: 'cloud', family: 'Cyatheaceae', acc: 'SOR-1993-0106', origin: 'New South Wales', status: 'Croziers · 4',
      note: 'Four croziers unfurl this week, each one four days from tight spiral to flat frond. The trunk is old tree fern, packed with the roots of this one.',
      care: 'Water the trunk as well as the pot. In summer it can drink twenty litres in a day.' },
    { key: 'selenicereus', name: 'Selenicereus grandiflorus', common: 'Queen of the night', house: 'cloud', family: 'Cactaceae', acc: 'SOR-2004-0133', origin: 'Jamaica', status: 'Bud · opens after dark',
      note: 'A single bud on the rafters, pale and closed at noon. On the night it opens, the whole house smells of vanilla and the flower is flat by breakfast.',
      care: 'Dry winter rest, then plenty of water in June. The stems want to run along the arch, not hang.' },

    { key: 'victoria', name: 'Victoria amazonica', common: 'Giant waterlily', house: 'basin', family: 'Nymphaeaceae', acc: 'SOR-1889-0001', origin: 'Amazon basin', status: 'Opening tonight',
      note: 'The leaf has reached 1.4 m and will carry a child at 2 m. The first flower opens white tonight, closes, and reopens pink on the second evening.',
      care: 'Water at 12 °C or warmer and full sun. The leaf is replaced every ten days through winter.' },
    { key: 'nymphaea', name: 'Nymphaea \'Arc-en-Ciel\'', common: 'Waterlily', house: 'basin', family: 'Nymphaeaceae', acc: 'SOR-1997-0084', origin: 'Garden cultivar', status: 'Resting',
      note: 'The pad floats beside the inlet, where the water is warmest. It flowers once a year in February and leaves the rest of the basin to the carp.',
      care: 'Two metres of water at most, still and warm. Divide the rhizome every third spring.' }
  ];

  const PAGE_SIZE = 9;
  const state = { house: 'all', temp: 36, hum: 100, page: 1 };

  const grid = $('[data-grid]');
  const emptyEl = $('[data-empty]');
  const pagerNums = $('[data-pager-nums]');
  const prevBtn = $('[data-page-prev]');
  const nextBtn = $('[data-page-next]');
  const countEl = $('[data-count]');
  const pager = $('[data-pager]');
  const tRange = $('[data-t-range]');
  const hRange = $('[data-h-range]');
  const tOut = $('[data-t-out]');
  const hOut = $('[data-h-out]');

  const filtered = () =>
    SPECIMENS.filter((s) => {
      const h = HOUSES[s.house];
      if (state.house !== 'all' && s.house !== state.house) return false;
      return h.temp <= state.temp + 0.001 && h.hum <= state.hum + 0.001;
    });

  /* ---------- halftone ---------- */
  const dotCache = new Map();

  const rasterise = (key) =>
    new Promise((resolve) => {
      if (dotCache.has(key)) return resolve(dotCache.get(key));
      const svg = Sorin.specimenSVG(key);
      const img = new Image();
      img.onload = () => {
        const off = document.createElement('canvas');
        off.width = 320; off.height = 400;
        const c = off.getContext('2d', { willReadFrequently: true });
        c.drawImage(img, 0, 0, 320, 400);
        let data;
        try { data = c.getImageData(0, 0, 320, 400).data; } catch (e) { resolve([]); return; }
        const dots = [];
        const step = 4;
        for (let y = 0; y < 400; y += step) {
          for (let x = 0; x < 320; x += step) {
            const i = (y * 320 + x) * 4;
            const a = data[i + 3];
            if (a < 16) continue;
            dots.push({
              x: x + (Math.random() - 0.5) * 1.2,
              y: y + (Math.random() - 0.5) * 1.2,
              r: 0.55 + (a / 255) * 1.55,
              col: `rgba(${data[i]},${data[i + 1]},${data[i + 2]},`
            });
          }
        }
        dotCache.set(key, dots);
        resolve(dots);
      };
      img.onerror = () => resolve([]);
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });

  const paintDots = (canvas, dots, p) => {
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const W = canvas.clientWidth || 320;
    const H = canvas.clientHeight || 400;
    if (canvas.width !== Math.round(W * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const k = (W / 320) * dpr;
    const fade = 1 - p * 0.8;
    for (const d of dots) {
      ctx.beginPath();
      ctx.arc(d.x * k, d.y * k, d.r * k * (1 - p * 0.4), 0, Math.PI * 2);
      ctx.fillStyle = d.col + (0.9 * fade) + ')';
      ctx.fill();
    }
  };

  const wireHover = (card, canvas, dots) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0, start = 0, dir = 1, p = 0;
    const run = (now) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / 320);
      const e = 1 - Math.pow(1 - t, 3);
      p = dir === 1 ? e : 1 - e;
      paintDots(canvas, dots, p);
      if (t < 1) raf = requestAnimationFrame(run);
    };
    const go = (d) => {
      dir = d;
      start = 0;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(run);
    };
    card.addEventListener('mouseenter', () => go(1));
    card.addEventListener('mouseleave', () => go(0));
  };

  /* ---------- render ---------- */
  const releaseCanvases = () => {
    grid.querySelectorAll('canvas').forEach((c) => { c.width = 0; c.height = 0; });
  };

  const skeletons = (n) =>
    Array.from({ length: n }, () => '<div class="spec spec-skel"><div class="skel-plate"></div><div class="skel-line"></div><div class="skel-line short"></div></div>').join('');

  let renderToken = 0;

  const render = (withSkeleton = true) => {
    const token = ++renderToken;
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (state.page > pages) state.page = pages;
    const start = (state.page - 1) * PAGE_SIZE;
    const slice = list.slice(start, start + PAGE_SIZE);

    countEl.textContent = String(list.length);
    emptyEl.hidden = list.length !== 0;
    grid.hidden = list.length === 0;
    pager.hidden = list.length === 0 || pages === 1;

    const paint = () => {
      if (token !== renderToken) return;
      releaseCanvases();
      grid.innerHTML = slice
        .map((s, i) => {
          const h = HOUSES[s.house];
          return `<article class="spec">
            <button class="spec-btn" type="button" data-open="${s.key}" aria-label="Open the specimen card for ${s.name}">
              <span class="spec-tag">${h.short}</span>
              <span class="spec-num">${String(start + i + 1).padStart(2, '0')}</span>
              <span class="spec-dots"><canvas aria-hidden="true"></canvas></span>
              <span class="spec-fig" aria-hidden="true">${Sorin.specimenSVG(s.key)}</span>
            </button>
            <h3 class="spec-name">${s.name}</h3>
            <p class="spec-meta"><span>${s.common}</span><span class="mono">${h.temp} °C · ${h.hum}%</span></p>
          </article>`;
        })
        .join('');
      $$('.spec-btn', grid).forEach((btn) => {
        const key = btn.dataset.open;
        const canvas = $('canvas', btn);
        rasterise(key).then((dots) => {
          if (!canvas.isConnected) return;
          paintDots(canvas, dots, 0);
          wireHover(btn, canvas, dots);
        });
        btn.addEventListener('click', () => openSheet(key, btn));
      });
      // pager numbers
      pagerNums.innerHTML = Array.from({ length: pages }, (_, i) => {
        const n = i + 1;
        return `<button class="pager-num" type="button" data-page="${n}" ${n === state.page ? 'aria-current="page"' : ''}>${n}</button>`;
      }).join('');
      prevBtn.disabled = state.page === 1;
      nextBtn.disabled = state.page === pages;
      $$('.pager-num', pagerNums).forEach((b) =>
        b.addEventListener('click', () => {
          state.page = Number(b.dataset.page);
          render(true);
          $('.specimens').scrollIntoView({ behavior: 'smooth', block: 'start' });
        })
      );
    };

    if (withSkeleton) {
      releaseCanvases();
      grid.innerHTML = skeletons(Math.min(PAGE_SIZE, Math.max(3, list.length - start || 6)));
      setTimeout(paint, 420);
    } else {
      paint();
    }
  };

  /* ---------- filters ---------- */
  const setChip = (btn) => {
    $$('.chip[data-house]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  };
  $$('.chip[data-house]').forEach((b) =>
    b.addEventListener('click', () => {
      state.house = b.dataset.house;
      state.page = 1;
      setChip(b);
      render(true);
    })
  );

  const syncRange = (el, out, val, unit) => {
    el.style.setProperty('--fill', ((val - el.min) / (el.max - el.min)) * 100 + '%');
    out.textContent = unit === '%' ? `${val}%` : `${Number(val).toFixed(1)} °C`;
  };

  const onRange = (fromT) => {
    if (tRange) {
      state.temp = Number(tRange.value);
      syncRange(tRange, tOut, state.temp, '°');
    }
    if (hRange) {
      state.hum = Number(hRange.value);
      syncRange(hRange, hOut, state.hum, '%');
    }
    state.page = 1;
    render(false);
  };

  let rangeTimer = 0;
  const queueRange = () => {
    clearTimeout(rangeTimer);
    rangeTimer = setTimeout(() => onRange(), 90);
  };
  if (tRange) {
    tRange.min = 8; tRange.max = 36;
    syncRange(tRange, tOut, state.temp, '°');
    tRange.addEventListener('input', queueRange);
  }
  if (hRange) {
    syncRange(hRange, hOut, state.hum, '%');
    hRange.addEventListener('input', queueRange);
  }

  $$('[data-reset]').forEach((b) =>
    b.addEventListener('click', () => {
      state.house = 'all';
      state.temp = 36;
      state.hum = 100;
      state.page = 1;
      if (tRange) { tRange.value = 36; syncRange(tRange, tOut, 36, '°'); }
      if (hRange) { hRange.value = 100; syncRange(hRange, hOut, 100, '%'); }
      setChip($('.chip[data-house="all"]'));
      render(true);
    })
  );

  if (prevBtn) prevBtn.addEventListener('click', () => { if (state.page > 1) { state.page--; render(true); } });
  if (nextBtn) nextBtn.addEventListener('click', () => { state.page++; render(true); });

  /* ---------- sheet ---------- */
  const modal = $('[data-modal]');
  const sheet = $('[data-sheet]');
  let opener = null;

  const openSheet = (key, from) => {
    const s = SPECIMENS.find((x) => x.key === key);
    if (!s || !modal) return;
    const h = HOUSES[s.house];
    opener = from || document.activeElement;
    $('[data-spec-accession]').textContent = s.acc;
    $('[data-spec-name]').textContent = s.name;
    $('[data-spec-family]').textContent = `${s.family} · ${s.common}`;
    $('[data-spec-house]').textContent = h.label;
    $('[data-spec-status]').textContent = s.status;
    $('[data-spec-note]').textContent = s.note;
    $('[data-spec-temp]').textContent = `${h.temp} °C`;
    $('[data-spec-hum]').textContent = `${h.hum}%`;
    $('[data-spec-lux]').textContent = h.lux;
    $('[data-spec-origin]').textContent = s.origin;
    $('[data-spec-care]').textContent = s.care;
    $('[data-spec-fig]').innerHTML = Sorin.specimenSVG(key);
    const add = $('[data-add]');
    add.textContent = 'Add to visit list';
    add.disabled = false;
    add.dataset.key = key;
    modal.classList.add('is-on');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (sheet) sheet.scrollTop = 0;
    setTimeout(() => $('[data-sheet-close]').focus({ preventScroll: true }), 90);
  };

  const closeSheet = () => {
    if (!modal || !modal.classList.contains('is-on')) return;
    modal.classList.remove('is-on');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
  };

  if (modal) {
    $$('[data-sheet-close]').forEach((b) => b.addEventListener('click', closeSheet));
    $('[data-modal-scrim]').addEventListener('click', closeSheet);
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('is-on')) return;
      if (e.key === 'Escape') { closeSheet(); return; }
      if (e.key === 'Tab' && sheet) {
        const f = [...sheet.querySelectorAll('button, a[href], input, [tabindex]:not([tabindex="-1"])')].filter(
          (el) => !el.disabled && el.offsetParent !== null
        );
        if (!f.length) return;
        const first = f[0];
        const lastEl = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      }
    });

    $('[data-add]').addEventListener('click', (e) => {
      const key = e.currentTarget.dataset.key;
      const s = SPECIMENS.find((x) => x.key === key);
      if (!s) return;
      e.currentTarget.textContent = 'On your visit list';
      e.currentTarget.disabled = true;
      Sorin.toast &&
        Sorin.toast({ title: `${s.name} added`, body: `${HOUSES[s.house].label} · ${s.acc}. Ask at the lodge desk for the bench number.` });
    });
  }

  render(true);
})();
