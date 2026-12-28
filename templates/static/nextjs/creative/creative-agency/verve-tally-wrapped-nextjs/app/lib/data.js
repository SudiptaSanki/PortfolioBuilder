/* Verve & Tally — content & data for the 2026 year-end wrap studio. */

export const BRAND = {
  name: 'Verve & Tally',
  legal: 'Verve & Tally, Lda.',
  tagline: 'Year-End Creative Studio & Wrapped Recap Agency',
  city: 'Lisbon',
  address: 'Rua da Boavista 88, 1200-068 Lisbon, Portugal',
  email: 'hello@verveandtally.studio',
  phone: '+351 21 555 0126',
  hours: 'Mon–Fri 09:00–18:00 WET · wrap season until 23 Dec',
  founded: '2019',
  founders: 'Mara Velloso & Jonas Tally',
  stats: [
    { v: '62', l: 'wraps shipped' },
    { v: '41', l: 'brands & teams' },
    { v: '4.8×', l: 'avg share lift' },
    { v: '9', l: 'day average sprint' },
  ],
};

export const NAV = [
  { href: '/', label: 'Studio', n: '01' },
  { href: '/recaps/', label: 'Recaps', n: '02' },
  { href: '/recap-lab/', label: 'Recap Lab', n: '03' },
  { href: '/booking/', label: 'Booking', n: '04' },
];

export const px = (id, w = 1000) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const HERO_PHOTO = { id: 5156622, w: 1600 };

export const TICKER = [
  '2026 WRAP SEASON OPEN',
  '62 WRAPS SHIPPED',
  '41 BRANDS & TEAMS',
  '4.8× AVG SHARE LIFT',
  '9-DAY SPRINT',
  'LISBON · REMOTE',
  'NOW BOOKING KICKOFFS',
];

export const LEDGER = [
  {
    n: '01', period: 'JAN—FEB', title: 'Naming the year',
    note: 'Two workshops, one voice. We write the year’s spine before a single chart moves.',
    tally: '04 briefs', unit: 'briefs',
  },
  {
    n: '02', period: 'MAR—APR', title: 'The data dig',
    note: 'Receipts, plays, laps, tickets, late-night orders — we find the moments worth counting.',
    tally: '214 sources', unit: 'sources',
  },
  {
    n: '03', period: 'MAY—JUN', title: 'Mid-year pulse',
    note: 'A small check-in keeps the story honest and the team awake.',
    tally: '12,480 moments', unit: 'moments',
  },
  {
    n: '04', period: 'JUL—AUG', title: 'Storyboard in motion',
    note: 'Chapters, beats and a voice-over that sounds like a person, not a dashboard.',
    tally: '46 scenes', unit: 'scenes',
  },
  {
    n: '05', period: 'SEP', title: 'The tally salon',
    note: 'You see the first cut while there is still time to argue with it.',
    tally: '03 reviews', unit: 'reviews',
  },
  {
    n: '06', period: 'OCT—NOV', title: 'Build week',
    note: 'Microsite, film, share cards, motion — cut, tested and shipped.',
    tally: '09 launches', unit: 'launches',
  },
  {
    n: '07', period: 'DEC', title: 'Wrap season',
    note: 'Your year goes out. We watch the shares roll in.',
    tally: '4.8M shares', unit: 'shares',
  },
];

export const STEPS = [
  {
    id: 'audit', n: '01', name: 'Audit', week: 'Week 1', days: '2–3 days',
    summary: 'We pull your year apart: data exports, brand kit, and the moments your team still talks about.',
    detail: 'A kickoff call, a shared data map, and a shortlist of the twelve moments that could carry a chapter. No design yet — we agree on facts first.',
    gives: ['Data map & moment shortlist', 'Voice & tone notes', 'Chapter outline (6–12)'],
    tally: '214 sources',
  },
  {
    id: 'storyboard', n: '02', name: 'Storyboard', week: 'Week 2', days: '3 days',
    summary: 'Every chapter gets a headline, a beat and a number. You approve the script before we design a pixel.',
    detail: 'A written script, a visual direction board and the share-card copy. If a chapter has no number worth reading, we cut it now, not at the end.',
    gives: ['Script & scene list', 'Visual direction board', 'Share-card copy'],
    tally: '46 scenes',
  },
  {
    id: 'build', n: '03', name: 'Build', week: 'Week 3', days: '4–5 days',
    summary: 'Design, motion and code in one room. A microsite, film cut and share kit built to ship.',
    detail: 'The story becomes real: motion, sound, responsive layouts and share cards for every channel. You see it twice a day, not once at the end.',
    gives: ['Wrapped microsite or film', 'Motion & sound pass', 'Share cards for every channel'],
    tally: '09 launches',
  },
  {
    id: 'launch', n: '04', name: 'Launch', week: 'Week 4', days: '1–2 days',
    summary: 'We hand over a launch kit, watch the first 48 hours with you and tally what landed.',
    detail: 'Everything you need to post, email and pin: schedule, copy, embeds and analytics. Two days later we send the share report.',
    gives: ['Launch schedule & copy', 'Embed kit + analytics', '48-hour share report'],
    tally: '4.8M shares',
  },
];

