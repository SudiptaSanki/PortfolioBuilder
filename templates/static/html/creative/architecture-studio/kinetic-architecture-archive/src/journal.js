// Bramwell Archive — journal reader.

const ARTICLES = [
  {
    kind: 'Essay',
    minutes: 8,
    title: 'What a shutter knows',
    author: 'Ada Bramwell',
    date: '14 April 2026',
    art: 'b7',
    body: [
      'The shutters on Rue Marterey close at 19:40 in summer and 17:10 in winter. I know this because I have photographed them closing for eleven years, and because the schedule is taped inside the caretaker\'s cupboard, which he showed me once and then asked me not to photograph.',
      'The building is a plain 1960s office block with forty-two identical windows and forty-two identical shutters. For the first three years I photographed it because I was new to the city and it was the only facade I could see from my kitchen. After that it became a habit, then a record, then something closer to an argument.',
      'What the photographs show is not the building changing. It is the street changing around it. In 2015 there were two trees; now there is one. The scaffolding came in 2018 and stayed for fourteen months. The café opposite changed hands three times and kept the same chairs.',
      'The shutters themselves have been repainted twice, both times a slightly different grey. The second grey is warmer. I only noticed when the prints were laid out together, which is the only way to notice anything in a series this long.',
      'People ask what the project is about. I usually say it is about a facade. What I mean is that a building can hold still while everything around it refuses to, and that photographing the same thing for long enough turns into a record of the photographer rather than the subject.',
      'The caretaker retired in March. The new one closes the shutters at 19:15, regardless of the season. I have not decided whether to keep going.',
    ],
  },
  {
    kind: 'Field notes',
    minutes: 12,
    title: 'Eleven lifts and one stairwell',
    author: 'Iris Kelleher',
    date: '2 April 2026',
    art: 'b1',
    body: [
      'The building has eleven lifts and one stairwell, and the lifts are the only part anyone wants to talk about. We recorded all eleven, start to stop, over three days in February.',
      'A lift is a small room with a very particular acoustic. The motor sits above, the cables run beside, and the doors make two sounds: the mechanical close and the pneumatic sigh a half-second later. Most people only notice the sigh.',
      'We recorded with two microphones, one at ear height and one on the floor, because the floor carries the motor through the frame. The maintenance log let us match each recording to the lift\'s service history, which turned out to explain a rattle on lift seven that everyone had assumed was normal.',
      'The stairwell was an afterthought. It has a nine-storey echo and no soft surfaces, so a footstep arrives back at you slightly late. We recorded a single person walking down it for four minutes and used that as the bed for the whole piece.',
      'The final edit runs twenty-six minutes. The client asked for six. We sent both and they used the long one in the lobby, on a screen nobody stands in front of for more than forty seconds.',
      'The short version is better. The long version is truer. We have not resolved this and probably will not.',
    ],
  },
  {
    kind: 'Material study',
    minutes: 6,
    title: 'The colour of wet concrete',
    author: 'Tomas Rietveld',
    date: '21 March 2026',
    art: 'b2',
    body: [
      'Wet concrete is not grey. It is a very dark brown that photographs as grey when the light is flat, which is why so many builders\' samples look wrong on site.',
      'We cast forty samples in January and photographed each one dry, wet, and drying, under north light and south light. The difference between the two lights is larger than the difference between the mixes.',
      'The samples were cast in the same mould from the same batch. Two of them look green. We have no explanation for this and the supplier does not either.',
      'For the exhibition we printed the drying sequence at life size, one frame every ninety seconds for two hours. Visitors tend to stand in front of the fourth frame the longest, which is the point where the surface stops looking wet but has not yet gone pale.',
      'The practical note for anyone specifying concrete: choose the colour on a dry sample, in the light the wall will actually receive, and then expect it to change for a year.',
    ],
  },
  {
    kind: 'Interview',
    minutes: 15,
    title: 'A conversation with the lift engineer',
    author: 'Ada Bramwell',
    date: '9 March 2026',
    art: 'b6',
    body: [
      'Marek has serviced the lifts in the Kettles Yard building for nineteen years. We met in the machine room, which is warm and smells of oil and dust.',
      'AB: What do people get wrong about lifts?',
      'MK: They think the doors are the lift. The doors are a separate machine that happens to live in the same doorway. Most faults are door faults. The lift itself is usually fine.',
      'AB: What is the strangest thing you have found in a shaft?',
      'MK: A chair. An office chair, on the counterweight. Somebody had a very bad day and a very good aim. We still do not know how it got through the door.',
      'AB: Does the building have a sound?',
      'MK: Every building does. This one hums at about 50 hertz when the heating is on, and the lift adds a fifth above it. You stop hearing it after a week. That is why the recordings you made are useful; I have not heard the building properly in years.',
      'AB: One thing you would change?',
      'MK: The mirrors. They make the cabin look bigger and they make people stand further apart. Take them out and the same lift feels crowded. Nobody wants that.',
    ],
  },
  {
    kind: 'Craft',
    minutes: 9,
    title: 'On filming doors at their real speed',
    author: 'Iris Kelleher',
    date: '22 February 2026',
    art: 'b4',
    body: [
      'Every door in every film closes too slowly or too fast. This is because editors cut to what feels right, and what feels right is almost never what the door actually does.',
      'We measured forty doors with a stopwatch and a phone. A domestic front door takes about 1.3 seconds to swing shut from ninety degrees. A hotel door with a closer takes 4.5. A lift door takes 2.2 to close and 3.1 to open, which is the opposite of what most people guess.',
      'For the exhibition we built a small rig that played each recording at the measured speed and at 0.75×. Visitors preferred 0.75× almost every time. The real speed felt rushed, which says more about exhibition conditions than about doors.',
      'We kept the real speed. The piece is a record, not a mood. If it feels rushed in a gallery with a hard floor and a hundred people, that is the gallery\'s problem.',
      'The exception is the revolving door, which we slowed to half speed after the third test screening. Nobody noticed, including the engineer who supplied the measurements.',
    ],
  },
];

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const reader = $('#reader');
let current = 0;
let lastFocus = null;

