/* Zingara 2026 — shared festival data. All names and copy are original. */
window.ZG = (function () {
  'use strict';

  const CATEGORIES = [
    { id: 'star-stages', name: 'Star Stages', short: 'STAR', color: '#EC4899', tag: 'Dance, music, live spectacle', line: 'The big rooms, the late slots, the acts people queue for.' },
    { id: 'sonic-lab', name: 'Sonic Lab', short: 'SONIC', color: '#06B6D4', tag: 'Production, bands, bass', line: 'Laptops, pedals and loud things in small rooms.' },
    { id: 'wordcraft', name: 'Wordcraft', short: 'WORDS', color: '#FFD849', tag: 'Poetry, debate, fiction', line: 'Arguments, stories and the occasional perfect sentence.' },
    { id: 'design-arena', name: 'Design Arena', short: 'DESIGN', color: '#C8FF00', tag: 'Type, identity, motion', line: 'Timed briefs, hostile juries, beautiful panic.' },
    { id: 'street-arts', name: 'Street Arts', short: 'STREET', color: '#FF6035', tag: 'Murals, busking, chaos', line: 'The campus as a stage with no green room.' },
    { id: 'visuals', name: 'Visuals', short: 'VISUAL', color: '#6666D9', tag: 'Film, photo, projection', line: 'Darkrooms, light leaks and one-minute films.' },
    { id: 'arcade', name: 'Arcade', short: 'ARCADE', color: '#F58BD1', tag: 'Brackets, pixels, speed', line: 'CRT glow, cramped brackets and very loud upsets.' },
    { id: 'athletics', name: 'Athletics', short: 'SPORT', color: '#5BD7E8', tag: 'Courts, tracks, ropes', line: 'Floodlights, floor burns and a finish line.' }
  ];

  const STAGES = [
    { id: 'prism', name: 'PRISM MAIN', short: 'PRISM', color: '#EC4899', x: 300, y: 210, blurb: 'The biggest rig on site: 12m stage, full band backline and a crowd that spills onto the lawn.' },
    { id: 'halo', name: 'HALO ROOM', short: 'HALO', color: '#06B6D4', x: 690, y: 160, blurb: 'A black-box room for loud, close sets. Capacity 400 and no barrier between acts and audience.' },
    { id: 'underglass', name: 'UNDERGLASS', short: 'GLASS', color: '#C8FF00', x: 760, y: 440, blurb: 'The glasshouse print and projection space. Daylight by day, mapped light after eight.' },
    { id: 'makers', name: "MAKERS' YARD", short: 'YARD', color: '#FFD849', x: 320, y: 500, blurb: 'Open-air workbenches, spray walls and the busking pitch. Dust is part of the programme.' },
    { id: 'north', name: 'NORTH QUAD', short: 'QUAD', color: '#6666D9', x: 520, y: 640, blurb: 'Courts, tracks and the dodgeball floor. Covered seating for anyone who came to watch.' }
  ];

  const DAYS = [
    { n: 0, name: 'PRE-FEST', dates: '14—16 DEC', dateLong: 'Mon 14 — Wed 16 December', color: '#B18BD5', note: 'Prelims, load-in and the first warm-up sets.' },
    { n: 1, name: 'DAY ONE', dates: '18 DEC', dateLong: 'Friday 18 December', color: '#F78920', note: 'Gates, first rounds and the opening spectacular.' },
    { n: 2, name: 'DAY TWO', dates: '19 DEC', color: '#EC3299', dateLong: 'Saturday 19 December', note: 'The heavy bracket day. Eight stages, no gaps.' },
    { n: 3, name: 'DAY THREE', dates: '20 DEC', color: '#FBC341', dateLong: 'Sunday 20 December', note: 'Semis, streets and the late-night cinema.' },
    { n: 4, name: 'DAY FOUR', dates: '21 DEC', color: '#A8D943', dateLong: 'Monday 21 December', note: 'Finals week begins. Everyone is slightly feral.' },
    { n: 5, name: 'FINALE', dates: '22 DEC', color: '#118CC4', dateLong: 'Tuesday 22 December', note: 'Grand finals, the closing set and one last lap.' }
  ];

  const SLOTS = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00', '20:30'];

  const SEED = {
    'star-stages': [
      ['Kaleido Night', 'The opening ceremony, rebuilt as a five-act stage spectacular.', '4–8', 'Elite'],
      ['Chorus Riot', 'Forty voices, one loop pedal, zero adults in the room.', '4–8', 'Charged'],
      ['Fifteen Minutes', 'One solo spotlight, fifteen minutes, no second chances.', 'Solo', 'Elite'],
      ['Open Mic Cathedral', 'A sacred hour for first-time performers and terrible jokes.', 'Solo', 'Open'],
      ['The Grand Stand', 'A campus crew stages a full spectacle in one continuous take.', '4–8', 'Elite'],
      ['Duet Roulette', 'Strangers are paired backstage. The song is drawn at random.', 'Duo', 'Charged'],
      ['Spotlight Relay', 'Four acts, one chase. The light moves, you keep up.', '3–6', 'Charged'],
      ['Nightfall Set', 'The closing slot where the festival gets honest.', '2–4', 'Elite'],
      ['Encore! Encore!', 'Bring your best ninety seconds and a plan for the second one.', 'Solo', 'Open'],
      ['Star of Zingara', 'The individual title. Five rounds, one stage, no map.', 'Solo', 'Elite'],
      ['Warm-Up Riot', 'The pre-fest buzz: flash sets across the whole campus.', '2–4', 'Open']
    ],
    'sonic-lab': [
      ['Loop Theory', 'Build a track from one sample and a stubborn bassline.', 'Duo', 'Charged'],
      ['Distortion Garden', 'Shoegaze, feedback and pedals set to dangerous.', '3–6', 'Open'],
      ['Low-End Society', 'A bass-forward battle judged on groove, not volume.', 'Solo', 'Charged'],
      ['Acoustic Underpass', 'Unplugged sets in a tunnel with suspicious reverb.', 'Solo', 'Open'],
      ['Beat Kitchen', 'Ten producers, one drum machine, sixty minutes.', 'Solo', 'Elite'],
      ['Feedback Choir', 'A noisy ensemble that turns interference into harmony.', '4–8', 'Open'],
      ['Sample Safari', 'Crate-dig, chop, and flip a secret sound library.', 'Duo', 'Charged'],
      ['Synth Petting Zoo', 'Modular toys, wobbly arpeggios, joyful chaos.', '2–4', 'Open'],
      ['Bassline Bazaar', 'Trade a loop, steal a rhythm, leave with a track.', '2–4', 'Charged'],
      ['Silent Disco Riot', 'Three channels. One crowd. Nobody agrees on the tempo.', '4–8', 'Open'],
      ['Pre-Fest Soundcheck', 'Load-in jam for anyone helping build the stages.', '3–6', 'Open', 1]
    ],
    'wordcraft': [
      ['Slam & The City', 'Three minutes, no props, all nerve.', 'Solo', 'Charged'],
      ['Debate Gauntlet', 'Seven minutes, one impossible motion, no notes.', 'Duo', 'Elite'],
      ['Micro Fiction Relay', 'A story in six sentences, passed between four writers.', '3–6', 'Open'],
      ['Spellbound', 'The spelling bee with a live band and cruel words.', 'Solo', 'Elite'],
      ['Headline Duel', 'Write tomorrow front page in fifteen minutes.', 'Duo', 'Charged'],
      ['Poetry Roulette', 'Your topic is drawn on stage. Your dignity is optional.', 'Solo', 'Open'],
      ['The 90-Second Story', 'A true story, told before the timer kills it.', 'Solo', 'Charged'],
      ['Crossword Colosseum', 'Giant grid, two teams, one eraser.', '2–4', 'Open'],
      ['Voice Note', 'Record a two-minute audio essay. No edits allowed.', 'Solo', 'Open'],
      ['Open Letter', 'Write to someone who will never read it. Read it aloud.', 'Solo', 'Charged'],
      ['Pre-Fest Qualifier', 'The written prelim that seeds the main brackets.', 'Solo', 'Open', 1]
    ],
    'design-arena': [
      ['Type Fight', 'Two typefaces enter. One hierarchy survives.', 'Solo', 'Elite'],
      ['Poster in 20', 'Twenty minutes, one poster, one very odd brief.', 'Solo', 'Charged'],
      ['Kaleido Identity', 'Rebuild our festival mark without seeing it first.', '2–4', 'Elite'],
      ['Zine Machine', 'Eight pages, folded and printed before the bell.', '2–4', 'Open'],
      ['Pixel Perfect', 'Recreate a classic screen from memory, pixel by pixel.', 'Solo', 'Charged'],
      ['Colour Theory Rumble', 'Pick a palette, defend it to a hostile jury.', 'Solo', 'Open'],
      ['Packaging Rehab', 'Rescue an ugly product with a better box.', '2–4', 'Open'],
      ['Motion Sprint', 'A three-second loop that has to sell a whole idea.', 'Solo', 'Charged'],
      ['Brand Autopsy', 'Dissect a famous identity and rebuild its bones.', '2–4', 'Open'],
      ['Wildcard Wireframe', 'Design a screen for a product that should not exist.', 'Solo', 'Elite'],
      ['Pre-Fest Portfolio Drop', 'Submit your book before the gates open.', 'Solo', 'Open', 1]
    ],
    'street-arts': [
      ['Chalk the Block', 'Claim a square metre of campus in colour.', 'Solo', 'Open'],
      ['Cypher Corner', 'An open circle, a beat, and whoever steps in next.', 'Solo', 'Open'],
      ['Pop-Up Mural', 'A wall, six hours, one collective image.', '4–8', 'Charged'],
      ['Sticker Bomb', 'Make a sticker. Hide it well. Get found.', 'Solo', 'Open'],
      ['Human Statues', 'Hold the pose while the crowd tries to break you.', 'Solo', 'Charged'],
      ['Graffiti Relay', 'Four writers, one wall, twenty minutes each.', '3–6', 'Elite'],
      ['Busker Bounty', 'Street sets judged by the coins, not the claps.', 'Solo', 'Charged'],
      ['Sidewalk Symphony', 'Turn the queue into an instrument.', '4–8', 'Charged'],
      ['Tape Art Takeover', 'Build a creature from tape on a glass wall.', '2–4', 'Open'],
      ['Flash Theatre', 'A five-minute play that appears out of nowhere.', '3–6', 'Elite'],
      ['Warm-Up Chalk Jam', 'Practice wall for the pre-fest crowd.', 'Solo', 'Open']
    ],
    'visuals': [
      ['Light Leak', 'Shoot the festival after dark with one light source.', 'Solo', 'Charged'],
      ['Projection Mapping Jam', 'Wrap a building in moving images in one night.', '3–6', 'Elite'],
      ['Analog Darkroom', 'Develop a roll by hand, no screens.', 'Solo', 'Open'],
      ['Photo Haiku', 'Three images that say what one sentence cannot.', 'Solo', 'Charged'],
      ['Frame Rate', 'A one-minute film shot entirely in-camera.', '2–4', 'Elite'],
      ['Shadow Play', 'Tell a story with a lamp and your hands.', '2–4', 'Open'],
      ['Glass & Grain', 'Shoot through something broken and make it beautiful.', 'Solo', 'Open'],
      ['The Long Exposure', 'One frame, thirty seconds, a moving crowd.', 'Solo', 'Charged'],
      ['Colour Field', 'A series of six images built on one colour.', 'Solo', 'Open'],
      ['Film in a Day', 'Write, shoot, cut and screen before midnight.', '4–8', 'Elite'],
      ['Pre-Fest Contact Sheet', 'Submit a printed sequence for the wall.', 'Solo', 'Open']
    ],
    'arcade': [
      ['Pixel Rumble', 'A knockout bracket on a CRT that owes us nothing.', 'Solo', 'Charged'],
      ['Speedrun Cathedral', 'Any percent. No glitches. Loud crowd.', 'Solo', 'Elite'],
      ['Fighting Game Gauntlet', 'Best of three, winner stays on.', 'Solo', 'Charged'],
      ['Retro Relay', 'Four players, one life each, one shift.', '4–8', 'Open'],
      ['Puzzle Pit', 'Blocks, timing, and a very patient referee.', 'Solo', 'Open'],
      ['Co-op Chaos', 'Two controllers, one brain cell.', 'Duo', 'Open'],
      ['Rhythm Button', 'Hit the beat or face the crowd.', 'Solo', 'Charged'],
      ['Boss Rush', 'Every boss, back to back, no saves.', 'Solo', 'Elite'],
      ['Cardboard Console', 'Build a playable game from cardboard and spite.', '3–6', 'Open'],
      ['Last Life', 'One stock each. The floor is leaving.', '2–4', 'Charged'],
      ['Pre-Fest Ladder', 'Open ladder night before the brackets lock.', 'Solo', 'Open', 1]
    ],
    'athletics': [
      ['Neon 5K', 'A night run through campus in whatever glows.', 'Solo', 'Open'],
      ['Dodgeball Disco', 'Dodge, dance, repeat. Music does not stop.', '4–8', 'Charged'],
      ['Tug of Glory', 'Eight hands, one rope, no mercy.', '4–8', 'Open'],
      ['Hoop Dreams', 'Three-on-three under the floodlights.', '3–6', 'Charged'],
      ['Footwork Frenzy', 'A freestyle footwork battle with a live drummer.', 'Solo', 'Elite'],
      ['Relay Roulette', 'Your team is drawn five minutes before the gun.', '4–8', 'Open'],
      ['Wall Climb', 'A bouldering ladder for people who forgot fear.', 'Solo', 'Elite'],
      ['Table Tennis Thunder', 'Ping pong at a volume the library can hear.', 'Duo', 'Charged'],
      ['Kite Derby', 'Build it, fly it, do not let go.', '2–4', 'Open'],
      ['Final Whistle', 'The closing match between the week best.', '4–8', 'Elite'],
      ['Sunrise Stretch', 'A 6am mobility session for the truly keen.', 'Solo', 'Open']
    ]
  };

  const TEAM_MAX = { 'Solo': 1, 'Duo': 2, '2–4': 4, '3–6': 6, '4–8': 8 };

  const EVENTS = [];
  Object.keys(SEED).forEach(function (catId, ci) {
    const cat = CATEGORIES.find(function (c) { return c.id === catId; });
    SEED[catId].forEach(function (row, i) {
      const pre = row[4] || /^(Pre-Fest|Warm-Up)/.test(row[0]);
      const day = pre ? 0 : 1 + ((i + ci * 2) % 5);
      const time = SLOTS[(i * 3 + ci) % SLOTS.length];
      const stage = STAGES[(i * 2 + ci) % STAGES.length];
      EVENTS.push({
        id: catId + '-' + String(i + 1).padStart(2, '0'),
        code: cat.short + '-' + String(i + 1).padStart(2, '0'),
        name: row[0],
        blurb: row[1],
        team: row[2],
        teamMax: TEAM_MAX[row[2]] || 1,
        level: row[3],
        day: day,
        time: time,
        stage: stage.id,
        cat: catId,
        catName: cat.name,
        catColor: cat.color,
        stageName: stage.name,
        stageColor: stage.color
      });
    });
  });

  const RULES = [
    {
      n: '01', title: 'General rules', color: '#FF6035',
      intro: 'Zingara is open to undergraduate and postgraduate students of any recognised college. One team per college, per event. No merged crews, no ringers.',
      points: [
        'Carry a physical student ID and your festival pass for the whole week. Phone photos of an ID will not get you into a bracket.',
        'The participation age cap is 26 on 18 December 2026. Open categories (the quiz, the jam, the 5K) are exempt.',
        'Each college may enter one team in a group event. Cross-college and open teams are not permitted, except in the three Open categories marked on the event page.',
        'Substitutions are allowed until your first round starts. After that the sheet is locked, including finals.',
        'On-the-spot entry is allowed only where the event page says so, and only while slots remain.'
      ]
    },
    {
      n: '02', title: 'Entry & ID', color: '#F58BD1',
      intro: 'Registration is online only. Your reference is the QR on your pass; the desk scans it, not a screenshot of it.',
      points: [
        'Report to the desk 45 minutes before your scheduled start. Late entry closes 15 minutes before the round and reopens only at the organisers discretion.',
        'Bring your own instruments, sticks and pedals. Backline at Prism Main covers drums, keys and two guitar amps.',
        'Pen drives must be labelled with your event code. Audio only. The desk will not troubleshoot a corrupted file while your round is running.',
        'Prop and track lists are due at the representatives meeting on 17 December. An unlisted prop is a disqualification, not a discussion.',
        'Wristbands are non-transferable. A cut or stretched band is a void band.'
      ]
    },
    {
      n: '03', title: 'Scoring', color: '#FFD849',
      intro: 'College points decide the overall shield. Individual points decide Star of Zingara. Both are audited twice, on the night and at the close.',
      points: [
        'College points for a win: 25 group, 20 duet, 15 solo. Second place takes 20, 15 and 10. Third takes 15, 10 and 5.',
        'Every college that enters an event receives 2 participation points. On-the-spot teams receive none.',
        'Individual points run the other way: a solo win is worth 25, a duet 20, a group 15. Second is 20, 15, 10; third is 15, 10, 5.',
        'A tie for Star of Zingara is broken by the most first places, then by solo or duet wins over group wins, then by the judges vote.',
        'Judges score live. Protests go to the head judge within ten minutes of a result, with a 500-word written statement and no shouting.'
      ]
    },
    {
      n: '04', title: 'Fair play', color: '#C9FA34',
      intro: 'The short version: make something, do not wreck anything, and let the next person have their turn.',
      points: [
        'No obscenity, no hate, no humiliating a volunteer. If you are unsure about a costume or a bit, ask a producer before you perform it.',
        'No smoke, haze, flame, glitter cannons or anything that sets off the fire panel. Battery-powered LEDs are welcome.',
        'Smoking, alcohol and pan masala are banned everywhere on site, including the car park and the green room.',
        'Damage to campus property ends that college participation, not just the event. Repair costs are invoiced to the college.',
        'The judges, the head producer and the safety lead have the final word. Rights of admission are reserved and a pass can be revoked for conduct.'
      ]
    }
  ];

  const byId = {};
  EVENTS.forEach(function (e) { byId[e.id] = e; });
  const catById = {}, stageById = {};
  CATEGORIES.forEach(function (c) { catById[c.id] = c; });
  STAGES.forEach(function (s) { stageById[s.id] = s; });

  function dayN(n) { return DAYS.find(function (d) { return d.n === Number(n); }); }
  function dayLabel(n) { const d = dayN(n); return d ? d.name + ' · ' + d.dates : 'DAY ' + n; }
  function eventsForDay(n) { return EVENTS.filter(function (e) { return e.day === Number(n); }); }

  return {
    CATEGORIES: CATEGORIES, STAGES: STAGES, DAYS: DAYS, SLOTS: SLOTS,
    EVENTS: EVENTS, RULES: RULES, byId: byId, catById: catById, stageById: stageById,
    dayN: dayN, dayLabel: dayLabel, eventsForDay: eventsForDay
  };
})();
