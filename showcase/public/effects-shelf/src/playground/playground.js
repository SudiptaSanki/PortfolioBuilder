import { BY_ID, TOTAL, defaultColor } from "../core/engine.js";
import { paletteFor, glowRgba, tuneCss, setPaletteVars, varsBlock } from "../core/live-tokens.js";
import { exportContent } from "../exporters/index.js";
import { toCss } from "../exporters/css.js";
import { toTailwind } from "../exporters/tailwind.js";
import { toReact } from "../exporters/react.js";
import { toNext } from "../exporters/nextjs.js";
import { toJs } from "../exporters/js.js";
import { toast, copyText, badge } from "../core/ui.js";
import { apply, hasRendered } from "../core/filters.js";
import { PG, pg, pgPanel, pgTitle, pgBadges, pgNote, pgStage, pgCanvas, pgTokens, pgCode, pgCodeTabs, pgCopy, pgCodePane, previewPane, sidePane, pgSurface, pgStyle, defaultTune, currentPal } from "./state.js";
import { buildPresets, buildControls, syncControls, syncColor, setColor, baseMetrics, fmtSec } from "./controls.js";
import { applySurfaceToStage, remountPreview, rebuildPreview, previewCss } from "./replay.js";
import { initA11y, updateContrast } from "./a11y.js";
import { setKitButtonId } from "../kit/kit.js";
import { toggleKit } from "../kit/store.js";
import { fitInto } from "../core/fit.js";

/* ============================================================
   PLAYGROUND — the per-component studio: header, tokens, the six
   code flavours, open/close routing and keyboard handling.
   ============================================================ */

export function pgIdFromHash() {
  var m = /^#playground\/(.+)$/.exec(location.hash || "");
  return m ? decodeURIComponent(m[1]) : null;
}

export function fillHeader(m) {
  pgTitle.textContent = m.name;
  pgBadges.textContent = "";
  pgBadges.appendChild(badge(m.cat));
  pgBadges.appendChild(badge(m.frame ? "Mobile frame" : (m.js ? "Interactive JS" : "Pure CSS"), "b-eng" + (m.js ? " b-js" : "")));
  if (m.motion) pgBadges.appendChild(badge("◈ " + m.motion, "b-motion"));
  (m.spec || []).slice(0, 3).forEach(function (s) { pgBadges.appendChild(badge(s)); });
  var idb = badge("#" + m.id, "b-eng");
  pgBadges.appendChild(idb);
  pgNote.textContent = m.note || "";
  pgNote.hidden = !m.note;
  document.title = m.name + " | Effects Shelf playground";
}

export function applyTuning() {
  if (!PG.m) return;
  var pal = currentPal();
  setPaletteVars(pgCanvas, pal);
  /* the same tokens the table documents are published on the preview root */
  var met = baseMetrics(PG.m);
  var spd = Math.max(0.05, PG.tune.spd || 1);
  pgCanvas.style.setProperty("--radius", (Math.round(met.radius * PG.tune.rf * 10) / 10) + "px");
  pgCanvas.style.setProperty("--speed", fmtSec(met.dur / spd));
  pgCanvas.style.setProperty("--speed-factor", String(spd));
  pgCanvas.style.setProperty("--glow-factor", (PG.tune.glow / 70).toFixed(3));
  pgCanvas.style.setProperty("--blur", (Math.round(met.blur * PG.tune.blur * 10) / 10) + "px");
  pgCanvas.style.setProperty("--tilt", PG.tune.tilt + "deg");
  pgStyle.textContent = previewCss(pal);
  /* Sync JS Web Animations API timelines without double-scaling CSS animations */
  if (typeof pgCanvas.getAnimations === "function") {
    pgCanvas.getAnimations({ subtree: true }).forEach(function (anim) {
      if (typeof CSSAnimation !== "undefined" && anim instanceof CSSAnimation) return;
      try { anim.playbackRate = spd; } catch (e) {}
    });
  }
  /* Give immediate 3D perspective feedback when dragging the Tilt depth slider */
  if (PG.tune.tilt > 0) {
    pgCanvas.style.transform = "perspective(1000px) rotateX(" + (PG.tune.tilt * 0.35).toFixed(2) +
      "deg) rotateY(" + (-PG.tune.tilt * 0.45).toFixed(2) + "deg)";
  } else if (pgCanvas.style.transform) {
    pgCanvas.style.transform = "";
  }
  /* Notify mounted JS/canvas demos so offscreen-buffered or still canvases repaint live */
  try {
    pgCanvas.dispatchEvent(new CustomEvent("pg:tune", { detail: { pal: pal, tune: PG.tune } }));
  } catch (e) {}
  syncColor();
  renderTokens(pal);
  renderCode(pal);
  updateContrast();
  fitPreview();
}

