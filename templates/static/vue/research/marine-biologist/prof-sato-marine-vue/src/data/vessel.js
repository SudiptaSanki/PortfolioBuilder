export const VESSEL_SPECS = [
  { k: 'Length overall', v: '62.0 m' },
  { k: 'Beam', v: '11.4 m' },
  { k: 'Draft', v: '4.2 m' },
  { k: 'Cruise speed', v: '11 knots' },
  { k: 'Scientists', v: '14 + 6 crew' },
  { k: 'Wet / dry lab', v: '28 m²' },
  { k: 'Home port', v: 'Onna Reef Station, Okinawa' },
  { k: 'Call sign', v: 'KS-0426' },
]

export const BERTHS = [
  {
    code: 'KS-2701',
    dates: '12–26 Jan 2027',
    title: 'Sekisei mesophotic survey',
    lead: 'Prof. Sato',
    depth: '30–110 m',
    total: 14,
    left: 4,
    topic: 'Coral ecology',
  },
  {
    code: 'KS-2702',
    dates: '9–20 Feb 2027',
    title: 'Hydrophone array service',
    lead: 'Dr. Arakaki',
    depth: '40–220 m',
    total: 14,
    left: 2,
    topic: 'Marine acoustics',
  },
  {
    code: 'KS-2703',
    dates: '8–22 Mar 2027',
    title: 'Coral nursery outplant',
    lead: 'Prof. Sato',
    depth: '6–12 m',
    total: 14,
    left: 6,
    topic: 'Coral ecology',
  },
  {
    code: 'KS-2704',
    dates: '5–16 Apr 2027',
    title: 'Acoustic telemetry sweep',
    lead: 'Dr. Oshiro',
    depth: '12–45 m',
    total: 14,
    left: 3,
    topic: 'Marine acoustics',
  },
]

export const SESSIONS = [
  {
    id: 'advising',
    label: 'Advising 20 min',
    minutes: 20,
    when: 'Tuesdays · 09:00–12:00',
    what: 'Course choice, graduate school, or a question about a reef you have never dived.',
  },
  {
    id: 'thesis',
    label: 'Thesis review 40 min',
    minutes: 40,
    when: 'Thursdays · 13:00–16:00',
    what: 'Bring a question, a chapter or a data plot. We will read it together on the screen.',
  },
  {
    id: 'safety',
    label: 'Field-safety briefing 30 min',
    minutes: 30,
    when: 'Fridays · 09:00–11:30',
    what: 'Cruise berths, dive plans and the reef-station no-contact rules before a sailing.',
  },
]

export const TIME_SLOTS = ['09:00', '10:30', '13:00', '15:30']

export const TOPICS = [
  'Coral ecology',
  'Oceanography',
  'Marine acoustics',
  'Cruise berth',
  'Thesis & graduate school',
  'Media & documentary',
]
