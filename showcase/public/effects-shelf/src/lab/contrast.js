/* ============================================================
   CONTRAST — WCAG 2.1 and APCA readouts for a palette.
   WCAG: (L1+.05)/(L2+.05) on relative luminance.
   APCA: Andrew Somers' 0.0.98G-4g constants, as published for the
   W3C silver draft. APCA scores are polarity-aware (dark text on a
   light ground and light on dark are not the same number).
   ============================================================ */

function rgb(h) {
  h = String(h || "").replace("#", "");
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  return [parseInt(h.slice(0, 2), 16) || 0, parseInt(h.slice(2, 4), 16) || 0, parseInt(h.slice(4, 6), 16) || 0];
}

export function relLum(hex) {
  var c = rgb(hex).map(function (v) {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

export function wcag(fg, bg) {
  var a = relLum(fg), b = relLum(bg);
  var hi = Math.max(a, b), lo = Math.min(a, b);
  return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
}

export function wcagGrade(ratio) {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "AA large";
  return "Fail";
}

/* ---- APCA 0.0.98G - 4g ---- */
var MAIN_TRC = 2.4;
var Rco = 0.2126729, Gco = 0.7151522, Bco = 0.0721750;
var normBG = 0.56, normTXT = 0.57, revTXT = 0.62, revBG = 0.65;
var blkThrs = 0.022, blkClmp = 1.414;
var scaleBoW = 1.14, scaleWoB = 1.14;
var loBoWoffset = 0.027, loWoBoffset = 0.027;
var deltaYmin = 0.0005, loClip = 0.1;

function apcaY(hex) {
  var c = rgb(hex);
  var y = Math.pow(c[0] / 255, MAIN_TRC) * Rco +
    Math.pow(c[1] / 255, MAIN_TRC) * Gco +
    Math.pow(c[2] / 255, MAIN_TRC) * Bco;
  return y < blkThrs ? y + Math.pow(blkThrs - y, blkClmp) : y;
}

export function apca(txtHex, bgHex) {
  var txtY = apcaY(txtHex), bgY = apcaY(bgHex);
  if (Math.abs(bgY - txtY) < deltaYmin) return 0;
  var out;
  if (bgY > txtY) {
    var sapc = (Math.pow(bgY, normBG) - Math.pow(txtY, normTXT)) * scaleBoW;
    out = sapc < loClip ? 0 : sapc - loBoWoffset;
  } else {
    var sapc2 = (Math.pow(bgY, revBG) - Math.pow(txtY, revTXT)) * scaleWoB;
    out = sapc2 > -loClip ? 0 : sapc2 + loWoBoffset;
  }
  return Math.round(out * 1000) / 10;
}

/* APCA's own use guidance for 400-weight text. */
export function apcaGrade(lc) {
  var a = Math.abs(lc);
  if (a >= 90) return "body 12px+";
  if (a >= 75) return "body 15px+";
  if (a >= 60) return "large 24px+";
  if (a >= 45) return "headline only";
  if (a >= 30) return "non-text";
  return "insufficient";
}

/* One line for a pair: WCAG ratio, its grade, and APCA Lc. */
export function pair(fg, bg) {
  var w = wcag(fg, bg);
  var lc = apca(fg, bg);
  return { wcag: w, grade: wcagGrade(w), apca: lc, apcaGrade: apcaGrade(lc) };
}

/* The four pairs the Page Lab reports for a palette. */
export function paletteReport(tk) {
  return [
    { key: "text", label: "Body text on canvas", fg: tk.text, bg: tk.bg },
    { key: "text-surface", label: "Body text on surface", fg: tk.text, bg: tk.surface },
    { key: "muted", label: "Muted text on canvas", fg: tk.muted, bg: tk.bg },
    { key: "accent", label: "Accent on surface", fg: tk.accent, bg: tk.surface }
  ].map(function (p) {
    var r = pair(p.fg, p.bg);
    return { key: p.key, label: p.label, fg: p.fg, bg: p.bg, wcag: r.wcag, grade: r.grade, apca: r.apca, apcaGrade: r.apcaGrade };
  });
}
