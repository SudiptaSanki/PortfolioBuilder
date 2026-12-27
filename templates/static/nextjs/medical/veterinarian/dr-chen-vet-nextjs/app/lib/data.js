/* --------------------------------------------------------------------------
   Dr. Mira Chen — CHEN · VET — single source of truth for people, photos,
   care modules, triage ranges and visit rules.
   All photography is free-licence Pexels, pinned to JPEG with &fm=jpg.
   -------------------------------------------------------------------------- */

export const BRAND = {
  name: 'Dr. Mira Chen',
  short: 'CHEN · VET',
  role: 'DVM, DACVIM (Internal Medicine) — Chief Veterinarian & Founder',
  clinic: 'Chen Veterinary & Companion Animal Hospital',
  address: '27 Alderbrook Lane, Portland, OR 97210',
  phone: '(503) 555-0147',
  triageLine: '(503) 555-0199',
  email: 'care@chenvet.example',
  est: 2014,
  hoursShort: 'Mon–Fri 07:30–19:00 · Sat 08:00–16:00',
};

export const px = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

/* key: { id, credit, alt } — alt text describes what is actually in the frame. */
export const PHOTOS = {
  heroClinic: {
    id: 6235114, credit: 'Tima Miroshnichenko', w: 2000,
    alt: 'Veterinarian in teal scrubs examining a German Shepherd lying on a clinic table',
  },
  chenPortrait: {
    id: 39550296, credit: 'Ali Merchant', w: 900,
    alt: 'Smiling veterinarian holding a grey tabby cat in a clinic with cat portraits on the wall',
  },
  routineDog: {
    id: 7470634, credit: 'Mikhail Nilov', w: 1100,
    alt: 'Veterinarian in scrubs and mask gently examining a golden dog at the clinic',
  },
  catExam: {
    id: 39550277, credit: 'Ali Merchant', w: 1100,
    alt: 'Veterinary team listening to an orange cat with a stethoscope',
  },
  rabbitExam: {
    id: 6816856, credit: 'Gustavo Fring', w: 1100,
    alt: 'Small brown-and-white rabbit being examined by gloved veterinary hands',
  },
  imaging: {
    id: 6234989, credit: 'Tima Miroshnichenko', w: 1100,
    alt: 'Veterinarian scanning a small pomeranian dog with an ultrasound probe',
  },
  surgery: {
    id: 22504402, credit: 'DCC Pets', w: 1100,
    alt: 'Veterinary surgical team examining a tan dog on the operating table',
  },
  seniorDog: {
    id: 7468978, credit: 'Mikhail Nilov', w: 1100,
    alt: 'Veterinarian in mask checking the ear of a gentle brown dog',
  },
  shibaExam: {
    id: 39550290, credit: 'Ali Merchant', w: 1100,
    alt: 'Veterinarian and owner holding a shiba inu steady on the exam table',
  },
  servicesHead: {
    id: 7469224, credit: 'Mikhail Nilov', w: 2000,
    alt: 'Two veterinarians examining a dog together on a clinic table',
  },
  pomeranianTeam: {
    id: 6235108, credit: 'Tima Miroshnichenko', w: 1100,
    alt: 'Two veterinarians checking a pomeranian dog on an exam table',
  },
  vaccine: {
    id: 1350591, credit: 'Pranidchakan Boonrom', w: 1100,
    alt: 'Veterinarian vaccinating a tan pit bull terrier',
  },
  dental: {
    id: 6816865, credit: 'Gustavo Fring', w: 1100,
    alt: 'Small dog having its teeth gently brushed during a dental check',
  },
  catWellness: {
    id: 28644631, credit: 'Sueda Güzeldere', w: 1100,
    alt: 'Veterinarian in navy scrubs examining a calm tabby cat with a stethoscope',
  },
  catEars: {
    id: 6816836, credit: 'Gustavo Fring', w: 1100,
    alt: 'Veterinarian cleaning a grey tabby cat’s ears on a clinic table',
  },
  catBandage: {
    id: 6816862, credit: 'Gustavo Fring', w: 1100,
    alt: 'Veterinarian wrapping a bandage around a cat’s leg',
  },
  avian: {
    id: 6150797, credit: 'Nikita Belokhonov', w: 1100,
    alt: 'Woman holding two small green budgerigars in her hands',
  },
  reptile: {
    id: 27616909, credit: 'Ольга А', w: 1100,
    alt: 'Bearded dragon resting in a blue-gloved hand during a wellness check',
  },
  labMicroscope: {
    id: 9574397, credit: 'Tima Miroshnichenko', w: 1100,
    alt: 'White laboratory microscope on a bench in a veterinary lab',
  },
  monitorRoom: {
    id: 6234981, credit: 'Tima Miroshnichenko', w: 1100,
    alt: 'Veterinarian reviewing diagnostic images on monitors in a dim reading room',
  },
  snakeScan: {
    id: 39171481, credit: 'Gustavo Douville', w: 1100,
    alt: 'Veterinarian scanning a snake for a microchip with a blue RFID reader',
  },
  visitHead: {
    id: 6235011, credit: 'Tima Miroshnichenko', w: 2000,
    alt: 'Veterinarian and pet owner talking across a pomeranian on the exam table',
  },
  frontDesk: {
    id: 15551426, credit: 'Italo Crespi', w: 1100,
    alt: 'Veterinarian in a white coat at the clinic reception desk',
  },
};

