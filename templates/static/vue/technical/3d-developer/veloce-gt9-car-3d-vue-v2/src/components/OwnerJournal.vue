<script setup>
import { computed, ref, onMounted } from 'vue'
import { Check, RotateCcw } from 'lucide-vue-next'
import {
  OWNERSHIP_FACTS, SERVICE_PLAN, OTA_NOTES, CHECKLIST, CHECKLIST_KEY,
} from '../data/showroom'

const done = ref({})
const storageOk = ref(true)
const count = computed(() => CHECKLIST.filter((c) => done.value[c.id]).length)
const progress = computed(() => Math.round((count.value / CHECKLIST.length) * 100))

onMounted(() => {
  try {
    const raw = window.localStorage.getItem(CHECKLIST_KEY)
    if (raw) {
      const arr = JSON.parse(raw)
      if (Array.isArray(arr)) {
        const next = {}
        for (const id of arr) {
          if (CHECKLIST.some((c) => c.id === id)) next[id] = true
        }
        done.value = next
      }
    }
  } catch (e) {
    storageOk.value = false
  }
})

function toggle(id) {
  const next = { ...done.value }
  if (next[id]) delete next[id]
  else next[id] = true
  done.value = next
  try {
    window.localStorage.setItem(CHECKLIST_KEY, JSON.stringify(Object.keys(next)))
  } catch (e) {
    storageOk.value = false
  }
}

function reset() {
  done.value = {}
  try {
    window.localStorage.removeItem(CHECKLIST_KEY)
  } catch (e) { /* storage unavailable — list simply resets for this visit */ }
}
</script>

<template>
  <section id="journal" class="section" aria-labelledby="journal-title">
    <div class="wrap">
      <header class="section__head">
        <p class="kicker">Owner profile and service guide</p>
        <h2 id="journal-title">Living with one.</h2>
        <p class="lede">
          What ownership costs in time rather than money: the warranty, the two-yearly service plan, the last four
          software releases and a track-day list you can tick off and keep.
        </p>
      </header>

      <dl class="own-facts">
        <div v-for="f in OWNERSHIP_FACTS" :key="f.k" class="own-fact">
          <dt>{{ f.k }}</dt>
          <dd>{{ f.v }}</dd>
        </div>
      </dl>

      <div class="journal-grid">
        <div class="journal-col">
          <h3 class="journal-h">Maintenance schedule</h3>
          <table class="jtable">
            <thead>
              <tr>
                <th scope="col">Interval</th>
                <th scope="col">What the workshop does</th>
                <th scope="col">Time in the bay</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="s in SERVICE_PLAN" :key="s.when">
                <th scope="row" data-label="Interval">{{ s.when }}</th>
                <td data-label="What the workshop does">{{ s.items }}</td>
                <td data-label="Time in the bay">{{ s.time }}</td>
              </tr>
            </tbody>
          </table>
          <p class="fine fine--tight">Intervals are whichever comes first. Brake pads and tyres are checked at every visit and replaced on wear, not on the clock.</p>
        </div>

        <div class="journal-col">
          <h3 class="journal-h">Software release notes</h3>
          <table class="jtable">
            <thead>
              <tr>
                <th scope="col">Version</th>
                <th scope="col">Released</th>
                <th scope="col">What changed</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="o in OTA_NOTES" :key="o.version">
                <th scope="row" data-label="Version"><span class="mono">{{ o.version }}</span></th>
                <td data-label="Released">{{ o.date }}</td>
                <td data-label="What changed">{{ o.notes }}</td>
              </tr>
            </tbody>
          </table>
          <p class="fine fine--tight">Updates install over Wi-Fi at home, or over the car's own connection while parked. The car only updates above 20% charge.</p>
        </div>
      </div>

      <div class="checklist">
        <div class="checklist__head">
          <div>
            <h3 class="journal-h">Track-day prep</h3>
            <p class="checklist__sub">Ticks are saved in this browser, so the list is here the next time you open the page.</p>
          </div>
          <div class="checklist__meta">
            <p class="checklist__count" data-check-count aria-live="polite">{{ count }} of {{ CHECKLIST.length }} packed</p>
            <button v-if="count > 0" type="button" class="linklike linklike--btn" @click="reset">
              <RotateCcw :size="14" :stroke-width="1.9" aria-hidden="true" /> Reset list
            </button>
          </div>
        </div>
        <div class="checklist__bar" aria-hidden="true"><span :style="{ width: progress + '%' }"></span></div>
        <ul class="checklist__list">
          <li v-for="c in CHECKLIST" :key="c.id">
            <button
              type="button"
              class="check"
              :class="{ 'is-done': !!done[c.id] }"
              role="checkbox"
              :aria-checked="!!done[c.id]"
              :data-check="c.id"
              @click="toggle(c.id)"
            >
              <span class="check__box" aria-hidden="true">
                <Check v-if="done[c.id]" :size="14" :stroke-width="2.8" />
              </span>
              <span class="check__label">{{ c.label }}</span>
            </button>
          </li>
        </ul>
        <p v-if="!storageOk" class="fine fine--tight">This browser is blocking local storage, so ticks last only until you reload.</p>
      </div>
    </div>
  </section>
</template>
