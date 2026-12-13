/* Vanguard Maritime Freight: the corridor chart.
   Equirectangular schematic of eighteen ports, six chartered lanes and thirteen
   vessels moving along them. Canvas 2D only; no tiles, no network requests. */

(function () {
  const canvas = document.getElementById("lane-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const PORTS = window.VMF.PORTS;

  const LABELS = {
    NLRTM: { dx: 9, dy: -7, align: "left" },
    NGLOS: { dx: 9, dy: 4, align: "left" },
    BRSSZ: { dx: 9, dy: 5, align: "left" },
    CNSHA: { dx: -9, dy: -9, align: "right" },
    KRPUS: { dx: 9, dy: 5, align: "left" },
    SGSIN: { dx: 9, dy: 5, align: "left" },
    AEJEA: { dx: 9, dy: -7, align: "left" },
    USLGB: { dx: -9, dy: -9, align: "right" },
    USNYC: { dx: 0, dy: -11, align: "center" },
    ESALG: { dx: 9, dy: 5, align: "left" },
  };

  const MOBILE_LABELS = new Set(["NLRTM", "NGLOS", "BRSSZ", "CNSHA", "SGSIN", "USLGB"]);

  const LANES = [
    ["NLRTM", "NGLOS"],
    ["CNSHA", "USLGB"],
    ["BEANR", "USNYC"],
    ["AEJEA", "SGSIN"],
    ["KRPUS", "ESVLC"],
    ["BRSSZ", "ESALG"],
    ["SGSIN", "CNSHA"],
    ["NLRTM", "USNYC"],
    ["ZADUR", "AEJEA"],
    ["AUMEL", "SGSIN"],
  ];

  const VESSEL_COUNT = 13;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let nodes = new Map();
  let box = null;
  let paths = [];
  let ships = [];
  let raf = 0;
  let running = false;
  let last = 0;

  const project = (lat, lon, box) => ({
    x: box.x + ((lon - box.lon0) / (box.lon1 - box.lon0)) * box.w,
    y: box.y + ((box.lat1 - lat) / (box.lat1 - box.lat0)) * box.h,
  });

  function quadPoint(p0, c, p1, t) {
    const u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * c.x + t * t * p1.x,
      y: u * u * p0.y + 2 * u * t * c.y + t * t * p1.y,
    };
  }

  function quadTangent(p0, c, p1, t) {
    const u = 1 - t;
    return {
      x: 2 * u * (c.x - p0.x) + 2 * t * (p1.x - c.x),
      y: 2 * u * (c.y - p0.y) + 2 * t * (p1.y - c.y),
    };
  }

  function layout() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(320, rect.width);
    height = Math.max(420, rect.height);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const mobile = width < 720;
    const landscape = height < 520 && width > height;
    const top = landscape ? 74 : mobile ? 96 : 96;
    const bottomShare = landscape ? 0.62 : mobile ? 0.52 : 0.6;
    const bottom = Math.max(top + 140, height * bottomShare);
    const side = mobile ? 18 : 34;
    box = { x: side, y: top, w: width - side * 2, h: bottom - top, lon0: -132, lon1: 152, lat0: -46, lat1: 64 };

    nodes = new Map();
    PORTS.forEach((p) => nodes.set(p.code, project(p.lat, p.lon, box)));

    paths = LANES.map(([a, b]) => {
      const p0 = nodes.get(a);
      const p1 = nodes.get(b);
      if (!p0 || !p1) return null;
      const mx = (p0.x + p1.x) / 2;
      const my = (p0.y + p1.y) / 2;
      const dx = p1.x - p0.x;
      const dy = p1.y - p0.y;
      const len = Math.hypot(dx, dy) || 1;
      const lift = Math.min(150, len * 0.18);
      const c = { x: mx + (-dy / len) * lift, y: my + (dx / len) * lift };
      let length = 0;
      let prev = p0;
      for (let i = 1; i <= 24; i += 1) {
        const pt = quadPoint(p0, c, p1, i / 24);
        length += Math.hypot(pt.x - prev.x, pt.y - prev.y);
        prev = pt;
      }
      return { a, b, p0, p1, c, length };
    }).filter(Boolean);

    ships = [];
    for (let i = 0; i < VESSEL_COUNT; i += 1) {
      const lane = paths[i % paths.length];
      ships.push({
        lane,
        offset: (i * 0.37 + (i % 3) * 0.11) % 1,
        speed: 11 + ((i * 7) % 9),
        size: 2.4 + ((i * 3) % 4) * 0.28,
        dir: i % 5 === 0 ? -1 : 1,
      });
    }

    draw(0, true);
  }

  function draw(time, still) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#1B2432";
    ctx.fillRect(0, 0, width, height);

    /* graticule */
    ctx.save();
    ctx.strokeStyle = "#263346";
    ctx.lineWidth = 1;
    for (let lon = -120; lon <= 150; lon += 30) {
      const x = box.x + ((lon - box.lon0) / (box.lon1 - box.lon0)) * box.w;
      ctx.beginPath();
      ctx.moveTo(Math.round(x) + 0.5, box.y);
      ctx.lineTo(Math.round(x) + 0.5, box.y + box.h);
      ctx.stroke();
    }
    for (let lat = -40; lat <= 60; lat += 20) {
      const y = box.y + ((box.lat1 - lat) / (box.lat1 - box.lat0)) * box.h;
      ctx.beginPath();
      ctx.moveTo(box.x, Math.round(y) + 0.5);
      ctx.lineTo(box.x + box.w, Math.round(y) + 0.5);
      ctx.stroke();
    }
    ctx.restore();

    /* lanes */
    paths.forEach((path, idx) => {
      ctx.beginPath();
      ctx.moveTo(path.p0.x, path.p0.y);
      ctx.quadraticCurveTo(path.c.x, path.c.y, path.p1.x, path.p1.y);
      ctx.strokeStyle = idx < 6 ? "rgba(29,78,216,0.72)" : "rgba(29,78,216,0.34)";
      ctx.lineWidth = idx < 6 ? 1.4 : 1;
      ctx.stroke();
    });

    /* port nodes */
    PORTS.forEach((p) => {
      const n = nodes.get(p.code);
      if (!n) return;
      const labelled =
        Object.prototype.hasOwnProperty.call(LABELS, p.code) &&
        (width >= 720 || MOBILE_LABELS.has(p.code));
      ctx.beginPath();
      ctx.arc(n.x, n.y, labelled ? 2.8 : 1.6, 0, Math.PI * 2);
      ctx.fillStyle = labelled ? "#ECEFF4" : "#5C6C84";
      ctx.fill();
      if (!labelled) return;
      const off = LABELS[p.code];
      ctx.font = `500 ${width < 720 ? 9 : 10}px 'IBM Plex Mono', monospace`;
      const tw = ctx.measureText(p.name).width;
      let tx = n.x + off.dx;
      let align = off.align;
      if (align === "left" && tx + tw > width - 6) {
        align = "right";
        tx = n.x - 8;
      } else if (align === "right" && tx - tw < 6) {
        align = "left";
        tx = n.x + 8;
      } else if (align === "center") {
        tx = Math.min(width - tw / 2 - 6, Math.max(tw / 2 + 6, tx));
      }
      ctx.textAlign = align;
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#A6B5C9";
      ctx.fillText(p.name, tx, n.y + off.dy);
    });

    /* vessels */
    ships.forEach((ship) => {
      const path = ship.lane;
      const span = still ? 0 : time * ship.speed;
      let t = (ship.offset + span / path.length) % 1;
      if (ship.dir < 0) t = 1 - t;
      const head = quadPoint(path.p0, path.c, path.p1, t);
      const tan = quadTangent(path.p0, path.c, path.p1, t);
      const tl = Math.hypot(tan.x, tan.y) || 1;
      const ux = tan.x / tl;
      const uy = tan.y / tl;

      /* wake, drawn behind the dot along the tangent */
      const wake = 16;
      const grad = ctx.createLinearGradient(
        head.x - ux * wake,
        head.y - uy * wake,
        head.x,
        head.y
      );
      grad.addColorStop(0, "rgba(255,79,31,0)");
      grad.addColorStop(1, "rgba(255,79,31,0.55)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(head.x - ux * wake, head.y - uy * wake);
      ctx.lineTo(head.x, head.y);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(head.x, head.y, ship.size, 0, Math.PI * 2);
      ctx.fillStyle = "#FF4F1F";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(head.x, head.y, ship.size + 3.4, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,79,31,0.28)";
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    /* small chart annotation in the top-left of the map */
    ctx.font = "400 9px 'IBM Plex Mono', monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#6E7F96";
    ctx.fillText("LANE CHART · 18 PORTS · SCHEMATIC, NOT FOR NAVIGATION", box.x, box.y - 14);
  }

  function frame(now) {
    if (!running) return;
    const t = now / 1000;
    if (t - last > 1 / 40) {
      draw(t, false);
      last = t;
    }
    raf = requestAnimationFrame(frame);
  }

  function start() {
    const inView = canvas.getBoundingClientRect().bottom > 0;
    if (reduce.matches || !inView) {
      draw(0, true);
      return;
    }
    running = true;
    last = 0;
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  layout();
  start();

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) start();
          else stop();
        });
      },
      { threshold: 0.05 }
    ).observe(canvas);
  }

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      stop();
      layout();
      start();
    }, 140);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  reduce.addEventListener("change", () => {
    stop();
    start();
  });

  /* Fleet speed and median wait tick gently so the panel reads as a live desk. */
  const speedEl = document.querySelector('[data-tel="speed"]');
  const waitEl = document.querySelector('[data-tel="wait"]');
  if (speedEl && waitEl) {
    const speeds = ["15.2", "15.4", "15.1", "15.6", "15.3", "15.5"];
    const waits = ["1.0", "1.0", "1.1", "0.9", "1.0", "1.0"];
    let i = 0;
    window.setInterval(() => {
      i = (i + 1) % speeds.length;
      speedEl.textContent = speeds[i] + " kn";
      waitEl.textContent = waits[i] + " d";
    }, 5200);
  }
})();
