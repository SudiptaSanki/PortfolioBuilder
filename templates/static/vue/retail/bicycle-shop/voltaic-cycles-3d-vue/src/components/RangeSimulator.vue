<script setup>
// Interactive Spec & Range Simulator — rider weight, route grade and assist
// mode recompute estimated range from the 540 Wh pack on every input event.
import { ref, computed } from 'vue'
import { ASSISTS, computeRange, RANGE } from '../data/platform.js'

const emit = defineEmits(['inquiry'])

const weight = ref(74)
const grade = ref(0)
const mode = ref('urban')

const result = computed(() => computeRange({ weight: weight.value, grade: grade.value, mode: mode.value }))
const assistObj = computed(() => result.value.assist)

const weightPct = computed(() => ((weight.value - RANGE.minWeight) / (RANGE.maxWeight - RANGE.minWeight)) * 100)
const gradePct = computed(() => ((grade.value - RANGE.minGrade) / (RANGE.maxGrade - RANGE.minGrade)) * 100)

const gradeLabel = computed(() => {
  const g = grade.value
  if (g > 0) return `+${g.toFixed(1).replace('.0', '')}%`
  if (g < 0) return `−${Math.abs(g).toFixed(1).replace('.0', '')}%`
  return '0%'
})

const gradeWord = computed(() => {
  if (grade.value > 4) return 'Steep climb'
  if (grade.value > 0.5) return 'Rolling climb'
  if (grade.value < -2) return 'Long descent'
  if (grade.value < -0.5) return 'Gentle descent'
  return 'Flat city route'
})

// Semi-circular gauge: r = 110 centred at (150, 160); arc length = π · 110.
const ARC = Math.PI * 110
const GAUGE_MAX = 140
const dashOffset = computed(() => ARC * (1 - Math.min(1, result.value.rangeKm / GAUGE_MAX)))

const ticks = computed(() => {
  const out = []
  for (let i = 0; i <= 7; i++) {
    const a = Math.PI + (i / 7) * Math.PI
    const c = Math.cos(a)
    const s = Math.sin(a)
    const major = i % 2 === 0 || i === 7
    out.push({
      x1: 150 + c * 110,
      y1: 160 + s * 110,
      x2: 150 + c * (major ? 119 : 115),
      y2: 160 + s * (major ? 119 : 115),
      major,
    })
  }
  return out
})

const profilePath = computed(() => {
  const g = grade.value
  const yL = Math.max(12, Math.min(84, 76 + g * 2.3))
  const yR = Math.max(12, Math.min(84, 76 - g * 2.3))
  const midY = (yL + yR) / 2
  return `M 0 ${yL.toFixed(1)} C 90 ${(yL + 3).toFixed(1)}, 150 ${(midY - 5).toFixed(1)}, 216 ${midY.toFixed(1)} S 320 ${(yR - 2).toFixed(1)}, 360 ${yR.toFixed(1)}`
})

function bookRangeSetup() {
  const summary = `Range lab setup: ${assistObj.value.label}, ${weight.value} kg rider, ${gradeLabel.value} grade → ${result.value.rangeKm} km estimated.`
  emit('inquiry', {
    type: 'test-ride',
    edition: mode.value === 'boost' ? 'gravel' : 'city',
    message: `${summary} I would like to book a test ride with this setup.`,
  })
}
</script>

