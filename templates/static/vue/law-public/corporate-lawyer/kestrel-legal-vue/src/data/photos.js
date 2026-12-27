// Every photograph is a real, free-licence Pexels photo, pinned with &fm=jpg so
// Chromium never receives an AVIF that headless rendering may fail to paint.
const px = (id, w) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`

export const PHOTOS = {
  // L1 hero: the grand historic library hall (Biblioteca Antica di Praglia) — symmetrical
  // so a centred glass monolith can float over the long reading table.
  heroLibrary: px(13979361, 1800),
  // Voronoi compare, left: developers working on an open code board (open licence).
  compareOpen: px(7988747, 1200),
  // Voronoi compare, right: a typed contract sheet in a vintage typewriter (exclusive grant).
  compareExclusive: px(12244843, 1200),
  // The chambers note plate: the ornate painted-ceiling study (Abbotsford House).
  chamberPlate: px(31488463, 1200),
  // Closing CTA band: tall gothic library windows over bookshelves.
  ctaHall: px(37340932, 1600),
  // Bench register thumbnails.
  benchCopyright: px(4015751, 800),
  benchPatent: px(12738910, 800),
  benchMedia: px(15920138, 800),
  benchAI: px(37730211, 800),
  // Royalty Lab header plate: a contract being signed with a fountain pen on a wooden desk.
  labPlate: px(39148380, 1200),
  // Precedents header plate: a patent drawing for a camera beside the lens it describes.
  precedentsPlate: px(4172287, 1200),
  // Consult header plate: counsel in conversation with clients.
  consultPlate: px(7876149, 1200),
  // Consult detail plate: leather-bound law reports on a shelf.
  consultDetail: px(3927126, 800),
}

export const PHOTO_IDS = {
  heroLibrary: 13979361,
  compareOpen: 7988747,
  compareExclusive: 12244843,
  chamberPlate: 31488463,
  ctaHall: 37340932,
  benchCopyright: 4015751,
  benchPatent: 12738910,
  benchMedia: 15920138,
  benchAI: 37730211,
  labPlate: 39148380,
  precedentsPlate: 4172287,
  consultPlate: 7876149,
  consultDetail: 3927126,
}

// The rembg cut-out source: an ornate brass balance scale on a lawyer's table.
// Not requested at runtime — the transparent WebP ships inside the bundle.
export const CUTOUT_SOURCE_ID = 6077961
