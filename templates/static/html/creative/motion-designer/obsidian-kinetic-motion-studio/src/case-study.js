// Kuroda & Voss — case study content and rendering.

const PROJECTS = {
  'mass-void': {
    title: 'Mass / Void',
    client: 'Self-initiated',
    year: '2026',
    services: ['Installation', 'CGI', 'Realtime'],
    timeline: '14 weeks',
    art: 'art-1',
    stamp: 'Hall 4 · Leipzig',
    lede: 'A twelve-metre LED wall that changes with the room.',
    body: [
      'Hall 4 at the Leipzig trade fair is 90 metres long, with a ceiling at 14 metres. Visitors arrive through a corridor with no windows, which is why the wall had to do the work of a horizon.',
      'We built a particle sculpture driven by two cameras above the entrance. They count bodies and speed, then change the density of the surface. A slow morning looks like weather. A rush turns it into a storm.',
    ],
    approach: [
      'The first version ran a hundred thousand particles on the CPU and dropped to nine frames a second. We moved the simulation into a shader, cut the count to 40,000 and spent the saved budget on the bounce light from the floor. The wall now reads as depth rather than as a screen.',
      'The palette is two colours and a grey. Anything more and the hall lighting turned it to mud.',
    ],
    outcome: [
      'It ran for eleven days without a restart. The facilities team asked for a version for their lobby in Hamburg, now in the second month of a quiet test.',
    ],
    quote: {
      text: 'At nine the wall is almost empty. By eleven you cannot look away.',
      cite: 'Hall 4 visitor survey, day three',
    },
    stats: [
      { value: '12 m', label: 'Wall width' },
      { value: '40k', label: 'Live particles' },
      { value: '11', label: 'Days without a restart' },
    ],
    gallery: [
      { art: 'art-6', cap: 'Entry corridor, camera rig' },
      { art: 'art-2', cap: 'Density pass, shader debug' },
      { art: 'art-1', cap: 'Hall 4 at 11:40' },
    ],
    credits: [
      ['Creative direction', 'Aiko Kuroda, Jonas Voss'],
      ['Simulation', 'Ines Barros'],
      ['Production', 'Lumen Werke'],
      ['Sound', 'Tobias Reim'],
    ],
  },
  'slow-static': {
    title: 'Slow Static',
    client: 'Nocturne Audio',
    year: '2025',
    services: ['Film', 'CGI', 'Sound'],
    timeline: '9 weeks',
    art: 'art-2',
    stamp: 'Scan plate 014',
    lede: 'A headphone launch where the product appears for nine frames.',
    body: [
      'Nocturne asked for a film that would not look like the other films at the show. Their new driver is machined from a single block of aluminium, so we started with the material and not the object.',
      'We shot milled aluminium at 1,000 frames a second under a moving line light. At that speed the cutter throws a fine dust that behaves like smoke. The film is mostly that dust, cut to a track the client had already licensed.',
    ],
    approach: [
      'The first cut ran forty seconds. It became twenty-two after a screening where two people left the room to take calls. The product appears at 00:19 for nine frames. Nobody noticed until the second viewing, which was the intent.',
    ],
    outcome: [
      'The film played on the stand for three days, then online, where it passed 1.2 million views without paid placement. Nocturne put two frames on the cover of their annual report.',
    ],
    quote: {
      text: 'We sold out the first run by lunch. The film did not do that alone, but it did not hurt.',
      cite: 'Nocturne Audio, head of brand',
    },
    stats: [
      { value: '1,000', label: 'Frames per second' },
      { value: '22 s', label: 'Final length' },
      { value: '9', label: 'Frames of product' },
    ],
    gallery: [
      { art: 'art-2', cap: 'Scan plate, raw' },
      { art: 'art-8', cap: 'Dust pass, frame 1140' },
      { art: 'art-9', cap: 'Grade, warm trim' },
    ],
    credits: [
      ['Direction', 'Jonas Voss'],
      ['Cinematography', 'Marta Ilves'],
      ['CGI', 'Kuroda & Voss'],
      ['Sound design', 'Tobias Reim'],
    ],
  },
  'quiet-line': {
    title: 'The Quiet Line',
    client: 'Fold & Field',
    year: '2025',
    services: ['Identity', 'Motion system', 'Type'],
    timeline: '18 months',
    art: 'art-3',
    stamp: 'Frame rules · v3',
    lede: 'A moving identity for a furniture workshop, built on one speed limit.',
    body: [
      'Fold & Field make chairs in a barn outside Utrecht. Their old logo moved in seven different ways across the site, the packaging and a trade fair loop. None of the seven agreed with each other.',
      'We set a limit before drawing anything: no element travels faster than a hand would when placing a cup. At screen scale that is about 18 centimetres a second, and every transition in the system comes from it.',
    ],
    approach: [
      'The mark is one line that folds at two points. In motion the folds lag by 60 milliseconds each, which reads as weight without any squash or bounce. The guideline is four pages and one video, because that is how long their team will read.',
    ],
    outcome: [
      'Two years on, the system covers the site, the showroom loop, the packaging stamp and a set of trade fair screens. Their team has added eleven assets without asking us to redraw the rules.',
    ],
    quote: {
      text: 'The first draft felt too slow. It was right.',
      cite: 'Fold & Field, founder',
    },
    stats: [
      { value: '18', label: 'cm per second' },
      { value: '4', label: 'Pages of guidelines' },
      { value: '11', label: 'Assets added in house' },
    ],
    gallery: [
      { art: 'art-3', cap: 'Mark construction' },
      { art: 'art-6', cap: 'Showroom loop, still' },
      { art: 'art-7', cap: 'Packaging stamp test' },
    ],
    credits: [
      ['Creative direction', 'Aiko Kuroda'],
      ['Design', 'Lena Wirth'],
      ['Motion', 'Sam Okafor'],
      ['Typeface', 'Fold Grotesk, custom'],
    ],
  },
  'ten-seconds': {
    title: 'Ten Seconds of Winter',
    client: 'Meridian Rail',
    year: '2024',
    services: ['Title sequence', 'VFX', 'Type'],
    timeline: '11 weeks',
    art: 'art-4',
    stamp: 'Oslo · 04:52',
    lede: 'Opening titles for a six-part series set on a night train.',
    body: [
      'The brief arrived with a locked cut of episode one and a note that the titles should not give away the ending. The ending is a train that never stops.',
      'We shot plates on the Oslo to Bergen line in February, mostly at night, from the rear carriage. The sequence runs those plates backwards, with the type timed to the sound of the rail joints.',
    ],
    approach: [
      'The last ten seconds are one continuous shot with no cuts. It took four passes to make the type land on the joints without sounding like a metronome.',
      'Snow at night is difficult to expose. We ended up rating the camera two stops down and lifting the blacks in the grade, which kept the headlights from blooming into the titles.',
    ],
    outcome: [
      'The sequence took a craft award and survived being cut to six seconds for the streaming version. The shorter edit keeps the final shot and drops the buildup.',
    ],
    quote: {
      text: 'It makes the show feel like it has been running for years.',
      cite: 'Series producer',
    },
    stats: [
      { value: '42 s', label: 'Title length' },
      { value: '4', label: 'Nights on the line' },
      { value: '6', label: 'Episodes' },
    ],
    gallery: [
      { art: 'art-4', cap: 'Rear carriage, 04:52' },
      { art: 'art-9', cap: 'Type pass, joint sync' },
      { art: 'art-8', cap: 'Snow plate, graded' },
    ],
    credits: [
      ['Direction', 'Jonas Voss'],
      ['Cinematography', 'Marta Ilves'],
      ['VFX', 'Kuroda & Voss'],
      ['Title type', 'Fold Grotesk Display'],
    ],
  },
  'ghost-frequency': {
    title: 'Ghost Frequency',
    client: 'Sen House',
    year: '2024',
    services: ['Brand film', 'Spatial', 'Sound'],
    timeline: '8 weeks',
    art: 'art-5',
    stamp: 'Lobby · 9 crops',
    lede: 'A lobby film for a record label, rebuilt for nine screen shapes.',
    body: [
      'Sen House has a lobby with a 32:9 band above reception and two portrait panels by the lifts. Their previous loop was a single 16:9 file letterboxed into everything, which left most of the screens black.',
      'We designed nine crops at once. Each crop has its own framing rule, and the edit runs on a 90 BPM loop so the panels stay in phase when the band cuts.',
    ],
    approach: [
      'One master timeline drives all nine outputs. The mix is spatial: the band carries the low end, the vertical panels take the high parts, and reception gets a third mix at lower volume for the morning.',
    ],
    outcome: [
      'The film has run for fourteen months with a seasonal swap each quarter. The label now commissions covers in the same nine-crop system.',
    ],
    quote: {
      text: 'Visitors ask what the screens are playing. That never happened before.',
      cite: 'Sen House, studio manager',
    },
    stats: [
      { value: '9', label: 'Simultaneous crops' },
      { value: '90', label: 'BPM master loop' },
      { value: '14', label: 'Months running' },
    ],
    gallery: [
      { art: 'art-5', cap: '32:9 band, frame 02' },
      { art: 'art-1', cap: 'Portrait panel, lift A' },
      { art: 'art-6', cap: 'Lobby at dusk' },
    ],
    credits: [
      ['Creative direction', 'Aiko Kuroda'],
      ['Edit', 'Sam Okafor'],
      ['Sound', 'Tobias Reim'],
      ['Install', 'Lumen Werke'],
    ],
  },
  'paper-radio': {
    title: 'Paper Radio',
    client: 'Kepler Labs',
    year: '2023',
    services: ['Identity', 'Motion', 'Sound'],
    timeline: '16 weeks',
    art: 'art-6',
    stamp: 'Kit · 41 assets',
    lede: 'A motion kit for a research lab that records everything.',
    body: [
      'Kepler Labs run an internal podcast, a yearly report and a hallway of screens. Each had its own version of the logo, and the podcast had two.',
      'We built a kit rather than a redesign: one mark, three speeds, a type scale for screens and a small library of transitions that work with the audio team\'s existing stings.',
    ],
    approach: [
      'The mark is drawn from the waveform of a two-second room tone recorded in their main lab. It reads as a letter at large sizes and as a signal at small ones.',
    ],
    outcome: [
      'Forty-one assets shipped in the first release. The lab\'s own team has since built another twenty without our help, which was the actual goal.',
    ],
    quote: {
      text: 'Nobody argues about the logo any more. That is worth the fee.',
      cite: 'Kepler Labs, communications',
    },
    stats: [
      { value: '41', label: 'Assets shipped' },
      { value: '3', label: 'Motion speeds' },
      { value: '20', label: 'Built in house since' },
    ],
    gallery: [
      { art: 'art-6', cap: 'Mark, large cut' },
      { art: 'art-2', cap: 'Podcast cover system' },
      { art: 'art-3', cap: 'Screen loop, still' },
    ],
    credits: [
      ['Design', 'Lena Wirth'],
      ['Motion', 'Sam Okafor'],
      ['Sound', 'Kepler audio team'],
    ],
  },
  'night-shift': {
    title: 'Night Shift',
    client: 'Halcyon Transit',
    year: '2023',
    services: ['Film', 'Documentary'],
    timeline: '7 weeks',
    art: 'art-7',
    stamp: 'Cut 07 · 11:20',
    lede: 'A recruitment film for night bus drivers, shot on the job.',
    body: [
      'Halcyon had 140 open driving roles and a recruitment video full of stock footage of smiling people in hi-vis. We rode the 4am shift for six nights instead.',
      'The film follows three drivers on real routes. No interviews in a studio, no music under the first four minutes, and one shot that lasts ninety seconds while a driver waits at a red light.',
    ],
    approach: [
      'We cut it twice: an eleven-minute version for job fairs and a ninety-second cut for paid social. The short one uses only the red light shot and a single line of text.',
    ],
    outcome: [
      'Applications rose in the four weeks after launch. The client retired the stock footage cut and now uses the long film in induction.',
    ],
    quote: {
      text: 'It looks like the job. That is why people replied.',
      cite: 'Halcyon Transit, people team',
    },
    stats: [
      { value: '6', label: 'Nights filming' },
      { value: '11:20', label: 'Long cut' },
      { value: '3', label: 'Drivers followed' },
    ],
    gallery: [
      { art: 'art-7', cap: 'Depot, 03:40' },
      { art: 'art-9', cap: 'Route 12, interior' },
      { art: 'art-4', cap: 'Red light, 90 seconds' },
    ],
    credits: [
      ['Direction', 'Marta Ilves'],
      ['Producer', 'Aiko Kuroda'],
      ['Edit', 'Sam Okafor'],
    ],
  },
  'ground-truth': {
    title: 'Ground Truth',
    client: 'Ostwald',
    year: '2022',
    services: ['Spatial', 'CGI', 'Data'],
    timeline: '20 weeks',
    art: 'art-8',
    stamp: 'Model · 2.4M tris',
    lede: 'A data sculpture for a climate research institute.',
    body: [
      'Ostwald publish a global soil-moisture dataset every quarter. It is important work with a website that nobody outside the field visits.',
      'The institute asked for something for their entrance hall. We turned forty years of readings into a slow, rotating terrain that moves once per hour, one hour per decade.',
    ],
    approach: [
      'The mesh is real data, not decoration. Each ridge is a decade, and the height is the average reading for that region. A small screen beside it lists what the current ring is showing, in plain language.',
    ],
    outcome: [
      'The piece opened with the building in 2022. School groups now book visits, mostly for the sculpture, and the institute has added a teacher pack.',
    ],
    quote: {
      text: 'The numbers finally have a shape a visitor can stand next to.',
      cite: 'Ostwald, communications lead',
    },
    stats: [
      { value: '40', label: 'Years of data' },
      { value: '2.4M', label: 'Triangles' },
      { value: '1', label: 'Rotation per hour' },
    ],
    gallery: [
      { art: 'art-8', cap: 'Terrain, first build' },
      { art: 'art-6', cap: 'Decade ring detail' },
      { art: 'art-5', cap: 'Entrance hall' },
    ],
    credits: [
      ['Direction', 'Jonas Voss'],
      ['Data', 'Ostwald research team'],
      ['Fabrication', 'Lumen Werke'],
    ],
  },
  'first-light': {
    title: 'First Light',
    client: 'Studio Sable',
    year: '2021',
    services: ['Identity', 'Type', 'Print'],
    timeline: '12 weeks',
    art: 'art-9',
    stamp: 'Mark · final',
    lede: 'An identity for a ceramics studio that fires at dawn.',
    body: [
      'Studio Sable is two kilns and three people on the edge of Rotterdam. They needed a mark that worked stamped into wet clay and at 16 pixels on a phone.',
      'The mark is a circle with a single break, drawn at the width of a thumb. It survives the stamp, the glaze and the small size, which is more than the previous version did.',
    ],
    approach: [
      'We tested the mark in clay before we tested it on screen. The first three versions filled in at the stamp, so the break got wider and the circle got heavier.',
    ],
    outcome: [
      'The studio uses the same mark on pots, invoices and a website built in a week. They have not asked for a revision since.',
    ],
    quote: {
      text: 'It still reads after the glaze. That was the whole test.',
      cite: 'Studio Sable, co-founder',
    },
    stats: [
      { value: '3', label: 'Clay tests' },
      { value: '16', label: 'Pixels, smallest use' },
      { value: '5', label: 'Years unchanged' },
    ],
    gallery: [
      { art: 'art-9', cap: 'Mark, final' },
      { art: 'art-3', cap: 'Stamp test, stoneware' },
      { art: 'art-7', cap: 'Kiln at dawn' },
    ],
    credits: [
      ['Design', 'Aiko Kuroda'],
      ['Type', 'Sable Serif, custom'],
      ['Photography', 'Marta Ilves'],
    ],
  },
};

