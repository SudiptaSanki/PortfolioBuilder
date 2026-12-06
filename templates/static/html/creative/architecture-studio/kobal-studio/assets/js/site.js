/* Kobal Studio
   One file, one module per page. Each module waits for its own elements,
   so the same script serves all four pages. */

(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var clamp = function (n, min, max) { return Math.min(max, Math.max(min, n)); };

  /* A static host that stores text only can hand over a map of inlined
     images. Locally the map is absent and the path is used as it stands. */
  var asset = function (path) {
    var map = window.__KOBAL_IMAGES;
    return (map && map[path]) || path;
  };

  /* ---------------- navigation drawer ---------------- */

  function initNav() {
    var drawer = document.getElementById("drawer");
    var toggle = $("[data-menu-open]");
    if (!drawer || !toggle) return;

    var lastFocus = null;

    function focusables() {
      return $$('a[href], button:not([disabled])', drawer).filter(function (el) {
        return el.offsetParent !== null;
      });
    }

    function open() {
      lastFocus = document.activeElement;
      drawer.dataset.open = "true";
      drawer.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("is-locked");
      window.setTimeout(function () {
        var first = focusables()[0];
        if (first) first.focus();
      }, 60);
    }

    function close(returnFocus) {
      drawer.dataset.open = "false";
      drawer.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
      if (returnFocus !== false) {
        (lastFocus || toggle).focus();
      }
    }

    toggle.addEventListener("click", function () {
      if (toggle.getAttribute("aria-expanded") === "true") close();
      else open();
    });

    $$("[data-menu-close]").forEach(function (btn) {
      btn.addEventListener("click", function () { close(); });
    });

    drawer.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      var items = focusables();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    $$("a", drawer).forEach(function (link) {
      link.addEventListener("click", function () {
        close(false);
        document.body.classList.remove("is-locked");
      });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1020 && drawer.dataset.open === "true") close(false);
    });
  }

  /* ---------------- studio clock and open state ----------------
     Panaji keeps IST, and the page is read from anywhere, so the
     clock is pinned to Asia/Kolkata rather than the reader's zone. */

  function initClock() {
    var clocks = $$("[data-clock]");
    var states = $$("[data-studio-state]");
    if (!clocks.length && !states.length) return;

    var timeFmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
    var dayFmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });

    function tick() {
      var now = new Date();
      var time = timeFmt.format(now);
      clocks.forEach(function (el) { el.textContent = time + " IST"; });

      var parts = dayFmt.formatToParts(now).reduce(function (acc, p) {
        acc[p.type] = p.value;
        return acc;
      }, {});
      var weekday = parts.weekday;
      var minutes = parseInt(parts.hour, 10) * 60 + parseInt(parts.minute, 10);
      var workday = ["Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(weekday) !== -1;
      var isOpen = workday && minutes >= 9 * 60 && minutes < 18 * 60;

      states.forEach(function (el) {
        el.textContent = isOpen ? "Studio open, 09:00 to 18:00" : "Studio closed, writing hours";
        el.setAttribute("data-open", isOpen ? "true" : "false");
      });
      var dot = $("[data-studio-dot]");
      if (dot) dot.classList.toggle("dot--live", isOpen);
    }

    tick();
    window.setInterval(tick, 30000);
  }

  /* ---------------- reveal on scroll ---------------- */

  function initReveal() {
    var items = $$(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- projects: filters and file dialog ---------------- */

  function initProjects() {
    var grid = $("[data-projects]");
    if (!grid) return;

    var cards = $$(".proj", grid);
    var buttons = $$("[data-filter]");
    var count = $("[data-filter-count]");
    var empty = $("[data-empty]");

    function plural(n) { return n === 1 ? "1 project" : n + " projects"; }

    function apply(filter) {
      var shown = 0;
      cards.forEach(function (card) {
        var match = filter === "all" || card.dataset.cat === filter;
        card.hidden = !match;
        if (match) shown += 1;
      });
      buttons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn.dataset.filter === filter ? "true" : "false");
      });
      if (count) count.textContent = plural(shown);
      if (empty) empty.hidden = shown !== 0;
      grid.setAttribute("data-active-filter", filter);
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        apply(btn.dataset.filter);
      });
    });

    /* dialog */
    var dialog = document.getElementById("project-file");
    if (!dialog || typeof dialog.showModal !== "function") return;

    var fields = {
      title: $("[data-dlg-title]", dialog),
      meta: $("[data-dlg-meta]", dialog),
      img: $("[data-dlg-img]", dialog),
      desc: $("[data-dlg-desc]", dialog),
      area: $("[data-dlg-area]", dialog),
      client: $("[data-dlg-client]", dialog),
      status: $("[data-dlg-status]", dialog),
      mats: $("[data-dlg-mats]", dialog),
      index: $("[data-dlg-index]", dialog)
    };

    function openFile(card) {
      var d = card.dataset;
      if (fields.title) fields.title.textContent = d.title;
      if (fields.meta) fields.meta.textContent = d.catLabel + " / " + d.place + " / " + d.year;
      if (fields.img) {
        fields.img.src = asset(d.img);
        fields.img.alt = d.alt;
      }
      if (fields.desc) fields.desc.textContent = d.desc;
      if (fields.area) fields.area.textContent = d.area;
      if (fields.client) fields.client.textContent = d.client;
      if (fields.status) fields.status.textContent = d.status;
      if (fields.mats) fields.mats.textContent = d.materials;
      if (fields.index) fields.index.textContent = d.index;
      dialog.showModal();
    }

    $$("[data-open-file]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var card = btn.closest(".proj");
        if (card) openFile(card);
      });
    });

    $$("[data-dlg-close]", dialog).forEach(function (btn) {
      btn.addEventListener("click", function () { dialog.close(); });
    });

    dialog.addEventListener("click", function (e) {
      if (e.target !== dialog) return;
      var rect = dialog.getBoundingClientRect();
      var inside = e.clientX >= rect.left && e.clientX <= rect.right &&
                   e.clientY >= rect.top && e.clientY <= rect.bottom;
      if (!inside) dialog.close();
    });

    apply("all");
  }

  /* ---------------- practice: process accordion ---------------- */

  function initAccordion() {
    var root = $("[data-accordion]");
    if (!root) return;

    var items = $$(".acc-item", root);

    items.forEach(function (item, i) {
      var btn = $(".acc-btn", item);
      var panel = $(".acc-panel", item);
      if (!btn || !panel) return;

      btn.addEventListener("click", function () {
        var isOpen = btn.getAttribute("aria-expanded") === "true";
        items.forEach(function (other) {
          var ob = $(".acc-btn", other);
          var op = $(".acc-panel", other);
          other.classList.remove("is-open");
          if (ob) ob.setAttribute("aria-expanded", "false");
          if (op) op.setAttribute("aria-hidden", "true");
        });
        if (!isOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
          panel.setAttribute("aria-hidden", "false");
          panel.style.removeProperty("visibility");
        }
      });
      panel.setAttribute("aria-hidden", btn.getAttribute("aria-expanded") === "true" ? "false" : "true");
    });
  }

  /* ---------------- practice: palette and material inspector ---------------- */

  function initInspector() {
    var root = $("[data-inspector]");
    if (!root) return;

    /* WCAG relative luminance and contrast */
    function luminance(hex) {
      var h = hex.replace("#", "");
      var rgb = [0, 2, 4].map(function (i) {
        var v = parseInt(h.substr(i, 2), 16) / 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
    }

    function contrast(a, b) {
      var l1 = luminance(a);
      var l2 = luminance(b);
      var hi = Math.max(l1, l2);
      var lo = Math.min(l1, l2);
      return (hi + 0.05) / (lo + 0.05);
    }

    function pickInk(bg) {
      return contrast(bg, "#e8f1fa") >= contrast(bg, "#0d2444") ? "#e8f1fa" : "#0d2444";
    }

    var mix = { d: 60, s: 30, a: 10 };
    var keys = ["d", "s", "a"];
    var inputs = {};
    var outputs = {};
    keys.forEach(function (k) {
      inputs[k] = root.querySelector("[data-mix-" + k + "]");
      outputs[k] = root.querySelector("[data-out-" + k + "]");
    });
    var bar = { d: root.querySelector(".m-d"), s: root.querySelector(".m-s"), a: root.querySelector(".m-a") };
    var verdict = root.querySelector("[data-verdict]");
    var sumEl = root.querySelector("[data-sum]");
    var reset = root.querySelector("[data-mix-reset]");

    function renderMix() {
      var sum = mix.d + mix.s + mix.a;
      keys.forEach(function (k) {
        if (inputs[k] && document.activeElement !== inputs[k]) inputs[k].value = String(mix[k]);
        if (inputs[k]) inputs[k].setAttribute("aria-valuetext", mix[k] + " percent");
        if (outputs[k]) outputs[k].textContent = mix[k] + "%";
        if (bar[k]) {
          bar[k].style.width = mix[k] + "%";
          bar[k].textContent = mix[k] + "%";
        }
      });
      var onSystem = mix.d >= 52 && mix.d <= 68 && mix.a >= 6 && mix.a <= 14;
      if (verdict) {
        verdict.classList.toggle("is-off", !onSystem);
        verdict.innerHTML = '<i></i>' + (onSystem ? "On system, 60 30 10 holds" : "Off system, accents compete");
      }
      if (sumEl) sumEl.textContent = "Split " + mix.d + " / " + mix.s + " / " + mix.a + " / total " + sum + "%";
    }

    keys.forEach(function (k) {
      if (!inputs[k]) return;
      inputs[k].addEventListener("input", function () {
        var value = clamp(parseInt(inputs[k].value, 10) || 0, 5, 85);
        var others = keys.filter(function (o) { return o !== k; });
        var rest = 100 - value;
        var oldRest = others.reduce(function (n, o) { return n + mix[o]; }, 0);
        var first;
        if (oldRest <= 0) {
          first = Math.round(rest / 2);
        } else {
          first = Math.round(rest * mix[others[0]] / oldRest);
        }
        first = clamp(first, 1, rest - 1);
        mix[k] = value;
        mix[others[0]] = first;
        mix[others[1]] = rest - first;
        renderMix();
      });
    });

    if (reset) {
      reset.addEventListener("click", function () {
        mix = { d: 60, s: 30, a: 10 };
        renderMix();
        inputs.d.focus();
      });
    }

    /* contrast rows, computed from the actual palette */
    var pairs = [
      { label: "Ice on cobalt", fg: "#e8f1fa", bg: "#0d2444", el: root.querySelector("[data-c-ice]") },
      { label: "Cobalt on ice", fg: "#0d2444", bg: "#e8f1fa", el: root.querySelector("[data-c-ink]") },
      { label: "Cobalt on persimmon", fg: "#0d2444", bg: "#ff5a26", el: root.querySelector("[data-c-acc]") }
    ];
    pairs.forEach(function (p) {
      if (!p.el) return;
      var r = contrast(p.fg, p.bg);
      var ratioEl = p.el.querySelector("[data-ratio]");
      var aaEl = p.el.querySelector(".aa");
      if (ratioEl) ratioEl.textContent = r.toFixed(1) + ":1";
      if (aaEl) {
        aaEl.textContent = r >= 4.5 ? "AA" : r >= 3 ? "AA large" : "Low";
        aaEl.className = "aa " + (r >= 4.5 ? "pass" : r >= 3 ? "pass" : "fail");
      }
    });

    /* materials */
    var materials = [
      {
        id: "laterite",
        name: "Laterite",
        origin: "Quarried, 24 km inland",
        use: "Walls, plinths, compound",
        salt: 5,
        carbon: 0.18,
        carbonLabel: "18 kg CO2e/m2",
        color: "#8a4a30",
        tex: "repeating-linear-gradient(178deg, rgba(255,255,255,.16) 0 2px, rgba(0,0,0,.14) 2px 5px, transparent 5px 11px), radial-gradient(circle at 30% 40%, rgba(0,0,0,.18) 0 6%, transparent 7%), radial-gradient(circle at 70% 65%, rgba(0,0,0,.16) 0 4%, transparent 5%)",
        note: "Cut wet and laid within the week. The iron in the block keeps a red face after the monsoon and takes a lime coat without a key.",
        life: "60 to 80 years, reusable"
      },
      {
        id: "lime",
        name: "Lime plaster",
        origin: "Slaked on site",
        use: "Internal walls, soffits",
        salt: 4,
        carbon: 0.09,
        carbonLabel: "9 kg CO2e/m2",
        color: "#dfe9f2",
        tex: "radial-gradient(circle at 20% 30%, rgba(255,255,255,.5) 0 8%, transparent 9%), radial-gradient(circle at 65% 70%, rgba(0,0,0,.06) 0 10%, transparent 11%), repeating-linear-gradient(90deg, rgba(0,0,0,.03) 0 1px, transparent 1px 3px)",
        note: "Breathable, so the wall dries inward when the outside face is wet. Patches blend in, which matters on a coast where the render fails first.",
        life: "Recoated every 12 years"
      },
      {
        id: "kadappa",
        name: "Kadappa stone",
        origin: "Andhra Pradesh, by rail",
        use: "Floors, thresholds, sills",
        salt: 3,
        carbon: 0.42,
        carbonLabel: "42 kg CO2e/m2",
        color: "#3f4a55",
        tex: "repeating-linear-gradient(45deg, rgba(255,255,255,.10) 0 1px, transparent 1px 4px), radial-gradient(circle at 40% 60%, rgba(255,255,255,.08) 0 3%, transparent 4%)",
        note: "Honed, never polished, because a wet polish is a fall. Used where sand comes in from the beach and the floor has to take grit.",
        life: "50 years, honed again"
      },
      {
        id: "jaali",
        name: "Terracotta jaali",
        origin: "Fired at Cuncolim",
        use: "Screens, stair vents",
        salt: 4,
        carbon: 0.26,
        carbonLabel: "26 kg CO2e/m2",
        color: "#a5522f",
        tex: "radial-gradient(circle at 25% 25%, rgba(0,0,0,.28) 0 9%, transparent 10%), radial-gradient(circle at 75% 75%, rgba(0,0,0,.26) 0 9%, transparent 10%), linear-gradient(45deg, rgba(255,255,255,.08) 25%, transparent 25% 75%, rgba(255,255,255,.08) 75%)",
        note: "A screen on the west face cuts the afternoon glare by about half and still moves air. The salt haze sits on the surface and washes off.",
        life: "Fired clay, 40 years"
      },
      {
        id: "teak",
        name: "Reclaimed teak",
        origin: "Old beams, Mapusa yard",
        use: "Doors, shutters, benches",
        salt: 4,
        carbon: 0.12,
        carbonLabel: "12 kg CO2e/m2",
        color: "#6d4a2f",
        tex: "repeating-linear-gradient(90deg, rgba(0,0,0,.18) 0 1px, rgba(255,255,255,.10) 1px 2px, transparent 2px 7px)",
        note: "Taken from houses pulled down inland. The timber is already dry and already has a season of weather in it, so it moves less once hung.",
        life: "Oiled each June"
      },
      {
        id: "oxide",
        name: "Oxide floor",
        origin: "Poured on site",
        use: "Verandahs, bathrooms",
        salt: 3,
        carbon: 0.14,
        carbonLabel: "14 kg CO2e/m2",
        color: "#8d3a2a",
        tex: "radial-gradient(ellipse at 30% 40%, rgba(255,255,255,.14) 0 12%, transparent 13%), radial-gradient(ellipse at 70% 65%, rgba(0,0,0,.16) 0 10%, transparent 11%), radial-gradient(ellipse at 50% 20%, rgba(255,255,255,.08) 0 6%, transparent 7%)",
        note: "Red oxide in a cement screed, polished by hand over three days. One pour, no joints, and a colour that reads warm even under a grey monsoon sky.",
        life: "Sealed every 5 years"
      },
      {
        id: "tile",
        name: "Mangalore tile",
        origin: "Fired near Mangaluru",
        use: "Roofs, screens, shading",
        salt: 5,
        carbon: 0.21,
        carbonLabel: "21 kg CO2e/m2",
        color: "#8f4b33",
        tex: "repeating-radial-gradient(circle at 50% 0%, rgba(0,0,0,.16) 0 6px, transparent 7px 26px), repeating-linear-gradient(90deg, rgba(0,0,0,.10) 0 1px, transparent 1px 34px)",
        note: "Double lapped, hung on battens, repairable one tile at a time. On the coast this roof outlives most of what goes under it.",
        life: "35 years, tile by tile"
      }
    ];

    var swatch = root.querySelector("[data-mat-swatch]");
    var matName = root.querySelector("[data-mat-name]");
    var matNote = root.querySelector("[data-mat-note]");
    var matOrigin = root.querySelector("[data-mat-origin]");
    var matUse = root.querySelector("[data-mat-use]");
    var matLife = root.querySelector("[data-mat-life]");
    var matSalt = root.querySelector("[data-mat-salt]");
    var matCarbon = root.querySelector("[data-mat-carbon]");
    var matCarbonLabel = root.querySelector("[data-mat-carbon-label]");
    var sign = root.querySelector("[data-sign]");
    var signContrast = root.querySelector("[data-sign-contrast]");
    var pills = $$("[data-mat]", root);

    function renderMaterial(m) {
      if (swatch) {
        swatch.style.background = m.color;
        swatch.style.setProperty("--tex", m.tex);
      }
      if (matName) matName.textContent = m.name;
      if (matNote) matNote.textContent = m.note;
      if (matOrigin) matOrigin.textContent = m.origin;
      if (matUse) matUse.textContent = m.use;
      if (matLife) matLife.textContent = m.life;
      if (matSalt) {
        matSalt.innerHTML = "";
        for (var i = 0; i < 5; i += 1) {
          var dot = document.createElement("i");
          if (i < m.salt) dot.className = "on";
          matSalt.appendChild(dot);
        }
      }
      if (matCarbon) matCarbon.style.width = Math.round(m.carbon / 0.5 * 100) + "%";
      if (matCarbonLabel) matCarbonLabel.textContent = m.carbonLabel;

      var ink = pickInk(m.color);
      var ratio = contrast(m.color, ink);
      if (sign) {
        sign.style.background = m.color;
        sign.style.color = ink;
      }
      if (signContrast) {
        signContrast.textContent = "Sign contrast " + ratio.toFixed(1) + ":1" + (ratio >= 4.5 ? ", AA" : ratio >= 3 ? ", AA large" : ", below AA");
      }
      pills.forEach(function (p) {
        p.setAttribute("aria-pressed", p.dataset.mat === m.id ? "true" : "false");
      });
    }

    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        var found = materials.filter(function (m) { return m.id === pill.dataset.mat; })[0];
        if (found) renderMaterial(found);
      });
    });

    renderMix();
    renderMaterial(materials[0]);
  }

  /* ---------------- contact: brief form ---------------- */

  function initBrief() {
    var form = document.getElementById("brief");
    if (!form) return;

    var success = document.getElementById("brief-sent");
    var summary = $("[data-summary]", success || document);
    var refEl = $("[data-ref]", success || document);
    var mailLink = $("[data-mail]", success || document);
    var errorBox = document.getElementById("form-errors");
    var errorList = errorBox ? $("ul", errorBox) : null;
    var again = $("[data-again]");
    var message = document.getElementById("message");
    var counter = $("[data-counter]");

    var rules = [
      { id: "name", label: "Your name", test: function (v) { return v.trim().length >= 2; }, msg: "Tell us who is writing, at least two characters." },
      { id: "email", label: "Email", test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }, msg: "Check the email address, it needs a name and a domain." },
      { id: "phone", label: "Phone", optional: true, test: function (v) { return v.trim() === "" || /^[0-9+()\-\s]{7,20}$/.test(v.trim()); }, msg: "Use digits, spaces, brackets, + or - only." },
      { id: "site", label: "The site", test: function (v) { return v.trim().length >= 2; }, msg: "Name the town, the village or the plot." },
      { id: "type", label: "Project type", test: function (v) { return v !== ""; }, msg: "Choose the closest type." },
      { id: "area", label: "Plot area", test: function (v) { var n = parseFloat(v); return v.trim() !== "" && isFinite(n) && n > 0 && n < 100000; }, msg: "Give the plot area in square metres." },
      { id: "budget", label: "Budget", test: function (v) { return v !== ""; }, msg: "Choose a range. A rough one is fine." },
      { id: "start", label: "Start", test: function (v) { return v !== ""; }, msg: "Choose when you would like to begin." },
      { id: "message", label: "About the project", test: function (v) { return v.trim().length >= 30; }, msg: "Thirty characters or more, so we can answer something useful." },
      { id: "consent", label: "Consent", test: function (v, el) { return el.checked; }, msg: "We need your consent before storing the brief." }
    ];

    function fieldWrap(el) {
      return el.closest(".field") || el.closest(".check");
    }

    function setError(rule, invalid) {
      var el = document.getElementById(rule.id);
      if (!el) return;
      var wrap = fieldWrap(el);
      if (wrap) wrap.classList.toggle("is-invalid", invalid);
      el.setAttribute("aria-invalid", invalid ? "true" : "false");
    }

    function validateRule(rule, show) {
      var el = document.getElementById(rule.id);
      if (!el) return true;
      var ok = rule.test(el.value || "", el);
      if (show) setError(rule, !ok);
      return ok;
    }

    function updateCounter() {
      if (!message || !counter) return;
      var n = message.value.trim().length;
      counter.textContent = n + " / 30";
      counter.style.color = n >= 30 ? "#0d2444" : "";
    }

    if (message) {
      message.addEventListener("input", updateCounter);
      updateCounter();
    }

    rules.forEach(function (rule) {
      var el = document.getElementById(rule.id);
      if (!el) return;
      var evt = rule.id === "type" || rule.id === "budget" || rule.id === "start" || rule.id === "consent" ? "change" : "blur";
      el.addEventListener(evt, function () {
        validateRule(rule, true);
        if (errorBox) errorBox.classList.remove("is-on");
      });
      if (evt === "blur") {
        el.addEventListener("input", function () {
          var wrap = fieldWrap(el);
          if (wrap && wrap.classList.contains("is-invalid") && validateRule(rule, false)) {
            setError(rule, false);
          }
        });
      }
    });

    function collect() {
      var data = {};
      rules.forEach(function (rule) {
        var el = document.getElementById(rule.id);
        if (!el) return;
        data[rule.id] = rule.id === "consent" ? (el.checked ? "Yes" : "No") : el.value.trim();
      });
      return data;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var failed = [];
      rules.forEach(function (rule) {
        if (!validateRule(rule, true)) failed.push(rule);
      });

      if (failed.length) {
        if (errorBox && errorList) {
          errorList.innerHTML = "";
          failed.forEach(function (rule) {
            var li = document.createElement("li");
            var a = document.createElement("a");
            a.href = "#" + rule.id;
            a.textContent = rule.msg;
            a.addEventListener("click", function (ev) {
              ev.preventDefault();
              var el = document.getElementById(rule.id);
              if (el) {
                el.focus();
                el.scrollIntoView({ block: "center", behavior: "smooth" });
              }
            });
            li.appendChild(a);
            errorList.appendChild(li);
          });
          errorBox.classList.add("is-on");
          errorBox.setAttribute("role", "alert");
        }
        var first = document.getElementById(failed[0].id);
        if (first) {
          first.focus({ preventScroll: true });
          first.scrollIntoView({ block: "center", behavior: "smooth" });
        }
        return;
      }

      var data = collect();
      var ref = "KS-" + new Date().getFullYear() + "-" + String(Date.now()).slice(-4);

      if (summary) {
        summary.innerHTML = "";
        [
          ["Name", data.name],
          ["Email", data.email],
          ["Site", data.site],
          ["Type", data.type],
          ["Plot", data.area + " m2"],
          ["Budget", data.budget],
          ["Start", data.start]
        ].forEach(function (row) {
          var div = document.createElement("div");
          var k = document.createElement("span");
          k.className = "k";
          k.textContent = row[0];
          var v = document.createElement("span");
          v.textContent = row[1];
          div.appendChild(k);
          div.appendChild(v);
          summary.appendChild(div);
        });
      }

      if (refEl) refEl.textContent = "Reference " + ref;

      if (mailLink) {
        var body = [
          "Brief " + ref,
          "",
          "Name: " + data.name,
          "Email: " + data.email,
          "Phone: " + (data.phone || "not given"),
          "Site: " + data.site,
          "Type: " + data.type,
          "Plot area: " + data.area + " m2",
          "Budget: " + data.budget,
          "Start: " + data.start,
          "",
          data.message
        ].join("\n");
        mailLink.href = "mailto:studio@kobal.studio?subject=" +
          encodeURIComponent("Brief " + ref + ", " + data.site) +
          "&body=" + encodeURIComponent(body);
      }

      form.hidden = true;
      if (errorBox) errorBox.classList.remove("is-on");
      if (success) {
        success.classList.add("is-on");
        var heading = $(".done-title", success);
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus();
        }
      }
      window.scrollTo({ top: Math.max(0, (success ? success.getBoundingClientRect().top : 0) + window.scrollY - 120), behavior: "smooth" });
    });

    if (again) {
      again.addEventListener("click", function () {
        form.reset();
        form.hidden = false;
        if (success) success.classList.remove("is-on");
        rules.forEach(function (rule) { setError(rule, false); });
        if (errorBox) errorBox.classList.remove("is-on");
        updateCounter();
        var name = document.getElementById("name");
        if (name) name.focus();
        form.scrollIntoView({ block: "start", behavior: "smooth" });
      });
    }
  }

  /* ---------------- footer year ---------------- */

  function initYear() {
    $$("span[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function start() {
    initNav();
    initClock();
    initReveal();
    initProjects();
    initAccordion();
    initInspector();
    initBrief();
    initYear();
    document.documentElement.classList.add("is-ready");
    window.__kobalReady = true;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
