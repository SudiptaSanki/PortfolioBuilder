<script setup>
// Five original lookbook poster plates — flat screenprint illustration, same
// ink keyline + palette as the drop-floor merch art. No bitmaps, no photos.
defineProps({ kind: { type: String, required: true } })
</script>

<template>
  <!-- 01 · SHUTTER RUN -->
  <svg v-if="kind === 'shutter-run'" viewBox="0 0 320 400" aria-hidden="true" focusable="false">
    <rect width="320" height="400" fill="#E5F236" />
    <g stroke="#14161A" stroke-width="2" opacity=".22">
      <path d="M0 40 H320 M0 80 H320 M0 120 H320 M0 160 H320 M0 200 H320 M0 240 H320 M0 280 H320 M0 320 H320 M0 360 H320" />
    </g>
    <circle cx="236" cy="88" r="58" fill="#FF5722" stroke="#14161A" stroke-width="5" />
    <g transform="rotate(-24 160 220)">
      <rect x="112" y="76" width="96" height="286" rx="48" fill="#1B1D21" stroke="#14161A" stroke-width="6" />
      <rect x="112" y="164" width="96" height="56" fill="#22D3EE" />
      <circle cx="160" cy="192" r="21" fill="#F6F6F2" stroke="#14161A" stroke-width="5" />
      <path d="M150 182 l10 20 l10 -20" fill="none" stroke="#14161A" stroke-width="5" stroke-linejoin="round" />
      <circle cx="134" cy="104" r="5" fill="#E5F236" /><circle cx="186" cy="104" r="5" fill="#E5F236" />
      <circle cx="134" cy="334" r="5" fill="#E5F236" /><circle cx="186" cy="334" r="5" fill="#E5F236" />
    </g>
    <rect x="0" y="300" width="320" height="100" fill="#14161A" />
    <text x="20" y="346" font-family="Anton, Impact, sans-serif" font-size="52" fill="#E5F236">SHUTTER</text>
    <text x="20" y="388" font-family="Anton, Impact, sans-serif" font-size="52" fill="#F6F6F2">RUN</text>
    <text x="246" y="388" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="700" fill="#22D3EE">LK-01 · WARSAW</text>
    <path d="M28 26 l8 17 l19 2 l-14 13 l4 19 l-17 -10 l-17 10 l4 -19 l-14 -13 l19 -2 z" fill="#14161A" />
  </svg>

  <!-- 02 · NIGHT SHIFT -->
  <svg v-else-if="kind === 'night-shift'" viewBox="0 0 320 400" aria-hidden="true" focusable="false">
    <rect width="320" height="400" fill="#1B1D21" />
    <circle cx="222" cy="94" r="64" fill="#22D3EE" />
    <circle cx="252" cy="76" r="56" fill="#1B1D21" />
    <g fill="#E5F236">
      <circle cx="48" cy="60" r="4" /><circle cx="96" cy="118" r="3" /><circle cx="150" cy="44" r="3" /><circle cx="286" cy="164" r="4" /><circle cx="40" cy="176" r="3" />
    </g>
    <g transform="translate(56 118)">
      <path d="M52 60 C52 6 72 -8 92 -8 C112 -8 132 6 132 60" fill="none" stroke="#F6F6F2" stroke-width="11" stroke-linecap="round" />
      <rect x="8" y="54" width="168" height="164" rx="5" fill="#F6F6F2" stroke="#14161A" stroke-width="6" />
      <rect x="8" y="188" width="168" height="14" fill="#FF5722" stroke="#14161A" stroke-width="5" />
      <rect x="60" y="78" width="64" height="46" rx="4" fill="#22D3EE" stroke="#14161A" stroke-width="5" />
      <path d="M60 78 l32 24 l32 -24 M60 124 l32 -24 l32 24 M92 102 v24" fill="none" stroke="#14161A" stroke-width="5" stroke-linejoin="round" />
      <text x="92" y="158" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="27" fill="#14161A">NIGHT SHIFT</text>
      <text x="92" y="176" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="700" fill="#FF5722" letter-spacing="2">01:00 · BERLIN</text>
    </g>
    <rect x="0" y="330" width="320" height="70" fill="#22D3EE" />
    <text x="20" y="376" font-family="Anton, Impact, sans-serif" font-size="46" fill="#14161A">NIGHT SHIFT</text>
    <text x="300" y="376" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#14161A">LK-02</text>
  </svg>

  <!-- 03 · STOP 06 -->
  <svg v-else-if="kind === 'stop-six'" viewBox="0 0 320 400" aria-hidden="true" focusable="false">
    <rect width="320" height="400" fill="#FF5722" />
    <g stroke="#14161A" stroke-width="2.5" opacity=".3">
      <path d="M0 0 L320 400 M40 0 L360 400 M-40 0 L280 400 M0 40 L320 440" />
    </g>
    <rect x="22" y="22" width="276" height="356" rx="22" fill="none" stroke="#F6F6F2" stroke-width="8" />
    <rect x="36" y="36" width="248" height="328" rx="14" fill="none" stroke="#14161A" stroke-width="3" stroke-dasharray="6 6" />
    <text x="160" y="70" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="27" fill="#14161A">STOP SIX · WARSAW</text>
    <text x="160" y="248" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="196" fill="#F6F6F2">06</text>
    <text x="160" y="248" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="196" fill="none" stroke="#14161A" stroke-width="5">06</text>
    <path d="M160 282 l11 24 l26 4 l-19 18 l5 26 l-23 -13 l-23 13 l5 -26 l-19 -18 l26 -4 z" fill="#E5F236" stroke="#14161A" stroke-width="4.5" stroke-linejoin="round" />
    <text x="160" y="362" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="700" fill="#14161A" letter-spacing="0.4">14 NOV 2026 · PRAGA LOCKERS · LK-03</text>
  </svg>

  <!-- 04 · HOLO TRADE -->
  <svg v-else-if="kind === 'holo-trade'" viewBox="0 0 320 400" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="look-holo" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#22D3EE" />
        <stop offset=".45" stop-color="#E5F236" />
        <stop offset="1" stop-color="#FF5722" />
      </linearGradient>
    </defs>
    <rect width="320" height="400" fill="#22D3EE" />
    <rect x="18" y="18" width="284" height="364" rx="16" fill="url(#look-holo)" stroke="#14161A" stroke-width="6" />
    <g stroke="#14161A" stroke-width="5" stroke-linejoin="round">
      <path d="M84 74 l16 34 l38 5 l-28 26 l7 38 l-33 -18 l-33 18 l7 -38 l-28 -26 l38 -5 z" fill="#F6F6F2" />
      <circle cx="212" cy="104" r="44" fill="#14161A" />
      <text x="212" y="121" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="44" fill="#E5F236">K&amp;C</text>
      <path d="M70 268 q20 -42 46 -2 q-22 30 -46 2 z M100 244 l0 46" fill="#FF5722" />
      <rect x="168" y="212" width="88" height="88" rx="12" fill="#F6F6F2" transform="rotate(10 212 256)" />
      <path d="M186 224 l54 70 M240 224 l-54 70" transform="rotate(10 212 256)" />
    </g>
    <rect x="0" y="318" width="320" height="82" fill="#14161A" />
    <text x="20" y="358" font-family="Anton, Impact, sans-serif" font-size="44" fill="#E5F236">HOLO TRADE</text>
    <text x="22" y="384" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="700" fill="#F6F6F2">12 DIE-CUTS · TAIWAN STOPS · LK-04</text>
  </svg>

  <!-- 05 · DUST & DENIM -->
  <svg v-else viewBox="0 0 320 400" aria-hidden="true" focusable="false">
    <rect width="320" height="400" fill="#14161A" />
    <rect x="0" y="0" width="320" height="8" fill="#E5F236" />
    <text x="20" y="74" font-family="Anton, Impact, sans-serif" font-size="57" fill="#E5F236">DUST &amp;</text>
    <text x="20" y="130" font-family="Anton, Impact, sans-serif" font-size="57" fill="#F6F6F2">DENIM</text>
    <rect x="20" y="152" width="130" height="152" fill="#22D3EE" stroke="#F6F6F2" stroke-width="4" />
    <circle cx="85" cy="212" r="36" fill="#FF5722" stroke="#14161A" stroke-width="5" />
    <path d="M20 276 L70 238 L104 270 L140 246 V304 H20 Z" fill="#1B1D21" stroke="#14161A" stroke-width="4" />
    <rect x="164" y="152" width="136" height="70" fill="#F6F6F2" stroke="#14161A" stroke-width="4" />
    <text x="176" y="184" font-family="Anton, Impact, sans-serif" font-size="26" fill="#14161A">AUTUMN</text>
    <text x="176" y="208" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#FF5722">CUT · 64 PP · A4</text>
    <rect x="164" y="234" width="136" height="70" fill="#E5F236" stroke="#14161A" stroke-width="4" />
    <text x="176" y="266" font-family="Anton, Impact, sans-serif" font-size="26" fill="#14161A">5 CITIES</text>
    <text x="176" y="290" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" fill="#14161A">SEOUL · LISBON · +3</text>
    <path d="M20 330 H300" stroke="#F6F6F2" stroke-width="2" />
    <text x="20" y="362" font-family="'JetBrains Mono', monospace" font-size="13" font-weight="700" fill="#22D3EE">LOOKBOOK 05 — SHOT BEFORE DOORS</text>
    <text x="300" y="362" text-anchor="end" font-family="Anton, Impact, sans-serif" font-size="22" fill="#E5F236">LK-05</text>
    <path d="M20 380 H300" stroke="#F6F6F2" stroke-width="2" />
  </svg>
</template>