const ORDER = ['mass-void', 'slow-static', 'quiet-line', 'ten-seconds', 'ghost-frequency', 'paper-radio', 'night-shift', 'ground-truth', 'first-light'];

function render(slug) {
  const key = PROJECTS[slug] ? slug : 'mass-void';
  const p = PROJECTS[key];
  const nextKey = ORDER[(ORDER.indexOf(key) + 1) % ORDER.length];
  const next = PROJECTS[nextKey];

  document.title = `${p.title} · Case study · Kuroda & Voss`;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', `${p.title} for ${p.client}, ${p.year}. ${p.lede}`);

  const set = (sel, value) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = value;
  };
  const setHTML = (sel, value) => {
    const el = document.querySelector(sel);
    if (el) el.innerHTML = value;
  };

  set('#csTitle', p.title);
  set('#csClient', p.client);
  set('#csYear', p.year);
  set('#csTimeline', p.timeline);
  set('#csLede', p.lede);
  set('#csStamp', p.stamp);
  set('#csYear2', p.year);

  const art = document.querySelector('#csArt');
  if (art) art.className = `art ${p.art}`;

  const serviceTags = p.services
    .map((s) => `<li style="padding:4px 9px;border:1px solid var(--line);border-radius:100px;font-family:var(--font-mono);font-size:9px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)">${s}</li>`)
    .join('');
  setHTML('#csServices', serviceTags);
  setHTML('#csServicesSide', p.services.map((s) => `<li>${s}</li>`).join(''));

  setHTML(
    '#csBody',
    `<p class="lead">${p.lede}</p>` +
      p.body.map((t) => `<p>${t}</p>`).join('') +
      `<div class="cs-quote"><p>${p.quote.text}</p><cite>${p.quote.cite}</cite></div>` +
      `<div class="cs-gallery">${p.gallery
        .map((g) => `<figure><div class="art ${g.art}"></div><figcaption>${g.cap}</figcaption></figure>`)
        .join('')}</div>` +
      `<h2>What we did</h2>` +
      p.approach.map((t) => `<p>${t}</p>`).join('') +
      `<h2>What happened</h2>` +
      p.outcome.map((t) => `<p>${t}</p>`).join('') +
      `<div class="cs-stats">${p.stats
        .map((s) => `<div><b>${s.value}</b><span>${s.label}</span></div>`)
        .join('')}</div>` +
      `<h2>Credits</h2><div class="cs-credits">${p.credits
        .map(([k, v]) => `<div><span class="k">${k}</span><span>${v}</span></div>`)
        .join('')}</div>`
  );

  const nextLink = document.querySelector('#csNext');
  if (nextLink) {
    nextLink.href = `case-study.html?project=${nextKey}`;
    nextLink.textContent = next.title;
  }

  // re-run reveal so freshly injected blocks fade in
  document.querySelectorAll('#csBody .cs-gallery figure, #csBody .cs-stats, #csBody .cs-credits').forEach((el) => {
    el.classList.add('reveal', 'is-in');
  });

  window.__kvCase = { ready: true, slug: key, next: nextKey };
}

render(new URLSearchParams(window.location.search).get('project') || 'mass-void');
