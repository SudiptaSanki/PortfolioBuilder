/* Vanguard Maritime Freight: the desk's book.
   One file so the manifest, the lane desk and the load lab read the same figures.
   Port waits are sample survey values for this template, not a live feed. */

window.VMF = (function () {
  const CLASSES = {
    panamax: {
      name: "Panamax",
      short: "Panamax",
      unit: "DWT",
      capacityKey: "dwt",
      service: 14.0,
      fuel: 28.5,
      cargo: "Grain, coal, ore, bagged cement",
    },
    feeder: {
      name: "Feeder",
      short: "Feeder",
      unit: "TEU",
      capacityKey: "teu",
      service: 17.5,
      fuel: 18.5,
      cargo: "Liner space and short-sea boxes",
    },
    roro: {
      name: "Ro-ro",
      short: "Ro-Ro",
      unit: "CEU",
      capacityKey: "ceu",
      service: 19.0,
      fuel: 24.5,
      cargo: "Cars, high-and-heavy, rolling plant",
    },
    lng: {
      name: "LNG",
      short: "LNG",
      unit: "m³",
      capacityKey: "cbm",
      service: 19.5,
      fuel: 62.0,
      cargo: "Liquefied gas, membrane containment",
    },
  };

  const PORTS = [
    { code: "NLRTM", name: "Rotterdam", country: "Netherlands", lat: 51.95, lon: 4.14, queue: 0.60, pilot: 0.15, anchored: 14, berth: 82, trend: "flat" },
    { code: "BEANR", name: "Antwerp", country: "Belgium", lat: 51.26, lon: 4.40, queue: 0.90, pilot: 0.15, anchored: 19, berth: 79, trend: "up" },
    { code: "DEHAM", name: "Hamburg", country: "Germany", lat: 53.54, lon: 9.93, queue: 1.10, pilot: 0.15, anchored: 22, berth: 84, trend: "up" },
    { code: "ESALG", name: "Algeciras", country: "Spain", lat: 36.13, lon: -5.44, queue: 0.40, pilot: 0.10, anchored: 9, berth: 71, trend: "down" },
    { code: "ESVLC", name: "Valencia", country: "Spain", lat: 39.44, lon: -0.30, queue: 0.80, pilot: 0.10, anchored: 16, berth: 76, trend: "flat" },
    { code: "GRPIR", name: "Piraeus", country: "Greece", lat: 37.94, lon: 23.62, queue: 0.70, pilot: 0.10, anchored: 12, berth: 68, trend: "down" },
    { code: "AEJEA", name: "Jebel Ali", country: "UAE", lat: 25.01, lon: 55.06, queue: 0.50, pilot: 0.10, anchored: 11, berth: 74, trend: "flat" },
    { code: "SGSIN", name: "Singapore", country: "Singapore", lat: 1.26, lon: 103.84, queue: 0.40, pilot: 0.10, anchored: 26, berth: 88, trend: "flat" },
    { code: "MYPKG", name: "Port Klang", country: "Malaysia", lat: 3.00, lon: 101.39, queue: 0.90, pilot: 0.10, anchored: 17, berth: 72, trend: "up" },
    { code: "CNSHA", name: "Shanghai", country: "China", lat: 31.23, lon: 121.49, queue: 2.40, pilot: 0.20, anchored: 61, berth: 94, trend: "up" },
    { code: "KRPUS", name: "Busan", country: "South Korea", lat: 35.10, lon: 129.04, queue: 1.20, pilot: 0.15, anchored: 28, berth: 86, trend: "flat" },
    { code: "USLGB", name: "Long Beach", country: "USA", lat: 33.75, lon: -118.19, queue: 1.80, pilot: 0.20, anchored: 33, berth: 89, trend: "down" },
    { code: "USNYC", name: "New York", country: "USA", lat: 40.67, lon: -74.04, queue: 1.00, pilot: 0.20, anchored: 21, berth: 81, trend: "flat" },
    { code: "USHOU", name: "Houston", country: "USA", lat: 29.73, lon: -95.27, queue: 1.50, pilot: 0.20, anchored: 24, berth: 78, trend: "up" },
    { code: "BRSSZ", name: "Santos", country: "Brazil", lat: -23.96, lon: -46.32, queue: 3.10, pilot: 0.20, anchored: 47, berth: 91, trend: "up" },
    { code: "ZADUR", name: "Durban", country: "South Africa", lat: -29.87, lon: 31.03, queue: 2.20, pilot: 0.15, anchored: 31, berth: 83, trend: "flat" },
    { code: "NGLOS", name: "Lagos", country: "Nigeria", lat: 6.44, lon: 3.36, queue: 4.60, pilot: 0.25, anchored: 58, berth: 96, trend: "up" },
    { code: "AUMEL", name: "Melbourne", country: "Australia", lat: -37.84, lon: 144.92, queue: 1.00, pilot: 0.15, anchored: 13, berth: 70, trend: "down" },
  ];

  const VESSELS = [
    {
      id: "halvard-sound", name: "MV Halvard Sound", cls: "panamax", dwt: 81400, teu: null, ceu: null, cbm: null,
      loa: 229.0, beam: 32.26, draft: 14.20, gt: 45200, built: 2019, flag: "Malta", imo: "9774811",
      speed: 14.2, consumption: 28.5, rate: 21800, openPort: "Rotterdam", openDate: "12 Dec", yard: "Yangzhou Dayang",
      note: "Crane-fitted and cleared for bagged cargo at Apapa. The last dry dock came with a clean hold survey.",
    },
    {
      id: "willem-bar", name: "MV Willem Bar", cls: "panamax", dwt: 79600, teu: null, ceu: null, cbm: null,
      loa: 225.0, beam: 32.26, draft: 13.90, gt: 43900, built: 2017, flag: "Liberia", imo: "9698213",
      speed: 14.0, consumption: 27.8, rate: 19400, openPort: "Busan", openDate: "19 Dec", yard: "Imabari",
      note: "Steel coils on the Busan run. Five holds and a tweendeck that take 40,000 t without a part cargo.",
    },
    {
      id: "cape-meridian", name: "MV Cape Meridian", cls: "panamax", dwt: 82300, teu: null, ceu: null, cbm: null,
      loa: 229.9, beam: 32.26, draft: 14.35, gt: 46100, built: 2021, flag: "Marshall Islands", imo: "9861042",
      speed: 14.0, consumption: 28.9, rate: 23100, openPort: "Santos", openDate: "04 Jan", yard: "Oshima",
      note: "Newest of the four Panamaxes. Scrubber fitted, so high-sulphur fuel stays an option where the port allows it.",
    },
    {
      id: "sable-fjord", name: "MV Sable Fjord", cls: "panamax", dwt: 76800, teu: null, ceu: null, cbm: null,
      loa: 222.5, beam: 32.26, draft: 13.60, gt: 42700, built: 2014, flag: "Panama", imo: "9582170",
      speed: 13.8, consumption: 27.2, rate: 17900, openPort: "Algeciras", openDate: "22 Dec", yard: "Tsuneishi",
      note: "Older hull, priced for it. Good for aggregates and ore when the rate matters more than the age.",
    },
    {
      id: "solent-reach", name: "MV Solent Reach", cls: "feeder", dwt: 22400, teu: 1750, ceu: null, cbm: null,
      loa: 184.0, beam: 30.40, draft: 11.20, gt: 18400, built: 2020, flag: "Portugal", imo: "9821566",
      speed: 18.0, consumption: 19.5, rate: 11600, openPort: "Jebel Ali", openDate: "10 Dec", yard: "Jinling",
      note: "Jebel Ali shuttle. Reefer plugs on 180 of her 1,750 slots, which is why the fruit shippers call first.",
    },
    {
      id: "northgate-runner", name: "MV Northgate Runner", cls: "feeder", dwt: 13800, teu: 1100, ceu: null, cbm: null,
      loa: 158.0, beam: 25.60, draft: 9.80, gt: 12600, built: 2016, flag: "Cyprus", imo: "9710441",
      speed: 17.5, consumption: 16.2, rate: 7900, openPort: "Port Klang", openDate: "08 Dec", yard: "Zhoushan",
      note: "Short-sea feeder out of Port Klang. Gearless, so she needs a geared berth or a crane hire on the berth.",
    },
    {
      id: "tanjung-lestari", name: "MV Tanjung Lestari", cls: "feeder", dwt: 31200, teu: 2400, ceu: null, cbm: null,
      loa: 199.9, beam: 32.20, draft: 12.00, gt: 24800, built: 2022, flag: "Singapore", imo: "9902377",
      speed: 18.5, consumption: 22.4, rate: 14300, openPort: "Singapore", openDate: "14 Dec", yard: "Hyundai Mipo",
      note: "Singapore flag and crew. Runs the Malacca shuttle and takes dangerous goods in the forward bay.",
    },
    {
      id: "kinsale-bay", name: "MV Kinsale Bay", cls: "feeder", dwt: 19600, teu: 1420, ceu: null, cbm: null,
      loa: 172.0, beam: 27.20, draft: 10.40, gt: 15900, built: 2018, flag: "Ireland", imo: "9783609",
      speed: 17.0, consumption: 17.1, rate: 9850, openPort: "Antwerp", openDate: "11 Dec", yard: "Fujian Mawei",
      note: "Antwerp feeder with a 10.4 m draft, so she gets into berths the bigger ships have to skip.",
    },
    {
      id: "ardent-fisher", name: "MV Ardent Fisher", cls: "roro", dwt: 21800, teu: null, ceu: 6800, cbm: null,
      loa: 199.9, beam: 32.20, draft: 9.10, gt: 62400, built: 2019, flag: "Norway", imo: "9801274",
      speed: 19.0, consumption: 24.6, rate: 26700, openPort: "Antwerp", openDate: "09 Dec", yard: "Xiamen Shipbuilding",
      note: "Stern ramp rated to 120 t. Loading on the Antwerp run until the ninth, then she heads for New York light.",
    },
    {
      id: "kinsale-carrier", name: "MV Kinsale Carrier", cls: "roro", dwt: 18400, teu: null, ceu: 5200, cbm: null,
      loa: 182.0, beam: 31.00, draft: 8.60, gt: 52100, built: 2015, flag: "Bahamas", imo: "9652815",
      speed: 18.5, consumption: 22.8, rate: 21300, openPort: "New York", openDate: "17 Dec", yard: "Uljanik",
      note: "5,200 cars or a mix of high-and-heavy. The ramp angle wants a reasonable tide at New York.",
    },
    {
      id: "patria-star", name: "MV Patria Star", cls: "roro", dwt: 24100, teu: null, ceu: 7400, cbm: null,
      loa: 209.0, beam: 32.20, draft: 9.40, gt: 67800, built: 2023, flag: "Italy", imo: "9938440",
      speed: 19.5, consumption: 26.1, rate: 29500, openPort: "Shanghai", openDate: "06 Jan", yard: "Yantai CIMC Raffles",
      note: "Newbuild on her second voyage. The delivery crew stays aboard until Shanghai, so the handover is already done.",
    },
    {
      id: "boreal-venture", name: "MT Boreal Venture", cls: "lng", dwt: 93600, teu: null, ceu: null, cbm: 174000,
      loa: 293.0, beam: 46.40, draft: 12.20, gt: 113200, built: 2020, flag: "Marshall Islands", imo: "9797421",
      speed: 19.5, consumption: 61.0, rate: 78000, openPort: "Singapore", openDate: "13 Dec", yard: "Samsung Heavy",
      note: "Membrane containment at 174,000 m³. Boil-off goes to the engines, so the consumption figure is the voyage figure.",
    },
    {
      id: "coral-aurora", name: "MT Coral Aurora", cls: "lng", dwt: 78200, teu: null, ceu: null, cbm: 145000,
      loa: 283.0, beam: 43.40, draft: 11.90, gt: 97600, built: 2016, flag: "Bermuda", imo: "9693105",
      speed: 19.0, consumption: 54.0, rate: 64000, openPort: "Valencia", openDate: "20 Dec", yard: "Daewoo",
      note: "Chartered in for the Valencia leg. Two-stroke dual fuel, so she runs on gas where the price suits and diesel where it does not.",
    },
  ];

  const CORRIDORS = [
    { from: "NLRTM", to: "NGLOS", cls: "panamax", proforma: 21, actual: 23, vessels: 3, booked: 91 },
    { from: "CNSHA", to: "USLGB", cls: "feeder", proforma: 15, actual: 18, vessels: 3, booked: 97 },
    { from: "BEANR", to: "USNYC", cls: "roro", proforma: 11, actual: 11, vessels: 2, booked: 78 },
    { from: "AEJEA", to: "SGSIN", cls: "feeder", proforma: 9, actual: 9, vessels: 2, booked: 84 },
    { from: "KRPUS", to: "ESVLC", cls: "feeder", proforma: 26, actual: 27, vessels: 1, booked: 88 },
    { from: "BRSSZ", to: "ESALG", cls: "panamax", proforma: 12, actual: 13, vessels: 1, booked: 73 },
  ];

  const port = (code) => PORTS.find((p) => p.code === code);
  const vesselsOf = (cls) => VESSELS.filter((v) => v.cls === cls);
  const capacity = (v) =>
    v.dwt && v.cls === "panamax" ? v.dwt.toLocaleString("en-US") + " dwt"
      : v.teu ? v.teu.toLocaleString("en-US") + " TEU"
      : v.ceu ? v.ceu.toLocaleString("en-US") + " CEU"
      : v.cbm.toLocaleString("en-US") + " m³";

  function distanceNm(a, b) {
    const R = 3440.065;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lon - a.lon);
    const h =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  /* Routing graph. Ports sit on their own coast; waypoints carry the canal and
     cape legs, so a Rotterdam-Shanghai lane goes through Suez instead of across
     Siberia. West-basin ports connect directly because they share open water. */
  const WAYPOINTS = [
    { code: "GIB", name: "Gibraltar", lat: 36.0, lon: -5.6 },
    { code: "SUZ", name: "Suez", lat: 30.0, lon: 32.5 },
    { code: "BAB", name: "Bab el-Mandeb", lat: 12.6, lon: 43.3 },
    { code: "MAL", name: "Malacca", lat: 1.5, lon: 103.5 },
    { code: "PAC", name: "Mid-Pacific", lat: 20.0, lon: -160.0 },
    { code: "PAN", name: "Panama", lat: 9.0, lon: -79.5 },
    { code: "GOOD", name: "Cape of Good Hope", lat: -34.8, lon: 20.0 },
    { code: "HORN", name: "Cape Horn", lat: -56.0, lon: -67.0 },
    { code: "DAK", name: "Dakar", lat: 14.7, lon: -17.5 },
  ];

  const WAY_LINKS = [
    ["GIB", "SUZ"], ["SUZ", "BAB"], ["BAB", "MAL"], ["MAL", "PAC"],
    ["PAC", "PAN"], ["PAN", "GIB"], ["GIB", "GOOD"], ["GOOD", "BAB"],
    ["GOOD", "MAL"], ["PAN", "HORN"], ["HORN", "GOOD"], ["PAC", "HORN"],
    ["GIB", "DAK"], ["DAK", "NGLOS"], ["DAK", "GOOD"],
  ];

  /* Hand-built sea links. Nothing joins two coasts unless a ship can sail it,
     so a lane goes through Suez, Panama or the Cape instead of overland. */
  const SEA_LINKS = WAY_LINKS.concat([
    ["NLRTM", "BEANR"], ["BEANR", "DEHAM"], ["NLRTM", "DEHAM"],
    ["NLRTM", "GIB"], ["BEANR", "GIB"], ["DEHAM", "GIB"],
    ["ESALG", "GIB"], ["ESVLC", "GIB"], ["GRPIR", "GIB"], ["GRPIR", "SUZ"],
    ["NLRTM", "USNYC"], ["BEANR", "USNYC"], ["DEHAM", "USNYC"], ["NLRTM", "USHOU"],
    ["ESALG", "USNYC"], ["BRSSZ", "GIB"], ["BRSSZ", "USNYC"],
    ["NGLOS", "GOOD"], ["BRSSZ", "GOOD"],
    ["USNYC", "PAN"], ["USHOU", "PAN"], ["USNYC", "USHOU"],
    ["USLGB", "PAN"],
    ["CNSHA", "MAL"], ["CNSHA", "PAC"], ["KRPUS", "MAL"], ["KRPUS", "PAC"],
    ["CNSHA", "USLGB"], ["KRPUS", "USLGB"], ["CNSHA", "KRPUS"], ["SGSIN", "MAL"], ["MYPKG", "MAL"], ["SGSIN", "MYPKG"],
    ["AEJEA", "BAB"], ["AEJEA", "MAL"], ["ZADUR", "GOOD"], ["ZADUR", "BAB"],
    ["AUMEL", "MAL"], ["AUMEL", "PAC"],
  ]);

  function seaRoute(a, b) {
    const nodes = PORTS.concat(WAYPOINTS);
    const index = new Map(nodes.map((n, i) => [n.code, i]));
    const adj = new Map(nodes.map((n, i) => [i, []]));

    SEA_LINKS.forEach(([x, y]) => {
      const i = index.get(x);
      const j = index.get(y);
      if (i === undefined || j === undefined) return;
      const d = distanceNm(nodes[i], nodes[j]);
      adj.get(i).push([j, d]);
      adj.get(j).push([i, d]);
    });

    const start = index.get(a.code);
    const end = index.get(b.code);
    const dist = new Array(nodes.length).fill(Infinity);
    const prev = new Array(nodes.length).fill(-1);
    const done = new Array(nodes.length).fill(false);
    dist[start] = 0;
    for (let step = 0; step < nodes.length; step += 1) {
      let u = -1;
      for (let i = 0; i < nodes.length; i += 1) {
        if (!done[i] && (u === -1 || dist[i] < dist[u])) u = i;
      }
      if (u === -1 || dist[u] === Infinity) break;
      done[u] = true;
      adj.get(u).forEach(([v, d]) => {
        if (dist[u] + d < dist[v]) {
          dist[v] = dist[u] + d;
          prev[v] = u;
        }
      });
    }

    const path = [];
    for (let at = end; at !== -1; at = prev[at]) path.unshift(nodes[at]);
    const via = path
      .filter((n, i) => i === 0 || i === path.length - 1 || WAYPOINTS.indexOf(n) > -1)
      .map((n) => n.name);
    return { miles: dist[end], via };
  }

  return { CLASSES, PORTS, VESSELS, CORRIDORS, port, vesselsOf, capacity, distanceNm, seaRoute };
})();
