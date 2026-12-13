/* Alpin Nord — studio
   Weather chart, eyes that follow, zoom-into-screen bench cam,
   validated contact form. */

import { qs, qsa, state, fmt, toast, initCommon, initSeg } from "./site.js";
import { weather } from "./data.js";

initCommon();

/* ---------------- weather ---------------- */

const wx = { ...weather };

function paintWeather() {
  qs("#wx-now").textContent = fmt.tempValue(wx.now);
  qs("#wx-now-unit").textContent = fmt.tempUnit();
  qs("#wx-wind").textContent = fmt.speed(wx.wind);
  qs("#wx-snow").textContent = fmt.snow(wx.snow);
  qs("#wx-pressure").textContent = state.units === "imperial"
    ? `${(wx.pressure * 0.02953).toFixed(2)} inHg`
    : `${wx.pressure} hPa`;
  qs("#wx-vis").textContent = state.units === "imperial"
    ? `${(wx.visibility * 0.621371).toFixed(1)} mi`
    : `${wx.visibility.toFixed(1)} km`;
  qs("#wx-hum").textContent = `${wx.humidity}%`;
  qs("#wx-min").textContent = fmt.temp(Math.min(...wx.series));
  qs("#wx-max").textContent = fmt.temp(Math.max(...wx.series));
  drawChart();
}

function drawChart() {
  const cv = qs("#wx-chart");
  if (!cv) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = cv.clientWidth || 600;
  const H = cv.clientHeight || 220;
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  const c = cv.getContext("2d");
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, W, H);

  const pad = { l: 38, r: 14, t: 16, b: 26 };
  const values = wx.series.map((v) => (state.units === "imperial" ? v * 9 / 5 + 32 : v));
  const min = Math.min(...values) - 1.5;
  const max = Math.max(...values) + 1.5;
  const x = (i) => pad.l + (i / (values.length - 1)) * (W - pad.l - pad.r);
  const y = (v) => pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b);

  c.font = "9px 'Commit Mono', monospace";
  c.textBaseline = "middle";

  for (let i = 0; i <= 4; i++) {
    const v = min + ((max - min) / 4) * i;
    const yy = y(v);
    c.strokeStyle = "rgba(15,30,51,.10)";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(pad.l, yy + 0.5);
    c.lineTo(W - pad.r, yy + 0.5);
    c.stroke();
    c.fillStyle = "#64748B";
    c.textAlign = "right";
    c.fillText(Math.round(v) + (state.units === "imperial" ? "°F" : "°"), pad.l - 7, yy);
  }

  const grad = c.createLinearGradient(0, pad.t, 0, H - pad.b);
  grad.addColorStop(0, "rgba(37,99,235,.22)");
  grad.addColorStop(1, "rgba(37,99,235,0)");

  c.beginPath();
  values.forEach((v, i) => (i ? c.lineTo(x(i), y(v)) : c.moveTo(x(i), y(v))));
  c.lineTo(x(values.length - 1), H - pad.b);
  c.lineTo(x(0), H - pad.b);
  c.closePath();
  c.fillStyle = grad;
  c.fill();

  c.beginPath();
  values.forEach((v, i) => (i ? c.lineTo(x(i), y(v)) : c.moveTo(x(i), y(v))));
  c.strokeStyle = "#2563EB";
  c.lineWidth = 1.8;
  c.lineJoin = "round";
  c.stroke();

  const nowIndex = 12;
  c.beginPath();
  c.arc(x(nowIndex), y(values[nowIndex]), 3.4, 0, Math.PI * 2);
  c.fillStyle = "#0F1E33";
  c.fill();
  c.beginPath();
  c.arc(x(nowIndex), y(values[nowIndex]), 6.5, 0, Math.PI * 2);
  c.strokeStyle = "rgba(15,30,51,.22)";
  c.lineWidth = 1;
  c.stroke();

  c.fillStyle = "#64748B";
  c.textAlign = "center";
  const labels = ["00", "03", "06", "09", "12", "15", "18", "21", "now"];
  labels.forEach((label, i) => {
    const idx = Math.min(values.length - 1, i * 3);
    c.fillText(label, x(idx), H - 10);
  });

}

paintWeather();
window.addEventListener("resize", () => drawChart());
document.addEventListener("an:units", paintWeather);

