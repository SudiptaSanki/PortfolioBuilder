/* ==========================================================================
   Soren Sailworks — loft.js
   Stepper, live estimate, validation, summary, accordion.
   ========================================================================== */
(function () {
  "use strict";
  var S = window.Soren;

  var RIGS = {
    tern24: { name: "Tern 24", luff: 24, area: 58, sec: 14 },
    skua32: { name: "Skua 32", luff: 32.4, area: 96, sec: 18 },
    kestrel42: { name: "Kestrel 42", luff: 41.8, area: 152, sec: 24 },
    petrel56: { name: "Petrel 56", luff: 55.6, area: 238, sec: 32 },
    albatross72: { name: "Albatross 72", luff: 71.4, area: 386, sec: 41 },
    halcyon96: { name: "Halcyon 96", luff: 96.2, area: 612, sec: 48 },
    custom: { name: "Custom rig", luff: 30, area: 90, sec: 18 }
  };

  var form = document.getElementById("form");
  var steps = Array.prototype.slice.call(document.querySelectorAll(".form__step"));
  var stpItems = Array.prototype.slice.call(document.querySelectorAll(".stp__item"));
  var stpBtns = Array.prototype.slice.call(document.querySelectorAll(".stp__btn"));
  var step = 1;
  var maxStep = 1;

  function goTo(n) {
    step = n;
    maxStep = Math.max(maxStep, n);
    steps.forEach(function (el) {
      var on = Number(el.getAttribute("data-step")) === n;
      el.hidden = !on;
      el.classList.toggle("is-on", on);
    });
    stpItems.forEach(function (el, i) {
      var k = i + 1;
      el.classList.toggle("is-on", k === n);
      el.classList.toggle("is-done", k < maxStep);
      var b = el.querySelector(".stp__btn");
      if (k === n) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
      b.disabled = k > maxStep;
    });
    if (n === 3) syncSummary();
  }

  stpBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var n = Number(b.getAttribute("data-goto"));
      if (n <= maxStep) goTo(n);
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-goto]"), function (b) {
    if (b.classList.contains("stp__btn")) return;
    b.addEventListener("click", function () { goTo(Number(b.getAttribute("data-goto"))); });
  });

  /* --------------------------------------------------------------- fields */
  var fRig = document.getElementById("fRig");
  var fLuff = document.getElementById("fLuff");
  var fArea = document.getElementById("fArea");
  var fLoa = document.getElementById("fLoa");
  var fName = document.getElementById("fName");
  var fEmail = document.getElementById("fEmail");
  var fYard = document.getElementById("fYard");
  var fOk = document.getElementById("fOk");

  function fieldOf(input) { return input.closest(".fld"); }
  function setErr(input, errId, bad) {
    var f = fieldOf(input);
    var e = document.getElementById(errId);
    if (f) f.classList.toggle("is-bad", bad);
    if (e) e.hidden = !bad;
    input.setAttribute("aria-invalid", bad ? "true" : "false");
  }

  function num(v) { return v === "" ? NaN : Number(v); }

  function validStep1(show) {
    var bad = [];
    if (!fRig.value) bad.push([fRig, "err-rig"]);
    var luff = num(fLuff.value);
    if (!(luff >= 18 && luff <= 110)) bad.push([fLuff, "err-luff"]);
    var area = num(fArea.value);
    if (!(area >= 20 && area <= 800)) bad.push([fArea, "err-area"]);
    var loa = num(fLoa.value);
    if (!(loa >= 6 && loa <= 140)) bad.push([fLoa, "err-loa"]);

    [["err-rig", fRig], ["err-luff", fLuff], ["err-area", fArea], ["err-loa", fLoa]].forEach(function (pair) {
      var isBad = bad.some(function (b) { return b[0] === pair[1]; });
      if (show || !isBad) setErr(pair[1], pair[0], isBad);
    });
    if (show && bad.length) {
      bad[0][0].focus();
      S.toast("Check the spec", "One field does not pass the loft's range. The message sits under it.", "warn");
    }
    return bad.length === 0;
  }

  function validStep3(show) {
    var bad = [];
    if (fName.value.trim().length < 2) bad.push([fName, "err-name"]);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fEmail.value.trim())) bad.push([fEmail, "err-email"]);
    if (fYard.value.trim().length < 2) bad.push([fYard, "err-yard"]);
    if (!fOk.checked) bad.push([fOk, "err-ok"]);

    [["err-name", fName], ["err-email", fEmail], ["err-yard", fYard], ["err-ok", fOk]].forEach(function (pair) {
      var isBad = bad.some(function (b) { return b[0] === pair[1]; });
      if (show || !isBad) setErr(pair[1], pair[0], isBad);
      if (pair[0] === "err-ok") {
        var e = document.getElementById("err-ok");
        if (e) e.hidden = !isBad;
      }
    });
    if (show && bad.length) {
      bad[0][0].focus();
      S.toast("Almost there", "The brief needs a name, a working email, the boat and a tick on the consent line.", "warn");
    }
    return bad.length === 0;
  }

  /* -------------------------------------------------------------- estimate */
  var estMass = document.getElementById("estMass");
  var estLead = document.getElementById("estLead");
  var estCost = document.getElementById("estCost");
  var estSec = document.getElementById("estSec");

  function band(lo, hi) {
    if (hi >= 1e6) return "€ " + (lo / 1e6).toFixed(2) + "–" + (hi / 1e6).toFixed(2) + " M";
    return "€ " + Math.round(lo / 1000) + "–" + Math.round(hi / 1000) + "k";
  }

  function estimate() {
    var rig = RIGS[fRig.value] || RIGS.kestrel42;
    var luff = num(fLuff.value) || rig.luff;
    var area = num(fArea.value) || rig.area;
    var mass = area * 2.55 + luff * 2.2;
    var lead = 16 + Math.round(luff / 5.5);
    var low = area * 3800 + luff * 7800;

    if (document.getElementById("tExp").checked) { mass *= 1.09; lead += 2; }
    if (document.getElementById("tHead").checked) { mass *= 1.07; lead += 3; }
    if (document.getElementById("tBoom").checked) { mass -= 18; }
    if (document.getElementById("tInst").checked) { low += 38000; }

    estMass.textContent = String(Math.round(mass));
    estLead.textContent = lead + " weeks";
    estCost.textContent = band(low, low * 1.26);
    estSec.textContent = String(Math.max(8, Math.round(luff / 1.75)));
  }

  [fRig, fLuff, fArea].forEach(function (el) {
    el.addEventListener("input", estimate);
    el.addEventListener("change", estimate);
  });
  fRig.addEventListener("change", function () {
    var r = RIGS[fRig.value];
    if (r && fRig.value !== "custom") {
      fLuff.value = String(r.luff);
      fArea.value = String(r.area);
      if (fRig.value === "tern24") fLoa.value = "7.9";
      else if (fRig.value === "skua32") fLoa.value = "10.4";
      else if (fRig.value === "kestrel42") fLoa.value = "13.4";
      else if (fRig.value === "petrel56") fLoa.value = "17.8";
      else if (fRig.value === "albatross72") fLoa.value = "22.6";
      else if (fRig.value === "halcyon96") fLoa.value = "31.2";
    }
    estimate();
  });
  ["tExp", "tBoom", "tInst", "tHead"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("change", estimate);
  });

  /* --------------------------------------------------------------- summary */
  function syncSummary() {
    var rig = RIGS[fRig.value] || RIGS.kestrel42;
    document.getElementById("sumRig").textContent = fRig.value === "custom" ? "Custom rig" : rig.name;
    document.getElementById("sumSpec").textContent = (fLuff.value || rig.luff) + " m · " + (fArea.value || rig.area) + " m²";
    var opts = [];
    if (document.getElementById("tExp").checked) opts.push("Expedition layup");
    if (document.getElementById("tBoom").checked) opts.push("Carbon boom");
    if (document.getElementById("tInst").checked) opts.push("Instrument package");
    if (document.getElementById("tHead").checked) opts.push("Twin-skin head");
    document.getElementById("sumOpt").textContent = opts.length ? opts.join(" · ") : "Standard layup, titanium boom";
  }

  /* ---------------------------------------------------------------- nav */
  Array.prototype.forEach.call(document.querySelectorAll("[data-next]"), function (b) {
    b.addEventListener("click", function () {
      if (step === 1 && !validStep1(true)) return;
      if (step === 2) {
        S.clank(0.4);
        S.toast("Layup recorded", "Options are counted into the estimate. Contact is the last step.", "ok");
      }
      goTo(Math.min(3, step + 1));
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-back]"), function (b) {
    b.addEventListener("click", function () { goTo(Math.max(1, step - 1)); });
  });

  [fRig, fLuff, fArea, fLoa, fName, fEmail, fYard].forEach(function (el) {
    el.addEventListener("input", function () {
      var f = fieldOf(el);
      if (!f) return;
      f.classList.remove("is-bad");
      var e = f.querySelector(".fld__err");
      if (e) e.hidden = true;
      el.setAttribute("aria-invalid", "false");
    });
  });

  /* --------------------------------------------------------------- submit */
  var done = document.getElementById("done");
  var stp = document.getElementById("stp");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validStep1(false)) { goTo(1); validStep1(true); return; }
    if (!validStep3(true)) return;

    var ref = "SW-2026-" + String(1200 + Math.floor(Math.random() * 700));
    document.getElementById("refNo").textContent = ref;
    document.getElementById("doneRig").textContent = (RIGS[fRig.value] || RIGS.kestrel42).name;
    document.getElementById("doneOpt").textContent = document.getElementById("sumOpt").textContent;
    document.getElementById("doneMail").textContent = fEmail.value.trim();
    form.hidden = true;
    stp.hidden = true;
    done.hidden = false;
    S.toast("Brief sent", "Reference " + ref + ". The design office replies within three working days.", "ok");
    S.clank(1);
    setTimeout(function () { document.getElementById("brief").scrollIntoView({ block: "start", behavior: S.reduceMotion() ? "auto" : "smooth" }); }, 60);
  });

  fOk.addEventListener("change", function () {
    if (fOk.checked) {
      var f = fieldOf(fOk);
      if (f) f.classList.remove("is-bad");
      var e = document.getElementById("err-ok");
      if (e) e.hidden = true;
    }
  });

  document.getElementById("againBtn").addEventListener("click", function () {
    done.hidden = true;
    form.hidden = false;
    stp.hidden = false;
    maxStep = 1;
    goTo(1);
    fName.focus();
  });

  /* ------------------------------------------------------------- accordion */
  var accBtns = Array.prototype.slice.call(document.querySelectorAll(".acc__btn"));
  accBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".acc__item");
      var open = btn.getAttribute("aria-expanded") === "true";
      accBtns.forEach(function (b) {
        b.setAttribute("aria-expanded", "false");
        b.closest(".acc__item").classList.remove("is-open");
      });
      if (!open) {
        btn.setAttribute("aria-expanded", "true");
        item.classList.add("is-open");
        S.clank(0.25);
      }
    });
  });

  /* ---------------------------------------------------------------- start */
  goTo(1);
  estimate();
  syncSummary();
})();
