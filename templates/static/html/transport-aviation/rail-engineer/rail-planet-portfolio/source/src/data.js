/*  Nadia Lindqvist — content model for the rail-planet portfolio.
    Every name, project, company and line of copy here is original.  */

export const person = {
  name: 'Nadia Lindqvist',
  splitName: ['Nadia', 'Lindqvist'],
  role: 'Systems & Quantitative Product Engineer',
  tagline: 'I build the systems that make numbers trustworthy — grid telemetry, order books, timing traces.',
  home: 'Stockholm, Sweden · often in Zurich',
  email: 'hello@nadia-lindqvist.dev',
  links: [
    { label: 'Résumé', kind: 'resume' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nadia-lindqvist' },
    { label: 'GitHub', href: 'https://github.com/nadia-lindqvist' },
    { label: 'Email', href: 'mailto:hello@nadia-lindqvist.dev' }
  ]
};

export const stationList = [
  { id: 'home', name: 'Home Station', short: 'Home', icon: 'home', platform: 0 },
  { id: 'about', name: 'About', short: 'About', icon: 'person', platform: 1 },
  { id: 'education', name: 'Education', short: 'Education', icon: 'cap', platform: 2 },
  { id: 'experience', name: 'Experience', short: 'Experience', icon: 'case', platform: 3 },
  { id: 'projects', name: 'Projects', short: 'Projects', icon: 'rocket', platform: 4 },
  { id: 'skills', name: 'Skills', short: 'Skills', icon: 'wrench', platform: 5 },
  { id: 'honors', name: 'Honors', short: 'Honors', icon: 'trophy', platform: 6 },
  { id: 'gallery', name: 'Gallery', short: 'Gallery', icon: 'image', platform: 7 },
  { id: 'contact', name: 'Contact', short: 'Contact', icon: 'mail', platform: 8 }
];

export const about = {
  intro:
    'I am a systems engineer with a quant habit. For six years I have worked on the unglamorous half of software: the pipelines that carry a million readings a minute, the matcher that must decide in nine microseconds, the trace that explains why a trade took four milliseconds longer on Tuesday.',
  body:
    'I studied distributed systems in Stockholm, spent two summers writing market simulations, and now build the observability and reliability layer for an electricity grid operator while keeping a small matching-engine project alive on the side. I like problems with a clock in them: anything where correctness has a deadline.',
  facts: [
    ['Based', 'Stockholm, Sweden'],
    ['Often in', 'Zurich, Switzerland'],
    ['Works on', 'Telemetry, matching engines, timing'],
    ['Off the clock', 'Night trains, film photography, cross-country skiing']
  ],
  interests: ['Long-distance trains', 'Film photography', 'Cross-country skiing', 'Bookbinding'],
  principles: [
    ['Measure before you optimise', 'Every project starts with a number I can defend and a way to re-measure it after.'],
    ['Make the failure legible', 'A system that fails loudly at 03:00 is worth more than one that fails politely and silently.'],
    ['Ship the boring version', 'The reliable path gets built first; the clever path has to earn its place.']
  ]
};

export const education = [
  {
    school: 'KTH Royal Institute of Technology',
    degree: 'MSc, Distributed Systems & Data Engineering',
    place: 'Stockholm, Sweden',
    period: '2021 – 2023',
    notes: 'Thesis on clock synchronisation for exchange telemetry. Coursework in consensus protocols, stream processing and performance engineering.',
    scores: [['Degree', 'Distinction'], ['Thesis', 'A (highest grade)']]
  },
  {
    school: 'Uppsala University',
    degree: 'BSc, Computer Engineering',
    place: 'Uppsala, Sweden',
    period: '2018 – 2021',
    notes: 'Embedded systems, signal processing, applied statistics. Built the timing rig I still use for bench work.',
    scores: [['Degree', 'First class'], ['Minor', 'Applied statistics']]
  },
  {
    school: 'Södra Latin, Stockholm',
    degree: 'Upper secondary, Natural Sciences',
    place: 'Stockholm, Sweden',
    period: '2015 – 2018',
    notes: 'Physics and mathematics track. Programming club, and the first place I broke a database on purpose.',
    scores: [['Programme', 'Natural sciences'], ['Project', 'District robotics finalist']]
  }
];

export const experience = [
  {
    company: 'Lumen Grid Systems',
    role: 'Systems Engineer',
    place: 'Stockholm, Sweden',
    period: 'Aug 2023 – now',
    summary:
      'I own the telemetry path for a distribution grid operator: 1.2 million readings a minute from substations into an operator console that must never lie about the current state.',
    what: [
      'Rewrote the ingestion path in Rust with backpressure and per-feeder replay; median ingest latency fell from 740 ms to 90 ms.',
      'Designed the anomaly rules and their review workflow with the control-room team, cutting false alarms by two thirds.',
      'Built the on-call runbooks and the quarterly load test that now gates every release.',
      'Led a three-person effort to migrate the historic store to ClickHouse without a single lost interval.'
    ],
    results: ['1.2 M readings/min sustained', '99.98 % pipeline availability', 'False alarms down 66 %'],
    stack: ['Rust', 'Kafka', 'ClickHouse', 'gRPC', 'Grafana'],
    links: []
  },
  {
    company: 'Kvist Markets',
    role: 'Quantitative Developer',
    place: 'Stockholm, Sweden',
    period: 'Jun 2022 – Aug 2022',
    summary:
      'Summer on a market-microstructure desk. I built the replay tool the desk still uses to explain a bad fill.',
    what: [
      'Wrote a tick-accurate simulator for the Nordic order books, replaying six months of history in 14 minutes.',
      'Added latency attribution so each simulated fill could be split into network, matching and strategy time.',
      'Handed the desk a one-page weekly report that replaced three spreadsheets.'
    ],
    results: ['Replay of 6 months in 14 min', 'Fill attribution to the microsecond'],
    stack: ['Python', 'NumPy', 'C++', 'Parquet'],
    links: []
  },
  {
    company: 'Aurora Analytics',
    role: 'Data Engineering Intern',
    place: 'Remote',
    period: 'Jun 2021 – Aug 2021',
    summary:
      'First proper pipeline: sensor exports from 30 municipal heating plants, cleaned and modelled into a daily capacity view.',
    what: [
      'Replaced a cron-and-spreadsheet process with an orchestrated dbt pipeline and schema tests.',
      'Cut the nightly run from five hours to forty minutes by partitioning on plant and day.',
      'Documented the plant model well enough that the ops team started maintaining it themselves.'
    ],
    results: ['30 plants unified', 'Nightly run 5 h → 40 min'],
    stack: ['Python', 'dbt', 'BigQuery', 'Airflow'],
    links: []
  },
  {
    company: 'KTH Royal Institute of Technology',
    role: 'Teaching Assistant, Distributed Systems',
    place: 'Stockholm, Sweden',
    period: 'Sep 2021 – May 2023',
    summary:
      'Ran labs on Raft and failure detection for two cohorts of about 90 students each.',
    what: [
      'Wrote the fault-injection harness students used to break their own consensus implementations.',
      'Held weekly debugging sessions; the lab pass rate went from 71 % to 89 %.'
    ],
    results: ['Lab pass rate 71 % → 89 %'],
    stack: ['Go', 'Docker', 'Jepsen-style faults'],
    links: []
  }
];

export const projects = [
  {
    id: 'gridpulse',
    title: 'GridPulse Telemetry',
    meta: 'Lumen Grid Systems · 2024 – now',
    summary:
      'A telemetry platform for an electricity distribution grid: 1.2 million readings a minute, a sub-second alert path, and an operator console that shows the state of 4,800 substations on one screen.',
    context:
      'The old stack polled meters every five minutes and batched alerts hourly, so the control room usually learned about a feeder fault from customers. The brief was blunt: give us the grid as it is now, and tell us what changed.',
    role: 'I designed the ingestion and alerting path, wrote most of the Rust services, and worked with two control-room operators on the console.',
    what: [
      'Rust ingestion service with per-feeder backpressure, replay and exactly-once handoff into Kafka.',
      'Windowed anomaly detection over frequency, voltage and current, with a rule editor the operations team can use without a deploy.',
      'ClickHouse store with a 400-day retention policy and a query layer that answers “what happened on feeder 12 between 03:00 and 04:00” in under 200 ms.',
      'Operator console with a live single-line diagram, alarm triage and an audit trail for every acknowledgement.'
    ],
    results: [
      ['Ingest latency', '740 ms → 90 ms median'],
      ['Alerts', '66 % fewer false positives'],
      ['Coverage', '4,800 substations on one screen']
    ],
    stack: ['Rust', 'Kafka', 'ClickHouse', 'React', 'gRPC'],
    note: 'Production system, code stays with the operator.'
  },
  {
    id: 'orderbook',
    title: 'Nordic Orderbook Engine',
    meta: 'Independent project · 2025',
    summary:
      'A matching engine for a small Nordic exchange: 240,000 orders a second on one core, deterministic replay of any trading day, and a correctness suite that cross-checks every fill against a reference model.',
    context:
      'I wanted to know what a matcher feels like when you cannot blame the network. The design goal was simple: the same input tape must always produce the same output tape, down to the nanosecond timestamps.',
    role: 'Solo build: protocol, book, matching logic, replay and the test suite.',
    what: [
      'Price-time priority book with intrusive linked lists, no allocation on the hot path.',
      'Binary order-entry protocol with sequence numbers and gap recovery, plus an ITCH-style market data feed.',
      'Deterministic replay harness that reruns a day of orders and diffs the resulting fills against the reference matcher.',
      'Latency report generated from the engine’s own trace ring buffer, so the numbers come from the system, not a benchmark script.'
    ],
    results: [
      ['Throughput', '240k orders/s per core'],
      ['Match latency', 'p99 9 µs'],
      ['Replay', 'Bit-identical fills']
    ],
    stack: ['Rust', 'io_uring', 'SQLite', 'Python (reference model)'],
    note: 'Source available on request.'
  },
  {
    id: 'chronotrace',
    title: 'ChronoTrace',
    meta: 'Kvist Markets · 2023 – 2025',
    summary:
      'Tracing for trading paths: every order carries a clock-safe trace, and the waterfall view shows where the microseconds went — strategy, queue, matcher, gateway, network.',
    context:
      'Traders could see that a fill was late but not why. Log timestamps came from five machines with five clocks, so the timeline was a guess dressed as a fact.',
    role: 'I built the clock-sync layer and the waterfall UI; a colleague built the collector.',
    what: [
      'PTP-based clock discipline per host with a published error bound attached to every span.',
      'Span format that survives the gateway rewrite and stays under 60 bytes on the wire.',
      'Waterfall view with skew bands, so a span measured across two hosts is drawn with its uncertainty instead of a false precision.'
    ],
    results: [
      ['Clock error', '±18 µs between hosts'],
      ['Wire cost', '60 bytes per span'],
      ['Use', 'Standard tool on the desk']
    ],
    stack: ['Go', 'PTP', 'TypeScript', 'D3'],
    note: 'Internal tool; write-up in my notes.'
  },
  {
    id: 'snowline',
    title: 'Snowline Load Planner',
    meta: 'Independent project · 2024',
    summary:
      'A capacity model for rail freight terminals: how many wagons a yard can turn in a night when the weather turns, and where the bottleneck actually sits.',
    context:
      'A friend who plans freight at a northern depot kept rebuilding the same spreadsheet every winter. The interesting part was not the arithmetic but the queueing: cranes, sidings and snow clearing all compete for the same hours.',
    role: 'Solo build, with the depot planner as the domain expert and first user.',
    what: [
      'Discrete-event simulation of wagon arrivals, crane moves, siding occupancy and snow-clearing windows.',
      'Scenario comparison with confidence bands instead of single numbers, so the planner can argue with it.',
      'A one-screen schedule that exports to the depot’s existing shift sheet.'
    ],
    results: [
      ['Depots', '4 using it in winter planning'],
      ['Planning time', 'Half a day → 20 minutes'],
      ['Insight', 'Snow clearing, not cranes, was the constraint']
    ],
    stack: ['Python', 'SimPy', 'DuckDB', 'Svelte'],
    note: 'Open source, MIT.'
  }
];

export const skills = [
  {
    group: 'Systems & data',
    items: [
      ['Rust', 'GridPulse, Nordic Orderbook Engine'],
      ['Go', 'ChronoTrace'],
      ['Kafka', 'GridPulse'],
      ['ClickHouse', 'GridPulse'],
      ['PostgreSQL', 'Several projects'],
      ['gRPC & protobuf', 'GridPulse'],
      ['Distributed tracing', 'ChronoTrace'],
      ['Load testing', 'GridPulse']
    ]
  },
  {
    group: 'Quantitative',
    items: [
      ['Python', 'Kvist Markets, Snowline'],
      ['NumPy & pandas', 'Kvist Markets'],
      ['Market microstructure', 'Nordic Orderbook Engine'],
      ['Time-series statistics', 'Kvist Markets'],
      ['Discrete-event simulation', 'Snowline Load Planner'],
      ['Deterministic replay', 'Nordic Orderbook Engine']
    ]
  },
  {
    group: 'Product & interface',
    items: [
      ['TypeScript & React', 'GridPulse console, ChronoTrace'],
      ['D3', 'ChronoTrace'],
      ['Design systems', 'GridPulse console'],
      ['Accessibility', 'GridPulse console'],
      ['Technical writing', 'Runbooks, design notes']
    ]
  },
  {
    group: 'Practice',
    items: [
      ['SLO design', 'GridPulse'],
      ['Incident review', 'Lumen Grid Systems'],
      ['Mentoring', 'KTH labs'],
      ['Fault injection', 'Orderbook and Raft labs']
    ]
  }
];

export const honors = [
  {
    title: 'Nordic Systems Prize — finalist',
    org: 'Nordic Systems Foundation',
    year: '2024',
    detail: 'Shortlisted for the GridPulse alerting design; one of six finalists from 140 entries.'
  },
  {
    title: 'Speaker, RustNordic',
    org: 'RustNordic, Copenhagen',
    year: '2025',
    detail: '“Nine microseconds and a clock you cannot trust” — on latency attribution in matching engines.'
  },
  {
    title: 'KTH Industrial Doctorate scholarship',
    org: 'KTH Royal Institute of Technology',
    year: '2023',
    detail: 'Awarded for the clock-synchronisation thesis; declined to join Lumen Grid Systems.'
  },
  {
    title: 'Coach, Unga Ingenjörer robotics',
    org: 'Volunteer, Stockholm',
    year: '2022 – now',
    detail: 'Weekly build sessions for a team of 14-year-olds; two regional finals in three years.'
  },
  {
    title: 'Open-source maintainer',
    org: 'Snowline Load Planner',
    year: '2024 – now',
    detail: 'MIT-licensed capacity model, 11 outside contributors, used by four freight depots.'
  }
];

export const gallery = [
  {
    src: 'https://images.pexels.com/photos/11917569/pexels-photo-11917569.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
    full: 'https://images.pexels.com/photos/11917569/pexels-photo-11917569.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg',
    title: 'Zermatt, the line up to the pines',
    caption: 'Photographed on the way back from a bench week in the Alps.'
  },
  {
    src: 'https://images.pexels.com/photos/5778749/pexels-photo-5778749.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
    full: 'https://images.pexels.com/photos/5778749/pexels-photo-5778749.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg',
    title: 'Snow on the sleepers',
    caption: 'The night train north, somewhere above the Arctic Circle.'
  },
  {
    src: 'https://images.pexels.com/photos/31030630/pexels-photo-31030630.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
    full: 'https://images.pexels.com/photos/31030630/pexels-photo-31030630.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg',
    title: 'Platform lights',
    caption: 'A station at 23:40, waiting for a delayed connection.'
  },
  {
    src: 'https://images.pexels.com/photos/35442168/pexels-photo-35442168.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
    full: 'https://images.pexels.com/photos/35442168/pexels-photo-35442168.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg',
    title: 'The arched bridge',
    caption: 'A viaduct I keep returning to: engineering that behaves like landscape.'
  },
  {
    src: 'https://images.pexels.com/photos/33632864/pexels-photo-33632864.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
    full: 'https://images.pexels.com/photos/33632864/pexels-photo-33632864.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg',
    title: 'Alpine viaduct, June',
    caption: 'Taken from the ridge above, with the line threading the valley below.'
  },
  {
    src: 'https://images.pexels.com/photos/5691299/pexels-photo-5691299.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
    full: 'https://images.pexels.com/photos/5691299/pexels-photo-5691299.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg',
    title: 'Empty bench, last service',
    caption: 'The quiet twenty minutes after the last departure.'
  }
];

export const express = {
  headline: 'Systems engineer, six years in, working where software meets a clock.',
  oneLiner:
    'Nadia Lindqvist builds telemetry, matching and tracing systems: the layer that decides whether a number can be trusted at the moment it is read.',
  highlights: [
    ['Currently', 'Systems Engineer at Lumen Grid Systems, Stockholm — grid telemetry for 4,800 substations.'],
    ['Numbers', '1.2 M readings/min at 99.98 % availability; 240k orders/s in a personal matching engine; p99 match latency of 9 µs.'],
    ['Before', 'Quantitative developer at Kvist Markets (order-book simulation and fill attribution), data engineering at Aurora Analytics.'],
    ['Education', 'MSc Distributed Systems, KTH (Distinction); BSc Computer Engineering, Uppsala.'],
    ['Best work', 'GridPulse Telemetry, Nordic Orderbook Engine, ChronoTrace, Snowline Load Planner.'],
    ['Also', 'RustNordic speaker 2025, Nordic Systems Prize finalist 2024, robotics coach since 2022.']
  ],
  closing: 'Stockholm or Zurich. Open to system-design work with a hard clock in it.'
};
