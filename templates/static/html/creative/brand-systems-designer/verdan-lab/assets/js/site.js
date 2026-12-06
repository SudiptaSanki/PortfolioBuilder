/* Verdan Lab: shared behaviour for the four pages. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------- header */
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------------- drawer */
  var sheet = document.getElementById("menu-sheet");
  var openers = document.querySelectorAll("[data-open-menu]");
  var closers = sheet ? sheet.querySelectorAll("[data-close-menu]") : [];

  function openSheet() {
    if (!sheet || sheet.open) return;
    sheet.showModal();
    document.body.classList.add("is-locked");
  }

  function closeSheet() {
    if (!sheet || !sheet.open) return;
    sheet.close();
  }

  openers.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openSheet();
    });
  });

  closers.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      closeSheet();
    });
  });

  if (sheet) {
    sheet.addEventListener("close", function () {
      document.body.classList.remove("is-locked");
      openers.forEach(function (btn) { btn.focus(); });
    });
    sheet.addEventListener("click", function (e) {
      if (e.target === sheet) closeSheet();
    });
    sheet.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { closeSheet(); });
    });
  }

  var wide = window.matchMedia("(min-width: 981px)");
  var onWide = function (e) { if (e.matches) closeSheet(); };
  if (wide.addEventListener) wide.addEventListener("change", onWide);
  else wide.addListener(onWide);

  /* ---------------------------------------------------------------- reveal */
  var revealItems = document.querySelectorAll("[data-reveal]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* --------------------------------------------------------------- filters */
  var filterBar = document.querySelector("[data-filters]");
  if (filterBar) {
    var chips = Array.prototype.slice.call(filterBar.querySelectorAll("[data-filter]"));
    var items = Array.prototype.slice.call(document.querySelectorAll(".ed[data-category]"));
    var countEl = document.querySelector("[data-filter-count]");
    var emptyEl = document.querySelector("[data-empty]");
    var grid = document.getElementById("editionGrid");

    var apply = function (value) {
      var shown = 0;
      items.forEach(function (item) {
        var match = value === "all" || item.getAttribute("data-category") === value;
        item.hidden = !match;
        if (match) shown += 1;
      });
      chips.forEach(function (chip) {
        chip.setAttribute("aria-pressed", chip.getAttribute("data-filter") === value ? "true" : "false");
      });
      if (countEl) countEl.innerHTML = "Showing <b>" + shown + "</b> of " + items.length + " editions";
      if (emptyEl) emptyEl.hidden = shown !== 0;
      if (grid) grid.classList.toggle("is-filtered", value !== "all");
    };

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        apply(chip.getAttribute("data-filter"));
      });
    });

    var reset = document.querySelector("[data-filter-reset]");
    if (reset) reset.addEventListener("click", function (e) {
      e.preventDefault();
      apply("all");
      window.scrollTo({ top: filterBar.offsetTop - 80, behavior: reduceMotion ? "auto" : "smooth" });
    });

    apply("all");
  }

  /* ------------------------------------------------------------- label lab */
  var lab = document.querySelector("[data-lab]");
  if (lab) {
    var card = lab.querySelector("[data-label-card]");
    var readout = lab.querySelector("[data-lab-readout]");
    var swatches = Array.prototype.slice.call(lab.querySelectorAll("[data-swatch]"));
    var finishes = Array.prototype.slice.call(lab.querySelectorAll("[data-finish-option]"));
    var shortlistEl = lab.querySelector("[data-shortlist]");
    var addBtn = lab.querySelector("[data-shortlist-add]");
    var shortlist = [];
    var current = swatches[0];

    var paint = function (btn) {
      if (!btn || !card) return;
      current = btn;
      var bg = btn.getAttribute("data-bg");
      var ink = btn.getAttribute("data-ink");
      var accent = btn.getAttribute("data-accent");
      var name = btn.getAttribute("data-name");
      var hex = btn.getAttribute("data-hex");
      var pair = btn.getAttribute("data-pair");
      card.style.setProperty("--lab-bg", bg);
      card.style.setProperty("--lab-ink", ink);
      card.style.setProperty("--lab-accent", accent);
      card.setAttribute("data-colorway", name);
      lab.querySelectorAll("[data-label-name]").forEach(function (el) { el.textContent = name; });
      swatches.forEach(function (s) {
        s.setAttribute("aria-pressed", s === btn ? "true" : "false");
      });
      if (readout) {
        readout.innerHTML = "<b>" + name + "</b> (" + hex + ") with " + pair + ". The stripe and the batch line take the accent, so the label still reads at arm's length on a shelf.";
      }
    };

    swatches.forEach(function (btn) {
      btn.addEventListener("click", function () { paint(btn); });
    });

    finishes.forEach(function (btn) {
      btn.addEventListener("click", function () {
        finishes.forEach(function (f) { f.setAttribute("aria-pressed", f === btn ? "true" : "false"); });
        var finish = btn.getAttribute("data-finish-option");
        if (card) card.setAttribute("data-finish", finish);
        var names = { paper: "Uncoated paper", foil: "Brushed foil", kraft: "Kraft board" };
        var out = document.querySelector("#finishLabel");
        if (out) out.textContent = names[finish] || finish;
      });
    });

    var renderShortlist = function () {
      if (!shortlistEl) return;
      shortlistEl.innerHTML = "";
      shortlist.forEach(function (item, index) {
        var chip = document.createElement("span");
        chip.className = "shortlist__chip";
        var dot = document.createElement("i");
        dot.style.background = item.hex;
        chip.appendChild(dot);
        chip.appendChild(document.createTextNode(item.name));
        var remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "\u00d7";
        remove.setAttribute("aria-label", "Remove " + item.name + " from the shortlist");
        remove.addEventListener("click", function () {
          shortlist.splice(index, 1);
          renderShortlist();
        });
        chip.appendChild(remove);
        shortlistEl.appendChild(chip);
      });
      if (shortlist.length) {
        var clear = document.createElement("button");
        clear.type = "button";
        clear.className = "shortlist__clear";
        clear.textContent = "Clear " + shortlist.length + " selected";
        clear.addEventListener("click", function () {
          shortlist = [];
          renderShortlist();
        });
        shortlistEl.appendChild(clear);
      }
    };

    if (addBtn) {
      addBtn.addEventListener("click", function () {
        if (!current || shortlist.length >= 6) return;
        var name = current.getAttribute("data-name");
        if (shortlist.some(function (item) { return item.name === name; })) return;
        shortlist.push({ name: name, hex: current.getAttribute("data-bg") });
        renderShortlist();
      });
    }

    paint(swatches[0]);
  }

  /* ---------------------------------------------------------------- contact */
  var form = document.querySelector("[data-inquiry]");
  if (form) {
    var sent = document.querySelector("[data-sent]");
    var refEl = document.querySelector("[data-sent-ref]");
    var summaryEl = document.querySelector("[data-sent-summary]");
    var mistakes = 0;

    var emailOk = function (value) {
      return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value.trim());
    };

    var setError = function (field, message) {
      var wrap = field.closest(".field");
      var box = wrap ? wrap.querySelector(".field__error") : null;
      if (wrap) wrap.classList.toggle("has-error", Boolean(message));
      if (box) box.textContent = message || "";
      field.setAttribute("aria-invalid", message ? "true" : "false");
      if (message) mistakes += 1;
    };

    var validate = function (field) {
      var name = field.getAttribute("name");
      var value = field.type === "checkbox" ? field.checked : field.value.trim();
      if (name === "name") {
        if (!value) return "Add your name so we know who we are writing back to.";
        if (value.length < 2) return "That name looks a little short.";
      }
      if (name === "email") {
        if (!value) return "We need an address to send the quote.";
        if (!emailOk(value)) return "Check the address, it is missing something.";
      }
      if (name === "studio" && value.length > 90) return "Keep this under ninety characters.";
      if (name === "type") {
        var chosen = form.querySelector('input[name="type"]:checked');
        if (!chosen) return "Pick the kind of work you have in mind.";
      }
      if (name === "quantity" && !value) return "Choose an approximate number of units.";
      if (name === "when" && !value) return "Tell us roughly when it should be on shelf.";
      if (name === "message") {
        if (!value) return "A sentence about the product helps us reply properly.";
        if (value.length < 20) return "A little more detail, twenty characters at least.";
      }
      if (name === "consent" && !value) return "Please confirm we may reply to your note.";
      return "";
    };

    var fields = Array.prototype.slice.call(form.querySelectorAll("[name]"));

    fields.forEach(function (field) {
      var evt = field.type === "checkbox" || field.type === "radio" ? "change" : "blur";
      field.addEventListener(evt, function () {
        if (field.type === "radio") {
          setError(field, "");
          return;
        }
        if (field.closest(".field").classList.contains("has-error")) {
          mistakes = 0;
          setError(field, validate(field));
        }
      });
      if (field.tagName === "SELECT" || field.type === "radio" || field.type === "checkbox") {
        field.addEventListener("change", function () {
          if (field.closest(".field").classList.contains("has-error")) {
            mistakes = 0;
            setError(field, validate(field));
          }
        });
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      mistakes = 0;
      var firstBad = null;
      fields.forEach(function (field) {
        if (field.type === "radio") {
          if (firstBad) { setError(field, ""); return; }
        }
        var message = validate(field);
        setError(field, message);
        if (message && !firstBad) firstBad = field;
      });

      if (firstBad) {
        var target = firstBad.type === "radio" ? firstBad.closest(".field").querySelector("input") : firstBad;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
        return;
      }

      var typeField = form.querySelector('input[name="type"]:checked');
      var quantity = form.querySelector('[name="quantity"]');
      var when = form.querySelector('[name="when"]');
      var code = "VL-" + String(new Date().getFullYear()).slice(2) + "-" + String(Math.floor(1000 + Math.random() * 9000));
      if (refEl) refEl.textContent = code;
      if (summaryEl) {
        var typeText = typeField.value.charAt(0).toLowerCase() + typeField.value.slice(1);
        summaryEl.innerHTML = "Filed under <b>" + typeText + "</b>, about <b>" + quantity.value + " units</b>, for <b>" + when.value + "</b>. ";
      }
      form.hidden = true;
      if (sent) {
        sent.classList.add("is-visible");
        sent.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
        var heading = sent.querySelector("h2");
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus({ preventScroll: true });
        }
      }
    });

    var again = document.querySelector("[data-sent-reset]");
    if (again) {
      again.addEventListener("click", function () {
        form.reset();
        fields.forEach(function (field) {
          setError(field, "");
          var wrap = field.closest(".field");
          if (wrap) wrap.classList.remove("has-error");
        });
        form.hidden = false;
        if (sent) sent.classList.remove("is-visible");
        var first = form.querySelector("input");
        if (first) first.focus();
        form.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
      });
    }
  }

  /* -------------------------------------------------------------- spec sheet */
  var spec = document.getElementById("spec");
  if (spec) {
    var specOpeners = document.querySelectorAll("[data-spec-open]");
    var lastTrigger = null;
    var fieldMap = {
      code: "[data-spec-code]", title: "[data-spec-title]", client: "[data-spec-client]",
      category: "[data-spec-category]", units: "[data-spec-units]", stock: "[data-spec-stock]",
      print: "[data-spec-print]", colorway: "[data-spec-colorway]", note: "[data-spec-note]"
    };

    specOpeners.forEach(function (btn) {
      btn.addEventListener("click", function () {
        lastTrigger = btn;
        Object.keys(fieldMap).forEach(function (key) {
          var el = spec.querySelector(fieldMap[key]);
          if (!el) return;
          var value = btn.getAttribute("data-" + key) || "";
          if (key === "client") value = value + " · " + (btn.getAttribute("data-edition-year") || "");
          el.textContent = value;
        });
        var labBtn = spec.querySelector("[data-spec-lab]");
        if (labBtn) labBtn.setAttribute("data-colorway-target", btn.getAttribute("data-colorway") || "");
        spec.showModal();
        document.body.classList.add("is-locked");
      });
    });

    spec.querySelectorAll("[data-spec-close]").forEach(function (btn) {
      btn.addEventListener("click", function () { spec.close(); });
    });

    spec.addEventListener("click", function (e) { if (e.target === spec) spec.close(); });
    spec.addEventListener("close", function () {
      document.body.classList.remove("is-locked");
      if (lastTrigger) lastTrigger.focus();
    });

    var specLab = spec.querySelector("[data-spec-lab]");
    if (specLab) {
      specLab.addEventListener("click", function () {
        var target = specLab.getAttribute("data-colorway-target");
        spec.close();
        var lab = document.querySelector("[data-lab]");
        if (!lab) return;
        var swatch = Array.prototype.slice.call(lab.querySelectorAll("[data-swatch]")).filter(function (s) {
          return s.getAttribute("data-name") === target;
        })[0];
        if (swatch) swatch.click();
        lab.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
        if (swatch) setTimeout(function () { swatch.focus({ preventScroll: true }); }, reduceMotion ? 0 : 500);
      });
    }
  }

  /* ------------------------------------------------------------------ year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