export const CATEGORIES = [
  { id: 'all', label: 'All wraps' },
  { id: 'brand', label: 'Brand' },
  { id: 'creator', label: 'Creator' },
  { id: 'team', label: 'Team' },
  { id: 'venue', label: 'Venue' },
];

export const RECAPS = [
  {
    id: 'meridian-coffee', client: 'Meridian Coffee', category: 'brand', year: '2026', format: 'Story',
    hook: 'A year of first pours.', big: '1.2M', bigLabel: 'cups poured', photoId: 15635933,
    alt: 'A barista pouring espresso into a cup with latte art',
    summary: '48 cafés, one loyalty app and a year of very specific orders. Meridian’s wrap counted every first sip — 12 chapters, one per month, each led by the drink that defined it.',
    stats: [['1.2M', 'cups'], ['48', 'cafés'], ['3.4×', 'shares']],
    deliverables: ['12-chapter story', 'In-store QR cards', 'Barista leaderboard'],
    palette: ['#0B0F17', '#10B981', '#F59E0B'],
    quote: 'Our regulars screenshotted their month and posted it before we had even sent the email.',
  },
  {
    id: 'north-loop-run', client: 'North Loop Run Club', category: 'team', year: '2026', format: 'Film',
    hook: '8,412 km, one crew.', big: '8,412', bigLabel: 'kilometres together', photoId: 34180183,
    alt: 'A running club in numbered bibs running along a city street',
    summary: 'A running club does not need a leaderboard to feel like a team. North Loop’s 60-second film counted every early start and every last-place finish, then gave each member a share card with their own number.',
    stats: [['214', 'runners'], ['91%', 'came back'], ['8,412', 'km']],
    deliverables: ['60s data film', 'Personal share cards', 'Club banner set'],
    palette: ['#0B0F17', '#F1F5F9', '#10B981'],
    quote: 'The film made a Tuesday night 5K feel like an event.',
  },
  {
    id: 'palma-records', client: 'Palma Records', category: 'creator', year: '2026', format: 'Microsite',
    hook: '12 months on repeat.', big: '3.1M', bigLabel: 'streams tallied', photoId: 7803550,
    alt: 'A vintage turntable beside sleeves of vinyl records',
    summary: 'An independent label with 34 artists and no ad budget. We turned the year’s plays into a scrolling microsite where every artist got a track page, a top city and a lyric quote card.',
    stats: [['34', 'artists'], ['3.1M', 'plays'], ['420k', 'visits']],
    deliverables: ['Artist microsite', 'Lyric share cards', 'Year-end playlist art'],
    palette: ['#0B0F17', '#F1F5F9', '#F59E0B'],
    quote: 'For the first time our roster looked like a label, not a spreadsheet.',
  },
  {
    id: 'studio-nara', client: 'Studio Nara', category: 'creator', year: '2026', format: 'Film',
    hook: 'The year in off-cuts.', big: '86', bigLabel: 'reels shipped', photoId: 36287813,
    alt: 'A film crew operating a cinema camera on a studio set',
    summary: 'A one-director studio that ships a reel a week. The wrap is a 45-second film that cuts the bloopers, the 2 a.m. renders and the one shot that made the year.',
    stats: [['86', 'reels'], ['240%', 'follower lift'], ['1.4M', 'views']],
    deliverables: ['45s recap film', 'Behind-the-cut zine', 'Sound design pass'],
    palette: ['#0B0F17', '#10B981', '#F1F5F9'],
    quote: 'It sounded like me, which is the only review I cared about.',
  },
  {
    id: 'harbor-hearth', client: 'Harbor & Hearth', category: 'venue', year: '2025', format: 'Microsite',
    hook: '12 rooms, 1,000 nights.', big: '1,014', bigLabel: 'nights hosted', photoId: 26970304,
    alt: 'A comfy armchair beside a warm-lit lamp in a boutique hotel room',
    summary: 'A twelve-room inn on the coast. Guests woke up in rooms they had never seen on the booking page, so we built a wrap that let each room tell its own year — who stayed, what broke, what got fixed.',
    stats: [['1,014', 'nights'], ['12', 'rooms'], ['64%', 'direct bookings']],
    deliverables: ['Room-story microsite', 'Guest thank-you cards', 'Booking-page badge'],
    palette: ['#0B0F17', '#F59E0B', '#F1F5F9'],
    quote: 'Room 4 sold out for next summer the week the wrap went live.',
  },
  {
    id: 'kindling-books', client: 'Kindling Books', category: 'brand', year: '2025', format: 'Story',
    hook: '218,000 pages turned.', big: '218k', bigLabel: 'pages turned', photoId: 20449691,
    alt: 'Wooden shelves packed with books beside a spiral staircase in a bookstore',
    summary: 'A neighbourhood bookshop with a loyalty stamp and a lot of opinions. The wrap counted the books people finished, the ones they lied about, and the seven that sold out twice.',
    stats: [['218k', 'pages'], ['7', 'reprints'], ['41%', 'list growth']],
    deliverables: ['10-chapter story', 'Staff picks zine', 'Window display kit'],
    palette: ['#0B0F17', '#F1F5F9', '#10B981'],
    quote: 'People came in holding their phone, asking for the book from chapter six.',
  },
  {
    id: 'field-notes-fc', client: 'Field Notes FC', category: 'team', year: '2026', format: 'Live deck',
    hook: 'Matchday, tallied.', big: '38', bigLabel: 'matchdays', photoId: 39470725,
    alt: 'A packed football stadium under floodlights at night',
    summary: 'A supporters’ club with a spreadsheet problem. We turned the season into a deck the captains read at the awards night: minutes played, pints spilled, and the one away day nobody missed.',
    stats: [['38', 'matchdays'], ['2,140', 'members'], ['92%', 'renewal']],
    deliverables: ['Awards-night deck', 'Player share cards', 'Season poster'],
    palette: ['#0B0F17', '#10B981', '#F59E0B'],
    quote: 'The room went up when the away-day slide came on.',
  },
  {
    id: 'slow-sunday-market', client: 'Slow Sunday Market', category: 'venue', year: '2025', format: 'Story',
    hook: '52 markets, one city.', big: '52', bigLabel: 'Sundays', photoId: 38623515,
    alt: 'Vendors serving fresh produce at an outdoor farmers market stall',
    summary: 'A weekly market that wanted its regulars to see themselves in the numbers. The wrap is a map-led story with a stall-by-stall tally and a share card for every vendor.',
    stats: [['52', 'markets'], ['184', 'stalls'], ['5.2k', 'shares']],
    deliverables: ['Map-led story', 'Vendor share cards', 'Signage QR trail'],
    palette: ['#0B0F17', '#F59E0B', '#10B981'],
    quote: 'My stall got its own page. Customers came looking for the number.',
  },
  {
    id: 'ostra-oyster-bar', client: 'Ostra Oyster Bar', category: 'venue', year: '2026', format: 'Microsite',
    hook: 'A year shucked.', big: '96,400', bigLabel: 'oysters shucked', photoId: 18294725,
    alt: 'A moody restaurant interior with glowing hanging lights',
    summary: 'A 26-seat bar that shucks more in December than most do all year. The wrap counts oysters, regulars and the seven nights the kitchen ran out of bread.',
    stats: [['96.4k', 'oysters'], ['26', 'seats'], ['3.8×', 'bookings']],
    deliverables: ['Microsite', 'Regulars board', 'Menu QR story'],
    palette: ['#0B0F17', '#F1F5F9', '#F59E0B'],
    quote: 'The regulars board is now the most photographed wall in the bar.',
  },
  {
    id: 'fjord-fitness', client: 'Fjord Fitness', category: 'brand', year: '2026', format: 'Film',
    hook: '1.8 million reps.', big: '1.8M', bigLabel: 'reps logged', photoId: 32085385,
    alt: 'An athlete lifting dumbbells in a modern gym',
    summary: 'A gym chain that wanted members to feel their year in 40 seconds. We built a film cut to their own rep data, plus a personal-best card for every member who opted in.',
    stats: [['1.8M', 'reps'], ['14', 'gyms'], ['2.9×', 'referrals']],
    deliverables: ['40s data film', 'Personal best cards', 'January relaunch kit'],
    palette: ['#0B0F17', '#10B981', '#F1F5F9'],
    quote: 'January sign-ups doubled in a fortnight.',
  },
  {
    id: 'atlas-air', client: 'Atlas Air', category: 'brand', year: '2025', format: 'Story',
    hook: 'Boarded, by the numbers.', big: '4.2M', bigLabel: 'passengers', photoId: 33337075,
    alt: 'An airplane wing against a sunset sky seen from a cabin window',
    summary: 'A regional airline’s year-end note to its crew and its regulars. Every route got a chapter, every delay got an honest line, and the share card went out with the thank-you email.',
    stats: [['4.2M', 'passengers'], ['38', 'routes'], ['71%', 'open rate']],
    deliverables: ['Route story', 'Crew thank-you film', 'Share-card kit'],
    palette: ['#0B0F17', '#F1F5F9', '#F59E0B'],
    quote: 'The most-read email we have ever sent, and it was about our year.',
  },
  {
    id: 'moss-marrow', client: 'Moss & Marrow', category: 'creator', year: '2026', format: 'Microsite',
    hook: 'A year of good growth.', big: '11,208', bigLabel: 'plants rehomed', photoId: 31995176,
    alt: 'Shelves of potted houseplants inside a bright plant shop',
    summary: 'A plant shop that became a plant person. The wrap follows one leaf from cutting to living room, with a care card for every plant adopted that year.',
    stats: [['11,208', 'plants'], ['38', 'workshops'], ['6.4×', 'saves']],
    deliverables: ['Plant-year microsite', 'Care card series', 'Workshop recap reel'],
    palette: ['#0B0F17', '#10B981', '#F59E0B'],
    quote: 'People tagged the shop in their care-card photos all spring.',
  },
];

