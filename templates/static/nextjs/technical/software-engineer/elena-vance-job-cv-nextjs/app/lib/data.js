/* Elena Vance — Job & CV Portfolio · content model.
   All names, employers, metrics and patents are fictional sample content for this template.
   Emphasis convention: wrap key figures in **double asterisks** — the <Emph/> helper
   renders them as <strong> (see components/Emph.jsx). */

export const PROFILE = {
  name: 'Elena Vance',
  first: 'Elena',
  last: 'Vance',
  monogram: 'EV',
  role: 'Staff Systems Engineer',
  discipline: 'Control planes · Storage · Observability',
  status: 'Open to Staff / Principal Systems Roles · Remote or London',
  availability: 'Available Feb 2027 · 4-week notice',
  location: 'London, UK · Remote (UTC+0)',
  email: 'roles@elenavance.dev',
  phone: '+44 20 7946 0142',
  site: 'elenavance.dev',
  updated: 'December 2026',
  tagline:
    'I build the quiet layers that keep high-throughput systems honest — control planes, storage engines and telemetry that holds up at 3 a.m.',
  summary:
    'Systems engineer with eleven years building distributed infrastructure: multi-region control planes, log-structured storage, zero-downtime data movement and observability that pays for itself. I like small interfaces, boring on-call rotations, and numbers that can be checked by someone else.',
};

export const INDEX_ITEMS = [
  {
    id: '01',
    label: 'Experience Timeline',
    target: '#experience',
    meta: '4 roles · 2015 → now',
    metric: 'p99 840 → 118 ms',
    preview:
      'Stratum9, Quanta Relay, Vellum Cloud, Cardinal Stack — scope, dates and measured impact for each role.',
  },
  {
    id: '02',
    label: 'Technical Stack',
    target: '#stack',
    meta: '4 domains · 21 graded skills',
    metric: 'Depth + proof',
    preview:
      'Languages, distributed systems, cloud & infrastructure and observability — graded Expert, Proficient or Working.',
  },
  {
    id: '03',
    label: 'Engineering Case Studies',
    target: '#cases',
    meta: '4 deep dives · trade-offs included',
    metric: '$4.1M / yr saved',
    preview:
      'Control-plane tails, fleet bin-packing, zero-downtime migration and tail-based tracing — each with a technical breakdown.',
  },
  {
    id: '04',
    label: 'Education & Patents',
    target: '#credentials',
    meta: 'MSc · 3 patents · 5 certifications',
    metric: 'Edinburgh · Bristol',
    preview:
      'Two degrees, three granted patents and current certifications, plus two conference talks.',
  },
  {
    id: '05',
    label: 'CV & Recruiter Contact',
    target: '#cv-contact',
    meta: 'Printable CV · direct line',
    metric: 'Replies < 1 business day',
    preview:
      'Open the print-ready CV sheet, copy the direct email, or send a role brief straight to Elena.',
  },
];

export const HERO_STATS = [
  { value: '11 yrs', label: 'in production systems' },
  { value: '14', label: 'regions operated' },
  { value: '9.6M', label: 'ops / sec at peak' },
  { value: '$4.1M', label: 'saved per year' },
];

