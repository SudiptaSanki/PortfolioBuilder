<script setup>
// Graceful fallback for ?no3d or browsers without WebGL: an illustrated
// architectural section of the active room (SVG), plus plain buttons for the
// room's brass artifacts so every ledger clue stays reachable.
import { computed, ref } from 'vue'
import { ROOMS, CLUES } from '../data/estate.js'
import { store } from '../store.js'
import { Flame, MoonStar } from 'lucide-vue-next'

const room = computed(() => ROOMS[store.activeRoom] || ROOMS[0])
const clues = computed(() => CLUES.filter((c) => c.room === room.value.id))
const glow = ref({ x: 70, y: 55 })
function move(e) {
  const r = e.currentTarget.getBoundingClientRect()
  glow.value = { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }
}
</script>

<template>
  <div
    class="static-hall"
    :class="[`mode--${store.mode}`, `room--${room.id}`]"
    :style="{ '--gx': glow.x + '%', '--gy': glow.y + '%' }"
    @pointermove="move"
  >
    <svg class="static-hall__art" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" role="img" :aria-label="`Illustrated architectural section of ${room.proper}`">
      <defs>
        <linearGradient id="sh-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--sh-top)" />
          <stop offset="0.55" stop-color="var(--sh-mid)" />
          <stop offset="1" stop-color="var(--sh-low)" />
        </linearGradient>
        <linearGradient id="sh-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--sh-floor-a)" />
          <stop offset="1" stop-color="var(--sh-floor-b)" />
        </linearGradient>
        <radialGradient id="sh-warm" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="var(--sh-glow)" stop-opacity="0.9" />
          <stop offset="0.45" stop-color="var(--sh-glow)" stop-opacity="0.28" />
          <stop offset="1" stop-color="var(--sh-glow)" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="sh-arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--sh-wall-a)" />
          <stop offset="1" stop-color="var(--sh-wall-b)" />
        </linearGradient>
        <pattern id="sh-check" width="120" height="120" patternUnits="userSpaceOnUse">
          <rect width="120" height="120" fill="var(--sh-tile-b)" />
          <rect width="60" height="60" fill="var(--sh-tile-a)" />
          <rect x="60" y="60" width="60" height="60" fill="var(--sh-tile-a)" />
        </pattern>
        <pattern id="sh-parquet" width="120" height="60" patternUnits="userSpaceOnUse">
          <rect width="120" height="60" fill="var(--sh-tile-b)" />
          <rect width="58" height="26" fill="var(--sh-tile-a)" />
          <rect x="60" y="32" width="58" height="26" fill="var(--sh-tile-a)" />
        </pattern>
        <pattern id="sh-flag" width="160" height="80" patternUnits="userSpaceOnUse">
          <rect width="160" height="80" fill="var(--sh-tile-b)" />
          <rect x="4" y="4" width="72" height="34" rx="5" fill="var(--sh-tile-a)" />
          <rect x="84" y="4" width="72" height="34" rx="5" fill="var(--sh-tile-a)" />
          <rect x="4" y="42" width="152" height="34" rx="5" fill="var(--sh-tile-a)" />
        </pattern>
        <pattern id="sh-books" width="34" height="90" patternUnits="userSpaceOnUse">
          <rect width="34" height="90" fill="var(--sh-wall-b)" />
          <rect x="2" y="10" width="8" height="78" fill="#6d3a32" />
          <rect x="11" y="4" width="7" height="84" fill="#3d5a52" />
          <rect x="19" y="14" width="9" height="74" fill="#5a4630" />
          <rect x="0" y="86" width="34" height="4" fill="#2a1c13" />
        </pattern>
      </defs>

      <!-- background -->
      <rect width="1440" height="900" fill="url(#sh-bg)" />
      <!-- pointer-tracked lantern glow -->
      <ellipse :cx="glow.x + '%'" :cy="glow.y + '%'" rx="420" ry="300" fill="url(#sh-warm)" opacity="0.55" />

      <!-- far wall: colonnade of arched openings -->
      <g>
        <path d="M120 560 L120 250 A120 120 0 0 1 360 250 L360 560 Z" fill="url(#sh-arch)" opacity="0.9" />
        <path d="M420 560 L420 250 A120 120 0 0 1 660 250 L660 560 Z" fill="url(#sh-arch)" opacity="0.96" />
        <path d="M780 560 L780 250 A120 120 0 0 1 1020 250 L1020 560 Z" fill="url(#sh-arch)" opacity="0.9" />
        <path d="M1140 560 L1140 250 A90 90 0 0 1 1320 250 L1320 560 Z" fill="url(#sh-arch)" opacity="0.85" />
        <!-- moon / night glimpse inside arches -->
        <circle cx="540" cy="290" r="46" fill="var(--sh-moon)" opacity="0.75" />
        <circle cx="540" cy="290" r="120" fill="url(#sh-warm)" opacity="0.25" />
      </g>

      <!-- room-specific furniture silhouettes -->
      <g v-if="room.id === 'foyer'">
        <g fill="var(--sh-wall-b)" opacity="0.95">
          <rect x="120" y="120" width="76" height="440" />
          <rect x="1244" y="120" width="76" height="440" />
          <rect x="110" y="104" width="96" height="22" />
          <rect x="1234" y="104" width="96" height="22" />
        </g>
        <!-- chandelier -->
        <g :transform="`translate(720 190)`">
          <line x1="0" y1="-190" x2="0" y2="0" stroke="#C98B3E" stroke-width="3" />
          <ellipse rx="150" ry="22" fill="none" stroke="#C98B3E" stroke-width="7" />
          <g fill="#F6C784" opacity="0.95">
            <circle cx="-150" cy="-6" r="7" /><circle cx="-100" cy="12" r="7" /><circle cx="-50" cy="20" r="7" /><circle cx="0" cy="22" r="7" />
            <circle cx="50" cy="20" r="7" /><circle cx="100" cy="12" r="7" /><circle cx="150" cy="-6" r="7" />
          </g>
          <ellipse cy="10" rx="230" ry="100" fill="url(#sh-warm)" opacity="0.65" />
        </g>
        <!-- centre table with cloche -->
        <g :transform="`translate(640 560)`">
          <ellipse cy="4" rx="96" ry="16" fill="#26313c" />
          <rect x="-18" y="-2" width="36" height="120" fill="#2a1c13" />
          <rect x="-70" y="-56" width="140" height="12" fill="#3c4855" />
          <path d="M-36 -56 L-36 -120 A36 36 0 0 1 36 -120 L36 -56 Z" fill="var(--sh-glass)" opacity="0.25" stroke="#C98B3E" stroke-width="2" />
          <circle cx="0" cy="-96" r="46" fill="url(#sh-warm)" opacity="0.7" />
        </g>
      </g>

      <g v-else-if="room.id === 'library'">
        <!-- tall shelving -->
        <rect x="86" y="60" width="250" height="500" fill="url(#sh-books)" />
        <rect x="1104" y="60" width="250" height="500" fill="url(#sh-books)" />
        <rect x="86" y="60" width="250" height="500" fill="none" stroke="#2a1c13" stroke-width="8" />
        <rect x="1104" y="60" width="250" height="500" fill="none" stroke="#2a1c13" stroke-width="8" />
        <!-- window glow -->
        <path d="M600 560 L600 230 A120 120 0 0 1 840 230 L840 560 Z" fill="var(--sh-moon)" opacity="0.35" />
        <circle cx="720" cy="290" r="44" fill="var(--sh-moon)" opacity="0.9" />
        <path d="M600 560 L840 620 M600 500 L840 540" stroke="var(--sh-moon)" stroke-width="2" opacity="0.25" />
        <!-- reading table + lamp -->
        <g :transform="`translate(720 590)`">
          <rect x="-190" y="-18" width="380" height="16" rx="3" fill="#4a3122" />
          <rect x="-170" y="-2" width="16" height="96" fill="#2a1c13" /><rect x="154" y="-2" width="16" height="96" fill="#2a1c13" />
          <rect x="-150" y="-70" width="70" height="12" rx="6" fill="#2f7066" />
          <rect x="-124" y="-58" width="18" height="40" fill="#C98B3E" />
          <circle cx="-115" cy="-44" r="64" fill="url(#sh-warm)" opacity="0.8" />
          <circle cx="86" cy="-34" r="14" fill="#C98B3E" /><ellipse cx="86" cy="-34" rx="44" ry="14" fill="none" stroke="#E89B4A" stroke-width="2" />
        </g>
      </g>

      <g v-else-if="room.id === 'conservatory'">
        <!-- vault ribs -->
        <g fill="none" stroke="var(--sh-wall-b)" stroke-width="7" opacity="0.9">
          <path d="M120 520 Q720 -120 1320 520" />
          <path d="M220 520 Q720 -60 1220 520" />
          <path d="M320 520 Q720 0 1120 520" />
          <path d="M120 300 H1320" /><path d="M200 200 H1240" />
        </g>
        <circle cx="460" cy="170" r="52" fill="var(--sh-moon)" opacity="0.9" />
        <circle cx="460" cy="170" r="140" fill="url(#sh-warm)" opacity="0.35" />
        <!-- palms -->
        <g stroke="#2c5a44" stroke-width="10" fill="none" stroke-linecap="round">
          <path d="M230 560 C240 420 250 340 270 260" /><path d="M270 260 C210 220 170 230 130 270" /><path d="M270 260 C320 210 370 220 410 260" />
          <path d="M270 260 C250 190 220 160 190 150" /><path d="M270 260 C300 190 340 160 380 165" />
          <path d="M1200 560 C1190 440 1180 360 1160 290" /><path d="M1160 290 C1100 250 1060 260 1020 300" /><path d="M1160 290 C1210 240 1260 250 1300 290" />
          <path d="M1160 290 C1140 220 1110 190 1080 180" /><path d="M1160 290 C1190 220 1230 190 1270 195" />
        </g>
        <!-- orrery -->
        <g :transform="`translate(700 560)`">
          <rect x="-30" y="-120" width="60" height="120" fill="#3d4855" />
          <rect x="-44" y="-132" width="88" height="14" fill="#4d5a69" />
          <ellipse cy="-186" rx="64" ry="18" fill="none" stroke="#C98B3E" stroke-width="3" />
          <ellipse cy="-186" rx="44" ry="12" fill="none" stroke="#C98B3E" stroke-width="2.5" />
          <ellipse cy="-186" rx="24" ry="7" fill="none" stroke="#C98B3E" stroke-width="2" />
          <circle cy="-186" r="13" fill="#F6C784" />
          <circle cy="-186" r="78" fill="url(#sh-warm)" opacity="0.7" />
        </g>
      </g>

      <g v-else>
        <!-- panelled wall + hearth -->
        <g fill="none" stroke="var(--sh-wall-b)" stroke-width="3" opacity="0.8">
          <rect x="90" y="120" width="180" height="230" /><rect x="1170" y="120" width="180" height="230" />
        </g>
        <!-- fireplace -->
        <g :transform="`translate(350 560)`">
          <rect x="-120" y="-250" width="240" height="250" fill="var(--sh-wall-b)" />
          <rect x="-84" y="-170" width="168" height="170" fill="#07090d" />
          <path d="M-50 -10 C-58 -60 -22 -84 -30 -120 C6 -96 2 -60 22 -88 C38 -48 34 -20 44 -10 Z" fill="#F08C3E" opacity="0.9" />
          <path d="M-18 -10 C-22 -44 2 -58 -4 -84 C18 -62 20 -34 22 -10 Z" fill="#F6C784" />
          <ellipse cy="-70" rx="190" ry="150" fill="url(#sh-warm)" opacity="0.8" />
        </g>
        <!-- map table -->
        <g :transform="`translate(820 600)`">
          <rect x="-220" y="-22" width="440" height="18" rx="3" fill="#4a3122" />
          <rect x="-200" y="-8" width="18" height="100" fill="#2a1c13" /><rect x="182" y="-8" width="18" height="100" fill="#2a1c13" />
          <rect x="-190" y="-42" width="380" height="20" fill="#153038" stroke="#C98B3E" stroke-width="2" />
          <path d="M-150 -32 C-110 -52 -70 -18 -20 -32 C30 -48 70 -20 120 -32" fill="none" stroke="#E89B4A" stroke-width="1.8" stroke-dasharray="5 4" />
          <circle cx="20" cy="-34" r="74" fill="url(#sh-warm)" opacity="0.45" />
        </g>
      </g>

      <!-- floor -->
      <path d="M0 560 L1440 560 L1440 900 L0 900 Z" fill="url(#sh-floor)" />
      <path v-if="room.id === 'foyer'" d="M0 560 L1440 560 L1440 900 L0 900 Z" fill="url(#sh-check)" opacity="0.35" />
      <path v-else-if="room.id === 'conservatory'" d="M0 560 L1440 560 L1440 900 L0 900 Z" fill="url(#sh-flag)" opacity="0.35" />
      <path v-else d="M0 560 L1440 560 L1440 900 L0 900 Z" fill="url(#sh-parquet)" opacity="0.35" />
      <rect y="548" width="1440" height="14" fill="var(--sh-wall-b)" opacity="0.85" />

      <!-- sconces -->
      <g v-for="(sx, i) in [470, 970]" :key="i" :transform="`translate(${sx} 360)`">
        <rect x="-5" y="-40" width="10" height="40" rx="4" fill="#C98B3E" />
        <rect x="-14" y="-52" width="28" height="14" rx="5" fill="#C98B3E" />
        <ellipse cy="-66" rx="12" ry="20" fill="#FCE3B0" />
        <circle cy="-64" r="70" fill="url(#sh-warm)" opacity="0.8" />
      </g>
    </svg>

    <div class="static-hall__note">
      <p class="static-hall__kicker">
        <Flame v-if="store.mode === 'lantern'" :size="14" :stroke-width="1.75" />
        <MoonStar v-else :size="14" :stroke-width="1.75" />
        Simplified drawing · WebGL unavailable
      </p>
      <p>
        The hall is shown as an architectural section. Room switching, the lantern toggle, dossiers, chronology and tour requests all work as normal.
      </p>
      <div class="static-hall__clues">
        <button v-for="c in clues" :key="c.id" type="button" class="static-hall__clue" @click="store.openClue(c.id)">
          <span class="static-hall__clue-dot" aria-hidden="true"></span>
          {{ c.name }}
        </button>
      </div>
    </div>
  </div>
</template>
