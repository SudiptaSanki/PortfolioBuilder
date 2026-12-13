/* Solstice Arcade — 2026 content model */

export const TROPHIES = [
  {
    id: 'cold-start', name: 'Cold Start', kind: 'cartridge', rarity: 'standard', earned: true,
    date: '12 Jan 2026', hours: 3, progress: 100,
    desc: 'First session of the year, logged at 00:04 on 1 January. Nine minutes of menu music before a single credit went in.'
  },
  {
    id: 'persistence-patch', name: 'Persistence Patch', kind: 'floppy', rarity: 'rare', earned: true,
    date: '24 Jan 2026', hours: 26, progress: 100,
    desc: 'Finished a run after nine continues, one of them at 3 a.m. The save file survived a console update and a power cut.'
  },
  {
    id: 'perfect-frame', name: 'Perfect Frame', kind: 'cup', rarity: 'epic', earned: true,
    date: '14 Feb 2026', hours: 46, progress: 100,
    desc: 'Cleared Neon Cascade stage 4 without losing a life. 11 minutes 42 seconds, no damage, no save states.'
  },
  {
    id: 'late-shift', name: 'Late Shift', kind: 'hourglass', rarity: 'standard', earned: true,
    date: '02 Mar 2026', hours: 61, progress: 100,
    desc: '41 sessions started after 1 a.m. this year. The quietest one ran 74 minutes, alone, on a Tuesday.'
  },
  {
    id: 'cartridge-archivist', name: 'Cartridge Archivist', kind: 'cassette', rarity: 'rare', earned: true,
    date: '22 Mar 2026', hours: 38, progress: 100,
    desc: 'Twelve games released before 1998, played on the original hardware where possible. Two needed a cotton bud and patience.'
  },
  {
    id: 'couch-coop', name: 'Couch Co-op', kind: 'joystick', rarity: 'standard', earned: true,
    date: '05 Apr 2026', hours: 19, progress: 100,
    desc: 'Six sessions with a second controller plugged in. Four of them ended in an argument about the jump button.'
  },
  {
    id: 'streak-23', name: 'Streak of Twenty-Three', kind: 'flame', rarity: 'epic', earned: true,
    date: '28 Apr 2026', hours: 52, progress: 100,
    desc: 'Twenty-three days in a row with at least one credit played. It broke on a Tuesday, four minutes before midnight.'
  },
  {
    id: 'boss-rush', name: 'Boss Rush', kind: 'skull', rarity: 'epic', earned: true,
    date: '16 May 2026', hours: 74, progress: 100,
    desc: 'Nine bosses down in one sitting. Two first-try kills, one attempt that lasted long enough to finish a pot of coffee.'
  },
  {
    id: 'score-scribe', name: 'Score Scribe', kind: 'medal', rarity: 'rare', earned: true,
    date: '07 Jun 2026', hours: 44, progress: 100,
    desc: 'One hundred high scores written down by hand. The notebook has a coffee ring on page 41 and a pressed ticket on page 63.'
  },
  {
    id: 'sunrise-save', name: 'Sunrise Save', kind: 'star', rarity: 'standard', earned: true,
    date: '21 Jun 2026', hours: 12, progress: 100,
    desc: 'Saved at 05:12, came back at 05:14. The screen was the only light in the room, which felt like the point.'
  },
  {
    id: 'coin-purse', name: 'Coin Purse', kind: 'stack', rarity: 'standard', earned: true,
    date: '09 Jul 2026', hours: 57, progress: 100,
    desc: '10,000 credits banked across the year, most of them in Cascade mode. You still refuse to spend them on continues.'
  },
  {
    id: 'second-wind', name: 'Second Wind', kind: 'heart', rarity: 'rare', earned: true,
    date: '02 Aug 2026', hours: 33, progress: 100,
    desc: 'Back from one hit point three times in a single night. The third one was a genuine mistake with the pause button.'
  },
  {
    id: 'modest-machine', name: 'Modest Machine', kind: 'handheld', rarity: 'standard', earned: true,
    date: '19 Sep 2026', hours: 8, progress: 100,
    desc: 'Sixty hours on the handheld, mostly on trains. The d-pad has a soft spot that no cleaning will fix.'
  },
  {
    id: 'no-hit-november', name: 'No Hit November', kind: 'shield', rarity: 'mythic', earned: true,
    date: '30 Nov 2026', hours: 96, progress: 100,
    desc: 'A full month without taking damage in ranked play. 1.2% of players managed it. You did it in the last 40 minutes.'
  },
  {
    id: 'rerun-ritual', name: 'Rerun Ritual', kind: 'die', rarity: 'rare', earned: false,
    date: 'Locked', hours: 34, progress: 62,
    desc: 'Replay one stage forty times to shave two seconds. You have done thirty-one of them. The record is 01:12.44.'
  },
  {
    id: 'midnight-marathon', name: 'Midnight Marathon', kind: 'rocket', rarity: 'epic', earned: false,
    date: 'Locked', hours: 57, progress: 78,
    desc: 'Seven hours in one sitting on a single credit. Longest so far: five hours thirty-eight. Hydration is the usual problem.'
  },
  {
    id: 'year-end-clear', name: 'Year-End Clear', kind: 'crown', rarity: 'mythic', earned: false,
    date: 'Locked', hours: 120, progress: 94,
    desc: 'Complete every item on the 2026 checklist. Seventeen of eighteen done. The last one needs a second player.'
  },
  {
    id: 'solstice-crown', name: 'Solstice Crown', kind: 'gem', rarity: 'mythic', earned: false,
    date: 'Locked', hours: 91, progress: 71,
    desc: 'Finish in the global top 100 on 31 December. Current position 214. The board closes at 23:59 UTC.'
  }
];