export const EXPERIENCE = [
  {
    id: 'role-stratum9',
    period: '2022 — Present',
    company: 'Stratum9',
    title: 'Staff Systems Engineer',
    location: 'London / Remote',
    scope: '14 regions · 9.6M ops/s · 9-engineer guild',
    note: 'Own the multi-region control plane and capacity platform behind a managed compute product used by 2,400 teams.',
    bullets: [
      'Re-architected the multi-region control plane from leader-polling to lease-owned shards, cutting p99 heartbeat latency **840 ms → 118 ms** across 14 regions at **9.6M ops/s**.',
      'Replaced static host pools with a latency-aware bin-packing scheduler: median host utilization rose **41% → 78%** and fleet compute spend fell **$4.1M / yr (−38%)**.',
      'Founded a 9-engineer reliability guild; lifted 30-day availability **99.91% → 99.995%** and cut mean time to detect **18 min → 2.4 min**.',
    ],
  },
  {
    id: 'role-quanta',
    period: '2019 — 2022',
    company: 'Quanta Relay',
    title: 'Senior Distributed Systems Engineer',
    location: 'Remote · EU',
    scope: '40 → 96 shards · 1.2 TB / month · 6 services',
    note: 'Owned the ingest ledger and the migration tooling behind a real-time event platform.',
    bullets: [
      'Designed a dual-write ledger with deterministic reconciliation that moved **1.2 TB / month** across 40 → 96 shards with **zero customer-visible errors**; migration window fell **5 days → 6 hours**.',
      'Built two-tier tail-based trace sampling that kept **100% of error traces** while observability ingest cost dropped **61% ($620K / yr)**.',
      'Introduced SLO error budgets and burn-rate deploy gates; change-failure rollbacks fell **4.2% → 0.6%** over 18 months.',
    ],
  },
  {
    id: 'role-vellum',
    period: '2017 — 2019',
    company: 'Vellum Cloud',
    title: 'Systems Engineer',
    location: 'Edinburgh, UK',
    scope: '9 services · 180 tenants · 60+ on-call engineers',
    note: 'Second engineer on a managed streaming platform serving 180 enterprise tenants.',
    bullets: [
      'Replaced hand-tuned Kafka consumer layouts with an adaptive rebalance scheduler; rebalance pauses fell **42 s → 1.8 s** and lag incidents dropped **74%**.',
      'Added per-tenant hierarchical backpressure to the ingress path; cascading overload incidents went from **7 per quarter to zero**.',
      'Authored the runbook and game-day programme adopted by **60+ on-call engineers** across 9 services.',
    ],
  },
  {
    id: 'role-cardinal',
    period: '2015 — 2017',
    company: 'Cardinal Stack',
    title: 'Infrastructure Engineer',
    location: 'Bristol, UK',
    scope: '3 data centres · 4,200 hosts',
    note: 'First infrastructure hire — built provisioning, telemetry and database tooling from scratch.',
    bullets: [
      'Automated bare-metal provisioning (PXE → Ansible → Nomad); rack-to-serving time fell **6 hours → 22 minutes** across 4,200 hosts in 3 data centres.',
      'Built an eBPF + ClickHouse network telemetry collector that surfaced and fixed **3 long-running packet-loss faults**.',
      'Ran the company’s first zero-downtime PostgreSQL major upgrade (9.4 → 9.6) with logical replication and a **40-second cutover**.',
    ],
  },
];

export const STACK = [
  {
    id: 'stack-languages',
    index: 'S-01',
    group: 'Languages',
    kicker: 'Read, write, review',
    items: [
      { name: 'Go', level: 5, label: 'Expert' },
      { name: 'SQL (PostgreSQL)', level: 5, label: 'Expert' },
      { name: 'Rust', level: 4, label: 'Proficient' },
      { name: 'Python', level: 4, label: 'Proficient' },
      { name: 'TypeScript', level: 3, label: 'Working' },
      { name: 'C', level: 3, label: 'Working' },
    ],
  },
  {
    id: 'stack-distributed',
    index: 'S-02',
    group: 'Distributed Systems',
    kicker: 'Consensus to backpressure',
    items: [
      { name: 'Consensus & leases (Raft, etcd)', level: 5, label: 'Expert' },
      { name: 'gRPC & Protobuf', level: 5, label: 'Expert' },
      { name: 'Kafka & log-structured stores', level: 5, label: 'Expert' },
      { name: 'Sharding & rebalancing', level: 5, label: 'Expert' },
      { name: 'Backpressure & rate limiting', level: 4, label: 'Proficient' },
    ],
  },
  {
    id: 'stack-cloud',
    index: 'S-03',
    group: 'Cloud & Infrastructure',
    kicker: 'Bare metal to multi-region',
    items: [
      { name: 'Kubernetes & operators', level: 5, label: 'Expert' },
      { name: 'Linux internals & eBPF', level: 5, label: 'Expert' },
      { name: 'Terraform / infrastructure as code', level: 4, label: 'Proficient' },
      { name: 'Multi-region networking', level: 4, label: 'Proficient' },
      { name: 'Bare-metal provisioning', level: 4, label: 'Proficient' },
    ],
  },
  {
    id: 'stack-observability',
    index: 'S-04',
    group: 'Observability',
    kicker: 'Traces, metrics, budgets',
    items: [
      { name: 'OpenTelemetry', level: 5, label: 'Expert' },
      { name: 'Prometheus & VictoriaMetrics', level: 5, label: 'Expert' },
      { name: 'Tail-based tracing', level: 5, label: 'Expert' },
      { name: 'SLOs & error budgets', level: 5, label: 'Expert' },
      { name: 'Incident command', level: 4, label: 'Proficient' },
    ],
  },
];

