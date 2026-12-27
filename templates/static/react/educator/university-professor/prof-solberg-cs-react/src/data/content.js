/* --------------------------------------------------------------------------
   Prof. Henrik Solberg — content & data.
   Every name, room, date and paper is original fictional copy.
   Photography: free-licence Pexels photographs, pinned to JPEG (&fm=jpg).
   -------------------------------------------------------------------------- */

export const px = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const PHOTOS = {
  serverAisle: { id: 4508751, w: 1600, h: 1067, alt: 'Rows of dark server racks lining a silent data-centre corridor', credit: 'Brett Sayles / Pexels' },
  fiberNeon: { id: 8640331, w: 1600, h: 1067, alt: 'Glowing cyan fibre-optic strands fanning out in the dark', credit: 'Georgie Devlin / Pexels' },
  lectureTeach: { id: 8197553, w: 1600, h: 1067, alt: 'A professor teaching students from the front of a tiered wooden lecture hall', credit: 'Yan Krukau / Pexels' },
  codeLaptop: { id: 6424590, w: 1600, h: 1067, alt: 'A laptop showing source code on a blue-lit desk in a dark room', credit: 'Nemuel Sereti / Pexels' },
  lectureHall: { id: 8197534, w: 1400, h: 934, alt: 'Students with laptops listening to their professor in a university lecture hall', credit: 'Yan Krukau / Pexels' },
  lectureProf: { id: 8199142, w: 1000, h: 1500, alt: 'A student speaking with a professor in a university lecture hall', credit: 'Yan Krukau / Pexels' },
  lectureStudents: { id: 8199151, w: 1600, h: 1067, alt: 'A professor walking among students at long desks in a bright lecture room', credit: 'Yan Krukau / Pexels' },
  chipMobo: { id: 37368175, w: 1000, h: 1500, alt: 'Macro view of a motherboard with chips, traces and a copper heat pipe', credit: 'Jonathan Borba / Pexels' },
  fiberCables: { id: 4864249, w: 1400, h: 934, alt: 'A dense patch panel of blue and white fibre-optic cables', credit: 'Brett Sayles / Pexels' },
  serverBlueBox: { id: 17489160, w: 1400, h: 934, alt: 'A row of blue-lit server units glowing in a dark data centre', credit: 'panumas nikhomkhai / Pexels' },
  codeClose: { id: 546819, w: 1400, h: 934, alt: 'Close-up of colourful source code on a dark laptop screen', credit: 'luis gomes / Pexels' },
  lectureMacbook: { id: 8197513, w: 1400, h: 934, alt: 'A professor holding a laptop in an auditorium with students behind him', credit: 'Yan Krukau / Pexels' },
  fiberGreen: { id: 12932191, w: 1600, h: 1067, alt: 'Blue and green fibre-optic lights streaming from a bundle', credit: 'Atlantic Ambience / Pexels' },
  chipMacro: { id: 6636500, w: 1400, h: 934, alt: 'Macro of a red circuit board with a microchip and capacitors', credit: 'Sergei Starostin / Pexels' },
  moboGaming: { id: 19892598, w: 1400, h: 1050, alt: 'A dark gaming motherboard viewed from above with its processor socket in focus', credit: 'Andrey Matveev / Pexels' }
};

export const photo = (key, w) => px(PHOTOS[key].id, w || PHOTOS[key].w);

/* ------------------------------------------------------------------ hero */

export const BANDS = [
  {
    id: '01',
    tag: 'Consensus',
    title: 'Agreement',
    plate: 'serverAisle',
    plateLabel: 'Plate 01 · Server hall B, Nordhavn Systems Lab',
    lead: 'CS-411 · Distributed Systems — Autumn 2026',
    body: 'Thirteen weeks on failure models, leader election, log replication and the quiet mathematics of agreement. The full lecture ledger — abstracts, slides and lab notes — sits just below.',
    cta: { label: 'Read the lecture ledger', kind: 'scroll', target: 'ledger' }
  },
  {
    id: '02',
    tag: 'Networks',
    title: 'Tail Latency',
    plate: 'fiberNeon',
    plateLabel: 'Plate 02 · Fibre trunk, Building C riser',
    lead: 'Systems Lab · Raft on five unreliable nodes',
    body: 'Fibre, queues and the long tail of a packet. Lose packets, stretch latency, partition the leader — and watch quorum rebuild itself, live in the browser.',
    cta: { label: 'Open the Systems Lab', kind: 'route', to: '#/lab' }
  },
  {
    id: '03',
    tag: 'Teaching',
    title: 'Catalogue',
    plate: 'lectureTeach',
    plateLabel: 'Plate 03 · Lecture hall 2, Wednesday 09:15',
    lead: 'Twelve modules · 2026–27 catalogue',
    body: 'Systems, AI and algorithms — filter by track or search by code, then flip any card for its five-unit syllabus, assessment and reading.',
    cta: { label: 'Browse the 12 modules', kind: 'route', to: '#/courses' }
  },
  {
    id: '04',
    tag: 'Advising',
    title: 'Office Hours',
    plate: 'codeLaptop',
    plateLabel: 'Plate 04 · Room C4.12, after the last lecture',
    lead: 'Tue & Thu 14:00–16:00 · Room C4.12',
    body: 'Bring a thesis draft, a failed exam or a question you have carried all term. Book a 20-minute advising slot or a 45-minute thesis review; walk-ins as the door allows.',
    cta: { label: 'Book office hours', kind: 'route', to: '#/office-hours' }
  }
];

