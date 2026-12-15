import { paletteFor } from "../core/live-tokens.js";

/* ============================================================
   PLAYGROUND STATE — the one piece on the bench, its colour and
   tuning, and the DOM handles the studio draws into.
   ============================================================ */
export var pg = document.getElementById("pg");
export var pgPanel = document.getElementById("pgPanel");
export var pgTitle = document.getElementById("pgTitle");
export var pgBadges = document.getElementById("pgBadges");
export var pgNote = document.getElementById("pgNote");
export var pgStage = document.getElementById("pgStage");
export var pgCanvas = document.getElementById("pgCanvas");
export var pgControls = document.getElementById("pgControls");
export var pgControlsSec = document.getElementById("pgControlsSec");
export var pgTokens = document.getElementById("pgTokens");
export var pgColor = document.getElementById("pgColor");
export var pgHex = document.getElementById("pgHex");
export var pgPresets = document.getElementById("pgPresets");
export var pgSurface = document.getElementById("pgSurface");
export var pgCodePane = document.getElementById("pgCodePane");
export var pgCodeTabs = document.getElementById("pgCodeTabs");
export var pgCode = document.getElementById("pgCode");
export var pgCopy = document.getElementById("pgCopy");
export var previewPane = pgPanel.querySelector(".pg-previewpane");
export var sidePane = pgPanel.querySelector(".pg-side");
export var pgStyle = document.createElement("style");
pgStyle.id = "pgStyle";
(pg || document.body || document.head).appendChild(pgStyle);

export var PRESETS = ["#1d4ed8", "#4338ca", "#6d28d9", "#0e7490", "#0f766e", "#047857", "#b45309", "#be123c", "#db2777", "#17191f"];

export var CTRL_DEFS = {
  radius: { key: "rf", label: "Corner radius", min: 0, max: 2, step: 0.05, def: 1, fmt: function (v) { return Math.round(v * 100) + "%"; }, hint: "Scales every corner radius on the piece." },
  speed: { key: "spd", label: "Motion speed", min: 0.25, max: 3, step: 0.05, def: 1, fmt: function (v) { return v.toFixed(2) + "×"; }, hint: "Scales transitions and keyframe animations." },
  glow: { key: "glow", label: "Glow intensity", min: 0, max: 100, step: 1, def: 70, fmt: function (v) { return v + "%"; }, hint: "Alpha of every accent glow and shadow." },
  blur: { key: "blur", label: "Glow spread", min: 0.3, max: 2.5, step: 0.05, def: 1, fmt: function (v) { return v.toFixed(2) + "×"; }, hint: "Scales shadow blur, spread and frost." },
  tilt: { key: "tilt", label: "Tilt depth", min: 0, max: 24, step: 1, def: 0, fmt: function (v) { return v + "°"; }, hint: "Pointer-follow 3D tilt on the preview stage." }
};
export var CAT_CONTROLS = {
  "Buttons": ["radius", "speed", "glow"],
  "Badges & Chips": ["radius", "speed", "glow"],
  "Card effects": ["radius", "tilt", "speed"],
  "Hover effects": ["radius", "speed", "glow"],
  "Nav bars": ["blur", "radius", "speed"],
  "Mobile menus": ["radius", "speed", "blur"],
  "Bottom bars": ["radius", "speed", "glow"],
  "Cursor & Trails": ["glow", "blur", "speed"],
  "Glow & Shades": ["glow", "blur", "radius"],
  "Forms": ["radius", "glow", "speed"],
  "Tabs & popups": ["radius", "speed"],
  "Sliders": ["radius", "speed", "glow"],
  "Page pieces": ["radius", "speed", "glow"],
  "3D & Perspective": ["tilt", "speed", "glow"],
  "Canvas & Shaders": ["glow", "blur", "speed"],
  "Editorial & Type": ["speed", "glow"],
  "Loaders & Spinners": ["speed", "glow", "radius"],
  "Interactive Tools": ["radius", "speed", "glow"],
  "Text Effects & Animations": ["radius", "speed", "blur"],
  "Timelines & How It Works": ["radius", "speed", "glow"],
  "Bento & Pricing": ["tilt", "radius", "glow"],
  "Scroll & Parallax": ["speed", "radius", "glow"],
  "Customer Designs": ["radius", "speed", "glow"],
  "Backgrounds & Meshes": ["glow", "blur", "speed"],
  "Overlays & Command": ["radius", "blur", "speed"],
  "More pieces": ["radius", "speed", "glow"]
};

export var PG = {
  m: null, color: "#1d4ed8", defColor: "#1d4ed8",
  tune: { rf: 1, spd: 1, glow: 70, blur: 1, tilt: 0 },
  surface: "dark", tab: "preview", flavour: "HTML",
  mode: "overlay", scrollY: 0, raw: null, ctrlKeys: [], codeCache: null,
  returnFocus: null
};
export function defaultTune() { return { rf: 1, spd: 1, glow: 70, blur: 1, tilt: 0 }; }
export function currentPal() { return paletteFor(PG.color, PG.tune.glow); }
