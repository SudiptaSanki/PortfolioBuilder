// Every photograph is a real, free-licence Pexels photo, pinned with &fm=jpg so
// Chromium never receives an AVIF that headless rendering may fail to paint.
// All eight URLs were verified HTTP 200 (image/jpeg) before they were wired in.
const px = (id, w) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`

export const PHOTOS = {
  // L1 hero — large radio telescope against the deep-blue twilight sky (Alejandro De Roa, Pexels 30226726)
  heroDish: px(30226726, 1920),
  // Voronoi compare — NGC 7023 Iris Nebula astrophotograph, graded optical vs infrared (Daniel Cid, Pexels 17505897)
  compareNebula: px(17505897, 1600),
  // Chair's note plate — researcher with a flask at the wet bench (R F, Pexels 3825434)
  chairLab: px(3825434, 1400),
  // Seminars hero — star trails over the Atacama Desert at night (Marek Piwnicki, Pexels 29719492)
  coursesHero: px(29719492, 1800),
  // Transit Lab notebook aside — nebula and stars in deep space (David Kopacz, Pexels 4994763)
  labPlate: px(4994763, 1200),
  // Office hours hero — telescope inside a red-lit observatory at night (Earth Photart, Pexels 32414830)
  officeHero: px(32414830, 1400),
  // Closing CTA — observatory dome silhouette under a starry night sky (Gabriel Mihalcea, Pexels 12290473)
  closingSil: px(12290473, 1800),
  // Seminars notes plate — lecture hall with students taking notes (Yan Krukau, Pexels 8197505)
  seminarRoom: px(8197505, 1400),
}

export const PHOTO_IDS = {
  heroDish: 30226726,
  compareNebula: 17505897,
  chairLab: 3825434,
  coursesHero: 29719492,
  labPlate: 4994763,
  officeHero: 32414830,
  closingSil: 12290473,
  seminarRoom: 8197505,
}

// The rembg cut-out source (not requested at runtime; the transparent WebP is local).
export const CUTOUT_SOURCE_ID = 9541537
