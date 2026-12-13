/* Linden Civic Observatory — demonstration dataset.
   Readings are synthetic, generated once at load from a fixed seed so every
   visit shows the same day. The station names and geography are invented. */

(function () {
  function rnd(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function series(base, amp, seed, n) {
    var r = rnd(seed);
    var out = [];
    var shape = 0.55 + r() * 0.9;
    var phase = 1.05 + r() * 0.7;
    var drift = 0;
    for (var i = 0; i < n; i++) {
      drift = drift * 0.84 + (r() - 0.5) * amp * 0.3;
      var wave = Math.sin(((n - i) / n) * Math.PI * phase) * amp * shape;
      out.push(+(base - wave + drift + (r() - 0.5) * amp * 0.16).toFixed(2));
    }
    out[out.length - 1] = base;
    return out;
  }

  function drift(base, amp, seed, n) {
    var r = rnd(seed);
    var out = [];
    for (var i = 0; i < n; i++) {
      out.push(+(base + (r() - 0.5) * amp).toFixed(2));
    }
    out[out.length - 1] = base;
    return out;
  }

  var raw = [
    {
      id: 'LN-01', name: 'Riverside Gate', region: 'Riverbend',
      grid: [12, 15], temp: 24.1, pm25: 8.2, rh: 61, level: 1.42,
      status: 'ok', calibration: '18 Nov 2026', levelMax: 2.6,
      note: 'The oldest mast in the network, bolted to the flood gate in 2015. Reads the river before the town does.',
      suite: ['Air temperature (shielded)', 'PM2.5 optical', 'Relative humidity', 'Pressure transducer, stage']
    },
    {
      id: 'LN-02', name: 'Old Mill Weir', region: 'Riverbend',
      grid: [15, 17], temp: 23.4, pm25: 7.1, rh: 63, level: 1.18,
      status: 'ok', calibration: '2 Nov 2026', levelMax: 2.6,
      note: 'Sits above the weir that still feeds the mill race. Flow here decides how fast the lower reach responds to rain.',
      suite: ['Air temperature (shielded)', 'PM2.5 optical', 'Relative humidity', 'Stage, ultrasonic']
    },
    {
      id: 'LN-03', name: 'North Ridge Saddle', region: 'North Ridge',
      grid: [8, 6], temp: 19.6, pm25: 4.4, rh: 72, level: 0.52,
      status: 'ok', calibration: '9 Nov 2026', levelMax: 1.4,
      note: 'Cold air pools here on still nights, three degrees below the square. The gap in the canopy is the reason.',
      suite: ['Air temperature (shielded)', 'PM2.5 optical', 'Relative humidity', 'Soil moisture, 30 cm']
    },
    {
      id: 'LN-04', name: 'Market Square', region: 'Riverbend',
      grid: [14, 11], temp: 26.3, pm25: 21.4, rh: 55, level: null,
      status: 'watch', calibration: '21 Nov 2026', levelMax: 1,
      note: 'The busiest hour of the day is the one worth watching. Morning traffic settles into the square and stays until the breeze picks up.',
      suite: ['Air temperature (shielded)', 'PM2.5 optical', 'PM10 optical', 'Relative humidity']
    },
    {
      id: 'LN-05', name: 'Harbour Mouth', region: 'Harbour',
      grid: [24, 21], temp: 22.8, pm25: 9.5, rh: 67, level: 2.05,
      status: 'ok', calibration: '14 Nov 2026', levelMax: 3.2,
      note: 'Tide and river meet in the same gauging well. During spring tides the two readings argue with each other for an hour.',
      suite: ['Air temperature (shielded)', 'PM2.5 optical', 'Relative humidity', 'Tide and stage, dual transducer']
    },
    {
      id: 'LN-06', name: 'Salt Marsh Board', region: 'Harbour',
      grid: [27, 19], temp: 22.1, pm25: 8.0, rh: 74, level: 1.88,
      status: 'ok', calibration: '30 Oct 2026', levelMax: 3.2,
      note: 'A boardwalk sensor with a long view. Salinity is logged by hand every second Friday by the marsh volunteers.',
      suite: ['Air temperature (shielded)', 'PM2.5 optical', 'Relative humidity', 'Water level, pressure']
    },
    {
      id: 'LN-07', name: 'Uplands Spring', region: 'Uplands',
      grid: [10, 18], temp: 17.9, pm25: 3.2, rh: 80, level: 0.64,
      status: 'ok', calibration: '6 Nov 2026', levelMax: 1.4,
      note: 'The spring that supplies the western wells. Its level moves slowly, which is exactly what makes it useful.',
      suite: ['Air temperature (shielded)', 'PM2.5 optical', 'Relative humidity', 'Well level, vented']
    },
    {
      id: 'LN-08', name: 'Quarry Edge', region: 'Uplands',
      grid: [7, 7], temp: 18.6, pm25: 5.6, rh: 76, level: 0.71,
      status: 'off', calibration: '12 Sep 2026', levelMax: 1.4,
      note: 'Offline since a lightning strike on 26 November. The replacement board arrives next week; readings here are held at the last good hour.',
      suite: ['Air temperature (shielded)', 'PM2.5 optical', 'Relative humidity', 'Well level, vented']
    },
    {
      id: 'LN-09', name: 'Delta Pump House', region: 'Delta',
      grid: [20, 22], temp: 25.0, pm25: 12.6, rh: 66, level: 1.63,
      status: 'ok', calibration: '24 Nov 2026', levelMax: 2.8,
      note: 'Where the basin drains. The pump house log and this sensor disagree by about four minutes, every flood.',
      suite: ['Air temperature (shielded)', 'PM2.5 optical', 'Relative humidity', 'Stage, radar']
    },
    {
      id: 'LN-10', name: 'Freight Yard', region: 'Delta',
      grid: [17, 13], temp: 25.7, pm25: 16.9, rh: 59, level: 0.92,
      status: 'watch', calibration: '16 Nov 2026', levelMax: 1.8,
      note: 'Diesel idling at the loading bays shows up as a short, sharp PM2.5 spike at 05:40 on weekdays. The yard has agreed to trial shore power.',
      suite: ['Air temperature (shielded)', 'PM2.5 optical', 'PM10 optical', 'Relative humidity']
    },
    {
      id: 'LN-11', name: 'Canopy Walk', region: 'North Ridge',
      grid: [12, 4], temp: 20.4, pm25: 4.9, rh: 71, level: 0.46,
      status: 'ok', calibration: '11 Nov 2026', levelMax: 1.4,
      note: 'Mounted at eleven metres inside the beech stand. Its readings are what the town compares against the square.',
      suite: ['Air temperature (shielded)', 'PM2.5 optical', 'Relative humidity', 'Light, PAR']
    },
    {
      id: 'LN-12', name: 'School Roof', region: 'Riverbend',
      grid: [16, 10], temp: 25.2, pm25: 11.3, rh: 62, level: null,
      status: 'ok', calibration: '27 Nov 2026', levelMax: 1,
      note: 'Built with the year-eight science class, who named the sensor and still check it on Mondays.',
      suite: ['Air temperature (shielded)', 'PM2.5 optical', 'Relative humidity', 'Rain gauge, tipping bucket']
    }
  ];

  raw.forEach(function (s, i) {
    s.tempTrend = series(s.temp, 3.1, 1200 + i * 31, 24);
    s.levelTrend = drift(s.level || 0, 0.16, 4200 + i * 37, 24);
    s.pmTrend = series(s.pm25, s.pm25 * 0.55, 7300 + i * 43, 24);
    s.rhTrend = drift(s.rh, 6, 9100 + i * 29, 24);
    s.history = series(s.temp, 2.6, 1500 + i * 17, 72);
  });

  window.LINDEN = {
    stations: raw,
    regions: ['Riverbend', 'North Ridge', 'Harbour', 'Uplands', 'Delta'],
    onMap: ['LN-01', 'LN-03', 'LN-04', 'LN-05', 'LN-07', 'LN-09', 'LN-10', 'LN-11'],
    river: [[-8, 3], [-5, 4.6], [-2, 6.4], [1, 9.4], [4, 10.8], [7, 13.6], [10, 15.6], [13, 16.8], [16, 18.2], [19, 20.4], [22, 21.6], [25, 22.4], [28, 24.6], [32, 26.4], [36, 28.2], [41, 30.6], [48, 33.4]],
    scale: '500 m',
    meta: {
      lastSync: '22:36',
      dataset: 'DEMO-2026-12-06',
      readings: 'Little drizzle at the harbour, dry under the ridge'
    }
  };
})();
