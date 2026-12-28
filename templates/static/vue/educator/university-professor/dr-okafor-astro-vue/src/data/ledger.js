// Seven rows for the Telescope & Seminar Ledger — four instruments, one wet bench,
// one field station and one mass bench, each tied to a seminar module.

export const LEDGER = [
  {
    id: 'ars-26',
    code: 'TEL-01',
    year: '1961',
    title: 'ARS-26 — the dish that listens to transits',
    tag: 'RADIO · 1.42 GHz',
    summary:
      'The 26-metre steerable dish on the west ridge was the observatory’s first instrument and is still its master clock. It watches the 21-centimetre hydrogen line, and every optical transit on the ridge is timed against its radio-quiet reference channel.',
    meta: {
      Instrument: 'ARS-26 · 26 m steerable dish',
      Site: 'West Ridge · 2,920 m',
      Band: '1.42 GHz · L-band',
      Cycle: 'I–VI · 1961–1968',
    },
    findings: [
      'First light, 4 August 1961: a clean hydrogen-line profile in under an hour.',
      'Radio-quiet calibration trims transit timing noise by 18 % against the optical clock alone.',
      'Survived three winter storms; the azimuth gear was re-cut on the ridge in 1964.',
    ],
    metrics: [
      { k: 'Aperture', v: '26 m' },
      { k: 'Band', v: '1.42 GHz' },
      { k: 'Nights / yr', v: '312' },
    ],
    seminar: 'EX-204 · Detecting Worlds',
  },
  {
    id: 'iris-3',
    code: 'TEL-04',
    year: '1968',
    title: 'IRIS-3 — reading air in starlight',
    tag: 'SPECTROGRAPH · 0.35–5.2 µm',
    summary:
      'The infrared echelle that turns a single transit into a gas inventory. IRIS-3 splits starlight into 28 diffraction orders across 0.35–5.2 micrometres, where water, carbon dioxide and methane leave their fingerprints on a thin atmosphere.',
    meta: {
      Instrument: 'IRIS-3 · cross-dispersed echelle',
      Site: 'Coudé room · 2,920 m',
      Band: '0.35–5.2 µm · 28 orders',
      Cycle: 'VI · first light 1968',
    },
    findings: [
      'Resolves the 1.4 µm water band and the 4.3 µm carbon dioxide band in one exposure.',
      'A 9-transit stack reached 4.1σ on carbon dioxide in a cool, quiet star’s air.',
      'Detector dark current held below 0.8 e⁻/s at 62 K all term.',
    ],
    metrics: [
      { k: 'Range', v: '0.35–5.2 µm' },
      { k: 'Orders', v: '28' },
      { k: 'Best σ', v: '4.1' },
    ],
    seminar: 'EX-315 · Spectroscopy of Alien Skies',
  },
  {
    id: 'corona-2',
    code: 'TEL-07',
    year: '1965',
    title: 'CORONA-2 — hiding a star to see a world',
    tag: 'CORONAGRAPH · 0.8–2.4 µm',
    summary:
      'An occulting mask and a deformable mirror work together to block a star’s own glare, letting the imaging bench look fourteen magnitudes deeper — close enough to catch the faint coral point of a young giant planet beside its sun.',
    meta: {
      Instrument: 'CORONA-2 · coronagraph + imaging bench',
      Site: 'North Pier · 2,920 m',
      Band: '0.8–2.4 µm · near-IR',
      Cycle: 'IV–VI · 1965–1968',
    },
    findings: [
      'Starlight suppressed by a factor of 10⁵ at 0.8 arcseconds separation.',
      'First direct image of a young companion: 14 magnitudes fainter than its star.',
      'The mask is re-cut by hand each term from powdered brass and lampblack.',
    ],
    metrics: [
      { k: 'Suppression', v: '10⁵' },
      { k: 'Depth', v: '14 mag' },
      { k: 'Separation', v: '0.8″' },
    ],
    seminar: 'PS-360 · Ocean Worlds',
  },
  {
    id: 'wet-1',
    code: 'LAB-11',
    year: '1964',
    title: 'WET-1 — the prebiotic wet bench',
    tag: 'LAB · 278–350 K',
    summary:
      'A sealed reaction bench that replays early-Earth chemistry under a controlled atmosphere: sparks, clays, brines, and a mass spectrometer at the end of the line. Most of the origin-of-life practical work in AB-260 happens here.',
    meta: {
      Instrument: 'WET-1 · sealed reaction bench',
      Site: 'Ridge House · Room 2-04',
      Band: '278–350 K · 0.1–2 bar',
      Cycle: 'III–VI · 1964–1968',
    },
    findings: [
      'Amino-acid yields rose fourfold after adding iron carbonate to the brine.',
      'Vesicles form reliably at 318 K when the pH drops through a vent-like gradient.',
      'Run log 118: a methane–nitrogen mix darkens into an orange organic haze.',
    ],
    metrics: [
      { k: 'Temp', v: '278–350 K' },
      { k: 'Pressure', v: '0.1–2 bar' },
      { k: 'Run log', v: '118' },
    ],
    seminar: 'AB-260 · Prebiotic Chemistry',
  },
  {
    id: 'salar-2',
    code: 'FIELD-03',
    year: '1966',
    title: 'SALAR-2 — life in the salt crust',
    tag: 'FIELD STATION · 2,300 m',
    summary:
      'Fourteen salt pans sampled across the Salar analogue station, an hour’s drive down from the ridge. The halophiles living inside the salt crystals are our closest Earth analogue for a drying ocean world — and for the last brines on a planet losing its water.',
    meta: {
      Instrument: 'SALAR-2 · field station',
      Site: 'Salar basin · 2,300 m',
      Band: 'Desert · evaporite',
      Cycle: 'V–VI · 1966–1968',
    },
    findings: [
      'Living halophiles recovered from a crystal 3 cm beneath the crust surface.',
      'Carotenoid pigments colour the brine pink at four times sea-water salinity.',
      'A dry crust can wake within 18 hours of a single rain event.',
    ],
    metrics: [
      { k: 'Pans', v: '14' },
      { k: 'Depth', v: '3 cm' },
      { k: 'Salinity', v: '×4' },
    ],
    seminar: 'AB-330 · Field Analogs',
  },
  {
    id: 'chemo-3',
    code: 'LAB-14',
    year: '1967',
    title: 'CHEMO-3 — the biosignature mass bench',
    tag: 'MASS SPEC · 12–400 Da',
    summary:
      'A pyrolysis mass bench for meteorite powders and culture extracts. CHEMO-3 fingerprints amino acids and lipids at nanomole scale — the instrument that decides whether a carbon signal came from biology or from an uncommonly patient rock.',
    meta: {
      Instrument: 'CHEMO-3 · pyrolysis mass bench',
      Site: 'Ridge House · Room 2-06',
      Band: '12–400 Da',
      Cycle: 'VI · 1967–1968',
    },
    findings: [
      'Seven protein amino acids identified in a 2 mg sample of the NWA 1968 fragment.',
      'A racemic mixture with a slight left-handed excess in three of the seven.',
      'Blank runs stayed clean to 5 nanomoles across the whole term.',
    ],
    metrics: [
      { k: 'Mass range', v: '12–400 Da' },
      { k: 'Sample', v: '2 mg' },
      { k: 'Floor', v: '5 nmol' },
    ],
    seminar: 'PS-240 · Atmospheric Retrieval',
  },
  {
    id: 'occult-4',
    code: 'TEL-09',
    year: '1968',
    title: 'OCCULT-4 — timing the shadow',
    tag: 'OCCULTATION · 0.55 µm',
    summary:
      'A fast photometer that timestamps stellar occultations to one millisecond. When a world’s shadow crosses the ridge, OCCULT-4 measures the upper atmosphere’s scale height and can smell a thin haze around a body too small to image.',
    meta: {
      Instrument: 'OCCULT-4 · fast photometer',
      Site: 'East Ridge · portable mount',
      Band: '0.55 µm · visible',
      Cycle: 'VI · 1968',
    },
    findings: [
      'One-millisecond timing resolves an atmosphere scale height to ±4 km.',
      'A ten-second drop in brightness: a 42 km icy body passing in front of a bright star.',
      'A haze signature appeared at 60 km — ten times the pressure height predicted.',
    ],
    metrics: [
      { k: 'Timing', v: '1 ms' },
      { k: 'Scale height', v: '±4 km' },
      { k: 'Event', v: '42 km' },
    ],
    seminar: 'EX-212 · Habitable Zones',
  },
]
