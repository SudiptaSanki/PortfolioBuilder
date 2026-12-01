import { ALL } from "../core/engine.js";
import { resetFilters, setCat } from "../core/filters.js";
import { LAB } from "../lab/lab.js";

/* ============================================================
   HOME — 3D scroll showcase → cards menu.
   ------------------------------------------------------------
   The section above the shelf holds six cards. While it is pinned
   they sit in a fanned 3D stack; as the page scrolls they lie down
   into the menu that is already laid out underneath. The layout is
   a real 3×2 grid, so the menu is the resting state and the stack
   is measured from it: each card learns how far it must travel to
   reach the centre of the stage, plus its own place in the fan.

   Scrolling only writes --p on the section. Everything else is CSS.
   ============================================================ */

var SETTLE = 0.78;          /* progress hits 1 at 78% of the pinned travel */
var section, stage, grid, headHero, headMenu;
var cards = [];
var last = -1;
var ticking = false;
var reduced = false;

var mqReduce = null;

function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

function countFor(cat) {
  var n = 0;
  for (var i = 0; i < ALL.length; i++) if (ALL[i].cat === cat) n++;
  return n;
}

/* ---------------- counts, straight from the catalogue ---------------- */
function paintCounts() {
  cards.forEach(function (card) {
    var slot = card.querySelector(".sc-count b");
    if (!slot) return;
    if (card.dataset.lab) {
      try { slot.textContent = LAB.paletteCount().toLocaleString("en-US"); }
      catch (e) { /* keep the markup's number */ }
      return;
    }
    var cat = card.dataset.cat;
    if (!cat) return;
    slot.textContent = countFor(cat).toLocaleString("en-US");
  });
}

/* ---------------- the fan geometry ----------------
   Every card is pulled to the middle of the stage, then given its
   own slot in the arc: a sideways step, a drop, a roll and a yaw
   that turns it toward the centre, and a step back in Z so the
   outside of the deck recedes. */
function measure() {
  if (!grid || reduced) return;
  var W = grid.clientWidth;
  var H = grid.clientHeight;
  if (!W || !H) return;
  var cx = W / 2;
  var cy = H / 2;
  var n = cards.length;
  var wide = clamp(W / 1120, 0.24, 1);
  var sx = Math.min(104, Math.max(W * 0.05, 26));
  var rz = 3.6 + wide * 2.6;
  var ry = 3.4 + wide * 3.0;
  var rx = 6 + wide * 4;
  var dz = 40 + wide * 52;
  var dy = 10 + wide * 12;
  var scl = 0.42 - wide * 0.26;

  cards.forEach(function (card, i) {
    var u = i - (n - 1) / 2;
    var w = card.offsetWidth;
    var h = card.offsetHeight;
    var dx = cx - (card.offsetLeft + w / 2);
    var dyi = cy - (card.offsetTop + h / 2) - 26;

    card.style.setProperty("--tx", (dx + u * sx).toFixed(2) + "px");
    card.style.setProperty("--ty", (dyi + Math.abs(u) * dy).toFixed(2) + "px");
    card.style.setProperty("--tz", (-Math.abs(u) * dz + (i === Math.floor((n - 1) / 2) ? 26 : 1)).toFixed(2) + "px");
    card.style.setProperty("--rx", (rx + Math.abs(u) * 1.4).toFixed(2) + "deg");
    card.style.setProperty("--ry", (-u * ry).toFixed(2) + "deg");
    card.style.setProperty("--rz", (u * rz).toFixed(2) + "deg");
    card.style.setProperty("--scl", (scl - Math.abs(u) * 0.012).toFixed(4));
    card.style.setProperty("--zi", String(24 - Math.round(Math.abs(u) * 3) + (i === Math.floor((n - 1) / 2) ? 1 : 0)));
    /* only the front card keeps its caption while stacked */
    card.style.setProperty("--mb", i === Math.floor((n - 1) / 2) ? "1" : "0");

    /* the stagger: outer cards start unpeeling a touch later */
    var d = Math.abs(u) * 0.018;
    card.style.setProperty("--d", d.toFixed(3));
    card.style.setProperty("--gain", (1 / (1 - d)).toFixed(4));
  });
}

/* ---------------- progress ---------------- */
function topOffset() {
  var tb = document.querySelector(".topbar");
  var h = tb ? tb.getBoundingClientRect().height : 56;
  return h > 1 ? h : 56;
}

function travel() {
  return Math.max(1, section.offsetHeight - stage.offsetHeight);
}

function progress() {
  if (reduced) return 1;
  var r = section.getBoundingClientRect();
  var raw = (topOffset() - r.top) / travel();
  return clamp(raw / SETTLE, 0, 1);
}

