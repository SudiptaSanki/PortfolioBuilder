/* ==========================================================================
   NOA ORNAMENTS — workshop.js
   Bench reels, the following-eye badge, wood-note popovers, lacquer
   tooltips (CSS) and the seasonal figure carousel.
   ========================================================================== */

import { REELS } from "./reels.js";
import { figureSVG } from "./art.js";

/* --------------------------------------------------------------------------
   1 · Reel ribbon
   -------------------------------------------------------------------------- */
const ribbon = document.querySelector("[data-ribbon]");
const track = document.querySelector("[data-ribbon-track]");
const ribbonToggle = document.querySelector("[data-ribbon-toggle]");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

if (ribbon && track) {
  const buildClips = (duplicate = false) => {
    const frag = document.createDocumentFragment();
    REELS.forEach((reel) => {
      const fig = document.createElement("figure");
      fig.className = "clip";
      if (duplicate) fig.setAttribute("aria-hidden", "true");
      const video = document.createElement("video");
      video.className = "clip__video";
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "none";
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.dataset.src = reel.src;
      if (!duplicate) video.setAttribute("aria-label", `${reel.title}, ${reel.place}, ${reel.time}`);
      const scan = document.createElement("span");
      scan.className = "clip__scan";
      const caption = document.createElement("figcaption");
      caption.innerHTML = `<b>${reel.no}</b> ${reel.title}<em>${reel.time}</em>`;
      fig.append(video, scan, caption);
      frag.appendChild(fig);
    });
    return frag;
  };

  track.appendChild(buildClips(false));
  track.appendChild(buildClips(true));

  const videos = Array.from(track.querySelectorAll("video"));
  let loaded = false;
  let paused = reduced.matches;

  const load = () => {
    if (loaded) return;
    videos.forEach((v) => { if (!v.src) v.src = v.dataset.src; });
    loaded = true;
  };

  // only clips actually on screen are allowed to decode
  const visObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const v = entry.target;
      v.dataset.visible = String(entry.isIntersecting);
      if (entry.isIntersecting && !paused) v.play().catch(() => {});
      else v.pause();
    });
  }, { threshold: 0.08 });
  videos.forEach((v) => visObs.observe(v));

  const ribbonObs = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      load();
      videos.forEach((v) => {
        if (!paused && v.dataset.visible === "true") v.play().catch(() => {});
      });
    } else {
      videos.forEach((v) => v.pause());
    }
  }, { threshold: 0.05 });
  ribbonObs.observe(ribbon);

  if (paused) {
    ribbon.dataset.paused = "true";
    if (ribbonToggle) {
      ribbonToggle.setAttribute("aria-pressed", "true");
      ribbonToggle.querySelector("[data-ribbon-toggle-label]").textContent = "Play reel";
    }
  }

  ribbonToggle?.addEventListener("click", () => {
    paused = !paused;
    ribbon.dataset.paused = String(paused);
    ribbonToggle.setAttribute("aria-pressed", String(paused));
    ribbonToggle.querySelector("[data-ribbon-toggle-label]").textContent = paused ? "Play reel" : "Pause reel";
    if (paused) {
      videos.forEach((v) => v.pause());
    } else {
      load();
      videos.forEach((v) => {
        if (v.dataset.visible === "true") v.play().catch(() => {});
      });
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) videos.forEach((v) => v.pause());
    else if (!paused) videos.forEach((v) => {
      if (v.dataset.visible === "true") v.play().catch(() => {});
    });
  });
}

/* --------------------------------------------------------------------------
   2 · Eyes that follow you
   -------------------------------------------------------------------------- */
