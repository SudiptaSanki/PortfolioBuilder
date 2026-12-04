/* Reid Visualisation — interactions.
   Comparison sliders (clay/final), day/dusk toggle, board lightbox,
   enquiry form validation. No audio of any kind. */
(function () {
  "use strict";

  /* ---------- comparison sliders ---------- */
  document.querySelectorAll("[data-compare]").forEach(function (box) {
    var range = box.querySelector('input[type="range"]');
    var wrap = box.querySelector(".cmp-claywrap");
    var handle = box.querySelector(".cmp-handle");
    var grip = box.querySelector(".cmp-grip");
    var frame = box.closest(".frame");
    function setPos(v) {
      wrap.style.width = v + "%";
      handle.style.left = v + "%";
      if (grip) grip.style.left = v + "%";
      box.style.setProperty("--pos", v + "%");
    }
    if (range) {
      range.addEventListener("input", function () { setPos(range.value); });
      setPos(range.value);
    }
    /* The clay layer must span the full frame width even when its
       wrapper is clipped narrow — size it to the frame, not the wrap. */
    function sizeClay() {
      var clay = box.querySelector(".cmp-clay");
      if (clay && frame) clay.style.width = frame.clientWidth + "px";
    }
    sizeClay();
    window.addEventListener("resize", sizeClay);
  });

  /* ---------- day / dusk toggle ---------- */
  document.querySelectorAll("[data-lightboard]").forEach(function (board) {
    var buttons = board.querySelectorAll("[data-light]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var dusk = btn.getAttribute("data-light") === "dusk";
        board.classList.toggle("is-dusk", dusk);
        buttons.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
      });
    });
  });

  /* ---------- lightbox (projects page boards) ---------- */
  var lb = document.getElementById("lightbox");
  if (lb) {
    var lbImg = document.getElementById("lbImg");
    var lbCap = document.getElementById("lbCap");
    var lbMeta = document.getElementById("lbMeta");
    var items = Array.prototype.slice.call(document.querySelectorAll("img[data-lightbox]"));
    var current = 0;
    var lastFocus = null;

    function show(i) {
      current = (i + items.length) % items.length;
      var img = items[current];
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = img.getAttribute("data-cap") || img.alt;
      lbMeta.textContent = img.getAttribute("data-meta") || "";
    }
    function open(i, trigger) {
      lastFocus = trigger;
      show(i);
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
      lb.querySelector(".lb-close").focus();
    }
    function close() {
      lb.classList.remove("open");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }
    items.forEach(function (img, i) {
      img.style.cursor = "zoom-in";
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", "View larger: " + (img.getAttribute("data-cap") || img.alt));
      img.addEventListener("click", function () { open(i, img); });
      img.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i, img); }
      });
    });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".prev").addEventListener("click", function () { show(current - 1); });
    lb.querySelector(".next").addEventListener("click", function () { show(current + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  /* ---------- enquiry form ---------- */
  var form = document.getElementById("enquiryForm");
  if (form) {
    var confirmBox = document.getElementById("confirmBox");
    function field(name) { return form.querySelector('[data-field="' + name + '"]'); }
    function setInvalid(name, bad) { field(name).classList.toggle("invalid", bad); return !bad; }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("fName").value.trim();
      var email = document.getElementById("fEmail").value.trim();
      var purpose = document.getElementById("fPurpose").value;
      var viewsRaw = document.getElementById("fViews").value.trim();
      var message = document.getElementById("fMessage").value.trim();

      var ok = true;
      ok = setInvalid("name", name.length < 2) && ok;
      ok = setInvalid("email", !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) && ok;
      ok = setInvalid("purpose", purpose === "") && ok;
      var viewsBad = false, viewsNum = null;
      if (viewsRaw !== "") {
        viewsNum = Number(viewsRaw);
        viewsBad = !Number.isInteger(viewsNum) || viewsNum < 1 || viewsNum > 60;
      }
      ok = setInvalid("views", viewsBad) && ok;
      ok = setInvalid("message", message.length < 12) && ok;

      if (!ok) {
        var firstBad = form.querySelector(".field.invalid input, .field.invalid select, .field.invalid textarea");
        if (firstBad) firstBad.focus();
        return;
      }

      var ref = "RV-2026-" + Math.floor(100 + Math.random() * 900);
      document.getElementById("cName").textContent = name.split(" ")[0];
      document.getElementById("cRef").textContent = ref;
      var summary = "You asked about " + purpose.toLowerCase() + " images";
      if (viewsNum) summary += ", " + viewsNum + (viewsNum === 1 ? " view" : " views");
      var deadline = document.getElementById("fDeadline").value;
      if (deadline) summary += ", to serve a deadline of " + deadline;
      summary += ".";
      document.getElementById("cSummary").textContent = summary;

      form.style.display = "none";
      confirmBox.classList.add("show");
      confirmBox.scrollIntoView({ block: "nearest" });
    });

    /* clear a field's error as soon as it is fixed */
    form.querySelectorAll("input, select, textarea").forEach(function (el) {
      el.addEventListener("input", function () {
        el.closest(".field").classList.remove("invalid");
      });
    });

    document.getElementById("sendAnother").addEventListener("click", function () {
      form.reset();
      form.querySelectorAll(".field.invalid").forEach(function (f) { f.classList.remove("invalid"); });
      confirmBox.classList.remove("show");
      form.style.display = "";
      document.getElementById("fName").focus();
    });
  }
})();
