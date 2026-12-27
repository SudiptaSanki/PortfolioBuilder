/* Maison Marlowe — conservatory
   lighting moods + drink pairing panel */

(function () {
  'use strict';

  /* ---------------- lighting ---------------- */
  var mood = document.getElementById('mood');
  var moodBtns = Array.prototype.slice.call(document.querySelectorAll('[data-set-mood]'));
  var timeEl = document.getElementById('mood-time');
  var textEl = document.getElementById('mood-text');
  var caption = document.getElementById('mood-caption');

  var MOODS = {
    volumetric: {
      time: '17:40',
      text: 'Late afternoon. The roof throws the sun down in shafts, the ferns go gold at the tips, and the bar is still closed for another twenty minutes.'
    },
    golden: {
      time: '19:10',
      text: 'The lamps come on before the sun is gone. Everything turns amber for about twenty minutes and the marble goes the colour of weak tea.'
    },
    chiaroscuro: {
      time: '22:30',
      text: 'After ten, one lamp behind the bar and the rest of the room in shadow. The glass disappears; only the edges of things stay lit.'
    }
  };

  var swapTimer = null;

  function setMood(key, announce) {
    if (!mood || !MOODS[key]) return;
    if (caption) caption.classList.add('is-changing');
    window.clearTimeout(swapTimer);
    swapTimer = window.setTimeout(function () {
      mood.dataset.mood = key;
      if (timeEl) timeEl.textContent = MOODS[key].time;
      if (textEl) textEl.textContent = MOODS[key].text;
      if (caption) caption.classList.remove('is-changing');
    }, 220);
    moodBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.setMood === key));
    });
  }

  moodBtns.forEach(function (btn) {
    btn.addEventListener('click', function () { setMood(btn.dataset.setMood, true); });
  });

  /* ---------------- pairings ---------------- */
  var card = document.getElementById('pair-card');
  var img = document.getElementById('drink-img');
  var kindEl = document.getElementById('drink-kind');
  var priceEl = document.getElementById('drink-price');
  var nameEl = document.getElementById('drink-name');
  var notesEl = document.getElementById('drink-notes');
  var pairsEl = document.getElementById('drink-pairs');
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-drink]'));

  var DRINKS = {
    'marlowe-75': {
      kind: 'Cocktail',
      price: '€19',
      name: 'Marlowe 75',
      notes: 'Gin, lemon, champagne. Served in the coupe the bar keeps for it.',
      pairs: 'Cucumber sandwiches, and the fifteen minutes before the quartet starts, when the room is still yours.',
      img: 'https://images.pexels.com/photos/19533221/pexels-photo-19533221.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg',
      alt: 'The Marlowe 75 in a crystal coupe on the brass bar, lit from one side.'
    },
    'quai-noir': {
      kind: 'Cocktail',
      price: '€21',
      name: 'Quai Noir',
      notes: 'Rye, black walnut, two kinds of bitters. Stirred longer than looks polite.',
      pairs: 'Smoked almonds, and a chair far enough from the piano to hear the bass rather than the singer.',
      img: 'https://images.pexels.com/photos/16806517/pexels-photo-16806517.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg',
      alt: 'A smoked cocktail on the bar counter, the smoke still moving through the glass.'
    },
    'green-hour': {
      kind: 'Cocktail',
      price: '€22',
      name: 'Green Hour',
      notes: 'Absinthe, fennel, lime. Cold, opaque, and not as strong as the colour suggests.',
      pairs: 'The fern bench at the back, where the light is worst and the plants are oldest.',
      img: 'https://images.pexels.com/photos/8942297/pexels-photo-8942297.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg',
      alt: 'A green cocktail in a coupe glass on the bar, warm lamps blurred behind it.'
    },
    'belrive-breakfast': {
      kind: 'Tea',
      price: '€9',
      name: 'Belrive Breakfast',
      notes: 'Assam with a little malt and a little smoke. Poured from silver and left to stand three minutes.',
      pairs: 'The morning papers, which arrive at nine and are gone by eleven.',
      img: 'https://images.pexels.com/photos/30648993/pexels-photo-30648993.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg',
      alt: 'A white porcelain tea service laid on a linen cloth in the conservatory.'
    },
    'fern-verbena': {
      kind: 'Tea',
      price: '€9',
      name: 'Fern & Verbena',
      notes: 'Lemon verbena and lemon balm, cut in the garden at four and brewed in the pot it was grown beside.',
      pairs: 'The four good chairs by the south glass, if you can get them before five.',
      img: 'https://images.pexels.com/photos/6827327/pexels-photo-6827327.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg',
      alt: 'A tea table laid with floral porcelain cups, a pot and green upholstered chairs.'
    },
    'smoked-lapsang': {
      kind: 'Tea',
      price: '€11',
      name: 'Smoked Lapsang',
      notes: 'Black tea dried over pine smoke. Tastes like a fireplace in a room you were not allowed in as a child.',
      pairs: 'A wet Thursday, and the piano, which is slower on Thursdays.',
      img: 'https://images.pexels.com/photos/27524946/pexels-photo-27524946.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg',
      alt: 'A blue and white porcelain teapot with small cups on a brass tray.'
    }
  };

  var pairTimer = null;

  function showDrink(key) {
    var d = DRINKS[key];
    if (!d || !card) return;
    card.classList.add('is-changing');
    window.clearTimeout(pairTimer);
    pairTimer = window.setTimeout(function () {
      if (img) {
        img.src = d.img;
        img.alt = d.alt;
      }
      if (kindEl) kindEl.textContent = d.kind;
      if (priceEl) priceEl.textContent = d.price;
      if (nameEl) nameEl.textContent = d.name;
      if (notesEl) notesEl.textContent = d.notes;
      if (pairsEl) pairsEl.textContent = d.pairs;
      card.classList.remove('is-changing');
    }, 200);
    items.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.drink === key));
    });
  }

  items.forEach(function (btn) {
    btn.addEventListener('click', function () { showDrink(btn.dataset.drink); });
  });
})();
