// Expedition ledger — eight fictional research expeditions led by Prof. Sato.
export const EXPEDITIONS = [
  {
    id: 'exp-01',
    code: 'EXP-26-01',
    year: '2026',
    title: 'Sekisei Lagoon Mesophotic Survey',
    vessel: 'R/V Kuroshio Dawn',
    site: 'Sekisei Lagoon, western slope',
    depth: '32–118 m',
    tag: 'Coral',
    summary:
      'Twelve new Acropora recruits recorded below 60 m — and a thermocline nine metres shallower on the western slope than in the 2019 baseline, pushing cooler water onto the reef crest.',
    findings: [
      'Twelve Acropora recruits mapped between 62 and 96 m',
      'Thermocline mean depth 41.2 m (was 50.4 m in 2019)',
      'Sixteen hours of ROV footage archived to the KIOS library',
    ],
    metrics: [
      { k: 'Dives', v: '148' },
      { k: 'CTD casts', v: '22' },
      { k: 'New recruits', v: '12' },
    ],
  },
  {
    id: 'exp-02',
    code: 'EXP-25-04',
    year: '2025',
    title: 'Fourth Global Bleaching Event — Response',
    vessel: 'Dive skiff Shinkai II',
    site: 'Onna–Zanpa transect, Okinawa main island',
    depth: '2–18 m',
    tag: 'Bleaching',
    summary:
      'Rapid-response transects through the 2025 marine heatwave. Seventy-eight percent of shallow Pocillopora bleached at peak; thirty-one percent recovered by March after two weeks of cooler water and strong swell.',
    findings: [
      '78% of shallow Pocillopora bleached at peak (DHW 12.4)',
      '31% of bleached colonies recovered by March 2026',
      'Recovery correlated with cool-swell exposure, not depth alone',
    ],
    metrics: [
      { k: 'Transects', v: '64' },
      { k: 'Peak DHW', v: '12.4' },
      { k: 'Recovered', v: '31%' },
    ],
  },
  {
    id: 'exp-03',
    code: 'EXP-25-02',
    year: '2025',
    title: 'Ogasawara Seamount Hydrophone Array',
    vessel: 'R/V Kuroshio Dawn',
    site: 'Ogasawara seamount chain',
    depth: '210–480 m',
    tag: 'Acoustic',
    summary:
      'A six-month bottom-moored hydrophone array recorded sperm-whale codas for forty-one hours and three vocalisation types not described in the regional catalogue.',
    findings: [
      'Three new coda types identified and logged',
      'Sperm-whale passes clustered around new-moon nights',
      'Array recovered clean — 99.2% recording uptime',
    ],
    metrics: [
      { k: 'Recording', v: '186 days' },
      { k: 'Whale hours', v: '41' },
      { k: 'New codas', v: '3' },
    ],
  },
  {
    id: 'exp-04',
    code: 'EXP-24-03',
    year: '2024',
    title: 'Palau Thermocline Drift',
    vessel: 'R/V Kuroshio Dawn',
    site: 'Palau outer reef wall',
    depth: '5–110 m',
    tag: 'Oceanography',
    summary:
      'Drift casts on the outer wall during the onset of El Niño. The thermocline deepened fourteen metres in eleven days, and a nutrient pulse was measured at fifty-five metres.',
    findings: [
      'Thermocline deepened 14 m in 11 days',
      'Nitrate pulse (3.8 µM) measured at 55 m',
      'Cold-water coral garden mapped at 88–102 m',
    ],
    metrics: [
      { k: 'Drift casts', v: '46' },
      { k: 'Deepening', v: '14 m' },
      { k: 'Nitrate pulse', v: '3.8 µM' },
    ],
  },
  {
    id: 'exp-05',
    code: 'EXP-23-01',
    year: '2023',
    title: 'Amami Coral Nursery Trials',
    vessel: 'Dive skiff Amami Star',
    site: 'Amami Oshima, northern reef flat',
    depth: '6–12 m',
    tag: 'Restoration',
    summary:
      'Eighteen months of outplant monitoring across four nursery genotypes. Survival reached eighty-four percent where long-spined urchins were restored as grazers.',
    findings: [
      '84% outplant survival where urchins were restored',
      'Thermally tolerant genotype N-07 grew 2.1× faster',
      'Algal overgrowth halved on grazed blocks',
    ],
    metrics: [
      { k: 'Outplants', v: '640' },
      { k: 'Survival', v: '84%' },
      { k: 'Months', v: '18' },
    ],
  },
  {
    id: 'exp-06',
    code: 'EXP-22-02',
    year: '2022',
    title: 'Yonaguni Deep Reef Relay',
    vessel: 'R/V Kuroshio Dawn',
    site: 'Yonaguni Island, east coast',
    depth: '25–60 m',
    tag: 'Coral',
    summary:
      'Six weeks of relay dives on the island’s east coast. The bleaching threshold at Yonaguni sits 0.6 °C higher than the Okinawa main island — a promising source of heat-tolerant larvae.',
    findings: [
      'Bleaching threshold 0.6 °C higher than main-island reefs',
      'Larval exchange modelled toward Ishigaki and Iriomote',
      'Heat-shock gene expression sampled across 12 colonies',
    ],
    metrics: [
      { k: 'Relay dives', v: '92' },
      { k: 'Colonies', v: '120' },
      { k: 'Δ threshold', v: '+0.6 °C' },
    ],
  },
  {
    id: 'exp-07',
    code: 'EXP-21-05',
    year: '2021',
    title: 'Ishigaki Acoustic Array Deployment',
    vessel: 'Dive skiff Shinkai II',
    site: 'Ishigaki, Shiraho reef',
    depth: '12–40 m',
    tag: 'Acoustic',
    summary:
      'Forty-eight hydrophones deployed along the Shiraho reef flat. The evening fish chorus now peaks thirty-eight minutes later than the 2018 recording — tracking a shift in moonlight and tide phase.',
    findings: [
      '48 hydrophones online for 9 months',
      'Fish chorus peak shifted 38 min later than 2018',
      'Soundscape index rose with live-coral cover',
    ],
    metrics: [
      { k: 'Hydrophones', v: '48' },
      { k: 'Months', v: '9' },
      { k: 'Shift', v: '38 min' },
    ],
  },
  {
    id: 'exp-08',
    code: 'EXP-19-02',
    year: '2019',
    title: 'Okinawa Trough Vent Snail Survey',
    vessel: 'R/V Kuroshio Dawn',
    site: 'Okinawa Trough hydrothermal vents',
    depth: '1,480 m',
    tag: 'Deep sea',
    summary:
      'Alviniconcha snail communities mapped along a six-kilometre vent chain in the Okinawa Trough. Plume water measured pH 5.9, sharpening the natural acidification baseline used in OC-205.',
    findings: [
      'Vent chain mapped along a 6 km segment',
      'Plume pH 5.9 — natural low-pH baseline for OC-205',
      'Two distinct snail ecotypes across the chain',
    ],
    metrics: [
      { k: 'Vent sites', v: '9' },
      { k: 'Chain', v: '6 km' },
      { k: 'Plume pH', v: '5.9' },
    ],
  },
]
