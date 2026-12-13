/* Alpin Nord — home page
   Season swap, sky tear, expedition carousel, telemetry, pixel tarn. */

import {
  qs, qsa, reduced, state, fmt, toast, initSeg, initCommon
} from "./site.js";
import { stories, art } from "./data.js";

initCommon();

const seasons = {
  winter: { label: "Winter", temp: -8.4, snow: 148, snowline: 480, sky: "Clear, high cloud", wind: 12 },
  spring: { label: "Spring", temp: 2.1, snow: 86, snowline: 900, sky: "Wet snow above 1,100 m", wind: 7 },
  summer: { label: "Summer", temp: 14.6, snow: 12, snowline: 1500, sky: "Clear, UV 6", wind: 4 },
  autumn: { label: "Autumn", temp: 3.8, snow: 34, snowline: 1200, sky: "First snow at 1,400 m", wind: 9 }
};

/* ---------------- season scene ---------------- */

let pond = null;
let live = true;
let liveTimer = 0;
let lastStamp = Date.now();

const scene = qs("#season-scene");
const seasonTabs = qsa("[data-season-btn]");
const seasonFx = qs("#season-fx");

function applySeason(name, announce = true) {
  if (!seasons[name]) return;
  state.season = name;
  try { localStorage.setItem("alpin:season", JSON.stringify(name)); } catch {}
  scene.dataset.season = name;
  seasonTabs.forEach((t) =>
    t.setAttribute("aria-checked", String(t.dataset.seasonBtn === name))
  );
  const d = seasons[name];
  qs("#season-name").textContent = d.label;
  qs("#hero-temp").textContent = fmt.temp(d.temp);
  qs("#hero-snow").textContent = fmt.snow(d.snow);
  qs("#hero-sky").textContent = d.sky;
  qs("#hero-snowline").textContent =
    state.units === "imperial" ? `${Math.round(d.snowline * 3.28084)} ft` : `${d.snowline} m`;
  scene.classList.remove("is-swapping");
  void scene.offsetWidth;
  scene.classList.add("is-swapping");
  if (announce) toast(`${d.label} scene`, `${d.sky}. Snowline ${d.snowline} m.`, "", 3200);
  if (pond) pond.setSeason(name);
  const ph = qs("#pond-season");
  if (ph) ph.textContent = d.label;
  updateTelemetry(false);
}

if (scene) {
  seasons[state.season] = seasons[state.season] || seasons.winter;
  applySeason(state.season, false);
  seasonTabs.forEach((tab) => {
    tab.addEventListener("click", () => applySeason(tab.dataset.seasonBtn));
    tab.addEventListener("keydown", (e) => {
      const list = seasonTabs;
      const i = list.indexOf(tab);
      let next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = list[(i + 1) % list.length];
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = list[(i - 1 + list.length) % list.length];
      if (next) {
        e.preventDefault();
        applySeason(next.dataset.seasonBtn);
        next.focus();
      }
    });
  });
  document.addEventListener("an:units", () => applySeason(state.season, false));
}

/* season particles on the scene */

