/* Kintsugi Audio — shared catalogue data. Edit content here. */
(function () {
  'use strict';

  const MODELS = [
    {
      id: 'k101', code: 'K-101', name: 'Hana', type: 'integrated', typeLabel: 'Integrated',
      topology: 'Single-ended 300B, zero feedback', output: 8, outputLabel: '2 × 8 W',
      price: 1280000, year: 2024, tubes: 2, tube: '300b', transformer: 'toroid', finish: 'graphite',
      tag: 'One pair a year', status: 'In progress',
      desc: 'Two 300B triodes, one rectifier, and nothing between the signal and the speaker posts. The output transformers are wound in the Kyoto bench with 0.05 mm laminations so the top octave stays open at low volume.',
      specs: [['Valves', '2 × 300B, 1 × 5U4G'], ['Power', '2 × 8 W into 8 Ω'], ['Bandwidth', '12 Hz – 42 kHz, −3 dB'], ['Chassis', 'Milled 6082 aluminium, 6 mm face'], ['Weight', '18.4 kg'], ['Finish', 'Anodised graphite / gold seam']]
    },
    {
      id: 'k102', code: 'K-102', name: 'Koe', type: 'headphone', typeLabel: 'Headphone',
      topology: 'OTL, 6AS7 dual triode', output: 2, outputLabel: '2 × 2 W',
      price: 540000, year: 2025, tubes: 2, tube: '6as7', transformer: 'toroid', finish: 'aluminium',
      tag: 'Bench stock', status: 'Available',
      desc: 'A transformerless headphone amplifier for 32–600 Ω loads. The 6AS7 runs at 90 mA and warms the bass without the bloom that transformer coupling adds.',
      specs: [['Valves', '2 × 6AS7G, 1 × 6SN7'], ['Power', '2 × 2 W into 32 Ω'], ['Outputs', '4-pin XLR, 6.35 mm'], ['Noise floor', '−104 dBu, A-weighted'], ['Weight', '6.2 kg'], ['Finish', 'Brushed aluminium']]
    },
    {
      id: 'k204', code: 'K-204', name: 'Seam', type: 'integrated', typeLabel: 'Integrated',
      topology: 'Push–pull KT88, ultralinear', output: 45, outputLabel: '2 × 45 W',
      price: 1680000, year: 2023, tubes: 4, tube: 'kt88', transformer: 'toroid', finish: 'graphite',
      tag: 'The house amp', status: 'One pair left',
      desc: 'The build most people listen to first. Four KT88s in ultralinear, a hand-wound toroid, and a 24-step attenuator instead of a volume pot. Set the bias once and it holds for a year.',
      specs: [['Valves', '4 × KT88, 2 × 12AU7'], ['Power', '2 × 45 W (UL) / 2 × 24 W (triode)'], ['Bandwidth', '8 Hz – 68 kHz, −3 dB'], ['Inputs', '4 line, 1 phono option'], ['Weight', '24.8 kg'], ['Finish', 'Anodised graphite']]
    },
    {
      id: 'k205', code: 'K-205', name: 'Asa', type: 'integrated', typeLabel: 'Integrated',
      topology: 'Push–pull EL34, fixed bias', output: 30, outputLabel: '2 × 30 W',
      price: 890000, year: 2024, tubes: 4, tube: 'el34', transformer: 'twin', finish: 'aluminium',
      tag: 'Morning set', status: 'Available',
      desc: 'A lighter push–pull build for small rooms and efficient speakers. The EL34s are run at 60% dissipation, which keeps the midrange plain and the valves long-lived.',
      specs: [['Valves', '4 × EL34, 1 × 12AX7'], ['Power', '2 × 30 W into 8 Ω'], ['Bandwidth', '15 Hz – 38 kHz, −3 dB'], ['Inputs', '3 line'], ['Weight', '16.1 kg'], ['Finish', 'Brushed aluminium']]
    },
    {
      id: 'k306', code: 'K-306', name: 'Tsugu', type: 'integrated', typeLabel: 'Integrated',
      topology: 'Parallel single-ended KT88', output: 22, outputLabel: '2 × 22 W',
      price: 2140000, year: 2022, tubes: 4, tube: 'kt88', transformer: 'single', finish: 'graphite',
      tag: 'Repair from 1999', status: 'In progress',
      desc: 'A 1999 repair that became a model. Two KT88s per channel in parallel single-ended, one potted output transformer per side, and the original gold seam still visible on the left cheek.',
      specs: [['Valves', '4 × KT88, 1 × 5AR4'], ['Power', '2 × 22 W into 8 Ω'], ['Bandwidth', '10 Hz – 46 kHz, −3 dB'], ['Inputs', '2 line'], ['Weight', '29.5 kg'], ['Finish', 'Graphite with kintsugi seam']]
    },
    {
      id: 'k307', code: 'K-307', name: 'Sumi', type: 'phono', typeLabel: 'Phono',
      topology: 'MM / MC, 12AX7 cascade', output: 0, outputLabel: 'MM / MC',
      price: 720000, year: 2025, tubes: 3, tube: '12ax7', transformer: 'toroid', finish: 'aluminium',
      tag: 'For the deck', status: 'Available',
      desc: 'Three 12AX7s in a passive RIAA network with 0.5% tolerance parts. The moving-coil setting adds a step-up transformer rather than gain, which keeps the noise floor where it belongs.',
      specs: [['Valves', '3 × 12AX7'], ['Gain', '42 dB MM / 64 dB MC'], ['RIAA', '±0.3 dB, 20 Hz – 20 kHz'], ['Loading', '10 – 1000 Ω, switchable'], ['Weight', '8.8 kg'], ['Finish', 'Brushed aluminium']]
    },
    {
      id: 'k402', code: 'K-402', name: 'Hikari', type: 'power', typeLabel: 'Monobloc',
      topology: 'Push–pull KT150, class A/B', output: 60, outputLabel: '60 W each',
      price: 2980000, year: 2023, tubes: 4, tube: 'kt88', transformer: 'twin', finish: 'graphite',
      tag: 'Pair 04 of 12', status: 'In progress',
      desc: 'A monobloc pair with separate power and output chassis. The KT150s run conservatively at 55 W plate, and the meter on the front is a true current meter, not a lamp.',
      specs: [['Valves', '4 × KT150 per block'], ['Power', '60 W into 8 Ω'], ['Bandwidth', '6 Hz – 74 kHz, −3 dB'], ['Inputs', 'XLR, RCA'], ['Weight', '31 kg per block'], ['Finish', 'Anodised graphite']]
    },
    {
      id: 'k403', code: 'K-403', name: 'Yama', type: 'power', typeLabel: 'Monobloc',
      topology: 'Push–pull KT120, bridge', output: 100, outputLabel: '100 W each',
      price: 3460000, year: 2022, tubes: 6, tube: 'kt88', transformer: 'twin', finish: 'graphite',
      tag: 'Built to order', status: 'Waitlist',
      desc: 'The largest thing the bench makes. Six KT120s per block, a 1.2 kVA transformer, and a soft-start circuit that brings the filaments up over ninety seconds.',
      specs: [['Valves', '6 × KT120 per block'], ['Power', '100 W into 8 Ω'], ['Bandwidth', '5 Hz – 80 kHz, −3 dB'], ['Inputs', 'XLR only'], ['Weight', '44 kg per block'], ['Finish', 'Anodised graphite']]
    },
    {
      id: 'k505', code: 'K-505', name: 'Kintsugi', type: 'integrated', typeLabel: 'Reference',
      topology: 'Push–pull KT88, dual mono', output: 100, outputLabel: '2 × 100 W',
      price: 4200000, year: 2025, tubes: 8, tube: 'kt88', transformer: 'toroid', finish: 'graphite',
      tag: 'Reference build', status: 'On the bench',
      desc: 'The reference. Eight KT88s, two toroids, copper busbars from rectifier to output stage, and a seam of gold lacquer across the faceplate where a 2011 chassis was repaired rather than replaced.',
      specs: [['Valves', '8 × KT88, 4 × 12AU7'], ['Power', '2 × 100 W (UL) / 2 × 48 W (triode)'], ['Bandwidth', '4 Hz – 92 kHz, −3 dB'], ['Inputs', '5 line, XLR'], ['Weight', '38.6 kg'], ['Finish', 'Graphite, gold kintsugi seam']]
    },
    {
      id: 'k506', code: 'K-506', name: 'Hoshi', type: 'integrated', typeLabel: 'Integrated',
      topology: 'Push–pull 6550, cathode bias', output: 70, outputLabel: '2 × 70 W',
      price: 1920000, year: 2024, tubes: 4, tube: 'kt88', transformer: 'toroid', finish: 'aluminium',
      tag: 'Bench stock', status: 'Available',
      desc: 'A cathode-biased 6550 build that asks nothing of its owner. No adjustment, no matched sets to chase, and a faceplate brushed in one direction only.',
      specs: [['Valves', '4 × 6550, 2 × 12AT7'], ['Power', '2 × 70 W into 8 Ω'], ['Bandwidth', '9 Hz – 60 kHz, −3 dB'], ['Inputs', '4 line'], ['Weight', '22.3 kg'], ['Finish', 'Brushed aluminium']]
    },
    {
      id: 'k608', code: 'K-608', name: 'Yoake', type: 'phono', typeLabel: 'Preamp',
      topology: 'Phono + line, 6SN7 gain', output: 0, outputLabel: 'Phono / line',
      price: 1480000, year: 2023, tubes: 2, tube: '6sn7', transformer: 'toroid', finish: 'graphite',
      tag: 'For the archive', status: 'In progress',
      desc: 'A two-valve preamplifier for people with more records than shelves. Phono and line share one 6SN7 gain stage, and the selector is a silver-contact relay, not a switch in the signal path.',
      specs: [['Valves', '2 × 6SN7, 1 × 6X4'], ['Gain', '40 dB phono / 12 dB line'], ['RIAA', '±0.25 dB, 20 Hz – 20 kHz'], ['Inputs', '2 phono, 3 line'], ['Weight', '12.7 kg'], ['Finish', 'Anodised graphite']]
    },
    {
      id: 'k609', code: 'K-609', name: 'Akari', type: 'phono', typeLabel: 'Preamp',
      topology: 'Line stage, 6SN7 cathode follower', output: 0, outputLabel: 'Line',
      price: 960000, year: 2025, tubes: 2, tube: '6sn7', transformer: 'toroid', finish: 'aluminium',
      tag: 'New', status: 'Available',
      desc: 'A line-only preamplifier with a 6SN7 cathode follower and a stepped attenuator. It exists for systems that already have a phono stage they like.',
      specs: [['Valves', '2 × 6SN7'], ['Gain', '12 dB'], ['Output impedance', '180 Ω'], ['Inputs', '4 line, 1 XLR'], ['Weight', '9.4 kg'], ['Finish', 'Brushed aluminium']]
    },
    {
      id: 'k701', code: 'K-701', name: 'Tetsu', type: 'power', typeLabel: 'Power',
      topology: 'Push–pull KT150, class A/B', output: 150, outputLabel: '2 × 150 W',
      price: 3890000, year: 2021, tubes: 8, tube: 'kt88', transformer: 'twin', finish: 'graphite',
      tag: 'Built to order', status: 'Waitlist',
      desc: 'A stereo power amplifier for large rooms and difficult loads. Eight KT150s, two output transformers, and a copper busbar that runs the length of the chassis without a joint.',
      specs: [['Valves', '8 × KT150'], ['Power', '2 × 150 W into 8 Ω'], ['Bandwidth', '4 Hz – 88 kHz, −3 dB'], ['Inputs', 'XLR, RCA'], ['Weight', '41.2 kg'], ['Finish', 'Anodised graphite']]
    },
    {
      id: 'k702', code: 'K-702', name: 'Kaze', type: 'power', typeLabel: 'Power',
      topology: 'Push–pull EL34, triode mode', output: 35, outputLabel: '2 × 35 W',
      price: 1240000, year: 2024, tubes: 4, tube: 'el34', transformer: 'toroid', finish: 'aluminium',
      tag: 'Bench stock', status: 'Available',
      desc: 'A small power amplifier wired for triode operation only. The EL34s give up a little power and a lot of edge, and the toroid keeps the hum below what the room can hear.',
      specs: [['Valves', '4 × EL34, 1 × 12AX7'], ['Power', '2 × 35 W into 8 Ω'], ['Bandwidth', '14 Hz – 44 kHz, −3 dB'], ['Inputs', 'RCA'], ['Weight', '19.8 kg'], ['Finish', 'Brushed aluminium']]
    },
    {
      id: 'k803', code: 'K-803', name: 'Mimi', type: 'headphone', typeLabel: 'Headphone',
      topology: 'OTL, 12AU7 / 6AS7', output: 1.5, outputLabel: '2 × 1.5 W',
      price: 680000, year: 2025, tubes: 4, tube: '12ax7', transformer: 'toroid', finish: 'aluminium',
      tag: 'Desk build', status: 'Available',
      desc: 'A desktop headphone amplifier with a 6AS7 output and a 12AU7 driver. Two pairs of outputs, one 4-pin XLR and one 6.35 mm, both live at the same time.',
      specs: [['Valves', '2 × 6AS7G, 2 × 12AU7'], ['Power', '2 × 1.5 W into 32 Ω'], ['Outputs', 'XLR, 6.35 mm'], ['Noise floor', '−108 dBu'], ['Weight', '5.1 kg'], ['Finish', 'Brushed aluminium']]
    },
    {
      id: 'k804', code: 'K-804', name: 'Hibiki', type: 'headphone', typeLabel: 'Headphone',
      topology: 'Parallel SE, 6V6, no feedback', output: 3, outputLabel: '2 × 3 W',
      price: 1120000, year: 2024, tubes: 4, tube: '6v6', transformer: 'single', finish: 'graphite',
      tag: 'One pair a year', status: 'In progress',
      desc: 'A parallel single-ended headphone amplifier with output transformers sized for 300 Ω loads. Quiet enough for IEMs at the first three steps of the attenuator.',
      specs: [['Valves', '4 × 6V6, 1 × 5Y3'], ['Power', '2 × 3 W into 300 Ω'], ['Outputs', '4-pin XLR'], ['Noise floor', '−101 dBu'], ['Weight', '11.6 kg'], ['Finish', 'Anodised graphite']]
    }
  ];

  const INDEX = ['k505', 'k204', 'k402', 'k306', 'k101', 'k608'];
  const INDEX_STATUS = {
    k505: 'On the bench · week 6',
    k204: 'One pair left · March',
    k402: 'Pair 04 of 12 · wired',
    k306: 'In progress · 1999 repair',
    k101: 'In progress · one pair a year',
    k608: 'In progress · phono stage'
  };

  const ROOMS = [
    { city: 'Kyoto', name: 'The listening bench', desc: 'Our first room, behind the workshop. One chair, a pair of 1972 horns, and the same 4.2 m ceiling the amplifiers were voiced in.', specs: [['RT60', '0.38 s'], ['Size', '4.1 × 5.6 m'], ['Speakers', 'Horn, 104 dB']] },
    { city: 'Tokyo', name: 'Aoyama cell', desc: 'A treated room in the basement of a record shop. Small, dead, and merciless on transformer hum — which is why we test here.', specs: [['RT60', '0.24 s'], ['Size', '3.2 × 3.8 m'], ['Speakers', 'Monitor, 88 dB']] },
    { city: 'Berlin', name: 'Kreuzberg loft', desc: 'Concrete, glass, and a 6 m ceiling. The hardest room we use, and the one that shows what 8 W can do with an efficient load.', specs: [['RT60', '0.82 s'], ['Size', '8.0 × 11.4 m'], ['Speakers', 'Floorstander, 92 dB']] },
    { city: 'London', name: 'Shoreditch room', desc: 'A shared listening room above a studio. Two amplifiers are kept here permanently so visitors can compare without an appointment.', specs: [['RT60', '0.45 s'], ['Size', '5.5 × 7.0 m'], ['Speakers', 'Stand-mount, 86 dB']] }
  ];

  window.KA = { MODELS, INDEX, INDEX_STATUS, ROOMS };
})();
