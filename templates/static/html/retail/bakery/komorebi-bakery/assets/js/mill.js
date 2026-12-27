/* Komorebi — the mill: grain-to-loaf timeline + light presets */
(() => {
  const STAGES = [
    {
      time: '00:00', name: 'Grain in the loft',
      img: 'https://images.pexels.com/photos/19449759/pexels-photo-19449759.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Ripe wheat ears catching low sunlight in the field',
      text: 'Three farms, four grains, and a chalk line on the sack so we know which field it came from. The wheat rests overnight in the loft so it comes to the same temperature as the stones.',
      stats: [['14°C', 'grain'], ['14.2%', 'moisture'], ['3', 'farms']]
    },
    {
      time: '02:00', name: 'Between the stones',
      img: 'https://images.pexels.com/photos/15045286/pexels-photo-15045286.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'A millstone in its wooden housing, dusted with flour',
      text: 'The water gate opens a hand’s width and the wheel takes up. Grain falls through the shoe, is cut once at the centre of the stone and leaves the rim as warm, cool-to-the-wrist flour. Nothing is sieved out except the coarsest bran.',
      stats: [['92 rpm', 'stone speed'], ['38°C', 'flour'], ['92%', 'extraction']]
    },
    {
      time: '04:00', name: 'Flour rests, ovens lit',
      img: 'https://images.pexels.com/photos/6287230/pexels-photo-6287230.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Stone-ground flour heaped around a metal scoop on a wooden table',
      text: 'Fresh flour is restless; it needs a day to settle before it will take water evenly. While it rests, the deck oven is loaded with beech and ash and left to climb to temperature.',
      stats: [['24 h', 'flour rest'], ['04:00', 'ovens lit'], ['248°C', 'deck']]
    },
    {
      time: '06:00', name: 'Levain meets water',
      img: 'https://images.pexels.com/photos/35369570/pexels-photo-35369570.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Hands folding a wet dough in a metal bowl',
      text: 'Hazel comes out of the cold room, is fed, and by six she is ready. Water at 26 degrees, flour straight off the stone, salt last. Thirty minutes of folds rather than kneading — the dough is too wet for a machine to be kind to it.',
      stats: [['20%', 'levain'], ['26°C', 'dough'], ['30 min', 'mix &amp; folds']]
    },
    {
      time: '10:00', name: 'Bulk ferment',
      img: 'https://images.pexels.com/photos/6594569/pexels-photo-6594569.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Dough proofing in a linen-lined wooden box',
      text: 'The trough sits by the south window where the light is best. Two folds, then hands off. By four in the afternoon the dough has doubled and smells of yoghurt and green apple.',
      stats: [['18 h', 'bulk'], ['24°C', 'room'], ['2', 'folds']]
    },
    {
      time: '16:00', name: 'Shaped for the cold room',
      img: 'https://images.pexels.com/photos/36938740/pexels-photo-36938740.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'A shaped loaf resting on a floured wooden board',
      text: 'Divided by eye, shaped on a bench with no flour on it so the skin stays tacky, then into linen-lined baskets and down to six degrees. The cold is what gives the crust its blisters and the crumb its keeping.',
      stats: [['900 g', 'a loaf'], ['6°C', 'cold room'], ['14 h', 'retard']]
    },
    {
      time: '20:00', name: 'The deck oven',
      img: 'https://images.pexels.com/photos/36891446/pexels-photo-36891446.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Bread baking in an old stone oven',
      text: 'Scored, loaded with a peel, and steamed for the first eight minutes. The door stays ajar for the last ten so the crust can colour. You can hear a loaf singing when it comes out; that is the crust contracting.',
      stats: [['248°C', 'start'], ['22 min', 'bake'], ['8 min', 'steam']]
    },
    {
      time: '23:00', name: 'Out on the racks',
      img: 'https://images.pexels.com/photos/41609412/pexels-photo-41609412.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'A bakery display case filled with bread and pastries',
      text: 'Ninety-odd loaves on the racks by eleven, and the shop smells of burnt sugar from the buns. Bread is never bagged hot; it goes out at seven with the crust still talking.',
      stats: [['92', 'loaves'], ['07:00', 'shutters up'], ['—', 'until sold out']]
    }
  ];

  const figure = document.querySelector('[data-tl-figure]');
  const stepEl = document.querySelector('[data-tl-step]');
  const titleEl = document.querySelector('[data-tl-title]');
  const textEl = document.querySelector('[data-tl-text]');
  const statsEl = document.querySelector('[data-tl-stats]');
  const range = document.querySelector('[data-tl-range]');
  const ticks = [...document.querySelectorAll('[data-tick]')];
  const playBtn = document.querySelector('[data-tl-play]');
  const playLabel = document.querySelector('[data-tl-play-label]');
  if (!figure || !range) return;

  // build the figures once
  STAGES.forEach((s, i) => {
    const img = document.createElement('img');
    img.src = s.img;
    img.alt = s.alt;
    img.loading = i === 0 ? 'eager' : 'lazy';
    img.decoding = 'async';
    img.dataset.active = i === 0 ? 'true' : 'false';
    figure.appendChild(img);
  });
  // line the ticks up with the range thumb's travel (10px inset each side)
  ticks.forEach((t, k) => {
    const p = ticks.length > 1 ? k / (ticks.length - 1) : 0;
    t.style.left = `calc(10px + ${p} * (100% - 20px))`;
  });

  const clock = document.createElement('span');
  clock.className = 'tl-clock';
  clock.textContent = STAGES[0].time;
  figure.appendChild(clock);

  let index = 0, playing = false, timer = null;

  const render = (i, { announce = true } = {}) => {
    index = Math.max(0, Math.min(STAGES.length - 1, i));
    const s = STAGES[index];
    [...figure.querySelectorAll('img')].forEach((img, k) => { img.dataset.active = String(k === index); });
    clock.textContent = s.time;
    stepEl.textContent = `Stage ${index + 1} · ${s.time}`;
    titleEl.innerHTML = s.name;
    textEl.innerHTML = s.text;
    statsEl.innerHTML = s.stats.map(([b, l]) => `<div><b>${b}</b><span>${l}</span></div>`).join('');
    range.value = String(index);
    range.setAttribute('aria-valuetext', `Stage ${index + 1} of ${STAGES.length}, ${s.time}, ${s.name.replace(/&amp;/g, 'and')}`);
    ticks.forEach((t, k) => t.dataset.on = String(k === index));
    if (announce) { /* live region on .tl-copy handles it */ }
  };

  range.addEventListener('input', () => { stop(); render(Number(range.value)); });
  ticks.forEach(t => t.addEventListener('click', () => { stop(); render(Number(t.dataset.tick)); }));

  const stop = () => {
    playing = false;
    clearInterval(timer);
    if (playBtn) playBtn.setAttribute('aria-pressed', 'false');
    if (playLabel) playLabel.textContent = index >= STAGES.length - 1 ? 'Run again' : 'Run the day';
  };

  const start = () => {
    if (index >= STAGES.length - 1) render(0);
    playing = true;
    if (playBtn) playBtn.setAttribute('aria-pressed', 'true');
    if (playLabel) playLabel.textContent = 'Pause';
    timer = setInterval(() => {
      if (index >= STAGES.length - 1) { stop(); return; }
      render(index + 1);
    }, 2100);
  };

  if (playBtn) {
    playBtn.addEventListener('click', () => { playing ? stop() : start(); });
  }

  /* ---------- light presets ---------- */
  const atmosBtns = [...document.querySelectorAll('[data-atmos-btn]')];
  const setAtmos = (v) => {
    document.body.dataset.atmos = v;
    atmosBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.atmosBtn === v)));
    const note = document.querySelector('[data-atmos-note]');
    if (note) note.textContent = v;
  };
  atmosBtns.forEach(b => b.addEventListener('click', () => setAtmos(b.dataset.atmosBtn)));

  render(0);
})();
