export const SESSIONS = [
  {
    id: 'advising',
    label: 'Student advising',
    cta: 'Book advising',
    mins: 20,
    desc: 'Course choice, dissertation ideas and term planning — bring your transcript and one question.',
    place: 'Room 2-04 · Ridge House',
  },
  {
    id: 'proposal',
    label: 'Proposal & telescope time',
    cta: 'Book proposal review',
    mins: 30,
    desc: 'Bring a one-page request for ARS-26 or IRIS-3 time; we will stress-test the error budget together.',
    place: 'Observatory control room',
  },
  {
    id: 'tutorial',
    label: 'Seminar tutorial',
    cta: 'Book tutorial',
    mins: 45,
    desc: 'A close reading of the set paper and a plan for the essay that follows it.',
    place: 'Room 2-04 · Ridge House',
  },
  {
    id: 'tour',
    label: 'Lab & dome tour',
    cta: 'Book lab tour',
    mins: 30,
    desc: 'A walk through WET-1 and the 26-metre dish — open to prospective students and visiting schools.',
    place: 'West Ridge gate',
  },
]

export const DESK_HOURS = [
  { day: 'Tuesday', time: '14:00–16:00', what: 'Student advising', where: 'Room 2-04 · Ridge House' },
  { day: 'Thursday', time: '10:00–12:00', what: 'Proposals & telescope time', where: 'Observatory control room' },
  { day: 'Friday', time: '16:00–17:00', what: 'Open lab tour', where: 'Wet bench WET-1' },
]

export const SLOTS = ['10:00', '10:30', '11:00', '11:30', '14:00', '14:20', '14:40', '15:00', '15:20', '15:40']

export const SESSION_LABEL = Object.fromEntries(SESSIONS.map((s) => [s.id, s.label]))
