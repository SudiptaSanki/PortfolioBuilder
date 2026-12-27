// Every photograph is a real, free-licence Pexels photo, pinned with &fm=jpg so
// Chromium never receives an AVIF that headless rendering may fail to paint.
const px = (id, w) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`

export const PHOTOS = {
  // L1 hero: archive stacks and rolling ladder, Old Library Court mood
  heroLibrary: px(38796476, 1600),
  // Manuscript-vs-print comparator: handwritten red-ink letter / printed book page
  manuscript: px(7333503, 1200),
  printPage: px(954198, 1400),
  // The Chair's note plate: candle, old books, magnifier
  chairPlate: px(16827795, 1000),
  // Plates: tea & books, quill & commonplace book, seminar discussion
  plateTea: px(8549590, 900),
  plateManuscript: px(6207365, 900),
  plateSeminar: px(8199134, 1400),
  // Scansion Lab reading-room lighting preview: open antique book in low light
  readingRoom: px(11388027, 1200),
  // Closing CTA: abandoned wooden lecture theatre
  ctaHall: px(19253501, 1600),
  // Office hours plate: professor in conversation with students
  officePlate: px(8199142, 1000),
  // Seminars header plate: glasses on a stack of books
  seminarBooks: px(6618014, 900),
}

export const PHOTO_IDS = {
  heroLibrary: 38796476,
  manuscript: 7333503,
  printPage: 954198,
  chairPlate: 16827795,
  plateTea: 8549590,
  plateManuscript: 6207365,
  plateSeminar: 8199134,
  readingRoom: 11388027,
  ctaHall: 19253501,
  officePlate: 8199142,
  seminarBooks: 6618014,
}

// The rembg cut-out source (not requested at runtime; cut-out is local WebP).
export const CUTOUT_SOURCE_ID = 102100
