import { EFFECTS, MOTION_CATS } from "./data.js";
import { ALL, BY_ID, content, palFor } from "../core/engine.js";
import { resolveVars, setPaletteVars } from "../core/live-tokens.js";
import { fitInto } from "../core/fit.js";
import { searchFor } from "../core/filters.js";
import { toast } from "../core/ui.js";

/* ============================================================
   MOTION INDEX — the teaching view behind #motion.

    Forty cards, one per named motion effect — the first twenty and
   Charles Liu's part two. Each card carries the industry name, the
   other names it goes by, what it is, when to use it, the technique
   underneath, and the family's own first variant mounted live beside
   the text. The demo is the real component, not a copy: the same
   HTML, the same scoped CSS and the same wiring the shelf and the
   playground use. Part-two cards carry a `Part 2` chip.

   Demos mount when their card is near the viewport, so opening the
   index does not start forty animations at once.
   ============================================================ */

var section = document.getElementById("motion");
var scrollEl = document.getElementById("mxScroll");
var gridEl = document.getElementById("mxGrid");
var searchEl = document.getElementById("mxSearch");
var catsEl = document.getElementById("mxCats");
var emptyEl = document.getElementById("mxEmpty");
var countEl = document.getElementById("mxCount");
var cards = [];

var state = { term: "", cat: "All" };
var built = false;
var io = null;

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* How many pieces on the shelf answer this term. Read from the same hay
   the search box uses, so the number on the button is the number the
   shelf will show. */
function countFor(name) {
  var t = String(name || "").toLowerCase();
  return ALL.filter(function (m) { return m.hay.indexOf(t) !== -1; }).length;
}

/* ---------------- the live demo ---------------- */
function mountDemo(host) {
  if (host.getAttribute("data-mounted")) return;
  var slug = host.getAttribute("data-slug");
  var m = BY_ID[slug + "-01"];
  if (!m) return;
  host.setAttribute("data-mounted", "1");

  var c = content(m);
  var pal = palFor(m);

  var stage = document.createElement("div");
  stage.className = "mx-stage";
  setPaletteVars(stage, pal);

  var holder = document.createElement("div");
  holder.className = "mx-holder";
  holder.innerHTML = c.html;

  var style = document.createElement("style");
  style.textContent = resolveVars(c.rawCss, pal);

  var skel = host.querySelector(".mx-skel");
  if (skel) skel.remove();
  host.appendChild(style);
  host.appendChild(stage);
  stage.appendChild(holder);

  requestAnimationFrame(function () {
    if (c.js) {
      try { new Function("root", c.js)(holder); }
      catch (err) { console.warn("motion demo wiring failed:", slug, err); }
    }
    fitInto(host, holder);
    host.classList.add("is-live");
  });
}

function observeDemos() {
  var hosts = section.querySelectorAll(".mx-demo");
  if (!("IntersectionObserver" in window)) {
    hosts.forEach(mountDemo);
    return;
  }
  if (io) io.disconnect();
  io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      mountDemo(entry.target);
      io.unobserve(entry.target);
    });
  }, { root: scrollEl, rootMargin: "260px 0px", threshold: 0.01 });
  hosts.forEach(function (h) { io.observe(h); });
}

/* ---------------- cards ---------------- */
function build() {
  gridEl.textContent = "";
  cards = [];

  EFFECTS.forEach(function (e, i) {
    var n = countFor(e.name);
    var card = document.createElement("article");
    card.className = "mx-card";
    card.id = "mx-" + e.family;
    card.setAttribute("data-cat", e.cat);
    card.setAttribute("data-hay", (e.name + " " + e.aka + " " + e.cat + " " + e.what + " " + e.when + " " + e.tech + " " + (e.part === 2 ? "part 2 part two" : "part 1 part one")).toLowerCase());

    card.innerHTML =
      '<div class="mx-top">' +
        '<span class="mx-idx">' + String(i + 1).padStart(2, "0") +
          (e.part === 2 ? ' <b class="mx-part">Part 2</b>' : '') + '</span>' +
        '<span class="mx-cat" data-cat="' + esc(e.cat) + '">' + esc(e.cat) + '</span>' +
      '</div>' +
      '<h3 class="mx-name">' + esc(e.name) + '</h3>' +
      '<p class="mx-aka">also called ' + esc(e.aka) + '</p>' +
      '<div class="mx-demo" data-slug="' + esc(e.family) + '" aria-label="Live demo of ' + esc(e.name) + '">' +
        '<span class="mx-skel">Mounting the live piece…</span>' +
      '</div>' +
      '<dl class="mx-facts">' +
        '<dt>What it is</dt><dd>' + esc(e.what) + '</dd>' +
        '<dt>When to use it</dt><dd>' + esc(e.when) + '</dd>' +
      '</dl>' +
      '<p class="mx-tech"><span>Technique</span> <code>' + esc(e.tech) + '</code></p>' +
      '<div class="mx-actions">' +
        '<button type="button" class="mx-browse">Browse ' + n.toLocaleString("en-US") + ' components <span aria-hidden="true">→</span></button>' +
        '<a class="mx-open" href="#playground/' + esc(e.family) + '-01">Open in playground <span aria-hidden="true">↗</span></a>' +
      '</div>';

    card.querySelector(".mx-browse").addEventListener("click", function () { browse(e.name); });
    card.querySelector(".mx-open").addEventListener("click", function () {
      if (isOpen()) close();
    });

    gridEl.appendChild(card);
    cards.push(card);
  });

  if (countEl) countEl.textContent = EFFECTS.length + " effects";
  observeDemos();
}

