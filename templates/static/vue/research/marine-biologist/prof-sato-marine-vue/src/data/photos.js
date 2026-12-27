// Every photograph is a real, free-licence Pexels photo, pinned with &fm=jpg so
// Chromium never receives an AVIF that headless rendering may fail to paint.
const px = (id, w) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`

export const PHOTOS = {
  // L1 hero — sunlit coral reef with sunbeams above (Francesco Ungaro, Pexels 7082811)
  heroReef: px(7082811, 1920),
  // Voronoi compare — the same reef frame at 1600 px (healthy / bleached grade)
  compareReef: px(7082811, 1600),
  // Chair's note plate — scuba diver above a coral reef in light rays (HUAHIN PILOT LAND, 30620493)
  chairPlate: px(30620493, 1200),
  // Closing CTA — diver and coral reef in turquoise light (Francisco Davids, 10519044)
  ctaDiver: px(10519044, 1800),
  // Field Courses hero — coral reef plateau under a ceiling of sunbeams (Francesco Ungaro, 18229779)
  coursesHero: px(18229779, 1600),
  // Reef Lab notebook aside — kelp forest in clear water (Midnight Sky, 39109558)
  kelpPlate: px(39109558, 900),
  // Vessel hero — white research vessel on open water (Arthur FlyingPenguin Guillemot, 6742568)
  vesselHero: px(6742568, 1800),
  // Vessel deck — scientists working on a research vessel (Cecilia Ravalli, 13384294)
  vesselDeck: px(13384294, 1200),
}

export const PHOTO_IDS = {
  heroReef: 7082811,
  compareReef: 7082811,
  chairPlate: 30620493,
  ctaDiver: 10519044,
  coursesHero: 18229779,
  kelpPlate: 39109558,
  vesselHero: 6742568,
  vesselDeck: 13384294,
}

// The rembg cut-out source (not requested at runtime; the transparent WebP is local).
export const CUTOUT_SOURCE_ID = 14436285
