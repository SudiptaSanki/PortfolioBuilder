/* Solenne Atelier. Shared behaviour: header, menu, reveal, spec drawer,
   light study, notes, project filter. No dependencies. */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------ spec data */
  var PROJECTS = {
    "maison-verrier": {
      name: "Maison Verrier",
      line: "Lyon, 2e · Apartment · 186 m² · Completed 2024",
      tab: "materials",
      materials: [
        { name: "Lime plaster", source: "St-Astier NHL 3.5, mixed on site", finish: "Two coats, burnished, unsealed", note: "Sand from the Saône, a little warmer than the bagged mix. The niche is the same plaster, one coat thinner.", use: "Walls, niche", tone: "#ded4c3", texture: "plaster" },
        { name: "Travertine", source: "Rapolano Terme, Tuscany", finish: "Honed, unfilled, 20 mm", note: "One continuous field through the living room and corridor, cut from a single block order so the veins run on.", use: "Floor, bench", tone: "#cfc0ab", texture: "stone" },
        { name: "Fumed oak", source: "Burgundy, France", finish: "Brushed, oiled with white pigment", note: "Window reveals and the bench base. Fumed rather than stained so the grain darkens from the inside.", use: "Reveals, joinery", tone: "#8a6a49", texture: "wood" },
        { name: "Wool bouclé", source: "Biella, Italy", finish: "Undyed, 640 g/m²", note: "One armchair and a long curtain. Wool because the stone floor makes the room loud without it.", use: "Upholstery, curtains", tone: "#c6b9a4", texture: "cloth" }
      ],
      light: {
        orientation: "East south east",
        glazing: "Three casements, 2.4 m, single glazed",
        temp: "2,700 K at 10:00",
        lux: [["08:00", "180 lx"], ["10:40", "640 lx"], ["13:00", "420 lx"], ["17:30", "90 lx"]],
        fixtures: [["Pendant above bench", "2700 K, 320 lm"], ["Recessed floor wash", "2400 K, 90 lm"], ["None on the walls", "daylight only"]],
        note: "The room is planned around ten minutes of direct sun on the plaster. We kept the reveals deep so it arrives slowly."
      }
    },
    "casa-foscolo": {
      name: "Casa Foscolo",
      line: "Milan, Brera · Apartment · 121 m² · Completed 2025",
      tab: "light",
      materials: [
        { name: "Rough lime plaster", source: "Calce viva, mixed in Milan", finish: "Float finish, left open", note: "Coarser than the rooms below on purpose. The wall takes the light in small shadows instead of reflecting it.", use: "Bedroom walls", tone: "#cdc2b0", texture: "plaster" },
        { name: "Fumed oak", source: "Piedmont", finish: "Brushed, hard wax oil", note: "The bed platform is one plank width, 240 mm, with the frame set back 40 mm so it reads as a floating slab.", use: "Bed, door", tone: "#7d6045", texture: "wood" },
        { name: "Linen", source: "Lombardy", finish: "Stone washed, undyed", note: "Bedding and the one curtain. It is allowed to crease.", use: "Bedding", tone: "#c3b7a5", texture: "cloth" },
        { name: "Travertine", source: "Rapolano Terme", finish: "Honed, 30 mm", note: "A single stool, cut from the offcut of the kitchen counter three floors down.", use: "Stool", tone: "#c9b9a2", texture: "stone" }
      ],
      light: {
        orientation: "West, one slit window",
        glazing: "900 x 2,100 mm, no glazing bars",
        temp: "3,100 K at 16:00",
        lux: [["09:00", "25 lx"], ["13:00", "60 lx"], ["16:00", "480 lx"], ["19:00", "40 lx"]],
        fixtures: [["Wall sconce by the door", "2200 K, 60 lm"], ["Reading light on bed", "2700 K, 250 lm"], ["No ceiling light", "none fitted"]],
        note: "The room is dark for most of the day. That was the reason to take the apartment, and the reason the plaster is rough."
      }
    },
    "table-dombre": {
      name: "Table d'Ombre",
      line: "Milan, Porta Venezia · Private dining room · 84 m² · Completed 2025",
      tab: "materials",
      materials: [
        { name: "Micro cement", source: "Kerakoll, applied by Studio Ferro", finish: "Three coats, waxed", note: "A single grey field with no joints, so the room reads wider than it is.", use: "Floor", tone: "#bdb6aa", texture: "stone" },
        { name: "Lime wash", source: "Ochre pigment, mixed on site", finish: "Two coats, matt", note: "Mixed lighter than the sample by one part pigment. The room needed the extra light in the evening.", use: "Walls, ceiling", tone: "#d6c8ac", texture: "plaster" },
        { name: "Solid oak", source: "Slavonia", finish: "Planed, soap finish", note: "One table, 4.2 m, in two boards with a visible joint. The seam is where the serving happens.", use: "Table, chairs", tone: "#9a774f", texture: "wood" },
        { name: "Stoneware", source: "Albisola, Liguria", finish: "Unglazed outside", note: "Three pendant shades thrown by the same workshop, no two the same height.", use: "Pendants, vessels", tone: "#cbbBA5", texture: "stone" }
      ],
      light: {
        orientation: "South, arched window",
        glazing: "One arch, 2.6 m, with a linen blind",
        temp: "2,900 K at 15:00",
        lux: [["11:00", "510 lx"], ["15:00", "720 lx"], ["18:00", "210 lx"], ["21:00", "80 lx"]],
        fixtures: [["Three stoneware pendants", "2700 K, 400 lm each"], ["Wine wall", "2700 K, 120 lm"], ["Dimmer", "set to 40% after 20:00"]],
        note: "Afternoon light lands on the wall behind the table and not on the table itself. The pendants do the rest."
      }
    },
    "profumeria-nera": {
      name: "Profumeria Nera",
      line: "Milan, Cinque Vie · Shop · 46 m² · Completed 2024",
      tab: "materials",
      materials: [
        { name: "Lime plaster", source: "St-Astier, mixed on site", finish: "Polished, beeswax", note: "The wall is the display: three arched niches cut into 380 mm of masonry and lined in the same plaster.", use: "Walls, niches", tone: "#ddd2be", texture: "plaster" },
        { name: "Travertine", source: "Rapolano Terme", finish: "Honed, 40 mm, monolithic", note: "The counter is one block, 2.8 m, cut with a 20 mm shadow gap at the floor so it appears to float.", use: "Counter, floor", tone: "#c8b8a1", texture: "stone" },
        { name: "Unlacquered brass", source: "Brescia", finish: "Brushed, left to age", note: "Shelves and the counter edge. It will darken where hands go, which is the point of using it in a shop.", use: "Shelves, trim", tone: "#a98a5b", texture: "metal" },
        { name: "Glass", source: "Murano, amber", finish: "Hand blown, unstoppered", note: "Bottles are the only colour in the room. No labels on the front of the shelf.", use: "Bottles", tone: "#8c5a2c", texture: "glass" }
      ],
      light: {
        orientation: "North west, high window",
        glazing: "One window at 2.8 m, no direct sun",
        temp: "2,600 K at 12:00",
        lux: [["10:00", "120 lx"], ["12:00", "260 lx"], ["16:00", "240 lx"], ["19:00", "150 lx"]],
        fixtures: [["Brass picture light", "2400 K, 60 lm"], ["Niche strip", "2700 K, 40 lm per niche"], ["Counter downlight", "3000 K, 180 lm"]],
        note: "North light keeps the amber glass from going orange. The brass light is the only warm source in the room."
      }
    },
    "rue-capucins": {
      name: "Rue des Capucins",
      line: "Lyon, 1er · Studio and archive · 210 m² · On site 2026",
      tab: "materials",
      materials: [
        { name: "Concrete", source: "Existing, cleaned and sealed", finish: "Ground, two coats of silicate", note: "The slab was kept, including the patches from a 1960s repair. They read as a drawing of the building's history.", use: "Floor", tone: "#b8b3a8", texture: "stone" },
        { name: "Pine", source: "Reclaimed from the same building", finish: "Sanded, soap", note: "Shelving and the long work table come from the old roof joists, which had to be replaced anyway.", use: "Shelving, table", tone: "#b08b5e", texture: "wood" },
        { name: "Steel", source: "Lyon, blackened", finish: "Hot rolled, waxed", note: "One stair, one rail, nothing else. Blackened rather than painted so it does not chip at the hand.", use: "Stair, rail", tone: "#4b4741", texture: "metal" },
        { name: "Lime plaster", source: "St-Astier", finish: "One coat, trowelled", note: "Only on the north wall of the archive, where the material samples are kept out of daylight.", use: "Archive wall", tone: "#d9cfbd", texture: "plaster" }
      ],
      light: {
        orientation: "North and east, two rows",
        glazing: "Six industrial frames, 1.9 m",
        temp: "4,000 K at 11:00",
        lux: [["09:00", "320 lx"], ["11:00", "560 lx"], ["14:00", "600 lx"], ["18:00", "140 lx"]],
        fixtures: [["Linear task lights", "4000 K, 900 lm each"], ["Archive spots", "3000 K, 120 lm"], ["Daylight sensors", "on the east row"]],
        note: "The drawing studio faces north and the archive east, so samples are looked at under the same light every morning."
      }
    }
  };

  /* ------------------------------------------------------------ header */
  var body = document.body;
  var header = document.querySelector(".site-header");
  var heroImage = document.querySelector(".hero__media img");

  function setHeaderHeight() {
    if (header) document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
  }
  setHeaderHeight();
  window.addEventListener("resize", setHeaderHeight);

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (body.dataset.header === "over") {
      body.classList.toggle("is-scrolled", y > 40);
    }
    if (!setHeaderHeight._t) {
      setHeaderHeight._t = true;
      requestAnimationFrame(function () {
        setHeaderHeight._t = false;
        setHeaderHeight();
      });
    }
    if (heroImage && !reduced && window.innerWidth > 920) {
      heroImage.style.transform = "translate3d(0," + Math.min(y * 0.12, 90) + "px,0) scale(1.03)";
    }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* -------------------------------------------------------------- menu */
  var menu = document.getElementById("menu-sheet");
  var openBtn = document.querySelector(".menu-toggle");
  if (menu && openBtn) {
    openBtn.addEventListener("click", function () {
      menu.showModal();
      openBtn.setAttribute("aria-expanded", "true");
      body.classList.add("is-locked");
      var first = menu.querySelector("a");
      if (first) first.focus();
    });
    function closeMenu() {
      if (menu.open) menu.close();
    }
    menu.addEventListener("close", function () {
      openBtn.setAttribute("aria-expanded", "false");
      body.classList.remove("is-locked");
    });
    menu.querySelectorAll("[data-close-menu]").forEach(function (b) {
      b.addEventListener("click", closeMenu);
    });
    menu.addEventListener("click", function (e) {
      if (e.target === menu) closeMenu();
    });
  }

  /* ------------------------------------------------------------ reveal */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if (revealItems.length) {
    if (reduced || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (el) { el.classList.add("is-in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      revealItems.forEach(function (el) { io.observe(el); });
    }
  }

  /* --------------------------------------------------------- spec drawer */
  var spec = document.getElementById("spec");
  var lastTrigger = null;

  function swatchStyle(m) {
    return "background-color:" + m.tone + ";";
  }

  function buildSpec(key) {
    var p = PROJECTS[key];
    if (!p || !spec) return;
    var matHtml = p.materials.map(function (m) {
      return '<li class="mat">' +
        '<span class="mat__swatch" style="' + swatchStyle(m) + '" data-texture="' + m.texture + '" aria-hidden="true"></span>' +
        '<div><h3 class="mat__name">' + m.name + '</h3>' +
        '<span class="mat__source">' + m.finish + '</span>' +
        '<p class="mat__note">' + m.note + '</p></div>' +
        '<p class="mat__use">' + m.use + '</p>' +
        '</li>';
    }).join("");

    var luxHtml = p.light.lux.map(function (row) {
      return '<tr><td>' + row[0] + '</td><td>' + row[1] + '</td></tr>';
    }).join("");

    var fixHtml = p.light.fixtures.map(function (row) {
      return '<li><span>' + row[0] + '</span><span>' + row[1] + '</span></li>';
    }).join("");

    spec.querySelector("[data-spec-title]").textContent = p.name;
    spec.querySelector("[data-spec-meta]").textContent = p.line;

    spec.querySelector('[data-panel="materials"]').innerHTML =
      '<ol class="mat-list">' + matHtml + '</ol>' +
      '<p class="spec-note">Samples are kept in the Lyon studio. Ask and we will post them.</p>';

    spec.querySelector('[data-panel="light"]').innerHTML =
      '<dl class="spec-grid">' +
        '<div><dt>Orientation</dt><dd>' + p.light.orientation + '</dd></div>' +
        '<div><dt>Glazing</dt><dd>' + p.light.glazing + '</dd></div>' +
        '<div><dt>Colour temperature</dt><dd>' + p.light.temp + '</dd></div>' +
        '<div><dt>Measured at</dt><dd>Floor, centre of room</dd></div>' +
      '</dl>' +
      '<table class="lux"><caption>Daylight, measured on site</caption><tbody>' + luxHtml + '</tbody></table>' +
      '<p class="spec-sub">Fittings and lamps</p>' +
      '<ul class="fixtures">' + fixHtml + '</ul>' +
      '<p class="spec-note">' + p.light.note + '</p>';

    spec.querySelectorAll("[data-texture]").forEach(function (dot) {
      dot.classList.add("swatch--" + dot.getAttribute("data-texture"));
    });

    selectTab(p.tab || "materials");
  }

  function selectTab(name) {
    if (!spec) return;
    spec.querySelectorAll("[data-tab]").forEach(function (t) {
      var on = t.getAttribute("data-tab") === name;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.setAttribute("tabindex", on ? "0" : "-1");
    });
    spec.querySelectorAll("[data-panel]").forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-panel") !== name;
    });
  }

  function openSpec(key, trigger, tabTarget) {
    if (!spec || !PROJECTS[key]) return;
    lastTrigger = trigger || null;
    buildSpec(key);
    if (tabTarget) selectTab(tabTarget);
    spec.showModal();
    body.classList.add("is-locked");
    spec.querySelector(".spec__panel:not([hidden])").scrollTop = 0;
    var close = spec.querySelector(".spec__close");
    if (close) close.focus();
  }

  if (spec) {
    spec.addEventListener("click", function (e) {
      var tab = e.target.closest("[data-tab]");
      if (tab) { selectTab(tab.getAttribute("data-tab")); return; }
      if (e.target === spec || e.target.closest("[data-close-spec]")) spec.close();
    });

    spec.addEventListener("keydown", function (e) {
      var tabs = Array.prototype.slice.call(spec.querySelectorAll("[data-tab]"));
      var i = tabs.indexOf(document.activeElement);
      if (i > -1 && (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "Home" || e.key === "End")) {
        e.preventDefault();
        var next = e.key === "ArrowRight" ? (i + 1) % tabs.length
          : e.key === "ArrowLeft" ? (i - 1 + tabs.length) % tabs.length
          : e.key === "Home" ? 0 : tabs.length - 1;
        tabs[next].focus();
        selectTab(tabs[next].getAttribute("data-tab"));
      }
    });

    spec.addEventListener("close", function () {
      body.classList.remove("is-locked");
      if (lastTrigger) lastTrigger.focus();
    });
  }

  document.querySelectorAll("[data-spec]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openSpec(btn.getAttribute("data-spec"), btn, btn.getAttribute("data-tab-target"));
    });
  });

  /* --------------------------------------------------------- light study */
  var study = document.querySelector(".study");
  if (study) {
    var captions = {
      "09:00": "At nine the sun clears the building opposite and lands on the far wall, not the floor. The plaster reads warm grey and the room stays cool.",
      "13:00": "At one the light is overhead and the floor takes it. The travertine goes pale and the shadows under the bench almost disappear.",
      "18:30": "At half past six the light comes in low and long. It reaches the back of the room for about twenty minutes, then the room turns to candlelight."
    };
    var btns = study.querySelectorAll("[data-time]");
    var caption = study.querySelector("[data-study-caption]");
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var time = btn.getAttribute("data-time");
        btns.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        study.querySelectorAll("[data-ray]").forEach(function (g) {
          g.classList.toggle("is-on", g.getAttribute("data-ray") === time);
        });
        study.querySelectorAll("[data-patch]").forEach(function (g) {
          g.classList.toggle("is-on", g.getAttribute("data-patch") === time);
        });
        if (caption) caption.textContent = captions[time] || "";
      });
    });
  }

  /* -------------------------------------------------------------- notes */
  document.querySelectorAll(".note").forEach(function (note) {
    var head = note.querySelector(".note__head");
    var bodyEl = note.querySelector(".note__body");
    if (!head || !bodyEl) return;
    head.addEventListener("click", function () {
      var open = note.classList.toggle("is-open");
      head.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* ------------------------------------------------------------- filter */
  var chips = document.querySelectorAll("[data-filter]");
  var cards = Array.prototype.slice.call(document.querySelectorAll("[data-type]"));
  var countEls = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
  var emptyEl = document.querySelector(".empty-state");

  function applyFilter(value) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = value === "all" || card.getAttribute("data-type") === value;
      card.hidden = !match;
      if (match) shown += 1;
    });
    countEls.forEach(function (el) {
      el.innerHTML = "<b>" + shown + "</b> " + (shown === 1 ? "space" : "spaces");
    });
    if (emptyEl) emptyEl.classList.toggle("is-on", shown === 0);
    chips.forEach(function (c) {
      c.setAttribute("aria-pressed", c.getAttribute("data-filter") === value ? "true" : "false");
    });
  }

  if (chips.length && cards.length) {
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        applyFilter(chip.getAttribute("data-filter"));
      });
    });
    applyFilter("all");
  }

  /* ------------------------------------------------------------ ready flag */
  window.__solenne = {
    openSpec: openSpec,
    closeSpec: function () { if (spec && spec.open) spec.close(); },
    filter: applyFilter,
    projects: PROJECTS
  };

  function ready() { window.__solenneReady = true; }
  if (document.readyState === "complete") ready();
  else window.addEventListener("load", ready);
})();
