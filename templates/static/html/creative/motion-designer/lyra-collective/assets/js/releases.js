/* Lyra Collective: release filters and the reel player dialog. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var REELS = {
    "aperture": {
      title: "Aperture",
      client: "Halo Pictures",
      cat: "Title",
      year: "2026",
      dur: "1:48",
      img: "assets/img/hero-frame.jpg",
      notes: [
        "Main titles for a feature about a photographer who loses the ability to recognise faces. The sequence builds a portrait out of type, one letter at a time, then lets it fall apart when the score drops.",
        "Shot as a practical light study first, then rebuilt in 3D so every frame could be timed to the music rather than the other way round."
      ],
      credits: { Direction: "Ines Varela", Type: "Mara Oduya", Sound: "Owen Park", Format: "ProRes 4444 XQ, 2.39:1" },
      tags: ["Main titles", "Type build", "Original score"]
    },
    "ferrous-12": {
      title: "Ferrous 12",
      client: "Ferrous Records",
      cat: "Ident",
      year: "2026",
      dur: "0:24",
      img: "assets/img/reel-01.jpg",
      notes: [
        "A channel ident for a label that presses its own vinyl. The mark is struck once, rings for four frames, and hands over to the release artwork.",
        "Ten versions ship with the package so each show can open on a different cut of the same strike."
      ],
      credits: { Direction: "Ines Varela", Type: "Studio", Sound: "Owen Park", Format: "ProRes 422 HQ, 1:1 and 16:9" },
      tags: ["Ident", "10 versions", "Sound design"]
    },
    "small-hours": {
      title: "Small Hours",
      client: "Museum of Small Hours",
      cat: "Motion",
      year: "2025",
      dur: "6:00",
      img: "assets/img/reel-03.jpg",
      notes: [
        "A six minute loop for the museum's night gallery, projected on a nine metre wall. Visitors walk in front of it, so nothing in the frame moves faster than a slow breath.",
        "Colour was mixed against the room's own lighting at 02:00, which is the only hour the gallery is empty."
      ],
      credits: { Direction: "Tomas Renn", Type: "Studio", Sound: "Owen Park", Format: "HAP Q, 5.4:1 wall mapping" },
      tags: ["Gallery loop", "Site specific", "Spatial mix"]
    },
    "nordlys": {
      title: "Nordlys 2025",
      client: "Nordlys Festival",
      cat: "Motion",
      year: "2025",
      dur: "12:00",
      img: "assets/img/reel-02.jpg",
      notes: [
        "Stage visuals for the festival's main room: six songs, one continuous system, driven live from the desk on the night.",
        "The system takes audio in and gives shapes out, so the visuals follow the band instead of running beside them."
      ],
      credits: { Direction: "Ines Varela", Type: "Studio", Sound: "Lyra audio team", Format: "Resolume, 3 x 4K outputs" },
      tags: ["Live visuals", "Audio reactive", "Touring"]
    },
    "palais": {
      title: "Palais de Verre",
      client: "Atelier Verre",
      cat: "Title",
      year: "2025",
      dur: "2:12",
      img: "assets/img/hero-frame.jpg",
      notes: [
        "Main and end titles for a documentary about a glasshouse that outlived the family that built it. The type is cut from the building's own shadow lines.",
        "We kept the crawl in one weight and one size so the last minute of the film stays quiet."
      ],
      credits: { Direction: "Tomas Renn", Type: "Mara Oduya", Sound: "Owen Park", Format: "ProRes 4444 XQ, 1.85:1" },
      tags: ["Main titles", "Documentary", "Crawl"]
    },
    "orbit-oat": {
      title: "Orbit & Oat",
      client: "Orbit & Oat",
      cat: "Audio",
      year: "2025",
      dur: "0:18",
      img: "assets/img/reel-02.jpg",
      notes: [
        "A sonic signature for a small breakfast brand: four notes, a spoon on ceramic, and a room that sounds like a kitchen at 7am.",
        "The logo sound, the app confirmation, and the hold music all come from the same four notes at different speeds."
      ],
      credits: { Direction: "Owen Park", Type: "Studio", Sound: "Owen Park", Format: "48 kHz / 24-bit, stems and mix" },
      tags: ["Sonic branding", "Logo sound", "System"]
    },
    "tide-logic": {
      title: "Tide Logic",
      client: "Harbour Commission",
      cat: "Audio",
      year: "2024",
      dur: "8:00",
      img: "assets/img/reel-03.jpg",
      notes: [
        "An eight channel installation under a pier. Eight speakers, one per pier timber, each playing the same recording at a slightly different delay.",
        "Standing in the middle, you hear the tide arrive from the sea side first."
      ],
      credits: { Direction: "Owen Park", Type: "Studio", Sound: "Owen Park", Format: "8 channel, 48 kHz / 24-bit" },
      tags: ["Installation", "8 channel", "Field recording"]
    },
    "kite-season": {
      title: "Kite Season",
      client: "Lantern Radio",
      cat: "Title",
      year: "2024",
      dur: "3:05",
      img: "assets/img/reel-01.jpg",
      notes: [
        "Titles for a six part series about a coastal town. Each episode opens on a different weather day, and the type takes the colour of that sky.",
        "The end crawl carries the crew's own handwriting, scanned and cleaned up just enough to stay legible at broadcast size."
      ],
      credits: { Direction: "Ines Varela", Type: "Mara Oduya", Sound: "Owen Park", Format: "ProRes 422 HQ, 16:9" },
      tags: ["Series titles", "Six variants", "Broadcast"]
    },
    "mono-4": {
      title: "Mono No. 4",
      client: "Studio Mono",
      cat: "Motion",
      year: "2024",
      dur: "0:45",
      img: "assets/img/reel-01.jpg",
      notes: [
        "A broadcast package for a late night music show. Lower thirds, wipes, and a five second bumper, all built on one grid.",
        "The package had to survive being cut by editors who had never seen the style guide, so every element works on its own."
      ],
      credits: { Direction: "Tomas Renn", Type: "Studio", Sound: "Owen Park", Format: "ProRes 422 HQ, 1920x1080" },
      tags: ["Broadcast", "Lower thirds", "Bumpers"]
    },
    "verre-atmos": {
      title: "Verre, Atmos mix",
      client: "Atelier Verre",
      cat: "Audio",
      year: "2024",
      dur: "4:20",
      img: "assets/img/reel-02.jpg",
      notes: [
        "A 7.1.4 mix for the Palais de Verre trailer, built from the same field recordings used in the film.",
        "The glasshouse sits in the height channels. When the roof breaks in the last shot, the sound comes from above the audience."
      ],
      credits: { Direction: "Owen Park", Type: "Studio", Sound: "Owen Park", Format: "Dolby Atmos 7.1.4" },
      tags: ["Atmos", "Trailer", "Height channels"]
    },
    "lantern-ident": {
      title: "Lantern Radio ident",
      client: "Lantern Radio",
      cat: "Ident",
      year: "2023",
      dur: "0:12",
      img: "assets/img/reel-03.jpg",
      notes: [
        "A twelve second ident that had to work on television, on a phone screen, and as a still for the press kit.",
        "The lamp swings once. Everything else is timing."
      ],
      credits: { Direction: "Tomas Renn", Type: "Studio", Sound: "Owen Park", Format: "ProRes 422 HQ, 1:1 / 16:9 / 9:16" },
      tags: ["Ident", "Three ratios", "Press stills"]
    },
    "long-room": {
      title: "The Long Room",
      client: "Halo Pictures",
      cat: "Title",
      year: "2023",
      dur: "1:36",
      img: "assets/img/hero-frame.jpg",
      notes: [
        "A title suite for a short film set in a single corridor. The titles are the only thing in the film that moves forward.",
        "We built the sequence at 25 frames per second to match the film's older camera, then held every cut for at least nine frames."
      ],
      credits: { Direction: "Ines Varela", Type: "Mara Oduya", Sound: "Owen Park", Format: "ProRes 4444, 1.66:1" },
      tags: ["Title suite", "Short film", "25 fps"]
    }
  };

  var grid = document.querySelector(".reel-grid");
  var cards = Array.prototype.slice.call(document.querySelectorAll(".reel-card"));
  var filterBar = document.querySelector(".filters");
  var countEl = document.querySelector(".filter-count");
  var emptyState = document.querySelector(".empty-state");
  var total = cards.length;

  /* ---------- filters ---------- */
  function visibleCards() {
    return cards.filter(function (card) { return !card.classList.contains("is-hidden"); });
  }

  function applyFilter(value) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = value === "all" || card.getAttribute("data-cat") === value;
      card.classList.toggle("is-hidden", !match);
      if (match) shown += 1;
    });
    if (countEl) {
      countEl.innerHTML = "Showing <b>" + shown + "</b> of " + total + " reels";
    }
    if (emptyState) emptyState.hidden = shown !== 0;
    if (grid) grid.setAttribute("data-filter", value);
  }

  if (filterBar) {
    filterBar.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBar.querySelectorAll("[data-filter]").forEach(function (other) {
          other.setAttribute("aria-pressed", other === btn ? "true" : "false");
        });
        applyFilter(btn.getAttribute("data-filter"));
      });
    });
  }

  /* ---------- player ---------- */
  var dialog = document.getElementById("reel-dialog");
  if (!dialog) return;

  var stage = dialog.querySelector(".player-stage");
  var canvas = dialog.querySelector(".player-canvas");
  var ctx = canvas.getContext("2d");
  var titleEl = dialog.querySelector("[data-d-title]");
  var clientEl = dialog.querySelector("[data-d-client]");
  var catEl = dialog.querySelector("[data-d-cat]");
  var yearEl = dialog.querySelector("[data-d-year]");
  var notesEl = dialog.querySelector("[data-d-notes]");
  var creditsEl = dialog.querySelector("[data-d-credits]");
  var tagsEl = dialog.querySelector("[data-d-tags]");
  var indexEl = dialog.querySelector("[data-d-index]");
  var poster = dialog.querySelector(".player-poster");
  var playBtn = dialog.querySelector(".play-toggle");
  var scrub = dialog.querySelector(".scrub-range");
  var fill = dialog.querySelector(".scrub-fill");
  var head = dialog.querySelector(".scrub-head");
  var readEl = dialog.querySelector(".time-read");
  var codeEl = dialog.querySelector("[data-d-timecode]");
  var durEl = dialog.querySelector("[data-d-duration]");
  var closeBtn = dialog.querySelector(".dialog-close");
  var prevBtn = dialog.querySelector("[data-prev]");
  var nextBtn = dialog.querySelector("[data-next]");

  var current = null;
  var currentKey = null;
  var lastTrigger = null;
  var duration = 0;
  var position = 0;
  var playing = false;
  var lastTs = 0;
  var rafId = null;

  function parseDuration(text) {
    var parts = String(text).split(":").map(Number);
    return (parts[0] || 0) * 60 + (parts[1] || 0);
  }

  function tc(seconds) {
    var whole = Math.floor(seconds);
    var frames = Math.floor((seconds - whole) * 24);
    var pad = function (n) { return String(n).padStart(2, "0"); };
    return pad(Math.floor(whole / 60)) + ":" + pad(whole % 60) + ":" + pad(frames);
  }

  function draw() {
    if (!canvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.clientWidth;
    var h = canvas.clientHeight;
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var down = h * 0.5;
    // dark band so the scope stays readable over a bright frame
    var band = ctx.createLinearGradient(0, down - h * 0.34, 0, down + h * 0.34);
    band.addColorStop(0, "rgba(24, 11, 36, 0)");
    band.addColorStop(0.5, "rgba(24, 11, 36, 0.62)");
    band.addColorStop(1, "rgba(24, 11, 36, 0)");
    ctx.fillStyle = band;
    ctx.fillRect(0, down - h * 0.34, w, h * 0.68);

    var bars = Math.max(48, Math.floor(w / 13));
    var gap = w / bars;
    var bw = Math.max(2, gap * 0.34);
    var progressX = position * w;
    var phase = position * 26;

    for (var i = 0; i < bars; i++) {
      var t = i / bars;
      var envelope = Math.pow(Math.sin(Math.PI * Math.min(t * 1.02, 1)), 0.7);
      var wobble =
        0.5 +
        0.5 * Math.sin(i * 0.55 + phase) * Math.sin(i * 0.17 - phase * 0.6 + 1.3);
      var amp = (0.16 + 0.84 * wobble) * envelope * h * 0.29;
      var x = i * gap + gap / 2;
      var ahead = x < progressX;
      ctx.fillStyle = ahead ? "rgba(217,255,63,0.95)" : "rgba(239,230,250,0.42)";
      var r = Math.min(bw / 2, 2);
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(x - bw / 2, down - amp, bw, amp * 2, r);
      } else {
        ctx.rect(x - bw / 2, down - amp, bw, amp * 2);
      }
      ctx.fill();
    }

    ctx.fillStyle = "rgba(217,255,63,0.85)";
    ctx.fillRect(progressX, down - h * 0.4, 1.5, h * 0.8);
  }

  function paintProgress() {
    if (!current) return;
    if (fill) fill.style.width = (position * 100).toFixed(2) + "%";
    if (head) head.style.left = (position * 100).toFixed(2) + "%";
    if (readEl) {
      readEl.innerHTML = "<b>" + tc(position * duration) + "</b> / " + current.dur;
    }
    if (codeEl) codeEl.textContent = tc(position * duration);
    if (scrub) scrub.value = Math.round(position * 1000);
  }

  function frame(ts) {
    if (!playing) return;
    if (!lastTs) lastTs = ts;
    var delta = Math.min((ts - lastTs) / 1000, 0.08);
    lastTs = ts;
    position += delta / duration;
    if (position >= 1) position -= 1;
    paintProgress();
    draw();
    rafId = window.requestAnimationFrame(frame);
  }

  function setPlaying(next) {
    playing = next;
    lastTs = 0;
    if (stage) stage.classList.toggle("is-playing", playing);
    if (playBtn) {
      playBtn.setAttribute("aria-pressed", playing ? "true" : "false");
      playBtn.setAttribute("aria-label", playing ? "Pause preview" : "Play preview");
    }
    if (playing) {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(frame);
    } else if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function fillDialog(slug) {
    current = REELS[slug];
    if (!current) return;
    duration = parseDuration(current.dur) || 1;
    position = 0;

    if (titleEl) titleEl.textContent = current.title;
    if (clientEl) clientEl.textContent = current.client + " / " + current.cat + " / " + current.year;
    if (catEl) catEl.textContent = current.cat;
    if (yearEl) yearEl.textContent = current.year;
    if (poster) {
      poster.src = current.img;
      poster.alt = current.title + " still frame";
    }
    if (durEl) durEl.textContent = current.dur;
    if (notesEl) {
      notesEl.innerHTML = current.notes.map(function (p) { return "<p>" + p + "</p>"; }).join("");
    }
    if (creditsEl) {
      creditsEl.innerHTML = Object.keys(current.credits)
        .map(function (k) { return "<div><dt>" + k + "</dt><dd>" + current.credits[k] + "</dd></div>"; })
        .join("");
    }
    if (tagsEl) {
      tagsEl.innerHTML = current.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("");
    }
    if (indexEl) {
      var list = visibleCards();
      var card = list.filter(function (c) { return c.getAttribute("data-slug") === slug; })[0];
      var at = list.indexOf(card);
      indexEl.textContent = "Reel " + String(at + 1).padStart(2, "0") + " of " + String(list.length).padStart(2, "0");
    }
  }

  function openCard(card) {
    lastTrigger = card.querySelector(".card-hit") || card;
    currentKey = card.getAttribute("data-slug");
    fillDialog(currentKey);
    paintProgress();
    draw();
    dialog.showModal();
    setPlaying(!reduceMotion);
  }

  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      openCard(card);
    });
  });

  if (playBtn) {
    playBtn.addEventListener("click", function () { setPlaying(!playing); });
  }

  if (scrub) {
    scrub.addEventListener("input", function () {
      position = Number(scrub.value) / 1000;
      paintProgress();
      draw();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", function () { dialog.close(); });
  }

  function step(dir) {
    var list = visibleCards();
    if (!list.length || !current) return;
    var idx = list.findIndex(function (c) { return c.getAttribute("data-slug") === currentKey; });
    var next = list[(idx + dir + list.length) % list.length];
    currentKey = next.getAttribute("data-slug");
    fillDialog(currentKey);
    paintProgress();
    draw();
    setPlaying(!reduceMotion);
  }

  if (prevBtn) prevBtn.addEventListener("click", function () { step(-1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { step(1); });

  dialog.addEventListener("close", function () {
    setPlaying(false);
    if (lastTrigger && (document.activeElement === document.body || !document.activeElement)) {
      lastTrigger.focus();
    }
  });

  dialog.addEventListener("cancel", function () {
    setPlaying(false);
  });

  window.addEventListener("resize", function () {
    if (dialog.open) draw();
  });

  /* first paint so the dialog is never blank */
  applyFilter("all");
  paintProgress();
})();
