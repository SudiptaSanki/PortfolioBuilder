/* ==========================================================================
   MAISON VERBENA — essences.js
   Twelve botanical essences, family filter + search, 3D flip formula backs,
   "carnet de dégustation" (saved to localStorage when available).
   ========================================================================== */
(function () {
  'use strict';

  var ESSENCES = [
    {
      id: 'iris', num: '01', name: 'Iris Pallida', latin: 'Iris pallida · beurre de racine',
      family: 'Fleurs', fkey: 'fleurs', pid: 5902401,
      alt: 'Iris pourpre en fleur, pétales délicats dans le jardin',
      desc: 'La poudre de riz des belles soirées, tirée d\'une racine qui dort trois ans avant de sentir la violette.',
      notes: { tete: 'Racine poudrée, carotte douce', coeur: 'Violette blanche, beurre d\'iris', fond: 'Bois de cèdre, musc' },
      extraction: 'Macération à froid 18 mois, lavage à l\'alcool', recolte: 'Août – septembre, rhizomes de 3 ans',
      rendement: '0,08 %', origine: 'Puget-Théniers · 620 m', price: '96 €', size: 'Extrait 30 ml'
    },
    {
      id: 'jasmin', num: '02', name: 'Jasmin Grandiflorum', latin: 'Jasminum grandiflorum · enfleurage',
      family: 'Fleurs', fkey: 'fleurs', pid: 37734736,
      alt: 'Jasmin blanc en fleurs sur fond sombre',
      desc: 'Cueilli avant l\'aube, quand la fleur tient encore à la branche et que l\'indole ne s\'est pas envolée.',
      notes: { tete: 'Fleur verte, poire', coeur: 'Jasmin nocturne, indole', fond: 'Santal, benjoin' },
      extraction: 'Enfleurage à froid puis extraction à l\'hexane', recolte: 'Juillet – octobre, avant l\'aube',
      rendement: '0,25 %', origine: 'Grasse · 120 m', price: '88 €', size: 'Extrait 30 ml'
    },
    {
      id: 'rose', num: '03', name: 'Rose Centifolia', latin: 'Rosa centifolia · hydrodistillation',
      family: 'Fleurs', fkey: 'fleurs', pid: 13075367,
      alt: 'Pétales de rose blanche épars sur fond noir',
      desc: 'Trois semaines de mai, pas une de plus. Une rose à cent pétales qui donne une huile presque rose.',
      notes: { tete: 'Pétale frais, miel', coeur: 'Rose de mai, poivre rose', fond: 'Guaiac, musc' },
      extraction: 'Hydrodistillation lente 4 h, huile et eau recueillies ensemble', recolte: 'Mai, trois semaines seulement',
      rendement: '0,03 %', origine: 'Grasse · 200 m', price: '112 €', size: 'Extrait 30 ml'
    },
    {
      id: 'tubereuse', num: '04', name: 'Tubéreuse Nuit', latin: 'Polianthes tuberosa · châssis',
      family: 'Fleurs', fkey: 'fleurs', pid: 16572537,
      alt: 'Orchidée rose en macro sur fond noir',
      desc: 'La fleur la plus indiscrète du jardin : elle s\'ouvre à la tombée du jour et parfume toute la verrière.',
      notes: { tete: 'Narcisse, camphre', coeur: 'Tubéreuse laiteuse, gardénia', fond: 'Résine, cacao' },
      extraction: 'Enfleurage sur graisse (châssis), 21 jours', recolte: 'Septembre – novembre, à la tombée du jour',
      rendement: '0,18 %', origine: 'Vallauris · 80 m', price: '128 €', size: 'Extrait 30 ml'
    },
    {
      id: 'ylang', num: '05', name: 'Ylang-Ylang N° 3', latin: 'Cananga odorata · fractionnée',
      family: 'Fleurs', fkey: 'fleurs', pid: 27011168,
      alt: 'Fleurs de frangipanier blanc et jaune au soleil',
      desc: 'La troisième fraction, la plus douce : ni trop verte comme la première, ni trop lourde comme la dernière.',
      notes: { tete: 'Banane mûre, girofle', coeur: 'Ylang crémeux, néroli', fond: 'Vanille, fève tonka' },
      extraction: 'Fractionnement en trois paliers (N° I à III)', recolte: 'Toute l\'année, fleurs jaunes à maturité',
      rendement: '0,90 %', origine: 'Nosy Be, Madagascar · 40 m', price: '58 €', size: 'Extrait 30 ml'
    },
    {
      id: 'lavande', num: '06', name: 'Lavande Fine', latin: 'Lavandula angustifolia · vapeur',
      family: 'Herbes', fkey: 'herbes', pid: 7373480,
      alt: 'Bouquet de lavande séchée dans un bocal de verre près d\'un miroir',
      desc: 'Coupée à pleine chaleur, distillée le jour même : une lavande de foin et de miel, sans camphre âpre.',
      notes: { tete: 'Camphre doux, lavande', coeur: 'Fleur bleue, romarin', fond: 'Foin coupé, coumarine' },
      extraction: 'Entraînement à la vapeur, 3 h', recolte: 'Juillet, en plein soleil',
      rendement: '1,10 %', origine: 'Valensole · 500 m', price: '42 €', size: 'Extrait 30 ml'
    },
    {
      id: 'bergamote', num: '07', name: 'Bergamote de Calabre', latin: 'Citrus bergamia · spremitura',
      family: 'Agrumes', fkey: 'agrumes', pid: 15430929,
      alt: 'Agrume vert sur sa branche, rétroéclairé par le soleil',
      desc: 'Pressée à froid entre décembre et février, l\'écorce donne un zeste vert qui ouvre n\'importe quel accord.',
      notes: { tete: 'Zeste vert, limonène', coeur: 'Fleur d\'oranger, thé noir', fond: 'Musc blanc, cèdre' },
      extraction: 'Expression à froid de l\'écorce (spremitura)', recolte: 'Novembre – février',
      rendement: '0,50 %', origine: 'Reggio de Calabre · 30 m', price: '38 €', size: 'Extrait 30 ml'
    },
    {
      id: 'mandarine', num: '08', name: 'Mandarine Verte', latin: 'Citrus reticulata · spremitura',
      family: 'Agrumes', fkey: 'agrumes', pid: 19549322,
      alt: 'Mandarine sur sa branche dans une lumière sombre',
      desc: 'Cueillie avant maturité complète, quand le zeste hésite encore entre le vert et l\'orange.',
      notes: { tete: 'Zeste à peine mûr, verveine', coeur: 'Sirop d\'orange, menthe', fond: 'Benjoin, cèdre' },
      extraction: 'Expression à froid', recolte: 'Octobre – novembre',
      rendement: '0,40 %', origine: 'Catane, Sicile · 90 m', price: '36 €', size: 'Extrait 30 ml'
    },
    {
      id: 'vanille', num: '09', name: 'Vanille Bourbon', latin: 'Vanilla planifolia · macération',
      family: 'Résines', fkey: 'resines', pid: 4963318,
      alt: 'Gousses de vanille noires alignées sur un marbre blanc',
      desc: 'Trois semaines d\'échaudage, trois mois de macération : la gousse rend un cuir tiède, jamais sucré.',
      notes: { tete: 'Gousse tiède, rhum', coeur: 'Vanille crémeuse, cuir', fond: 'Fève tonka, encens' },
      extraction: 'Macération alcoolique 3 mois après échaudage', recolte: 'Juin – juillet, gousses à parfum',
      rendement: '0,20 %', origine: 'Sainte-Suzanne, La Réunion · 320 m', price: '76 €', size: 'Extrait 30 ml'
    },
    {
      id: 'encens', num: '10', name: 'Encens Blanc', latin: 'Boswellia sacra · oliban',
      family: 'Résines', fkey: 'resines', pid: 10402255,
      alt: 'Verre et fleurs coupées dans une fumée sombre',
      desc: 'Larmes d\'oliban de la quatrième récolte, distillées à la vapeur : une fumée sèche et citronnée.',
      notes: { tete: 'Citron résineux, poivre', coeur: 'Oliban fumé, iris', fond: 'Myrrhe, bois sec' },
      extraction: 'Hydrodistillation des larmes d\'oliban', recolte: 'Mai – juin, quatrième récolte',
      rendement: '0,60 %', origine: 'Dhofar, Oman · 850 m', price: '68 €', size: 'Extrait 30 ml'
    },
    {
      id: 'mousse', num: '11', name: 'Mousse de Chêne', latin: 'Evernia prunastri · absolue',
      family: 'Bois', fkey: 'bois', pid: 32973732,
      alt: 'Mousse verte sur l\'écorce d\'un arbre en forêt',
      desc: 'Récoltée après les pluies de décembre : une forêt mouillée qui tient les notes de fond au sec.',
      notes: { tete: 'Forêt mouillée, iode', coeur: 'Mousse, tabac', fond: 'Cuir, pin' },
      extraction: 'Enfleurage à l\'alcool puis absolue filtrée', recolte: 'Décembre – février, après les pluies',
      rendement: '0,30 %', origine: 'Jura · 800 m', price: '54 €', size: 'Extrait 30 ml'
    },
    {
      id: 'santal', num: '12', name: 'Santal de Mysore', latin: 'Santalum album · vapeur lente',
      family: 'Bois', fkey: 'bois', pid: 6468452,
      alt: 'Bois de palo santo et sauge blanche liés sur un linge',
      desc: 'Des copeaux vieillis six mois, entraînés quarante-huit heures à la vapeur : un lait de bois crémeux.',
      notes: { tete: 'Lait de bois, poivre rose', coeur: 'Santal crémeux, cèdre', fond: 'Résine douce, musc' },
      extraction: 'Entraînement à la vapeur 48 h, copeaux vieillis 6 mois', recolte: 'Arbres de 30 ans, coupe autorisée',
      rendement: '0,70 %', origine: 'Karnataka, Inde · 900 m', price: '94 €', size: 'Extrait 30 ml'
    }
  ];

  function imgUrl(pid) {
    return 'https://images.pexels.com/photos/' + pid + '/pexels-photo-' + pid + '.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg';
  }

  function norm(str) {
    return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  var STORE_KEY = 'verbena-carnet-v1';
  function loadCarnet() {
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function saveCarnet(arr) {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(arr)); } catch (e) { /* private mode */ }
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function cardHTML(e, index) {
    return (
      '<article class="essence-card" data-family="' + e.fkey + '" data-id="' + e.id + '" data-reveal style="--d:' + (index % 3) * 80 + 'ms">' +
        '<div class="flip" tabindex="0" role="button" aria-pressed="false" aria-label="' + esc(e.name) + ' — retourner pour lire la formule">' +
          '<div class="flip-inner">' +
            '<div class="face face-front">' +
              '<figure class="e-fig">' +
                '<img src="' + imgUrl(e.pid) + '" alt="' + esc(e.alt) + '" loading="lazy" width="900" height="1200">' +
                '<span class="e-fam">' + esc(e.family) + '</span>' +
              '</figure>' +
              '<div class="e-body">' +
                '<div class="e-meta"><span class="e-num">N° ' + e.num + '</span><span class="e-orig">' + esc(e.origine) + '</span></div>' +
                '<h2 class="e-name">' + esc(e.name) + '</h2>' +
                '<p class="e-latin">' + esc(e.latin) + '</p>' +
                '<p class="e-desc">' + esc(e.desc) + '</p>' +
                '<span class="e-hint">Voir la formule <span aria-hidden="true">↻</span></span>' +
              '</div>' +
            '</div>' +
            '<div class="face face-back" inert>' +
              '<div class="b-head"><span class="e-num">N° ' + e.num + ' — Formule</span><span class="e-fam">' + esc(e.family) + '</span></div>' +
              '<h3>' + esc(e.name) + '</h3>' +
              '<p class="b-desc">' + esc(e.desc) + '</p>' +
              '<dl class="b-notes">' +
                '<div><dt>Tête</dt><dd>' + esc(e.notes.tete) + '</dd></div>' +
                '<div><dt>Cœur</dt><dd>' + esc(e.notes.coeur) + '</dd></div>' +
                '<div><dt>Fond</dt><dd>' + esc(e.notes.fond) + '</dd></div>' +
              '</dl>' +
              '<ul class="b-specs">' +
                '<li><span>Extraction</span><b>' + esc(e.extraction) + '</b></li>' +
                '<li><span>Récolte</span><b>' + esc(e.recolte) + '</b></li>' +
                '<li><span>Rendement</span><b>' + esc(e.rendement) + '</b></li>' +
                '<li><span>Origine</span><b>' + esc(e.origine) + '</b></li>' +
              '</ul>' +
              '<div class="b-foot">' +
                '<p class="b-price">' + esc(e.size) + '<b>' + esc(e.price) + '</b></p>' +
                '<button type="button" class="btn-carnet" data-carnet="' + e.id + '" aria-pressed="false">Ajouter au carnet</button>' +
              '</div>' +
              '<p class="b-return"><span>Retourner la carte</span><span aria-hidden="true">↺</span></p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function boot() {
    var grid = document.getElementById('essenceGrid');
    if (!grid) return;

    var chips = Array.prototype.slice.call(document.querySelectorAll('[data-ffilter]'));
    var search = document.getElementById('essenceSearch');
    var countEl = document.getElementById('essenceCount');
    var empty = document.getElementById('essenceEmpty');
    var clearBtn = document.getElementById('essenceClear');
    var carnetBadge = document.getElementById('carnetCount');
    var state = { filter: 'all', query: '' };
    var carnet = loadCarnet().filter(function (id) {
      return ESSENCES.some(function (e) { return e.id === id; });
    });

    grid.innerHTML = ESSENCES.map(cardHTML).join('');
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.essence-card'));

    if (window.IntersectionObserver) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -4% 0px' });
      cards.forEach(function (c) { io.observe(c); });
    } else {
      cards.forEach(function (c) { c.classList.add('is-in'); });
    }

    /* ---- Flip ---- */
    function setFlip(card, flipped) {
      var flip = card.querySelector('.flip');
      var front = card.querySelector('.face-front');
      var back = card.querySelector('.face-back');
      card.classList.toggle('is-flipped', flipped);
      flip.setAttribute('aria-pressed', flipped ? 'true' : 'false');
      flip.setAttribute('aria-label', card.querySelector('.e-name').textContent + (flipped ? ' — retourner pour revoir la fiche' : ' — retourner pour lire la formule'));
      if (flipped) { front.setAttribute('inert', ''); back.removeAttribute('inert'); }
      else { front.removeAttribute('inert'); back.setAttribute('inert', ''); }
    }

    /* ---- Carnet ---- */
    function paintCarnet() {
      if (carnetBadge) carnetBadge.textContent = String(carnet.length);
      Array.prototype.forEach.call(grid.querySelectorAll('[data-carnet]'), function (btn) {
        var id = btn.getAttribute('data-carnet');
        var has = carnet.indexOf(id) !== -1;
        btn.setAttribute('aria-pressed', has ? 'true' : 'false');
        btn.textContent = has ? 'Au carnet ✓' : 'Ajouter au carnet';
      });
    }
    function toggleCarnet(id) {
      var idx = carnet.indexOf(id);
      var item = ESSENCES.filter(function (e) { return e.id === id; })[0];
      if (idx === -1) {
        carnet.push(id);
        if (window.Verbena && window.Verbena.toast) window.Verbena.toast(item.name + ' ajoutée au carnet');
      } else {
        carnet.splice(idx, 1);
        if (window.Verbena && window.Verbena.toast) window.Verbena.toast(item.name + ' retirée du carnet');
      }
      saveCarnet(carnet);
      paintCarnet();
    }

    grid.addEventListener('click', function (e) {
      var carnetBtn = e.target.closest('[data-carnet]');
      if (carnetBtn) { toggleCarnet(carnetBtn.getAttribute('data-carnet')); return; }
      var card = e.target.closest('.essence-card');
      if (!card) return;
      var flipped = card.classList.contains('is-flipped');
      if (flipped && e.target.closest('.b-return')) { setFlip(card, false); return; }
      if (flipped || e.target.closest('.face-front')) setFlip(card, !flipped);
    });

    grid.addEventListener('keydown', function (e) {
      var flip = e.target.closest('.flip');
      if (!flip || e.target !== flip) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        var card = flip.closest('.essence-card');
        setFlip(card, !card.classList.contains('is-flipped'));
      } else if (e.key === 'Escape') {
        var c = flip.closest('.essence-card');
        if (c.classList.contains('is-flipped')) { setFlip(c, false); }
      }
    });

    /* ---- Filter + search ---- */
    function haystack(card) {
      var e = ESSENCES.filter(function (x) { return x.id === card.getAttribute('data-id'); })[0];
      if (!e) return '';
      return norm([e.name, e.latin, e.family, e.desc, e.origine, e.notes.tete, e.notes.coeur, e.notes.fond, e.extraction, e.recolte].join(' '));
    }
    var cache = {};
    cards.forEach(function (c) { cache[c.getAttribute('data-id')] = haystack(c); });

    function apply() {
      var q = norm(state.query.trim());
      var visible = 0;
      cards.forEach(function (card) {
        var okFam = state.filter === 'all' || card.getAttribute('data-family') === state.filter;
        var okQ = !q || cache[card.getAttribute('data-id')].indexOf(q) !== -1;
        var show = okFam && okQ;
        card.hidden = !show;
        if (show) {
          visible++;
          card.classList.add('is-in');
        } else if (card.classList.contains('is-flipped')) {
          setFlip(card, false);
        }
      });
      if (countEl) countEl.innerHTML = '<b>' + visible + '</b> ' + (visible > 1 ? 'essences' : 'essence') + ' sur ' + cards.length;
      if (empty) empty.hidden = visible !== 0;
      grid.style.display = visible === 0 ? 'none' : '';
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.filter = chip.getAttribute('data-ffilter');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
        apply();
      });
    });
    if (search) {
      search.addEventListener('input', function () {
        state.query = search.value;
        apply();
      });
      search.addEventListener('search', function () {
        state.query = search.value;
        apply();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        state.query = '';
        state.filter = 'all';
        if (search) search.value = '';
        chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-ffilter') === 'all' ? 'true' : 'false'); });
        apply();
        if (search) search.focus();
      });
    }

    paintCarnet();
    apply();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
