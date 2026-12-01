import { content } from "../core/engine.js";
import { splitTop, scaleGlowLayers, scaleRadii, scaleShadowBlur, scaleTimes } from "../core/live-tokens.js";
import { toast } from "../core/ui.js";
import { PG, pgColor, pgHex, pgPresets, pgControls, pgControlsSec, PRESETS, CTRL_DEFS, CAT_CONTROLS, currentPal } from "./state.js";

/* ============================================================
   CONTROLS — the colour studio and the tailored sliders. A slider
   only appears when the piece actually carries the property.

   Repainting the stage belongs to playground.js; it registers here
   through setRepaintHook() so this module does not import it back.
   ============================================================ */

var repaint = function () {};
export function setRepaintHook(fn) { if (typeof fn === "function") repaint = fn; }

export function baseMetrics(m) {
  if (m.metrics) return m.metrics;
  var css = content(m).rawCss;
  var rad = 0, mrad, re = /border-radius\s*:\s*([0-9.]+)px/g;
  while ((mrad = re.exec(css))) {
    var n = parseFloat(mrad[1]);
    if (n > 0 && n < 120) { rad = n; break; }
  }
  if (!rad) rad = 12;
  var dur = 0.34, mdur;
  var durRe = /(?:animation|transition)(?:-duration)?\s*:\s*([^;}]+)/g;
  while ((mdur = durRe.exec(css))) {
    var t = /([0-9]*\.?[0-9]+)s\b/.exec(mdur[1]);
    if (t) { var d = parseFloat(t[1]); if (d >= 0.05) { dur = d; break; } }
  }
  var blur = 16, mblur;
  var shRe = /box-shadow\s*:\s*([^;}]+)/g;
  while ((mblur = shRe.exec(css))) {
    var seg = splitTop(mblur[1])[0] || "";
    var lens = seg.match(/(-?[0-9.]+)px/g) || [];
    if (lens.length >= 3) { var b = Math.abs(parseFloat(lens[2])); if (b > 0) { blur = b; break; } }
  }
  m.metrics = { radius: rad, dur: dur, blur: blur };
  return m.metrics;
}

export function fmtSec(n) {
  var s = Math.round(n * 1000) / 1000;
  return (s % 1 === 0 ? s.toFixed(0) : String(s)) + "s";
}

export function buildPresets() {
  pgPresets.textContent = "";
  PRESETS.forEach(function (hex) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "pg-preset";
    b.dataset.color = hex;
    b.style.background = hex;
    b.title = hex.toUpperCase();
    b.setAttribute("aria-label", "Use " + hex);
    b.addEventListener("click", function () { setColor(hex, true); });
    pgPresets.appendChild(b);
  });
}

export function ctrlApplies(key, m) {
  var c = content(m), css = c.rawCss, html = c.html;
  switch (key) {
    case "radius":
      return /border-radius\s*:\s*(?!999px)(?!50%)[0-9.]+px/.test(css);
    case "speed":
      return /(?:animation|transition)(?:-duration)?[^;}]*[0-9.]+m?s\b/.test(css);
    case "glow":
      return /--accent-glow|--accent-soft/.test(css) ||
        scaleGlowLayers(css, 100) !== css || /<canvas/i.test(html);
    case "blur":
      return /box-shadow|text-shadow|backdrop-filter|blur\(/.test(css) || /<canvas/i.test(html);
    case "tilt":
      return true;
    default:
      return false;
  }
}

export function buildControls(m) {
  pgControls.textContent = "";
  var wanted = CAT_CONTROLS[m.cat] || CAT_CONTROLS["More pieces"];
  var keys = wanted.filter(function (k) { return ctrlApplies(k, m); });
  /* Every piece gets at least one real slider: tilt is a stage effect that
     works for any piece, on a mouse or a finger. */
  if (!keys.length) keys = ["tilt"];
  PG.ctrlKeys = keys;
  keys.forEach(function (key) {
    var d = CTRL_DEFS[key];
    var wrap = document.createElement("div");
    wrap.className = "ctl";
    var top = document.createElement("div");
    top.className = "ctl-top";
    var lab = document.createElement("label");
    lab.className = "ctl-label";
    lab.textContent = d.label;
    lab.htmlFor = "ctl-" + key;
    var val = document.createElement("output");
    val.className = "ctl-val";
    top.appendChild(lab); top.appendChild(val);
    var input = document.createElement("input");
    input.type = "range";
    input.id = "ctl-" + key;
    input.min = d.min; input.max = d.max; input.step = d.step;
    input.value = PG.tune[d.key];
    input.setAttribute("aria-label", d.label);
    var hint = document.createElement("p");
    hint.className = "ctl-hint";
    hint.textContent = d.hint;
    function paint() {
      val.textContent = d.fmt(parseFloat(input.value));
      input.style.background = "linear-gradient(90deg, " + currentPal().a + " " +
        ((parseFloat(input.value) - d.min) / (d.max - d.min) * 100).toFixed(1) + "%, #e3d6b6 " +
        ((parseFloat(input.value) - d.min) / (d.max - d.min) * 100).toFixed(1) + "%)";
    }
    input.addEventListener("input", function () {
      PG.tune[d.key] = parseFloat(input.value);
      paint();
      repaint();
    });
    wrap.appendChild(top); wrap.appendChild(input); wrap.appendChild(hint);
    pgControls.appendChild(wrap);
    paint();
  });
  if (!keys.length) {
    var note = document.createElement("p");
    note.className = "ctl-hint";
    note.textContent = "This piece is static: colour is its only prop. Its code still carries the colour you pick.";
    pgControls.appendChild(note);
  }
  pgControlsSec.hidden = false;}

export function syncControls() {
  PG.ctrlKeys.forEach(function (key) {
    var d = CTRL_DEFS[key];
    var input = document.getElementById("ctl-" + key);
    if (!input) return;
    input.value = PG.tune[d.key];
    var out = input.parentNode.querySelector(".ctl-val");
    if (out) out.textContent = d.fmt(PG.tune[d.key]);
    var pct = ((parseFloat(input.value) - d.min) / (d.max - d.min) * 100).toFixed(1);
    input.style.background = "linear-gradient(90deg, " + currentPal().a + " " + pct + "%, #e3d6b6 " + pct + "%)";
  });
}

export function syncColor() {
  pgColor.value = PG.color;
  pgHex.value = PG.color.toUpperCase();
  pgPickerBackground();
  document.querySelectorAll(".pg-preset").forEach(function (b) {
    b.classList.toggle("on", b.dataset.color.toLowerCase() === PG.color);
  });
}

export function pgPickerBackground() {
  var pick = document.querySelector(".pg-picker");
  if (pick) pick.style.background = PG.color;
}

export function setColor(hex, quiet) {
  hex = (hex || "").trim().toLowerCase();
  if (!/^#?[0-9a-f]{6}$/.test(hex)) return false;
  if (hex.charAt(0) !== "#") hex = "#" + hex;
  PG.color = hex;
  repaint();
  if (!quiet) toast("Colour " + hex.toUpperCase() + " applied to this component");
  return true;
}
