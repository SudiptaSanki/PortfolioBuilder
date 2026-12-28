<script setup>
import { computed } from 'vue'

const props = defineProps({
  art: { type: String, default: 'orbits' },
  accent: { type: String, default: 'violet' },
})

const c1 = computed(() => (props.accent === 'cyan' ? '#22D3EE' : '#8B5CF6'))
const c2 = computed(() => (props.accent === 'cyan' ? '#8B5CF6' : '#22D3EE'))
const gid = computed(() => `ra-${props.art}-${props.accent}`)
</script>

<template>
  <div class="reel-art" :class="`reel-art--${accent}`" aria-hidden="true">
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient :id="gid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" :stop-color="c1" stop-opacity=".9" />
          <stop offset="1" :stop-color="c2" stop-opacity=".65" />
        </linearGradient>
        <radialGradient :id="gid + '-glow'" cx="50%" cy="50%" r="50%">
          <stop offset="0" :stop-color="c1" stop-opacity=".4" />
          <stop offset="1" :stop-color="c1" stop-opacity="0" />
        </radialGradient>
      </defs>

      <template v-if="art === 'orbits'">
        <circle cx="200" cy="120" r="105" :fill="`url(#${gid}-glow)`" />
        <g class="reel-art__spin">
          <ellipse cx="200" cy="120" rx="128" ry="54" fill="none" :stroke="c1" stroke-opacity=".55" stroke-width="1.2" />
          <ellipse cx="200" cy="120" rx="108" ry="38" fill="none" :stroke="c2" stroke-opacity=".45" stroke-width="1" stroke-dasharray="3 5" />
          <ellipse cx="200" cy="120" rx="84" ry="84" fill="none" :stroke="c1" stroke-opacity=".25" stroke-width="1" />
          <circle cx="72" cy="120" r="4" :fill="c2" />
          <circle cx="328" cy="120" r="3" :fill="c1" />
        </g>
        <path d="M84 176c34-24 62 16 96-8s58 10 100-10 42 2 56-10" fill="none" :stroke="`url(#${gid})`" stroke-width="2" stroke-linecap="round" />
        <path d="M102 190c30-16 54 10 86-5s52 8 90-7" fill="none" :stroke="c2" stroke-opacity=".4" stroke-width="1" stroke-linecap="round" />
        <circle cx="200" cy="120" r="24" :fill="c1" :fill-opacity=".18" :stroke="c1" stroke-opacity=".7" />
        <circle cx="200" cy="120" r="5" :fill="c2" />
      </template>

      <template v-else-if="art === 'ring'">
        <circle cx="200" cy="120" r="108" :fill="`url(#${gid}-glow)`" />
        <g class="reel-art__spin-rev">
          <circle cx="200" cy="120" r="92" fill="none" :stroke="c1" stroke-opacity=".65" stroke-width="1.4" stroke-dasharray="14 9" />
          <circle cx="200" cy="120" r="68" fill="none" :stroke="c2" stroke-opacity=".5" stroke-width="1" />
          <circle cx="200" cy="120" r="42" fill="none" :stroke="c1" stroke-opacity=".35" stroke-width="1" stroke-dasharray="2 6" />
        </g>
        <line x1="60" y1="120" x2="340" y2="120" :stroke="c1" stroke-opacity=".35" />
        <line x1="200" y1="12" x2="200" y2="228" :stroke="c2" stroke-opacity=".3" />
        <circle cx="200" cy="120" r="7" :fill="c2" />
        <circle cx="292" cy="120" r="4" :fill="c1" />
        <g class="reel-art__blink">
          <rect x="240" y="42" width="7" height="7" :fill="c2" />
          <rect x="252" y="42" width="7" height="7" :fill="c1" fill-opacity=".4" />
        </g>
        <path d="M48 206h58M62 214h32M270 36h64M296 28h40" :stroke="c2" stroke-opacity=".5" stroke-width="1" />
      </template>

      <template v-else-if="art === 'steps'">
        <rect x="42" y="188" width="34" height="12" :fill="c1" fill-opacity=".55" />
        <rect x="86" y="164" width="34" height="36" :fill="c1" fill-opacity=".7" />
        <rect x="130" y="136" width="34" height="64" :fill="c1" fill-opacity=".82" />
        <rect x="174" y="104" width="34" height="96" :fill="`url(#${gid})`" />
        <rect x="218" y="82" width="34" height="118" :fill="`url(#${gid})`" />
        <rect x="262" y="62" width="34" height="138" :fill="c2" fill-opacity=".85" />
        <rect x="306" y="44" width="34" height="156" :fill="c2" />
        <g class="reel-art__dash">
          <path d="M36 208H356" :stroke="c2" stroke-opacity=".5" stroke-width="1" stroke-dasharray="4 6" />
          <path d="M40 62L120 140M100 52L180 116M160 46L240 98" :stroke="c1" stroke-opacity=".35" stroke-width="1" />
        </g>
        <circle cx="323" cy="32" r="5" :fill="c1" />
        <text x="44" y="42" class="reel-art__mono" :fill="c2">60s → 30s → 15s → 6s</text>
        <text x="44" y="58" class="reel-art__mono" :fill="c1" fill-opacity=".7">FOUR ROOMS / ONE SPRINT</text>
      </template>

      <template v-else-if="art === 'ripple'">
        <circle cx="200" cy="120" r="120" :fill="`url(#${gid}-glow)`" />
        <g class="reel-art__drift">
          <path d="M20 76c40-26 80 26 120 0s80-26 120 0 80 26 120 0" fill="none" :stroke="c1" stroke-opacity=".5" stroke-width="1.4" />
          <path d="M20 100c40-26 80 26 120 0s80-26 120 0 80 26 120 0" fill="none" :stroke="c2" stroke-opacity=".55" stroke-width="1.2" />
          <path d="M20 124c40-26 80 26 120 0s80-26 120 0 80 26 120 0" fill="none" :stroke="c1" stroke-opacity=".8" stroke-width="1.8" />
          <path d="M20 148c40-26 80 26 120 0s80-26 120 0 80 26 120 0" fill="none" :stroke="c2" stroke-opacity=".45" stroke-width="1.2" />
          <path d="M20 172c40-26 80 26 120 0s80-26 120 0 80 26 120 0" fill="none" :stroke="c1" stroke-opacity=".3" stroke-width="1" />
        </g>
        <g :stroke="c2" stroke-opacity=".55" stroke-width="1">
          <line v-for="n in 26" :key="n" :x1="36 + n * 13" :y1="26 - ((n * 7) % 11)" :x2="36 + n * 13" :y2="56 + ((n * 5) % 8)" />
        </g>
        <text x="304" y="216" class="reel-art__mono" :fill="c1">FRQ 6.140 MHz</text>
      </template>

      <template v-else-if="art === 'prism'">
        <circle cx="200" cy="120" r="106" :fill="`url(#${gid}-glow)`" />
        <g class="reel-art__spin">
          <g v-for="n in 36" :key="n">
            <line
              x1="200"
              y1="120"
              :x2="200 + Math.cos((n / 36) * Math.PI * 2) * (n % 3 === 0 ? 104 : 78)"
              :y2="120 + Math.sin((n / 36) * Math.PI * 2) * (n % 3 === 0 ? 104 : 78)"
              :stroke="n % 2 ? c2 : c1"
              :stroke-opacity="n % 3 === 0 ? 0.8 : 0.35"
              stroke-width="2"
              stroke-linecap="round"
            />
          </g>
        </g>
        <circle cx="200" cy="120" r="46" fill="#09090B" :stroke="c1" stroke-opacity=".7" stroke-width="1.4" />
        <path d="M186 132l14-30 14 30-14-8z" :fill="c2" fill-opacity=".85" />
        <path d="M50 186c42-8 70-34 92-52M350 186c-42-8-70-34-92-52" fill="none" :stroke="c1" stroke-opacity=".4" stroke-width="1.2" />
        <text x="44" y="40" class="reel-art__mono" :fill="c2">STATE 03 / BLACKOUT</text>
      </template>

      <template v-else>
        <g>
          <rect x="36" y="44" width="6" height="152" :fill="c1" fill-opacity=".6" />
          <rect x="52" y="74" width="6" height="122" :fill="c1" fill-opacity=".4" />
          <rect x="68" y="54" width="6" height="142" :fill="c2" fill-opacity=".7" />
          <rect x="84" y="92" width="6" height="104" :fill="c1" fill-opacity=".5" />
          <rect x="100" y="64" width="6" height="132" :fill="c1" fill-opacity=".85" />
          <rect x="116" y="40" width="6" height="156" :fill="c2" fill-opacity=".6" />
          <rect x="132" y="82" width="6" height="114" :fill="c1" fill-opacity=".45" />
          <rect x="148" y="58" width="6" height="138" :fill="c1" fill-opacity=".7" />
          <rect x="164" y="98" width="6" height="98" :fill="c2" fill-opacity=".75" />
          <rect x="180" y="48" width="6" height="148" :fill="c1" fill-opacity=".5" />
          <rect x="196" y="74" width="6" height="122" :fill="c1" fill-opacity=".9" />
          <rect x="212" y="56" width="6" height="140" :fill="c2" fill-opacity=".55" />
          <rect x="228" y="88" width="6" height="108" :fill="c1" fill-opacity=".45" />
          <rect x="244" y="46" width="6" height="150" :fill="c1" fill-opacity=".75" />
          <rect x="260" y="70" width="6" height="126" :fill="c2" fill-opacity=".7" />
          <rect x="276" y="40" width="6" height="156" :fill="c1" fill-opacity=".55" />
          <rect x="292" y="84" width="6" height="112" :fill="c1" fill-opacity=".85" />
          <rect x="308" y="60" width="6" height="136" :fill="c2" fill-opacity=".6" />
          <rect x="324" y="94" width="6" height="102" :fill="c1" fill-opacity=".5" />
          <rect x="340" y="52" width="6" height="144" :fill="c1" fill-opacity=".8" />
          <rect x="356" y="78" width="6" height="118" :fill="c2" fill-opacity=".65" />
        </g>
        <line x1="28" y1="196" x2="372" y2="196" :stroke="c1" stroke-opacity=".5" />
        <line x1="28" y1="36" x2="372" y2="36" :stroke="c2" stroke-opacity=".35" stroke-dasharray="2 5" />
        <circle cx="200" cy="36" r="3.5" :fill="c2" />
        <text x="30" y="224" class="reel-art__mono" :fill="c1">92 BPM · B♭ MAJ · 22 MIN</text>
      </template>
    </svg>
  </div>
</template>
