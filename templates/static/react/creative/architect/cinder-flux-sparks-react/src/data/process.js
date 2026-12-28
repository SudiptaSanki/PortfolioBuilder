import castImg from '../assets/process-cast.jpg';
import weldImg from '../assets/process-weld.jpg';
import finishImg from '../assets/process-finish.jpg';

// Three bands of the horizontal accordion: Cast, Weld, Finish.
export const PROCESS = [
  {
    id: 'cast',
    title: 'Cast',
    tagline: 'Metal arrives as ingots and leaves the foundry in a mould.',
    image: castImg,
    alt: 'A foundry worker in a striped shirt pouring bright molten metal from a crucible into a small mould on the shop floor.',
    body:
      'We cast in silicon and manganese bronze, plus aluminium for large structural pieces. Wax patterns are cut and modelled in-house, dipped in ceramic shell, and poured on Thursday mornings. Every pour is logged, and every casting is checked at the gates before it goes to the bench.',
    facts: [
      ['Alloys', 'Silicon bronze, manganese bronze, cast aluminium'],
      ['Methods', 'Investment, sand, centrifugal'],
      ['Largest pour to date', '310 kg'],
    ],
  },
  {
    id: 'weld',
    title: 'Weld',
    tagline: 'The steel shop is where the drawing meets gravity.',
    image: weldImg,
    alt: 'A welder in a plaid shirt grinding a steel frame in a dark workshop with sparks trailing to the floor.',
    body:
      'Corten, mild and stainless steel are cut on a CNC plasma table and fitted up on jigs we build per project. TIG on anything visible, MIG on hidden frames. Weld seams are left proud when the design calls for it, and ground flush when it does not.',
    facts: [
      ['Processes', 'TIG, MIG, plasma cutting'],
      ['Shop capacity', '9 m bays, 5 t overhead crane'],
      ['Certification', 'AWS D1.1 structural welding'],
    ],
  },
  {
    id: 'finish',
    title: 'Finish',
    tagline: 'Surface is the last thirty percent, and the part people touch.',
    image: finishImg,
    alt: 'Close-up of a woven bronze surface with dark patina and warm highlights in a regular grid.',
    body:
      'We run a patina room with hot and cold chemical baths, then seal with microcrystalline wax or two-part clear. Mechanical finishes range from 60 grit satin to mirror polish. Outdoor pieces are weathered and sealed on site after a full rainy season.',
    facts: [
      ['Patina', 'Hot brown, verdigris, fumed, blackened'],
      ['Sealers', 'Wax, lacquer, two-part clear'],
      ['Turnaround', '2 to 6 weeks per piece'],
    ],
  },
];