const badge = document.querySelector("[data-watch-badge]");
if (badge) {
  const svg = badge.querySelector("svg");
  const eyes = [
    { el: badge.querySelector('[data-eye="l"]'), cx: 156, cy: 222, x: 0, y: 0, tx: 0, ty: 0 },
    { el: badge.querySelector('[data-eye="r"]'), cx: 204, cy: 222, x: 0, y: 0, tx: 0, ty: 0 }
  ];
  const status = badge.querySelector("[data-watch-status]");
  let raf = 0;
  let following = false;

  const toSvg = (clientX, clientY) => {
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;
    return pt.matrixTransform(ctm.inverse());
  };

  const setTarget = (clientX, clientY) => {
    const p = toSvg(clientX, clientY);
    if (!p) return;
    eyes.forEach((eye) => {
      let dx = p.x - eye.cx;
      let dy = p.y - eye.cy;
      const len = Math.hypot(dx, dy) || 1;
      const max = 6.4;
      const scale = Math.min(max, len * 0.075) / len;
      eye.tx = dx * scale;
      eye.ty = dy * scale * 0.85;
    });
  };

  const loop = () => {
    let moving = false;
    eyes.forEach((eye) => {
      eye.x += (eye.tx - eye.x) * 0.16;
      eye.y += (eye.ty - eye.y) * 0.16;
      if (Math.abs(eye.tx - eye.x) > 0.02 || Math.abs(eye.ty - eye.y) > 0.02) moving = true;
      eye.el.setAttribute("transform", `translate(${eye.x.toFixed(2)} ${eye.y.toFixed(2)})`);
    });
    if (moving) raf = requestAnimationFrame(loop);
    else raf = 0;
  };

  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

  window.addEventListener("pointermove", (e) => {
    following = true;
    setTarget(e.clientX, e.clientY);
    kick();
    if (status) status.textContent = "Following you";
  }, { passive: true });

  document.addEventListener("pointerleave", () => {
    following = false;
    eyes.forEach((eye) => { eye.tx = 0; eye.ty = 0; });
    kick();
    if (status) status.textContent = "Watching the room";
  });

  // touch: eyes follow the finger while it is on the badge
  badge.addEventListener("touchmove", (e) => {
    const t = e.touches[0];
    if (t) { setTarget(t.clientX, t.clientY); kick(); }
  }, { passive: true });

  // an idle glance so the face is not dead before the first pointer move
  if (!reduced.matches) {
    let idleT = 0;
    setInterval(() => {
      if (following) return;
      idleT += 0.6;
      eyes.forEach((eye, i) => {
        eye.tx = Math.sin(idleT + i * 1.7) * 2.6;
        eye.ty = Math.cos(idleT * 0.8 + i) * 1.4;
      });
      kick();
    }, 2200);
  }
}

/* --------------------------------------------------------------------------
   3 · Wood notes popover
   -------------------------------------------------------------------------- */
const NOTES = {
  birch: {
    tag: "Wood · Betula pubescens",
    title: "Birch",
    text: "Pale, close-grained and a little forgiving. It turns clean at 1,240 rpm and dries to a warm bone white, which is why it takes milk paint so evenly.",
    facts: [["Source", "Furniture offcuts, Lillehammer"], ["Used for", "Bodies, bells, stars, trees"], ["Dry", "9% moisture"], ["Grain", "Closed, straight"]]
  },
  beech: {
    tag: "Wood · Fagus sylvatica",
    title: "Beech",
    text: "Heavier and tougher than birch, with a faint pink cast under the shellac. We buy it in short boards for anything that has to survive being used as a toy.",
    facts: [["Source", "Gjøvik sawmill"], ["Used for", "Jaws, legs, lantern frames"], ["Dry", "8% moisture"], ["Grain", "Fine, speckled"]]
  },
  lime: {
    tag: "Wood · Tilia cordata",
    title: "Lime",
    text: "A neighbour's tree came down in the storm two winters ago. Soft and even, with almost no grain to fight, so a 3 mm wing can be carved without splitting.",
    facts: [["Source", "Ringebu, storm-felled"], ["Used for", "Birds, angels"], ["Dry", "10% moisture"], ["Grain", "Almost none"]]
  },
  oak: {
    tag: "Wood · Quercus robur",
    title: "Oak",
    text: "Old floorboards from the barn, denailed and planed. Too open-grained for figures, but it holds a thread and takes the weight of the biggest trees.",
    facts: [["Source", "Reclaimed barn floor"], ["Used for", "Base rings, the bench"], ["Dry", "11% moisture"], ["Grain", "Open, figured"]]
  }
};

const pop = document.querySelector("[data-note-pop]");
let popChip = null;