/* --------------------------------------------------------------------------
   Home page content
   -------------------------------------------------------------------------- */

export const TICKER = [
  'OPEN TODAY 07:30–19:00',
  'TRIAGE LINE (503) 555-0199',
  'CANINE · FELINE · EXOTICS',
  'IN-HOUSE LAB · RESULTS IN 25 MIN',
  'DIGITAL X-RAY & ULTRASOUND',
  'FEAR-FREE CERTIFIED HANDLING',
  'EST. 2014 · PORTLAND, OR',
  'ECG · 92 BPM',
];

export const STATS = [
  { value: '12', unit: 'yrs', label: 'Caring for Portland’s companions', note: 'Opened 2014 on Alderbrook Lane' },
  { value: '14,800', unit: '+', label: 'Patients seen and followed up', note: 'Dogs, cats, rabbits, birds, reptiles' },
  { value: '12', unit: '', label: 'Care modules in one hospital', note: 'From wellness to orthopaedic surgery' },
  { value: '4', unit: '', label: 'Diagnostic suites under one roof', note: 'X-ray · Ultrasound · Lab · ECG' },
  { value: '25', unit: 'min', label: 'Average in-house lab turnaround', note: 'CBC, chemistry and cytology' },
];

export const PILLARS = [
  {
    key: 'canine', tag: 'Canine', read: '4 min read', photo: 'routineDog',
    title: 'Dogs: from first puppy visit to grey-muzzle care',
    standfirst: 'Wellness exams, vaccines, dentistry and orthopaedic surgery — one care team that already knows your dog’s baseline.',
    href: '/medical/veterinarian/dr-chen-vet-nextjs/services/',
  },
  {
    key: 'feline', tag: 'Feline', read: '3 min read', photo: 'catExam',
    title: 'Cats: low-stress handling and quiet rooms',
    standfirst: 'Pheromone towels, towel-wrapped exams and a separate quiet ward — because a calm cat is easier to examine honestly.',
    href: '/medical/veterinarian/dr-chen-vet-nextjs/services/',
  },
  {
    key: 'exotics', tag: 'Exotics', read: '3 min read', photo: 'rabbitExam',
    title: 'Rabbits, birds and reptiles: small patients, careful dosing',
    standfirst: 'Exotic species get weight-titrated drugs and a ward with the right temperature, humidity and hide.',
    href: '/medical/veterinarian/dr-chen-vet-nextjs/services/',
  },
];

export const STEPS = [
  { n: '01', title: 'Listen', text: 'History first — what changed, when, and what your pet showed you at home before you drove here.' },
  { n: '02', title: 'Examine', text: 'A nose-to-tail exam at your pet’s pace: temperature, pulse, respirations, gums, lymph nodes, abdomen and joints.' },
  { n: '03', title: 'Image & test', text: 'Only what the exam justifies — point-of-care ultrasound, radiographs, bloodwork or ECG, with results the same hour.' },
  { n: '04', title: 'Plan together', text: 'A written estimate, the options in plain language, and a follow-up call the next morning.' },
];