<template>
  <section id="range" class="range section" aria-labelledby="range-title">
    <div class="wrap">
      <header class="sec-head" v-reveal>
        <p class="kicker mono"><span class="kicker__num">03</span> Spec &amp; Range Simulator</p>
        <h2 id="range-title" class="sec-title">How far, <em>for you.</em></h2>
        <p class="sec-lede">
          Drag the rider weight and the route grade. The model recalculates from the 540 Wh pack and the assist map on
          every input, so the number is yours, not a brochure figure.
        </p>
      </header>

      <div class="range__grid">
        <!-- controls -->
        <form class="range__controls" v-reveal="80" novalidate @submit.prevent>
          <fieldset class="field field--mode">
            <legend class="mono">ASSIST MODE</legend>
            <div class="range__modes" role="group" aria-label="Assist mode">
              <button
                v-for="a in ASSISTS"
                :key="a.id"
                class="rmode"
                :class="{ 'is-on': mode === a.id }"
                :aria-pressed="mode === a.id"
                :data-mode="a.id"
                type="button"
                @click="mode = a.id"
              >
                <span class="rmode__label">{{ a.label }}</span>
                <span class="rmode__chip mono">{{ a.chip }}</span>
              </button>
            </div>
            <p class="field__note">{{ assistObj.note }} {{ assistObj.support }}% support · {{ assistObj.topSpeed }} km/h top speed.</p>
          </fieldset>

          <div class="field">
            <div class="field__top">
              <label for="rider-weight" class="mono">RIDER WEIGHT</label>
              <output for="rider-weight" class="field__val">{{ weight }} <small>kg</small></output>
            </div>
            <input
              id="rider-weight"
              v-model.number="weight"
              class="slider"
              type="range"
              :min="RANGE.minWeight"
              :max="RANGE.maxWeight"
              step="1"
              :style="{ '--p': `${weightPct}%` }"
              :aria-valuetext="`${weight} kilograms`"
            />
            <div class="field__scale mono" aria-hidden="true">
              <span>50</span><span>74 AVG</span><span>120</span>
            </div>
          </div>

          <div class="field">
            <div class="field__top">
              <label for="route-grade" class="mono">ROUTE GRADE</label>
              <output for="route-grade" class="field__val">{{ gradeLabel }}</output>
            </div>
            <input
              id="route-grade"
              v-model.number="grade"
              class="slider slider--grade"
              type="range"
              :min="RANGE.minGrade"
              :max="RANGE.maxGrade"
              step="0.5"
              :style="{ '--p': `${gradePct}%` }"
              :aria-valuetext="`${gradeLabel} average grade, ${gradeWord.toLowerCase()}`"
            />
            <div class="field__scale mono" aria-hidden="true">
              <span>−6% DESCENT</span><span>0% FLAT</span><span>+12% CLIMB</span>
            </div>
          </div>

          <div class="range__profile" aria-hidden="true">
            <svg viewBox="0 0 360 92" preserveAspectRatio="none">
              <defs>
                <linearGradient id="rangeProfileFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#C6FF3D" stop-opacity="0.24" />
                  <stop offset="1" stop-color="#C6FF3D" stop-opacity="0" />
                </linearGradient>
              </defs>
              <path :d="`${profilePath} L 360 92 L 0 92 Z`" fill="url(#rangeProfileFill)" stroke="none" />
              <line x1="0" y1="86" x2="360" y2="86" stroke="rgba(248,250,252,0.18)" stroke-width="1" stroke-dasharray="3 5" />
              <path :d="profilePath" fill="none" stroke="#C6FF3D" stroke-width="2.4" vector-effect="non-scaling-stroke" />
              <circle cx="6" cy="10" r="0" />
            </svg>
            <div class="range__profile-meta mono">
              <span>{{ gradeWord }}</span>
              <span>{{ result.rawKm.toFixed(0) }} KM MODEL OUTPUT</span>
            </div>
          </div>

          <p class="range__formula mono">
            RANGE = 540 Wh ÷ ({{ result.baseWhPerKm.toFixed(2) }} Wh/km {{ assistObj.label.toLowerCase() }} ×
            {{ result.weightMul.toFixed(2) }} weight factor × {{ result.gradeMul.toFixed(2) }} grade factor)
          </p>
        </form>

        <!-- live readout -->
        <div
          class="range__readout"
          v-reveal="140"
          role="group"
          aria-label="Estimated range readout"
          :data-range="result.rangeKm"
          :data-whkm="result.whPerKm.toFixed(2)"
        >
          <div class="range__gauge">
            <svg viewBox="0 0 300 190" fill="none" aria-hidden="true">
              <path d="M 40 160 A 110 110 0 0 1 260 160" stroke="rgba(248,250,252,0.14)" stroke-width="10" stroke-linecap="round" />
              <path
                d="M 40 160 A 110 110 0 0 1 260 160"
                stroke="#C6FF3D"
                stroke-width="10"
                stroke-linecap="round"
                :stroke-dasharray="ARC"
                :stroke-dashoffset="dashOffset"
                class="range__gauge-fill"
              />
              <path d="M 62 160 A 88 88 0 0 1 238 160" stroke="rgba(59,130,246,0.45)" stroke-width="1.5" stroke-dasharray="2 6" />
              <g stroke="#98A1B2" stroke-width="1.5">
                <line v-for="(t, i) in ticks" :key="i" :x1="t.x1" :y1="t.y1" :x2="t.x2" :y2="t.y2" :opacity="t.major ? 0.9 : 0.45" />
              </g>
              <text x="30" y="184" fill="#98A1B2" font-size="9" letter-spacing="1.4" font-family="'Commit Mono', monospace">0 KM</text>
              <text x="270" y="184" text-anchor="end" fill="#98A1B2" font-size="9" letter-spacing="1.4" font-family="'Commit Mono', monospace">{{ GAUGE_MAX }} KM</text>
            </svg>
            <div class="range__big" aria-live="polite" aria-atomic="true">
              <span class="range__num">{{ result.rangeKm }}</span>
              <small class="mono">KM ESTIMATED</small>
            </div>
          </div>

          <div class="range__chips mono" aria-hidden="true">
            <span>{{ assistObj.label.toUpperCase() }}</span>
            <span>{{ weight }} KG</span>
            <span>{{ gradeLabel }} GRADE</span>
          </div>

          <dl class="range__stats">
            <div>
              <dt class="mono">ENERGY USE</dt>
              <dd>{{ result.whPerKm.toFixed(1) }}<small> Wh/km</small></dd>
            </div>
            <div>
              <dt class="mono">PACK</dt>
              <dd>540<small> Wh</small></dd>
            </div>
            <div>
              <dt class="mono">AFTER A 20 KM COMMUTE</dt>
              <dd>{{ result.commutePct }}<small>% left</small></dd>
            </div>
            <div>
              <dt class="mono">FULL CHARGE</dt>
              <dd>{{ result.chargeHours }}<small> h · 280 W</small></dd>
            </div>
          </dl>

          <div class="range__cta">
            <button class="btn btn--volt" type="button" data-ctl="range-inquiry" @click="bookRangeSetup">
              Book a test ride with this setup <span class="btn__arr" aria-hidden="true">→</span>
            </button>
          </div>
          <p class="range__fine mono">ESTIMATES ±6% · 74 KG / 15 °C / ECO 25 KM/H · PACK DEGRADATION NOT INCLUDED</p>
        </div>
      </div>
    </div>
  </section>
</template>
