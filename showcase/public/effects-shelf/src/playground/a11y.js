import { PG, currentPal } from "./state.js";
import { wcagGrade, pair } from "../lab/contrast.js";
import { remountPreview } from "./replay.js";

/* ============================================================
   PLAYGROUND ACCESSIBILITY — a reduce-motion switch that a piece
   can actually feel, and a live contrast readout for the stage the
   piece is being checked on.
   ============================================================ */

var REDUCE_RE = /prefers-reduced-motion\s*:\s*reduce/i;

/* The three grounds the stage switch offers. The score is the piece's
   accent and accent ink measured against the ground actually behind it. */
export var STAGE_BG = { dark: "#050506", neutral: "#eef1f6", light: "#f7f7f5" };
var STAGE_LABEL = { dark: "Dark", neutral: "Neutral", light: "Light" };

var reduceOn = false;
var installed = false;
var mmLists = [];
var nativeMM = null;

function isReduceQuery(q) {
  return REDUCE_RE.test(String(q || ""));
}

function fire(list) {
  var evt = { matches: reduceOn || list.native, media: list.query };
  if (list.mql && typeof list.mql.onchange === "function") {
    try { list.mql.onchange(evt); } catch (e) {}
  }
  list.listeners.slice().forEach(function (cb) {
    try { cb(evt); } catch (e) {}
  });
}

/* Every component that reads ``matchMedia('(prefers-reduced-motion: reduce)')``
   gets a media list that follows the switch as well as the operating system,
   and a change event when the switch moves. */
export function installReduceMotionShim() {
  if (installed) return;
  installed = true;
  window.__pgReduceMotion = false;
  if (typeof window.matchMedia !== "function") return;
  nativeMM = window.matchMedia.bind(window);

  window.matchMedia = function (query) {
    var real = nativeMM(query);
    if (!isReduceQuery(query)) return real;
    var list = { query: query, native: real.matches === true, listeners: [], mql: null };
    mmLists.push(list);

    try {
      var onChange = function (e) {
        list.native = !!e.matches;
        fire(list);
      };
      if (real.addEventListener) real.addEventListener("change", onChange);
      else if (real.addListener) real.addListener(onChange);
    } catch (e) {}

    var mql = {
      media: query,
      onchange: null,
      addEventListener: function (type, cb) {
        if (type !== "change" || typeof cb !== "function") return;
        if (list.listeners.indexOf(cb) === -1) list.listeners.push(cb);
      },
      removeEventListener: function (type, cb) {
        if (type !== "change") return;
        list.listeners = list.listeners.filter(function (f) { return f !== cb; });
      },
      addListener: function (cb) { mql.addEventListener("change", cb); },
      removeListener: function (cb) { mql.removeEventListener("change", cb); },
      dispatchEvent: function () { return true; }
    };
    Object.defineProperty(mql, "matches", {
      get: function () { return reduceOn || list.native; }
    });
    list.mql = mql;
    return mql;
  };
}

export function isReduceMotion() { return reduceOn; }

function paintReduce() {
  var b = document.getElementById("pgReduce");
  if (!b) return;
  b.classList.toggle("is-on", reduceOn);
  b.setAttribute("aria-pressed", reduceOn ? "true" : "false");
  b.title = reduceOn
    ? "Motion is held at 0.01 ms. Turn it off to see the piece move again."
    : "Hold every animation and transition at 0.01 ms, and answer prefers-reduced-motion: reduce for the piece";
  var lbl = b.querySelector(".pg-a11y-lbl");
  if (lbl) lbl.textContent = reduceOn ? "Motion reduced" : "Reduce motion";
  var short = b.querySelector(".pg-a11y-short");
  if (short) short.textContent = reduceOn ? "Reduced" : "Motion";
  b.setAttribute("aria-label", reduceOn ? "Motion reduced. Turn motion back on" : "Reduce motion");
}

export function setReduceMotion(on) {
  var next = !!on;
  var changed = next !== reduceOn;
  reduceOn = next;
  window.__pgReduceMotion = reduceOn;
  var stage = document.getElementById("pgStage");
  if (stage) stage.classList.toggle("pg-reduce-motion", reduceOn);
  paintReduce();
  if (!changed) return;
  mmLists.forEach(fire);
  /* most pieces read the preference once, while they are wired, so a fresh
     mount is what lets the fallback actually show */
  if (PG.m) remountPreview();
}

function setChip(prefix, res) {
  var grade = document.getElementById(prefix + "Grade");
  var ratio = document.getElementById(prefix + "Ratio");
  var lc = document.getElementById(prefix + "Lc");
  var row = grade ? grade.parentElement : null;
  if (grade) grade.textContent = wcagGrade(res.wcag);
  if (ratio) ratio.textContent = res.wcag.toFixed(1) + ":1";
  if (lc) lc.textContent = "Lc " + Math.abs(res.apca).toFixed(0);
  if (row) row.dataset.grade = wcagGrade(res.wcag).toLowerCase().replace(/\s+/g, "-");
}

export function updateContrast() {
  var box = document.getElementById("pgContrast");
  if (!box || !PG.m) return;
  var pal = currentPal();
  var surface = PG.surface || "dark";
  var bg = STAGE_BG[surface] || STAGE_BG.dark;
  var accent = pair(pal.a, bg);
  var ink = pair(pal.ink, pal.a);
  box.dataset.stage = surface;
  setChip("pgCx", accent);
  setChip("pgCxInk", ink);
  box.title = "Accent " + pal.a.toUpperCase() + " on the " + STAGE_LABEL[surface] +
    " stage: " + accent.wcag.toFixed(2) + ":1 (" + wcagGrade(accent.wcag) + "), APCA Lc " +
    Math.abs(accent.apca).toFixed(0) + ". Accent ink " + pal.ink.toUpperCase() + " on the accent: " +
    ink.wcag.toFixed(2) + ":1 (" + wcagGrade(ink.wcag) + "), Lc " + Math.abs(ink.apca).toFixed(0) +
    ". Change the stage or the effect colour to see both move.";
}

export function initA11y() {
  installReduceMotionShim();
  paintReduce();
  var b = document.getElementById("pgReduce");
  if (b) b.addEventListener("click", function () { setReduceMotion(!reduceOn); });
  updateContrast();
}