function paint(i) {
  const a = ARTICLES[i];
  current = (i + ARTICLES.length) % ARTICLES.length;
  const set = (sel, text) => {
    const el = $(sel);
    if (el) el.textContent = text;
  };
  const art = $('#readerArt');
  if (art) art.className = `art ${a.art}`;
  set('#readerKind', `${a.kind} · ${a.minutes} min read`);
  set('#readerTitle', a.title);
  set('#readerByline', `${a.author} · ${a.date}`);
  const copy = $('#readerCopy');
  if (copy) copy.innerHTML = a.body.map((p) => `<p>${p}</p>`).join('');
  set('#readerEnd', `End of piece · ${a.minutes} min`);
}

function open(i) {
  if (!reader) return;
  lastFocus = document.activeElement;
  paint(i);
  reader.classList.add('is-open');
  reader.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  reader.querySelector('.reader-body').scrollTop = 0;
  const close = $('.lb-close', reader);
  if (close) setTimeout(() => close.focus({ preventScroll: true }), 80);
}

function close() {
  if (!reader) return;
  reader.classList.remove('is-open');
  reader.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

$$('[data-article]').forEach((btn) => {
  btn.addEventListener('click', () => open(Number(btn.dataset.article)));
});

$('#readerNext') && $('#readerNext').addEventListener('click', () => {
  paint(current + 1);
  reader.querySelector('.reader-body').scrollTop = 0;
});

if (reader) {
  reader.addEventListener('click', (e) => {
    if (e.target === reader || e.target.closest('.lb-close')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (!reader.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
  });
}

window.__journal = { ready: true, count: ARTICLES.length, open, close, get index() { return current; } };
