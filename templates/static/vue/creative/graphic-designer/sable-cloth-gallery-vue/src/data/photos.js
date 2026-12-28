// Every photograph on the site is a real, free-licence Pexels photo, pinned with
// &fm=jpg so Chromium never receives an AVIF that headless rendering may fail to
// paint. Nothing is hot-linked from a private or copyrighted source; the one
// derived asset (the vintage press cut-out) was background-removed locally with
// rembg (isnet-general-use) from Pexels photo 6620985 and ships inside the bundle.
export const px = (id, w = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`

export const PX = {
  // hero backdrop: printmaker at an etching press in a colourful workshop (Anna Shvets)
  heroStudio: 5642074,
  // studio page plates
  craftsmanScreen: 3966277, // Andrea Piacquadio — screen-printing table
  dyeingColorful: 33298388, // Quang Nguyen Vinh — dyeing fibres in a workshop
  printingAcapulco: 40760472, // Felicia Navarrete — printer at a manual press
  batikWorkshop: 41345602, // Dwi Setyo — batik workshop with young artisans
  complexPress: 6620985, // Antoni Shkraba — vintage press on a white studio floor (also the cut-out source)
  // closing band
  closingStudio: 9313700, // Thoranin Duangsin — printmaker pulling a large sheet from the press
}

// Edition / barrel / studio image URLs resolved at the sizes each context needs.
export function photoFor(id, w = 900) {
  return px(id, w)
}

export const HERO = {
  bg: px(PX.heroStudio, 1600),
  bgAlt:
    'A printmaker in a paint-marked jumper working the wheel of an etching press in a studio lined with inks and paper',
}

export const STUDIO_PLATES = [
  {
    id: PX.craftsmanScreen,
    url: px(PX.craftsmanScreen, 1000),
    alt: 'A printmaker leaning over a lit silkscreen table in a working studio',
    caption: 'Screen table, north window',
  },
  {
    id: PX.dyeingColorful,
    url: px(PX.dyeingColorful, 1000),
    alt: 'A dyer lifting fibres out of a steaming pot in front of hanging skeins of dyed wool',
    caption: 'Dye vat, back room',
  },
  {
    id: PX.complexPress,
    url: px(PX.complexPress, 1000),
    alt: 'A black cast-iron platen press standing on a pale studio floor beside a yellow poster',
    caption: 'The 1954 platen, after cleaning',
  },
  {
    id: PX.batikWorkshop,
    url: px(PX.batikWorkshop, 1000),
    alt: 'Artisans block-printing cloth by hand around a low wooden table',
    caption: 'Block day, four hands on one repeat',
  },
]

export const CREDITS = [
  { id: 5642074, by: 'Anna Shvets', use: 'Hero studio backdrop' },
  { id: 6620985, by: 'Antoni Shkraba', use: 'Vintage press cut-out source + studio plate' },
  { id: 6620992, by: 'Antoni Shkraba', use: 'Edition 03 — Roller Study No. 4' },
  { id: 34117503, by: 'Orhan Baysal', use: 'Edition 01 — Tidal Ledger' },
  { id: 31092838, by: 'Sury Onaly', use: 'Edition 02 — Violet Press' },
  { id: 40335735, by: 'Jan van der Wolf', use: 'Edition 04 — Loom Rainbow' },
  { id: 37619027, by: 'Muhammad Khawar Nazir', use: 'Edition 05 — Acid Marigold' },
  { id: 34161635, by: 'Daniel Lee', use: 'Edition 06 — Batik Index' },
  { id: 34112721, by: 'Mustazir Likhon', use: 'Edition 07 — Block Tray' },
  { id: 34028382, by: 'Fran Zaina', use: 'Edition 08 — Wall of Pulls' },
  { id: 37406186, by: 'Artem Korolev', use: 'Edition 09 — Type Case' },
  { id: 9313700, by: 'Thoranin Duangsin', use: 'Edition 10 — Pulling the Sheet + closing band' },
  { id: 28460324, by: 'Beatriz Vilaça', use: 'Edition 11 — Night Bolt' },
  { id: 6735362, by: 'Inga Seliverstova', use: 'Edition 12 — Bench Flatfile' },
  { id: 3966277, by: 'Andrea Piacquadio', use: 'Studio plate' },
  { id: 33298388, by: 'Quang Nguyen Vinh', use: 'Studio plate' },
  { id: 41345602, by: 'Dwi Setyo', use: 'Studio plate' },
]
