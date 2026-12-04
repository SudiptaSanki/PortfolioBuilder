/* Understorey — interactions.
   No audio anywhere: planting design is not a sound trade, and the
   stub's hover chime failed the programme's sound need-test. */
(function () {
  "use strict";

  /* ---------- mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- brief builder (index) ---------- */
  var form = document.getElementById("brief-form");
  if (form) {
    var LIGHT = {
      south: {
        title: "Bright-light scheme",
        verdict: "South-facing glass is the easiest brief in the trade: almost everything on the schedule will live here, including the statement species. The design work is managing summer heat and glare, not coaxing survival.",
        species: "Ficus elastica, Strelitzia nicolai, Monstera deliciosa, Beaucarnea recurvata, Kentia palm in the mid-ground",
        perPlant: [95, 150]
      },
      eastwest: {
        title: "Bright-indirect scheme",
        verdict: "The most versatile light: bright enough for the sculptural species, gentle enough for foliage. Most well-run office and restaurant schemes in our register sit in east or west light.",
        species: "Monstera deliciosa, Howea forsteriana (kentia), Philodendron, Spathiphyllum, Epipremnum aureum trailing high",
        perPlant: [90, 140]
      },
      north: {
        title: "Low-light scheme",
        verdict: "North light is a discipline, not a disaster — but the species list is short and honest. No fiddle-leaf figs, no monsteras pretending. The scheme below uses the low-light palette, with rotation to a bright bench built into the care plan.",
        species: "Aspidistra elatior, Zamioculcas zamiifolia, Aglaonema, Dracaena trifasciata, Spathiphyllum in the brighter spots",
        perPlant: [85, 130]
      },
      none: {
        title: "Windowless room — read this first",
        verdict: "No living plant survives a windowless room on goodwill. Two honest routes: lit planters with full-spectrum lamps on timers (below), or preserved planting, which is real foliage that is no longer alive and needs nothing. We will happily quote for either — and will not quote for unlit living plants here.",
        species: "In lit planters: Zamioculcas, Dracaena trifasciata, Spathiphyllum. Unlit: preserved moss & foliage, specified as preserved",
        perPlant: [150, 210]
      }
    };
    var SIZE = {
      small:  { label: "one room",        plants: [8, 14],   design: 450 },
      medium: { label: "an open floor",   plants: [30, 55],  design: 750 },
      large:  { label: "a building zone", plants: [90, 160], design: 1200 }
    };
    var CARE = {
      self:    { line: "£0 — written schedule & training visit included in install", note: "You water to the schedule we leave; a training walk-round is part of every installation." },
      monthly: { line: "from £95 / visit, monthly", note: "You water; we feed, prune, rotate and report monthly." },
      full:    { line: "from £165 / month, fortnightly", note: "Everything is ours — including free replacement of any plant that fails in its first 12 months." }
    };

    function money(n) { return "£" + n.toLocaleString("en-GB"); }

    function render() {
      var light = form.querySelector('input[name="light"]:checked').value;
      var size = form.querySelector('input[name="size"]:checked').value;
      var care = form.querySelector('input[name="care"]:checked').value;
      var L = LIGHT[light], S = SIZE[size], C = CARE[care];

      document.getElementById("brief-title").textContent = L.title + ", " + S.label;
      document.getElementById("brief-verdict").textContent = L.verdict;
      document.getElementById("brief-species").textContent = L.species;

      var lo = S.plants[0] * L.perPlant[0];
      var hi = S.plants[1] * L.perPlant[1];
      var lines = [
        ["Plants (positions)", S.plants[0] + "–" + S.plants[1]],
        ["Design & planting plan", "from " + money(S.design)],
        ["Installation (plants, planters, labour)", money(lo) + " – " + money(hi)],
        ["Indicative total, year one*", money(S.design + lo) + " – " + money(S.design + hi)]
      ];
      var careLabel = care === "self" ? "Care — you water" : care === "monthly" ? "Care — monthly visits" : "Care — full care";
      document.getElementById("brief-lines").innerHTML = lines.map(function (r) {
        return "<li><span>" + r[0] + "</span><span>" + r[1] + "</span></li>";
      }).join("") + '<li class="wrap"><span>' + careLabel + '</span><span>' + C.line + "</span></li>";

      var warnings = [];
      if (light === "none") {
        warnings.push("The plant counts and prices above assume lit planters with lamps on timers — the only way living plants work without windows. An unlit living scheme is not something we will sell you.");
      }
      if (size === "large" && care === "self") {
        warnings.push("Schemes of 90+ plants almost never survive on goodwill watering — the register's large schemes are all on at least monthly visits. Budget for monthly care, or split the scheme into zones and phase it.");
      }
      if (light === "north" && care === "self") {
        warnings.push("Low-light schemes live or die by rotation: a few planters on castors, swapped to a bright spot monthly. The plan includes the rotation — it only works if someone owns it.");
      }
      document.getElementById("brief-warnings").innerHTML = warnings.map(function (w) {
        return '<p class="brief-warn">' + w + "</p>";
      }).join("");

      var send = document.getElementById("brief-send");
      send.href = "contact.html?light=" + light + "&size=" + size + "&care=" + care;
    }

    form.addEventListener("change", render);
    render();
  }

  /* ---------- contact form ---------- */
  var enquiry = document.getElementById("enquiry-form");
  if (enquiry) {
    var LIGHT_LABEL = {
      south: "south-facing, bright",
      eastwest: "east or west-facing, bright indirect",
      north: "north-facing / low light",
      none: "a windowless space"
    };
    var SIZE_LABEL = { small: "one room (under 20 m²)", medium: "an open floor (20–80 m²)", large: "a building zone (80 m²+)" };
    var CARE_LABEL = { self: "you'll water to a schedule", monthly: "monthly technician visits", full: "full care, fortnightly" };

    /* carry-through from the brief builder */
    var params = new URLSearchParams(window.location.search);
    var chip = document.getElementById("brief-chip");
    if (params.has("light") && LIGHT_LABEL[params.get("light")]) {
      var lightSel = document.getElementById("f-light");
      if (lightSel) lightSel.value = params.get("light");
      var bits = ["Light: " + LIGHT_LABEL[params.get("light")]];
      if (SIZE_LABEL[params.get("size")]) bits.push("Space: " + SIZE_LABEL[params.get("size")]);
      if (CARE_LABEL[params.get("care")]) bits.push("Care: " + CARE_LABEL[params.get("care")]);
      chip.innerHTML = "<b>From your brief builder draft</b>" + bits.join(" · ") +
        ". We've pre-filled the light below — mention anything else in your message and we'll work from this scope.";
      chip.classList.add("show");
    }

    function setErr(input, errId, bad) {
      input.setAttribute("aria-invalid", bad ? "true" : "false");
      document.getElementById(errId).classList.toggle("show", bad);
      return !bad;
    }

    enquiry.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = document.getElementById("f-name");
      var email = document.getElementById("f-email");
      var space = document.getElementById("f-space");
      var message = document.getElementById("f-message");
      var ok = true;
      ok = setErr(name, "e-name", name.value.trim().length < 2) && ok;
      ok = setErr(email, "e-email", !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) && ok;
      ok = setErr(space, "e-space", space.value === "") && ok;
      ok = setErr(message, "e-message", message.value.trim().length < 20) && ok;

      var summary = document.getElementById("error-summary");
      if (!ok) {
        summary.textContent = "Four things need attention before this can be sent — they're marked under each field below.";
        summary.classList.add("show");
        summary.focus();
        return;
      }
      summary.classList.remove("show");

      var SPACE_PHRASE = {
        office: "an office planting enquiry",
        hotel: "a hospitality planting enquiry",
        home: "a home planting enquiry",
        healthcare: "a healthcare planting enquiry",
        rescue: "a rescue enquiry about a failing scheme",
        other: "your enquiry"
      };
      var ref = "US-2026-" + Math.floor(1000 + Math.random() * 9000);
      document.getElementById("confirmation-text").textContent =
        "Thank you, " + name.value.trim().split(" ")[0] + " — we've noted " +
        (SPACE_PHRASE[space.value] || "your enquiry") +
        ". If your windows face a particular way, we'll start the assessment from the light, as always.";
      document.getElementById("confirmation-ref").textContent = "Enquiry ref: " + ref;
      enquiry.style.display = "none";
      var conf = document.getElementById("confirmation");
      conf.classList.add("show");
      conf.focus();
    });

    var again = document.getElementById("send-another");
    if (again) {
      again.addEventListener("click", function () {
        document.getElementById("confirmation").classList.remove("show");
        enquiry.reset();
        enquiry.style.display = "";
        document.getElementById("f-name").focus();
      });
    }
  }
})();