function seasonParticles(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let w = 0, h = 0, dpr = 1, raf = 0, running = true;
  const parts = [];
  const palettes = {
    winter: ["#FFFFFF", "#EAF4FB", "#D6E9F7"],
    spring: ["#FFFFFF", "#F9E3EA", "#EAF7E8"],
    summer: ["#FFF8DE", "#FFFFFF", "#E9F6DE"],
    autumn: ["#D8763A", "#E5A648", "#C05A2E"]
  };
  const type = () => scene.dataset.season || "winter";

  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    parts.length = 0;
    const count = reduced() ? 0 : Math.round(Math.min(90, Math.max(30, w / 14)));
    for (let i = 0; i < count; i++) {
      parts.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1 + Math.random() * 2.2,
        s: 0.2 + Math.random() * 0.9,
        drift: (Math.random() - 0.5) * 0.6,
        ph: Math.random() * Math.PI * 2,
        spin: Math.random() * 0.04
      });
    }
  }

  function frame(t) {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    const pal = palettes[type()] || palettes.winter;
    const winter = type() === "winter";
    parts.forEach((p, i) => {
      p.y += p.s * (winter ? 0.8 : 0.45);
      p.x += p.drift + Math.sin(t / 1400 + p.ph) * 0.25;
      p.ph += p.spin;
      if (p.y > h + 6) { p.y = -6; p.x = Math.random() * w; }
      if (p.x < -6) p.x = w + 6;
      if (p.x > w + 6) p.x = -6;
      ctx.fillStyle = pal[i % pal.length];
      ctx.globalAlpha = winter ? 0.85 : 0.7;
      if (winter) {
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.r, p.r);
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.ph);
        ctx.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r);
        ctx.restore();
      }
    });
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }

  size();
  window.addEventListener("resize", size);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(raf);
    } else if (!reduced()) {
      running = true;
      raf = requestAnimationFrame(frame);
    }
  });
  if (!reduced()) raf = requestAnimationFrame(frame);
}
seasonParticles(seasonFx);

/* ---------------- telemetry ---------------- */

function updateTelemetry(drift = true) {
  const base = seasons[state.season] || seasons.winter;
  const t = drift ? base.temp + (Math.random() - 0.5) * 0.6 : base.temp;
  const wind = drift ? Math.max(0, base.wind + (Math.random() - 0.5) * 3) : base.wind;
  const snow = base.snow;
  const vis = drift ? 5.6 + Math.random() * 2.4 : 6.4;
  const tempEl = qs("#tel-temp");
  if (!tempEl) return;
  tempEl.textContent = fmt.temp(t);
  qs("#tel-wind").textContent = fmt.speed(Math.round(wind));
  qs("#tel-snow").textContent = fmt.snow(snow);
  qs("#tel-vis").textContent = state.units === "imperial" ? `${(vis * 0.621371).toFixed(1)} mi` : `${vis.toFixed(1)} km`;
  qs("#tel-station").textContent = seasons[state.season].label;
  lastStamp = Date.now();
}

function stamp() {
  const el = qs("#tel-stamp");
  if (!el) return;
  if (!live) { el.textContent = "Paused"; return; }
  const s = Math.max(1, Math.round((Date.now() - lastStamp) / 1000));
  el.textContent = `Updated ${s}s ago`;
}

const liveSwitch = qs("#live-telemetry");
if (liveSwitch) {
  liveSwitch.addEventListener("switchchange", (e) => {
    live = e.detail.on;
    qs(".live-dot", qs("#telemetry"))?.classList.toggle("is-on", live);
    if (live) {
      updateTelemetry(true);
      liveTimer = setInterval(() => updateTelemetry(true), 2400);
      toast("Telemetry live", "Receiving from Voss-3 every 2.4 seconds.", "good", 3000);
    } else {
      clearInterval(liveTimer);
      stamp();
      toast("Readings frozen", "Station feed paused. Last values kept on screen.");
    }
  });
  if (liveSwitch.getAttribute("aria-checked") !== "true") {
    live = false;
  }
  qsa("[data-units]").length; // units already bound in common
}
updateTelemetry(false);
if (live) liveTimer = setInterval(() => updateTelemetry(true), 2400);
setInterval(stamp, 1000);
stamp();
// keep hero plate timestamps honest when units change
document.addEventListener("an:units", () => updateTelemetry(false));

/* ---------------- sky tear ---------------- */