function commit(p) {
  last = p;
  section.style.setProperty("--p", p.toFixed(4));
  var menu = p > 0.55;
  section.classList.toggle("is-menu", menu);
  section.classList.toggle("is-stacked", p < 0.02);
  if (headHero) {
    headHero.setAttribute("aria-hidden", menu ? "true" : "false");
    if ("inert" in headHero) headHero.inert = menu;
  }
  if (headMenu) {
    headMenu.setAttribute("aria-hidden", menu ? "false" : "true");
    if ("inert" in headMenu) headMenu.inert = !menu;
  }
}

function tick() {
  ticking = false;
  var p = progress();
  if (Math.abs(p - last) > 0.0004) commit(p);
}

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(tick);
}

/* ---------------- card actions ---------------- */
function openLab() {
  if (location.hash === "#lab") LAB.open();
  else location.hash = "lab";
}

function runCard(card) {
  if (card.dataset.lab) { openLab(); return; }
  var cat = card.dataset.cat;
  if (!cat) return;
  var search = document.getElementById("searchInput");
  if (search && search.value) search.value = "";
  resetFilters();
  setCat(cat, { force: true });
}

function scrollToShelf() {
  var shelf = document.getElementById("shelf");
  if (!shelf) return;
  var y = shelf.getBoundingClientRect().top + window.scrollY - topOffset() - 20;
  window.scrollTo({ top: Math.max(0, y), behavior: reduced ? "auto" : "smooth" });
}

/* ---------------- motion preference ---------------- */
function applyMotion() {
  reduced = !!(mqReduce && mqReduce.matches);
  section.classList.toggle("is-flat", reduced);
  if (reduced) {
    section.classList.remove("is-menu", "is-stacked");
    section.style.setProperty("--p", "1");
    if (headHero) { headHero.removeAttribute("aria-hidden"); if ("inert" in headHero) headHero.inert = false; }
    if (headMenu) { headMenu.removeAttribute("aria-hidden"); if ("inert" in headMenu) headMenu.inert = false; }
    last = 1;
    return;
  }
  measure();
  commit(progress());
}

/* ---------------- boot ---------------- */
export function initShowcase() {
  section = document.getElementById("showcase");
  stage = document.getElementById("scStage");
  grid = document.getElementById("scGrid");
  headHero = document.getElementById("scHeadHero");
  headMenu = document.getElementById("scHeadMenu");
  if (!section || !stage || !grid) return;

  cards = Array.prototype.slice.call(grid.querySelectorAll(".sc-card"));
  paintCounts();
  measure();

  section.style.setProperty("--sc-top", Math.round(topOffset()) + "px");

  mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  if (mqReduce && mqReduce.addEventListener) mqReduce.addEventListener("change", applyMotion);
  applyMotion();

  /* scroll: one rAF per frame, one custom property write */
  window.addEventListener("scroll", onScroll, { passive: true });

  /* pointer parallax on the whole deck, only while it is still a stack.
     A finger is not a hovering pointer, so touch moves are ignored. */
  stage.addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return;
    var r = stage.getBoundingClientRect();
    var mx = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
    var my = ((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1;
    section.style.setProperty("--mx", clamp(mx, -1, 1).toFixed(3));
    section.style.setProperty("--my", clamp(my, -1, 1).toFixed(3));
  });
  stage.addEventListener("pointerleave", function () {
    section.style.setProperty("--mx", "0");
    section.style.setProperty("--my", "0");
  });

  /* cards */
  cards.forEach(function (card) {
    var btn = card.querySelector(".sc-card-in");
    if (!btn) return;
    btn.addEventListener("click", function () { runCard(card); });
  });

  /* hero buttons */
  var explore = document.getElementById("scExplore");
  if (explore) explore.addEventListener("click", function (e) { e.preventDefault(); scrollToShelf(); });
  var lab = document.getElementById("scLab");
  if (lab) lab.addEventListener("click", function (e) { e.preventDefault(); openLab(); });

  /* re-measure on resize, font load and theme swap */
  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      section.style.setProperty("--sc-top", Math.round(topOffset()) + "px");
      measure();
      commit(progress());
    }, 160);
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      if (reduced) return;
      measure();
      commit(progress());
    });
  }

  commit(progress());

  window.SHELF = window.SHELF || {};
  window.SHELF.showcase = {
    progress: function () { return last; },
    jump: function (p) {
      var y = section.offsetTop - topOffset() + clamp(p, 0, 1) * SETTLE * travel();
      window.scrollTo({ top: Math.max(0, y), behavior: "auto" });
    },
    cards: function () {
      return cards.map(function (c) {
        return { cat: c.dataset.cat || null, lab: !!c.dataset.lab, name: (c.querySelector(".sc-name") || {}).textContent || "" };
      });
    },
    reduced: function () { return reduced; }
  };
}