export const ALSO_FLUENT = [
  'Envoy',
  'Cilium',
  'ClickHouse',
  'PostgreSQL 16',
  'Pulumi',
  'Grafana',
  'Nomad',
  'Vault',
  'PagerDuty',
  'Argo CD',
];

export const CASES = [
  {
    id: 'case-control-plane',
    code: 'CS-01',
    imageKey: 'cs1',
    tag: 'Control plane',
    title: 'The 840 ms tail: rebuilding a multi-region control plane',
    teaser:
      'Leader-per-region polling serialised lease renewals at peak. Lease-owned shards with fencing tokens cut the tail 7.1×.',
    metrics: [
      { value: '840 → 118 ms', label: 'p99 heartbeat' },
      { value: '4.2 s', label: 'regional failover' },
      { value: '−38%', label: 'fleet compute' },
    ],
    stack: ['Go', 'gRPC', 'etcd', 'Kubernetes', 'Prometheus'],
    problem:
      'Each of 14 regions ran a leader that polled a global lease table every 250 ms to renew ownership. At 9.6M ops/s, renewals queued behind workload reads and p99 heartbeat latency reached 840 ms. Three times a month a slow renewal triggered a false eviction and dropped in-flight writes.',
    constraint:
      'Target: p99 under 150 ms without adding cross-region hops to the write path or widening the failure domain past one shard.',
    tradeoffs: [
      {
        option: 'One global Raft group per shard',
        verdict: 'Rejected',
        why: 'Correct, but cross-region quorum added 140–210 ms to every write and made one slow region everyone’s problem.',
      },
      {
        option: 'Single centralised lock service',
        verdict: 'Rejected',
        why: 'Easy to reason about — and it reintroduced the exact serialisation point, now with a global blast radius.',
      },
      {
        option: 'Lease-owned shards + fencing tokens',
        verdict: 'Chosen',
        why: 'Renewals stay local and off the hot path; any stale owner is fenced out by a monotonic token on every write.',
      },
    ],
    architecture: [
      { name: 'Shard router', detail: 'Consistent-hash routing over 4,096 shards. Clients cache routes for 30 s and re-resolve on an epoch change.' },
      { name: 'Lease keepers', detail: 'A three-node quorum per shard group renews leases on a timing wheel, accurate to ±12 ms.' },
      { name: 'Fencing tokens', detail: 'Every write carries the shard epoch; storage rejects any token lower than the latest committed one.' },
      { name: 'Regional read cache', detail: '60-second TTL reads served locally, invalidated by an epoch bump within 180 ms of failover.' },
    ],
    results: [
      { value: '840 → 118 ms', label: 'p99 heartbeat latency', note: '7.1× lower tail' },
      { value: '41 s → 4.2 s', label: 'regional failover', note: 'false evictions eliminated' },
      { value: '99.995%', label: '30-day availability', note: 'up from 99.91%' },
      { value: '−$4.1M / yr', label: 'fleet compute spend', note: 'retired over-provisioned pollers' },
    ],
    lesson:
      'The first build used 10-second leases with no fencing token. A paused owner woke after a GC stop-the-world and served 14 seconds of stale writes in staging. Fencing tokens shipped before any traffic did.',
    diagram: 'control',
  },
  {
    id: 'case-fleet-packing',
    code: 'CS-02',
    imageKey: 'cs2',
    tag: 'Scheduling & capacity',
    title: 'Packing the fleet: latency-aware bin-packing at 9.6M ops/s',
    teaser:
      'Round-robin placement left hosts 41% utilised and noisy neighbours at 2.4× p99. A planner plus digital twin lifted utilisation to 78%.',
    metrics: [
      { value: '41% → 78%', label: 'host utilization' },
      { value: '−$4.1M / yr', label: 'compute spend' },
      { value: '1.6 s', label: '100k-host re-plan' },
    ],
    stack: ['Rust', 'Arrow', 'Kafka', 'ClickHouse', 'Kubernetes'],
    problem:
      'Hosts sat in static pools filled round-robin. Median utilization stalled at 41% while noisy-neighbour interference pushed tenant p99 to 2.4× the fleet median. Capacity planning was a quarterly spreadsheet.',
    constraint:
      'Re-plan 100,000 hosts in under five seconds, never move a tenant that would breach its SLO, and keep the planner explainable to service owners.',
    tradeoffs: [
      {
        option: 'ILP solver packing',
        verdict: 'Rejected',
        why: 'Best theoretical placement, but solving 100k hosts took minutes — useless for fast re-plans and hard to explain.',
      },
      {
        option: 'Greedy first-fit only',
        verdict: 'Rejected',
        why: 'Fast, but fragmented the fleet: 9% more hosts needed to absorb the same peak.',
      },
      {
        option: 'Two-stage greedy + local swaps, scored in a digital twin',
        verdict: 'Chosen',
        why: 'Millisecond decisions, and every candidate plan is replayed against 24 h of real telemetry before rollout.',
      },
    ],
    architecture: [
      { name: 'Telemetry snapshot', detail: 'CPU steal, memory bandwidth, NIC queue depth and IOPS p95 per host every 15 s into ClickHouse.' },
      { name: 'Planner (Rust)', detail: 'Best-fit-decreasing by resource profile, then bounded local swaps (≤ 3,000 per cycle) to defragment.' },
      { name: 'Digital twin', detail: 'Replays 24 h of load against the plan; rejects any move that pushes a host past 85% or a tenant p99 above 1.10×.' },
      { name: 'Rollout controller', detail: 'Drains and re-places one failure domain at a time, with automatic rollback on SLO burn.' },
    ],
    results: [
      { value: '41% → 78%', label: 'median host utilization', note: 'same peak traffic' },
      { value: '−$4.1M / yr', label: 'compute spend', note: '38% fleet reduction' },
      { value: '2.4× → 1.08×', label: 'noisy-neighbour p99', note: 'vs fleet median' },
      { value: '1.6 s', label: 'full re-plan', note: 'for 100,000 hosts' },
    ],
    lesson:
      'The first scheduler optimised CPU alone and made memory-bandwidth hot spots worse. Adding NIC queue depth and memory bandwidth as first-class scores fixed the regressions.',
    diagram: 'fleet',
  },
  {
    id: 'case-migration',
    code: 'CS-03',
    imageKey: 'cs3',
    tag: 'Storage & migration',
    title: 'Moving 1.2 TB a month without a maintenance window',
    teaser:
      'Schema migrations and resharding used 5-hour read-only windows. A shadow router and deterministic reconciler moved 40 → 96 shards with zero visible errors.',
    metrics: [
      { value: '0', label: 'visible errors' },
      { value: '5 d → 6 h', label: 'migration time' },
      { value: '40 → 96', label: 'shards, live' },
    ],
    stack: ['PostgreSQL 16', 'Go', 'Kafka', 'Kubernetes Jobs'],
    problem:
      'A 40-shard PostgreSQL ledger kept a tenant’s full history on one shard. Every schema migration and reshard required a 5-hour read-only window, and two of the last four windows caused incidents. Product had promised zero planned downtime.',
    constraint:
      'Move 1.2 TB/month of writes and keep every row reconcilable at any instant, with a rollback that takes seconds — not a restore.',
    tradeoffs: [
      {
        option: 'Logical replication into a new schema',
        verdict: 'Rejected',
        why: 'Fine for table moves, but it cannot replay DDL or re-key rows mid-flight — exactly what resharding needs.',
      },
      {
        option: 'Big-bang dump and restore',
        verdict: 'Rejected',
        why: 'Quickest to write and the quickest way to lose a weekend: 5+ hours of read-only and no fast rollback.',
      },
      {
        option: 'Dual-write shadow router + deterministic reconciler',
        verdict: 'Chosen',
        why: 'One code path serves schema changes and resharding; rollback is flipping the router back.',
      },
    ],
    architecture: [
      { name: 'Shadow router', detail: 'Writes land in old and new layouts; the new layout is authoritative only once its shard epoch is promoted.' },
      { name: 'Changelog tailer', detail: 'A Go WAL reader streams inserts, updates and deletes in commit order — no third-party connector to babysit.' },
      { name: 'Reconciler', detail: 'Deterministic all-column row-hash diff every 60 s per shard; any mismatch halts promotion for that shard.' },
      { name: 'Canary shards', detail: '10% of shards promote first and are watched for 24 h against error-budget burn before the rest follow.' },
    ],
    results: [
      { value: '0', label: 'customer-visible errors', note: 'across 40 → 96 shards' },
      { value: '5 days → 6 h', label: 'migration window', note: 'per reshard' },
      { value: '1.2 TB / mo', label: 'steady-state replicated', note: 'dual-write + reconciler' },
      { value: '4 → 0', label: 'read-only windows / yr', note: 'planned downtime retired' },
    ],
    lesson:
      'The reconciler first hashed primary-key columns only and missed in-place updates to JSONB columns. All-column canonical hashing caught 312 silent drift rows in the first canary.',
    diagram: 'migration',
  },
  {
    id: 'case-tracing',
    code: 'CS-04',
    imageKey: 'cs4',
    tag: 'Observability',
    title: 'Tracing that pays for itself: tail sampling with error budgets',
    teaser:
      '92% of stored spans were never queried while the bill grew 61% a year. Two-tier tail sampling kept every error trace and cut ingest cost 61%.',
    metrics: [
      { value: '−61%', label: 'ingest cost' },
      { value: '100%', label: 'error traces kept' },
      { value: '18 → 2.4 min', label: 'MTTD' },
    ],
    stack: ['OpenTelemetry Collector', 'Go', 'ClickHouse', 'Prometheus'],
    problem:
      'Observability spend grew 61% year over year while 92% of stored spans were never queried. Every customer-visible error trace had to be kept for 30 days, and collectors were OOM-killing at peak.',
    constraint:
      'Keep 100% of error and budget-burning traces, let the rest cost almost nothing, and add no more than 12 seconds of decision delay.',
    tradeoffs: [
      {
        option: 'Head-based sampling at 5%',
        verdict: 'Rejected',
        why: 'Cheapest to run, but it drops exactly the rare slow and failing traces an incident responder needs.',
      },
      {
        option: 'Keep everything, tier to cold storage',
        verdict: 'Rejected',
        why: 'Accurate, still unaffordable — and cold-query latency broke incident response.',
      },
      {
        option: 'Two-tier tail-based sampling in regional ring buffers',
        verdict: 'Chosen',
        why: 'The keep/drop decision waits 12 s so the whole trace is visible; consistent hashing pins a trace to one collector pair.',
      },
    ],
    architecture: [
      { name: 'Regional ring buffers', detail: 'Go collectors hold spans for 12 s per trace; consistent hashing on trace ID pins a trace to one collector pair.' },
      { name: 'Policy engine', detail: 'Keeps 100% of error traces, 100% of traces burning more than 2% of an SLO budget, and a 2% deterministic baseline.' },
      { name: 'Storage tiers', detail: 'Hot ClickHouse for 7 days, Parquet on object storage for 30 days, queried from one pane.' },
      { name: 'Cardinality guard', detail: 'Per-attribute caps and label allowlists rejected 1.9M unbounded metric series at ingest last quarter.' },
    ],
    results: [
      { value: '−61%', label: 'observability ingest cost', note: '$620K / yr avoided' },
      { value: '100%', label: 'error traces retained', note: 'plus 2% baseline' },
      { value: '18 → 2.4 min', label: 'mean time to detect', note: 'first signal to page' },
      { value: '−44%', label: 'collector memory', note: '1.6 GB steady state' },
    ],
    lesson:
      'The first ring buffer kept a map entry per trace ID and ballooned to 14 GB under peak load. Sharded fixed-size buffers with an expiry heap brought it back to 1.6 GB.',
    diagram: 'tracing',
  },
];