/* --------------------------------------------------------------- lectures */

export const LECTURES = [
  { week: 'W01', date: '02 Sep', topic: 'Why distributed? Fallacies and failure models', format: 'Lecture',
    abstract: 'Eight fallacies, one unreliable network, and the taxonomy of omissions, crashes and byzantine behaviour we will use all term.',
    tags: ['Slides · 38 pp', 'Reading · Kleppmann ch. 8'] },
  { week: 'W02', date: '09 Sep', topic: 'RPC, timeouts and the anatomy of a tail', format: 'Lecture',
    abstract: 'Where a millisecond goes: serialisation, queueing, retries and why p99 is the only number your users feel.',
    tags: ['Slides · 41 pp', 'Notebook · tail.py'] },
  { week: 'W03', date: '16 Sep', topic: 'Leader election and the Raft intuition', format: 'Lecture',
    abstract: 'Terms, randomised timeouts and the card game that makes RequestVote obvious. Lab 01 opens on the Systems Lab simulator.',
    tags: ['Slides · 44 pp', 'Lab 01 · packet loss'] },
  { week: 'W04', date: '23 Sep', topic: 'Log replication and the commit rule', format: 'Lecture',
    abstract: 'AppendEntries by hand: how a leader repairs a follower three entries behind, and why commit index only moves on a current-term majority.',
    tags: ['Slides · 39 pp', 'Handout · log trace'] },
  { week: 'W05', date: '30 Sep', topic: 'Locks, leases and the cost of coordination', format: 'Lecture',
    abstract: 'Chubby, ZooKeeper and the price of a lease: fencing tokens, clock drift, and when a lock is simply a latency tax.',
    tags: ['Slides · 36 pp', 'Reading · paper set A'] },
  { week: 'W06', date: '07 Oct', topic: 'Partitions, quorums and the CAP tax', format: 'Lecture',
    abstract: 'R + W > N, stale reads, and three real outages that were all a partition in a headset. Lab 02: partition the leader.',
    tags: ['Slides · 40 pp', 'Lab 02 · partition'] },
  { week: 'W07', date: '14 Oct', topic: 'Reading week — no lecture', format: 'Recess',
    abstract: 'No session. Draft the 1,500-word postmortem analysis and bring one open question to the Week 08 seminar.',
    tags: ['Reading · two papers', 'Office hours as usual'] },
  { week: 'W08', date: '21 Oct', topic: 'Causal clocks and vector time', format: 'Lecture',
    abstract: 'Happens-before, Lamport stamps, version vectors and how a shop in Aarhus can tell a stale cart without asking the server.',
    tags: ['Slides · 37 pp', 'Notebook · vclock.py'] },
  { week: 'W09', date: '28 Oct', topic: 'CRDTs: convergence without coordination', format: 'Lecture',
    abstract: 'Semilattices, counters, OR-Sets and the merge function you can put in a postcard. When eventual is good enough.',
    tags: ['Slides · 43 pp', 'Lab 03 · converge'] },
  { week: 'W10', date: '04 Nov', topic: 'Deterministic simulation testing', format: 'Guest lecture',
    abstract: 'Guest: Dr. Aisha Nyström (Nordhavn Systems Lab). Why we replay a 10,000-node cluster in a single thread — and what it finds.',
    tags: ['Slides · 34 pp', 'Recording · 52 min'] },
  { week: 'W11', date: '11 Nov', topic: 'Datacenter fabrics and the long tail', format: 'Lecture',
    abstract: 'Fat-trees, ECMP collisions and incast: how a 1 ms link turns into a 90 ms read under fan-out.',
    tags: ['Slides · 42 pp', 'Reading · NSDI set'] },
  { week: 'W12', date: '18 Nov', topic: 'Postmortem: the Nordhavn registry outage', format: 'Seminar',
    abstract: 'Student-led incident review of a fictional 41-minute outage. Bring a timeline; we will find the missing clock.',
    tags: ['Brief · 6 pp', 'Seminar · sign-up'] },
  { week: 'W13', date: '25 Nov', topic: 'Wrap-up and exam clinic', format: 'Clinic',
    abstract: 'The eight questions that carry 80% of the exam, plus an open floor on anything still slippery.',
    tags: ['Slides · 29 pp', 'Past paper · 2024/25'] }
];