export const PROCESS_PHOTO = { id: 6281724, alt: 'Three colleagues in a bright studio discussing work around a coffee table' };
export const SALON_PHOTO = { id: 39219950, alt: 'Two people arranging sticky notes on a dark studio wall' };

export const FAQ = [
  {
    q: 'What do you need from us to start?',
    a: 'A data export (or access to the dashboards you already use), your brand kit and 30 minutes with the people who know the year best. If the numbers are messy, that is normal — we have sorted worse.',
  },
  {
    q: 'How long does a wrap take?',
    a: 'Most wraps ship in nine working days from kickoff: three for the audit and storyboard, four for build, two for review and launch. A live deck is faster; a multi-route microsite can take one extra week.',
  },
  {
    q: 'What does a wrap cost?',
    a: 'Wrapped stories start at €6,500, films at €9,000 and microsites at €14,000. Every quote is fixed before we start — no hourly surprises. The kickoff call is free.',
  },
  {
    q: 'Can we use our own designers?',
    a: 'Yes. We can work in your Figma and your repo, or hand over editable source. Some teams take the storyboard and build it themselves; that is a smaller, cheaper engagement.',
  },
  {
    q: 'Do you handle music and voice?',
    a: 'We compose original sound and work with a small roster of voice artists in English, Portuguese and Spanish. Licensing is cleared for web and social for twelve months.',
  },
  {
    q: 'What happens after launch?',
    a: 'You get a 48-hour share report, a launch kit you can reuse next year, and the editable files. We also keep a copy of your year’s data map so next December is not a cold start.',
  },
];