export const HOURS = [
  {
    day: 'Monday', hours: '07:30 – 19:00', triage: '07:30 – 21:00', chip: 'Open', chipTone: 'emerald',
    detail: 'Full consult diary and imaging. Complementary nail trims for senior pets on the first Monday of the month.',
    oncall: 'Dr. Mira Chen', window: 'Triage line answered until 21:00',
  },
  {
    day: 'Tuesday', hours: '07:30 – 19:00', triage: '07:30 – 21:00', chip: 'Open', chipTone: 'emerald',
    detail: 'Dental scaling and day procedures in the morning; exotic consults from 14:00.',
    oncall: 'Dr. Mira Chen · Dr. Jonas Park', window: 'Triage line answered until 21:00',
  },
  {
    day: 'Wednesday', hours: '07:30 – 19:00', triage: '07:30 – 21:00', chip: 'Surgery day', chipTone: 'amber',
    detail: 'Elective surgeries run from 08:00 to 15:00; afternoon consults open at 14:00.',
    oncall: 'Dr. Mira Chen · surgical team', window: 'Triage line answered until 21:00',
  },
  {
    day: 'Thursday', hours: '07:30 – 19:00', triage: '07:30 – 21:00', chip: 'Open', chipTone: 'emerald',
    detail: 'Feline wellness focus — clinics are spaced longer so quiet cats never wait behind dogs.',
    oncall: 'Dr. Mira Chen · Dr. Jonas Park', window: 'Triage line answered until 21:00',
  },
  {
    day: 'Friday', hours: '07:30 – 19:00', triage: '07:30 – 21:00', chip: 'Open', chipTone: 'emerald',
    detail: 'Senior and chronic-condition re-checks; blood pressure and ECG slots at 09:00, 11:00 and 15:00.',
    oncall: 'Dr. Mira Chen', window: 'Triage line answered until 21:00',
  },
  {
    day: 'Saturday', hours: '08:00 – 16:00', triage: '08:00 – 18:00', chip: 'Half day', chipTone: 'amber',
    detail: 'Morning consults only (09:00 and 10:30); vaccination express clinic from 13:00 to 15:30.',
    oncall: 'Dr. Jonas Park', window: 'Triage line answered until 18:00',
  },
  {
    day: 'Sunday', hours: '09:00 – 13:00', triage: '24 hours', chip: 'Urgent only', chipTone: 'rose',
    detail: 'Sunday is reserved for urgent patients. Routine visits are booked Monday to Saturday. The triage line is answered around the clock.',
    oncall: 'On-call duty veterinarian', window: 'Triage line answered 24 h',
  },
];

/* --------------------------------------------------------------------------
   Care modules — 12 protocols, 3 per species family
   -------------------------------------------------------------------------- */

