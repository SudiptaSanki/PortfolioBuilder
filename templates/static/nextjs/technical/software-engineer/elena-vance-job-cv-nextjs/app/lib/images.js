/* Elena Vance — Job & CV Portfolio · verified Pexels image credits & alt text.
   Only the four case-study field plates and the recruiter contact aside are shipped.
   All photos are Pexels (free license), pinned with &fm=jpg when fetched, then inlined
   once in app/styles/assets.css as data URIs — zero runtime image CDN requests. */
export const IMAGE_CREDITS = [
  {
    key: 'cs1',
    pexels_id: 37605913,
    photographer: 'panumas nikhomkhai',
    alt: 'Close-up of a blue server rack with status LEDs',
    w: 800,
    h: 534,
    bytes: 56032,
  },
  {
    key: 'cs2',
    pexels_id: 5050305,
    photographer: 'Brett Sayles',
    alt: 'Rack-mounted network switches with green link lights',
    w: 800,
    h: 532,
    bytes: 51991,
  },
  {
    key: 'cs3',
    pexels_id: 37730212,
    photographer: 'panumas nikhomkhai',
    alt: 'Dark server rack fronts with green status lights',
    w: 800,
    h: 532,
    bytes: 33617,
  },
  {
    key: 'cs4',
    pexels_id: 17489150,
    photographer: 'panumas nikhomkhai',
    alt: 'Blue-lit rack hardware glowing in a dark hall',
    w: 800,
    h: 532,
    bytes: 56449,
  },
  {
    key: 'contact',
    pexels_id: 5473298,
    photographer: 'cottonbro studio',
    alt: 'Engineer working at a multi-screen workstation in a dark office',
    w: 800,
    h: 533,
    bytes: 29236,
  },
];

export const IMAGE_ALT = Object.fromEntries(IMAGE_CREDITS.map((m) => [m.key, m.alt]));
