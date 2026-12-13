/* Vanguard Maritime Freight: lane estimator and port queue table.
   Distance is great-circle (haversine) times a routing allowance. Fuel uses a
   cubic speed curve around the class's service point. Waits are survey values. */

(function () {
  const VMF = window.VMF;
  const originEl = document.querySelector("[data-origin]");
  const destEl = document.querySelector("[data-dest]");
  const classEl = document.querySelector("[data-class]");
  const speedEl = document.querySelector("[data-speed]");
  const speedOut = document.querySelector("[data-speed-out]");
  const swapBtn = document.querySelector("[data-swap]");
  const strip = document.querySelector("[data-lane-strip]");
  const alertEl = document.querySelector("[data-alert]");
  const alertText = document.querySelector("[data-alert-text]");
  if (!originEl || !destEl) return;

  const fmt = (n, d = 1) =>
    Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const fmt0 = (n) => Math.round(n).toLocaleString("en-US");

  const LOAD_DAYS = 1.5;
  const DISCHARGE_DAYS = 1.8;
  const ROUTING = 1.05;
  const CO2 = { panamax: 3.114, feeder: 3.114, roro: 3.114, lng: 2.75 };

  const byName = VMF.PORTS.slice().sort((a, b) => a.name.localeCompare(b.name));
  const options = byName
    .map((p) => `<option value="${p.code}">${p.name} · ${p.code}</option>`)
    .join("");
  originEl.innerHTML = options;
  destEl.innerHTML = options;

  const params = new URLSearchParams(window.location.search);
  const wantedOrigin = params.get("origin");
  const wantedDest = params.get("dest");
  const known = (code) => VMF.PORTS.some((p) => p.code === code);
  originEl.value = known(wantedOrigin) ? wantedOrigin : "NLRTM";
  destEl.value = known(wantedDest) ? wantedDest : "NGLOS";
  if (originEl.value === destEl.value) destEl.value = originEl.value === "NGLOS" ? "NLRTM" : "NGLOS";

  const state = { cls: "panamax", speed: VMF.CLASSES.panamax.service };

  const wantedClass = params.get("class");
  if (wantedClass && VMF.CLASSES[wantedClass]) {
    state.cls = wantedClass;
    classEl.value = wantedClass;
    state.speed = VMF.CLASSES[wantedClass].service;
    speedEl.value = String(state.speed);
  }

  function setRangeFill() {
    const min = Number(speedEl.min);
    const max = Number(speedEl.max);
    const pct = ((Number(speedEl.value) - min) / (max - min)) * 100;
    speedEl.style.setProperty("--fill", pct + "%");
  }

  function setText(sel, value) {
    const el = document.querySelector(sel);
    if (el) el.innerHTML = value;
  }

  function setLeg(name, days) {
    const seg = strip ? strip.querySelector(`[data-seg="${name}"]`) : null;
    if (seg) seg.style.flexGrow = String(Math.max(0.02, days));
    const label = document.querySelector(`[data-leg-${name}]`);
    if (label) label.textContent = fmt(days, 1) + " d";
  }

  function compute() {
    const a = VMF.port(originEl.value);
    const b = VMF.port(destEl.value);
    const cls = VMF.CLASSES[state.cls];
    const speed = state.speed;

    const gc = VMF.seaRoute(a, b);
    const miles = Math.round(gc.miles * ROUTING);
    const seaDays = miles / (speed * 24);
    const burnRate = cls.fuel * Math.pow(speed / cls.service, 3);
    const fuel = seaDays * burnRate;
    const co2 = fuel * CO2[state.cls];

    const waitA = a.queue + a.pilot;
    const waitB = b.queue + b.pilot;
    const handling = LOAD_DAYS + DISCHARGE_DAYS;
    const total = handling + waitA + seaDays + waitB;
    const round = 2 * (seaDays + waitA + waitB) + handling;

    setText("[data-total]", fmt(total, 1));
    setText("[data-miles]", fmt0(miles) + "<small>nm</small>");
    setText("[data-days]", fmt(seaDays, 1) + "<small>d</small>");
    setText("[data-fuel]", fmt0(fuel) + "<small>t</small>");
    setText("[data-co2]", fmt0(co2) + "<small>t</small>");
    setText("[data-wait-a]", fmt(waitA, 1) + "<small>d</small>");
    setText("[data-wait-b]", fmt(waitB, 1) + "<small>d</small>");
    setText("[data-handling]", fmt(handling, 1) + "<small>d</small>");
    setText("[data-round]", fmt(round, 1) + "<small>d</small>");

    setLeg("load", LOAD_DAYS);
    setLeg("waita", waitA);
    setLeg("sea", seaDays);
    setLeg("waitb", waitB);
    setLeg("discharge", DISCHARGE_DAYS);

    const routeNote = document.querySelector("[data-route]");
    if (routeNote) {
      routeNote.textContent = "Route: " + gc.via.join(" → ") + " · " + fmt0(miles) + " nm";
    }

    if (alertEl && alertText) {
      const worst = waitA >= waitB ? { port: a, days: waitA } : { port: b, days: waitB };
      if (worst.days >= 2.5) {
        alertText.textContent = `${worst.port.name} is queuing ${fmt(worst.days, 1)} days (anchor plus pilotage). Put that in the quote and settle the laycan with the buyer before the fixture is agreed.`;
        alertEl.hidden = false;
      } else if (speed > cls.service + 1.5) {
        alertText.textContent = `${speed.toFixed(1)} kn is above the ${cls.service.toFixed(1)} kn service speed. Fuel rises with the cube of speed, so the passage is faster and dearer than the class figure.`;
        alertEl.hidden = false;
      } else {
        alertEl.hidden = true;
      }
    }

    renderTonnage();
    return { a, b, speed };
  }

  function renderTonnage() {
    const box = document.querySelector("[data-tonnage]");
    if (!box) return;
    const list = VMF.vesselsOf(state.cls).slice(0, 3);
    box.innerHTML = list
      .map(
        (v) => `
      <a class="tonnage" href="fleet.html?class=${state.cls}">
        <b>${v.name}</b>
        <span>${VMF.capacity(v)} · ${VMF.CLASSES[v.cls].name}</span>
        <span class="t-rate">$${v.rate.toLocaleString("en-US")} / day</span>
        <span class="t-open">Open ${v.openPort}, ${v.openDate}</span>
      </a>`
      )
      .join("");
  }

  function update() {
    state.speed = Number(speedEl.value);
    speedOut.textContent = state.speed.toFixed(1) + " kn";
    setRangeFill();
    compute();
  }

  originEl.addEventListener("change", () => {
    if (originEl.value === destEl.value) {
      const other = VMF.PORTS.find((p) => p.code !== originEl.value);
      if (other) destEl.value = other.code;
    }
    update();
  });

  destEl.addEventListener("change", () => {
    if (destEl.value === originEl.value) {
      const other = VMF.PORTS.find((p) => p.code !== destEl.value);
      if (other) originEl.value = other.code;
    }
    update();
  });

  classEl.addEventListener("change", () => {
    state.cls = classEl.value;
    state.speed = VMF.CLASSES[state.cls].service;
    speedEl.value = String(state.speed);
    update();
  });

  speedEl.addEventListener("input", update);

  if (swapBtn) {
    swapBtn.addEventListener("click", () => {
      const a = originEl.value;
      originEl.value = destEl.value;
      destEl.value = a;
      update();
    });
  }

  /* Port queue table */
  const body = document.querySelector("[data-queue-body]");
  if (body) {
    const rows = VMF.PORTS.slice().sort(
      (a, b) => b.queue + b.pilot - (a.queue + a.pilot)
    );
    body.innerHTML = rows
      .map((p) => {
        const total = p.queue + p.pilot;
        const hot = total >= 2.5;
        return `
        <tr>
          <td><button class="q-port" type="button" data-port="${p.code}">${p.name}<span class="q-code">${p.code}</span></button></td>
          <td>${p.anchored}</td>
          <td>${fmt(p.queue, 1)} d</td>
          <td>${fmt(p.pilot, 2)} d</td>
          <td><span class="queue-bar${hot ? " hot" : ""}" aria-hidden="true"><i style="width:${Math.min(100, (total / 5) * 100)}%"></i></span><span class="q-wait${hot ? " hot" : ""}">${fmt(total, 1)} d</span></td>
          <td>${p.berth}%</td>
        </tr>`;
      })
      .join("");

    body.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-port]");
      if (!btn) return;
      const code = btn.dataset.port;
      if (code === originEl.value) {
        const other = VMF.PORTS.find((p) => p.code !== code);
        if (other) originEl.value = other.code;
      }
      destEl.value = code;
      update();
      document.querySelector(".estimator").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    const note = document.querySelector("[data-queue-note]");
    if (note) note.textContent = `${rows.filter((p) => p.queue + p.pilot < 1).length} of ${rows.length} ports are under a day.`;
  }

  update();
})();