function initTear() {
  const tear = qs("#tear");
  if (!tear) return;
  const seam = qs(".tear__seam", tear);
  let gap = 3.2;
  let open = false;
  let dragging = false;
  let startX = 0;
  let startGap = 3.2;

  const set = (v) => {
    gap = Math.max(2.4, Math.min(24, v));
    tear.style.setProperty("--gap", gap.toFixed(2));
    const label = qs("#tear-state");
    if (label) label.textContent = gap > 9 ? "Open" : gap > 5 ? "Widening" : "Closed";
  };

  const toggle = (to) => {
    open = typeof to === "boolean" ? to : !open;
    tear.classList.toggle("is-open", open);
    set(open ? 19 : 3.2);
    if (seam) seam.setAttribute("aria-pressed", String(open));
    qs("#tear-btn")?.setAttribute("aria-expanded", String(open));
  };

  qs("#tear-btn")?.addEventListener("click", () => {
    toggle();
    toast(open ? "Sky opened" : "Sky closed", open ? "Aurora above the north ridge. Stay a minute." : "Back to the daylight ridge.", "", 2800);
  });

  if (seam) {
    seam.addEventListener("pointerdown", (e) => {
      dragging = true;
      startX = e.clientX;
      startGap = gap;
      seam.setPointerCapture(e.pointerId);
      tear.classList.add("is-dragging");
    });
    seam.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const rect = tear.getBoundingClientRect();
      const dx = (e.clientX - startX) / rect.width * 100;
      set(startGap + Math.abs(dx) * 1.7);
    });
    const end = () => {
      if (!dragging) return;
      dragging = false;
      tear.classList.remove("is-dragging");
      open = gap > 7;
      qs("#tear-btn")?.setAttribute("aria-expanded", String(open));
      seam.setAttribute("aria-pressed", String(open));
    };
    seam.addEventListener("pointerup", end);
    seam.addEventListener("pointercancel", end);
    seam.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
      if (e.key === "ArrowRight") { e.preventDefault(); set(gap + 2); }
      if (e.key === "ArrowLeft") { e.preventDefault(); set(gap - 2); }
    });
  }
  set(3.2);
}
initTear();


/* ---------------- authored illustrations & story cards ---------------- */

qsa("[data-art]").forEach((el) => {
  const fn = art[el.dataset.art];
  if (fn) el.innerHTML = fn(el.dataset.accent);
});

const storyTrack = qs("#stories-track");
if (storyTrack) {
  storyTrack.innerHTML = stories
    .map(
      (s) => `
    <article class="story">
      <div class="story__art">${s.scene}<span class="badge badge--ink">${s.season}</span></div>
      <div class="story__body">
        <div class="story__kicker"><span>${s.kicker}</span><span>${s.read}</span></div>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
        <button class="story__more" type="button" data-story>Read the note
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 6h8M6.4 2.4L10 6l-3.6 3.6"/></svg>
        </button>
      </div>
    </article>`
    )
    .join("");
}

/* ---------------- stories carousel ---------------- */

