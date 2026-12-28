// A 1-D teaching model for the Exoplanet Transit & Habitable-Zone Lab.
// Every number shown in the lab is computed here from three inputs: star mass
// (M in solar masses), orbital period (P in days) and atmospheric composition.
//
//   L  = M^3.5                    main-sequence mass–luminosity relation
//   R* = M^0.8  R_sun             main-sequence mass–radius relation
//   T* = 5772 K * M^0.475         blackbody temperature from L and R*
//   a  = [ M * (P / 365.25)^2 ]^(1/3)   Kepler's third law, in AU
//   HZ edges scale as sqrt(L) from Kopparapu et al. (2013) solar values
//     conservative 0.95–1.67 AU · optimistic 0.75–1.77 AU
//   Teq = T* * sqrt(R* / (2 a)) * (1 - A)^0.25   (R* in AU, bond albedo A)
//   Tsurf = Teq + greenhouse offset of the chosen air (toy 1-layer estimate)
//   Transit depth  = (R_p / R*)^2  for a fixed 1.0 R_earth world (ppm)
//   Transit length = (P / pi) * asin( R* (1 + k) / a )   (central transit, e = 0)
//   Orbital speed  = 29.78 km/s * sqrt(M / a)

export const LIMITS = {
  massMin: 0.4,
  massMax: 1.4,
  massStep: 0.01,
  periodMin: 10,
  periodMax: 400,
  periodStep: 1,
}

export const ATMOS = [
  {
    id: 'terran',
    label: 'N2–O2–H2O',
    name: 'Terran air',
    albedo: 0.3,
    greenhouse: 33,
    biosig: 86,
    bands: ['O2 0.76 µm', 'H2O 1.4 µm', 'CO2 4.3 µm', 'O3 9.6 µm'],
    blurb: 'Nitrogen–oxygen air with water vapour and an ozone shield.',
  },
  {
    id: 'co2',
    label: 'CO2–N2',
    name: 'Thin CO2',
    albedo: 0.22,
    greenhouse: 6,
    biosig: 24,
    bands: ['CO2 2.0 µm', 'CO2 4.3 µm', 'CO 4.7 µm'],
    blurb: 'A thin carbon-dioxide sky like an early Mars.',
  },
  {
    id: 'h2he',
    label: 'H2–He',
    name: 'Haze-rich H2',
    albedo: 0.44,
    greenhouse: 110,
    biosig: 4,
    bands: ['H2 1.1 µm', 'CH4 1.6 µm', 'NH3 2.0 µm'],
    blurb: 'A puffed hydrogen–helium envelope wrapped in haze.',
  },
  {
    id: 'methane',
    label: 'CH4–N2',
    name: 'Organic haze',
    albedo: 0.2,
    greenhouse: 42,
    biosig: 38,
    bands: ['CH4 1.7 µm', 'CH4 3.3 µm', 'C2H6 3.5 µm'],
    blurb: 'A nitrogen sky with methane and an orange organic haze.',
  },
]

export const LIGHTS = [
  { id: 'high', label: 'High key · Noon', note: 'Even, bright, cyan-white' },
  { id: 'split', label: 'Split light · Terminator', note: 'Day side against night side' },
  { id: 'dusk', label: 'Rim light · Dusk', note: 'Coral rim on a cooling world' },
  { id: 'char', label: 'Chiaroscuro · Eclipse', note: 'Near-black, high contrast' },
]

export const SCENARIOS = [
  { id: 'earth', label: 'Earth twin', mass: 1.0, period: 365, atmo: 'terran' },
  { id: 'kepler', label: 'Kepler-186f-like', mass: 0.48, period: 130, atmo: 'co2' },
  { id: 'neptune', label: 'Hot Neptune', mass: 1.1, period: 14, atmo: 'h2he' },
  { id: 'titan', label: 'Titan analog', mass: 0.85, period: 210, atmo: 'methane' },
]

export const ATMO_BY_ID = Object.fromEntries(ATMOS.map((a) => [a.id, a]))

const R_SUN_IN_R_EARTH = 109.2
const R_SUN_IN_AU = 0.00465047
const PLANET_RADIUS_EARTH = 1.0

export function worldModel({ mass, period, atmo }) {
  const M = Math.max(LIMITS.massMin, Math.min(LIMITS.massMax, Number(mass)))
  const P = Math.max(LIMITS.periodMin, Math.min(LIMITS.periodMax, Number(period)))
  const air = ATMO_BY_ID[atmo] || ATMOS[0]
  const A = air.albedo

  const L = Math.pow(M, 3.5)
  const Rs = Math.pow(M, 0.8) // solar radii
  const Tstar = 5772 * Math.pow(M, 0.475)

  const a = Math.cbrt(M * Math.pow(P / 365.25, 2)) // AU
  const hzInC = 0.95 * Math.sqrt(L)
  const hzOutC = 1.67 * Math.sqrt(L)
  const hzInO = 0.75 * Math.sqrt(L)
  const hzOutO = 1.77 * Math.sqrt(L)

  const Teq = Tstar * Math.sqrt((Rs * R_SUN_IN_AU) / (2 * a)) * Math.pow(1 - A, 0.25)
  const Tsurf = Teq + air.greenhouse
  const TsurfC = Tsurf - 273.15

  const k = PLANET_RADIUS_EARTH / (R_SUN_IN_R_EARTH * Rs)
  const depthPpm = k * k * 1e6

  const durHours = ((P * 24) / Math.PI) * Math.asin(Math.min(1, (Rs * R_SUN_IN_AU * (1 + k)) / a))
  const vOrb = 29.78 * Math.sqrt(M / a)

  let zone
  let zoneKey
  if (a < hzInO) {
    zone = 'Too hot — inside the optimistic inner edge'
    zoneKey = 'hot'
  } else if (a < hzInC) {
    zone = 'Optimistic habitable zone — hot edge'
    zoneKey = 'opt-hot'
  } else if (a <= hzOutC) {
    zone = 'Conservative habitable zone'
    zoneKey = 'cons'
  } else if (a <= hzOutO) {
    zone = 'Optimistic habitable zone — cold edge'
    zoneKey = 'opt-cold'
  } else {
    zone = 'Too cold — beyond the outer edge'
    zoneKey = 'cold'
  }

  const tFactor = Tsurf >= 273 && Tsurf <= 315 ? 1 : Tsurf >= 245 && Tsurf <= 340 ? 0.55 : 0.15
  const hzFactor = zoneKey === 'cons' ? 1 : zoneKey === 'opt-hot' || zoneKey === 'opt-cold' ? 0.7 : 0.35
  const bio = Math.round(air.biosig * tFactor * hzFactor)
  const bioLabel = bio >= 65 ? 'Promising' : bio >= 40 ? 'Marginal' : bio >= 18 ? 'Weak' : 'Unlikely'

  return {
    M,
    P,
    air,
    L,
    Rs,
    Tstar,
    a,
    hzInC,
    hzOutC,
    hzInO,
    hzOutO,
    Teq,
    Tsurf,
    TsurfC,
    depthPpm,
    durHours,
    vOrb,
    zone,
    zoneKey,
    bio,
    bioLabel,
  }
}

export function fmt(n, dec = 2) {
  return Number(n).toFixed(dec)
}
