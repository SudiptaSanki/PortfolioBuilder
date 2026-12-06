/* Lyra Collective: shared chrome and scroll behaviour. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- running timecode ---------- */
  var clocks = document.querySelectorAll("[data-timecode]");
  if (clocks.length) {
    var lastFrame = -1;
    var tick = function () {
      var now = new Date();
      var frames = Math.floor((now.getMilliseconds() / 1000) * 24);
      var key = now.getSeconds() * 100 + frames;
      if (key !== lastFrame) {
        lastFrame = key;
        var pad = function (n) { return String(n).padStart(2, "0"); };
        var stamp = pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds()) + ":" + pad(frames);
        clocks.forEach(function (el) { el.textContent = stamp; });
      }
      window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  }

  /* ---------- header ---------- */
  var header = document.querySelector(".site-header");
  var onScrollHeader = function () {
    if (!header) return;
    header.classList.toggle("is-stuck", window.scrollY > 24);
  };
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* ---------- drawer ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var drawer = document.getElementById("drawer");
  var lastFocus = null;

  function focusable() {
    if (!drawer) return [];
    return Array.prototype.slice
      .call(drawer.querySelectorAll("a[href], button:not([disabled])"))
      .filter(function (el) { return el.offsetParent !== null; });
  }

  function openDrawer() {
    if (!drawer || !toggle) return;
    lastFocus = document.activeElement;
    drawer.classList.add("is-open");
    drawer.removeAttribute("inert");
    document.body.classList.add("drawer-open", "is-locked");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    var items = focusable();
    if (items.length) items[0].focus({ preventScroll: true });
  }

  function closeDrawer(restore) {
    if (!drawer || !toggle) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("inert", "");
    document.body.classList.remove("drawer-open", "is-locked");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    if (restore !== false) {
      (lastFocus && document.contains(lastFocus) ? lastFocus : toggle).focus({ preventScroll: true });
    }
  }

  if (drawer && toggle) {
    drawer.setAttribute("inert", "");
    toggle.addEventListener("click", function () {
      if (drawer.classList.contains("is-open")) closeDrawer();
      else openDrawer();
    });

    drawer.addEventListener("click", function (event) {
      var link = event.target.closest("a[href]");
      if (link) closeDrawer(false);
    });

    document.addEventListener("keydown", function (event) {
      if (!drawer.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer();
        return;
      }
      if (event.key !== "Tab") return;
      var items = focusable();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1100 && drawer.classList.contains("is-open")) {
        closeDrawer(false);
      }
    });
  }

  /* ---------- current page in nav ---------- */
  var page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll('.nav-desktop a, .drawer-nav a').forEach(function (a) {
    var href = a.getAttribute("href");
    if (href === page) a.setAttribute("aria-current", "page");
  });

  /* ---------- reveals ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delay = Number(el.getAttribute("data-reveal-delay") || 0);
          window.setTimeout(function () { el.classList.add("is-in"); }, delay);
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- counters ---------- */
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window && !reduceMotion) {
    var countObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var target = Number(el.getAttribute("data-count"));
          var suffix = el.getAttribute("data-suffix") || "";
          var start = performance.now();
          var step = function (now) {
            var p = Math.min((now - start) / 1100, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (p < 1) window.requestAnimationFrame(step);
            else el.textContent = target + suffix;
          };
          window.requestAnimationFrame(step);
          countObserver.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { countObserver.observe(el); });
  }

  /* ---------- capability accordion ---------- */
  document.querySelectorAll(".cap-btn").forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    panel.hidden = true;

    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".cap-btn").forEach(function (other) {
        if (other === btn) return;
        var otherPanel = document.getElementById(other.getAttribute("aria-controls"));
        if (other.getAttribute("aria-expanded") !== "true") return;
        other.setAttribute("aria-expanded", "false");
        if (otherPanel) {
          otherPanel.style.height = otherPanel.scrollHeight + "px";
          window.requestAnimationFrame(function () { otherPanel.style.height = "0px"; });
          window.setTimeout(function () { otherPanel.hidden = true; }, 440);
        }
      });

      if (open) {
        btn.setAttribute("aria-expanded", "false");
        panel.style.height = panel.scrollHeight + "px";
        window.requestAnimationFrame(function () { panel.style.height = "0px"; });
        window.setTimeout(function () {
          if (btn.getAttribute("aria-expanded") === "false") panel.hidden = true;
        }, 440);
      } else {
        btn.setAttribute("aria-expanded", "true");
        panel.hidden = false;
        panel.style.height = "auto";
        var h = panel.scrollHeight;
        panel.style.height = "0px";
        window.requestAnimationFrame(function () {
          panel.style.height = h + "px";
        });
        window.setTimeout(function () {
          if (btn.getAttribute("aria-expanded") === "true") panel.style.height = "auto";
        }, 460);
      }
    });
  });

  /* ---------- work row hover preview ---------- */
  var preview = document.querySelector(".hover-preview");
  var workRows = document.querySelectorAll(".work-row[data-preview]");
  if (preview && workRows.length && window.innerWidth > 900) {
    var px = 0, py = 0, tx = 0, ty = 0, raf = null;
    var loop = function () {
      px += (tx - px) * 0.14;
      py += (ty - py) * 0.14;
      preview.style.left = px + "px";
      preview.style.top = py + "px";
      raf = window.requestAnimationFrame(loop);
    };
    workRows.forEach(function (row) {
      row.addEventListener("pointerenter", function (event) {
        if (event.pointerType === "touch") return;
        var img = preview.querySelector("img");
        if (img && row.getAttribute("data-preview")) img.src = row.getAttribute("data-preview");
        px = tx = event.clientX;
        py = ty = event.clientY;
        preview.classList.add("is-on");
        if (!raf) raf = window.requestAnimationFrame(loop);
      });
      row.addEventListener("pointermove", function (event) {
        tx = event.clientX;
        ty = event.clientY;
      });
      row.addEventListener("pointerleave", function () {
        preview.classList.remove("is-on");
        if (raf) { window.cancelAnimationFrame(raf); raf = null; }
      });
    });
  }

  /* ---------- hero reel frame ---------- */
  var reelFrame = document.querySelector(".reel-frame");
  if (reelFrame) {
    var playBtn = reelFrame.querySelector(".play-btn");
    var caption = reelFrame.querySelector("[data-frame-state]");
    var setState = function (playing) {
      reelFrame.classList.toggle("is-playing", playing);
      if (playBtn) {
        playBtn.setAttribute("aria-pressed", playing ? "true" : "false");
        playBtn.setAttribute("aria-label", playing ? "Pause the studio reel" : "Play the studio reel");
      }
      if (caption) caption.textContent = playing ? "Playing" : "Paused";
    };
    if (playBtn) {
      playBtn.addEventListener("click", function () {
        setState(!reelFrame.classList.contains("is-playing"));
      });
    }
  }

  /* ---------- studio timeline ---------- */
  var timeline = document.querySelector(".timeline");
  if (timeline) {
    var progress = timeline.querySelector(".timeline-progress");
    var items = Array.prototype.slice.call(timeline.querySelectorAll(".tl-item"));
    var railStart = 0;

    var updateTimeline = function () {
      var rect = timeline.getBoundingClientRect();
      var viewportMark = window.innerHeight * 0.52;
      var filled = viewportMark - rect.top;
      var total = rect.height;
      var ratio = Math.min(Math.max(filled / total, 0), 1);
      if (progress) progress.style.height = (ratio * 100).toFixed(2) + "%";
      items.forEach(function (item) {
        var dot = item.getBoundingClientRect();
        item.classList.toggle("is-active", dot.top + 6 <= viewportMark);
      });
    };
    var queued = false;
    window.addEventListener(
      "scroll",
      function () {
        if (queued) return;
        queued = true;
        window.requestAnimationFrame(function () {
          updateTimeline();
          queued = false;
        });
      },
      { passive: true }
    );
    window.addEventListener("resize", updateTimeline);
    updateTimeline();
  }

  /* ---------- footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