function initCarousel() {
  const track = qs("#stories-track");
  if (!track) return;
  const cards = qsa(".story", track);
  const dots = qs("#story-dots");
  const prev = qs("#story-prev");
  const next = qs("#story-next");
  const bar = qs("#story-progress i");

  cards.forEach((card, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "carousel__dot";
    b.setAttribute("aria-label", `Go to story ${i + 1}`);
    b.addEventListener("click", () => scrollToCard(i));
    dots.appendChild(b);
  });

  const step = () => {
    const first = cards[0];
    const gap = parseFloat(getComputedStyle(track).columnGap || "14") || 14;
    return first ? first.getBoundingClientRect().width + gap : 320;
  };

  function scrollToCard(i) {
    const card = cards[Math.max(0, Math.min(cards.length - 1, i))];
    if (card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: reduced() ? "auto" : "smooth" });
  }

  function update() {
    const max = track.scrollWidth - track.clientWidth;
    const left = track.scrollLeft;
    const pages = Math.max(1, Math.ceil(track.scrollWidth / track.clientWidth));
    const idx = Math.round(left / Math.max(1, max) * (cards.length - 1));
    if (prev) prev.disabled = left < 4;
    if (next) next.disabled = left > max - 4;
    qsa(".carousel__dot", dots).forEach((d, i) => d.setAttribute("aria-current", String(i === idx)));
    if (bar) {
      const frac = Math.min(1, Math.max(0.04, track.clientWidth / track.scrollWidth));
      bar.style.width = frac * 100 + "%";
      bar.style.transform = `translateX(${left / Math.max(1, max) * (1 - frac) / frac * 100}%)`;
    }
    void pages;
  }

  prev?.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: reduced() ? "auto" : "smooth" }));
  next?.addEventListener("click", () => track.scrollBy({ left: step(), behavior: reduced() ? "auto" : "smooth" }));
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); track.scrollBy({ left: step(), behavior: "smooth" }); }
    if (e.key === "ArrowLeft") { e.preventDefault(); track.scrollBy({ left: -step(), behavior: "smooth" }); }
  });

  let down = false, sx = 0, sl = 0, moved = 0;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") return;
    down = true;
    sx = e.clientX;
    sl = track.scrollLeft;
    moved = 0;
    track.classList.add("is-drag");
  });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    moved = Math.abs(dx);
    if (moved > 3) track.scrollLeft = sl - dx;
  });
  const up = () => {
    if (!down) return;
    down = false;
    track.classList.remove("is-drag");
    if (moved > 40) update();
  };
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);

  update();
  qsa("[data-story]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const card = btn.closest(".story");
      toast(qs("h3", card).textContent.slice(0, 42) + "…", "Field notes are printed for members. The full note goes out on Friday.", "", 4200);
    })
  );
}
initCarousel();

/* ---------------- pixel tarn ---------------- */