/* ----------------------------------------------------------------- courses */

export const COURSE_CATS = ['All', 'Systems', 'AI', 'Algorithms'];

export const COURSES = [
  {
    id: 'cs-411', code: 'CS-411', title: 'Distributed Systems', cat: 'Systems', level: 'MSc', ects: '7.5', term: 'Autumn',
    blurb: 'Consensus, replication, time and failure. Build a mini-Raft key-value store and learn to read a trace like a postmortem.',
    units: ['Failure models and the eight fallacies', 'RPC, timeouts and tail latency', 'Leader election and the Raft intuition', 'Log replication and the commit rule', 'Partitions, quorum and recovery'],
    assessment: '40% lab sequence (3 labs) · 60% written exam',
    prereq: 'CS-201 Algorithms · basic concurrency',
    reading: 'Kleppmann, Designing Data-Intensive Applications (ch. 5–9)'
  },
  {
    id: 'cs-420', code: 'CS-420', title: 'Kernel Studio', cat: 'Systems', level: 'BSc', ects: '7.5', term: 'Spring',
    blurb: 'Processes, scheduling, virtual memory and file systems — assembled into a tiny x86-64 kernel that boots in QEMU.',
    units: ['Boot, paging and traps', 'Scheduler and context switch', 'Virtual memory and copy-on-write', 'File systems and crash consistency', 'Drivers and a serial console'],
    assessment: '60% studio milestones · 40% oral defence',
    prereq: 'CS-210 Computer Organisation · C',
    reading: 'Arpaci-Dusseau, Operating Systems: Three Easy Pieces'
  },
  {
    id: 'cs-436', code: 'CS-436', title: 'Datacenter Networks', cat: 'Systems', level: 'MSc', ects: '5', term: 'Spring',
    blurb: 'Fat-trees, congestion control, RDMA and incast. Why the network is the database you cannot index.',
    units: ['Topologies: leaf-spine and fat-tree', 'Queueing and the long tail', 'Congestion control and ECN', 'RDMA and kernel bypass', 'Load balancing and incast'],
    assessment: '50% trace analysis · 50% project',
    prereq: 'CS-411 (or concurrent)',
    reading: 'Alizadeh & Jeyakumar, notes on datacenter fabrics'
  },
  {
    id: 'cs-452', code: 'CS-452', title: 'Storage & File Systems', cat: 'Systems', level: 'MSc', ects: '5', term: 'Autumn',
    blurb: 'Write-ahead logs, LSM trees, erasure codes and the art of surviving a power cut at the worst possible byte.',
    units: ['Disks, flash and the I/O stack', 'Write-ahead logging', 'LSM trees and compaction', 'Erasure coding and replication', 'Crash consistency and fsck'],
    assessment: '45% storage engine project · 55% exam',
    prereq: 'CS-420 or CS-411',
    reading: 'O’Neil et al., The Log-Structured Merge-Tree'
  },
  {
    id: 'cs-310', code: 'CS-310', title: 'Machine Learning Foundations', cat: 'AI', level: 'BSc', ects: '7.5', term: 'Autumn',
    blurb: 'From least squares to generalisation: what a model actually minimises, and how to tell when it is fooling you.',
    units: ['Linear models and loss surfaces', 'Bias, variance and validation', 'Gradient descent and regularisation', 'Trees, margins and ensembles', 'Evaluation, uncertainty and ethics'],
    assessment: '30% problem sets · 30% project · 40% exam',
    prereq: 'Calculus · linear algebra · Python',
    reading: 'Bishop, Pattern Recognition and Machine Learning (ch. 1–4)'
  },
  {
    id: 'cs-347', code: 'CS-347', title: 'Neural Networks & Deep Learning', cat: 'AI', level: 'MSc', ects: '7.5', term: 'Spring',
    blurb: 'Backpropagation from scratch, then attention, transformers and the engineering habits that keep training runs honest.',
    units: ['Backpropagation by hand', 'Optimisation and normalisation', 'Convolution and sequence models', 'Attention and transformers', 'Scaling laws and evaluation'],
    assessment: '55% assignments · 45% final project',
    prereq: 'CS-310 · linear algebra',
    reading: 'Goodfellow et al., Deep Learning (ch. 6–11)'
  },
  {
    id: 'cs-365', code: 'CS-365', title: 'Reinforcement Learning', cat: 'AI', level: 'MSc', ects: '5', term: 'Spring',
    blurb: 'Markov decisions, policy gradients and the exploration problem — with a term project on a small simulated cluster.',
    units: ['MDPs and dynamic programming', 'Monte Carlo and temporal differences', 'Function approximation and Q-learning', 'Policy gradients and actor-critic', 'Exploration and off-policy pitfalls'],
    assessment: '50% labs · 50% term project',
    prereq: 'CS-310 · probability',
    reading: 'Sutton & Barto, Reinforcement Learning (2nd ed.)'
  },
  {
    id: 'cs-408', code: 'CS-408', title: 'ML Systems & Inference at Scale', cat: 'AI', level: 'MSc', ects: '5', term: 'Autumn',
    blurb: 'Serving a model is a systems problem: batching, KV-caches, quantisation and the p99 latency of a token.',
    units: ['Accelerators and roofline thinking', 'Batching and continuous scheduling', 'KV-cache and memory hierarchy', 'Quantisation and distillation', 'Distributed training and checkpointing'],
    assessment: '60% inference server project · 40% exam',
    prereq: 'CS-347 · CS-420 recommended',
    reading: 'Selected MLSys papers, 2022–2026'
  },
  {
    id: 'cs-201', code: 'CS-201', title: 'Algorithms & Data Structures', cat: 'Algorithms', level: 'BSc', ects: '7.5', term: 'Autumn',
    blurb: 'The working vocabulary of computer science: sorting, graphs, greedy choices, dynamic programming and what hardness means.',
    units: ['Analysis, recurrences and sorting', 'Hashing and balanced trees', 'Graphs: traversal, shortest paths, spanning', 'Greedy and dynamic programming', 'NP-completeness and approximation'],
    assessment: '25% exercises · 30% programming labs · 45% exam',
    prereq: 'Discrete mathematics · programming',
    reading: 'CLRS, Introduction to Algorithms (4th ed.)'
  },
  {
    id: 'cs-305', code: 'CS-305', title: 'Randomized Algorithms', cat: 'Algorithms', level: 'MSc', ects: '5', term: 'Spring',
    blurb: 'Coin flips as a design tool: hashing, sampling, concentration bounds and algorithms that are allowed to be lucky.',
    units: ['Probability tools and tail bounds', 'Randomised hashing and sketches', 'Sampling and streaming', 'Markov chains and mixing', 'Derandomisation and the probabilistic method'],
    assessment: '40% problem sets · 60% oral exam',
    prereq: 'CS-201 · probability theory',
    reading: 'Mitzenmacher & Upfal, Probability and Computing'
  },
  {
    id: 'cs-330', code: 'CS-330', title: 'Distributed Algorithms', cat: 'Algorithms', level: 'MSc', ects: '7.5', term: 'Spring',
    blurb: 'The theory under the systems: synchrony models, snapshots, consensus impossibility and what byzantine faults cost.',
    units: ['Models: synchrony and failures', 'Clocks and logical time', 'Snapshots and stable properties', 'Consensus and the FLP impossibility', 'Byzantine agreement and quorums'],
    assessment: '35% proofs · 35% exam · 30% seminar',
    prereq: 'CS-411 or CS-201 (strong)',
    reading: 'Lynch, Distributed Algorithms (selected chapters)'
  },
  {
    id: 'cs-490', code: 'CS-490', title: 'Algorithms of the Datacenter', cat: 'Algorithms', level: 'MSc', ects: '5', term: 'Autumn',
    blurb: 'Online scheduling, load balancing, ski-rental for caches and the competitive ratios behind every autoscaler you have met.',
    units: ['Online algorithms and competitive ratio', 'Scheduling and makespan', 'Load balancing and power of two choices', 'Caching, leasing and migrations', 'Auctions and resource markets'],
    assessment: '45% seminar papers · 55% project',
    prereq: 'CS-201 · CS-310 helpful',
    reading: 'Mitzenmacher, The Power of Two Choices'
  }
];

