/* Noa Lindqvist, static template. All motion is optional and pointer aware. */
(function () {
  "use strict";

  var docEl = document.documentElement;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var motionOK = function () {
    return finePointer.matches && !reducedMotion.matches;
  };
  var clamp = function (v, min, max) {
    return Math.min(max, Math.max(min, v));
  };
  var lerp = function (a, b, n) {
    return a + (b - a) * n;
  };

  /* ---------- clock and year ---------- */
  var clock = document.getElementById("clock");
  if (clock) {
    var timeFmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Stockholm",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
    var tick = function () {
      try {
        clock.textContent = "Stockholm " + timeFmt.format(new Date());
      } catch (err) {
        clock.textContent = "Stockholm, CET";
      }
    };
    tick();
    setInterval(tick, 30000);
  }

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* ---------- mobile drawer ---------- */
  var drawer = document.getElementById("drawer");
  var openBtn = document.getElementById("menu-open");
  var closeBtn = document.getElementById("menu-close");
  if (drawer && openBtn && closeBtn) {
    var lastFocus = null;

    var openDrawer = function () {
      lastFocus = document.activeElement;
      drawer.setAttribute("data-open", "true");
      drawer.removeAttribute("inert");
      openBtn.setAttribute("aria-expanded", "true");
      docEl.style.overflow = "hidden";
      closeBtn.focus();
    };

    var closeDrawer = function () {
      drawer.setAttribute("data-open", "false");
      drawer.setAttribute("inert", "");
      openBtn.setAttribute("aria-expanded", "false");
      docEl.style.overflow = "";
      if (lastFocus && lastFocus.focus) {
        lastFocus.focus();
      }
    };

    openBtn.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        drawer.setAttribute("data-open", "false");
        drawer.setAttribute("inert", "");
        openBtn.setAttribute("aria-expanded", "false");
        docEl.style.overflow = "";
      });
    });

    document.addEventListener("keydown", function (event) {
      if (drawer.getAttribute("data-open") !== "true") return;
      if (event.key === "Escape") {
        closeDrawer();
        return;
      }
      if (event.key !== "Tab") return;
      var focusable = drawer.querySelectorAll("a[href], button:not([disabled])");
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* ---------- scroll reveal ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if (revealEls.length) {
    if ("IntersectionObserver" in window && !reducedMotion.matches) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );
      revealEls.forEach(function (el) {
        io.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("in");
      });
    }
  }

  /* ---------- portrait mask reveal ---------- */
  var portraitCard = document.getElementById("portrait-card");
  if (portraitCard) {
    var revealImg = portraitCard.querySelector(".portrait-img--reveal");
    var baseImg = portraitCard.querySelector(".portrait-img--base");
    var portraitToggle = document.getElementById("portrait-toggle");

    if (portraitToggle) {
      portraitToggle.addEventListener("click", function () {
        var on = portraitCard.classList.toggle("show-reveal");
        portraitToggle.setAttribute("aria-pressed", on ? "true" : "false");
        portraitToggle.textContent = on ? "Hide the print layer" : "Show the print layer";
      });
    }

    if (motionOK()) {
      var lens = { x: 50, y: 42, r: 0, tx: 50, ty: 42, tr: 0 };
      var portraitRunning = false;
      var lastMove = { x: 0, y: 0, t: 0 };
      var lensSpeed = 0;
      var portraitFrame = null;

      var portraitLoop = function () {
        if (!portraitRunning) return;
        var dx = lens.tx - lens.x;
        var dy = lens.ty - lens.y;
        lens.x = lerp(lens.x, lens.tx, 0.18);
        lens.y = lerp(lens.y, lens.ty, 0.18);
        lens.r = lerp(lens.r, lens.tr, 0.12);
        var open = Math.abs(lens.r) > 0.4 || Math.abs(lens.tr) > 0.4;
        lensSpeed = Math.sqrt(dx * dx + dy * dy);

        revealImg.style.setProperty("--lens-x", lens.x.toFixed(2) + "px");
        revealImg.style.setProperty("--lens-y", lens.y.toFixed(2) + "px");
        revealImg.style.setProperty("--lens-r", lens.r.toFixed(2) + "px");

        var halo = clamp(1 + lensSpeed * 0.006, 1, 1.42);
        var angle = (Math.atan2(lens.y - 200, lens.x - 160) * 180) / Math.PI;
        portraitCard.style.setProperty("--halo", halo.toFixed(3));
        portraitCard.style.setProperty("--halo-rot", (angle * 0.05).toFixed(2) + "deg");

        if (baseImg && portraitCard.matches(":hover")) {
          var px = (lens.x / 320 - 0.5) * -6;
          var py = (lens.y / 400 - 0.5) * -6;
          baseImg.style.transform = "scale(1.02) translate3d(" + px.toFixed(2) + "px," + py.toFixed(2) + "px,0)";
        }

        if (open) {
          requestAnimationFrame(portraitLoop);
        } else {
          portraitRunning = false;
          baseImg.style.transform = "";
        }
      };

      var startPortrait = function () {
        if (!portraitRunning) {
          portraitRunning = true;
          requestAnimationFrame(portraitLoop);
        }
      };

      portraitCard.addEventListener("pointermove", function (event) {
        if (!motionOK()) return;
        portraitFrame = portraitCard.querySelector(".portrait-frame");
        var rect = portraitFrame.getBoundingClientRect();
        var x = event.clientX - rect.left;
        var y = event.clientY - rect.top;
        var now = performance.now();
        var elapsed = Math.max(now - lastMove.t, 16);
        var dist = Math.hypot(event.clientX - lastMove.x, event.clientY - lastMove.y);
        var speed = dist / elapsed;
        lastMove = { x: event.clientX, y: event.clientY, t: now };

        lens.tx = x;
        lens.ty = y;
        var baseR = clamp(rect.width * 0.29, 86, 138);
        lens.tr = baseR + clamp(speed * 26, 0, 34);
        portraitCard.classList.add("is-live");
        startPortrait();
      });

      portraitCard.addEventListener("pointerleave", function () {
        lens.tr = 0;
        portraitCard.classList.remove("is-live");
        startPortrait();
      });
    }
  }

  /* ---------- cursor tail over the hero ---------- */
  var hero = document.getElementById("hero");
  if (hero && motionOK()) {
    var tail = document.createElement("div");
    tail.className = "cursor-tail";
    tail.setAttribute("aria-hidden", "true");
    var ring = document.createElement("div");
    ring.className = "cursor-tail__ring";
    tail.appendChild(ring);

    var DOT_COUNT = 7;
    var dots = [];
    for (var d = 0; d < DOT_COUNT; d++) {
      var dot = document.createElement("div");
      dot.className = "cursor-tail__dot";
      dot.style.opacity = String(1 - d / (DOT_COUNT + 1));
      tail.appendChild(dot);
      dots.push({ el: dot, x: 0, y: 0 });
    }
    document.body.appendChild(tail);

    var tailState = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      tx: window.innerWidth / 2,
      ty: window.innerHeight / 2,
      running: false,
      inside: false,
      speed: 0,
      lastX: 0,
      lastY: 0
    };

    var tailLoop = function () {
      if (!tailState.running) return;
      tailState.speed = Math.hypot(tailState.tx - tailState.x, tailState.ty - tailState.y);
      tailState.x = lerp(tailState.x, tailState.tx, 0.24);
      tailState.y = lerp(tailState.y, tailState.ty, 0.24);

      var scale = clamp(1 + tailState.speed * 0.018, 1, 1.9);
      ring.style.transform = "translate3d(" + tailState.x.toFixed(2) + "px," + tailState.y.toFixed(2) + "px,0) scale(" + scale.toFixed(3) + ")";

      var prevX = tailState.x;
      var prevY = tailState.y;
      for (var i = 0; i < dots.length; i++) {
        var item = dots[i];
        item.x = lerp(item.x, prevX, 0.34);
        item.y = lerp(item.y, prevY, 0.34);
        item.el.style.transform = "translate3d(" + item.x.toFixed(2) + "px," + item.y.toFixed(2) + "px,0)";
        prevX = item.x;
        prevY = item.y;
      }

      if (tailState.inside || tailState.speed > 0.15) {
        requestAnimationFrame(tailLoop);
      } else {
        tailState.running = false;
        tail.classList.remove("is-on");
      }
    };

    var startTail = function () {
      if (!tailState.running) {
        tailState.running = true;
        requestAnimationFrame(tailLoop);
      }
    };

    hero.addEventListener("pointerenter", function (event) {
      if (!motionOK() || event.pointerType !== "mouse") return;
      tailState.inside = true;
      tailState.x = tailState.tx = event.clientX;
      tailState.y = tailState.ty = event.clientY;
      dots.forEach(function (item) {
        item.x = event.clientX;
        item.y = event.clientY;
      });
      tail.classList.add("is-on");
      startTail();
    });

    hero.addEventListener("pointermove", function (event) {
      if (!motionOK() || event.pointerType !== "mouse") return;
      tailState.tx = event.clientX;
      tailState.ty = event.clientY;
      startTail();
    });

    hero.addEventListener("pointerleave", function () {
      tailState.inside = false;
      tail.classList.remove("is-on");
    });
  }

  /* ---------- hero image trail ---------- */
  var stage = document.getElementById("trail-stage");
  if (stage && motionOK()) {
    var sources = (stage.getAttribute("data-trail") || "")
      .split("|")
      .map(function (src) {
        return src.trim();
      })
      .filter(Boolean);
    var trailIndex = 0;
    var lastSpawn = { x: 0, y: 0, t: 0 };
    var MAX_NODES = 14;

    var spawnTrail = function (event) {
      if (!motionOK() || event.pointerType !== "mouse") return;
      var now = performance.now();
      var dx = event.clientX - lastSpawn.x;
      var dy = event.clientY - lastSpawn.y;
      var dist = Math.hypot(dx, dy);
      var gap = lastSpawn.t ? 52 : 0;
      if (dist < gap || now - lastSpawn.t < 46) return;
      lastSpawn = { x: event.clientX, y: event.clientY, t: now };

      var rect = stage.getBoundingClientRect();
      var node = document.createElement("div");
      node.className = "trail-node";
      var tilt = clamp(dx * 0.09, -9, 9) + (Math.random() * 4 - 2);
      node.style.setProperty("--rot", tilt.toFixed(2) + "deg");
      node.style.left = (event.clientX - rect.left).toFixed(1) + "px";
      node.style.top = (event.clientY - rect.top).toFixed(1) + "px";

      var img = document.createElement("img");
      img.src = sources[trailIndex % sources.length];
      img.alt = "";
      node.appendChild(img);
      trailIndex++;

      var nodes = stage.querySelectorAll(".trail-node");
      if (nodes.length >= MAX_NODES) {
        nodes[0].remove();
      }
      stage.appendChild(node);
      node.addEventListener("animationend", function () {
        node.remove();
      });
    };

    hero.addEventListener("pointermove", spawnTrail);
  }

  /* ---------- project row hover reveal ---------- */
  var rows = Array.prototype.slice.call(document.querySelectorAll(".work-row[data-img]"));
  if (rows.length && motionOK()) {
    var card = document.createElement("div");
    card.className = "hover-reveal";
    card.setAttribute("aria-hidden", "true");
    card.innerHTML =
      '<div class="hover-reveal__inner">' +
      '<div class="hover-reveal__media"><img alt=""></div>' +
      '<div class="hover-reveal__cap"><span class="cap-name"></span><b class="cap-meta"></b></div>' +
      "</div>";
    document.body.appendChild(card);

    var inner = card.querySelector(".hover-reveal__inner");
    var cardImg = card.querySelector("img");
    var capName = card.querySelector(".cap-name");
    var capMeta = card.querySelector(".cap-meta");

    var hov = {
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      running: false,
      visible: false,
      lastTargetX: 0,
      active: false
    };

    var hoverLoop = function () {
      if (!hov.running) return;
      var vx = hov.tx - hov.x;
      hov.x = lerp(hov.x, hov.tx, 0.17);
      hov.y = lerp(hov.y, hov.ty, 0.17);
      card.style.transform = "translate3d(" + hov.x.toFixed(2) + "px," + hov.y.toFixed(2) + "px,0)";
      var tilt = clamp(vx * 0.35, -7, 7);
      card.style.setProperty("--tilt", tilt.toFixed(2) + "deg");
      if (hov.visible || Math.abs(hov.tx - hov.x) > 0.3) {
        requestAnimationFrame(hoverLoop);
      } else {
        hov.running = false;
      }
    };

    var startHover = function () {
      if (!hov.running) {
        hov.running = true;
        requestAnimationFrame(hoverLoop);
      }
    };

    var positionCard = function (clientX, clientY) {
      var w = card.offsetWidth || 286;
      var h = card.offsetHeight || 380;
      var pad = 14;
      hov.tx = clamp(clientX + 26, pad, window.innerWidth - w - pad);
      hov.ty = clamp(clientY - h * 0.5, pad, window.innerHeight - h - pad);
      if (!hov.visible) {
        hov.x = hov.tx;
        hov.y = hov.ty;
      }
    };

    var lastPointer = { x: 0, y: 0 };
    document.addEventListener(
      "pointermove",
      function (event) {
        lastPointer.x = event.clientX;
        lastPointer.y = event.clientY;
      },
      { passive: true }
    );

    rows.forEach(function (row) {
      row.addEventListener("mouseenter", function (event) {
        if (!motionOK()) return;
        var rect = row.getBoundingClientRect();
        var fromX = event.clientX || lastPointer.x;
        var fromY = event.clientY || lastPointer.y;
        var dx = 0;
        var dy = 0;
        var rot = 2;

        if (fromX < rect.left + 4) {
          dx = -70;
          rot = -3;
        } else if (fromX > rect.right - 4) {
          dx = 70;
          rot = 3;
        } else if (fromY < rect.top + 4) {
          dy = -58;
          rot = -2;
        } else {
          dy = 44;
          rot = 2;
        }

        inner.style.setProperty("--dx", dx + "px");
        inner.style.setProperty("--dy", dy + "px");
        inner.style.setProperty("--enter-rot", rot + "deg");
        inner.style.animation = "none";
        void inner.offsetWidth;
        inner.style.animation = "";

        var src = row.getAttribute("data-img");
        if (src) {
          cardImg.src = src;
          cardImg.alt = "";
        }
        capName.textContent = row.getAttribute("data-caption") || "";
        capMeta.textContent = row.getAttribute("data-meta") || "";

        hov.visible = true;
        hov.active = true;
        positionCard(fromX, fromY);
        card.classList.add("is-visible");
        startHover();
      });

      row.addEventListener("mouseleave", function () {
        hov.visible = false;
        hov.active = false;
        card.classList.remove("is-visible");
      });
    });

    window.addEventListener(
      "scroll",
      function () {
        if (hov.visible) {
          hov.visible = false;
          card.classList.remove("is-visible");
        }
      },
      { passive: true }
    );
  }

  /* ---------- tap to preview rows on touch ---------- */
  var lastPointerType = "mouse";
  document.addEventListener(
    "pointerdown",
    function (event) {
      lastPointerType = event.pointerType || "mouse";
    },
    { passive: true }
  );

  if (rows.length) {
    rows.forEach(function (row) {
      row.addEventListener("click", function (event) {
        if (motionOK() && lastPointerType !== "touch") return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        var item = row.closest(".work-item");
        if (!item) return;
        var preview = item.querySelector(".row-preview");
        if (!preview) return;
        if (preview.hidden) {
          event.preventDefault();
          document.querySelectorAll(".row-preview").forEach(function (panel) {
            panel.hidden = true;
            var linked = panel.closest(".work-item").querySelector(".work-row");
            if (linked) linked.setAttribute("aria-expanded", "false");
          });
          preview.hidden = false;
          row.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ---------- work filters ---------- */
  var grid = document.getElementById("project-grid");
  if (grid) {
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll(".filter[data-filter]"));
    var projectCards = Array.prototype.slice.call(grid.querySelectorAll(".project-card"));
    var countEl = document.getElementById("archive-count");
    var emptyEl = document.getElementById("empty-state");

    var applyFilter = function (value) {
      var shown = 0;
      projectCards.forEach(function (project) {
        var match = value === "all" || project.getAttribute("data-cat") === value;
        project.hidden = !match;
        if (match) shown++;
      });
      if (countEl) {
        countEl.textContent = shown + (shown === 1 ? " project" : " projects");
      }
      if (emptyEl) {
        emptyEl.hidden = shown !== 0;
      }
    };

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute("data-filter");
        filterBtns.forEach(function (other) {
          other.setAttribute("aria-pressed", other === btn ? "true" : "false");
        });
        if (document.startViewTransition && !reducedMotion.matches) {
          document.startViewTransition(function () {
            applyFilter(value);
          });
        } else {
          applyFilter(value);
        }
      });
    });
  }

  /* ---------- project modal ---------- */
  var modal = document.getElementById("project-modal");
  if (modal && grid) {
    var mImg = document.getElementById("m-img");
    var mTitle = document.getElementById("m-title");
    var mCat = document.getElementById("m-cat");
    var mIndex = document.getElementById("m-index");
    var mDesc = document.getElementById("m-desc");
    var mClient = document.getElementById("m-client");
    var mRole = document.getElementById("m-role");
    var mOutput = document.getElementById("m-output");
    var mYear = document.getElementById("m-year");
    var closeModalBtn = document.getElementById("modal-close");
    var lastTrigger = null;
    var scrollLock = "";

    var openModal = function (trigger) {
      lastTrigger = trigger;
      mImg.src = trigger.getAttribute("data-img") || "";
      mImg.alt = trigger.getAttribute("data-title") || "";
      mTitle.textContent = trigger.getAttribute("data-title") || "";
      mCat.textContent = trigger.getAttribute("data-cat-label") || "";
      mIndex.textContent = trigger.getAttribute("data-index") || "";
      mDesc.textContent = trigger.getAttribute("data-desc") || "";
      mClient.textContent = trigger.getAttribute("data-client") || "";
      mRole.textContent = trigger.getAttribute("data-role") || "";
      mOutput.textContent = trigger.getAttribute("data-output") || "";
      mYear.textContent = trigger.getAttribute("data-year") || "";

      scrollLock = docEl.style.overflow;
      docEl.style.overflow = "hidden";
      if (typeof modal.showModal === "function") {
        modal.showModal();
      } else {
        modal.setAttribute("open", "");
      }
      closeModalBtn.focus();
    };

    var closeModal = function () {
      if (typeof modal.close === "function") {
        modal.close();
      } else {
        modal.removeAttribute("open");
      }
    };

    modal.addEventListener("close", function () {
      docEl.style.overflow = scrollLock;
      if (lastTrigger) lastTrigger.focus();
    });

    grid.querySelectorAll(".project-open").forEach(function (project) {
      project.addEventListener("click", function () {
        openModal(project);
      });
    });

    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", closeModal);
    }

    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && modal.open) {
        closeModal();
      }
    });
  }

  /* ---------- inquiry form ---------- */
  var form = document.getElementById("inquiry-form");
  if (form) {
    var formCard = document.getElementById("form-card");
    var sentPanel = document.getElementById("sent-panel");
    var status = document.getElementById("form-status");
    var step = 0;

    var validateField = function (field) {
      var name = field.getAttribute("data-field");
      var message = "";
      if (name === "name") {
        var nameInput = field.querySelector("input");
        if (!nameInput.value.trim()) message = "Please add your name.";
      } else if (name === "email") {
        var emailInput = field.querySelector("input");
        var email = emailInput.value.trim();
        if (!email) {
          message = "Please add an email address.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
          message = "That address looks incomplete.";
        }
      } else if (name === "type") {
        if (!field.querySelector('input[name="type"]:checked')) {
          message = "Pick a project type.";
        }
      } else if (name === "message") {
        var area = field.querySelector("textarea");
        if (area.value.trim().length < 20) {
          message = "A sentence or two helps. Twenty characters at least.";
        }
      }

      if (message) {
        field.setAttribute("data-invalid", "true");
        var error = field.querySelector(".error");
        if (error) error.textContent = message;
        return false;
      }
      field.removeAttribute("data-invalid");
      return true;
    };

    form.querySelectorAll(".field[data-field]").forEach(function (field) {
      var controls = field.querySelectorAll("input, textarea, select");
      controls.forEach(function (control) {
        var clear = function () {
          if (field.getAttribute("data-invalid") === "true") {
            field.removeAttribute("data-invalid");
          }
        };
        control.addEventListener("input", clear);
        control.addEventListener("change", clear);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var fields = Array.prototype.slice.call(form.querySelectorAll(".field[data-field]"));
      var valid = true;
      var firstInvalid = null;
      fields.forEach(function (field) {
        var ok = validateField(field);
        if (!ok) {
          valid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (!valid) {
        if (status) {
          status.textContent = "A few fields still need attention.";
          status.setAttribute("data-show", "true");
        }
        if (firstInvalid) {
          var focusable = firstInvalid.querySelector("input, textarea, select");
          if (focusable) focusable.focus();
          firstInvalid.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "center" });
        }
        return;
      }

      if (status) status.setAttribute("data-show", "false");

      var nameValue = form.querySelector("#f-name").value.trim();
      var emailValue = form.querySelector("#f-email").value.trim();
      step = 100 + Math.floor(Math.random() * 899);
      var ref = "NL-27-" + String(step);

      var sentName = document.getElementById("sent-name");
      var sentEmail = document.getElementById("sent-email");
      var sentRef = document.getElementById("sent-ref");
      if (sentName) sentName.textContent = nameValue.split(" ")[0] || "there";
      if (sentEmail) sentEmail.textContent = emailValue;
      if (sentRef) sentRef.textContent = "Reference " + ref;

      if (formCard) formCard.hidden = true;
      if (sentPanel) {
        sentPanel.setAttribute("data-show", "true");
        var heading = sentPanel.querySelector("h2");
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus({ preventScroll: true });
        }
        sentPanel.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "center" });
      }
    });

    var resetBtn = document.getElementById("send-another");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        form.querySelectorAll(".field[data-field]").forEach(function (field) {
          field.removeAttribute("data-invalid");
          var error = field.querySelector(".error");
          if (error) error.textContent = "";
        });
        if (sentPanel) sentPanel.setAttribute("data-show", "false");
        if (formCard) formCard.hidden = false;
        var firstName = form.querySelector("#f-name");
        if (firstName) firstName.focus();
      });
    }
  }
})();
