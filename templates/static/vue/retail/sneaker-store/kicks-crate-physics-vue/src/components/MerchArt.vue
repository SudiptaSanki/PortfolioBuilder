<script setup>
// 14 hand-drawn SVG merch objects. Each covers its own oval at the exact
// aspect ratio of its physics body (see src/data/merch.js) so the art and the
// rigid body line up. Shared style: 4–6px ink keyline, flat palette fills,
// halftone + tape details, sticker-white highlights.
defineProps({ kind: { type: String, required: true } })
</script>

<template>
  <!-- 01 · CRATE HI-TOP BOX -->
  <svg v-if="kind === 'sneaker-box'" viewBox="0 0 200 138" aria-hidden="true" focusable="false">
    <rect x="8" y="24" width="184" height="34" rx="5" fill="#E5F236" stroke="#14161A" stroke-width="5" />
    <rect x="14" y="50" width="172" height="80" rx="5" fill="#F6F6F2" stroke="#14161A" stroke-width="5" />
    <path d="M14 56 H186" stroke="#14161A" stroke-width="5" />
    <rect x="96" y="24" width="20" height="106" fill="#22D3EE" stroke="#14161A" stroke-width="4" opacity=".95" />
    <path d="M106 24 v106" stroke="#F6F6F2" stroke-width="2" stroke-dasharray="4 5" />
    <g>
      <path d="M28 112 q2 -22 18 -26 q10 -2 15 7 l8 12 q23 3 37 11 q9 4 9 12 v3 H28 Z" fill="#FF5722" stroke="#14161A" stroke-width="4.5" stroke-linejoin="round" />
      <path d="M24 120 h95 v8 q0 4 -4 4 H28 q-4 0 -4 -4 Z" fill="#14161A" />
      <path d="M27 124 h89" stroke="#F6F6F2" stroke-width="2.4" stroke-dasharray="2 4" />
      <path d="M46 92 l10 8 M52 86 l10 8 M59 82 l9 7" stroke="#F6F6F2" stroke-width="3.4" stroke-linecap="round" />
      <circle cx="42" cy="101" r="4" fill="#E5F236" stroke="#14161A" stroke-width="2.5" />
    </g>
    <text x="130" y="42" font-family="Anton, Impact, sans-serif" font-size="22" fill="#14161A">HI-TOP</text>
    <text x="132" y="78" font-family="Anton, Impact, sans-serif" font-size="24" fill="#14161A">01</text>
    <text x="132" y="94" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="700" fill="#14161A">EU 36–46</text>
    <text x="132" y="108" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="700" fill="#FF5722">300 PRS</text>
    <path d="M18 30 h60 M150 30 h40" stroke="#14161A" stroke-width="0" />
    <text x="20" y="45" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#14161A">CRATE / FOOTWEAR</text>
  </svg>

  <!-- 02 · SHUTTER DECK 8.25 -->
  <svg v-else-if="kind === 'skate-deck'" viewBox="0 0 120 300" aria-hidden="true" focusable="false">
    <rect x="22" y="4" width="76" height="292" rx="38" fill="#E5F236" stroke="#14161A" stroke-width="6" />
    <clipPath id="deck-clip"><rect x="27" y="9" width="66" height="282" rx="33" /></clipPath>
    <g clip-path="url(#deck-clip)">
      <rect x="0" y="118" width="120" height="62" fill="#22D3EE" transform="rotate(-16 60 150)" />
      <circle cx="60" cy="102" r="24" fill="#FF5722" stroke="#14161A" stroke-width="5" />
      <path d="M60 86 l7 12 h-14 z" fill="#F6F6F2" />
      <path d="M34 208 l16 -18 l10 12 l14 -20 l16 26" fill="none" stroke="#14161A" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" />
      <rect x="27" y="232" width="66" height="14" fill="#14161A" />
      <text x="100" y="166" font-family="Anton, Impact, sans-serif" font-size="24" fill="#F6F6F2" transform="rotate(-90 100 166)" letter-spacing="1">SHUTTER 8.25</text>
      <text x="18" y="60" font-family="Anton, Impact, sans-serif" font-size="21" fill="#14161A" transform="rotate(-90 18 60)">KICKS &amp; CRATE</text>
    </g>
    <circle cx="44" cy="34" r="4" fill="#14161A" /><circle cx="76" cy="34" r="4" fill="#14161A" />
    <circle cx="44" cy="266" r="4" fill="#14161A" /><circle cx="76" cy="266" r="4" fill="#14161A" />
    <path d="M40 280 h40" stroke="#FF5722" stroke-width="5" stroke-linecap="round" />
  </svg>

  <!-- 03 · LIVE AT WAREHOUSE 03 — LP -->
  <svg v-else-if="kind === 'vinyl-lp'" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
    <circle cx="100" cy="100" r="95" fill="#14161A" stroke="#F6F6F2" stroke-width="3" />
    <circle cx="100" cy="100" r="84" fill="none" stroke="#343942" stroke-width="2" />
    <circle cx="100" cy="100" r="75" fill="none" stroke="#3E434D" stroke-width="2" />
    <circle cx="100" cy="100" r="66" fill="none" stroke="#343942" stroke-width="2" />
    <circle cx="100" cy="100" r="57" fill="none" stroke="#3E434D" stroke-width="2" />
    <path d="M32 62 A76 76 0 0 1 82 20" fill="none" stroke="#F6F6F2" stroke-width="5" stroke-linecap="round" opacity=".55" />
    <path d="M150 166 A80 80 0 0 1 60 180" fill="none" stroke="#22D3EE" stroke-width="4" stroke-linecap="round" opacity=".7" />
    <circle cx="100" cy="100" r="40" fill="#22D3EE" stroke="#F6F6F2" stroke-width="4" />
    <circle cx="100" cy="100" r="40" fill="none" stroke="#14161A" stroke-width="2.5" />
    <text x="100" y="84" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="700" fill="#14161A" letter-spacing="1">LIVE AT</text>
    <text x="100" y="101" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="16" fill="#14161A">WAREHOUSE</text>
    <text x="100" y="119" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="19" fill="#FF5722">03</text>
    <text x="100" y="131" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.5" font-weight="700" fill="#14161A">SIDE A · 33 RPM</text>
    <circle cx="100" cy="100" r="5.5" fill="#1B1D21" />
    <path d="M158 36 l5 10 l11 1 l-8 8 l2 11 l-10 -6 l-10 6 l2 -11 l-8 -8 l11 -1 z" fill="#FF5722" stroke="#14161A" stroke-width="2.5" stroke-linejoin="round" />
  </svg>

  <!-- 04 · NIGHT-SHIFT TOTE -->
  <svg v-else-if="kind === 'tote-bag'" viewBox="0 0 200 228" aria-hidden="true" focusable="false">
    <path d="M62 78 C62 26 78 10 100 10 C122 10 138 26 138 78" fill="none" stroke="#14161A" stroke-width="12" stroke-linecap="round" />
    <path d="M62 78 C62 26 78 10 100 10 C122 10 138 26 138 78" fill="none" stroke="#E5F236" stroke-width="5" stroke-linecap="round" />
    <rect x="24" y="70" width="152" height="150" rx="5" fill="#F6F6F2" stroke="#14161A" stroke-width="6" />
    <path d="M36 70 v150 M164 70 v150" stroke="#14161A" stroke-width="2" stroke-dasharray="3 5" opacity=".5" />
    <rect x="24" y="186" width="152" height="12" fill="#22D3EE" stroke="#14161A" stroke-width="4" />
    <rect x="70" y="88" width="60" height="44" rx="4" fill="#FF5722" stroke="#14161A" stroke-width="4" />
    <path d="M70 88 l30 22 l30 -22 M70 132 l30 -22 l30 22 M100 110 v22" fill="none" stroke="#F6F6F2" stroke-width="4" stroke-linejoin="round" />
    <text x="100" y="156" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="25" fill="#14161A">NIGHT SHIFT</text>
    <text x="100" y="173" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="700" fill="#14161A" letter-spacing="2">KICKS &amp; CRATE · 14 L</text>
  </svg>

  <!-- 05 · K&C 5-PANEL CAP -->
  <svg v-else-if="kind === 'cap-badge'" viewBox="0 0 200 160" aria-hidden="true" focusable="false">
    <path d="M30 96 C30 44 58 20 100 20 C142 20 170 44 170 96 Z" fill="#FF5722" stroke="#14161A" stroke-width="6" />
    <path d="M66 22 C58 46 54 70 54 96 M100 20 V96 M134 22 C142 46 146 70 146 96" fill="none" stroke="#14161A" stroke-width="4" />
    <circle cx="100" cy="20" r="8" fill="#E5F236" stroke="#14161A" stroke-width="4" />
    <circle cx="70" cy="62" r="4.5" fill="#14161A" /><circle cx="130" cy="62" r="4.5" fill="#14161A" />
    <rect x="72" y="60" width="56" height="34" rx="4" fill="#E5F236" stroke="#14161A" stroke-width="4" />
    <text x="100" y="85" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="21" fill="#14161A">K&amp;C</text>
    <path d="M16 98 C52 110 148 110 184 98 C190 116 168 128 100 128 C32 128 10 116 16 98 Z" fill="#1B1D21" stroke="#F6F6F2" stroke-width="4" />
    <path d="M34 110 C70 118 130 118 166 110" fill="none" stroke="#FF5722" stroke-width="3" stroke-dasharray="5 4" />
  </svg>

  <!-- 06 · OPEN-SIGN PIN -->
  <svg v-else-if="kind === 'enamel-pin'" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
    <circle cx="100" cy="100" r="92" fill="#E5F236" stroke="#14161A" stroke-width="7" />
    <circle cx="100" cy="100" r="72" fill="#1B1D21" stroke="#14161A" stroke-width="4" />
    <circle cx="100" cy="100" r="72" fill="none" stroke="#22D3EE" stroke-width="2.5" stroke-dasharray="3 6" />
    <text x="100" y="92" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="44" fill="#22D3EE" transform="rotate(-8 100 100)">OPEN</text>
    <text x="100" y="116" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="44" fill="#E5F236" transform="rotate(-8 100 100)">OPEN</text>
    <text x="100" y="148" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="700" fill="#F6F6F2" letter-spacing="2">K&amp;C · 32 MM</text>
    <path d="M44 54 A72 72 0 0 1 96 28" fill="none" stroke="#E5F236" stroke-width="6" stroke-linecap="round" opacity=".9" />
    <path d="M36 40 l6 -12 l8 10 l10 -9 l3 13" fill="none" stroke="#FF5722" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
  </svg>

  <!-- 07 · SHUTTER ZINE NO. 4 -->
  <svg v-else-if="kind === 'screenprint-zine'" viewBox="0 0 200 272" aria-hidden="true" focusable="false">
    <rect x="12" y="10" width="176" height="252" rx="4" fill="#F6F6F2" stroke="#14161A" stroke-width="5" />
    <path d="M28 10 V262" stroke="#14161A" stroke-width="2.5" opacity=".45" />
    <text x="104" y="62" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="47" fill="#22D3EE">SHUTTER</text>
    <text x="101" y="59" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="47" fill="#FF5722">SHUTTER</text>
    <rect x="30" y="76" width="142" height="66" fill="#22D3EE" stroke="#14161A" stroke-width="4" />
    <circle cx="101" cy="109" r="24" fill="#F6F6F2" stroke="#14161A" stroke-width="4" />
    <path d="M90 96 l11 26 l11 -26 M101 122 v4" fill="none" stroke="#14161A" stroke-width="5" stroke-linejoin="round" />
    <text x="100" y="186" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="54" fill="#14161A">ZINE NO.4</text>
    <text x="100" y="208" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#FF5722" letter-spacing="1">STOP 06 — WARSAW</text>
    <path d="M34 224 H166" stroke="#14161A" stroke-width="3" />
    <g fill="#14161A">
      <rect x="34" y="234" width="3" height="16" /><rect x="40" y="234" width="5" height="16" /><rect x="48" y="234" width="2" height="16" /><rect x="53" y="234" width="6" height="16" /><rect x="62" y="234" width="3" height="16" /><rect x="68" y="234" width="2" height="16" /><rect x="73" y="234" width="5" height="16" /><rect x="81" y="234" width="3" height="16" /><rect x="87" y="234" width="4" height="16" />
    </g>
    <text x="166" y="248" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#14161A">$9 · 400 RUN</text>
  </svg>

  <!-- 08 · HISS MIX VOL. 2 -->
  <svg v-else-if="kind === 'cassette-tape'" viewBox="0 0 220 142" aria-hidden="true" focusable="false">
    <rect x="7" y="12" width="206" height="120" rx="11" fill="#FF5722" stroke="#14161A" stroke-width="6" />
    <rect x="22" y="24" width="176" height="56" rx="4" fill="#F6F6F2" stroke="#14161A" stroke-width="4" />
    <rect x="22" y="24" width="176" height="14" fill="#E5F236" stroke="#14161A" stroke-width="4" />
    <text x="32" y="35" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#14161A">KICKS &amp; CRATE · C-30</text>
    <text x="32" y="60" font-family="Anton, Impact, sans-serif" font-size="25" fill="#14161A">HISS MIX</text>
    <text x="176" y="60" text-anchor="end" font-family="Anton, Impact, sans-serif" font-size="25" fill="#22D3EE">V.2</text>
    <text x="32" y="74" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="700" fill="#14161A">QUEUE TAPES · 15 MIN/SIDE · 60 ONLY</text>
    <rect x="48" y="86" width="124" height="34" rx="17" fill="#14161A" />
    <circle cx="74" cy="103" r="14" fill="#F6F6F2" stroke="#14161A" stroke-width="3" />
    <circle cx="146" cy="103" r="14" fill="#F6F6F2" stroke="#14161A" stroke-width="3" />
    <circle cx="74" cy="103" r="5" fill="#FF5722" /><circle cx="146" cy="103" r="5" fill="#FF5722" />
    <path d="M100 103 h20" stroke="#F6F6F2" stroke-width="4" />
    <circle cx="20" cy="24" r="3" fill="#14161A" /><circle cx="200" cy="24" r="3" fill="#14161A" />
    <circle cx="20" cy="120" r="3" fill="#14161A" /><circle cx="200" cy="120" r="3" fill="#14161A" />
    <path d="M62 124 l10 -10 h76 l10 10 Z" fill="#B93F18" stroke="#14161A" stroke-width="3" stroke-linejoin="round" />
  </svg>

  <!-- 09 · ALLEY CATS — RISO A3 -->
  <svg v-else-if="kind === 'riso-print'" viewBox="0 0 200 260" aria-hidden="true" focusable="false">
    <rect x="8" y="8" width="184" height="244" fill="#22D3EE" stroke="#14161A" stroke-width="5" />
    <circle cx="100" cy="104" r="62" fill="#FF5722" opacity=".9" />
    <circle cx="106" cy="100" r="62" fill="none" stroke="#14161A" stroke-width="3" stroke-dasharray="4 6" />
    <g>
      <path d="M68 186 C62 154 72 128 94 120 L88 92 L112 104 L124 88 L131 116 C150 126 158 154 150 186 Z" fill="#14161A" />
      <path d="M152 186 C176 186 182 164 172 148 C166 138 156 142 158 152" fill="none" stroke="#14161A" stroke-width="8" stroke-linecap="round" />
      <path d="M98 130 l8 6 l8 -6" fill="none" stroke="#E5F236" stroke-width="4" stroke-linecap="round" />
      <path d="M92 146 h10 M122 146 h10" stroke="#E5F236" stroke-width="4" stroke-linecap="round" />
      <path d="M100 156 l-5 6 h10 z" fill="#E5F236" />
      <path d="M84 158 l-18 -4 M86 164 l-18 4 M130 158 l18 -4 M128 164 l18 4" stroke="#F6F6F2" stroke-width="2.5" stroke-linecap="round" />
    </g>
    <text x="100" y="220" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="38" fill="#14161A">ALLEY CATS</text>
    <text x="100" y="236" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="700" fill="#14161A" letter-spacing="1">RISO A3 · ED. 50 SIGNED · ROTT'DAM</text>
    <g stroke="#14161A" stroke-width="2.5" fill="none">
      <circle cx="24" cy="24" r="6" /><path d="M24 14 v20 M14 24 h20" />
      <circle cx="176" cy="24" r="6" /><path d="M176 14 v20 M166 24 h20" />
      <circle cx="24" cy="240" r="6" /><path d="M24 230 v20 M14 240 h20" />
    </g>
  </svg>

  <!-- 10 · DUST & DENIM LOOKBOOK -->
  <svg v-else-if="kind === 'lookbook-zine'" viewBox="0 0 190 256" aria-hidden="true" focusable="false">
    <rect x="7" y="6" width="176" height="244" rx="4" fill="#1B1D21" stroke="#F6F6F2" stroke-width="5" />
    <rect x="7" y="6" width="176" height="244" rx="4" fill="none" stroke="#14161A" stroke-width="2" />
    <path d="M23 6 V250" stroke="#F6F6F2" stroke-width="2" opacity=".35" />
    <text x="101" y="54" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="41" fill="#E5F236">DUST &amp;</text>
    <text x="101" y="92" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="41" fill="#E5F236">DENIM</text>
    <rect x="30" y="104" width="136" height="92" fill="#22D3EE" stroke="#14161A" stroke-width="4" />
    <circle cx="98" cy="148" r="28" fill="#FF5722" stroke="#14161A" stroke-width="4" />
    <path d="M30 178 L74 144 L102 168 L128 150 L166 180 V196 H30 Z" fill="#1B1D21" stroke="#14161A" stroke-width="4" />
    <path d="M30 144 h136 M30 160 h136 M30 176 h136" stroke="#14161A" stroke-width="1.5" opacity=".35" />
    <text x="98" y="220" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="23" fill="#F6F6F2">LOOKBOOK 05</text>
    <text x="98" y="236" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="700" fill="#22D3EE" letter-spacing="1">64 PP · A4 · 250 RUN</text>
    <path d="M158 100 l12 -18 l12 18 z" fill="#E5F236" stroke="#14161A" stroke-width="3" transform="rotate(14 170 91)" />
  </svg>

  <!-- 11 · POP-UP TICKET STUB -->
  <svg v-else-if="kind === 'ticket-stub'" viewBox="0 0 320 140" aria-hidden="true" focusable="false">
    <rect x="6" y="10" width="308" height="120" rx="9" fill="#E5F236" stroke="#14161A" stroke-width="6" />
    <rect x="6" y="10" width="26" height="120" rx="9" fill="#FF5722" stroke="#14161A" stroke-width="6" />
    <path d="M236 12 V128" stroke="#14161A" stroke-width="4" stroke-dasharray="7 6" />
    <circle cx="236" cy="10" r="10" fill="#1B1D21" />
    <circle cx="236" cy="130" r="10" fill="#1B1D21" />
    <text x="44" y="38" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="700" fill="#14161A" letter-spacing="1">KICKS &amp; CRATE PRESENTS</text>
    <text x="44" y="76" font-family="Anton, Impact, sans-serif" font-size="43" fill="#14161A">STOP 07 · LISBON</text>
    <text x="44" y="99" font-family="'JetBrains Mono', monospace" font-size="12.5" font-weight="700" fill="#14161A">SAT 13 FEB 2027 · 18:00—00:00</text>
    <text x="44" y="117" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#FF5722">CAIS ANNEX · WAREHOUSE 2 · FREE ENTRY</text>
    <text x="278" y="66" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="46" fill="#14161A">07</text>
    <text x="278" y="86" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="700" fill="#14161A">ADMIT ONE</text>
    <text x="278" y="110" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="700" fill="#14161A">№ 0417</text>
    <path d="M24 84 l14 -14 l14 14" fill="none" stroke="#14161A" stroke-width="5" transform="rotate(90 38 84)" />
  </svg>

  <!-- 12 · STOP 06 PATCH -->
  <svg v-else-if="kind === 'woven-patch'" viewBox="0 0 220 160" aria-hidden="true" focusable="false">
    <rect x="8" y="8" width="204" height="144" rx="28" fill="#FF5722" stroke="#14161A" stroke-width="5" />
    <rect x="18" y="18" width="184" height="124" rx="21" fill="none" stroke="#F6F6F2" stroke-width="7" />
    <rect x="26" y="26" width="168" height="108" rx="15" fill="none" stroke="#14161A" stroke-width="2.5" stroke-dasharray="4 4" />
    <g stroke="#14161A" stroke-width="1.5" opacity=".3">
      <path d="M14 46 L60 8 M14 76 L90 8 M14 106 L120 8 M14 136 L150 8 M44 152 L180 16 M80 152 L210 22 M116 152 L212 56 M152 152 L212 92 M186 152 L212 126" />
    </g>
    <text x="58" y="72" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="26" fill="#F6F6F2">STOP</text>
    <text x="58" y="120" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="48" fill="#14161A">06</text>
    <path d="M150 34 l8 17 l18 2 l-13 12 l4 18 l-17 -9 l-17 9 l4 -18 l-13 -12 l18 -2 z" fill="#E5F236" stroke="#14161A" stroke-width="4" stroke-linejoin="round" />
    <text x="150" y="112" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#14161A">WARSAW</text>
    <text x="150" y="126" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="700" fill="#F6F6F2">14.11.26 · ED.200</text>
  </svg>

  <!-- 13 · HOLO STICKER PACK -->
  <svg v-else-if="kind === 'sticker-pack'" viewBox="0 0 200 258" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="holo-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#22D3EE" />
        <stop offset=".42" stop-color="#A7F3D0" />
        <stop offset=".66" stop-color="#E5F236" />
        <stop offset="1" stop-color="#FF5722" />
      </linearGradient>
    </defs>
    <rect x="8" y="8" width="184" height="242" rx="12" fill="url(#holo-grad)" stroke="#14161A" stroke-width="6" />
    <circle cx="100" cy="22" r="7" fill="#1B1D21" />
    <text x="100" y="60" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="38" fill="#14161A">HOLO 12</text>
    <text x="100" y="76" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="700" fill="#14161A" letter-spacing="1">STICKER PACK · TRADEABLE</text>
    <rect x="20" y="84" width="160" height="154" rx="8" fill="#F6F6F2" stroke="#14161A" stroke-width="4" />
    <path d="M100 96 l9 19 l21 3 l-15 14 l4 21 l-19 -10 l-19 10 l4 -21 l-15 -14 l21 -3 z" fill="#E5F236" stroke="#14161A" stroke-width="4" stroke-linejoin="round" />
    <circle cx="52" cy="122" r="19" fill="#22D3EE" stroke="#14161A" stroke-width="4" />
    <path d="M44 122 h16 M52 114 v16" stroke="#14161A" stroke-width="4" stroke-linecap="round" />
    <rect x="128" y="104" width="38" height="38" rx="5" fill="#FF5722" stroke="#14161A" stroke-width="4" transform="rotate(9 147 123)" />
    <path d="M136 112 l22 20 M158 112 l-22 20" stroke="#14161A" stroke-width="4" transform="rotate(9 147 123)" />
    <path d="M40 168 h34 v26 h-34 z" fill="#14161A" />
    <text x="57" y="187" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="18" fill="#E5F236">K&amp;C</text>
    <path d="M138 168 c0 -14 28 -14 28 0 c0 12 -14 18 -14 24 c0 -6 -14 -12 -14 -24 z" fill="#FF5722" stroke="#14161A" stroke-width="4" />
    <path d="M52 212 q12 -14 24 0 q-12 14 -24 0 z M64 202 l0 20" fill="#22D3EE" stroke="#14161A" stroke-width="3.5" />
    <text x="128" y="216" font-family="Anton, Impact, sans-serif" font-size="19" fill="#14161A">6–14 CM</text>
    <text x="100" y="232" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="700" fill="#14161A">RUN OF 500 · $8</text>
  </svg>

  <!-- 14 · CHALK LINE SPRAY -->
  <svg v-else-if="kind === 'spray-can'" viewBox="0 0 104 280" aria-hidden="true" focusable="false">
    <rect x="34" y="14" width="36" height="26" rx="4" fill="#E5F236" stroke="#14161A" stroke-width="5" />
    <path d="M42 14 v-4 h20 v4" fill="#14161A" />
    <rect x="46" y="4" width="12" height="8" rx="2" fill="#14161A" />
    <path d="M22 60 q30 -22 60 0 v-16 q-30 -12 -60 0 z" fill="#E5F236" stroke="#14161A" stroke-width="5" stroke-linejoin="round" />
    <rect x="16" y="60" width="72" height="212" rx="14" fill="#F6F6F2" stroke="#14161A" stroke-width="6" />
    <rect x="16" y="122" width="72" height="96" fill="#E5F236" stroke="#14161A" stroke-width="5" />
    <rect x="16" y="238" width="72" height="34" rx="0" fill="#1B1D21" stroke="#14161A" stroke-width="5" />
    <path d="M16 252 h72" stroke="#22D3EE" stroke-width="6" />
    <text x="52" y="104" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="23" fill="#14161A">CHALK</text>
    <text x="52" y="150" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="27" fill="#14161A">LINE</text>
    <text x="52" y="172" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#14161A">SPRAY</text>
    <text x="52" y="190" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9.5" font-weight="700" fill="#14161A">200 ML · MATTE</text>
    <text x="52" y="208" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#FF5722">WASHES OFF</text>
    <circle cx="34" cy="92" r="5" fill="#22D3EE" /><circle cx="48" cy="84" r="4" fill="#22D3EE" /><circle cx="62" cy="92" r="6" fill="#22D3EE" /><circle cx="74" cy="82" r="3" fill="#22D3EE" />
    <path d="M26 70 v38" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".7" />
  </svg>

  <!-- fallback crate mark -->
  <svg v-else viewBox="0 0 200 200" aria-hidden="true" focusable="false">
    <rect x="16" y="16" width="168" height="168" rx="10" fill="#E5F236" stroke="#14161A" stroke-width="7" />
    <text x="100" y="118" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="72" fill="#14161A">K&amp;C</text>
  </svg>
</template>
