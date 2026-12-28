<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { asciiRows, asciiBars, noiseChar } from '../lib/ascii'
import { useReducedMotion } from '../composables/useReducedMotion'
import { playTick } from '../composables/useAudio'

const { reduced } = useReducedMotion()

const ascii = ref(false)
const reveal = ref(0) // 0 = settled, > 0 = frames remaining in the scramble
const stats = ref({ speed: 14.2, sheets: 184, humidity: 48, temp: 21.4 })
const pulls = ref([9, 12, 11, 15, 18, 14, 16, 22, 19, 17, 21, 14])

let tickTimer = null
let scrambleTimer = null
let dataTimer = null

const batch = '12/26'

const cards = computed(() => {
  const s = stats.value
  return [
    { key: 'speed', label: 'Press speed', value: s.speed.toFixed(1), unit: 'ipm', note: 'Platen, last 10 minutes' },
    { key: 'sheets', label: 'Sheets pulled today', value: String(s.sheets), unit: 'sheets', note: 'Checked against the dry proof' },
    { key: 'humidity', label: 'Screen-room humidity', value: String(s.humidity), unit: '%', note: '156 mesh held at 21 °C' },
    { key: 'temp', label: 'Press-bed temperature', value: s.temp.toFixed(1), unit: '°C', note: `Ink batch ${batch}` },
  ]
})

// The ASCII composition: a banner, five readouts and a twelve-hour pull chart.
const asciiLines = computed(() => {
  const s = stats.value
  const lines = []
  lines.push(...asciiRows('SABLE + CLOTH'), '')
  lines.push(...asciiRows(`PRESS ${s.speed.toFixed(1)} IPM`), '')
  lines.push(...asciiRows(`SHEETS ${s.sheets}`), '')
  lines.push(...asciiRows(`HUMIDITY ${s.humidity}%`), '')
  lines.push(...asciiRows(`TEMP ${s.temp.toFixed(1)}C`), '')
  lines.push(...asciiRows(`BATCH ${batch}`), '')
  lines.push(...asciiRows('PULLS / 12 H'), '')
  lines.push(...asciiBars(pulls.value, 6))
  return lines
})

// During the reveal, the outer edge of the block is still noise.
const shownLines = computed(() => {
  const lines = asciiLines.value
  if (!ascii.value || reveal.value <= 0 || reduced.value) return lines
  return lines.map((line, li) =>
    line
      .split('')
      .map((ch, ci) => {
        if (ch === ' ') return ' '
        const edge = ci * 0.06 + li * 0.09
        return edge > reveal.value * 1.15 ? noiseChar(li * 31 + ci) : ch
      })
      .join('')
  )
})

function toggleAscii() {
  playTick(0.7)
  ascii.value = !ascii.value
  if (scrambleTimer) {
    clearInterval(scrambleTimer)
    scrambleTimer = null
  }
  if (ascii.value && !reduced.value) {
    reveal.value = 24
    scrambleTimer = setInterval(() => {
      reveal.value -= 1
      if (reveal.value <= 0) {
        reveal.value = 0
        clearInterval(scrambleTimer)
        scrambleTimer = null
      }
    }, 22)
  } else {
    reveal.value = 0
  }
}

function jitter() {
  if (reduced.value) return
  const s = stats.value
  const speed = Math.max(11.5, Math.min(17.2, s.speed + (Math.random() - 0.5) * 0.7))
  const humidity = Math.max(44, Math.min(54, s.humidity + (Math.random() < 0.5 ? -1 : 1)))
  const temp = Math.max(20.6, Math.min(22.4, s.temp + (Math.random() - 0.5) * 0.3))
  const add = Math.random() < 0.55 ? 1 : 0
  const sheets = s.sheets + add
  stats.value = {
    speed: Math.round(speed * 10) / 10,
    sheets,
    humidity,
    temp: Math.round(temp * 10) / 10,
  }
  if (add) {
    const next = pulls.value.slice(1)
    next.push(Math.max(7, Math.min(24, pulls.value[pulls.value.length - 1] + Math.round((Math.random() - 0.5) * 7))))
    pulls.value = next
  }
}

