<script setup>
// Twelve bespoke mini artworks, one per release — hand-authored inline SVG on a
// 240×150 canvas. Purely decorative (aria-hidden); each uses the project's own
// palette from data/releases.js. No external images, no canvas, no runtime cost.
defineProps({
  name: { type: String, required: true },
})
</script>

<template>
  <!-- 01 · Sundial — darkroom safelight and a developing print -->
  <svg v-if="name === 'sundial'" class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="sd-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2C3268" /><stop offset="1" stop-color="#181B3B" /></linearGradient>
      <radialGradient id="sd-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#F2A93B" stop-opacity=".95" /><stop offset=".6" stop-color="#F2A93B" stop-opacity=".22" /><stop offset="1" stop-color="#F2A93B" stop-opacity="0" /></radialGradient>
      <linearGradient id="sd-photo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6EEDC" /><stop offset="1" stop-color="#E4B274" /></linearGradient>
    </defs>
    <rect width="240" height="150" fill="url(#sd-bg)" />
    <circle cx="178" cy="40" r="68" fill="url(#sd-glow)" />
    <circle cx="178" cy="40" r="25" fill="#F2A93B" />
    <circle cx="178" cy="40" r="36" fill="none" stroke="#F6EEDC" stroke-opacity=".4" stroke-width="1.4" stroke-dasharray="2 5" />
    <g transform="rotate(-7 84 82)">
      <rect x="32" y="40" width="104" height="84" rx="6" fill="#F6EEDC" />
      <rect x="38" y="46" width="92" height="64" rx="2" fill="url(#sd-photo)" />
      <circle cx="60" cy="64" r="7" fill="#C8402F" />
      <path d="M38 110 L70 78 L90 97 L106 84 L130 110 Z" fill="#C8402F" opacity=".88" />
      <rect x="40" y="116" width="46" height="3.4" rx="1.7" fill="#22264C" opacity=".55" />
    </g>
    <g stroke="#F6EEDC" stroke-opacity=".55" stroke-width="2" stroke-linecap="round">
      <path d="M18 28v7" /><path d="M30 32l3-6" /><path d="M10 34l5-5" />
    </g>
    <circle cx="30" cy="128" r="9" fill="none" stroke="#C8402F" stroke-width="2.6" />
    <circle cx="30" cy="128" r="3" fill="#C8402F" />
  </svg>

  <!-- 02 · Ori & Oven — stamped loaf mark -->
  <svg v-else-if="name === 'ori-oven'" class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="oo-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6E8D2" /><stop offset="1" stop-color="#E8CEAB" /></linearGradient>
      <radialGradient id="oo-loaf" cx=".4" cy=".34" r=".75"><stop offset="0" stop-color="#E9B26D" /><stop offset=".68" stop-color="#C97B3B" /><stop offset="1" stop-color="#96562A" /></radialGradient>
    </defs>
    <rect width="240" height="150" fill="url(#oo-bg)" />
    <g fill="none" stroke="#6B4A32" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round">
      <path d="M76 46c-7-8 7-12 0-20" /><path d="M102 42c-7-8 7-12 0-20" /><path d="M128 46c-7-8 7-12 0-20" />
    </g>
    <circle cx="104" cy="92" r="46" fill="url(#oo-loaf)" />
    <path d="M70 74c20 9 46 9 68 0" fill="none" stroke="#F3E7D3" stroke-width="4.4" stroke-linecap="round" opacity=".92" />
    <path d="M76 92c18 9 38 9 56 0" fill="none" stroke="#6B4A32" stroke-width="3.4" stroke-linecap="round" />
    <path d="M86 108c14 6 28 6 40 0" fill="none" stroke="#6B4A32" stroke-width="3.4" stroke-linecap="round" opacity=".7" />
    <circle cx="188" cy="94" r="27" fill="none" stroke="#3F37C9" stroke-width="3.2" />
    <circle cx="188" cy="94" r="20" fill="none" stroke="#3F37C9" stroke-width="1.5" stroke-dasharray="2 4" />
    <circle cx="188" cy="94" r="6.5" fill="#3F37C9" />
    <g fill="#6B4A32" opacity=".35">
      <circle cx="30" cy="118" r="2" /><circle cx="42" cy="130" r="1.6" /><circle cx="24" cy="100" r="1.6" /><circle cx="206" cy="32" r="2" /><circle cx="220" cy="46" r="1.5" />
    </g>
  </svg>

  <!-- 03 · Glasshouse FM — glass dome and tuning dial -->
  <svg v-else-if="name === 'glasshouse'" class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="gh-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#242B59" /><stop offset="1" stop-color="#131734" /></linearGradient>
      <linearGradient id="gh-dome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9FE3D0" stop-opacity=".92" /><stop offset=".55" stop-color="#6C5CE7" stop-opacity=".58" /><stop offset="1" stop-color="#9FE3D0" stop-opacity=".24" /></linearGradient>
    </defs>
    <rect width="240" height="150" fill="url(#gh-bg)" />
    <ellipse cx="120" cy="82" rx="100" ry="30" fill="none" stroke="#6C5CE7" stroke-width="1.6" stroke-opacity=".8" transform="rotate(-14 120 82)" />
    <circle cx="31" cy="108" r="5.4" fill="#D9F26B" />
    <g fill="none" stroke="#9FE3D0" stroke-width="2.2" stroke-linecap="round" opacity=".85">
      <path d="M22 32a18 18 0 0 1 24 0" /><path d="M15 23a28 28 0 0 1 38 0" />
    </g>
    <path d="M60 102a60 60 0 0 1 120 0z" fill="url(#gh-dome)" stroke="#EAF3FF" stroke-opacity=".65" stroke-width="1.6" />
    <path d="M80 90c8-20 30-34 54-34" fill="none" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="3.2" stroke-linecap="round" />
    <rect x="50" y="100" width="140" height="9" rx="4.5" fill="#EAF3FF" opacity=".92" />
    <path d="M120 60l15 30" stroke="#D9F26B" stroke-width="3.2" stroke-linecap="round" />
    <circle cx="120" cy="60" r="5.4" fill="#D9F26B" />
    <g stroke="#9FE3D0" stroke-width="2.6" stroke-linecap="round">
      <path d="M94 142v-7" /><path d="M110 142v-12" /><path d="M126 142v-17" /><path d="M142 142v-10" /><path d="M158 142v-5" />
    </g>
  </svg>

  <!-- 04 · Fold.js — fanned spring layers and the curve that snaps them -->
  <svg v-else-if="name === 'fold'" class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="fd-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4F6FF" /><stop offset="1" stop-color="#D9E2FB" /></linearGradient>
      <pattern id="fd-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#3F37C9" /></pattern>
    </defs>
    <rect width="240" height="150" fill="url(#fd-bg)" />
    <rect width="240" height="150" fill="url(#fd-dots)" opacity=".3" />
    <rect x="84" y="40" width="74" height="54" rx="11" fill="#C9D6F5" transform="rotate(-24 121 67)" />
    <rect x="84" y="40" width="74" height="54" rx="11" fill="#6C5CE7" transform="rotate(-12 121 67)" />
    <rect x="84" y="40" width="74" height="54" rx="11" fill="#3F37C9" />
    <rect x="96" y="54" width="30" height="5" rx="2.5" fill="#F4F7FF" opacity=".9" />
    <rect x="96" y="64" width="46" height="4" rx="2" fill="#F4F7FF" opacity=".5" />
    <rect x="84" y="40" width="74" height="54" rx="11" fill="#FF7A6B" opacity=".94" transform="rotate(12 121 67)" />
    <rect x="84" y="40" width="74" height="54" rx="11" fill="none" stroke="#F4F7FF" stroke-width="1.6" transform="rotate(24 121 67)" />
    <path d="M14 130c22-26 30 10 48-12s26 8 44-10 26 8 44-10 30 6 48-14" fill="none" stroke="#FF7A6B" stroke-width="3.2" stroke-linecap="round" />
    <circle cx="198" cy="84" r="7.4" fill="#FF7A6B" stroke="#F4F7FF" stroke-width="2.6" />
  </svg>

  <!-- 05 · Tally — a bill split down the middle, settled -->
  <svg v-else-if="name === 'tally'" class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="tl-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E6F8F0" /><stop offset="1" stop-color="#C9EDE0" /></linearGradient>
    </defs>
    <rect width="240" height="150" fill="url(#tl-bg)" />
    <circle cx="104" cy="80" r="42" fill="#2FAE7E" />
    <path d="M104 38a42 42 0 0 1 0 84z" fill="#FF8A65" />
    <path d="M104 38v84" stroke="#24306B" stroke-width="3" stroke-dasharray="5 5" />
    <circle cx="104" cy="80" r="27" fill="none" stroke="#FFFFFF" stroke-opacity=".85" stroke-width="2.4" stroke-dasharray="3 6" />
    <circle cx="168" cy="56" r="17" fill="#24306B" />
    <circle cx="168" cy="56" r="10" fill="none" stroke="#DFF7EC" stroke-width="2.2" />
    <circle cx="186" cy="90" r="17" fill="#2FAE7E" />
    <path d="M179 90l5 5 9-11" fill="none" stroke="#DFF7EC" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
    <g stroke="#24306B" stroke-width="3.2" stroke-linecap="round">
      <path d="M28 118v20" /><path d="M40 118v20" /><path d="M52 118v20" /><path d="M64 118v20" /><path d="M22 132l48-14" />
    </g>
  </svg>

  <!-- 06 · Rill & Reed — the river line and its reeds -->
  <svg v-else-if="name === 'rill-reed'" class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="rr-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E3F6F1" /><stop offset="1" stop-color="#C6EBEF" /></linearGradient>
    </defs>
    <rect width="240" height="150" fill="url(#rr-bg)" />
    <circle cx="46" cy="30" r="12" fill="#FFFFFF" opacity=".8" />
    <path d="M-10 46c40-22 70 18 112 2s74-26 148-4v18c-64-16-96 6-146 22S36 66-10 78z" fill="#1E8E9C" />
    <path d="M-10 100c46-20 72 16 118 0s76-22 142-6v22c-58-12-96 8-142 20S32 110-10 120z" fill="#16405E" opacity=".88" />
    <path d="M-10 70c46-16 74 18 116 2s74-18 144-2" fill="none" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="2.4" stroke-linecap="round" />
    <path d="M-10 92c46-12 74 16 116 2s74-16 144-2" fill="none" stroke="#5E9E63" stroke-width="2.4" stroke-linecap="round" />
    <g stroke="#5E9E63" stroke-width="3" stroke-linecap="round" fill="none">
      <path d="M174 134c2-30 2-52-2-76" /><path d="M194 136c4-26 8-46 16-64" /><path d="M212 138c0-24 2-40 8-56" />
    </g>
    <g fill="#6B4A32">
      <ellipse cx="171" cy="52" rx="4.6" ry="11" transform="rotate(-4 171 52)" /><ellipse cx="211" cy="74" rx="4.6" ry="11" transform="rotate(12 211 74)" /><ellipse cx="221" cy="78" rx="4" ry="9" transform="rotate(14 221 78)" />
    </g>
  </svg>

  <!-- 07 · Tidepool — pools, a starfish and rising bubbles -->
  <svg v-else-if="name === 'tidepool'" class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="tp-bg" cx=".5" cy=".4" r=".85"><stop offset="0" stop-color="#26527C" /><stop offset="1" stop-color="#122642" /></radialGradient>
    </defs>
    <rect width="240" height="150" fill="url(#tp-bg)" />
    <ellipse cx="88" cy="84" rx="74" ry="44" fill="#4AD0D8" />
    <ellipse cx="88" cy="84" rx="58" ry="33" fill="#2E8B67" />
    <ellipse cx="88" cy="84" rx="40" ry="22" fill="#4AD0D8" opacity=".85" />
    <ellipse cx="88" cy="80" rx="24" ry="12" fill="none" stroke="#EAF6FF" stroke-opacity=".6" stroke-width="2" />
    <g transform="translate(152 60) rotate(14)" fill="#FF8FB1">
      <path d="M0-25 6-7 23-6 9 4 14 21 0 11-14 21-9 4-23-6-6-7z" />
      <circle r="4" fill="#152B4A" opacity=".35" />
    </g>
    <g fill="none" stroke="#EAF6FF" stroke-opacity=".75" stroke-width="2">
      <circle cx="198" cy="104" r="7" /><circle cx="210" cy="84" r="4" /><circle cx="184" cy="120" r="3.4" /><circle cx="34" cy="38" r="6" /><circle cx="50" cy="24" r="3.4" />
    </g>
    <path d="M0 134c16-8 28 8 44 0s28 8 44 0 28 8 44 0 28 8 44 0 28 8 44 0 28 8 44 0" fill="none" stroke="#4AD0D8" stroke-width="2.6" opacity=".8" />
  </svg>

  <!-- 08 · Loom Pass — a woven membership pass with a punched hole -->
  <svg v-else-if="name === 'loom-pass'" class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="lp-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F1F3FC" /><stop offset="1" stop-color="#DAE0F7" /></linearGradient>
      <linearGradient id="lp-card" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4C45D8" /><stop offset="1" stop-color="#2B2496" /></linearGradient>
      <pattern id="lp-weave" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 6h12M6 0v12" stroke="#3F37C9" stroke-opacity=".32" stroke-width="2.4" /></pattern>
    </defs>
    <rect width="240" height="150" fill="url(#lp-bg)" />
    <rect x="0" y="0" width="58" height="150" fill="url(#lp-weave)" />
    <g transform="rotate(-8 132 78)">
      <rect x="52" y="34" width="160" height="88" rx="14" fill="url(#lp-card)" />
      <rect x="52" y="34" width="160" height="88" rx="14" fill="none" stroke="#F3C74F" stroke-width="2.4" />
      <circle cx="68" cy="78" r="7" fill="#EEF1FA" />
      <rect x="88" y="56" width="66" height="7" rx="3.5" fill="#EEF1FA" />
      <rect x="88" y="70" width="44" height="5" rx="2.5" fill="#EEF1FA" opacity=".55" />
      <path d="M88 100h92" stroke="#F3C74F" stroke-width="2.4" stroke-dasharray="3 6" stroke-linecap="round" />
      <circle cx="186" cy="100" r="11" fill="#F3C74F" />
      <path d="M181 100l4 4 7-8" stroke="#2B2496" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    </g>
    <path d="M26 28c22-14 34 8 54-6" fill="none" stroke="#E78FB3" stroke-width="3" stroke-linecap="round" />
  </svg>

  <!-- 09 · Halo Icons — a tile grid with one icon haloed -->
  <svg v-else-if="name === 'halo'" class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="hl-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F5F6FE" /><stop offset="1" stop-color="#DFE4FA" /></linearGradient>
    </defs>
    <rect width="240" height="150" fill="url(#hl-bg)" />
    <g fill="#FFFFFF" stroke="#D9DFF6" stroke-width="1.4">
      <rect x="28" y="28" width="38" height="38" rx="12" /><rect x="76" y="28" width="38" height="38" rx="12" /><rect x="124" y="28" width="38" height="38" rx="12" /><rect x="172" y="28" width="38" height="38" rx="12" />
      <rect x="28" y="82" width="38" height="38" rx="12" /><rect x="124" y="82" width="38" height="38" rx="12" /><rect x="172" y="82" width="38" height="38" rx="12" />
    </g>
    <g fill="none" stroke="#23264A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="47" cy="47" r="9" />
      <rect x="86" y="38" width="18" height="18" rx="3" />
      <path d="M143 36l11 18h-22z" />
      <path d="M191 38v18M182 47h18" />
      <path d="M36 101h20M36 110h13" />
      <path d="M135 101h16v16h-16z" />
      <path d="M182 110l8-10 8 10" />
      <path d="M186 46l4-4 8 8" />
    </g>
    <circle cx="95" cy="101" r="24" fill="#FFFFFF" />
    <circle cx="95" cy="101" r="24" fill="none" stroke="#6C5CE7" stroke-width="4" />
    <path d="M95 89l3.6 8.4L107 101l-8.4 3.6L95 113l-3.6-8.4L83 101l8.4-3.6z" fill="#6C5CE7" />
    <circle cx="120" cy="76" r="4.4" fill="#7FE0C8" />
    <circle cx="68" cy="80" r="3" fill="#6C5CE7" opacity=".55" />
  </svg>

  <!-- 10 · Nine Yards — running lanes and three runners -->
  <svg v-else-if="name === 'nine-yards'" class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="ny-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#263670" /><stop offset="1" stop-color="#161E42" /></linearGradient>
    </defs>
    <rect width="240" height="150" fill="url(#ny-bg)" />
    <g fill="none" stroke-linecap="round">
      <path d="M-10 92C50 48 130 36 250 44" stroke="#FF6B5A" stroke-width="11" />
      <path d="M-10 114C56 74 136 64 250 72" stroke="#79B7F2" stroke-width="11" />
      <path d="M-10 136C62 100 142 92 250 100" stroke="#FFE3B3" stroke-width="11" />
    </g>
    <path d="M-10 125C56 87 136 77 250 85" fill="none" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="2" stroke-dasharray="10 12" stroke-linecap="round" />
    <circle cx="86" cy="55" r="9" fill="#161E42" /><circle cx="86" cy="55" r="5.4" fill="#FFFFFF" />
    <circle cx="152" cy="74" r="9" fill="#161E42" /><circle cx="152" cy="74" r="5.4" fill="#FF6B5A" />
    <circle cx="198" cy="99" r="9" fill="#161E42" /><circle cx="198" cy="99" r="5.4" fill="#7FE0C8" />
    <path d="M30 24l10 6-10 6" fill="none" stroke="#FFE3B3" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M48 24l10 6-10 6" fill="none" stroke="#FFE3B3" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
  </svg>

  <!-- 11 · Wavelength — a spinning sleeve and its waveform -->
  <svg v-else-if="name === 'wavelength'" class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="wl-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#272C5E" /><stop offset="1" stop-color="#131733" /></linearGradient>
      <radialGradient id="wl-vinyl" cx=".42" cy=".34" r=".75"><stop offset="0" stop-color="#363D76" /><stop offset="1" stop-color="#11142D" /></radialGradient>
    </defs>
    <rect width="240" height="150" fill="url(#wl-bg)" />
    <circle cx="94" cy="78" r="55" fill="url(#wl-vinyl)" />
    <g fill="none" stroke="#4B6BFB" stroke-opacity=".6" stroke-width="1.6">
      <circle cx="94" cy="78" r="45" /><circle cx="94" cy="78" r="37" /><circle cx="94" cy="78" r="29" />
    </g>
    <circle cx="94" cy="78" r="18" fill="#FFB56B" />
    <circle cx="94" cy="78" r="4.5" fill="#131733" />
    <path d="M94 30a48 48 0 0 1 34 14" fill="none" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="3" stroke-linecap="round" />
    <g stroke="#C1B2FF" stroke-width="3.4" stroke-linecap="round">
      <path d="M166 78v-8" /><path d="M176 78v-20" /><path d="M186 78v-30" /><path d="M196 78v-16" /><path d="M206 78v-26" /><path d="M216 78v-10" /><path d="M226 78v-4" />
      <path d="M166 88v8" /><path d="M176 88v16" /><path d="M186 88v22" /><path d="M196 88v12" /><path d="M206 88v18" /><path d="M216 88v8" /><path d="M226 88v4" />
    </g>
    <circle cx="186" cy="38" r="4.4" fill="#FFB56B" />
  </svg>

  <!-- 12 · Yearbox — the little folder that started this page -->
  <svg v-else class="art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="yb-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#DCD9FF" /><stop offset="1" stop-color="#C4EFE6" /></linearGradient>
      <linearGradient id="yb-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".96" /><stop offset="1" stop-color="#EDF1FF" stop-opacity=".78" /></linearGradient>
    </defs>
    <rect width="240" height="150" fill="url(#yb-bg)" />
    <rect x="80" y="34" width="32" height="36" rx="7" fill="#FF7A6B" transform="rotate(-10 96 52)" />
    <rect x="104" y="28" width="32" height="36" rx="7" fill="#FFD65A" transform="rotate(4 120 46)" />
    <rect x="128" y="34" width="32" height="36" rx="7" fill="#7FE0C8" transform="rotate(14 144 52)" />
    <rect x="60" y="54" width="120" height="78" rx="17" fill="url(#yb-glass)" stroke="#FFFFFF" stroke-width="2" />
    <rect x="60" y="54" width="120" height="32" rx="16" fill="#6C5CE7" opacity=".93" />
    <path d="M72 86h96" stroke="#3F37C9" stroke-width="3" stroke-dasharray="3 6" stroke-linecap="round" />
    <circle cx="152" cy="86" r="9.4" fill="#3F37C9" /><circle cx="152" cy="86" r="3.6" fill="#EAF0FA" />
    <rect x="76" y="100" width="46" height="6" rx="3" fill="#3F37C9" opacity=".55" />
    <rect x="76" y="112" width="28" height="5" rx="2.5" fill="#3F37C9" opacity=".3" />
    <path d="M38 40l3.4 8.6L50 52l-8.6 3.4L38 64l-3.4-8.6L26 52l8.6-3.4z" fill="#FFFFFF" />
    <path d="M196 96l2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4 6-2.4z" fill="#3F37C9" />
    <circle cx="32" cy="100" r="4" fill="#6C5CE7" opacity=".6" />
    <circle cx="206" cy="34" r="5" fill="#7FE0C8" />
  </svg>
</template>