export const SERVICES = [
  {
    code: 'CV-101', title: 'Canine Wellness & Annual Exam', species: 'Canine', setting: 'Consult', duration: '30 min',
    photo: 'routineDog', price: 'from $89', nextSlot: 'Tue–Fri · 07:30–17:00',
    hook: 'One calm appointment that looks at the whole dog, not just the reason you booked.',
    blurb: 'Nose-to-tail exam, weight and body-condition score, dental grading and a written health plan for the year.',
    steps: [
      'History, fear-free handling and treat scatter',
      'Weight, body condition and dental grading',
      'Heart, lungs, eyes, ears, skin and ortho check',
      'Vaccine and parasite review against your lifestyle',
      'Written plan with the next visit dated',
    ],
    monitoring: 'Heart & lung auscultation, gum colour, dehydration check',
    followUp: 'Written summary emailed the same day',
  },
  {
    code: 'CV-112', title: 'Canine Vaccination & Parasite Shield', species: 'Canine', setting: 'Consult', duration: '20 min',
    photo: 'vaccine', price: 'from $45', nextSlot: 'Mon–Sat · walk-in hours',
    hook: 'Core and lifestyle vaccines chosen for how your dog actually lives.',
    blurb: 'Core and lifestyle vaccines, titre review, and a year-round parasite plan tailored to walks, water and travel.',
    steps: [
      'Titre and vaccine history reviewed',
      'Lifestyle risk map (kennel, lake, trail, travel)',
      'Injection with a distraction jar of squeeze cheese',
      'Microchip scan and registration check',
      'Parasite plan dosed to today’s weight',
    ],
    monitoring: '15-minute observation after every vaccine',
    followUp: 'Booster reminders by text and email',
  },
  {
    code: 'CV-314', title: 'Canine Surgery: Dental, Ortho & Soft-Tissue', species: 'Canine', setting: 'Surgery', duration: '90 min–3 h',
    photo: 'surgery', price: 'estimate first', nextSlot: 'Wed · 08:00–15:00',
    hook: 'A written estimate, an anaesthetist at the table, and a warm recovery.',
    blurb: 'Dental extractions, cruciate repair, fracture stabilisation, lump removal and wound reconstruction under monitored anaesthesia.',
    steps: [
      'Pre-anaesthetic bloodwork, ECG and chest review',
      'Written estimate and consent signed before sedation',
      'Multimodal pain plan: local block, IV fluids, heat support',
      'Procedure with dedicated anaesthesia monitoring',
      'Recovery in a warmed pen and a call when awake',
    ],
    monitoring: 'ECG, SpO₂, capnography and blood pressure throughout',
    followUp: 'Next-morning check-in call; suture review at 10 days',
  },
  {
    code: 'CV-121', title: 'Feline Wellness & Senior Screen', species: 'Feline', setting: 'Consult', duration: '35 min',
    photo: 'catWellness', price: 'from $95', nextSlot: 'Thu · feline clinic',
    hook: 'Quiet rooms, pheromone towels, and a door that stays closed.',
    blurb: 'Low-stress wellness exam with blood pressure, kidney and thyroid screening for cats from seven years old.',
    steps: [
      'Pheromone towel and carrier-top exam where tolerated',
      'Weight trend, muscle score and dental check',
      'Blood pressure in a quiet room',
      'Senior panel: kidney, thyroid, blood sugar',
      'Held-style home plan with a treat ritual',
    ],
    monitoring: 'Blood pressure, hydration and heart rhythm',
    followUp: 'Results call within 24 hours',
  },
  {
    code: 'CV-214', title: 'Feline Oral, Ear & Day Procedure Care', species: 'Feline', setting: 'Day procedure', duration: '60 min',
    photo: 'catEars', price: 'from $120', nextSlot: 'Tue–Fri · mornings',
    hook: 'Small mouths, sore ears and a gentle pair of hands.',
    blurb: 'Ear flushing and cytology, oral checks, dental scaling and minor procedures with warmed anaesthesia and a short stay.',
    steps: [
      'Ear swab, cytology and gentle flush',
      'Oral exam under brief sedation where needed',
      'Scaling and polishing with digital dental check',
      'Long-acting pain relief and a warmed recovery',
      'Home care sheet with the first dose timed',
    ],
    monitoring: 'Temperature and recovery score every 15 minutes',
    followUp: 'Day-after text check with the nurse',
  },
  {
    code: 'CV-322', title: 'Feline Internal Medicine & Recovery', species: 'Feline', setting: 'Day procedure', duration: '45 min',
    photo: 'catBandage', price: 'from $110', nextSlot: 'Mon–Fri · 10:00–16:00',
    hook: 'For the cat with a chronic condition that needs watching closely.',
    blurb: 'Diabetes, kidney, bowel and bandage care with glucose curves, fluid therapy and a plan that changes with the numbers.',
    steps: [
      'Review of appetite, litter box and weight log',
      'Bloodwork, urine and blood pressure as indicated',
      'Fluid or glucose curve in the quiet ward',
      'Bandage or wound check with fresh dressing',
      'Owner coaching: insulin, fluids or food trial',
    ],
    monitoring: 'Weight card, glucose curve chart, wound notes',
    followUp: 'Vet-written summary and a booked recheck',
  },
  {
    code: 'CV-131', title: 'Rabbit & Small Mammal Care', species: 'Exotics', setting: 'Consult', duration: '30 min',
    photo: 'rabbitExam', price: 'from $89', nextSlot: 'Tue · 14:00–17:00',
    hook: 'Gut stasis waits for no one — we keep same-day slots open.',
    blurb: 'Dental, gut and respiratory checks for rabbits, guinea pigs and hamsters, with species-specific dosing and a quiet hide box.',
    steps: [
      'Hay, pellets and droppings history',
      'Teeth, eyes, ears and lung auscultation',
      'Weight and gut sounds with a hide box nearby',
      'Weight-titrated medicine drawn with a fine needle',
      'Syringe-feeding plan explained on the bench',
    ],
    monitoring: 'Gut motility, hydration and temperature',
    followUp: '12-hour check-in call for stasis cases',
  },
  {
    code: 'CV-136', title: 'Avian Medicine & Wing/Beak Care', species: 'Exotics', setting: 'Consult', duration: '40 min',
    photo: 'avian', price: 'from $95', nextSlot: 'Tue · 14:00–17:00',
    hook: 'Birds hide illness until late — weigh every visit.',
    blurb: 'Gram weight, feather and beak checks, nail and wing care, and respiratory and nutrition coaching for companion birds.',
    steps: [
      'Weighed on a gram scale before handling',
      'Feather, beak, cere and nail inspection',
      'Brief towel handling with warmed examination',
      'Droppings and choanal swab if indicated',
      'Seed-to-pellet nutrition coaching',
    ],
    monitoring: 'Gram weight, body condition and breathing',
    followUp: 'Weight log sent to the owner',
  },
  {
    code: 'CV-141', title: 'Reptile & Amphibian Wellness', species: 'Exotics', setting: 'Consult', duration: '40 min',
    photo: 'reptile', price: 'from $95', nextSlot: 'Tue · 14:00–17:00',
    hook: 'Habitat first, animal second — most reptile problems start at home.',
    blurb: 'Temperature, humidity and UV review, weight and shell checks, microchip scanning and parasite screening for reptiles.',
    steps: [
      'Husbandry interview: basking, UV, humidity',
      'Full body and shell or scale exam',
      'Microchip scan and weight record',
      'Faecal float and bloodwork if needed',
      'Terrace and diet adjustments in writing',
    ],
    monitoring: 'Weight, hydration and joint soundness',
    followUp: 'Habitat sheet with a photo guide',
  },
  {
    code: 'CV-401', title: 'Digital Radiography & Ultrasound', species: 'Diagnostics', setting: 'Imaging', duration: '45 min',
    photo: 'imaging', price: 'from $160', nextSlot: 'Mon–Fri · same-day',
    hook: 'The story behind the exam room finding, read the same hour.',
    blurb: 'Digital X-ray and point-of-care ultrasound for chest, abdomen, orthopaedics, pregnancy and foreign-body questions.',
    steps: [
      'Sedation choice: awake, distraction or brief sedation',
      'Two-view radiographs or focused ultrasound',
      'Images reviewed with a radiologist and the vet',
      'Findings explained on the screen to the owner',
      'Report and images sent to your regular vet',
    ],
    monitoring: 'Radiation badge, positioning and temperature',
    followUp: 'Same-day written imaging note',
  },
  {
    code: 'CV-408', title: 'In-House Laboratory & Cytology', species: 'Diagnostics', setting: 'Lab', duration: '30 min',
    photo: 'labMicroscope', price: 'from $70', nextSlot: 'Daily · 25-min result',
    hook: 'Blood, urine, ear swab or lump — an answer before you leave.',
    blurb: 'CBC, chemistry, electrolytes, urinalysis, faecal float and fine-needle cytology run on site with a 25-minute turnaround.',
    steps: [
      'Sample collected with the least stress possible',
      'CBC, chemistry and electrolytes on the analyser',
      'Urine, faecal or ear cytology to the microscope',
      'Vet interprets and compares with last results',
      'Results printout and a copy for your records',
    ],
    monitoring: 'Sample quality, calibration and turnaround',
    followUp: 'Results call and portal upload',
  },
  {
    code: 'CV-412', title: 'ECG, Blood Pressure & Pre-Anaesthetic Review', species: 'Diagnostics', setting: 'Lab', duration: '30 min',
    photo: 'monitorRoom', price: 'from $85', nextSlot: 'Fri · 09:00–15:00',
    hook: 'Before any anaesthetic, we listen with a machine as well as a stethoscope.',
    blurb: 'Six-lead ECG, Doppler blood pressure and pre-anaesthetic screening for senior pets and any patient facing sedation.',
    steps: [
      'Rest in a quiet room for ten minutes',
      'Doppler blood pressure on forelimb or tail',
      'Six-lead ECG strip recorded and measured',
      'Vet review with the anaesthesia plan',
      'Clear letter to your vet or surgeon',
    ],
    monitoring: 'Rhythm strip, pressure trend and pulse quality',
    followUp: 'Cardiac or anaesthesia letter same day',
  },
];

