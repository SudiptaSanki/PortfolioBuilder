/* Kanso Living — solar geometry for the Komaba pavilion study.
   Shared by the HUD (slider, arc, readouts) and the Three.js stage (lights, sky, interiors).
   Slider domain: 06:00 → 22:00. Solar noon 13:00, sunset 19:00. */

export const SUN_START = 6;
export const SUN_END = 22;
export const SOLAR_NOON = 13;
export const SUNSET = 19;

const DEG = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (a, b, x) => {
  const k = clamp((x - a) / (b - a), 0, 1);
  return k * k * (3 - 2 * k);
};

function hexRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
function mixRgb(a, b, k) {
  return [Math.round(lerp(a[0], b[0], k)), Math.round(lerp(a[1], b[1], k)), Math.round(lerp(a[2], b[2], k))];
}
function rgbHex(rgb) {
  return (rgb[0] << 16) | (rgb[1] << 8) | rgb[2];
}
export function rgbCss(rgb) {
  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

const KEYS = [
  {
    t: 6.0, skyTop: '#0a1422', skyHorizon: '#c2612a', skyGround: '#1a1310',
    hemiSky: '#5f7696', hemiGround: '#241a14', hemiInt: 0.62,
    sunColor: '#ff9448', sunInt: 1.9, fog: '#241c1c', exposure: 1.0,
    interior: 0.78, glow: 0.95, night: 0.22, env: 0.35,
  },
  {
    t: 7.6, skyTop: '#0c1a29', skyHorizon: '#8d9aa4', skyGround: '#141518',
    hemiSky: '#8ea6bd', hemiGround: '#24211d', hemiInt: 0.85,
    sunColor: '#ffd3a4', sunInt: 2.9, fog: '#1d232a', exposure: 1.05,
    interior: 0.18, glow: 0.4, night: 0.0, env: 0.45,
  },
  {
    t: 13.0, skyTop: '#0d2134', skyHorizon: '#a8bece', skyGround: '#15171a',
    hemiSky: '#a7c0d6', hemiGround: '#2a2824', hemiInt: 1.1,
    sunColor: '#fff4e4', sunInt: 3.7, fog: '#23303b', exposure: 1.08,
    interior: 0.0, glow: 0.18, night: 0.0, env: 0.55,
  },
  {
    t: 16.5, skyTop: '#0e2030', skyHorizon: '#baa583', skyGround: '#15161a',
    hemiSky: '#98a8b8', hemiGround: '#2a231b', hemiInt: 0.92,
    sunColor: '#ffd49c', sunInt: 3.2, fog: '#262b2e', exposure: 1.04,
    interior: 0.14, glow: 0.45, night: 0.02, env: 0.5,
  },
  {
    t: 18.5, skyTop: '#1a1320', skyHorizon: '#e07a20', skyGround: '#1c1410',
    hemiSky: '#8a6052', hemiGround: '#2c1d12', hemiInt: 0.76,
    sunColor: '#ff8c2e', sunInt: 3.15, fog: '#3a261b', exposure: 1.02,
    interior: 0.84, glow: 1.0, night: 0.28, env: 0.38,
  },
  {
    t: 19.4, skyTop: '#080b14', skyHorizon: '#2a2c3c', skyGround: '#0d0e12',
    hemiSky: '#3d4c63', hemiGround: '#121216', hemiInt: 0.5,
    sunColor: '#9db4d6', sunInt: 0.5, fog: '#121624', exposure: 0.95,
    interior: 1.0, glow: 0.12, night: 0.85, env: 0.22,
  },
  {
    t: 22.0, skyTop: '#05080e', skyHorizon: '#111a28', skyGround: '#0a0c10',
    hemiSky: '#2a3a52', hemiGround: '#0e1014', hemiInt: 0.42,
    sunColor: '#8fa8cf', sunInt: 0.55, fog: '#0b111b', exposure: 0.92,
    interior: 1.0, glow: 0.05, night: 1.0, env: 0.2,
  },
];

/* Raw sun / moon geometry (no colour) for a clock hour in [6, 22]. */
export function sunState(t) {
  const tt = clamp(t, SUN_START, SUN_END);
  const day = tt <= SUNSET;
  let elevDeg;
  let azDeg;
  if (tt <= SOLAR_NOON) {
    const u = clamp((tt - SUN_START) / (SOLAR_NOON - SUN_START), 0, 1);
    elevDeg = 62 * Math.sin(u * Math.PI / 2);
    azDeg = lerp(58, 0, u);
  } else {
    const u = clamp((tt - SOLAR_NOON) / (SUNSET - SOLAR_NOON), 0, 1);
    elevDeg = 62 * Math.cos(u * Math.PI / 2);
    azDeg = lerp(0, -62, u);
  }
  // Moon runs the night shift from 19:00 to 22:00.
  const un = clamp((tt - SUNSET) / (SUN_END - SUNSET), 0, 1);
  const moonElev = 24 + 18 * Math.sin(un * Math.PI * 0.85);
  const moonAz = lerp(-38, -8, un);
  const el = elevDeg * DEG;
  const az = azDeg * DEG;
  const sunDir = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)];
  // Directional-light direction: clamp the sun a few degrees above the horizon so
  // shadow maps stay well-conditioned through golden hour.
  const lel = Math.max(elevDeg, 2.5) * DEG;
  const sunLightDir = [Math.sin(az) * Math.cos(lel), Math.sin(lel), Math.cos(az) * Math.cos(lel)];
  const mel = moonElev * DEG;
  const maz = moonAz * DEG;
  const moonDir = [Math.sin(maz) * Math.cos(mel), Math.sin(mel), Math.cos(maz) * Math.cos(mel)];
  const dir = day ? sunDir : moonDir;
  const lightDir = day ? sunLightDir : moonDir;
  const night = smooth(18.85, 20.1, tt);
  const daylight = day && elevDeg > 0 ? clamp(elevDeg / 18, 0, 1) : 0;
  return {
    t: tt,
    day,
    elevDeg,
    azDeg,
    dir,
    lightDir,
    sunDir,
    sunLightDir,
    moonDir,
    moonElev,
    moonAz,
    night,
    nightBlend: smooth(18.75, 20.0, tt),
    daylight,
    phase: phaseLabel(tt),
  };
}

