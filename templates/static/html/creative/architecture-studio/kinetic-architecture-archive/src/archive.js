// Bramwell Archive — archive page: filtering and plates.

const WORKS = [
  { title: 'The Lift at Kettles Yard', kind: 'Film', year: '2026', place: 'Cambridge', art: 'b1', desc: 'Fourteen minutes inside a lift that was never meant to be looked at. The film runs at the speed of the doors, which is slower than anyone remembers.' },
  { title: 'Shutters, Lausanne', kind: 'Photo essay', year: '2025', place: 'Lausanne', art: 'b2', desc: 'The same facade, photographed at the same hour for eleven years. The building did not change. The street, the trees and the photographer did.' },
  { title: 'A Stage for Rain', kind: 'Set design', year: '2025', place: 'Oslo', art: 'b3', desc: 'A theatre set built to be wet. The drainage runs under the stage and the audience sits close enough to feel the spray on the first three rows.' },
  { title: 'Night Facade', kind: 'Film', year: '2024', place: 'Rotterdam', art: 'b4', desc: 'One office tower, one night, eight hundred windows. The edit follows the lights going out floor by floor, in the order the cleaners actually work.' },
  { title: 'The Long Corridor', kind: 'Photo essay', year: '2024', place: 'Milan', art: 'b6', desc: 'Ninety metres of corridor in a post office built in 1932. We photographed it at the same time each day for a month and printed twelve frames in sequence.' },
  { title: 'Stair Study No. 4', kind: 'Print', year: '2023', place: 'Lisbon', art: 'b8', desc: 'A four-colour print of a stair that turns twice. The edition is 120, signed, and the plate was destroyed after the run, which is the only reason anyone bought it.' },
  { title: 'Loading Bay, Antwerp', kind: 'Film', year: '2023', place: 'Antwerp', art: 'b7', desc: 'Six loading bays, recorded across one working week. The film is cut to the sound of the shutters and nothing else, which makes it louder than expected.' },
  { title: 'A Wall That Breathes', kind: 'Set design', year: '2022', place: 'Copenhagen', art: 'b5', desc: 'A stage wall of 240 fabric panels, moved by a single fan backstage. The effect is either weather or a lung, depending on where you sit.' },
  { title: 'Platform 9, Daylight', kind: 'Photo essay', year: '2022', place: 'Utrecht', art: 'b3', desc: 'A station platform photographed only when the sun reaches the far end. That happens for eleven minutes in June and not at all in December.' },
  { title: 'Two Chimneys', kind: 'Print', year: '2021', place: 'Leeds', art: 'b2', desc: 'A two-colour screenprint of a power station before and after the second chimney came down. The registration is deliberately off by two millimetres.' },
  { title: 'Door, Revolving', kind: 'Film', year: '2021', place: 'Dublin', art: 'b4', desc: 'One revolving door, filmed from inside for an hour. Nobody enters. The film is mostly the street going past in slices.' },
  { title: 'The Waiting Room', kind: 'Photo essay', year: '2020', place: 'Glasgow', art: 'b6', desc: 'A dentist waiting room with forty-one plastic chairs and one window. We photographed it every morning for a year, with permission and a wide lens.' },
];

const grid = document.getElementById('archiveGrid');
const pills = Array.from(document.querySelectorAll('.pill[data-filter]'));
const shown = document.getElementById('shownCount');
const filterCount = document.getElementById('filterCount');
const empty = document.getElementById('archiveEmpty');
const cards = grid ? Array.from(grid.querySelectorAll('.archive-card')) : [];

let filter = 'all';

function apply() {
  let n = 0;
  cards.forEach((card) => {
    const on = filter === 'all' || card.dataset.cat === filter;
    card.classList.toggle('is-hidden', !on);
    if (on) n += 1;
  });
  pills.forEach((p) => {
    const on = p.dataset.filter === filter;
    p.classList.toggle('is-active', on);
    p.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  if (shown) shown.textContent = String(n);
  if (filterCount) filterCount.textContent = `${n} ${n === 1 ? 'work' : 'works'}`;
  if (empty) empty.classList.toggle('is-on', n === 0);
  window.__archiveCount = n;
}

pills.forEach((p) => {
  p.addEventListener('click', () => {
    filter = p.dataset.filter;
    apply();
  });
});

cards.forEach((card) => {
  card.addEventListener('click', () => {
    AT.openLightbox(WORKS, Number(card.dataset.work) || 0);
  });
});

const initial = new URLSearchParams(window.location.search).get('filter');
if (initial && pills.some((p) => p.dataset.filter === initial)) filter = initial;
apply();

window.__archive = { ready: true, count: cards.length, get filter() { return filter; }, apply };
