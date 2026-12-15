import { previewContent } from "../exporters/index.js";
import { setPaletteVars, tuneCss, scopeCssToRoot } from "../core/live-tokens.js";
import { wireCurated } from "./wire-demo.js";
import { PG, pgCanvas, pgStage, pgStyle, currentPal } from "./state.js";

/* ============================================================
   REPLAY — mounting a piece into the stage and starting its
   animation timeline over, from the first frame.

   The stage painting lives in playground.js; it is handed in here
   through setMountedHook() so this module never imports it back.
   ============================================================ */

var onMounted = function () {};
export function setMountedHook(fn) { if (typeof fn === "function") onMounted = fn; }

export function applySurfaceToStage() {
  pgStage.classList.toggle("is-dark", PG.surface === "dark");
  pgStage.classList.toggle("is-neutral", PG.surface === "neutral");
  pgStage.classList.toggle("is-light", PG.surface === "light");
}

export function remountPreview() {
  if (!PG.m) return;
  pgStyle.textContent = "";
  pgCanvas.textContent = "";
  pgCanvas.style.transform = "";
  void pgCanvas.offsetWidth;
  rebuildPreview();
}

export function rebuildPreview() {
  if (!PG.m) return;
  var pal = currentPal();
  PG.raw = previewContent(PG.m, pal, PG.tune);
  pgCanvas.innerHTML = "";
  var mount = pgCanvas;
  if (PG.m.frame) {
    /* mobile pieces live in their phone shell here, exactly as on the shelf */
    mount = document.createElement("div");
    mount.className = "phone-frame";
    pgCanvas.appendChild(mount);
  }
  mount.innerHTML = PG.raw.html;
  PG.mount = mount;
  setPaletteVars(pgCanvas, pal);
  pgCanvas.style.transform = "";
  onMounted();
  /* wire after the markup is in the DOM */
  if (PG.m.kind === "curated") {
    try { wireCurated(PG.m.id, pgCanvas); } catch (err) { console.warn("wire failed:", PG.m.id, err); }
  } else if (PG.raw.js) {
    try { new Function("root", PG.raw.js)(pgCanvas); } catch (err) { console.warn("wire failed:", PG.m.id, err); }
  }
}

export function previewCss(pal) {
  var hasCanvas = /<canvas/i.test(PG.raw.html);
  var css = tuneCss(PG.raw.rawCss, pal, PG.tune, {
    customColor: PG.color !== PG.defColor,
    hasCanvas: hasCanvas
  });
  css = scopeCssToRoot(css, "#pgCanvas");
  if (hasCanvas) {
    var r = Math.round((PG.tune.glow / 100) * 18 * PG.tune.blur);
    if (r > 0) css += "\n#pgCanvas canvas{filter:drop-shadow(0 0 " + r + "px " + pal.ag + ")}";
    else css += "\n#pgCanvas canvas{filter:none}";
  }
  return css;
}