export const SPECIES_TABS = ['Canine', 'Feline', 'Exotics', 'Diagnostics'];
export const SETTING_OPTIONS = ['All settings', 'Consult', 'Day procedure', 'Surgery', 'Imaging', 'Lab'];

/* --------------------------------------------------------------------------
   Triage & Dosage Lab
   -------------------------------------------------------------------------- */

export const SPECIES = [
  {
    key: 'dog', label: 'Dog', typical: 12, min: 0.5, max: 90, step: 0.1, weightDefault: 12,
    hrLow: 60, hrHigh: 140, hrDefault: 96, bloodMlKg: 80, maintenanceMlKg: 55,
    note: 'Small breeds sit near the top of the range; giant breeds lower.',
  },
  {
    key: 'cat', label: 'Cat', typical: 4.2, min: 0.4, max: 12, step: 0.1, weightDefault: 4.2,
    hrLow: 140, hrHigh: 220, hrDefault: 168, bloodMlKg: 65, maintenanceMlKg: 50,
    note: 'Cats in the clinic often read high — compare with a quiet re-check.',
  },
  {
    key: 'rabbit', label: 'Rabbit', typical: 1.8, min: 0.4, max: 6, step: 0.05, weightDefault: 1.8,
    hrLow: 180, hrHigh: 300, hrDefault: 230, bloodMlKg: 65, maintenanceMlKg: 60,
    note: 'Prey species: handle at floor level and keep a hide box near.',
  },
  {
    key: 'ferret', label: 'Ferret', typical: 1.0, min: 0.4, max: 2.5, step: 0.05, weightDefault: 1.0,
    hrLow: 180, hrHigh: 260, hrDefault: 215, bloodMlKg: 70, maintenanceMlKg: 60,
    note: 'Weigh every visit — ferrets lose condition quickly when unwell.',
  },
  {
    key: 'guinea', label: 'Guinea Pig', typical: 0.9, min: 0.3, max: 1.8, step: 0.05, weightDefault: 0.9,
    hrLow: 230, hrHigh: 310, hrDefault: 265, bloodMlKg: 70, maintenanceMlKg: 60,
    note: 'Check teeth and vitamin C intake at every visit.',
  },
];