export const EDUCATION = [
  {
    id: 'edu-msc',
    degree: 'MSc Distributed Systems',
    school: 'University of Edinburgh',
    period: '2014 — 2015',
    detail:
      'Distinction · thesis: lease-based shard ownership under asymmetric network partitions.',
  },
  {
    id: 'edu-bsc',
    degree: 'BSc Computer Science',
    school: 'University of Bristol',
    period: '2011 — 2014',
    detail: 'First Class Honours · systems, networks and compilers specialism.',
  },
];

export const PATENTS = [
  {
    id: 'pat-1',
    title: 'Adaptive shard-lease rebalancing for multi-tenant log stores',
    number: 'US 11,842,110 B2',
    year: '2024',
    role: 'Co-inventor',
  },
  {
    id: 'pat-2',
    title: 'Hierarchical backpressure for fan-out RPC trees',
    number: 'US 12,067,401 B2',
    year: '2024',
    role: 'Lead inventor',
  },
  {
    id: 'pat-3',
    title: 'Tail-based trace sampling with consistent hashing rings',
    number: 'US 12,214,566 B2',
    year: '2025',
    role: 'Co-inventor',
  },
];

export const CERTIFICATIONS = [
  { id: 'cert-1', name: 'Certified Kubernetes Administrator (CKA)', issuer: 'Linux Foundation', year: '2021' },
  { id: 'cert-2', name: 'Certified Kubernetes Security Specialist (CKS)', issuer: 'Linux Foundation', year: '2022' },
  { id: 'cert-3', name: 'Professional Cloud Architect', issuer: 'Google Cloud', year: '2020' },
  { id: 'cert-4', name: 'Solutions Architect — Professional', issuer: 'AWS', year: '2019' },
  { id: 'cert-5', name: 'Terraform Associate (003)', issuer: 'HashiCorp', year: '2021' },
];