class Pond {
  constructor(canvas) {
    this.cv = canvas;
    this.ctx = canvas.getContext("2d");
    this.W = 240;
    this.H = 150;
    this.animals = [];
    this.crumbs = [];
    this.ripples = [];
    this.season = state.season;
    this.running = false;
    this.frame = 0;
    this.visible = true;
    this.pixel = 1;
    this.resize();
    this.seed();
    this.loop = this.loop.bind(this);
    window.addEventListener("resize", () => this.resize());
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          this.visible = en.isIntersecting;
          if (en.isIntersecting) this.start();
        });
      }, { threshold: 0.05 }).observe(canvas);
    }
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) this.stop();
      else if (this.visible) this.start();
    });
    this.start();
  }

  resize() {
    const rect = this.cv.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.cv.width = Math.max(240, Math.round(rect.width * dpr));
    this.cv.height = Math.max(150, Math.round(rect.height * dpr));
    this.scale = this.cv.width / this.W;
    this.dpr = dpr;
    this.ctx.imageSmoothingEnabled = false;
  }

  seed() {
    const kinds = ["char", "duck", "frog", "char", "frog", "duck"];
    this.animals = kinds.map((kind, i) => ({
      kind,
      x: 30 + Math.random() * 180,
      y: 46 + Math.random() * 84,
      vx: (Math.random() < 0.5 ? -1 : 1) * (0.16 + Math.random() * 0.2),
      vy: 0,
      dir: 1,
      bob: Math.random() * Math.PI * 2,
      target: null,
      pause: 0
    }));
  }

  setSeason(name) {
    this.season = name;
  }

  feed(clientX, clientY) {
    const r = this.cv.getBoundingClientRect();
    const x = clientX === undefined ? this.W / 2 : ((clientX - r.left) / r.width) * this.W;
    const y = clientY === undefined ? this.H * 0.6 : ((clientY - r.top) / r.height) * this.H;
    for (let i = 0; i < 10; i++) {
      this.crumbs.push({
        x: Math.max(8, Math.min(this.W - 8, x + (Math.random() - 0.5) * 36)),
        y: Math.max(30, Math.min(this.H - 10, y + (Math.random() - 0.5) * 30)),
        life: 1
      });
    }
    this.ripples.push({ x, y, r: 2, life: 1 });
  }

  start() {
    if (this.running) return;
    this.running = true;
    requestAnimationFrame(this.loop);
  }

  stop() {
    this.running = false;
  }

  loop() {
    if (!this.running) return;
    this.frame++;
    this.draw();
    requestAnimationFrame(this.loop);
  }

  draw() {
    const c = this.ctx;
    const W = this.W, H = this.H;
    const winter = this.season === "winter";
    c.save();
    c.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    c.imageSmoothingEnabled = false;
    c.clearRect(0, 0, W, H);

    // sky band above the tarn
    const sky = c.createLinearGradient(0, 0, 0, 46);
    sky.addColorStop(0, winter ? "#1B3A55" : "#244A63");
    sky.addColorStop(1, winter ? "#2C5169" : "#356A7E");
    c.fillStyle = sky;
    c.fillRect(0, 0, W, 46);

    // distant pines
    c.fillStyle = "#0E2637";
    for (let i = 0; i < 22; i++) {
      const x = i * 12 + 4;
      const h = 8 + ((i * 37) % 9);
      c.beginPath();
      c.moveTo(x, 46);
      c.lineTo(x + 5, 46 - h);
      c.lineTo(x + 10, 46);
      c.closePath();
      c.fill();
    }

    // water
    const water = c.createLinearGradient(0, 46, 0, H);
    water.addColorStop(0, winter ? "#2A6079" : "#2F7268");
    water.addColorStop(0.5, winter ? "#143F58" : "#1B4F4F");
    water.addColorStop(1, winter ? "#0A1F31" : "#0C2B30");
    c.fillStyle = water;
    c.fillRect(0, 46, W, H - 46);

    // moon / sun reflection
    c.globalAlpha = 0.22;
    c.fillStyle = winter ? "#EAF4FB" : "#FFE7B8";
    c.fillRect(158, 8, 16, 6);
    for (let i = 0; i < 12; i++) {
      c.fillRect(160 - i * 0.4, 50 + i * 7, 10 + i * 0.6, 1);
    }
    c.globalAlpha = 1;

    // ripple lines
    c.fillStyle = "rgba(200,232,244,0.16)";
    for (let y = 56; y < H; y += 9) {
      const off = (Math.sin((this.frame + y) / 60) * 4) | 0;
      c.fillRect(((y * 13) % 40) + off, y, 20, 1);
      c.fillRect(((y * 29) % 120) + 60 + off, y + 3, 34, 1);
    }

    // crumbs
    this.crumbs.forEach((k) => {
      c.fillStyle = "#F0D9A8";
      c.fillRect(Math.round(k.x), Math.round(k.y), 2, 2);
    });

    // animals
    this.animals.forEach((a) => this.step(a));
    this.animals.forEach((a) => this.sprite(a));

    // ripples
    this.ripples = this.ripples.filter((r) => r.life > 0);
    this.ripples.forEach((r) => {
      r.r += 0.55;
      r.life -= 0.02;
      c.globalAlpha = Math.max(0, r.life) * 0.5;
      c.fillStyle = "#D9EEF7";
      const rr = Math.round(r.r);
      c.fillRect(Math.round(r.x) - rr, Math.round(r.y), 2, 1);
      c.fillRect(Math.round(r.x) + rr, Math.round(r.y), 2, 1);
      c.fillRect(Math.round(r.x), Math.round(r.y) - rr, 1, 1);
      c.fillRect(Math.round(r.x), Math.round(r.y) + rr, 1, 1);
    });
    c.globalAlpha = 1;
    c.restore();
  }

  step(a) {
    a.bob += 0.05;
    if (a.pause > 0) { a.pause--; return; }

    let tx = null, ty = null, target = null;
    if (this.crumbs.length) {
      let bd = 1e9;
      this.crumbs.forEach((k) => {
        const d = (k.x - a.x) ** 2 + (k.y - a.y) ** 2;
        if (d < bd) { bd = d; target = k; }
      });
      if (target && bd < 6400) { tx = target.x; ty = target.y; }
    }
    if (tx !== null) {
      const dx = tx - a.x;
      const dy = ty - a.y;
      const len = Math.max(0.001, Math.hypot(dx, dy));
      a.x += (dx / len) * 0.34;
      a.y += (dy / len) * 0.2;
      a.dir = dx >= 0 ? 1 : -1;
      if (len < 4) {
        this.crumbs = this.crumbs.filter((k) => k !== target);
        a.pause = 18;
        this.ripples.push({ x: a.x, y: a.y, r: 1, life: 0.7 });
      }
    } else {
      a.x += a.vx;
      a.dir = a.vx >= 0 ? 1 : -1;
      a.y += Math.sin(a.bob * 0.5) * 0.08;
      if (a.x < 12) { a.x = 12; a.vx = Math.abs(a.vx); }
      if (a.x > this.W - 12) { a.x = this.W - 12; a.vx = -Math.abs(a.vx); }
      if (Math.random() < 0.004) a.vx *= -1;
    }
    a.y = Math.max(50, Math.min(this.H - 12, a.y));
  }

  sprite(a) {
    const c = this.ctx;
    const dir = a.dir;
    const bobY = Math.round(Math.sin(a.bob) * (a.kind === "frog" ? 0.4 : 1));
    const x = Math.round(a.x);
    const y = Math.round(a.y) + bobY;
    c.save();
    c.translate(x, y);
    c.scale(dir, 1);

    if (a.kind === "char") {
      c.fillStyle = "#7AD9C4";
      c.fillRect(-7, -2, 9, 4);
      c.fillRect(-5, -3, 6, 1);
      c.fillRect(-5, 2, 6, 1);
      c.fillStyle = "#F0A6B4";
      c.fillRect(-3, 1, 4, 1);
      c.fillStyle = "#2C6E7C";
      c.fillRect(-10, -3, 3, 2);
      c.fillRect(-10, 1, 3, 2);
      c.fillRect(-10, -1, 2, 2);
      c.fillStyle = "#0B2233";
      c.fillRect(0, -2, 1, 1);
    } else if (a.kind === "duck") {
      c.fillStyle = "#3C5A6B";
      c.fillRect(-6, -1, 9, 4);
      c.fillRect(-4, -4, 5, 3);
      c.fillStyle = "#1C6B4E";
      c.fillRect(0, -6, 5, 4);
      c.fillStyle = "#E8B84B";
      c.fillRect(5, -4, 3, 2);
      c.fillStyle = "#0B2233";
      c.fillRect(3, -5, 1, 1);
      c.fillStyle = "#2C6E7C";
      c.fillRect(-5, 1, 6, 1);
    } else if (a.kind === "frog") {
      c.fillStyle = "#6FB05C";
      c.fillRect(-4, -2, 7, 4);
      c.fillRect(-3, -4, 2, 2);
      c.fillRect(1, -4, 2, 2);
      c.fillStyle = "#0B2233";
      c.fillRect(-3, -4, 1, 1);
      c.fillRect(2, -4, 1, 1);
      c.fillStyle = "#B7D98B";
      c.fillRect(-4, 1, 6, 1);
    }
    c.restore();
  }
}

const pondCanvas = qs("#tarn");
if (pondCanvas) {
  pond = new Pond(pondCanvas);
  pond.setSeason(state.season);
  qs("#feed")?.addEventListener("click", () => {
    pond.feed();
    toast("Feed scattered", "The char got there first. The frogs are still deciding.", "", 3000);
  });
  pondCanvas.addEventListener("pointerdown", (e) => {
    pond.feed(e.clientX, e.clientY);
  });
}

/* static spec labels follow the unit switch */
function paintWeights() {
  qsa("[data-weight]").forEach((el) => {
    el.textContent = fmt.weight(Number(el.dataset.weight));
  });
}
paintWeights();
document.addEventListener("an:units", paintWeights);