export const HYDRATION = [
  { key: 'normal', label: 'Normal', pct: 0, hint: 'Skin snaps back instantly · moist gums', score: 0 },
  { key: 'mild', label: 'Mild · ≤5%', pct: 5, hint: 'Slight skin tent · gums tacky', score: 16 },
  { key: 'moderate', label: 'Moderate · 6–8%', pct: 8, hint: 'Tent persists · eyes slightly sunken', score: 26 },
  { key: 'severe', label: 'Severe · ≥9%', pct: 10, hint: 'Tent stands · cold extremities', score: 36 },
];

export const TRIAGE_BANDS = [
  { key: 'green', max: 19, label: 'Stable', action: 'Routine slot — book within 48 hours', color: '#10B981' },
  { key: 'yellow', max: 39, label: 'Monitor', action: 'Same-day review — call the clinic today', color: '#FACC15' },
  { key: 'orange', max: 64, label: 'Urgent', action: 'Be seen within 2 hours — call ahead', color: '#F97316' },
  { key: 'red', max: 100, label: 'Emergency', action: 'Call the triage line now — do not feed', color: '#F43F5E' },
];

export const DRUGS = [
  {
    key: 'meloxicam', name: 'Meloxicam', mgkg: 0.2, conc: 5, unit: 'mg/mL', cls: 'NSAID · pain & inflammation',
    note: 'Give with food. Never combine with another NSAID or a steroid.',
    caution: { cat: 'Cats: 0.1 mg/kg single dose only — confirm with the vet before repeating.' },
  },
  {
    key: 'enrofloxacin', name: 'Enrofloxacin', mgkg: 5, conc: 50, unit: 'mg/mL', cls: 'Antibiotic · fluoroquinolone',
    note: 'Dogs in this demo; cats need a different class or specialist dosing.',
    caution: { cat: 'Cats: fluoroquinolones can hurt the retina at high doses — ask the vet.' },
  },
  {
    key: 'maropitant', name: 'Maropitant (Cerenia)', mgkg: 1, conc: 10, unit: 'mg/mL', cls: 'Antiemetic',
    note: 'Once daily; useful for vomiting and car travel.',
    caution: {},
  },
  {
    key: 'diphenhydramine', name: 'Diphenhydramine', mgkg: 2, conc: 50, unit: 'mg/mL', cls: 'Antihistamine',
    note: 'Mild allergic reactions only — anaphylaxis is an emergency.',
    caution: {},
  },
  {
    key: 'metronidazole', name: 'Metronidazole', mgkg: 15, conc: 50, unit: 'mg/mL', cls: 'Antibiotic · anaerobic',
    note: 'Usually 5–7 days; bitter — follow with a little water.',
    caution: {},
  },
  {
    key: 'fenbendazole', name: 'Fenbendazole', mgkg: 50, conc: 100, unit: 'mg/mL', cls: 'Anthelmintic',
    note: 'Repeat daily for 3–5 days depending on the parasite.',
    caution: {},
  },
];