qs("#wx-refresh").addEventListener("click", () => {
  wx.now = Math.round((wx.now + (Math.random() - 0.5) * 1.2) * 10) / 10;
  wx.wind = Math.max(2, Math.round(wx.wind + (Math.random() - 0.5) * 4));
  wx.series = wx.series.map((v) => Math.round((v + (Math.random() - 0.5) * 0.8) * 10) / 10);
  paintWeather();
  const stamp = qs("#wx-stamp");
  if (stamp) stamp.textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Oslo" });
  toast("Station refreshed", "Voss-3 answered in 240 ms. Readings drift within a degree.", "good", 2800);
});

/* ---------------- eyes that follow ---------------- */

function initMascot() {
  const card = qs("#mascot");
  if (!card) return;
  const pupils = qsa(".eye-ball", card);
  const head = qs("#mascot-head", card);
  const readX = qs("#eye-read-x");
  const readY = qs("#eye-read-y");
  if (!pupils.length) return;

  let tx = 0, ty = 0, cx = 0, cy = 0;
  let raf = 0;
  let active = false;

  const amp = 4.2;

  const move = (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.55;
    tx = Math.max(-1, Math.min(1, px * 2));
    ty = Math.max(-1, Math.min(1, py * 2));
    if (readX) readX.textContent = (tx * 100).toFixed(0);
    if (readY) readY.textContent = (ty * 100).toFixed(0);
    active = true;
  };

  const tick = () => {
    cx += (tx - cx) * 0.16;
    cy += (ty - cy) * 0.16;
    pupils.forEach((p) => {
      p.style.transform = `translate(${(cx * amp).toFixed(2)}px, ${(cy * amp * 0.8).toFixed(2)}px)`;
    });
    if (head) head.style.transform = `rotate(${(cx * 2.2).toFixed(2)}deg) translateX(${(cx * 3).toFixed(1)}px)`;
    if (active) raf = requestAnimationFrame(tick);
  };

  card.dataset.mascotReady = "1";
  card.addEventListener("pointermove", move);
  card.addEventListener("pointerenter", () => {
    active = true;
    raf = requestAnimationFrame(tick);
  });
  card.addEventListener("pointerleave", () => {
    tx = 0;
    ty = 0;
    active = false;
    raf = requestAnimationFrame(tick);
    if (readX) readX.textContent = "0";
    if (readY) readY.textContent = "0";
  });
  card.addEventListener("click", () => {
    card.classList.add("is-patted");
    toast("Ulv blinked", "The studio fox does not do tricks. He does accept an ear scratch.", "", 2600);
    setTimeout(() => card.classList.remove("is-patted"), 900);
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const blink = () => {
      card.classList.add("is-blinking");
      setTimeout(() => card.classList.remove("is-blinking"), 150);
      setTimeout(blink, 2600 + Math.random() * 3600);
    };
    setTimeout(blink, 1800);
  }
}
initMascot();

/* ---------------- zoom into the screen ---------------- */

const CAMS = {
  bench: "Bench cam · west window",
  ridge: "Ridge cam · north col",
  pack: "Pack cam · flat lay"
};

function initCam() {
  const screen = qs("#cam-screen");
  const lens = qs("#cam-lens");
  const lensCv = qs("#cam-lens-canvas");
  const frame = qs("#cam-frame");
  const coords = qs("#cam-coords");
  const zoomLabel = qs("#cam-zoom");
  if (!screen || !lens || !lensCv) return;

  const scene = document.createElement("canvas");
  const SW = 640;
  const SH = 400;
  scene.width = SW;
  scene.height = SH;
  const sctx = scene.getContext("2d");

  let cam = "bench";
  let lensOn = true;
  let inside = false;
  const updateLens = () => lens.classList.toggle("is-on", lensOn && inside);

  function drawBench() {
    const g = sctx.createLinearGradient(0, 0, 0, SH);
    g.addColorStop(0, "#16304A");
    g.addColorStop(1, "#0A1B2B");
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, SW, SH);

    // wall shelf
    sctx.fillStyle = "rgba(240,246,250,.08)";
    sctx.fillRect(360, 96, 250, 6);
    sctx.fillStyle = "rgba(240,246,250,.18)";
    sctx.fillRect(386, 66, 34, 30);
    sctx.fillRect(430, 76, 26, 20);
    sctx.fillStyle = "#10B981";
    sctx.fillRect(446, 62, 12, 24);
    sctx.fillStyle = "rgba(240,246,250,.12)";
    sctx.fillRect(476, 56, 44, 40);

    // window with layered ridge
    sctx.fillStyle = "#0E2438";
    sctx.fillRect(40, 36, 300, 196);
    const sky = sctx.createLinearGradient(0, 40, 0, 228);
    sky.addColorStop(0, "#8CB9D8");
    sky.addColorStop(1, "#E4F1F8");
    sctx.fillStyle = sky;
    sctx.fillRect(48, 44, 284, 180);
    sctx.fillStyle = "#A7C1D5";
    sctx.beginPath();
    sctx.moveTo(48, 178); sctx.lineTo(112, 120); sctx.lineTo(158, 160);
    sctx.lineTo(224, 88); sctx.lineTo(292, 168); sctx.lineTo(332, 142);
    sctx.lineTo(332, 224); sctx.lineTo(48, 224); sctx.closePath(); sctx.fill();
    sctx.fillStyle = "#5C7F99";
    sctx.beginPath();
    sctx.moveTo(48, 202); sctx.lineTo(120, 168); sctx.lineTo(176, 196);
    sctx.lineTo(248, 148); sctx.lineTo(332, 200); sctx.lineTo(332, 224); sctx.lineTo(48, 224);
    sctx.closePath(); sctx.fill();
    sctx.fillStyle = "#EAF4FB";
    sctx.beginPath(); sctx.moveTo(224, 88); sctx.lineTo(244, 112); sctx.lineTo(204, 112); sctx.closePath(); sctx.fill();
    sctx.fillStyle = "#F2FAFD";
    sctx.beginPath();
    sctx.moveTo(48, 212); sctx.quadraticCurveTo(180, 200, 332, 214);
    sctx.lineTo(332, 224); sctx.lineTo(48, 224); sctx.closePath(); sctx.fill();
    sctx.strokeStyle = "rgba(15,30,51,.5)";
    sctx.lineWidth = 3;
    sctx.strokeRect(40, 36, 300, 196);
    sctx.beginPath(); sctx.moveTo(190, 36); sctx.lineTo(190, 232); sctx.stroke();
    sctx.beginPath(); sctx.moveTo(40, 134); sctx.lineTo(340, 134); sctx.stroke();
    sctx.strokeStyle = "rgba(240,246,250,.35)";
    sctx.lineWidth = 1;
    sctx.strokeRect(46, 42, 288, 184);

    // bench top
    sctx.fillStyle = "#7A5535";
    sctx.fillRect(0, 300, SW, 100);
    sctx.fillStyle = "#8A6241";
    sctx.fillRect(0, 300, SW, 7);
    sctx.strokeStyle = "rgba(15,30,51,.16)";
    sctx.lineWidth = 1;
    for (let i = 0; i < 7; i++) {
      sctx.beginPath();
      sctx.moveTo(0, 318 + i * 12);
      sctx.bezierCurveTo(180, 316 + i * 12, 420, 322 + i * 12, 640, 318 + i * 12);
      sctx.stroke();
    }

    // cutting mat
    sctx.fillStyle = "#1F4A44";
    sctx.fillRect(360, 246, 190, 56);
    sctx.strokeStyle = "rgba(240,246,250,.25)";
    for (let x = 0; x < 190; x += 14) {
      sctx.beginPath(); sctx.moveTo(360 + x, 246); sctx.lineTo(360 + x, 302); sctx.stroke();
    }
    for (let y = 0; y < 56; y += 14) {
      sctx.beginPath(); sctx.moveTo(360, 246 + y); sctx.lineTo(550, 246 + y); sctx.stroke();
    }

    // ice axe on the mat
    sctx.save();
    sctx.translate(404, 288);
    sctx.rotate(-0.38);
    sctx.fillStyle = "#C9D8E4";
    sctx.fillRect(-4, -48, 8, 76);
    sctx.fillStyle = "#0F1E33";
    sctx.beginPath();
    sctx.moveTo(-4, -48); sctx.lineTo(30, -44); sctx.lineTo(26, -34); sctx.lineTo(-2, -38);
    sctx.closePath(); sctx.fill();
    sctx.fillStyle = "#2563EB";
    sctx.fillRect(-6, -22, 12, 8);
    sctx.restore();

    // rope coil
    sctx.strokeStyle = "#E8A0AC";
    sctx.lineWidth = 6;
    for (let i = 0; i < 3; i++) {
      sctx.beginPath();
      sctx.ellipse(150, 336, 44 - i * 7, 26 - i * 5, -0.2, 0, Math.PI * 2);
      sctx.stroke();
    }
    sctx.strokeStyle = "#0F1E33";
    sctx.lineWidth = 3;
    sctx.beginPath(); sctx.ellipse(150, 336, 28, 14, -0.2, 0.4, 3.2); sctx.stroke();

    // mug and steam
    sctx.fillStyle = "#E2ECF4";
    sctx.fillRect(262, 272, 26, 28);
    sctx.strokeStyle = "#E2ECF4";
    sctx.lineWidth = 3;
    sctx.beginPath(); sctx.arc(290, 286, 8, -1.4, 1.4); sctx.stroke();
    sctx.strokeStyle = "rgba(240,246,250,.35)";
    sctx.lineWidth = 1.5;
    sctx.beginPath(); sctx.moveTo(270, 262); sctx.quadraticCurveTo(276, 252, 270, 242); sctx.stroke();
    sctx.beginPath(); sctx.moveTo(280, 262); sctx.quadraticCurveTo(286, 250, 280, 240); sctx.stroke();

    // radio
    sctx.fillStyle = "#0F1E33";
    sctx.fillRect(572, 244, 44, 56);
    sctx.fillStyle = "#10B981";
    sctx.fillRect(580, 254, 28, 12);
    sctx.fillStyle = "#E2ECF4";
    sctx.beginPath(); sctx.arc(594, 282, 6, 0, Math.PI * 2); sctx.fill();
    sctx.strokeStyle = "#C9D8E4";
    sctx.lineWidth = 2;
    sctx.beginPath(); sctx.moveTo(612, 244); sctx.lineTo(618, 196); sctx.stroke();

    // hanging pack on the right
    sctx.fillStyle = "#2C4B66";
    sctx.fillRect(560, 60, 62, 120);
    sctx.fillStyle = "#365A79";
    sctx.fillRect(568, 70, 46, 52);
    sctx.strokeStyle = "#0F1E33";
    sctx.lineWidth = 2;
    sctx.strokeRect(560, 60, 62, 120);
    sctx.fillStyle = "#10B981";
    sctx.fillRect(568, 132, 30, 6);

    // lamp glow
    const glow = sctx.createRadialGradient(620, 40, 8, 620, 40, 260);
    glow.addColorStop(0, "rgba(255,240,200,.42)");
    glow.addColorStop(1, "rgba(255,240,200,0)");
    sctx.fillStyle = glow;
    sctx.fillRect(340, 0, 300, 300);
  }

  function drawRidge() {
    const sky = sctx.createLinearGradient(0, 0, 0, SH);
    sky.addColorStop(0, "#9FC6E0");
    sky.addColorStop(0.55, "#E4F0F7");
    sky.addColorStop(1, "#F6FAFC");
    sctx.fillStyle = sky;
    sctx.fillRect(0, 0, SW, SH);

    sctx.fillStyle = "#FFF3D6";
    sctx.beginPath(); sctx.arc(500, 88, 34, 0, Math.PI * 2); sctx.fill();

    sctx.fillStyle = "#A7C1D5";
    sctx.beginPath();
    sctx.moveTo(0, 250); sctx.lineTo(94, 178); sctx.lineTo(164, 226);
    sctx.lineTo(260, 128); sctx.lineTo(352, 224); sctx.lineTo(430, 176);
    sctx.lineTo(540, 262); sctx.lineTo(640, 200); sctx.lineTo(640, 400); sctx.lineTo(0, 400);
    sctx.closePath(); sctx.fill();
    sctx.fillStyle = "#EAF4FB";
    sctx.beginPath(); sctx.moveTo(260, 128); sctx.lineTo(296, 176); sctx.lineTo(224, 176); sctx.closePath(); sctx.fill();

    sctx.fillStyle = "#5B7F98";
    sctx.beginPath();
    sctx.moveTo(0, 318); sctx.lineTo(120, 262); sctx.lineTo(224, 312);
    sctx.lineTo(340, 250); sctx.lineTo(470, 320); sctx.lineTo(560, 272);
    sctx.lineTo(640, 306); sctx.lineTo(640, 400); sctx.lineTo(0, 400);
    sctx.closePath(); sctx.fill();

    sctx.fillStyle = "#E8F2F9";
    sctx.beginPath();
    sctx.moveTo(0, 356); sctx.quadraticCurveTo(200, 330, 380, 352);
    sctx.quadraticCurveTo(540, 368, 640, 348);
    sctx.lineTo(640, 400); sctx.lineTo(0, 400); sctx.closePath(); sctx.fill();

    for (let i = 0; i < 14; i++) {
      const x = 30 + i * 44 + (i % 3) * 5;
      const y = 330 - (i % 4) * 4;
      sctx.fillStyle = "#1F3B50";
      sctx.beginPath();
      sctx.moveTo(x, y); sctx.lineTo(x + 8, y - 24); sctx.lineTo(x + 16, y);
      sctx.closePath(); sctx.fill();
    }

    sctx.fillStyle = "rgba(15,30,51,.85)";
    sctx.fillRect(236, 300, 4, 16);
    sctx.fillRect(286, 306, 4, 14);
    sctx.beginPath(); sctx.arc(238, 296, 4, 0, Math.PI * 2); sctx.fill();
    sctx.beginPath(); sctx.arc(288, 302, 4, 0, Math.PI * 2); sctx.fill();
  }

  function drawPack() {
    sctx.fillStyle = "#E6EEF5";
    sctx.fillRect(0, 0, SW, SH);
    sctx.strokeStyle = "rgba(15,30,51,.06)";
    for (let x = 0; x < SW; x += 32) {
      sctx.beginPath(); sctx.moveTo(x, 0); sctx.lineTo(x, SH); sctx.stroke();
    }
    for (let y = 0; y < SH; y += 32) {
      sctx.beginPath(); sctx.moveTo(0, y); sctx.lineTo(SW, y); sctx.stroke();
    }

    sctx.fillStyle = "#2C4B66";
    sctx.fillRect(200, 70, 240, 280);
    sctx.fillStyle = "#365A79";
    sctx.fillRect(214, 84, 212, 120);
    sctx.strokeStyle = "#0F1E33";
    sctx.lineWidth = 3;
    sctx.strokeRect(200, 70, 240, 280);
    sctx.beginPath(); sctx.moveTo(200, 210); sctx.lineTo(440, 210); sctx.stroke();
    sctx.beginPath(); sctx.moveTo(320, 70); sctx.lineTo(320, 210); sctx.stroke();

    sctx.fillStyle = "#F0A6B4";
    sctx.fillRect(222, 240, 70, 12);
    sctx.fillRect(222, 262, 100, 8);
    sctx.fillStyle = "#10B981";
    sctx.fillRect(330, 240, 80, 12);

    sctx.fillStyle = "#C9D8E4";
    sctx.fillRect(96, 110, 70, 190);
    sctx.fillStyle = "#0F1E33";
    sctx.fillRect(108, 130, 8, 150);

    sctx.strokeStyle = "#D88A3A";
    sctx.lineWidth = 7;
    sctx.beginPath(); sctx.arc(520, 200, 46, 0, Math.PI * 2); sctx.stroke();

    sctx.fillStyle = "#0F1E33";
    sctx.font = "11px 'Commit Mono', monospace";
    sctx.fillText("45 L · 1,180 G · VOSS", 200, 374);
  }

  const draw = () => {
    if (cam === "bench") drawBench();
    else if (cam === "ridge") drawRidge();
    else drawPack();
    const ctx = screen.getContext("2d");
    screen.width = SW;
    screen.height = SH;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(scene, 0, 0);
  };

  const drawLens = (sx, sy) => {
    const lctx = lensCv.getContext("2d");
    const L = 300;
    lensCv.width = L;
    lensCv.height = L;
    const zoom = 3;
    const sw = L / zoom;
    const sh = L / zoom;
    const cx = Math.max(sw / 2, Math.min(SW - sw / 2, sx));
    const cy = Math.max(sh / 2, Math.min(SH - sh / 2, sy));
    lctx.imageSmoothingEnabled = true;
    lctx.drawImage(scene, cx - sw / 2, cy - sh / 2, sw, sh, 0, 0, L, L);
    // crosshair
    lctx.strokeStyle = "rgba(240,246,250,.55)";
    lctx.lineWidth = 1;
    lctx.beginPath();
    lctx.moveTo(L / 2 - 10, L / 2); lctx.lineTo(L / 2 + 10, L / 2);
    lctx.moveTo(L / 2, L / 2 - 10); lctx.lineTo(L / 2, L / 2 + 10);
    lctx.stroke();
  };

  draw();
  drawLens(SW / 2, SH / 2);

  frame.addEventListener("pointerenter", () => { inside = true; updateLens(); });
  frame.addEventListener("pointerleave", () => { inside = false; updateLens(); });

  const handlePoint = (e) => {
    const r = screen.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * SW;
    const y = ((e.clientY - r.top) / r.height) * SH;
    const lr = frame.getBoundingClientRect();
    lens.style.left = e.clientX - lr.left + "px";
    lens.style.top = e.clientY - lr.top + "px";
    if (coords) coords.textContent = `${Math.round(x).toString().padStart(3, "0")} · ${Math.round(y).toString().padStart(3, "0")}`;
    drawLens(x, y);
  };
  frame.addEventListener("pointermove", handlePoint);
  frame.addEventListener("pointerdown", (e) => {
    inside = true;
    updateLens();
    handlePoint(e);
  });


  qs("#cam-lens-toggle").addEventListener("switchchange", (e) => {
    lensOn = e.detail.on;
    updateLens();
    if (zoomLabel) zoomLabel.textContent = lensOn ? "LENS 3×" : "LENS OFF";
    toast(lensOn ? "Lens on" : "Lens off", lensOn ? "Move across the screen to magnify the bench." : "The feed is at 1× again.", "", 2400);
  });

  const seg = qs("#cam-select");
  if (seg) {
    initSeg(seg, (value) => {
      if (!CAMS[value]) return;
      cam = value;
      draw();
      drawLens(SW / 2, SH / 2);
      const name = qs("#cam-name");
      if (name) name.textContent = CAMS[value];
      toast("Camera switched", CAMS[value] + ". The lens follows your pointer.", "", 2400);
    });
  }
  lens.style.left = "52%";
  lens.style.top = "46%";
}
initCam();