/* The stage is fixed and the piece is not: scale it down instead of
   cropping it, on every screen from a 360px phone to a wide desktop. */
export function fitPreview() {
  if (!PG.m) return;
  var target = pgCanvas.firstElementChild;
  if (!target) return;
  fitInto(pgStage, target, { min: 0.3 });
}

export function renderTokens(pal) {
  var m = PG.m, met = baseMetrics(m), rows = [];
  rows.push(["--accent", pal.a.toUpperCase(), PG.defColor.toUpperCase()]);
  rows.push(["--accent-glow", pal.ag, glowRgba(PG.defColor, 70)]);
  if (PG.tune.rf !== 1 || PG.ctrlKeys.indexOf("radius") !== -1) {
    rows.push(["--radius", (Math.round(met.radius * PG.tune.rf * 10) / 10) + "px", met.radius + "px"]);
  }
  if (PG.ctrlKeys.indexOf("speed") !== -1) {
    rows.push(["--speed", fmtSec(met.dur / Math.max(0.05, PG.tune.spd || 1)), fmtSec(met.dur)]);
  }
  if (PG.ctrlKeys.indexOf("blur") !== -1) {
    rows.push(["--blur", (Math.round(met.blur * PG.tune.blur * 10) / 10) + "px", met.blur + "px"]);
  }
  if (PG.ctrlKeys.indexOf("tilt") !== -1) {
    rows.push(["--tilt", PG.tune.tilt + "deg", "0deg"]);
  }
  pgTokens.textContent = "";
  rows.forEach(function (r) {
    var tr = document.createElement("tr");
    var tk = document.createElement("td");
    tk.textContent = r[0];
    var val = document.createElement("td");
    var live = document.createElement("span");
    live.className = "tv";
    live.textContent = r[1];
    var def = document.createElement("span");
    def.className = "td";
    def.textContent = "default " + r[2];
    val.appendChild(live);
    val.appendChild(def);
    tr.appendChild(tk);
    tr.appendChild(val);
    pgTokens.appendChild(tr);
  });
}

export function codeParts(pal) {
  if (!PG.m) return [];
  var ex = exportContent(PG.m, pal, PG.tune, { customColor: PG.color !== PG.defColor });
  var parts = [
    ["HTML", ex.html],
    ["CSS", ex.css + "\n\n" + varsBlock(pal)],
    ["Tailwind", toTailwind(ex, pal)],
    ["React JSX", toReact(PG.m, ex)],
    ["Next.js", toNext(PG.m, ex)]
  ];
  if (ex.js) parts.push(["JS", toJs(PG.m, ex)]);
  return parts;
}

export function buildCodeTabs(parts) {
  pgCodeTabs.textContent = "";
  if (!parts.some(function (p) { return p[0] === PG.flavour; })) PG.flavour = "HTML";
  parts.forEach(function (p) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "pg-ctab" + (p[0] === PG.flavour ? " active" : "");
    b.textContent = p[0];
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", p[0] === PG.flavour ? "true" : "false");
    b.addEventListener("click", function () {
      PG.flavour = p[0];
      pgCodeTabs.querySelectorAll(".pg-ctab").forEach(function (x) {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-selected", x === b ? "true" : "false");
      });
      paintCode();
    });
    pgCodeTabs.appendChild(b);
  });
}

export function paintCode() {
  if (!PG.m) return;
  var pal = currentPal();
  var parts = codeParts(pal);
  PG.codeCache = parts;
  var active = parts.filter(function (p) { return p[0] === PG.flavour; })[0] || parts[0];
  pgCode.innerHTML = highlight(active[1], PG.flavour);
  pgCopy.textContent = "Copy " + active[0];
}