export const RARITY_LABEL = { standard: 'Standard', rare: 'Rare', epic: 'Epic', mythic: 'Mythic' };
export const RARITY_RANK = { standard: 0, rare: 1, epic: 2, mythic: 3 };
export const RARITY_TONE = { standard: 'standard', rare: 'rare', epic: 'epic', mythic: 'mythic' };

export const MILESTONES = [
  {
    idx: 'M-01', title: 'The streak that held for three weeks', stat: '23 days · 28 Apr',
    body: 'March rain, a dead controller and one late shift on the factory floor. You still put a credit in every night until the 23rd.'
  },
  {
    idx: 'M-02', title: 'Nine bosses, one pot of coffee', stat: '9 kills · 16 May',
    body: 'The May run nobody watched. Two of the kills were first attempts, which you have mentioned roughly forty times since.'
  },
  {
    idx: 'M-03', title: 'Seven hours on a single credit', stat: '5h 38m · 02 Aug',
    body: 'Second Wind came at hour five. You kept playing until the screen washed out and the room went grey at the edges.'
  },
  {
    idx: 'M-04', title: 'A month without damage', stat: '1.2% of players · 30 Nov',
    body: 'No Hit November finished at 23:40 on the last night, with 40 minutes to spare and both thumbs shaking.'
  },
  {
    idx: 'M-05', title: 'The board closes at midnight', stat: 'Rank 214 · 31 Dec',
    body: 'Solstice Crown needs the top 100. You are 114 places out with three weeks of the year left on the clock.'
  }
];

export const LEADERBOARD = [
  { rank: 1, name: 'K. OYELARAN', score: 984210, cab: 'NEON' },
  { rank: 2, name: 'SABLE_77', score: 961080, cab: 'CASCADE' },
  { rank: 3, name: 'M. TANAKA', score: 902440, cab: 'ORBIT' },
  { rank: 4, name: 'D. FERREIRA', score: 877150, cab: 'NEON' },
  { rank: 5, name: 'GHOST_PIXEL', score: 851900, cab: 'CASCADE' },
  { rank: 6, name: 'A. NOVAK', score: 802330, cab: 'GRAVITY' },
  { rank: 7, name: 'YOU', score: 798640, cab: 'NEON', you: true },
  { rank: 8, name: 'R. IYER', score: 771205, cab: 'ORBIT' },
  { rank: 9, name: 'J. MOSS', score: 744880, cab: 'CASCADE' },
  { rank: 10, name: 'T. BERGMAN', score: 701460, cab: 'GRAVITY' }
];

export const MONTH_LABELS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