if (pop) {
  const place = () => {
    if (!popChip || pop.dataset.open !== "true") return;
    const r = popChip.getBoundingClientRect();
    const w = pop.offsetWidth;
    const h = pop.offsetHeight;
    let left = r.left + r.width / 2 - w / 2;
    left = Math.max(16, Math.min(window.innerWidth - w - 16, left));
    let top = r.top - h - 12;
    if (top < 12) top = r.bottom + 12;
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  };

  const close = () => {
    pop.dataset.open = "false";
    if (popChip) {
      popChip.setAttribute("aria-expanded", "false");
      popChip.focus();
    }
    popChip = null;
  };

  const open = (chip) => {
    const note = NOTES[chip.getAttribute("data-note")];
    if (!note) return;
    if (popChip === chip) { close(); return; }
    document.querySelectorAll("[data-note]").forEach((c) => c.setAttribute("aria-expanded", "false"));
    popChip = chip;
    chip.setAttribute("aria-expanded", "true");
    pop.querySelector("[data-note-tag]").textContent = note.tag;
    pop.querySelector("[data-note-title]").textContent = note.title;
    pop.querySelector("[data-note-text]").textContent = note.text;
    pop.querySelector("[data-note-facts]").innerHTML = note.facts
      .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
    pop.dataset.open = "true";
    place();
    window.Noa?.sound?.knock(260);
  };

  document.querySelectorAll("[data-note]").forEach((chip) => {
    chip.addEventListener("click", () => open(chip));
    chip.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(chip); }
    });
  });

  pop.querySelector("[data-note-close]")?.addEventListener("click", close);
  document.addEventListener("click", (e) => {
    if (pop.dataset.open !== "true") return;
    if (pop.contains(e.target) || e.target.closest("[data-note]")) return;
    close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pop.dataset.open === "true") close();
  });
  window.addEventListener("resize", place);
  window.addEventListener("scroll", () => { if (pop.dataset.open === "true") place(); }, { passive: true });
}

/* --------------------------------------------------------------------------
   4 · Seasonal figures carousel
   -------------------------------------------------------------------------- */
const FIGURES = [
  { name: "The Lamplighter", meta: "Beech · 27 cm", price: "kr 760", kind: "lantern", tone: "pine", season: "Drying" },
  { name: "Reindeer pair", meta: "Birch · 19 cm", price: "kr 540", kind: "reindeer", tone: "copper", season: "Packed" },
  { name: "Choir angel", meta: "Lime · 18 cm", price: "kr 520", kind: "angel", tone: "ivory", season: "Painting" },
  { name: "Sergeant nutcracker", meta: "Beech · 31 cm", price: "kr 880", kind: "nutcracker", tone: "ruby", season: "Edition 120" },
  { name: "Fir, tall", meta: "Birch · 26 cm", price: "kr 620", kind: "tree", tone: "charcoal", season: "Packed" },
  { name: "Star pair", meta: "Birch · 8 cm", price: "kr 220", kind: "star", tone: "gold", season: "Gold leaf" }
];

const carousel = document.querySelector("[data-carousel]");
if (carousel) {
  const viewport = carousel.querySelector("[data-carousel-viewport]");
  const dots = carousel.querySelector("[data-carousel-dots]");
  const indexOut = carousel.querySelector("[data-carousel-index]");
  const prev = carousel.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]");

  FIGURES.forEach((fig, i) => {
    const card = document.createElement("article");
    card.className = "figure-card";
    card.innerHTML = `
      <div class="figure-card__art">
        <span class="figure-card__idx">${String(i + 1).padStart(2, "0")}</span>
        <span class="figure-card__season">${fig.season}</span>
        ${figureSVG(fig.kind, fig.tone, `car-${i}`)}
      </div>
      <h3>${fig.name}</h3>
      <p class="figure-card__meta"><span>${fig.meta}</span><b>${fig.price}</b></p>`;
    viewport.appendChild(card);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to ${fig.name}`);
    dot.addEventListener("click", () => {
      viewport.scrollTo({ left: card.offsetLeft - viewport.offsetLeft, behavior: "smooth" });
    });
    dots.appendChild(dot);
  });

  const step = () => {
    const card = viewport.querySelector(".figure-card");
    return card ? card.getBoundingClientRect().width + 20 : 240;
  };

  const update = () => {
    const cards = Array.from(viewport.querySelectorAll(".figure-card"));
    if (!cards.length) return;
    let best = 0;
    let bestDist = Infinity;
    const left = viewport.scrollLeft;
    cards.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - viewport.offsetLeft - left);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    if (indexOut) indexOut.textContent = String(best + 1).padStart(2, "0");
    Array.from(dots.children).forEach((d, i) => d.setAttribute("aria-current", String(i === best)));
    if (prev) prev.disabled = viewport.scrollLeft < 8;
    if (next) next.disabled = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 8;
  };

  prev?.addEventListener("click", () => viewport.scrollBy({ left: -step(), behavior: "smooth" }));
  next?.addEventListener("click", () => viewport.scrollBy({ left: step(), behavior: "smooth" }));
  viewport.addEventListener("scroll", () => {
    window.clearTimeout(update._t);
    update._t = window.setTimeout(update, 90);
  }, { passive: true });
  viewport.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); viewport.scrollBy({ left: step(), behavior: "smooth" }); }
    if (e.key === "ArrowLeft") { e.preventDefault(); viewport.scrollBy({ left: -step(), behavior: "smooth" }); }
  });

  update();
  window.addEventListener("resize", update);
}