export function renderCode(pal) {
  if (pgCodePane.hidden) return;
  var parts = codeParts(pal);
  /* keep the tab set in sync when a piece gains/loses a JS tab */
  if (!pgCodeTabs.children.length || pgCodeTabs.children.length !== parts.length) buildCodeTabs(parts);
  PG.codeCache = parts;
  var active = parts.filter(function (p) { return p[0] === PG.flavour; })[0] || parts[0];
  PG.flavour = active[0];
  pgCode.innerHTML = highlight(active[1], active[0]);
  pgCopy.textContent = "Copy " + active[0];
}

export function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

var HL_RE = new RegExp([
  "(\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*|&lt;!--[\\s\\S]*?--&gt;)",              /* 1 comment */
  "(&quot;(?:[^&]|&(?!quot;))*&quot;|'(?:[^'\\\\]|\\\\.)*')",                     /* 2 string */
  "(&lt;\\/?[A-Za-z][\\w-]*)",                                                    /* 3 tag */
  "((?<=\\s)[\\w-]+(?==))",                                                       /* 4 attr */
  "((?<=^|[\\s;{])(?:--[\\w-]+|[a-z-]+)(?=\\s*:))",                               /* 5 property / var */
  "(\\b(?:function|const|let|var|return|if|else|for|forEach|new|this|document|window|true|false|null|export|import|useEffect|useRef)\\b)", /* 6 keyword */
  "(\\b\\d*\\.?\\d+(?:px|rem|em|ms|s|deg|%|vh|vw|fr)?\\b)"                          /* 7 number */
].join("|"), "gm");

export function highlight(code, flavour) {
  var esc = escapeHtml(code);
  var isCss = flavour === "CSS";
  return esc.replace(HL_RE, function (mm, com, str, tag, attr, prop, key, num) {
    if (com) return '<span class="tk-com">' + com + "</span>";
    if (str) return '<span class="tk-str">' + str + "</span>";
    if (tag) return '<span class="tk-tag">' + tag + "</span>";
    if (attr) return '<span class="tk-attr">' + attr + "</span>";
    if (prop && (isCss || mm.charAt(0) !== " ")) return '<span class="tk-prop">' + prop + "</span>";
    if (key) return '<span class="tk-key">' + key + "</span>";
    if (num) return '<span class="tk-num">' + num + "</span>";
    return mm;
  });
}

