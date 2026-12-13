/* ==========================================================================
   NOA ORNAMENTS — galaxy.js
   The "fifty-two nights" band: a dim starfield is always there, and a lit
   galaxy is revealed under the pointer through a soft circular mask.
   Entirely canvas; no images.
   ========================================================================== */

const band = document.querySelector("[data-galaxy]");
const dimCanvas = document.querySelector("[data-galaxy-dim]");
const litCanvas = document.querySelector("[data-galaxy-lit]");
const altReadout = document.querySelector("[data-galaxy-alt]");

if (band && dimCanvas && litCanvas) initGalaxy();

function initGalaxy() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dimCtx = dimCanvas.getContext("2d");
  const litCtx = litCanvas.getContext("2d");
  let w = 0;
  let h = 0;
  let dpr = 1;
  let stars = [];
  let galaxyStars = [];
  let trail = [];
  let t = 0;
  let running = false;
  let raf = 0;

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let x = Math.imul(a ^ (a >>> 15), 1 | a);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }

  function build() {
    const rnd = mulberry32(20261224);
    stars = [];
    const total = Math.round(Math.min(720, (w * h) / 2600));
    for (let i = 0; i < total; i++) {
      stars.push({
        x: rnd() * w,
        y: rnd() * h,
        r: 0.4 + rnd() * 1.5,
        a: 0.18 + rnd() * 0.5,
        phase: rnd() * Math.PI * 2,
        speed: 0.3 + rnd() * 1.2
      });
    }

    galaxyStars = [];
    const cx = w * 0.66;
    const cy = h * 0.46;
    const count = Math.round(Math.min(1500, (w * h) / 900));
    for (let i = 0; i < count; i++) {
      const arm = Math.floor(rnd() * 3);
      const dist = Math.pow(rnd(), 0.62) * Math.min(w, h) * 0.44;
      const spin = dist * 0.012 + arm * ((Math.PI * 2) / 3);
      const spread = (1 - dist / (Math.min(w, h) * 0.5)) * 26 + 6;
      const jitter = (rnd() - 0.5) * spread + (rnd() - 0.5) * spread;
      const px = cx + Math.cos(spin) * dist + jitter;
      const py = cy + Math.sin(spin) * dist * 0.56 + jitter * 0.5;
      const warmth = rnd();
      galaxyStars.push({
        x: px,
        y: py,
        r: 0.4 + Math.pow(rnd(), 2.2) * 1.9,
        a: 0.25 + rnd() * 0.75,
        phase: rnd() * Math.PI * 2,
        hue: warmth < 0.6 ? "gold" : warmth < 0.87 ? "snow" : "ruby",
        twinkle: 0.5 + rnd() * 1.8
      });
    }
  }

  function size() {
    const rect = band.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    [dimCanvas, litCanvas].forEach((c) => {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
    });
    dimCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    litCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    drawStatic();
  }

  function drawDim(time = 0) {
    dimCtx.clearRect(0, 0, w, h);
    dimCtx.fillStyle = "#03120e";
    dimCtx.fillRect(0, 0, w, h);
    stars.forEach((s) => {
      const tw = reduced ? 1 : 0.65 + Math.sin(time * s.speed + s.phase) * 0.35;
      dimCtx.beginPath();
      dimCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      dimCtx.fillStyle = `rgba(226,240,238,${s.a * 0.55 * tw})`;
      dimCtx.fill();
    });
    // faint horizon line
    const g = dimCtx.createLinearGradient(0, h * 0.7, 0, h);
    g.addColorStop(0, "rgba(6,35,29,0)");
    g.addColorStop(1, "rgba(2,12,9,0.85)");
    dimCtx.fillStyle = g;
    dimCtx.fillRect(0, h * 0.7, w, h * 0.3);
  }

  function drawLit(time = 0) {
    litCtx.clearRect(0, 0, w, h);

    // nebula blooms
    const cx = w * 0.66;
    const cy = h * 0.46;
    const radius = Math.min(w, h) * 0.52;
    const neb = litCtx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    neb.addColorStop(0, "rgba(251,191,36,0.16)");
    neb.addColorStop(0.28, "rgba(225,29,72,0.13)");
    neb.addColorStop(0.6, "rgba(64,196,160,0.09)");
    neb.addColorStop(1, "rgba(4,22,17,0)");
    litCtx.fillStyle = neb;
    litCtx.fillRect(0, 0, w, h);

    // core
    const core = litCtx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h) * 0.15);
    core.addColorStop(0, "rgba(255,240,200,0.34)");
    core.addColorStop(0.5, "rgba(251,191,36,0.10)");
    core.addColorStop(1, "rgba(251,191,36,0)");
    litCtx.fillStyle = core;
    litCtx.fillRect(0, 0, w, h);

    const palette = {
      gold: [251, 191, 36],
      snow: [235, 245, 246],
      ruby: [225, 29, 72]
    };
    galaxyStars.forEach((s) => {
      const tw = reduced ? 1 : 0.6 + Math.sin(time * s.twinkle + s.phase) * 0.4;
      const [r, g, b] = palette[s.hue];
      litCtx.beginPath();
      litCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      litCtx.fillStyle = `rgba(${r},${g},${b},${Math.min(1, s.a * tw)})`;
      litCtx.fill();
      if (s.r > 1.35) {
        litCtx.beginPath();
        litCtx.arc(s.x, s.y, s.r * 3.6, 0, Math.PI * 2);
        litCtx.fillStyle = `rgba(${r},${g},${b},0.05)`;
        litCtx.fill();
      }
    });

    // pointer stardust trail
    trail.forEach((p, i) => {
      const fade = 1 - i / trail.length;
      litCtx.beginPath();
      litCtx.arc(p.x, p.y, p.r * fade, 0, Math.PI * 2);
      litCtx.fillStyle = `rgba(255,236,188,${0.5 * fade})`;
      litCtx.fill();
    });
  }

  function drawStatic() {
    drawDim(0);
    drawLit(0);
  }

  function animate() {
    if (!running) return;
    t += 0.016;
    drawDim(t);
    drawLit(t);
    trail.forEach((p) => { p.life -= 0.02; p.y -= 0.12; });
    trail = trail.filter((p) => p.life > 0);
    raf = requestAnimationFrame(animate);
  }

  function start() {
    if (reduced || running) return;
    running = true;
    raf = requestAnimationFrame(animate);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  /* pointer reveal */
  let lastTrail = 0;
  function move(clientX, clientY) {
    const rect = band.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    band.style.setProperty("--gx", `${x}px`);
    band.style.setProperty("--gy", `${y}px`);
    band.dataset.active = "true";
    if (altReadout) {
      const alt = 68 - (y / rect.height) * 56;
      altReadout.textContent = `${alt.toFixed(1)}°`;
    }
    if (!reduced && performance.now() - lastTrail > 28) {
      lastTrail = performance.now();
      trail.push({ x, y, r: 1.2 + Math.random() * 1.8, life: 1 });
      if (trail.length > 34) trail.shift();
    }
  }

  band.addEventListener("pointermove", (e) => move(e.clientX, e.clientY), { passive: true });
  band.addEventListener("pointerenter", (e) => move(e.clientX, e.clientY), { passive: true });
  band.addEventListener("pointerleave", () => {
    band.dataset.active = "false";
    const rect = band.getBoundingClientRect();
    band.style.setProperty("--gx", `${rect.width * 0.66}px`);
    band.style.setProperty("--gy", `${rect.height * 0.46}px`);
  });
  band.addEventListener("touchmove", (e) => {
    const touch = e.touches[0];
    if (touch) move(touch.clientX, touch.clientY);
  }, { passive: true });

  const ro = new ResizeObserver(size);
  ro.observe(band);
  size();

  // start with the lit patch parked on the galaxy core so the band is not flat
  band.style.setProperty("--gx", "66%");
  band.style.setProperty("--gy", "46%");

  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) start();
    else stop();
  }, { threshold: 0.05 });
  io.observe(band);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else if (band.getBoundingClientRect().top < window.innerHeight) start();
  });
}
