/* Boreal Lens — frame inspector (lightbox with field data) + enquiry form.
   No audio, no autoplay, no canvas. The only motion is the dialog itself. */
(function () {
  "use strict";

  /* ---------- Frame registry: the log's field data for every frame ---------- */
  var FRAMES = {
    "hero": {
      no: "Frame № 0147", title: "First arc of the night",
      img: "assets/hero-fjord.jpg",
      alt: "A green aurora arc over snow-covered peaks across a calm fjord, rocky shore in the foreground",
      rows: [["Date", "14 Oct 2025"], ["Time", "01:10"], ["Place", "Vestvågøy coast, Lofoten"], ["Lens", "16 mm"], ["Exposure", "f/2.8 · 13 s · ISO 2500"], ["KP index", "4"], ["Moon", "31%"], ["Air temp", "−6 °C"]],
      note: "The arc arrived an hour before the forecast said it could. First frame of the new season worth keeping.",
      credit: "Photograph: stein egil liland via Pexels (see CREDITS.md)."
    },
    "senja-3": {
      no: "Frame № 0081", title: "The reflection test",
      img: "assets/senja-3.jpg",
      alt: "Aurora over a serene fjord at night",
      rows: [["Date", "8 Oct 2024 · Night 3"], ["Time", "22:35"], ["Place", "Senja, Troms"], ["Lens", "16 mm"], ["Exposure", "f/2.8 · 20 s · ISO 2000"], ["KP index", "2"], ["Moon", "38%"], ["Air temp", "+1 °C"]],
      note: "A faint arc and clear water — the reflection worked, the sky didn't. Proof the composition was worth waiting for.",
      credit: "Photograph: Adi K via Pexels (see CREDITS.md)."
    },
    "senja-2": {
      no: "Frame № 0087", title: "The tide turns",
      img: "assets/senja-2.jpg",
      alt: "A bright aurora display over a tranquil fjord",
      rows: [["Date", "10 Oct 2024 · Night 5"], ["Time", "23:48"], ["Place", "Senja, Troms"], ["Lens", "14 mm"], ["Exposure", "f/2.8 · 10 s · ISO 3200"], ["KP index", "4"], ["Moon", "44%"], ["Air temp", "0 °C"]],
      note: "The display came properly — and the ebb had the water moving. Every reflection smeared. Two hundred frames of almost.",
      credit: "Photograph: Sindre Fjerdingby Korsviken via Pexels (see CREDITS.md)."
    },
    "senja-1": {
      no: "Frame № 0093", title: "Slack Water",
      img: "assets/senja-1.jpg",
      alt: "Aurora filling a green sky over a fjord, town lights along the far shore",
      rows: [["Date", "11 Oct 2024 · Night 6"], ["Time", "00:52"], ["Place", "Senja, Troms"], ["Lens", "14 mm"], ["Exposure", "f/2.8 · 8 s · ISO 3200"], ["KP index", "5"], ["Moon", "47%"], ["Air temp", "−2 °C"]],
      note: "Slack tide at 00:50, corona at 00:52. This is the frame the trip was for — released as the print “Slack Water”.",
      credit: "Photograph: Sindre Fjerdingby Korsviken via Pexels (see CREDITS.md)."
    },
    "svalbard-3": {
      no: "Frame № 0111", title: "A quiet arc",
      img: "assets/svalbard-3.jpg",
      alt: "Aurora over a snow-capped mountain lake with reflections in still water",
      rows: [["Date", "10 Dec 2024 · Night 2"], ["Time", "23:15"], ["Place", "Adventfjorden shore, Svalbard"], ["Lens", "16 mm"], ["Exposure", "f/2.8 · 20 s · ISO 3200"], ["KP index", "2"], ["Moon", "72%"], ["Air temp", "−11 °C"]],
      note: "A quiet arc over still water. The darkness does most of the work in this frame, which was the assignment.",
      credit: "Photograph: Tobias Bjørkli via Pexels (see CREDITS.md)."
    },
    "svalbard-2": {
      no: "Frame № 0115", title: "The arc through cloud",
      img: "assets/svalbard-2.jpg",
      alt: "A bright aurora arc passing through broken cloud over snow-covered mountains",
      rows: [["Date", "12 Dec 2024 · Night 4"], ["Time", "22:40"], ["Place", "Adventfjorden shore, Svalbard"], ["Lens", "14 mm"], ["Exposure", "f/2.8 · 13 s · ISO 2500"], ["KP index", "3"], ["Moon", "88%"], ["Air temp", "−14 °C"]],
      note: "The only structured display of the trip, cut in half by cloud for two hours. Kept — cloud edge and all.",
      credit: "Photograph: Magic K via Pexels (see CREDITS.md)."
    },
    "svalbard-1": {
      no: "Frame № 0118", title: "The corona I nearly didn't keep",
      img: "assets/svalbard-1.jpg",
      alt: "Aurora curtains in green and violet over a snow-covered rocky coast and dark sea",
      rows: [["Date", "13 Dec 2024 · Night 5"], ["Time", "01:20"], ["Place", "Adventfjorden shore, Svalbard"], ["Lens", "14 mm"], ["Exposure", "f/2.8 · 6 s · ISO 3200"], ["KP index", "4"], ["Moon", "95%"], ["Air temp", "−9 °C"]],
      note: "Twenty minutes of corona on the last night, after I had decided the story was about its absence. Kept three frames; this is the strongest.",
      credit: "Photograph: Tobias Bjørkli via Pexels (see CREDITS.md)."
    },
    "lofoten-2": {
      no: "Frame № 0131", title: "Boats at rest",
      img: "assets/lofoten-2.jpg",
      alt: "Green northern lights over snowy mountains and boats on the sea at night",
      rows: [["Date", "6 Mar 2025 · Night 4"], ["Time", "22:15"], ["Place", "Ballstad harbour, Lofoten"], ["Lens", "16 mm"], ["Exposure", "f/4 · 25 s · ISO 800"], ["KP index", "2"], ["Moon", "55%"], ["Air temp", "−3 °C"]],
      note: "Too weak for the lobby wall; exactly right for the booking pages. Delivered under licence.",
      credit: "Photograph: stein egil liland via Pexels (see CREDITS.md)."
    },
    "lofoten-1": {
      no: "Frame № 0135", title: "Harbour light",
      img: "assets/lofoten-1.jpg",
      alt: "Aurora swirling over a fishing harbour with red cabins, moored boats and a bright moon",
      rows: [["Date", "7 Mar 2025 · Night 5"], ["Time", "23:05"], ["Place", "Ballstad harbour, Lofoten"], ["Lens", "16 mm"], ["Exposure", "f/2.8 · 8 s · ISO 1600"], ["KP index", "5"], ["Moon", "63%"], ["Air temp", "−4 °C"]],
      note: "The harbour under a full swirl, moon up. The hotel's second choice — and the frame its guests ask about by name.",
      credit: "Photograph: Nico Becker via Pexels (see CREDITS.md)."
    },
    "lofoten-3": {
      no: "Frame № 0139", title: "The Lobby Frame",
      img: "assets/lofoten-3.jpg",
      alt: "An aurora swirl over a peaked mountain above a shore village with lights reflecting on the water",
      rows: [["Date", "8 Mar 2025 · Night 6"], ["Time", "00:35"], ["Place", "Shore below the hotel, Ballstad"], ["Lens", "16 mm"], ["Exposure", "f/2.8 · 10 s · ISO 2000"], ["KP index", "5"], ["Moon", "66%"], ["Air temp", "−5 °C"]],
      note: "Printed at 180 × 120 cm for the hotel lobby — shot from the shore below it, so guests can stand where the tripod stood.",
      credit: "Photograph: stein egil liland via Pexels (see CREDITS.md)."
    }
  };
  /* Order for prev/next: the order the frames appear across the site. */
  var ORDER = ["hero", "senja-3", "senja-2", "senja-1", "svalbard-3", "svalbard-2", "svalbard-1", "lofoten-2", "lofoten-1", "lofoten-3"];

  var dialog = document.getElementById("inspector");
  if (dialog && typeof dialog.showModal === "function") {
    var img = document.getElementById("insp-img"),
        fno = document.getElementById("insp-fno"),
        title = document.getElementById("insp-title"),
        dl = document.getElementById("insp-dl"),
        note = document.getElementById("insp-note"),
        credit = document.getElementById("insp-credit"),
        current = null, lastTrigger = null;

    function render(key) {
      var f = FRAMES[key];
      if (!f) return;
      current = key;
      img.src = f.img; img.alt = f.alt;
      fno.textContent = f.no;
      title.textContent = f.title;
      dl.innerHTML = "";
      f.rows.forEach(function (r) {
        var div = document.createElement("div"),
            dt = document.createElement("dt"),
            dd = document.createElement("dd");
        dt.textContent = r[0]; dd.textContent = r[1];
        div.appendChild(dt); div.appendChild(dd); dl.appendChild(div);
      });
      note.textContent = f.note;
      credit.textContent = f.credit;
      var i = ORDER.indexOf(key);
      document.getElementById("insp-prev").disabled = i <= 0;
      document.getElementById("insp-next").disabled = i >= ORDER.length - 1;
    }
    function step(d) {
      var i = ORDER.indexOf(current), n = i + d;
      if (n >= 0 && n < ORDER.length) render(ORDER[n]);
    }
    document.querySelectorAll("[data-frame]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lastTrigger = btn;
        render(btn.getAttribute("data-frame"));
        dialog.showModal();
      });
    });
    document.getElementById("insp-prev").addEventListener("click", function () { step(-1); });
    document.getElementById("insp-next").addEventListener("click", function () { step(1); });
    document.getElementById("insp-close").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
    dialog.addEventListener("close", function () {
      if (lastTrigger) lastTrigger.focus();
    });
  }

  /* ---------- Enquiry form: validation + in-page confirmation ---------- */
  var form = document.getElementById("enquiry");
  if (form) {
    var confirmation = document.getElementById("confirmation");
    function setInvalid(input, bad) {
      var field = input.closest(".field");
      if (field) field.classList.toggle("invalid", bad);
      input.setAttribute("aria-invalid", bad ? "true" : "false");
      return !bad;
    }
    function validate(input) {
      var v = (input.value || "").trim();
      if (input.type === "email") return setInvalid(input, !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v));
      return setInvalid(input, v.length === 0);
    }
    ["f-name", "f-email", "f-type", "f-message"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("blur", function () { validate(el); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true, firstBad = null;
      ["f-name", "f-email", "f-type", "f-message"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el && !validate(el)) { ok = false; if (!firstBad) firstBad = el; }
      });
      if (!ok) { if (firstBad) firstBad.focus(); return; }
      var name = document.getElementById("f-name").value.trim().split(" ")[0];
      var ref = "BL-2026-" + Math.floor(100 + Math.random() * 900);
      document.getElementById("conf-name").textContent = name ? ", " + name : "";
      document.getElementById("conf-ref").textContent = ref;
      form.style.display = "none";
      confirmation.classList.add("show");
      confirmation.focus();
    });
    document.getElementById("send-another").addEventListener("click", function () {
      form.reset();
      form.querySelectorAll(".field.invalid").forEach(function (f) { f.classList.remove("invalid"); });
      confirmation.classList.remove("show");
      form.style.display = "";
      document.getElementById("f-name").focus();
    });
  }
})();