/* ---------------- contact form ---------------- */

function initContact() {
  const form = qs("#contact-form");
  if (!form) return;
  const rules = {
    name: (v) => v.trim().length >= 2,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    message: (v) => v.trim().length >= 12
  };
  const messages = {
    name: "A name helps us know who we are writing back to.",
    email: "That address is missing something. Check the @ and the dot.",
    message: "Give us a sentence or two, at least twelve characters."
  };

  const fieldOf = (input) => input.closest(".field");
  const errorOf = (input) => qs(".field__err", fieldOf(input));

  function check(input, show = true) {
    const ok = rules[input.name](input.value);
    if (show) {
      fieldOf(input).classList.toggle("has-err", !ok);
      input.setAttribute("aria-invalid", String(!ok));
      const err = errorOf(input);
      if (err) err.textContent = messages[input.name];
    }
    return ok;
  }

  qsa("input, textarea", form).forEach((input) => {
    input.addEventListener("blur", () => check(input));
    input.addEventListener("input", () => {
      if (fieldOf(input).classList.contains("has-err")) check(input);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputs = qsa("input, textarea", form);
    let ok = true;
    inputs.forEach((input) => {
      if (!check(input)) ok = false;
    });
    if (!ok) {
      const first = inputs.find((i) => fieldOf(i).classList.contains("has-err"));
      if (first) first.focus();
      toast("Check the form", "Two fields need another look before this can send.", "warn", 3800);
      return;
    }

    const btn = qs('button[type="submit"]', form);
    const label = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = "Sending…";
    setTimeout(() => {
      const name = qs("#cf-name").value.trim().split(" ")[0];
      qs("#contact-form-wrap").hidden = true;
      const done = qs("#contact-done");
      done.hidden = false;
      qs("#contact-name").textContent = name;
      btn.disabled = false;
      btn.innerHTML = label;
      toast("Message sent", "We reply within two working days, usually sooner in winter.", "good", 5000);
      done.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 950);
  });

  qs("#contact-reset").addEventListener("click", () => {
    form.reset();
    qsa("input, textarea", form).forEach((i) => {
      fieldOf(i).classList.remove("has-err");
      i.removeAttribute("aria-invalid");
    });
    qs("#contact-form-wrap").hidden = false;
    qs("#contact-done").hidden = true;
  });
}
initContact();

/* ---------------- studio station clock ---------------- */

const clock = qs("#studio-clock");
if (clock) {
  const tick = () => {
    const value = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Europe/Oslo" });
    qsa("#studio-clock, #studio-clock-2").forEach((el) => (el.textContent = value));
  };
  tick();
  setInterval(tick, 1000);
}