export const TALKS = [
  { id: 'talk-1', title: 'The 840 ms tail: leases, fences and calm deployments', venue: 'QCon London', year: '2025' },
  { id: 'talk-2', title: 'Observability budgets: sampling that survives an incident', venue: 'Strange Loop', year: '2024' },
];

export const LOOKING_FOR = [
  'Staff or Principal Systems / Infrastructure role',
  'Platform, storage or reliability-heavy teams',
  'Remote-first or London hybrid · £135k–£165k base + equity',
];

export const ROLE_TYPES = [
  'Staff Systems Engineer',
  'Principal Systems Engineer',
  'Infrastructure / Platform Lead',
  'Contract / Fractional',
  'Other',
];

/* Compact CV sheet data — mirrors the site content in recruiter-friendly form. */
export const CV_SKILL_GROUPS = [
  { group: 'Languages', text: 'Go, Rust, Python, SQL (PostgreSQL), TypeScript, C' },
  {
    group: 'Distributed Systems',
    text: 'Consensus & leases (Raft, etcd), gRPC & Protobuf, Kafka & log stores, sharding & rebalancing, backpressure',
  },
  {
    group: 'Cloud & Infrastructure',
    text: 'Kubernetes & operators, Linux & eBPF, Terraform / IaC, multi-region networking, bare-metal provisioning',
  },
  { group: 'Observability', text: 'OpenTelemetry, Prometheus & VictoriaMetrics, tail-based tracing, SLOs & error budgets, incident command' },
];