export const LIGHT_PRESETS = [
  { key: 'forest', label: 'Forest studio' },
  { key: 'daylight', label: 'Daylight' },
  { key: 'lamp', label: 'Overnight lamp' },
  { key: 'theatre', label: 'Surgical theatre' },
];

/* --------------------------------------------------------------------------
   Visit page — booking rules and FAQs
   -------------------------------------------------------------------------- */

export const VISIT_REASONS = [
  'Wellness exam / annual check',
  'Vaccination or parasite plan',
  'Dental or bad breath',
  'Limping or orthopaedic',
  'Vomiting or diarrhoea',
  'Skin, ear or itch',
  'Exotic pet consult',
  'Imaging or lab work',
  'Something else',
];

export const VISIT_SPECIES = ['Dog', 'Cat', 'Rabbit', 'Ferret', 'Guinea Pig', 'Bird', 'Reptile'];

export const VISIT_SLOTS = [
  { value: '09:00', label: '09:00 — Morning consult' },
  { value: '10:30', label: '10:30 — Morning consult' },
  { value: '13:00', label: '13:00 — Early afternoon' },
  { value: '15:30', label: '15:30 — Afternoon' },
  { value: '17:00', label: '17:00 — Late consult' },
];

export const CLOSED_DATES = ['2026-12-25', '2026-12-26', '2027-01-01', '2027-04-15'];

export const FAQS = [
  {
    q: 'What if my pet is in pain right now?',
    a: 'Call the triage line on (503) 555-0199 — it is answered around the clock. Pale or white gums, laboured breathing, a bloated abdomen, straining to urinate, repeated vomiting, collapse or a first seizure are true emergencies: call ahead and come straight in. Do not give human painkillers to a pet.',
  },
  {
    q: 'Do you treat rabbits, birds and reptiles?',
    a: 'Yes. Dr. Chen has twelve years of exotic-species practice and keeps three afternoon consult slots each Tuesday for rabbits, guinea pigs, ferrets, companion birds and reptiles. Prey species are examined in a quiet room with a hide box, and every drug is weight-titrated on a gram scale.',
  },
  {
    q: 'How should I prepare for a first visit?',
    a: 'Bring any vaccine records and medicine packets, a list of what your pet eats, and a favourite treat. Cats travel best in a carrier with a towel over it; keep dogs on a short lead and let us know before the appointment if your dog is nervous or reactive.',
  },
  {
    q: 'Can I stay with my pet during the exam?',
    a: 'Yes — most pets are calmer with their person in the room, and you are welcome to stay for the exam and the plan. During sterile surgery and imaging you will wait in the lounge and we will call you the moment your pet is awake.',
  },
  {
    q: 'Do you give a written estimate before treatment?',
    a: 'Always. Every procedure — from a dental to a fracture repair — gets a line-item written estimate before work begins. If the plan has to change mid-case, we call you with the difference and wait for your yes.',
  },
  {
    q: 'Do you offer payment plans or insurance billing?',
    a: 'We take a 25% deposit on surgery and can spread the balance over three instalments through our payment partner. We bill pet insurers directly where your policy allows, and every visit comes with an itemised receipt you can claim against.',
  },
];