/* ------------------------------------------------------------------ papers */

export const PAPERS = [
  {
    venue: 'SOSP ’25', badge: 'Best paper nominee', photo: 'chipMobo',
    title: 'The Cost of a Clock: Sub-millisecond Consensus Under Skew',
    authors: 'H. Solberg, A. Nyström, K. Okafor',
    abstract: 'We instrument 1,024 nodes with skewed clocks and show that 70% of false leader step-downs come from a single 400 µs scheduling pause. A lease-free election tweak removes almost all of it.'
  },
  {
    venue: 'NSDI ’24', badge: 'Community choice', photo: 'fiberCables',
    title: 'Quorums at the Edge: Raft in 34 Milliseconds',
    authors: 'K. Okafor, H. Solberg',
    abstract: 'A 14-city deployment of a three-node quorum where the 99th-percentile commit is 34 ms — and the surprising detour through packet pacing that got us there.'
  },
  {
    venue: 'EuroSys ’26', badge: 'Artifact available', photo: 'serverBlueBox',
    title: 'Cracks in the Monolith: A Trace-Level Chat',
    authors: 'H. Solberg, M. Lindqvist',
    abstract: 'What 10,000 incident traces say about the moment a team splits a monolith: the tail shrinks for eleven weeks, then quietly grows back in the joins.'
  }
];