/* ---------------- filter inside the index ---------------- */
function paintCats() {
  if (!catsEl) return;
  catsEl.textContent = "";
  MOTION_CATS.forEach(function (cat) {
    var n = cat === "All" ? EFFECTS.length : EFFECTS.filter(function (e) { return e.cat === cat; }).length;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "mx-pill" + (state.cat === cat ? " on" : "");
    b.setAttribute("data-cat", cat);
    b.setAttribute("aria-pressed", state.cat === cat ? "true" : "false");
    b.innerHTML = esc(cat) + ' <i>' + n + '</i>';
    b.addEventListener("click", function () {
      state.cat = cat;
      paintCats();
      apply();
    });
    catsEl.appendChild(b);
  });
}

function apply() {
  var q = state.term.trim().toLowerCase();
  var shown = 0;
  cards.forEach(function (card) {
    var okCat = state.cat === "All" || card.getAttribute("data-cat") === state.cat;
    var okTerm = !q || card.getAttribute("data-hay").indexOf(q) !== -1;
    var on = okCat && okTerm;
    card.hidden = !on;
    if (on) shown++;
  });
  if (emptyEl) {
    emptyEl.hidden = shown !== 0;
    emptyEl.textContent = shown ? "" : "No effect matches “" + state.term + "” in " + (state.cat === "All" ? "the index" : state.cat) + ". Try “wipe”, “spring”, “gooey” or clear the search.";
  }
}

/* ---------------- browse straight into the shelf ---------------- */
function jumpToGrid() {
  var grid = document.getElementById("grid");
  if (!grid) return;
  var top = grid.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
}

function browse(term) {
  leave();
  setTimeout(function () {
    searchFor(term, term);
    jumpToGrid();
  }, 90);
}

/* ---------------- open / close ---------------- */
function leave() {
  if (location.hash === "#shelf") close();
  else location.hash = "shelf";
}

export function isOpen() {
  return !!section && !section.hidden;
}

export function open() {
  if (!section) return;
  section.hidden = false;
  document.body.classList.add("mx-open");
  observeDemos();
  requestAnimationFrame(function () {
    if (scrollEl) scrollEl.scrollTop = 0;
  });
}

export function close() {
  if (!section) return;
  section.hidden = true;
  document.body.classList.remove("mx-open");
}

export function initMotion() {
  if (!section) return;
  build();
  paintCats();
  apply();

  if (searchEl) {
    searchEl.addEventListener("input", function () {
      state.term = searchEl.value;
      apply();
    });
    searchEl.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.term) {
        e.stopPropagation();
        state.term = "";
        searchEl.value = "";
        apply();
      }
    });
  }

  document.getElementById("mxBack").addEventListener("click", function () { leave(); });
  document.getElementById("mxClose").addEventListener("click", function () { leave(); });
  document.getElementById("mxNewWin").addEventListener("click", function () {
    var url = location.href.split("#")[0] + "#motion";
    var w = null;
    try { w = window.open(url, "_blank", "noopener"); } catch (e) { w = null; }
    if (!w) toast("Pop-up blocked. The address is " + url);
  });

  document.addEventListener("keydown", function (e) {
    if (!isOpen()) return;
    if (e.key === "Escape") { leave(); return; }
    if ((e.key === "/" || e.key === "k") && document.activeElement !== searchEl) {
      if (e.key === "k" && !(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      searchEl.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (!isOpen()) return;
    clearTimeout(initMotion._t);
    initMotion._t = setTimeout(function () {
      section.querySelectorAll(".mx-demo[data-mounted]").forEach(function (host) {
        var holder = host.querySelector(".mx-holder");
        if (holder) fitInto(host, holder);
      });
    }, 180);
  });
}

export { countFor };
