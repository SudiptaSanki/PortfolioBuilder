<script setup>
// Engineering & Wind-Tunnel Validation — interactive drag bench
// (F = ½·ρ·CdA·v², P = F·v) plus the measured validation log.
import { ref, computed } from 'vue'
import { AERO_POSTURES, VALIDATION, computeAero } from '../data/platform.js'

const emit = defineEmits(['inquiry'])

const speed = ref(45)
const posture = ref('aero')

const postureObj = computed(() => AERO_POSTURES.find((p) => p.id === posture.value) || AERO_POSTURES[2])
const result = computed(() => computeAero({ speed: speed.value, cda: postureObj.value.cda }))
const speedPct = computed(() => ((speed.value - 20) / 25) * 100)

const flowDur = computed(() => `${(2.9 - ((speed.value - 20) / 25) * 1.9).toFixed(2)}s`)

function streamPath(y0, amp = 22) {
  const pts = []
  for (let i = 0; i <= 22; i++) {
    const t = i / 22
    const x = 14 + t * 532
    const env = Math.exp(-Math.pow((x - 282) / 112, 2))
    const cy = 128
    const sign = y0 >= cy ? 1 : -1
    const core = Math.exp(-Math.pow((y0 - cy) / 54, 2))
    const y = Math.max(8, y0 + sign * amp * env * core)
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`)
  }
  return `M ${pts.join(' L ')}`
}

const STREAMS = [20, 46, 72, 98, 122, 146, 172, 198, 222].map((y) => ({
  y,
  d: streamPath(y),
  hot: y >= 72 && y <= 172,
}))

function scopeValidation() {
  emit('inquiry', {
    type: 'studio',
    message: 'Validation briefing: I would like to talk about a wind-tunnel and fatigue validation run for our platform.',
  })
}
</script>

<template>
  <section id="aero" class="aero section" aria-labelledby="aero-title">
    <div class="wrap">
      <header class="sec-head" v-reveal>
        <p class="kicker mono"><span class="kicker__num">04</span> Engineering &amp; Wind-Tunnel Validation</p>
        <h2 id="aero-title" class="sec-title">Proof at <em>45 km/h.</em></h2>
        <p class="sec-lede">
          Every surface on V—01 was measured before it was signed off. Move the speed and rider posture to see the
          drag a rider actually pays, then read the test log behind the number.
        </p>
      </header>

      <div class="aero__grid">
        <!-- drag bench -->
        <div class="aero__bench" v-reveal="80">
          <div class="aero__bench-head mono">
            <span>AERO DRAG BENCH</span>
            <span>ρ 1.225 kg/m³ · NO WIND</span>
          </div>

          <div class="aero__streams" :class="`is-${posture}`" aria-hidden="true">
            <svg viewBox="0 0 560 240" fill="none" :style="{ '--dur': flowDur }">
              <!-- streamlines -->
              <g class="aero__streamlines" stroke-linecap="round" stroke-width="1.4">
                <path
                  v-for="(s, i) in STREAMS"
                  :key="i"
                  :d="s.d"
                  :stroke="s.hot ? (posture === 'aero' ? '#C6FF3D' : posture === 'sport' ? '#9BC1FF' : '#3B82F6') : 'rgba(59,130,246,0.45)'"
                  :stroke-opacity="s.hot ? 0.95 : 0.5"
                  stroke-dasharray="26 214"
                  class="aero__dash"
                  :style="{ animationDelay: `${(-i * 0.23).toFixed(2)}s` }"
                />
              </g>
              <!-- bike silhouette -->
              <g stroke="#F8FAFC" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.82">
                <circle cx="196" cy="180" r="42" />
                <circle cx="356" cy="180" r="42" />
                <circle cx="196" cy="180" r="36" stroke-opacity="0.35" />
                <circle cx="356" cy="180" r="36" stroke-opacity="0.35" />
                <path d="M196 180 250 188 230 138 322 134 332 154 356 180" />
                <path d="M250 188 230 138 M322 134 250 188" stroke="#C6FF3D" stroke-width="2.4" />
                <path d="M212 118h26M226 118v18" />
                <circle cx="250" cy="188" r="6" fill="#08090C" />
              </g>
              <g font-family="'Commit Mono', monospace" font-size="9" letter-spacing="1.4">
                <text x="16" y="20" fill="#98A1B2">AIRFLOW · {{ speed }} KM/H</text>
                <text x="544" y="20" text-anchor="end" fill="#C6FF3D">CdA {{ postureObj.cda.toFixed(2) }} m²</text>
              </g>
            </svg>
          </div>

          <div class="aero__controls">
            <div class="field">
              <div class="field__top">
                <label for="aero-speed" class="mono">ROAD SPEED</label>
                <output for="aero-speed" class="field__val">{{ speed }} <small>km/h</small></output>
              </div>
              <input
                id="aero-speed"
                v-model.number="speed"
                class="slider"
                type="range"
                min="20"
                max="45"
                step="1"
                :style="{ '--p': `${speedPct}%` }"
                :aria-valuetext="`${speed} kilometres per hour`"
              />
              <div class="field__scale mono" aria-hidden="true"><span>20</span><span>URBAN 32</span><span>45 BOOST</span></div>
            </div>

            <div class="field">
              <span class="mono field__legend">RIDER POSTURE</span>
              <div class="aero__postures" role="group" aria-label="Rider posture">
                <button
                  v-for="p in AERO_POSTURES"
                  :key="p.id"
                  class="posture"
                  :class="{ 'is-on': posture === p.id }"
                  :aria-pressed="posture === p.id"
                  :data-posture="p.id"
                  type="button"
                  @click="posture = p.id"
                >
                  <span class="posture__label">{{ p.label }}</span>
                  <small class="mono">{{ p.cda.toFixed(2) }} m²</small>
                </button>
              </div>
              <p class="field__note">{{ postureObj.note }}</p>
            </div>
          </div>

          <dl class="aero__out" :data-power="Math.round(result.powerW)">
            <div>
              <dt class="mono">DRAG FORCE</dt>
              <dd>{{ result.dragN.toFixed(1) }}<small> N</small></dd>
            </div>
            <div>
              <dt class="mono">AERO POWER</dt>
              <dd>{{ Math.round(result.powerW) }}<small> W</small></dd>
            </div>
            <div>
              <dt class="mono">SAVED VS UPRIGHT</dt>
              <dd>{{ Math.round(result.savedW) }}<small> W</small></dd>
            </div>
          </dl>
        </div>

        <!-- validation log -->
        <div class="aero__log" v-reveal="150">
          <div class="aero__log-head mono">
            <span>VALIDATION LOG</span>
            <span>V—01 / 2026</span>
          </div>
          <article v-for="v in VALIDATION" :key="v.code" class="vcard">
            <div class="vcard__top">
              <span class="vcard__code mono">{{ v.code }}</span>
              <h3 class="vcard__title">{{ v.title }}</h3>
            </div>
            <div class="vcard__fig">
              <strong>{{ v.figure }}</strong>
              <span class="mono">{{ v.unit }}</span>
            </div>
            <p class="vcard__body">{{ v.body }}</p>
          </article>
          <div class="aero__log-foot">
            <button class="btn btn--ghost" type="button" data-ctl="scope-validation" @click="scopeValidation">
              Scope a validation run <span class="btn__arr" aria-hidden="true">→</span>
            </button>
            <p class="mono">ILLUSTRATIVE ENGINEERING FIGURES FOR A FICTIONAL PLATFORM</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
