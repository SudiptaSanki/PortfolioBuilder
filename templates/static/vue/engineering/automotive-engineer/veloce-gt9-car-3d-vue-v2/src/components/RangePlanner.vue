<script setup>
import { reactive, computed } from 'vue'
import { RANGE_MODEL, WHEELS, WHEEL_BY_ID, estimateRange, homeChargeText } from '../data/showroom'

const props = defineProps({ build: { type: Object, required: true } })
const emit = defineEmits(['wheel'])

const input = reactive({ tempC: 10, speedKmh: 110 })
const est = computed(() => estimateRange({ tempC: input.tempC, speedKmh: input.speedKmh, wheel: props.build.wheel }))
const selWheel = computed(() => WHEEL_BY_ID[props.build.wheel] || WHEELS[1])
const pct = computed(() => Math.min(100, Math.max(4, Math.round((est.value.range / RANGE_MODEL.refWltpKm) * 100))))
const tempPct = computed(() => `${((input.tempC - RANGE_MODEL.tempMin) / (RANGE_MODEL.tempMax - RANGE_MODEL.tempMin)) * 100}%`)
const speedPct = computed(() => `${((input.speedKmh - RANGE_MODEL.speedMin) / (RANGE_MODEL.speedMax - RANGE_MODEL.speedMin)) * 100}%`)
const homeText = homeChargeText()
const tripText = computed(() => {
  const s = est.value.stops
  if (!s) return 'No stop needed'
  return `${s} stop${s > 1 ? 's' : ''}, about ${s * est.value.charge10to80} min`
})
</script>

<template>
  <section id="range" class="section" aria-labelledby="range-title">
    <div class="wrap">
      <header class="section__head">
        <p class="kicker">Range and charging planner</p>
        <h2 id="range-title">Plan a long drive.</h2>
        <p class="lede">
          Three inputs change what the car can really do on a motorway day: how cold it is, how fast you sit and which
          wheels are fitted. Move them and watch the estimate respond.
        </p>
      </header>

      <div class="planner">
        <div class="planner__controls">
          <div class="range-field">
            <div class="range-field__top">
              <label for="pl-temp">Ambient temperature</label>
              <output for="pl-temp" id="pl-temp-out">{{ input.tempC }} °C</output>
            </div>
            <input
              id="pl-temp"
              v-model.number="input.tempC"
              type="range"
              :min="RANGE_MODEL.tempMin"
              :max="RANGE_MODEL.tempMax"
              :step="RANGE_MODEL.tempStep"
              :style="{ '--fill': tempPct }"
              aria-describedby="pl-temp-ends"
            />
            <div id="pl-temp-ends" class="range-field__ends" aria-hidden="true">
              <span>−10 °C</span><span>20 °C</span><span>40 °C</span>
            </div>
          </div>

          <div class="range-field">
            <div class="range-field__top">
              <label for="pl-speed">Motorway speed</label>
              <output for="pl-speed" id="pl-speed-out">{{ input.speedKmh }} km/h</output>
            </div>
            <input
              id="pl-speed"
              v-model.number="input.speedKmh"
              type="range"
              :min="RANGE_MODEL.speedMin"
              :max="RANGE_MODEL.speedMax"
              :step="RANGE_MODEL.speedStep"
              :style="{ '--fill': speedPct }"
              aria-describedby="pl-speed-ends"
            />
            <div id="pl-speed-ends" class="range-field__ends" aria-hidden="true">
              <span>70</span><span>105</span><span>140 km/h</span>
            </div>
          </div>

          <div class="range-field">
            <p id="pl-wheel-label" class="range-field__label">Wheels</p>
            <div class="seg" role="group" aria-labelledby="pl-wheel-label">
              <button
                v-for="w in WHEELS"
                :key="w.id"
                type="button"
                class="seg__btn"
                :class="{ 'is-on': build.wheel === w.id }"
                :aria-pressed="build.wheel === w.id"
                :data-planner-wheel="w.id"
                @click="emit('wheel', w.id)"
              >{{ w.name }} {{ w.size }}</button>
            </div>
          </div>
        </div>

        <div class="planner__out">
          <p class="out__label">Estimated range</p>
          <p class="out__big"><span data-range>{{ est.range }}</span><span class="out__unit">km</span></p>
          <p class="out__sub">At {{ input.tempC }} °C and {{ input.speedKmh }} km/h on {{ selWheel.name }} {{ selWheel.size }} wheels.</p>
          <div class="meter" role="img" :aria-label="`Estimated range is ${pct}% of the 610 km WLTP figure`">
            <span :style="{ width: pct + '%' }"></span>
          </div>
          <div class="meter__scale" aria-hidden="true"><span>0</span><span>305 km</span><span>610 km WLTP</span></div>
          <dl class="out__grid">
            <div>
              <dt>Consumption</dt>
              <dd><span data-cons>{{ est.cons }}</span> kWh/100 km</dd>
            </div>
            <div>
              <dt>10–80% DC stop</dt>
              <dd><span data-charge>{{ est.charge10to80 }}</span> min <small>14 min at 20 °C</small></dd>
            </div>
            <div>
              <dt>Home charge, 11 kW</dt>
              <dd>{{ homeText }} <small>10–100%</small></dd>
            </div>
            <div>
              <dt>650 km motorway day</dt>
              <dd><span data-trip>{{ tripText }}</span> <small>10–80% stops</small></dd>
            </div>
          </dl>
        </div>
      </div>

      <p class="fine planner__fine">
        Estimates, not a promise. The model assumes 108 kWh usable and consumption of 8.6 + 9.9 × (speed ÷ 100)² kWh per
        100 km, raised 1.2% per °C below 20 °C (heat pump recovers part of the cold penalty) and 0.6% per °C above
        22 °C for air conditioning, then scaled 1.00 / 1.02 / 1.035 for Aero, Forged and Track wheels. DC charge time is
        14 minutes at 20 °C and lengthens 2.5% per °C below 10 °C while the pack is cold.
      </p>
    </div>
  </section>
</template>
