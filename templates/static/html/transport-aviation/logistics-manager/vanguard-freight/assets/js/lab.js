/* Vanguard Maritime Freight: load and draft simulator.
   A teaching model on one Canvas 2D surface. Load raises the centre of gravity
   and the draft; weather free-surfaces the tanks; speed adds squat. */

(function () {
  const canvas = document.getElementById("stab-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  const els = {
    teu: document.querySelector("[data-teu]"),
    trim: document.querySelector("[data-trim]"),
    sea: document.querySelector("[data-sea]"),
    knots: document.querySelector("[data-knots]"),
    teuOut: document.querySelector("[data-teu-out]"),
    trimOut: document.querySelector("[data-trim-out]"),
    seaOut: document.querySelector("[data-sea-out]"),
    knotsOut: document.querySelector("[data-knots-out]"),
    gm: document.querySelector("[data-gm]"),
    roll: document.querySelector("[data-roll]"),
    disp: document.querySelector("[data-disp]"),
    draft: document.querySelector("[data-draft]"),
    fwd: document.querySelector("[data-fwd]"),
    aft: document.querySelector("[data-aft]"),
    ukc: document.querySelector("[data-ukc]"),
    status: document.querySelector("[data-status]"),
    gmCell: document.querySelector("[data-gm-cell]"),
    ukcCell: document.querySelector("[data-ukc-cell]"),
    alert: document.querySelector("[data-lab-alert]"),
    alertLabel: document.querySelector("[data-alert-label]"),
    message: document.querySelector("[data-lab-message]"),
  };

  const MAX_TEU = 8500;
  const LIGHT = 12000;
  const BALLAST_LIGHT = 6000;
  const TPM = 9800; /* tonnes per metre of immersion */
  const CHANNEL = 15.0;
  const SEA_NAMES = ["calm", "rippled", "smooth", "slight", "moderate", "rough", "very rough", "high", "very high", "phenomenal"];

  const state = { teu: 6200, trim: 0, sea: 3, knots: 14, angle: 0 };

  const fmt = (n, d = 2) =>
    Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const fmt0 = (n) => Math.round(n).toLocaleString("en-US");

  function model() {
    const l = state.teu / MAX_TEU;
    const cargo = state.teu * 11;
    const ballast = BALLAST_LIGHT * (1 - l);
    const disp = LIGHT + cargo + ballast;
    const draft = 4.2 + (cargo + ballast) / TPM;
    const gmBase = 4.9 - 3.9 * Math.pow(l, 1.4);
    const gm = gmBase - 0.1 * state.sea;
    const trim = (state.trim / 100) * 1.2;
    const draftF = draft - trim / 2;
    const draftA = draft + trim / 2;
    const squat = 0.0026 * state.knots * state.knots;
    const maxDraft = Math.max(draftF, draftA);
    const ukc = CHANNEL - maxDraft - squat;
    const period = 2 * Math.PI * 14.4 / Math.sqrt(9.81 * Math.max(0.05, gm));
    const kg = 14 + 4.6 * l;
    return { l, cargo, ballast, disp, draft, gm, trim, draftF, draftA, squat, maxDraft, ukc, period, kg };
  }

  /* ---- instrument drawing ---------------------------------------------- */

  function seabed(x0, x1, y, fs) {
    ctx.save();
    ctx.strokeStyle = "#7E93B3";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    ctx.strokeStyle = "#B4C1D4";
    ctx.lineWidth = 1;
    for (let x = x0 + 4; x < x1; x += 13) {
      ctx.beginPath();
      ctx.moveTo(x, y + 2);
      ctx.lineTo(x - 5, y + 9);
      ctx.stroke();
    }
    ctx.fillStyle = "#5B6878";
    ctx.font = `400 ${fs}px 'IBM Plex Mono', monospace`;
    ctx.textAlign = "left";
    ctx.fillText("SEABED 15.0 m", x0 + 2, y - 6);
    ctx.restore();
  }

  function drawSection(w, h, m, fs) {
    const mobile = w < 760;
    const cx = mobile ? w * 0.5 : w * 0.3;
    const waterY = mobile ? h * 0.42 : h * 0.63;
    const S = mobile ? h * 0.0082 : h * 0.0155;
    const halfB = 20 * S;
    const x0 = mobile ? 10 : 24;
    const x1 = mobile ? w - 10 : w * 0.58;

    /* title */
    ctx.fillStyle = "#1B2432";
    ctx.font = `500 ${fs}px 'IBM Plex Mono', monospace`;
    ctx.textAlign = "left";
    ctx.fillText("MIDSHIP SECTION · 40.0 m BEAM", x0, mobile ? 18 : 24);
    ctx.fillStyle = "#5B6878";
    ctx.font = `400 ${fs}px 'IBM Plex Mono', monospace`;
    ctx.textAlign = "right";
    ctx.fillText(`${Math.round(m.l * 100)}% TEU`, x1, mobile ? 18 : 24);

    /* water surface, with swell */
    const swell = Math.min(4.2, state.sea * 0.5);
    const phase = state.sea > 0 ? state.angle * 4 : 0;
    ctx.beginPath();
    ctx.moveTo(x0, waterY + Math.sin(x0 * 0.04 + phase) * swell);
    for (let x = x0; x <= x1; x += 4) {
      ctx.lineTo(x, waterY + Math.sin(x * 0.04 + phase) * swell);
    }
    ctx.lineTo(x1, waterY + 15 * S);
    ctx.lineTo(x0, waterY + 15 * S);
    ctx.closePath();
    ctx.fillStyle = "#DBE4F4";
    ctx.fill();

    ctx.strokeStyle = "#1D4ED8";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let x = x0; x <= x1; x += 4) {
      const y = waterY + Math.sin(x * 0.04 + phase) * swell;
      if (x === x0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    seabed(x0, x1, waterY + 15 * S, fs);

    /* the ship, heeled */
    const keelY = waterY + m.draft * S;
    const deckY = keelY - 23.1 * S;
    const r = Math.min(16, halfB * 0.16);
    const angle = (state.angle * Math.PI) / 180;

    ctx.save();
    ctx.translate(cx, waterY);
    ctx.rotate(angle);
    ctx.translate(-cx, -waterY);

    ctx.beginPath();
    ctx.moveTo(cx - halfB, deckY);
    ctx.lineTo(cx - halfB, keelY - r);
    ctx.quadraticCurveTo(cx - halfB, keelY, cx - halfB + r, keelY);
    ctx.lineTo(cx + halfB - r, keelY);
    ctx.quadraticCurveTo(cx + halfB, keelY, cx + halfB, keelY - r);
    ctx.lineTo(cx + halfB, deckY);
    ctx.closePath();
    ctx.fillStyle = "#F8FAFC";
    ctx.fill();
    ctx.strokeStyle = "#1B2432";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    /* hold and double-bottom lines, so the hull reads as a section */
    ctx.save();
    ctx.strokeStyle = "#B9C5D6";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx - halfB + 5, keelY - 2.4 * S);
    ctx.lineTo(cx + halfB - 5, keelY - 2.4 * S);
    ctx.moveTo(cx - halfB * 0.55, deckY + 4);
    ctx.lineTo(cx - halfB * 0.55, keelY - 2.4 * S);
    ctx.moveTo(cx + halfB * 0.55, deckY + 4);
    ctx.lineTo(cx + halfB * 0.55, keelY - 2.4 * S);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    /* deck */
    ctx.beginPath();
    ctx.moveTo(cx - halfB, deckY);
    ctx.lineTo(cx + halfB, deckY);
    ctx.strokeStyle = "#1B2432";
    ctx.lineWidth = 2;
    ctx.stroke();

    /* container stacks, 6 bays each side of the centreline gauge */
    const tiers = Math.round(m.l * 7);
    const tierH = 2.6 * S;
    const gap = 20;
    const bayCount = 6;
    const bayW = (halfB - gap - 8) / bayCount;
    for (let side = -1; side <= 1; side += 2) {
      for (let b = 0; b < bayCount; b += 1) {
        const bx = side < 0
          ? cx - halfB + 6 + b * bayW
          : cx + gap + b * bayW;
        for (let t = 0; t < tiers; t += 1) {
          ctx.fillStyle = t === tiers - 1 ? "#1B2432" : t % 2 === 0 ? "#DCE3ED" : "#E8EDF4";
          ctx.fillRect(bx + 1, deckY - (t + 1) * tierH + 1, bayW - 2, tierH - 2);
          ctx.strokeStyle = "#1B2432";
          ctx.lineWidth = 0.7;
          ctx.strokeRect(bx + 1, deckY - (t + 1) * tierH + 1, bayW - 2, tierH - 2);
        }
      }
    }

    const yB = keelY - 0.53 * m.draft * S;
    const yG = keelY - m.kg * S;
    const yM = yG - m.gm * S;

    /* centreline */
    ctx.beginPath();
    ctx.setLineDash([3, 3]);
    ctx.moveTo(cx, keelY);
    ctx.lineTo(cx, Math.min(yB, yG, yM) - 12);
    ctx.strokeStyle = "#8B9AAE";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.setLineDash([]);

    /* GM bracket */
    ctx.beginPath();
    ctx.moveTo(cx + 13, yG);
    ctx.lineTo(cx + 13, yM);
    ctx.moveTo(cx + 9, yG);
    ctx.lineTo(cx + 17, yG);
    ctx.moveTo(cx + 9, yM);
    ctx.lineTo(cx + 17, yM);
    ctx.strokeStyle = "#FF4F1F";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = "#D63B0D";
    ctx.font = `500 ${fs}px 'IBM Plex Mono', monospace`;
    ctx.textAlign = "left";
    ctx.fillText(`GM ${m.gm.toFixed(2)} m`, cx + 21, (yG + yM) / 2 + 3);

    /* points */
    const point = (x, y, fill, stroke) => {
      ctx.beginPath();
      ctx.arc(x, y, 3.4, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    };
    point(cx, yG, "#1B2432");
    point(cx, yM, "#FF4F1F");
    point(cx, yB, "#1D4ED8", "#F8FAFC");

    ctx.font = `500 ${fs}px 'IBM Plex Mono', monospace`;
    ctx.textAlign = "right";
    ctx.fillStyle = "#1B2432";
    ctx.fillText("G", cx - 7, yG + 11);
    ctx.fillStyle = "#D63B0D";
    ctx.fillText("M", cx - 7, yM - 4);
    ctx.fillStyle = "#1D4ED8";
    ctx.fillText("B", cx - 7, yB + 3);

    ctx.restore();

    /* heel and roll, outside the rotation */
    ctx.fillStyle = "#5B6878";
    ctx.font = `400 ${fs}px 'IBM Plex Mono', monospace`;
    ctx.textAlign = "left";
    const heel = Math.abs(state.angle).toFixed(1);
    ctx.fillText(
      `HEEL ${heel}° · ROLL ${m.period > 60 ? "—" : m.period.toFixed(1) + " s"}`,
      x0,
      waterY + 15 * S + 18
    );
  }

  function drawGauge(w, h, m, fs) {
    const mobile = w < 760;
    const x0 = mobile ? 26 : w * 0.63;
    const x1 = mobile ? w - 26 : w - 26;
    const top = mobile ? h * 0.675 : h * 0.16;
    const bottom = mobile ? h - 26 : h - 34;

    ctx.fillStyle = "#1B2432";
    ctx.font = `500 ${fs}px 'IBM Plex Mono', monospace`;
    ctx.textAlign = "left";
    ctx.fillText("DRAFT · METRES", x0, mobile ? h * 0.655 : top - 22);

    ctx.fillStyle = "#5B6878";
    ctx.font = `400 ${fs}px 'IBM Plex Mono', monospace`;
    ctx.textAlign = "right";
    const trimText = Math.abs(m.trim) < 0.05
      ? "TRIM LEVEL"
      : `TRIM ${Math.abs(m.trim).toFixed(1)} m BY THE ${m.trim > 0 ? "STERN" : "HEAD"}`;
    ctx.fillText(trimText, x1, mobile ? h * 0.655 : top - 22);

    const yOf = (metres) => top + (Math.min(16, Math.max(0, metres)) / 16) * (bottom - top);

    /* scale ticks every 2 m */
    ctx.strokeStyle = "#C8D2DF";
    ctx.fillStyle = "#5B6878";
    ctx.lineWidth = 1;
    ctx.font = `400 ${fs - 0.5}px 'IBM Plex Mono', monospace`;
    for (let mm = 0; mm <= 16; mm += 2) {
      const y = yOf(mm);
      ctx.beginPath();
      ctx.moveTo(x0, y);
      ctx.lineTo(x1, y);
      ctx.stroke();
      ctx.textAlign = "right";
      ctx.fillText(String(mm), x0 - 6, y + 3);
    }

    /* seabed */
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = "#FF4F1F";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x0, yOf(CHANNEL));
    ctx.lineTo(x1, yOf(CHANNEL));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#D63B0D";
    ctx.font = `500 ${fs - 1}px 'IBM Plex Mono', monospace`;
    ctx.textAlign = "left";
    ctx.fillText("SEABED 15.0", x0 + 3, yOf(CHANNEL) - 5);
    ctx.restore();

    /* three draft needles on a common scale */
    const span = x1 - x0;
    const cols = [
      { x: x0 + span * 0.15, name: "AFT", value: m.draftA },
      { x: x0 + span * 0.5, name: "MID", value: m.draft },
      { x: x0 + span * 0.85, name: "FWD", value: m.draftF },
    ];
    const hot = m.ukc < 0.5;

    cols.forEach((col) => {
      const topY = yOf(col.value);
      const capY = yOf(0);
      ctx.fillStyle = hot ? "#FFF1EC" : "#E9EEF9";
      ctx.fillRect(col.x - 9, capY, 18, topY - capY);
      ctx.strokeStyle = hot ? "#F6C9BA" : "#D7E0F2";
      ctx.lineWidth = 1;
      ctx.strokeRect(col.x - 8.5, capY + 0.5, 17, topY - capY);
      ctx.beginPath();
      ctx.moveTo(col.x, yOf(16));
      ctx.lineTo(col.x, topY);
      ctx.strokeStyle = "#CDD6E2";
      ctx.stroke();

      ctx.strokeStyle = hot ? "#FF4F1F" : "#1D4ED8";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(col.x - 10, topY);
      ctx.lineTo(col.x + 10, topY);
      ctx.stroke();
      ctx.fillStyle = hot ? "#FF4F1F" : "#1D4ED8";
      ctx.beginPath();
      ctx.arc(col.x, topY, 3, 0, Math.PI * 2);
      ctx.fill();

      const label = col.value.toFixed(1) + " m";
      ctx.font = `500 ${fs}px 'IBM Plex Mono', monospace`;
      const tw = ctx.measureText(label).width;
      ctx.fillStyle = "#ECEFF4";
      ctx.fillRect(col.x - tw / 2 - 3, topY - 18, tw + 6, fs + 5);
      ctx.fillStyle = "#1B2432";
      ctx.textAlign = "center";
      ctx.fillText(label, col.x, topY - 8);

      ctx.fillStyle = "#5B6878";
      ctx.font = `400 ${fs - 0.5}px 'IBM Plex Mono', monospace`;
      ctx.fillText(col.name, col.x, yOf(16) + 14);
    });

    /* squat tick at the mid needle */
    const sq = yOf(m.draft + m.squat);
    if (m.squat > 0.05) {
      ctx.strokeStyle = "#D63B0D";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cols[1].x - 16, sq);
      ctx.lineTo(cols[1].x + 16, sq);
      ctx.stroke();
      ctx.fillStyle = "#D63B0D";
      ctx.font = `400 ${fs - 1.5}px 'IBM Plex Mono', monospace`;
      ctx.textAlign = "left";
      const tx = Math.min(x1 - 52, cols[1].x + 20);
      ctx.fillText(`+${m.squat.toFixed(1)} squat`, tx, sq + 3);
    }

    /* UKC bracket between the deepest bar and the seabed */
    const deepest = Math.max(m.draftA, m.draftF);
    const yDeep = yOf(deepest);
    const yBed = yOf(CHANNEL);
    ctx.strokeStyle = m.ukc < 0.5 ? "#D63B0D" : "#5B6878";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x1 - 6, yDeep);
    ctx.lineTo(x1 - 6, yBed);
    ctx.moveTo(x1 - 10, yDeep);
    ctx.lineTo(x1 - 2, yDeep);
    ctx.moveTo(x1 - 10, yBed);
    ctx.lineTo(x1 - 2, yBed);
    ctx.stroke();
    ctx.save();
    ctx.translate(x1 - 13, (yDeep + yBed) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = m.ukc < 0.5 ? "#D63B0D" : "#5B6878";
    ctx.font = `500 ${fs - 1}px 'IBM Plex Mono', monospace`;
    ctx.textAlign = "center";
    ctx.fillText(`UKC ${m.ukc.toFixed(1)} m`, 0, 0);
    ctx.restore();
  }

  function draw() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(280, rect.width);
    const h = Math.max(200, rect.height);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#ECEFF4";
    ctx.fillRect(0, 0, w, h);

    const fs = Math.max(8.5, Math.min(11.5, w * 0.0095));
    const m = model();
    drawSection(w, h, m, fs);
    drawGauge(w, h, m, fs);
  }

  /* ---- readouts, status, presets --------------------------------------- */

  function update() {
    const m = model();

    els.teuOut.textContent = `${state.teu.toLocaleString("en-US")} TEU`;
    els.trimOut.textContent =
      Math.abs(state.trim) < 2
        ? "Level"
        : `${state.trim > 0 ? "+" : "−"}${Math.abs((state.trim / 100) * 1.2).toFixed(1)} m ${state.trim > 0 ? "aft" : "fwd"}`;
    els.seaOut.textContent = `Douglas ${state.sea} · ${SEA_NAMES[state.sea]}`;
    els.knotsOut.textContent = `${state.knots.toFixed(1)} kn`;

    els.gm.innerHTML = `${m.gm.toFixed(2)} <small>m</small>`;
    els.roll.innerHTML = m.gm > 0.05 ? `${Math.min(99, m.period).toFixed(1)} <small>s</small>` : "—";
    els.disp.innerHTML = `${fmt0(m.disp)} <small>t</small>`;
    els.draft.innerHTML = `${m.draft.toFixed(2)} <small>m</small>`;
    els.fwd.innerHTML = `${m.draftF.toFixed(2)} <small>m</small>`;
    els.aft.innerHTML = `${m.draftA.toFixed(2)} <small>m</small>`;
    els.ukc.innerHTML = `${m.ukc.toFixed(2)} <small>m</small>`;

    els.gmCell.dataset.state = m.gm < 1 ? "warn" : "ok";
    els.ukcCell.dataset.state = m.ukc < 0.5 ? "warn" : "ok";

    let status = "Seaworthy";
    let label = "";
    let message = "";
    if (m.gm < 0.15) {
      status = "Unstable";
      label = "Stability";
      message = `GM is ${m.gm.toFixed(2)} m, under the 0.15 m IMO minimum. Take tiers off the deck or press up ballast before the pilot boards.`;
    } else if (m.ukc < 0) {
      status = "Aground";
      label = "Draft";
      message = `The keel is ${Math.abs(m.ukc).toFixed(2)} m into the seabed at 15.0 m chart depth. This load cannot leave the berth on this tide.`;
    } else if (m.ukc < 0.5) {
      status = "Grounding risk";
      label = "Draft";
      message = `Under-keel clearance is ${m.ukc.toFixed(2)} m, with ${m.squat.toFixed(2)} m of squat at ${state.knots.toFixed(1)} kn. Cut speed, take off cargo or wait for the tide.`;
    } else if (m.gm < 1) {
      status = "Tender";
      label = "Stability";
      message = `GM is ${m.gm.toFixed(2)} m. The ship will roll slowly and lean into a turn; shift cargo down or add ballast before the sea gets up.`;
    }

    els.status.textContent = status;
    els.status.parentElement.dataset.state = status === "Seaworthy" ? "ok" : "warn";

    if (message) {
      els.alert.hidden = false;
      els.alertLabel.textContent = label;
      els.message.textContent = message;
    } else {
      els.alert.hidden = true;
      els.message.textContent = "";
    }

    document.querySelectorAll("[data-preset]").forEach((btn) => {
      const p = PRESETS[btn.dataset.preset];
      const match = p && p.teu === state.teu && p.trim === state.trim && p.sea === state.sea && p.knots === state.knots;
      btn.setAttribute("aria-pressed", String(Boolean(match)));
    });

    draw();
  }

  function setSlider(el, value) {
    el.value = String(value);
    const min = Number(el.min);
    const max = Number(el.max);
    el.style.setProperty("--fill", ((Number(el.value) - min) / (max - min)) * 100 + "%");
  }

  const PRESETS = {
    ballast: { teu: 200, trim: -60, sea: 3, knots: 12.5 },
    summer: { teu: 7600, trim: 5, sea: 1, knots: 14 },
    heavy: { teu: 8500, trim: 15, sea: 4, knots: 18 },
    weather: { teu: 6000, trim: -35, sea: 8, knots: 11 },
  };

  function apply(preset) {
    state.teu = preset.teu;
    state.trim = preset.trim;
    state.sea = preset.sea;
    state.knots = preset.knots;
    setSlider(els.teu, preset.teu);
    setSlider(els.trim, preset.trim);
    setSlider(els.sea, preset.sea);
    setSlider(els.knots, preset.knots);
    update();
  }

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = PRESETS[btn.dataset.preset];
      if (p) apply(p);
    });
  });

  els.teu.addEventListener("input", () => {
    state.teu = Number(els.teu.value);
    setSlider(els.teu, state.teu);
    update();
  });
  els.trim.addEventListener("input", () => {
    state.trim = Number(els.trim.value);
    setSlider(els.trim, state.trim);
    update();
  });
  els.sea.addEventListener("input", () => {
    state.sea = Number(els.sea.value);
    setSlider(els.sea, state.sea);
    update();
  });
  els.knots.addEventListener("input", () => {
    state.knots = Number(els.knots.value);
    setSlider(els.knots, state.knots);
    update();
  });

  /* ---- roll animation --------------------------------------------------- */

  let raf = 0;
  let prev = 0;
  let visible = true;

  function frame(now) {
    if (!visible) return;
    const dt = prev ? Math.min(0.05, (now - prev) / 1000) : 0.016;
    prev = now;
    const m = model();
    if (!reduce.matches && state.sea > 0) {
      const period = Math.min(30, Math.max(5, m.period));
      const amp = state.sea * 0.9;
      state.angle = amp * Math.sin((now / 1000) * ((Math.PI * 2) / period));
    } else {
      state.angle = 0;
    }
    draw();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf) return;
    prev = 0;
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.05 }
    ).observe(canvas);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else if (visible) start();
  });

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(draw, 120);
  });

  setSlider(els.teu, state.teu);
  setSlider(els.trim, state.trim);
  setSlider(els.sea, state.sea);
  setSlider(els.knots, state.knots);
  update();
  start();
})();