/* --------------------------------------------------------------------- faq */

export const FAQS = [
  {
    q: 'How do I book a thesis review?',
    a: 'Open the booking form on this page, choose “Thesis review · 45 min” and pick a weekday at least one day ahead. Bring a two-page outline and the section you trust least.'
  },
  {
    q: 'Do you supervise Master’s theses this spring?',
    a: 'Yes — four places across the four tracks listed above. Send a short paragraph through the booking form’s topic box and we will meet for a 20-minute scoping chat first.'
  },
  {
    q: 'What should I bring to an advising session?',
    a: 'A laptop with your course plan or draft, the exact question you are stuck on, and anything you have already tried. A screenshot of an error beats a description of one.'
  },
  {
    q: 'Can I get a reference letter?',
    a: 'For any module you have passed at grade B or above, yes. Book an advising slot and add the role, deadline and the address the letter must be sent to in the topic box.'
  },
  {
    q: 'Can I audit CS-411 or sit in on a lecture?',
    a: 'Lectures are open to all NIT students while seats last. Labs are capped at 24 and reserved for enrolled students, but the Systems Lab simulator on this site is open to everyone.'
  },
  {
    q: 'Your office hours clash with my labs — what now?',
    a: 'Pick any open slot in the booking form and write “clash” plus your lab day in the topic box. I keep four early-morning slots each week for exactly this case.'
  },
  {
    q: 'Is there a waitlist for thesis supervision?',
    a: 'There is a standing list for the following term. Book a 20-minute advising slot to join it; placement follows the order of that conversation, not of the email.'
  }
];

export const THESIS_TRACKS = [
  { id: 'T1', title: 'Consensus at the edge', desc: 'Raft and Paxos under 30 ms links, mobile nodes and intermittent partitions.', tag: 'Systems · CS-411 prerequisite' },
  { id: 'T2', title: 'Causal histories for streams', desc: 'Version vectors and compact causal summaries for high-throughput event logs.', tag: 'Systems & theory · CS-330 helpful' },
  { id: 'T3', title: 'Simulation-tested networks', desc: 'Deterministic replay of datacenter fabrics to reproduce the 1-in-10,000 tail.', tag: 'Networks · CS-436 preferred' },
  { id: 'T4', title: 'Deterministic repair', desc: 'Recovery plans for replicated state machines that converge without a global clock.', tag: 'Systems · MSc level' }
];

export const SESSION_TYPES = [
  { value: 'advising', label: 'Advising · 20 min', desc: 'Course choices, thesis scoping, exam feedback.', mins: 20 },
  { value: 'thesis', label: 'Thesis review · 45 min', desc: 'A chapter, an outline or a difficult experiment.', mins: 45 },
  { value: 'consult', label: 'Exam consult · 30 min', desc: 'Re-take planning, postmortem of a paper.', mins: 30 }
];

export const TIME_SLOTS = ['09:00', '09:30', '10:00', '11:00', '13:00', '14:00', '14:30', '15:00', '15:30'];

export const NAV = [
  { id: 'overview', route: '#/', label: 'Overview', no: '01' },
  { id: 'courses', route: '#/courses', label: 'Courses', no: '02' },
  { id: 'lab', route: '#/lab', label: 'Systems Lab', no: '03' },
  { id: 'office', route: '#/office-hours', label: 'Office Hours', no: '04' }
];