export function openPlayground(idOrItem, opts) {
  opts = opts || {};
  var m = typeof idOrItem === "string" ? BY_ID[idOrItem] : idOrItem;
  if (!m) return false;

  var firstOpen = PG.m === null;
  PG.m = m;
  PG.defColor = defaultColor(m);
  PG.color = PG.defColor;
  PG.tune = defaultTune();
  PG.surface = "dark";
  PG.tab = "preview";
  PG.flavour = "HTML";
  PG.mode = opts.standalone ? "standalone" : "overlay";

  fillHeader(m);
  setKitButtonId(m.id);
  buildPresets();
  buildControls(m);
  syncColor();
  pgSurface.querySelectorAll("button").forEach(function (b) {
    var on = b.dataset.surface === "dark";
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  applySurfaceToStage();
  pgStage.scrollTop = 0;
  var body = document.getElementById("pgBody");
  if (body) body.scrollTop = 0;
  setTab("preview");

  pg.hidden = false;
  pg.classList.toggle("standalone", !!opts.standalone);
  pg.classList.toggle("has-frame", !!m.frame);
  document.body.classList.toggle("pg-standalone", !!opts.standalone);
  if (!opts.standalone) {
    if (firstOpen) PG.scrollY = window.scrollY;
    document.body.style.overflow = "hidden";
    PG.returnFocus = document.activeElement;
  }
  rebuildPreview();
  requestAnimationFrame(function () { fitPreview(); });
  if (!opts.fromHash) {
    try { history.pushState({ pg: m.id }, "", "#playground/" + encodeURIComponent(m.id)); }
    catch (e) { location.hash = "playground/" + encodeURIComponent(m.id); }
  }
  setTimeout(function () { try { pgPanel.focus({ preventScroll: true }); } catch (e) {} }, 40);
  return true;
}

export function closePlayground(opts) {
  opts = opts || {};
  if (pg.hidden) return;
  pg.hidden = true;
  document.body.classList.remove("pg-standalone");
  pg.classList.remove("standalone");
  document.body.style.overflow = "";
  pgStyle.textContent = "";
  pgCanvas.textContent = "";
  PG.m = null;
  PG.mount = null;
  PG.color = "";
  PG.codeCache = null;
  document.title = "Effects Shelf | " + TOTAL.toLocaleString("en-US") + " CSS & JS components, live and copyable";
  if (!hasRendered()) apply();
  if (location.hash) {
    try { history.replaceState(null, "", location.pathname + location.search); }
    catch (e) { location.hash = ""; }
  }
  if (PG.mode === "overlay" && !opts.keepScroll) window.scrollTo(0, PG.scrollY);
  if (PG.returnFocus && PG.returnFocus.focus) { try { PG.returnFocus.focus(); } catch (e) {} }
  PG.returnFocus = null;
}

export function setTab(tab) {
  PG.tab = tab;
  pgPanel.querySelectorAll(".pg-tab").forEach(function (b) {
    var on = b.dataset.tab === tab;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });
  var isCode = tab === "code";
  pg.classList.toggle("is-code", isCode);
  previewPane.hidden = isCode;
  sidePane.hidden = isCode;
  pgCodePane.hidden = !isCode;
  if (isCode) {
    var parts = codeParts(currentPal());
    buildCodeTabs(parts);
    paintCode();
    var pane = document.getElementById("pgCodePane");
    if (pane) pane.scrollTop = 0;
  }
}

export function bindTilt() {
  var tiltRAF = 0, tiltTX = 0, tiltTY = 0;
  function point(e) {
    if (!PG.m || !PG.tune.tilt) {
      if (pgCanvas.style.transform) pgCanvas.style.transform = "";
      return;
    }
    var r = pgStage.getBoundingClientRect();
    var nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    var ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    tiltTX = -ny * PG.tune.tilt;
    tiltTY = nx * PG.tune.tilt;
    if (!tiltRAF) {
      tiltRAF = requestAnimationFrame(function () {
        tiltRAF = 0;
        if (!PG.m || !PG.tune.tilt) return;
        pgCanvas.style.transform = "perspective(1000px) rotateX(" + tiltTX.toFixed(2) + "deg) rotateY(" + tiltTY.toFixed(2) + "deg)";
      });
    }
  }
  function release() {
    if (tiltRAF) { cancelAnimationFrame(tiltRAF); tiltRAF = 0; }
    if (PG.m && PG.tune.tilt > 0) {
      pgCanvas.style.transform = "perspective(1000px) rotateX(" + (PG.tune.tilt * 0.35).toFixed(2) +
        "deg) rotateY(" + (-PG.tune.tilt * 0.45).toFixed(2) + "deg)";
    } else {
      pgCanvas.style.transform = "";
    }
  }
  /* pointer events cover a mouse and a finger alike, so the tilt
     slider is a real control on a phone too. */
  pgStage.addEventListener("pointermove", point);
  pgStage.addEventListener("pointerdown", point);
  pgStage.addEventListener("pointerleave", release);
  pgStage.addEventListener("pointerup", release);
  pgStage.addEventListener("pointercancel", release);
}

/* Attach the studio's own controls. Called once by main.js. */
export function initPlayground() {
  pgColor.addEventListener("input", function () { setColor(pgColor.value, true); });
  pgColor.addEventListener("change", function () { setColor(pgColor.value); });
  pgHex.addEventListener("change", function () {
    if (!setColor(pgHex.value)) { pgHex.value = PG.color.toUpperCase(); toast("Enter a hex colour like #6D28D9"); }
  });
  pgHex.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); pgHex.blur(); }
  });
  pgSurface.querySelectorAll("button").forEach(function (b) {
    b.addEventListener("click", function () {
      PG.surface = b.dataset.surface;
      pgSurface.querySelectorAll("button").forEach(function (x) {
        x.classList.toggle("on", x === b);
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      applySurfaceToStage();
      updateContrast();
    });
  });
  pgPanel.querySelectorAll(".pg-tab").forEach(function (b) {
    b.addEventListener("click", function () { setTab(b.dataset.tab); });
  });
  document.getElementById("pgReplay").addEventListener("click", function () {
    remountPreview();
    toast("Replayed from the start");
  });
  var kitBtn = document.getElementById("pgKit");
  if (kitBtn) {
    kitBtn.addEventListener("click", function () {
      if (!PG.m) return;
      var on = toggleKit(PG.m.id);
      toast(on ? PG.m.name + " added to the kit" : PG.m.name + " removed from the kit");
    });
  }
  var sendStudioBtn = document.getElementById("pgSendStudio");
  if (sendStudioBtn) {
    sendStudioBtn.addEventListener("click", function () {
      if (!PG.m) return;
      var pal = currentPal();
      var bundle = exportContent(PG.m, pal, PG.tune, { customColor: PG.color !== PG.defColor });
      var tokenCss = pal && pal.bg ? varsBlock(pal) + "\n" : "";
      var payload = {
        id: PG.m.id,
        name: PG.m.name,
        category: PG.m.cat,
        html: bundle.html || "",
        css: tokenCss + (bundle.css || ""),
        js: bundle.js || "",
        jsMode: "scoped-root"
      };
      try {
        localStorage.setItem("pb:pending-studio-component", JSON.stringify(payload));
      } catch (e) {}
      if (window.parent && window.parent !== window) {
        try {
          window.parent.postMessage({ type: "pb-add-to-studio", component: payload }, window.location.origin);
          toast("Added " + PG.m.name + " to Visual Page Studio");
          return;
        } catch (e) {}
      }
      window.open("/labs/?mode=studio", "_blank", "noopener");
    });
  }
  initA11y();
  document.getElementById("pgReset").addEventListener("click", function () {
    PG.color = PG.defColor;
    PG.tune = defaultTune();
    syncControls();
    remountPreview();
    toast("Reset to defaults");
  });
  var pgClose = document.getElementById("pgClose");
  document.getElementById("pgBack").addEventListener("click", function () { closePlayground(); });
  pgClose.addEventListener("click", function () { closePlayground(); });
  document.getElementById("pgBackdrop").addEventListener("click", function () { closePlayground(); });
  document.getElementById("pgNewWin").addEventListener("click", function () {
    if (!PG.m) return;
    var base = location.href.split("#")[0];
    var url = base + "#playground/" + encodeURIComponent(PG.m.id);
    var w = null;
    try { w = window.open(url, "_blank", "noopener"); } catch (e) { w = null; }
    if (!w) {
      toast("Pop-up blocked: open " + url + " in a new tab");
      try { history.replaceState({ pg: PG.m.id }, "", "#playground/" + encodeURIComponent(PG.m.id)); } catch (e) {}
    } else {
      toast("Opened in a new window");
    }
  });
  pgCopy.addEventListener("click", function () {
    var parts = PG.codeCache || codeParts(currentPal());
    var active = parts.filter(function (p) { return p[0] === PG.flavour; })[0] || parts[0];
    copyText(active[1], active[0], PG.color);
  });
  document.addEventListener("keydown", function (e) {
    if (pg.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closePlayground(); return; }
    if (e.key !== "Tab") return;
    var f = Array.prototype.filter.call(
      pgPanel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])'),
      function (el) { return el.offsetParent !== null; }
    );
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === pgPanel)) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  });
  bindTilt();
  var jump = document.getElementById("pgJump");
  if (jump) {
    jump.addEventListener("click", function () {
      if (PG.tab !== "preview") setTab("preview");
      var side = document.getElementById("pgSide");
      if (side) side.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  var fitTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(fitTimer);
    fitTimer = setTimeout(fitPreview, 160);
  });
}

/* Read-only handles for the router, the console and QA. */
export function currentId() { return PG.m ? PG.m.id : null; }
export function currentFlavour() { return PG.flavour; }
export function currentTab() { return PG.tab; }
export function currentTune() { return PG.tune; }
export function currentColor() { return PG.color; }
export function codeCache() { return PG.codeCache; }
