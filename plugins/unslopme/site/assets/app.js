/* UnslopMe — shared shell: drawer, tabs, copy, toast, reveal, counters, hero console. */

(function () {
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- toast ---------- */
  let toastEl = $("#toast");
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.id = "toast";
    toastEl.className = "toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    toastEl.innerHTML = '<i aria-hidden="true"></i><span></span>';
    document.body.appendChild(toastEl);
  }
  let toastTimer;
  function toast(message) {
    const label = toastEl.querySelector("span");
    if (label) label.textContent = message;
    toastEl.setAttribute("data-show", "true");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.setAttribute("data-show", "false"), 2200);
  }
  window.unslopToast = toast;

  /* ---------- copy ---------- */
  async function writeClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) { /* fall through */ }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  }
  window.unslopCopy = writeClipboard;

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy], [data-copy-text]");
    if (!btn) return;
    e.preventDefault();
    let text = "";
    const target = btn.getAttribute("data-copy");
    if (target && target !== "self") {
      const node = $(target);
      text = node ? (node.value !== undefined && node.tagName === "TEXTAREA" ? node.value : node.textContent) : "";
    } else if (btn.hasAttribute("data-copy-text")) {
      text = btn.getAttribute("data-copy-text");
    }
    if (!text) return;
    const ok = await writeClipboard(text);
    if (!ok) { toast("Clipboard blocked by the browser"); return; }
    const original = btn.innerHTML;
    btn.classList.add("is-done");
    btn.innerHTML = "Copied";
    if (btn.getAttribute("aria-label")) btn.setAttribute("aria-label", "Copied");
    toast("Copied to clipboard");
    setTimeout(() => {
      btn.classList.remove("is-done");
      btn.innerHTML = original;
    }, 1600);
  });

  /* ---------- tabs ---------- */
  $$("[data-tabs]").forEach((group) => {
    const tabs = $$('[role="tab"]', group);
    const panels = $$('[role="tabpanel"]', group);
    function activate(tab, focus) {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p) => {
        const on = p.id === tab.getAttribute("aria-controls") || p.getAttribute("data-panel") === tab.getAttribute("data-tab");
        p.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => activate(tab, false));
      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") next = tabs[0];
        if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); activate(next, true); }
      });
    });
    const initial = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
    if (initial) activate(initial, false);
  });

  /* ---------- drawer ---------- */
  const navLinks = [
    ["index.html", "Overview"],
    ["playground.html", "Playground"],
    ["security.html", "Security"],
    ["adapters.html", "Adapters"],
    ["rules.html", "Rulebook"]
  ];
  const path = (location.pathname.split("/").pop() || "index.html") || "index.html";

  const drawer = document.createElement("div");
  drawer.className = "drawer";
  drawer.id = "drawer";
  drawer.setAttribute("data-open", "false");
  drawer.innerHTML = `
    <div class="drawer__scrim" data-close-drawer></div>
    <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Site menu">
      <div class="drawer__top">
        <span class="brand" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="3.5" width="17" height="17" rx="4" stroke="#14B8A6" stroke-width="1.6"/><path d="M8 12.5l2.6 2.6L16.4 9" stroke="#14B8A6" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          UnslopMe
        </span>
        <button class="drawer__close" data-close-drawer aria-label="Close menu"></button>
      </div>
      <nav class="drawer__links" aria-label="Mobile">
        ${navLinks.map(([href, label], i) => `<a href="${href}"${href === path ? ' aria-current="page"' : ""}>${label}<span>0${i + 1}</span></a>`).join("")}
      </nav>
      <div class="drawer__foot">
        <a class="btn btn--primary" href="playground.html">Run an audit</a>
        <p class="drawer__note">Runs in the browser. No account, no upload.</p>
      </div>
    </div>`;
  document.body.appendChild(drawer);

  const menuBtn = $("#menuBtn");
  const lastFocus = { el: null };
  function openDrawer() {
    lastFocus.el = document.activeElement;
    drawer.setAttribute("data-open", "true");
    document.body.classList.add("is-locked");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "true");
    const close = drawer.querySelector(".drawer__close");
    if (close) setTimeout(() => close.focus(), 30);
  }
  function closeDrawer() {
    drawer.setAttribute("data-open", "false");
    document.body.classList.remove("is-locked");
    if (menuBtn) { menuBtn.setAttribute("aria-expanded", "false"); menuBtn.focus(); }
    else if (lastFocus.el) lastFocus.el.focus();
  }
  if (menuBtn) menuBtn.addEventListener("click", openDrawer);
  $$("[data-close-drawer]", drawer).forEach((el) => el.addEventListener("click", closeDrawer));
  document.addEventListener("keydown", (e) => {
    if (drawer.getAttribute("data-open") !== "true") return;
    if (e.key === "Escape") { e.preventDefault(); closeDrawer(); return; }
    if (e.key === "Tab") {
      const focusables = $$('a[href], button:not([disabled])', drawer).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- reveal + counters ---------- */
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    $$(".reveal").forEach((el) => io.observe(el));
    // fail-safe: never leave content invisible if the observer misses
    setTimeout(() => $$(".reveal").forEach((el) => el.classList.add("in")), 1400);

    const co = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        co.unobserve(el);
        const end = Number(el.getAttribute("data-count"));
        const suffix = el.getAttribute("data-suffix") || "";
        const dur = 900;
        const start = performance.now();
        function tick(now) {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(end * eased)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    $$("[data-count]").forEach((el) => co.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("in"));
    $$("[data-count]").forEach((el) => { el.textContent = el.getAttribute("data-count") + (el.getAttribute("data-suffix") || ""); });
  }

  /* ---------- hero console ---------- */
  const consoleEl = $("#heroConsole");
  if (consoleEl) {
    const sample = {
      file: "hero.html",
      score: 34,
      rows: [
        {
          name: "Violet wash behind the hero", sev: "blocker",
          snippet: "background: radial-gradient(60% 50% at 50% 0%, #8b5cf6 0%, transparent 70%);",
          fix: "Keep the field flat. Put the one bright surface in the product shot."
        },
        {
          name: "Pill badge over the headline", sev: "blocker",
          snippet: '<span class="pill">New ✨</span>\n<h1>Design that matters.</h1>',
          fix: "Delete the badge and the emoji. The headline is the whole opening move."
        },
        {
          name: "Uppercase tracked eyebrow", sev: "warning",
          snippet: ".kicker { text-transform: uppercase; letter-spacing: .14em; }",
          fix: "Set the label in sentence case at 13px, or remove it and let the heading stand."
        },
        {
          name: "Hype word in the CTA", sev: "blocker",
          snippet: "<button>Supercharge your workflow!</button>",
          fix: "Name the action. Run the audit before you commit."
        },
        {
          name: "Reflexive section number", sev: "warning",
          snippet: '<h2>01 / Features</h2>',
          fix: "Drop the number. Order matters in steps, not in a list of features."
        },
        {
          name: "Hero period", sev: "note",
          snippet: "<h1>Design that matters.</h1>",
          fix: "Remove the stop. Headings do not need the gravity."
        }
      ]
    };

    const list = $("#consoleList");
    const status = $("#consoleStatus");
    const statusDot = $("#consoleDot");
    const scoreNum = $("#consoleScore");
    const scoreRing = $("#consoleRing");
    const scoreNote = $("#consoleNote");
    const counts = $("#consoleCounts");
    const C = 2 * Math.PI * 34;
    if (scoreRing) {
      scoreRing.style.strokeDasharray = C.toFixed(2);
      scoreRing.style.strokeDashoffset = C.toFixed(2);
    }

    function rowHTML(row, i) {
      return `<div class="audit-row is-in" data-open="${i === 0 ? "true" : "false"}">
        <button class="audit-row__main" aria-expanded="${i === 0 ? "true" : "false"}">
          <span class="audit-row__idx">${String(i + 1).padStart(2, "0")}</span>
          <span class="audit-row__name">${row.name}</span>
          <span class="audit-row__sev sev--${row.sev}"><i aria-hidden="true"></i>${row.sev}</span>
        </button>
        <div class="audit-row__detail">
          <code class="excerpt">${row.snippet.replace(/</g, "&lt;")}</code>
          <p class="fix"><b>Fix</b> ${row.fix}</p>
        </div>
      </div>`;
    }

    function bindRows() {
      $$(".audit-row__main", list).forEach((btn) => {
        btn.addEventListener("click", () => {
          const row = btn.closest(".audit-row");
          const open = row.getAttribute("data-open") === "true";
          row.setAttribute("data-open", open ? "false" : "true");
          btn.setAttribute("aria-expanded", open ? "false" : "true");
        });
      });
    }

    function setScore(value) {
      if (scoreNum) scoreNum.textContent = Math.round(value);
      if (scoreRing) {
        const offset = C * (1 - value / 100);
        scoreRing.style.strokeDashoffset = offset.toFixed(2);
        scoreRing.style.stroke = value <= 40 ? "#F0563F" : value <= 65 ? "#F59E0B" : "#14B8A6";
      }
      if (scoreNote) {
        scoreNote.textContent = value <= 45
          ? "Three blockers and two warnings. Start with the wash."
          : value <= 70
            ? "Light slop. The chrome needs a pass."
            : "Clean. One quiet screen.";
      }
    }

    function animateScore(to) {
      if (reduce) { setScore(to); return; }
      const from = 100;
      const start = performance.now();
      const dur = 1000;
      function tick(now) {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        setScore(from + (to - from) * eased);
        if (p < 1) requestAnimationFrame(tick);
      }
      setScore(from);
      requestAnimationFrame(tick);
    }

    list.innerHTML = sample.rows.map(rowHTML).join("");
    bindRows();
    if (counts) counts.textContent = "3 blockers · 2 warnings · 1 note";
    animateScore(sample.score);

    const replay = $("#consoleReplay");
    if (replay) {
      replay.addEventListener("click", () => {
        const rows = $$(".audit-row", list);
        rows.forEach((r) => { r.classList.remove("is-in"); });
        if (status) status.textContent = "scanning hero.html";
        if (statusDot) statusDot.classList.add("status-dot--amber");
        animateScore(sample.score);
        rows.forEach((r, i) => {
          const delay = reduce ? 0 : 110 * i;
          setTimeout(() => r.classList.add("is-in"), delay);
        });
        setTimeout(() => {
          if (status) status.textContent = "6 findings";
          if (statusDot) statusDot.classList.remove("status-dot--amber");
        }, reduce ? 0 : 110 * rows.length + 260);
      });
      replay.click();
    }
  }

  /* ---------- year ---------- */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