export const FORMATS = [
  { id: 'story', label: 'Story', note: '10-chapter swipe', mult: 1.0, weeks: 3 },
  { id: 'film', label: 'Film', note: '60s data film', mult: 1.18, weeks: 4 },
  { id: 'microsite', label: 'Microsite', note: 'scrolling site', mult: 1.32, weeks: 4 },
  { id: 'deck', label: 'Live deck', note: 'room + screen', mult: 0.88, weeks: 2 },
];

export const WINDOWS = [
  { id: '7', label: '7-day', days: 7, k: 4.2 },
  { id: '30', label: '30-day', days: 30, k: 9.5 },
  { id: '90', label: '90-day', days: 90, k: 17.5 },
];

export const PRESETS = [
  { id: 'obsidian', label: 'Obsidian Night', swatch: '#0B0F17' },
  { id: 'emerald', label: 'Emerald Signal', swatch: '#062A20' },
  { id: 'amber', label: 'Amber Hour', swatch: '#1B1305' },
  { id: 'ice', label: 'Ice Daylight', swatch: '#F1F5F9' },
];

export const AUD_SIZES = [
  1000, 2000, 4000, 8000, 15000, 25000, 40000, 60000, 100000, 150000, 250000, 400000, 600000, 1000000,
];

export const SPRINT_STEPS = [
  { id: 'audit', label: 'Week 1 — Audit', body: 'Data map, moment shortlist and a chapter outline. We agree on facts before a single frame is designed.', gives: ['Data map', 'Moment shortlist', 'Chapter outline'] },
  { id: 'story', label: 'Week 2 — Storyboard', body: 'Script, scene list and visual direction. Every chapter earns its place with a number or a moment.', gives: ['Script', 'Scene list', 'Direction board'] },
  { id: 'build', label: 'Week 3 — Build', body: 'Motion, sound, layouts and share cards — built, tested on phone and desktop, and shown to you twice a day.', gives: ['Film or microsite', 'Share cards', 'Motion & sound pass'] },
  { id: 'launch', label: 'Week 4 — Launch', body: 'Launch kit, schedule and embeds, then a 48-hour share report once your year is out in the world.', gives: ['Launch kit', 'Embed + analytics', '48-hour report'] },
];
