<script setup>
import { computed } from 'vue'

const props = defineProps({
  flavor: { type: Object, required: true },
  static: { type: Boolean, default: false },
})

let seq = 0
const uid = `can${(seq += 1)}-${props.flavor.id}-${Math.floor(Math.random() * 1e6)}`
const id = (name) => `${name}-${uid}`

const fullName = computed(() => props.flavor.fullName.toUpperCase())
// Pill grows with the flavor name so long names (Hibiscus Chill) still fit on the sleeve.
const pillW = computed(() => Math.min(104, Math.max(78, 26 + fullName.value.length * 4.7)))
const pillTextW = computed(() => pillW.value - 16)
</script>

<template>
  <svg class="can-art" viewBox="0 0 200 344" role="img" :aria-label="`Sola Coco ${flavor.fullName} slim can, 330 ml`">
    <defs>
      <linearGradient :id="id('body')" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" :stop-color="flavor.canBody[3]" />
        <stop offset="0.12" :stop-color="flavor.canBody[1]" />
        <stop offset="0.34" :stop-color="flavor.canBody[0]" />
        <stop offset="0.58" :stop-color="flavor.canBody[1]" />
        <stop offset="0.86" :stop-color="flavor.canBody[2]" />
        <stop offset="1" :stop-color="flavor.canBody[3]" />
      </linearGradient>
      <linearGradient :id="id('label')" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" :stop-color="flavor.canLabel[0]" />
        <stop offset="0.55" :stop-color="flavor.canLabel[1]" />
        <stop offset="1" :stop-color="flavor.canLabel[2]" />
      </linearGradient>
      <linearGradient :id="id('metal')" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#b9c7d0" />
        <stop offset="0.3" stop-color="#f4f9fc" />
        <stop offset="0.6" stop-color="#cfdae1" />
        <stop offset="0.85" stop-color="#fbfdfe" />
        <stop offset="1" stop-color="#9fb0bc" />
      </linearGradient>
      <linearGradient :id="id('shine')" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0" />
        <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.5" />
        <stop offset="1" stop-color="#ffffff" stop-opacity="0" />
      </linearGradient>
      <radialGradient :id="id('shadow')" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#04283a" stop-opacity="0.34" />
        <stop offset="1" stop-color="#04283a" stop-opacity="0" />
      </radialGradient>
      <clipPath :id="id('clip')">
        <path d="M43 56 L157 56 L157 298 Q157 311 142 313 L58 313 Q43 311 43 298 Z" />
      </clipPath>
    </defs>

    <!-- ground shadow -->
    <ellipse cx="100" cy="326" rx="70" ry="11" :fill="`url(#${id('shadow')})`" />

    <!-- body -->
    <path d="M43 56 L157 56 L157 298 Q157 311 142 313 L58 313 Q43 311 43 298 Z" :fill="`url(#${id('body')})`" />

    <!-- neck + rim -->
    <path d="M52 44 Q54 34 68 30 L132 30 Q146 34 148 44 L157 56 L43 56 Z" :fill="`url(#${id('metal')})`" />
    <ellipse cx="100" cy="30" rx="42" ry="8.5" fill="#e9f0f4" stroke="#a8b8c2" stroke-width="1" />
    <ellipse cx="100" cy="30.6" rx="35" ry="6.2" fill="#c9d6de" />
    <path d="M90 27.5 h18 a4 4 0 0 1 4 4 v3.5 a4 4 0 0 1 -4 4 h-18 a4 4 0 0 1 -4 -4 v-3.5 a4 4 0 0 1 4 -4 z" fill="#eef4f7" stroke="#93a6b2" stroke-width="0.9" />
    <ellipse cx="100" cy="33.6" rx="4.4" ry="2.6" fill="#8fa3b0" />

    <!-- label artwork -->
    <g :clip-path="`url(#${id('clip')})`">
      <rect x="43" y="64" width="114" height="230" :fill="`url(#${id('label')})`" />
      <!-- sunlit bloom -->
      <circle cx="100" cy="146" r="56" fill="#ffffff" fill-opacity="0.14" />
      <!-- wave bands -->
      <path d="M43 244 C70 232 88 252 112 242 C130 234 146 240 157 234 L157 294 L43 294 Z" fill="#ffffff" fill-opacity="0.13" />
      <path d="M43 262 C68 252 92 270 118 258 C136 250 148 258 157 252 L157 294 L43 294 Z" fill="#04283a" fill-opacity="0.14" />
      <!-- top and bottom trim -->
      <rect x="43" y="64" width="114" height="5" :fill="flavor.canZing" />
      <rect x="43" y="289" width="114" height="5" :fill="flavor.canZing" />

      <!-- micro line -->
      <text x="100" y="92" text-anchor="middle" font-family="'Instrument Sans', sans-serif" font-size="6.4" font-weight="600" letter-spacing="1.6" :fill="flavor.canInk" fill-opacity="0.9">COLD-PRESSED COCONUT WATER</text>

      <!-- wordmark -->
      <text x="100" y="140" text-anchor="middle" font-family="'Bricolage Grotesque', 'Instrument Sans', sans-serif" font-size="37" font-weight="800" letter-spacing="-1.4" :fill="flavor.canInk">SOLA</text>
      <text x="100" y="173" text-anchor="middle" font-family="'Bricolage Grotesque', 'Instrument Sans', sans-serif" font-size="37" font-weight="800" letter-spacing="-1.4" :fill="flavor.canInk">COCO</text>

      <!-- flavor pill -->
      <rect :x="100 - pillW / 2" y="184" :width="pillW" height="17" rx="8.5" :fill="flavor.pillBg" />
      <text x="100" y="195.6" text-anchor="middle" font-family="'Instrument Sans', sans-serif" font-size="6.6" font-weight="700" letter-spacing="0.6" :textLength="pillTextW" lengthAdjust="spacingAndGlyphs" :fill="flavor.pillInk">{{ fullName }}</text>

      <!-- small line -->
      <text x="100" y="222" text-anchor="middle" font-family="'Instrument Sans', sans-serif" font-size="6.6" font-weight="500" :fill="flavor.canInk" fill-opacity="0.92">Pressed green coconuts.</text>

      <!-- volume -->
      <text x="100" y="281" text-anchor="middle" font-family="'Instrument Sans', sans-serif" font-size="7.4" font-weight="600" letter-spacing="1.8" :fill="flavor.canInk" fill-opacity="0.9">330 ML</text>

      <!-- specular highlight -->
      <rect x="56" y="60" width="11" height="252" :fill="`url(#${id('shine')})`" />
      <rect x="150" y="60" width="3" height="252" fill="#ffffff" fill-opacity="0.28" />
    </g>

    <!-- base rim -->
    <path d="M43 298 Q43 311 58 313 L142 313 Q157 311 157 298 L157 304 Q157 316 142 318 L58 318 Q43 316 43 304 Z" :fill="`url(#${id('metal')})`" />
  </svg>
</template>
