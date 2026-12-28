// Iron & Pulse — shared content. Copy stays short on purpose: scan in one look.

export const PX = (id, w = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const PHOTOS = {
  depth: PX(14252286, 1600),
  programsBanner: PX(949126, 1800),
  labBanner: PX(32085336, 1400),
  trialBanner: PX(1552252, 1800),
  pathPrograms: PX(949126, 640),
  pathLab: PX(32085336, 640),
  pathTrial: PX(1552252, 640),
};

export const PROMPTS = [
  { id: 'plan', text: 'NEED A PLAN?', lines: ['NEED A', 'PLAN?'] },
  { id: 'motivation', text: 'NEED MOTIVATION?', lines: ['NEED', 'MOTIVATION?'] },
  { id: 'time', text: 'SHORT ON TIME?', lines: ['SHORT ON', 'TIME?'] },
  { id: 'new', text: 'NEW TO LIFTING?', lines: ['NEW TO', 'LIFTING?'] },
];

export const PALETTES = [
  { id: 'acid', label: 'Acid Lime', dot: '#C6FF3D' },
  { id: 'cyan', label: 'Electric Cyan', dot: '#3DE8FF' },
  { id: 'crimson', label: 'Signal Crimson', dot: '#FF4356' },
  { id: 'amber', label: 'Solar Amber', dot: '#FFB627' },
];

export const CATEGORIES = ['All', 'Strength', 'Conditioning', 'Mobility', 'Recovery'];

export const PROGRAMS = [
  {
    id: 'pendulum-barbell', n: '01', cat: 'Strength', title: 'Pendulum Barbell',
    line: 'Heavy basics. Four days.', days: 4, mins: 50, focus: 'Squat · Press · Pull',
  },
  {
    id: 'iron-foundation', n: '02', cat: 'Strength', title: 'Iron Foundation',
    line: 'Learn the lifts. Three days.', days: 3, mins: 40, focus: 'Hinge · Row · Carry',
  },
  {
    id: 'pulse-intervals', n: '03', cat: 'Conditioning', title: 'Pulse Intervals',
    line: 'Short, sharp engine work.', days: 2, mins: 30, focus: 'Rower · Sled · Bike',
  },
  {
    id: 'kettlebell-engine', n: '04', cat: 'Conditioning', title: 'Kettlebell Engine',
    line: 'Swing, clean, repeat.', days: 3, mins: 35, focus: 'Swing · Clean · Snatch',
  },
  {
    id: 'hinge-open', n: '05', cat: 'Mobility', title: 'Hinge & Open',
    line: 'Move better. Twice a week.', days: 2, mins: 25, focus: 'Hips · Spine · Ankles',
  },
  {
    id: 'downshift', n: '06', cat: 'Recovery', title: 'Downshift',
    line: 'Breathe. Stretch. Reset.', days: 1, mins: 30, focus: 'Breath · Stretch · Sauna',
  },
];

export const FAQS = [
  { q: 'What’s included?', a: 'Seven days, all six programs, every class.' },
  { q: 'New to lifting?', a: 'Start with Iron Foundation. A coach walks you in.' },
  { q: 'Need a card?', a: 'No. Book free, pay nothing, cancel anytime.' },
  { q: 'Opening hours?', a: 'Monday to Saturday, 6am–10pm. Closed Sunday.' },
];
