/* Vireo Botanicals — the wool archive, drawn as background-less SVG cutouts.
   No raster assets, no card behind the plant: every silhouette is transparent so it
   can sit on frost paper, on emerald, or float over the page. */

const G1 = '#1B5E3E';
const G2 = '#2C8455';
const G3 = '#48A66B';
const G4 = '#7CC48C';
const G5 = '#B7DBBF';
const SAGE = '#A9C4B0';
const SILVER = '#D9E6DC';
const CREAM = '#F1E7CF';
const CORAL = '#FF4D2E';
const CORAL_D = '#D63A20';
const DARK = '#0A261C';
const CHART = '#D9FF33';
const EDGE = 'stroke="#062018" stroke-opacity=".22" stroke-width="1.3" stroke-linejoin="round"';

/* a five-fingered maidenhair leaflet, origin at its stem tip */
const fan = (fill) => `
<path d="M0 0c-15-2-25-12-25-25 0-6 4-10 9-10 5 0 8 3 10 8 0-8 3-13 8-13s8 5 8 13c2-5 5-8 10-8 5 0 9 4 9 10 0 13-10 23-25 25z" fill="${fill}" ${EDGE}/>`;

const ART = {
  staghorn: `
<g ${EDGE}>
  <path d="M60 154c-10-4-16-12-18-24-2-8-6-12-12-16 7-2 12-1 17 3-3-10-2-19 2-27 5 7 7 15 6 24 4-9 10-15 18-18-2 9-6 17-12 23 8-2 15-1 21 3-8 4-15 5-22 3 3 12 2 22-4 29z" fill="#3B9765" transform="rotate(-16 60 152) scale(.9)"/>
  <path d="M60 156c-10-4-16-12-18-24-2-8-6-12-12-16 7-2 12-1 17 3-3-10-2-19 2-27 5 7 7 15 6 24 4-9 10-15 18-18-2 9-6 17-12 23 8-2 15-1 21 3-8 4-15 5-22 3 3 12 2 22-4 29z" fill="#2E8455" transform="rotate(14 60 152) scale(.82)"/>
  <g>
    <path d="M60 156c-12-6-19-18-20-34-1-14 2-28 9-40 3-6 7-9 11-9s8 3 11 9c7 12 10 26 9 40-1 16-8 28-20 34z" fill="#2C8455"/>
    <path d="M60 150c-8-6-12-16-13-29-1-12 2-24 7-34 2-4 4-6 6-6s4 2 6 6c5 10 8 22 7 34-1 13-5 23-13 29z" fill="#48A66B"/>
    <path d="M60 146c-5-6-8-14-9-25-1-10 1-20 5-28 1-3 3-4 4-4s3 1 4 4c4 8 6 18 5 28-1 11-4 19-9 25z" fill="#7CC48C" opacity=".8"/>
  </g>
  <g fill="none" stroke="#123B2B" stroke-width="2" stroke-linecap="round" stroke-opacity=".75">
    <path d="M60 146V80"/>
  </g>
  <g fill="#123B2B" opacity=".45">
    <path d="M53 96c-3 5-4 10-4 16M67 92c3 5 4 10 4 16M48 118c-2 4-3 8-3 13M72 114c2 4 3 8 3 13"/>
  </g>
</g>`,

  maidenhair: `
<g stroke-linecap="round">
  <g fill="none" stroke="#1E6B45" stroke-width="2">
    <path d="M60 151c-3-26-8-44-18-58"/>
    <path d="M60 151c-1-30-1-50 1-64"/>
    <path d="M60 151c5-24 12-41 23-53"/>
    <path d="M60 151c-7-20-18-32-31-40"/>
    <path d="M60 151c9-18 22-30 35-36"/>
  </g>
  <g transform="translate(42,93) rotate(-32) scale(.82)">${fan(G4)}</g>
  <g transform="translate(61,87) rotate(-6) scale(.95)">${fan(G3)}</g>
  <g transform="translate(83,98) rotate(26) scale(.8)">${fan(G4)}</g>
  <g transform="translate(29,111) rotate(-58) scale(.7)">${fan(G5)}</g>
  <g transform="translate(95,115) rotate(52) scale(.66)">${fan(G5)}</g>
  <g transform="translate(70,108) rotate(14) scale(.6)">${fan(G3)}</g>
  <path d="M60 152c-4 3-10 6-16 7M60 152c4 2 9 4 15 4" fill="none" stroke="#0A261C" stroke-width="1.3" stroke-opacity=".35"/>
</g>`,

  treefern: `
<g ${EDGE}>
  <path d="M58 154c2-34 2-54 4-70 2-16 10-26 22-26 10 0 17 7 17 16 0 9-6 15-14 15-6 0-11-4-11-10 0-4 3-7 7-7" fill="none" stroke="#2C8455" stroke-width="7" stroke-linecap="round"/>
  <path d="M58 154c2-34 2-54 4-70 2-16 10-26 22-26 10 0 17 7 17 16 0 9-6 15-14 15-6 0-11-4-11-10 0-4 3-7 7-7" fill="none" stroke="#7CC48C" stroke-width="2.4" stroke-linecap="round" stroke-opacity=".8"/>
  <g fill="none" stroke="#A6C4B0" stroke-width="2" stroke-linecap="round" stroke-opacity=".9">
    <path d="M63 110l-9-5M64 101l-10-6M66 92l-10-7M69 84l-9-8M73 77l-7-8M78 71l-4-7M84 67l-1-6"/>
  </g>
  <path d="M62 154c-4-30-12-52-26-66-10-10-20-16-30-18 4 12 10 22 18 30 12 12 20 28 24 54z" fill="#2C8455"/>
  <path d="M62 154c-4-30-12-52-26-66-6-6-12-10-18-13 8 14 16 26 22 36 8 12 12 28 14 43z" fill="#48A66B" opacity=".85"/>
  <g fill="none" stroke="#1B5E3E" stroke-width="1.4" stroke-opacity=".7">
    <path d="M56 128c-8-8-15-12-23-15M56 128c-9-4-17-5-25-4M49 115c-7-9-13-14-20-18M49 115c-9-4-16-5-23-4M43 102c-5-8-10-14-16-18M43 102c-8-3-14-3-20-1"/>
  </g>
  <path d="M60 154c-2-8-2-14 0-20M60 154c2-5 4-9 7-12" fill="none" stroke="#0A261C" stroke-width="1.3" stroke-opacity=".35"/>
</g>`,

  birdsnest: `
<g ${EDGE}>
  <g transform="rotate(-58 60 152)"><ellipse cx="60" cy="86" rx="16" ry="66" fill="#1B5E3E"/></g>
  <g transform="rotate(-40 60 152)"><ellipse cx="60" cy="82" rx="17" ry="70" fill="#2C8455"/></g>
  <g transform="rotate(-21 60 152)"><ellipse cx="60" cy="80" rx="18" ry="72" fill="#1B5E3E"/></g>
  <g transform="rotate(-3 60 152)"><ellipse cx="60" cy="78" rx="19" ry="74" fill="#2C8455"/></g>
  <g transform="rotate(17 60 152)"><ellipse cx="60" cy="80" rx="18" ry="72" fill="#3A9763"/></g>
  <g transform="rotate(37 60 152)"><ellipse cx="60" cy="84" rx="17" ry="68" fill="#1B5E3E"/></g>
  <g transform="rotate(55 60 152)"><ellipse cx="60" cy="90" rx="15" ry="62" fill="#2C8455"/></g>
  <g transform="rotate(-3 60 152)"><ellipse cx="60" cy="60" rx="6" ry="46" fill="#7CC48C" opacity=".35"/></g>
  <path d="M60 150c-1-8-1-14 1-20" fill="none" stroke="#D9E6DC" stroke-width="3" stroke-linecap="round" stroke-opacity=".8"/>
</g>`,

  clarinervium: `
<g ${EDGE}>
  <path d="M60 150C38 132 20 110 20 86c0-19 12-32 29-32 6 0 9 2 11 6 2-4 5-6 11-6 17 0 29 13 29 32 0 24-18 46-40 64z" fill="#14503A"/>
  <path d="M60 150C42 132 28 111 28 88c0-15 9-25 22-25 4 0 7 2 8 5 1 12 1 24 2 36 1-12 1-24 2-36 1-3 4-5 8-5 13 0 22 10 22 25 0 23-14 44-32 62z" fill="#1B5E3E" opacity=".55"/>
  <g fill="none" stroke="${SILVER}" stroke-width="2.6" stroke-linecap="round" stroke-opacity=".92">
    <path d="M60 146V56"/>
    <path d="M60 132c-9-6-15-14-18-24M60 132c9-6 15-14 18-24"/>
    <path d="M60 116c-12-5-19-13-23-24M60 116c12-5 19-13 23-24"/>
    <path d="M60 99c-14-3-23-10-28-20M60 99c14-3 23-10 28-20"/>
    <path d="M60 82c-13-1-22-6-28-14M60 82c13-1 22-6 28-14"/>
  </g>
  <path d="M60 150c-2 4-5 7-9 9M60 150c2 3 5 6 9 7" fill="none" stroke="#0A261C" stroke-width="1.4" stroke-opacity=".4"/>
</g>`,

  obliqua: `
<g ${EDGE}>
  <path fill-rule="evenodd" fill="#2C8455" d="M60 152C38 132 20 108 20 84c0-21 13-35 31-35 4 0 6 1 8 4 2-3 4-4 8-4 18 0 31 14 31 35 0 24-18 48-38 68z
    M42 106a9 13 0 1 0 18 0a9 13 0 1 0-18 0z
    M28 80a7 9 0 1 0 14 0a7 9 0 1 0-14 0z
    M60 92a10 14 0 1 0 20 0a10 14 0 1 0-20 0z
    M44 72a6 8 0 1 0 12 0a6 8 0 1 0-12 0z
    M72 118a7 9 0 1 0 14 0a7 9 0 1 0-14 0z
    M52 130a5 7 0 1 0 10 0a5 7 0 1 0-10 0z
    M34 60a5 6 0 1 0 10 0a5 6 0 1 0-10 0z"/>
  <path fill="none" stroke="#7CC48C" stroke-width="2" stroke-linecap="round" stroke-opacity=".85" d="M60 150V54M60 140c8-4 13-10 16-18M60 120c-8-3-13-9-16-16M60 104c9-3 15-8 19-15M60 86c-9-2-15-7-19-14"/>
  <path d="M60 150c-2 4-5 6-9 8M60 150c2 3 5 5 9 6" fill="none" stroke="#0A261C" stroke-width="1.4" stroke-opacity=".4"/>
</g>`,

  melano: `
<g ${EDGE}>
  <path d="M64 154c-16-8-26-26-26-46 0-30 8-58 20-76 4-6 6-8 8-8 6 0 6 6 6 14 0 0 12 26 14 46 2 22-6 46-22 70z" fill="#0F4534"/>
  <path d="M64 150c-12-9-19-24-19-40 0-24 6-48 16-64 2-3 3-5 4-5 2 0 2 3 2 8 0 18 2 36 2 52 0 18-1 34-5 49z" fill="#14503A"/>
  <g fill="none" stroke="${CHART}" stroke-width="1.7" stroke-linecap="round" stroke-opacity=".8">
    <path d="M66 148c-2-26-2-52 0-74"/>
    <path d="M66 126c-6-3-10-8-12-14M66 126c6-3 10-8 12-14"/>
    <path d="M66 106c-7-3-12-8-14-15M66 106c7-3 12-8 14-15"/>
    <path d="M66 86c-6-2-10-6-12-12M66 86c6-2 10-6 12-12"/>
    <path d="M66 68c-4-2-7-5-8-9M66 68c4-2 7-5 8-9"/>
  </g>
  <path d="M66 152c0 4 0 7-2 10" fill="none" stroke="#D9E6DC" stroke-width="2.6" stroke-linecap="round" stroke-opacity=".7"/>
</g>`,

  phalaenopsis: `
<g ${EDGE}>
  <path d="M58 152c-6-34-4-64 10-88 8-13 18-21 30-24" fill="none" stroke="#2C8455" stroke-width="3.4" stroke-linecap="round"/>
  <g fill="none" stroke="#1B5E3E" stroke-width="2.4" stroke-linecap="round" stroke-opacity=".7">
    <path d="M56 152c-8-4-14-4-20-2M57 152c-2 6-1 10 3 14M58 148c-8 2-13 6-16 11M59 148c8 1 14 4 18 9"/>
  </g>
  <g transform="translate(88,44) rotate(14)">
    <ellipse cx="-20" cy="0" rx="15" ry="3.4" fill="${CREAM}"/><ellipse cx="20" cy="0" rx="15" ry="3.4" fill="${CREAM}"/>
    <ellipse cx="0" cy="-16" rx="3.6" ry="15" fill="${CREAM}"/><ellipse cx="0" cy="16" rx="3.6" ry="15" fill="${CREAM}"/>
    <ellipse cx="-13" cy="-13" rx="11" ry="3.2" transform="rotate(45 -13 -13)" fill="${CREAM}"/>
    <ellipse cx="13" cy="13" rx="11" ry="3.2" transform="rotate(45 13 13)" fill="${CREAM}"/>
    <circle r="6" fill="${CORAL}"/><circle r="2.6" fill="${CHART}"/>
  </g>
  <g transform="translate(58,90) rotate(-8) scale(.86)">
    <ellipse cx="-20" cy="0" rx="15" ry="3.4" fill="${CREAM}"/><ellipse cx="20" cy="0" rx="15" ry="3.4" fill="${CREAM}"/>
    <ellipse cx="0" cy="-16" rx="3.6" ry="15" fill="${CREAM}"/><ellipse cx="0" cy="16" rx="3.6" ry="15" fill="${CREAM}"/>
    <ellipse cx="-13" cy="-13" rx="11" ry="3.2" transform="rotate(45 -13 -13)" fill="${CREAM}"/>
    <ellipse cx="13" cy="13" rx="11" ry="3.2" transform="rotate(45 13 13)" fill="${CREAM}"/>
    <circle r="6" fill="${CORAL}"/><circle r="2.6" fill="${CHART}"/>
  </g>
  <g transform="translate(50,116) rotate(-22) scale(.6)">
    <ellipse cx="-20" cy="0" rx="15" ry="3.4" fill="${CREAM}"/><ellipse cx="20" cy="0" rx="15" ry="3.4" fill="${CREAM}"/>
    <ellipse cx="0" cy="-16" rx="3.6" ry="15" fill="${CREAM}"/><ellipse cx="0" cy="16" rx="3.6" ry="15" fill="${CREAM}"/>
    <circle r="6" fill="${CORAL}"/>
  </g>
  <ellipse cx="76" cy="26" rx="4.4" ry="8" transform="rotate(-18 76 26)" fill="#7CC48C"/>
  <ellipse cx="84" cy="34" rx="5" ry="9" transform="rotate(-10 84 34)" fill="#A9C4B0"/>
</g>`,

  ludisia: `
<g ${EDGE}>
  <g>
    <ellipse cx="60" cy="120" rx="20" ry="30" fill="#0A261C" transform="rotate(-38 60 120)"/>
    <ellipse cx="60" cy="120" rx="20" ry="30" fill="#0F4534" transform="rotate(38 60 120)"/>
    <ellipse cx="60" cy="124" rx="19" ry="34" fill="#123B2B" transform="rotate(-8 60 124)"/>
    <ellipse cx="60" cy="124" rx="19" ry="34" fill="#123B2B" transform="rotate(12 60 124)"/>
    <ellipse cx="60" cy="138" rx="18" ry="27" fill="#1B5E3E" transform="rotate(-2 60 138)"/>
  </g>
  <g fill="none" stroke="#C8784A" stroke-width="1.5" stroke-linecap="round" stroke-opacity=".9">
    <path d="M60 152v-58M52 148l16-52M68 148l-16-52M46 142l28-40M74 142l-28-40"/>
  </g>
  <path d="M62 92c-2-22 2-40 10-54" fill="none" stroke="#2C8455" stroke-width="2.6" stroke-linecap="round"/>
  <g fill="${CREAM}">
    <circle cx="70" cy="34" r="4.4"/><circle cx="76" cy="42" r="4"/><circle cx="80" cy="52" r="4.6"/>
    <circle cx="80" cy="62" r="4"/><circle cx="78" cy="72" r="4.4"/><circle cx="74" cy="81" r="3.6"/>
  </g>
  <g fill="${CORAL}" opacity=".85"><circle cx="70" cy="34" r="1.4"/><circle cx="80" cy="52" r="1.4"/><circle cx="78" cy="72" r="1.4"/></g>
</g>`,

  vanilla: `
<g ${EDGE}>
  <path d="M56 152c-4-28 0-52 12-70 8-12 18-20 30-24" fill="none" stroke="#2C8455" stroke-width="4" stroke-linecap="round"/>
  <path d="M68 104c-14-10-18-24-14-40 12 2 22 10 26 22 2 8 0 14-4 18z" fill="#1B5E3E"/>
  <path d="M74 94c-8-10-10-20-8-30 8 3 14 10 15 18 1 6-2 10-7 12z" fill="#48A66B" opacity=".7"/>
  <path d="M62 128c-12-2-22-10-26-22 10-4 21-1 28 8 4 5 4 10-2 14z" fill="#2C8455"/>
  <path d="M84 84c8-10 20-14 30-12-2 12-10 20-21 22-6 1-10-2-9-10z" fill="#1B5E3E"/>
  <path d="M41 104c-4 14-6 28-4 42 6-1 9-5 10-11 2-11 0-21-6-31z" fill="#8A6647" transform="rotate(-6 44 124)"/>
  <path d="M52 102c0 14 0 28 4 41 6-2 8-7 8-13 0-11-4-21-12-28z" fill="#A8815A" transform="rotate(8 57 122)"/>
  <g transform="translate(92,66)">
    <ellipse cx="-8" cy="0" rx="7" ry="2.6" fill="${CREAM}" transform="rotate(-24 -8 0)"/>
    <ellipse cx="8" cy="0" rx="7" ry="2.6" fill="${CREAM}" transform="rotate(24 8 0)"/>
    <ellipse cx="0" cy="-7" rx="2.4" ry="6" fill="${CREAM}"/>
    <circle r="3" fill="${CHART}"/>
  </g>
</g>`,

  lithops: `
<g ${EDGE}>
  <path d="M60 148c-16 0-27-8-27-22 0-16 8-42 15-58 3-8 7-12 12-12s9 4 12 12c7 16 15 42 15 58 0 14-11 22-27 22z" fill="#9FBF9A"/>
  <path d="M60 146c-8 0-14-5-14-13 0-10 4-26 8-40 2-6 4-9 6-9s4 3 6 9c4 14 8 30 8 40 0 8-6 13-14 13z" fill="#B9D3AE"/>
  <path d="M60 144c-5 0-8-3-8-8 0-8 3-20 5-30 1-4 2-6 3-6s2 2 3 6c2 10 5 22 5 30 0 5-3 8-8 8z" fill="#DCE8C9"/>
  <g fill="#5C7D54" opacity=".65">
    <circle cx="52" cy="96" r="2.4"/><circle cx="56" cy="84" r="1.8"/><circle cx="50" cy="110" r="2"/>
    <circle cx="66" cy="92" r="2.2"/><circle cx="63" cy="106" r="1.6"/><circle cx="68" cy="118" r="2"/>
  </g>
  <path d="M60 52v-8M60 152c-2 4-5 6-9 8" fill="none" stroke="#0A261C" stroke-width="1.6" stroke-linecap="round" stroke-opacity=".45"/>
</g>`,

  echeveria: `
<g ${EDGE} transform="translate(60 148)">
  <g fill="#6FA383">
    ${[0, 51, 103, 154, 206, 257].map((a) => `<path d="M0 0c-16-8-23-34-6-53 4-7 4-7 6-7s2 0 6 7c17 19 10 45-6 53z" transform="rotate(${a})"/>`).join('')}
  </g>
  <g fill="#8DBE9A">
    ${[24, 78, 132, 186, 240, 294].map((a) => `<path d="M0 0c-14-7-20-30-5-46 3-6 3-6 5-6s2 0 5 6c15 16 9 39-5 46z" transform="rotate(${a}) scale(.9)"/>`).join('')}
  </g>
  <g fill="#B4D9BC">
    ${[0, 60, 120, 180, 240, 300].map((a) => `<path d="M0 0c-11-6-16-23-4-36 2-4 2-4 4-4s2 0 4 4c12 13 7 30-4 36z" transform="rotate(${a}) scale(.62)"/>`).join('')}
  </g>
  <g fill="#DCEBD5">
    ${[30, 90, 150, 210, 270, 330].map((a) => `<path d="M0 0c-7-4-11-16-3-25 2-3 2-3 3-3s1 0 3 3c8 9 4 21-3 25z" transform="rotate(${a}) scale(.48)"/>`).join('')}
  </g>
  <circle r="8" fill="#EAF3E4"/>
  <g fill="#FF4D2E" opacity=".6">
    <circle cx="0" cy="-47" r="2.4"/><circle cx="36" cy="-33" r="2.2"/><circle cx="-40" cy="-24" r="2.2"/>
    <circle cx="14" cy="-34" r="1.8"/><circle cx="-18" cy="-36" r="1.8"/>
  </g>
</g>`,

  haworthia: `
<g ${EDGE}>
  <g fill="#2F6B4E">
    <path d="M60 150c-6-14-10-32-10-48 0-14 4-22 10-22s10 8 10 22c0 16-4 34-10 48z"/>
    <path d="M60 150c-6-14-10-32-10-48 0-14 4-22 10-22s10 8 10 22c0 16-4 34-10 48z" transform="rotate(-30 60 150)"/>
    <path d="M60 150c-6-14-10-32-10-48 0-14 4-22 10-22s10 8 10 22c0 16-4 34-10 48z" transform="rotate(30 60 150)"/>
    <path d="M60 150c-6-14-10-32-10-48 0-14 4-22 10-22s10 8 10 22c0 16-4 34-10 48z" transform="rotate(-58 60 150) scale(.9)"/>
    <path d="M60 150c-6-14-10-32-10-48 0-14 4-22 10-22s10 8 10 22c0 16-4 34-10 48z" transform="rotate(58 60 150) scale(.9)"/>
    <path d="M60 150c-6-14-10-32-10-48 0-14 4-22 10-22s10 8 10 22c0 16-4 34-10 48z" transform="rotate(-84 60 150) scale(.6)"/>
    <path d="M60 150c-6-14-10-32-10-48 0-14 4-22 10-22s10 8 10 22c0 16-4 34-10 48z" transform="rotate(84 60 150) scale(.6)"/>
  </g>
  <g fill="#7CC48C" opacity=".35">
    <path d="M60 150c-4-18-6-34-6-46 0-8 2-13 6-13s6 5 6 13c0 12-2 28-6 46z" transform="rotate(-30 60 150) scale(.8)"/>
    <path d="M60 150c-4-18-6-34-6-46 0-8 2-13 6-13s6 5 6 13c0 12-2 28-6 46z" transform="rotate(30 60 150) scale(.8)"/>
  </g>
  <g fill="${SILVER}" opacity=".9">
    <circle cx="58" cy="92" r="2.2"/><circle cx="63" cy="88" r="2"/><circle cx="57" cy="104" r="2"/><circle cx="64" cy="100" r="1.8"/>
    <circle cx="68" cy="116" r="2"/><circle cx="52" cy="118" r="1.8"/><circle cx="46" cy="124" r="1.8"/><circle cx="75" cy="122" r="1.8"/>
    <circle cx="40" cy="108" r="1.6"/><circle cx="80" cy="106" r="1.6"/>
  </g>
</g>`,

  cushionmoss: `
<g ${EDGE}>
  <path d="M28 150c-4-18-2-34 10-46 10-10 26-14 40-9 16 5 24 19 22 35-1 10-6 17-14 20-16 6-42 7-58 0z" fill="#3B7A55"/>
  <path d="M34 142c-2-14 3-26 14-33 10-6 24-8 34-2 8 5 12 14 10 23-2 8-8 12-16 14-14 3-30 2-42-2z" fill="#4E9066"/>
  <g fill="#7CC48C">
    <circle cx="42" cy="132" r="5"/><circle cx="52" cy="124" r="6"/><circle cx="64" cy="120" r="5.4"/><circle cx="75" cy="126" r="6"/>
    <circle cx="84" cy="134" r="4.6"/><circle cx="48" cy="140" r="4.4"/><circle cx="60" cy="138" r="5"/><circle cx="72" cy="140" r="4.6"/>
  </g>
  <g fill="#A9D4A8" opacity=".8">
    <circle cx="56" cy="126" r="3.4"/><circle cx="68" cy="130" r="3"/><circle cx="66" cy="118" r="2.6"/><circle cx="78" cy="136" r="2.8"/><circle cx="44" cy="136" r="2.4"/>
  </g>
  <g stroke="#B7DBBF" stroke-width="1.4" stroke-linecap="round" opacity=".7">
    <path d="M40 126l-4-6M50 118l-3-6M62 114l-2-7M74 118l2-7M86 128l5-5M56 144l-2 6M70 144l2 6M82 142l4 5"/>
  </g>
</g>`,

  sheetmoss: `
<g ${EDGE}>
  <g fill="none" stroke="#3B7A55" stroke-width="3" stroke-linecap="round">
    <path d="M22 148c18-12 34-30 44-52 6-14 8-26 6-36"/>
    <path d="M30 154c14-16 26-38 30-60 3-16 2-28-2-36"/>
    <path d="M42 154c10-18 20-40 22-62 2-14 0-24-4-30"/>
    <path d="M58 152c8-20 16-42 16-62 0-12-2-20-6-26"/>
    <path d="M72 150c6-18 12-36 12-54 0-10-2-18-6-24"/>
  </g>
  <g fill="#5FA878">
    <ellipse cx="30" cy="132" rx="7" ry="3" transform="rotate(-44 30 132)"/>
    <ellipse cx="40" cy="118" rx="7" ry="3" transform="rotate(-52 40 118)"/>
    <ellipse cx="50" cy="102" rx="6" ry="2.6" transform="rotate(-62 50 102)"/>
    <ellipse cx="58" cy="86" rx="6" ry="2.6" transform="rotate(-72 58 86)"/>
    <ellipse cx="38" cy="134" rx="7" ry="3" transform="rotate(38 38 134)"/>
    <ellipse cx="50" cy="122" rx="7" ry="3" transform="rotate(28 50 122)"/>
    <ellipse cx="60" cy="108" rx="6" ry="2.6" transform="rotate(20 60 108)"/>
    <ellipse cx="66" cy="92" rx="6" ry="2.6" transform="rotate(10 66 92)"/>
    <ellipse cx="46" cy="144" rx="6" ry="2.6" transform="rotate(-30 46 144)"/>
    <ellipse cx="60" cy="138" rx="6" ry="2.6" transform="rotate(-8 60 138)"/>
    <ellipse cx="76" cy="128" rx="6" ry="2.4" transform="rotate(34 76 128)"/>
    <ellipse cx="84" cy="110" rx="5.4" ry="2.2" transform="rotate(44 84 110)"/>
  </g>
  <g fill="#A9D4A8" opacity=".75">
    <ellipse cx="26" cy="126" rx="4" ry="1.8" transform="rotate(-40 26 126)"/>
    <ellipse cx="44" cy="112" rx="4" ry="1.8" transform="rotate(-56 44 112)"/>
    <ellipse cx="56" cy="96" rx="3.6" ry="1.6" transform="rotate(-70 56 96)"/>
    <ellipse cx="64" cy="120" rx="4" ry="1.8" transform="rotate(26 64 120)"/>
    <ellipse cx="80" cy="120" rx="3.6" ry="1.6" transform="rotate(40 80 120)"/>
  </g>
</g>`,

  coral: `
<g ${EDGE}>
  <path d="M60 152c-3-16-3-28 0-40 2-10 8-16 14-16" fill="none" stroke="${CORAL_D}" stroke-width="5" stroke-linecap="round"/>
  <path d="M60 152c-2-18-8-32-16-44-6-8-14-14-22-16 2 12 8 24 16 32 6 6 10 14 12 24" fill="${CORAL}" stroke-linejoin="round"/>
  <path d="M62 152c2-20 8-36 18-48 6-8 14-12 22-14-2 12-8 22-16 30-8 8-12 16-14 26" fill="${CORAL}" stroke-linejoin="round"/>
  <path d="M60 112c-2-12 0-22 6-30 4-6 10-10 16-11-1 9-5 17-11 23-4 4-7 9-8 16" fill="${CORAL}" stroke-linejoin="round"/>
  <path d="M34 92c6 0 12 2 17 6M80 90c-5 1-10 3-14 7M44 108c4 1 8 4 11 8M78 110c-4 1-8 4-11 8M56 76c1-6 4-11 9-14M66 74c-2-5-2-10 0-15" fill="none" stroke="${CORAL}" stroke-width="4" stroke-linecap="round"/>
  <g fill="${CREAM}" opacity=".9">
    <circle cx="22" cy="92" r="3"/><circle cx="84" cy="90" r="3"/><circle cx="56" cy="76" r="2.4"/><circle cx="66" cy="72" r="2.2"/>
    <circle cx="44" cy="106" r="2.2"/><circle cx="76" cy="104" r="2.2"/><circle cx="60" cy="112" r="2.4"/><circle cx="60" cy="58" r="2.4"/>
  </g>
</g>`,
};

export function specimenSVG(id, opts = {}) {
  const art = ART[id] || ART.maidenhair;
  const cls = opts.className ? ` class="${opts.className}"` : '';
  const label = opts.title ? `<title>${opts.title}</title>` : '';
  return `<svg viewBox="0 0 120 160"${cls} role="img" aria-hidden="${opts.title ? 'false' : 'true'}" focusable="false" xmlns="http://www.w3.org/2000/svg">${label}${art}</svg>`;
}

export const ART_IDS = Object.keys(ART);