watch(reduced, (r) => {
  if (r && scrambleTimer) {
    clearInterval(scrambleTimer)
    scrambleTimer = null
    reveal.value = 0
  }
})

const maxPull = computed(() => Math.max(...pulls.value))

onMounted(() => {
  if (!reduced.value) {
    tickTimer = setInterval(jitter, 2800)
  }
})

onUnmounted(() => {
  clearInterval(tickTimer)
  clearInterval(scrambleTimer)
  clearTimeout(dataTimer)
})
</script>

<template>
  <section class="tele" data-telemetry aria-labelledby="tele-title">
    <div class="tele-in">
      <div class="tele-head">
        <div>
          <p class="tele-kicker">Studio floor telemetry</p>
          <h2 id="tele-title" class="tele-title">Press readings, taken every few seconds</h2>
        </div>
        <button
          type="button"
          class="tele-toggle"
          :class="{ 'is-on': ascii }"
          :aria-pressed="ascii"
          data-toggle-ascii
          @click="toggleAscii"
        >
          <span class="tele-toggle-glyph" aria-hidden="true">/_\</span>
          <span class="tele-toggle-name">ASCII reveal</span>
          <b class="tele-toggle-state">{{ ascii ? 'On' : 'Off' }}</b>
        </button>
      </div>

      <!-- Standard readout -->
      <div v-if="!ascii" class="tele-body" data-tele-standard>
        <ul class="tele-grid">
          <li v-for="c in cards" :key="c.key" class="tele-cell">
            <span class="tele-lab">{{ c.label }}</span>
            <span class="tele-val">
              <b>{{ c.value }}</b><i>{{ c.unit }}</i>
            </span>
            <span class="tele-note">{{ c.note }}</span>
          </li>
        </ul>

        <div class="tele-chart" aria-hidden="true">
          <div class="tele-chart-head">
            <span>Pulls, last twelve hours</span>
            <span class="tele-chart-max">{{ maxPull }} max</span>
          </div>
          <svg viewBox="0 0 300 84" preserveAspectRatio="none" class="tele-svg" role="img" aria-label="Bar chart of sheets pulled in the last twelve hours">
            <g v-for="(v, i) in pulls" :key="i">
              <rect
                :x="i * 25 + 3"
                :y="84 - (v / maxPull) * 72"
                width="18"
                :height="(v / maxPull) * 72"
                :fill="i === pulls.length - 1 ? '#84CC16' : i === 7 ? '#8B5CF6' : '#0A0D1A'"
                :opacity="i === pulls.length - 1 || i === 7 ? 1 : 0.82"
              />
            </g>
            <line x1="0" y1="83.5" x2="300" y2="83.5" stroke="#0A0D1A" stroke-opacity=".25" />
          </svg>
          <div class="tele-chart-axis">
            <span>08:00</span><span>14:00</span><span>Now</span>
          </div>
        </div>
      </div>

      <!-- ASCII reveal readout -->
      <div v-else class="tele-body tele-body--ascii" data-tele-ascii>
        <div class="tele-ascii-wrap">
          <pre class="tele-pre" aria-hidden="true" data-ascii-pre>{{ shownLines.join('\n') }}</pre>
          <p class="sr-only" aria-live="polite">
            Press speed {{ stats.speed.toFixed(1) }} inches per minute, {{ stats.sheets }} sheets pulled today,
            screen-room humidity {{ stats.humidity }} percent, press-bed temperature {{ stats.temp.toFixed(1) }} degrees,
            ink batch {{ batch }}. Twelve-hour pull counts: {{ pulls.join(', ') }}.
          </p>
        </div>
        <div class="tele-ascii-side">
          <p class="tele-side-line">The same readings, redrawn in a 3 × 5 character font.</p>
          <p class="tele-side-line">
            The scramble settles left to right each time you switch it on. With reduced motion on, the block appears fully formed.
          </p>
          <p class="tele-side-mono">MODE: ASCII · REFRESH 2.8 S · FONT 3×5 HASH</p>
        </div>
      </div>

      <p class="tele-fine">
        Readings are generated in the browser from the studio’s example press log. Nothing is fetched or sent.
      </p>
    </div>
  </section>
</template>
