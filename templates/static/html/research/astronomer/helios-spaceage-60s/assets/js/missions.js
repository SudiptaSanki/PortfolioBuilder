/* Helios & Sons — mission archive: 18 records, category filters, text search,
   and 3D flip cards with their telemetry backs. */

const PHOTO = (id, w = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

const RECORDS = [
  {
    code: 'H-01', name: 'Lacerta 3', cat: 'orbital', catLabel: 'Orbital',
    obj: 'Geodetic satellite · 1967 launch', win: '06:41 UTC', inst: 'Baker-Nunn',
    img: 12290473, alt: 'A dome silhouetted against the Milky Way.',
    tele: [['Inclination', '64.2°'], ['Altitude', '612 km'], ['Period', '97m 08s'], ['Node', '118°'], ['Residual', '12″ E'], ['Plates', '3 · usable 2']],
    desc: 'Two flashes, one streak, and a beacon that will not keep to its card.',
    note: 'Two flashes where the card predicted one. The beacon is misbehaving again; we will correct the card, not the satellite.'
  },
  {
    code: 'H-02', name: 'Meridian 1', cat: 'orbital', catLabel: 'Orbital',
    obj: 'Telemetry relay · 1968 launch', win: '18:12 UTC', inst: 'Dish 4.6 m',
    img: 30226726, alt: 'A large radio telescope dish against a twilight sky.',
    tele: [['Inclination', '41.6°'], ['Altitude', '1,180 km'], ['Period', '109m 04s'], ['Azimuth', '214°'], ['Elevation', '22°'], ['Carrier', '14 dB']],
    desc: 'Nine minutes of clean tape before the treeline took the signal.',
    note: 'Nine minutes of tape before the treeline took it. Housekeeping clean, battery 27.4 volts, one thermistor lying.'
  },
  {
    code: 'H-03', name: 'Noctua 2', cat: 'observatory', catLabel: 'Observatory',
    obj: 'Variable star field · Cygnus', win: '21:47 UTC', inst: '60 cm Cass.',
    img: 36054429, alt: 'A star-filled sky above a distant observatory dome.',
    tele: [['Field', '6.4 sq°'], ['Seeing', '1.1″ → 1.6″'], ['Plates', '8 · 103a-O'], ['Hours', '3 h 40 m'], ['Comparison', '+0.08 mag'], ['Cover', '41 min']],
    desc: 'Eight plates of the same field, and one comparison star out of place.',
    note: 'The comparison star is brighter than October, which is either a discovery or a dirty plate. We are checking the plate.'
  },
  {
    code: 'H-04', name: 'Selene B', cat: 'lunar', catLabel: 'Lunar',
    obj: 'Lunar limb photography', win: '02:20 UTC', inst: 'Plate camera',
    img: 29724142, alt: 'A detailed full moon with craters and maria against a black sky.',
    tele: [['Phase', 'Waning · 62 %'], ['Limb', 'Mare Crisium'], ['Plates', '11 · 10×25 cm'], ['Exposure', '2 s × 5'], ['Seeing', '1.4″'], ['Haze', 'Thin, then none']],
    desc: 'Eleven plates of a limb that has not changed in a thousand years.',
    note: 'Eleven plates of a limb that has not changed in a thousand years. This is the point of it.'
  },
  {
    code: 'H-05', name: 'Orbis 4', cat: 'orbital', catLabel: 'Orbital',
    obj: 'Geodetic sphere · twilight arc', win: '04:05 UTC', inst: 'Spectrograph',
    img: 16002199, alt: 'The Milky Way arching across a dark sky.',
    tele: [['Inclination', '98.9°'], ['Altitude', '740 km'], ['Period', '99m 42s'], ['Dispersion', '42 Å/mm'], ['Residual', '6″ N'], ['Plates', '2 · wanted 3']],
    desc: 'Spectra taken in the last light, at the edge of the earth shadow.',
    note: 'The object entered the earth shadow before we had the third plate we wanted. There is always a third plate.'
  },
  {
    code: 'H-06', name: 'Ardent', cat: 'observatory', catLabel: 'Observatory',
    obj: 'Spectroscopic binaries · Lyra', win: '20:10 UTC', inst: 'Spectrograph',
    img: 18449988, alt: 'The Milky Way rising over a dark treeline.',
    tele: [['Field', 'Lyra · 2.1 sq°'], ['Stars', '9 targets'], ['Slit', '0.2 mm'], ['Plates', '6'], ['Seeing', '0.9″'], ['Note', 'Best night of the month']],
    desc: 'Nine spectroscopic binaries, one line that splits in two.',
    note: 'Nine stars, six plates, one line that splits in two at 4,300 Å. Rafael says it is a binary. Tomás says it is a scratch.'
  },
  {
    code: 'H-07', name: 'Calyx 2', cat: 'orbital', catLabel: 'Orbital',
    obj: 'Ionospheric probe · 1968 launch', win: '12:26 UTC', inst: 'Dish 4.6 m',
    img: 7288970, alt: 'Two radio telescope dishes standing in a field.',
    tele: [['Inclination', '31.4°'], ['Altitude', '480 km'], ['Period', '94m 12s'], ['Azimuth', '166°'], ['Elevation', '31°'], ['Carrier', '9 dB']],
    desc: 'A daylight pass: the dome shut, the dish working alone.',
    note: 'A daylight pass, which means the dome is shut and the dish does the work alone. Weak, but the beacon is on schedule.'
  },
  {
    code: 'H-08', name: 'Nox 1', cat: 'orbital', catLabel: 'Orbital',
    obj: 'Calibration sphere · 1966', win: '19:58 UTC', inst: 'Baker-Nunn',
    img: 17523725, alt: 'A black telescope tube on a tripod against a dark sky.',
    tele: [['Inclination', '51.8°'], ['Altitude', '560 km'], ['Period', '95m 48s'], ['Magnitude', '4.6'], ['Residual', '3″'], ['Plates', '2 · both good']],
    desc: 'A plain sphere with no instruments, and the most honest number we have.',
    note: 'A plain sphere with no instruments at all, which makes it the most useful object on the ridge: we know exactly how bright it should be.'
  },
  {
    code: 'H-09', name: 'Vela Shelf', cat: 'observatory', catLabel: 'Observatory',
    obj: 'Proper motion survey · Perseus', win: '23:40 UTC', inst: '60 cm + plates',
    img: 34066859, alt: 'A star-filled night sky.',
    tele: [['Field', 'Perseus · 11 sq°'], ['Plates', '14 · paired'], ['Epoch', '1958 vs 1968'], ['Seeing', '1.2″'], ['Hours', '5 h 05 m'], ['Motion', '≤ 0.04″/yr']],
    desc: 'Ten years of the same field, stacked in the eye rather than the machine.',
    note: 'Ten years of the same field, stacked in the eye rather than the machine. Two stars have moved. One of them has moved too far.'
  },
  {
    code: 'H-10', name: 'Mare Serpens', cat: 'lunar', catLabel: 'Lunar',
    obj: 'Crater photometry · 11 sites', win: '03:10 UTC', inst: '60 cm + photometer',
    img: 35496155, alt: 'A close-up of the full moon showing craters and dark maria.',
    tele: [['Sites', '11 craters'], ['Filter', 'V · 5500 Å'], ['Readings', '44'], ['Phase', 'Waning · 48 %'], ['Seeing', '1.3″'], ['Sky', '−0.4 mag/arcsec²']],
    desc: 'Photometry of eleven craters, dull numbers that are entirely trusted.',
    note: 'Photometry of a surface with no atmosphere to argue about. The numbers are dull and they are the only numbers we trust completely.'
  },
  {
    code: 'H-11', name: 'Auriga 6', cat: 'orbital', catLabel: 'Orbital',
    obj: 'Weather satellite · 1968', win: '07:52 UTC', inst: 'Baker-Nunn',
    img: 29412940, alt: 'A radio telescope under heavy, dramatic clouds.',
    tele: [['Inclination', '81.2°'], ['Altitude', '1,410 km'], ['Period', '114m 20s'], ['Residual', '28″'], ['Plates', '3'], ['Note', 'Cloud below us, clear above']],
    desc: 'Weather worse at the ground than at the object, for once.',
    note: 'The only pass all week where the weather was worse at the ground than at the object. A camera does not care about rain.'
  },
  {
    code: 'H-12', name: 'Comet Hesper', cat: 'observatory', catLabel: 'Observatory',
    obj: 'Uncertain comet · three nights', win: '02:50 UTC', inst: '60 cm Cass.',
    img: 30616136, alt: 'A red nebula and dense starfield in deep space.',
    tele: [['Position', 'RA 04h 12m'], ['Declination', '+38° 40′'], ['Plates', '7 over 3 nights'], ['Motion', '1.4′/h'], ['Magnitude', '9.1 → 8.7'], ['Status', 'Confirmed 12 Dec']],
    desc: 'Found on the first night, doubted on the second, confirmed on the third.',
    note: 'Found on the first night, doubted on the second, confirmed on the third. Mr. Hesper has been told, and has not replied.'
  },
  {
    code: 'H-13', name: 'Occultation 68-C', cat: 'lunar', catLabel: 'Lunar',
    obj: 'Star occultation by the Moon', win: '01:12 UTC', inst: '60 cm · stopwatch',
    img: 39605855, alt: 'An analogue instrument panel with a row of round dials.',
    tele: [['Star', 'SAO 093122'], ['Disappearance', '01:12:44.2'], ['Reappearance', '01:14:06.9'], ['Duration', '82.7 s'], ['Limb', 'Dark'], ['Residual', '0.3 s']],
    desc: 'Two observers, two stopwatches, one argument until breakfast.',
    note: 'Two observers, two stopwatches, one argument about a tenth of a second that lasted until breakfast.'
  },
  {
    code: 'H-14', name: 'Tinta 2', cat: 'orbital', catLabel: 'Orbital',
    obj: 'Amateur beacon · 1965', win: '22:31 UTC', inst: '60 cm Cass.',
    img: 12236827, alt: 'A vintage theodolite displayed in a museum.',
    tele: [['Inclination', '87.6°'], ['Altitude', '880 km'], ['Period', '102m 36s'], ['Magnitude', '7.8'], ['Residual', '41″'], ['Plates', '1 · traced']],
    desc: 'A school-built satellite with a battery the size of a matchbox.',
    note: 'A school-built satellite with a battery the size of a matchbox. We track it because a boy in Tinta writes to us every month.'
  },
  {
    code: 'H-15', name: 'Field 44', cat: 'deep', catLabel: 'Deep field',
    obj: 'Galaxy counts · Coma', win: '00:30 UTC', inst: '60 cm Cass.',
    img: 34362735, alt: 'The Andromeda Galaxy surrounded by a field of stars.',
    tele: [['Field', 'Coma · 1 sq°'], ['Exposure', '85 min'], ['Plates', '4 · 103a-O'], ['Limit', 'mag 17.4'], ['Galaxies', '212 counted'], ['Seeing', '1.0″']],
    desc: 'Two hundred and twelve smudges, counted by hand with a needle.',
    note: 'Two hundred and twelve smudges, each one a galaxy, each one counted by hand with a needle and a printed overlay.'
  },
  {
    code: 'H-16', name: 'Granulation', cat: 'observatory', catLabel: 'Observatory',
    obj: 'Solar granulation · daylight', win: '11:20 UTC', inst: '60 cm + filter',
    img: 36054502, alt: 'A close view of the sun, with sunspots and a glowing limb.',
    tele: [['Filter', 'ND 5 + Hα'], ['Field', 'Sun · centre'], ['Plates', '9 · 1/500 s'], ['Seeing', '2.1″ (day)'], ['Spots', '2 groups'], ['Note', 'Dome hot by noon']],
    desc: 'Day work: the dome hot, the air boiling, the observer half asleep.',
    note: 'Day work is a different trade: the dome heats, the air boils, and the observer is asleep standing up.'
  },
  {
    code: 'H-17', name: 'Lunar Eclipse 68', cat: 'lunar', catLabel: 'Lunar',
    obj: 'Partial eclipse · sequence', win: '04:40 UTC', inst: 'Plate camera',
    img: 33830872, alt: 'A blood moon during a lunar eclipse against a starry sky.',
    tele: [['Kind', 'Partial · 34 %'], ['Contacts', '4 recorded'], ['Plates', '16'], ['Exposure', '1/8 – 4 s'], ['Colour', 'Copper at umbra'], ['Cloud', 'None']],
    desc: 'Sixteen plates of the earth shadow crossing a surface we know.',
    note: 'Sixteen plates of the earth shadow crossing a surface we already know. Everyone on the ridge came up to watch, which slowed the work.'
  },
  {
    code: 'H-18', name: 'Plate 900', cat: 'deep', catLabel: 'Deep field',
    obj: 'Sky survey · one square degree', win: '03:55 UTC', inst: 'Baker-Nunn',
    img: 11780390, alt: 'A spiral galaxy with a dense surrounding star field.',
    tele: [['Field', 'RA 09h 40m'], ['Declination', '+12° 20′'], ['Scale', '18′/mm'], ['Plates', '1 of 900'], ['Limit', 'mag 13.2'], ['Filed', '14 Dec 1968']],
    desc: 'The nine-hundredth plate of a survey begun in 1959.',
    note: 'The nine-hundredth plate of a survey begun in 1959. It is a square degree of very little, and it completes the winter set.'
  }
];

const grid = document.querySelector('[data-cards]');
const countEl = document.querySelector('[data-count]');
const chips = Array.from(document.querySelectorAll('[data-filter]'));
const searchEl = document.querySelector('[data-search]');
const resetBtn = document.querySelector('[data-reset]');

let activeCat = 'all';
let query = '';

const cardHTML = (r, i) => `
  <article class="mcard rv is-in" data-card data-code="${r.code}" data-cat="${r.cat}">
    <div class="mcard__inner">
      <div class="mcard__face mcard__face--front">
        <div class="mcard__media">
          <span class="mcard__cat" data-cat="${r.cat}">${r.catLabel}</span>
          <span class="mcard__code">${r.code}</span>
          <img src="${PHOTO(r.img)}" alt="${r.alt}" width="900" height="600" loading="${i < 3 ? 'eager' : 'lazy'}" decoding="async">
        </div>
        <div class="mcard__body">
          <h3>${r.name}</h3>
          <p class="mcard__obj">${r.obj}</p>
          <p class="mcard__desc">${r.desc}</p>
          <p class="mcard__stamp"><span>Card 341 / 1968</span><span>Filed ${r.code === 'H-18' ? '14 Dec' : '12 Dec'}</span></p>
          <div class="mcard__foot">
            <span>${r.win}</span>
            <b>${r.inst}</b>
          </div>
        </div>
      </div>
      <div class="mcard__face mcard__face--back" id="back-${r.code}" data-back inert>
        <div class="mcard__backhead">
          <h4>Telemetry · ${r.code}</h4>
          <span>${r.win}</span>
        </div>
        <dl class="mcard__tele">
          ${r.tele.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}
        </dl>
        <p class="mcard__note">${r.note}</p>
        <a class="mcard__book" href="passes.html?ref=${r.code}#book">Book a similar pass
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5"/></svg>
        </a>
      </div>
    </div>
    <button class="mcard__btn" type="button" data-flip aria-expanded="false" aria-controls="back-${r.code}" aria-label="Show telemetry for ${r.name}">
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8a5 5 0 1 0 2-4M3 2v4h4" stroke="currentColor" stroke-width="1.3"/></svg>
      <span>Telemetry</span>
    </button>
  </article>`;

const matches = (r) => {
  const catOK = activeCat === 'all' || r.cat === activeCat;
  if (!catOK) return false;
  if (!query) return true;
  const hay = `${r.code} ${r.name} ${r.obj} ${r.catLabel} ${r.inst} ${r.note}`.toLowerCase();
  return hay.includes(query);
};

const render = () => {
  const list = RECORDS.filter(matches);
  grid.innerHTML = list.length
    ? list.map(cardHTML).join('')
    : `<p class="cards__empty"><b>No record matches that.</b>Try a code (H-05), an object (Selene, Meridian) or a programme.</p>`;
  countEl.textContent = String(list.length);
  chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === activeCat)));
};

