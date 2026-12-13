/* ==========================================================================
   Soren Sailworks — rigs.js
   Cutout catalogue: chips + range filters, paging, skeleton, empty state,
   modal / bottom sheet detail.
   ========================================================================== */
(function () {
  "use strict";
  var A = window.SorenArt;
  var S = window.Soren;

  var ITEMS = [
    {
      code: "SW-101", name: "Twin-skin mainsail panel", cat: "wing", kind: "wing-panel",
      mass: 24, load: 38, material: "2 × 200 gsm aramid / carbon", finish: "Silicone coat, 3 mm seam",
      note: "Two skins laminated over the same batten set, then joined along the leech with a 3 mm seam. The panel carries the leech load, so the leech tape runs continuous from head to clew."
    },
    {
      code: "SW-102", name: "Solid wing leading element", cat: "wing", kind: "wing-element",
      mass: 41, load: 74, material: "Pre-preg IM7 / 3K weave", finish: "Matte clear, UV topcoat",
      note: "The forward element of the two-element solid wing. Nose radius 90 mm at the head, 140 mm at the foot. Built on a female tool and cured at 6 bar."
    },
    {
      code: "SW-103", name: "Camber flap, trailing", cat: "wing", kind: "camber-flap",
      mass: 3.4, load: 9, material: "Carbon / titanium hinge", finish: "Anodised hinge barrels",
      note: "Trailing flap with four hinges and a gap that sets from 3 to 11 mm on the traveller. Gap is adjusted with a single turnbuckle per hinge."
    },
    {
      code: "SW-104", name: "Batten car, 11-off set", cat: "wing", kind: "batten-car",
      mass: 0.6, load: 18, material: "7075-T6 aluminium", finish: "Hard anodised, 20 µm",
      note: "Batten car running on the aft face of the spar. The set of eleven is matched to the batten taper so no car takes more than 18 kN."
    },
    {
      code: "SW-105", name: "Luff car, mast track", cat: "wing", kind: "luff-car",
      mass: 1.2, load: 22, material: "Grade 5 titanium", finish: "Bead blasted",
      note: "Sliding luff car with a sacrificial nylon shoe. The car releases under 4 kN of sideways load so a jammed sail comes down without cutting anything."
    },
    {
      code: "SW-201", name: "Carbon wing mast spar", cat: "spar", kind: "mast-spar",
      mass: 412, load: 96, material: "IM7 carbon, 24 sections", finish: "2K matte clear",
      note: "24-section tapered spar, 41.8 m. The forward third is unidirectional for bending; the aft groove carries the luff cars. Splice joint at 60% height on the two-piece version."
    },
    {
      code: "SW-202", name: "Titanium boom, grade 5", cat: "spar", kind: "boom",
      mass: 38, load: 44, material: "Ti-6Al-4V, 2.0 mm wall", finish: "Brushed, orange collar",
      note: "5.6 m boom, welded end fittings, no rivets in the tube. The outboard end takes the mainsheet block and the clew strap on separate eyes."
    },
    {
      code: "SW-203", name: "Swept spreader pair", cat: "spar", kind: "spreaders",
      mass: 2.8, load: 30, material: "Carbon, 8° sweep", finish: "Matte clear",
      note: "Pair of swept spreaders with titanium tips. The 8° sweep keeps the cap shroud inside the wing's lee when the spar rotates."
    },
    {
      code: "SW-204", name: "Gooseneck knuckle", cat: "spar", kind: "gooseneck",
      mass: 4.1, load: 26, material: "Duplex stainless / carbon", finish: "Passivated",
      note: "Knuckle joint that lets the boom rotate 24° either side of centre. Two rows of needle bearings, greased at every service."
    },
    {
      code: "SW-205", name: "Masthead optic sensor", cat: "spar", kind: "masthead",
      mass: 0.7, load: 1.4, material: "Anodised housing / glass", finish: "IP67, salt-spray tested",
      note: "Wind-vane sensor at the masthead: two apertures, one lens, a 200 Hz sample rate. It reads apparent angle and sends it down the spar on the same cable as the vane."
    },
    {
      code: "SW-301", name: "Hydraulic traveller car", cat: "hydraulic", kind: "traveller",
      mass: 11, load: 62, material: "7075 body / acetal rollers", finish: "Hard anodised",
      note: "Traveller car on a 3.2 m track, two rollers per side, 90 mm of travel either way from centre. The car takes the sheet load and hands it to the deck."
    },
    {
      code: "SW-302", name: "Ram cylinder, 90 mm", cat: "hydraulic", kind: "ram",
      mass: 14, load: 88, material: "Aluminium barrel / chrome rod", finish: "Anodised, 210 bar rated",
      note: "90 mm bore ram, 210 bar working pressure, tested to 315. Rod end is a spherical bearing so the ram tolerates 2° of misalignment under load."
    },
    {
      code: "SW-303", name: "Cunningham ram, 40 mm", cat: "hydraulic", kind: "cunningham",
      mass: 3.2, load: 21, material: "Aluminium / stainless", finish: "Anodised",
      note: "Short ram for cunningham tension, mounted inside the gooseneck. Travel 60 mm, 160 bar, with a manual lock-out for when the pump is down."
    },
    {
      code: "SW-304", name: "Three-speed winch", cat: "deck", kind: "winch",
      mass: 7.8, load: 24, material: "Anodised aluminium drum", finish: "Hard anodised, black",
      note: "Three-speed self-tailing winch for the mainsheet. Drum grips 8–14 mm line without a second wrap; the top plate comes off with four bolts."
    },
    {
      code: "SW-305", name: "Deck track &amp; car", cat: "deck", kind: "deck-track",
      mass: 6.4, load: 34, material: "Aluminium track / acetal car", finish: "Hard anodised",
      note: "3.2 m deck track, drilled at 100 mm centres, with a car that releases without tools. Fitted with butyl gaskets so the core stays dry."
    },
    {
      code: "SW-306", name: "Canting foil trunk", cat: "deck", kind: "foil-cant",
      mass: 92, load: 58, material: "Carbon / duplex bearing", finish: "Epoxy barrier coat",
      note: "Trunk and bearing housing for the canting foil. The arm swings 22° either side; the bearing is a duplex pair so the foil can be dropped without a crane."
    }
  ];

  var CATS = { wing: "Wing", spar: "Spar", hydraulic: "Hydraulic", deck: "Deck" };
  var PER = 8;

  var state = { cat: "all", load: 0, mass: 450, page: 1, loading: true, visible: ITEMS.slice() };

  var partsEl = document.getElementById("parts");
  var emptyEl = document.getElementById("empty");
  var countEl = document.querySelector("[data-count]");
  var rangeEl = document.querySelector("[data-range]");
  var pagerNums = document.getElementById("pagerNums");
  var prevBtn = document.querySelector("[data-prev]");
  var nextBtn = document.querySelector("[data-next]");
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-cat]"));
  var loadInput = document.getElementById("fLoad");
  var massInput = document.getElementById("fMass");
  var loadOut = document.querySelector('[data-out="load"]');
  var massOut = document.querySelector('[data-out="mass"]');
  var artCache = {};

  function art(item) {
    if (!artCache[item.kind]) {
      artCache[item.kind] = A.partSVG(item.kind, { alt: item.name + ", cutout" });
    }
    return artCache[item.kind];
  }

  /* ------------------------------------------------------------- render */
  function apply() {
    state.visible = ITEMS.filter(function (it) {
      if (state.cat !== "all" && it.cat !== state.cat) return false;
      if (it.load < state.load) return false;
      if (it.mass > state.mass) return false;
      return true;
    });
    var pages = Math.max(1, Math.ceil(state.visible.length / PER));
    if (state.page > pages) state.page = pages;
  }

  function renderSkeleton() {
    var html = "";
    for (var i = 0; i < PER; i++) {
      html += '<li class="skn" aria-hidden="true">' +
        '<div class="sk skn__art"></div>' +
        '<div class="sk skn__line w60"></div>' +
        '<div class="sk skn__line w80"></div>' +
        '<div class="sk skn__line w40"></div></li>';
    }
    partsEl.innerHTML = html;
    pagerNums.innerHTML = "";
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    countEl.textContent = "Loading";
    rangeEl.textContent = "···";
  }

  function render() {
    apply();
    var total = state.visible.length;
    var start = (state.page - 1) * PER;
    var slice = state.visible.slice(start, start + PER);

    if (!total) {
      partsEl.innerHTML = "";
      partsEl.hidden = true;
      emptyEl.hidden = false;
      countEl.textContent = "0 of 16";
      rangeEl.textContent = "none";
      pagerNums.innerHTML = "";
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      return;
    }
    emptyEl.hidden = true;
    partsEl.hidden = false;

    partsEl.innerHTML = slice.map(function (it, i) {
      var idx = ITEMS.indexOf(it);
      return '<li class="part" id="' + it.code.toLowerCase() + '" style="animation-delay:' + (i * 35) + 'ms">' +
        '<button class="part__btn" type="button" data-open="' + idx + '" aria-label="Inspect ' + it.name.replace(/&amp;/g, "and") + '">' +
        '<span class="part__open" aria-hidden="true">↗</span>' +
        '<span class="part__art">' + art(it) + "</span>" +
        '<span class="part__meta"><span class="part__code mono">' + it.code + "</span>" +
        '<span class="part__tag">' + CATS[it.cat] + "</span></span>" +
        '<span class="part__name">' + it.name + "</span>" +
        '<span class="part__specs">' +
        "<span>" + it.mass + " kg</span>" +
        "<span><b>" + it.load + "</b> kN</span>" +
        "</span>" +
        "</button></li>";
    }).join("");

    countEl.textContent = total + " of 16";
    rangeEl.textContent =
      String(start + 1).padStart(2, "0") + "–" + String(start + slice.length).padStart(2, "0") + " of " + total;

    var pages = Math.ceil(total / PER);
    var nums = "";
    for (var pg = 1; pg <= pages; pg++) {
      nums += '<button class="pager__num" type="button" data-page="' + pg + '"' +
        (pg === state.page ? ' aria-current="page"' : "") + ">" + String(pg).padStart(2, "0") + "</button>";
    }
    pagerNums.innerHTML = nums;
    prevBtn.disabled = state.page <= 1;
    nextBtn.disabled = state.page >= pages;

    Array.prototype.forEach.call(partsEl.querySelectorAll("[data-open]"), function (b) {
      b.addEventListener("click", function () { openModal(Number(b.getAttribute("data-open")), b); });
    });
    Array.prototype.forEach.call(pagerNums.querySelectorAll("[data-page]"), function (b) {
      b.addEventListener("click", function () {
        state.page = Number(b.getAttribute("data-page"));
        render();
        partsEl.scrollIntoView({ block: "start", behavior: S.reduceMotion() ? "auto" : "smooth" });
        S.clank(0.35);
      });
    });
  }

  /* ------------------------------------------------------------- filters */
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      state.cat = chip.getAttribute("data-cat");
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
      state.page = 1;
      render();
    });
  });

  function syncSliders() {
    state.load = Number(loadInput.value);
    state.mass = Number(massInput.value);
    loadOut.textContent = String(state.load);
    massOut.textContent = String(state.mass);
  }
  loadInput.addEventListener("input", function () { syncSliders(); state.page = 1; render(); });
  massInput.addEventListener("input", function () { syncSliders(); state.page = 1; render(); });

  Array.prototype.forEach.call(document.querySelectorAll("[data-reset]"), function (btn) {
    btn.addEventListener("click", function () {
      state.cat = "all";
      state.load = 0;
      state.mass = 450;
      state.page = 1;
      loadInput.value = "0";
      massInput.value = "450";
      syncSliders();
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-cat") === "all" ? "true" : "false"); });
      render();
      S.toast("Filters cleared", "All sixteen cutouts are back on the table.", "ok");
    });
  });

  prevBtn.addEventListener("click", function () {
    if (state.page > 1) { state.page -= 1; render(); }
  });
  nextBtn.addEventListener("click", function () {
    var pages = Math.ceil(state.visible.length / PER);
    if (state.page < pages) { state.page += 1; render(); }
  });

  /* --------------------------------------------------------------- modal */
  var modal = document.getElementById("modal");
  var mTitle = document.getElementById("mTitle");
  var mCode = document.getElementById("mCode");
  var mCat = document.getElementById("mCat");
  var mNote = document.getElementById("mNote");
  var mSpecs = document.getElementById("mSpecs");
  var mArt = document.getElementById("mArt");
  var mAdd = document.getElementById("mAdd");
  var trigger = null;
  var openIdx = -1;

  function openModal(i, btn) {
    var it = ITEMS[i];
    openIdx = i;
    trigger = btn || null;
    mCode.textContent = it.code + " · rev. C";
    mTitle.textContent = it.name.replace(/&amp;/g, "&");
    mCat.textContent = CATS[it.cat];
    mNote.textContent = it.note;
    mArt.innerHTML = art(it);
    var fine = document.getElementById("mFine");
    if (fine) fine.textContent = "Drawn at 1:8 · shop drawing " + it.code + " rev. C · laminated in Lorient";
    mSpecs.innerHTML =
      "<div><dt>Mass</dt><dd>" + it.mass + " kg</dd></div>" +
      "<div><dt>Rated load</dt><dd>" + it.load + " kN</dd></div>" +
      "<div><dt>Material</dt><dd>" + it.material + "</dd></div>" +
      "<div><dt>Finish</dt><dd>" + it.finish + "</dd></div>";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    var x = modal.querySelector(".modal__x");
    setTimeout(function () { if (x) x.focus({ preventScroll: true }); }, 40);
  }
  function closeModal() {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    if (trigger && trigger.focus) trigger.focus({ preventScroll: true });
  }
  Array.prototype.forEach.call(modal.querySelectorAll("[data-close]"), function (b) {
    b.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });
  mAdd.addEventListener("click", function () {
    if (openIdx < 0) return;
    var it = ITEMS[openIdx];
    S.toast("Added to the rig brief", it.code + " " + it.name.replace(/&amp;/g, "&") + " is queued. The loft sees it when you send the brief.", "ok");
    mAdd.querySelector("span").textContent = "Added";
    setTimeout(function () {
      var sp = mAdd.querySelector("span");
      if (sp) sp.textContent = "Add to the rig brief";
    }, 2400);
  });

  /* ---------------------------------------------------------------- start */
  syncSliders();
  renderSkeleton();
  setTimeout(function () {
    state.loading = false;
    render();
    if (location.hash) {
      var code = location.hash.slice(1).toLowerCase();
      var at = ITEMS.findIndex(function (it) { return it.code.toLowerCase() === code; });
      if (at >= 0) {
        state.page = Math.floor(at / PER) + 1;
        render();
        var el = document.getElementById(code);
        if (el) el.scrollIntoView({ block: "center", behavior: "auto" });
      }
    }
  }, 620);
})();