/* Interpolated atmosphere + light keyframes (numbers ready for Three.js). */
export function sunEnv(t) {
  const tt = clamp(t, SUN_START, SUN_END);
  let i = 0;
  while (i < KEYS.length - 2 && tt > KEYS[i + 1].t) i += 1;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const k = clamp((tt - a.t) / (b.t - a.t), 0, 1);
  const kk = k * k * (3 - 2 * k);
  const col = (key) => rgbHex(mixRgb(hexRgb(a[key]), hexRgb(b[key]), kk));
  const num = (key) => lerp(a[key], b[key], kk);
  return {
    skyTop: col('skyTop'),
    skyHorizon: col('skyHorizon'),
    skyGround: col('skyGround'),
    hemiSky: col('hemiSky'),
    hemiGround: col('hemiGround'),
    hemiInt: num('hemiInt'),
    sunColor: col('sunColor'),
    sunInt: num('sunInt'),
    fog: col('fog'),
    exposure: num('exposure'),
    interior: num('interior'),
    glow: num('glow'),
    night: num('night'),
    env: num('env'),
  };
}

export function phaseLabel(t) {
  if (t < 7.2) return 'Dawn light';
  if (t < 11.5) return 'Morning';
  if (t < 14) return 'Solar noon';
  if (t < 16.8) return 'Afternoon';
  if (t < 19.25) return 'Golden hour';
  return 'Night';
}

export function formatClock(t) {
  const tt = clamp(t, SUN_START, SUN_END);
  let h = Math.floor(tt + 1e-6);
  let m = Math.round((tt - h) * 60);
  if (m === 60) {
    h += 1;
    m = 0;
  }
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/* CSS sky gradient stops for HUD chips (exterior swatch of current light). */
export function skyCss(t) {
  const e = sunEnv(t);
  const top = rgbCss(hexRgb('#' + e.skyTop.toString(16).padStart(6, '0')));
  const hor = rgbCss(hexRgb('#' + e.skyHorizon.toString(16).padStart(6, '0')));
  return `linear-gradient(180deg, ${top} 0%, ${hor} 100%)`;
}