/* ---------------------------------------------------------------- flipping */
const flip = (card, force) => {
  const back = card.querySelector('[data-back]');
  const btn = card.querySelector('[data-flip]');
  const to = typeof force === 'boolean' ? force : !card.classList.contains('is-flipped');
  card.classList.toggle('is-flipped', to);
  btn.setAttribute('aria-expanded', String(to));
  btn.querySelector('span').textContent = to ? 'Record' : 'Telemetry';
  if (back) back.toggleAttribute('inert', !to);
};

grid.addEventListener('click', (e) => {
  const book = e.target.closest('.mcard__book');
  if (book) return;
  const card = e.target.closest('[data-card]');
  if (!card) return;
  const others = grid.querySelectorAll('.mcard.is-flipped');
  others.forEach((c) => { if (c !== card) flip(c, false); });
  flip(card);
});

grid.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const card = e.target.closest('[data-card]');
  if (card && card.classList.contains('is-flipped')) {
    flip(card, false);
    card.querySelector('[data-flip]').focus();
  }
});

/* ----------------------------------------------------------------- filters */
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    activeCat = chip.dataset.filter;
    render();
  });
});

let t = null;
searchEl.addEventListener('input', () => {
  window.clearTimeout(t);
  t = window.setTimeout(() => {
    query = searchEl.value.trim().toLowerCase();
    render();
  }, 120);
});

resetBtn.addEventListener('click', () => {
  activeCat = 'all';
  query = '';
  searchEl.value = '';
  render();
});

render();

/* a deep-linked record opens itself, e.g. missions.html?open=H-03 */
const deep = new URLSearchParams(window.location.search).get('open');
if (deep) {
  const card = grid.querySelector(`[data-code="${deep}"]`);
  if (card) {
    flip(card, true);
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

window.HeliosArchive = { records: RECORDS, get shown() { return grid.querySelectorAll('[data-card]').length; } };
