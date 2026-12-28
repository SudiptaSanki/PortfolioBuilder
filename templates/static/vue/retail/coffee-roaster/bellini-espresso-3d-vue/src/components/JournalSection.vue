<script setup>
import { computed, ref, onMounted } from 'vue'
import { Check, RotateCcw } from 'lucide-vue-next'
import {
  JOURNAL_FACTS, SERVICE_PLAN, TROUBLESHOOT, CHECKLIST, CHECKLIST_KEY,
} from '../data/espresso'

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
  <section id="journal" class="section section--tint" aria-labelledby="journal-title">
    <div class="wrap">
      <header class="section__head">
        <p class="kicker">Barista maintenance journal</p>
        <h2 id="journal-title">Look after it and it pulls sweeter.</h2>
        <p class="lede">
          A dual boiler is an easy machine to own if you keep to a short routine. Here is the schedule the workshop
          uses, the four faults behind most service calls, and a checklist that stays in this browser.
        </p>
      </header>

      <dl class="own-facts">
        <div v-for="f in JOURNAL_FACTS" :key="f.k" class="own-fact">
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
                <th scope="col">When</th>
                <th scope="col">What to do</th>
                <th scope="col">Kit and time</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="s in SERVICE_PLAN" :key="s.when">
                <th scope="row" data-label="When">{{ s.when }}</th>
                <td data-label="What to do">{{ s.task }}</td>
                <td data-label="Kit and time">{{ s.kit }}</td>
              </tr>
            </tbody>
          </table>
          <p class="fine fine--tight">
            Water is the one variable that changes everything. If your supply is harder than about 120 mg/L, fit the
            softener resin and descale at six months rather than twelve.
          </p>
        </div>

        <div class="journal-col">
          <h3 class="journal-h">When something sounds wrong</h3>
          <table class="jtable">
            <thead>
              <tr>
                <th scope="col">Symptom</th>
                <th scope="col">Likely cause</th>
                <th scope="col">First thing to try</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="t in TROUBLESHOOT" :key="t.symptom">
                <th scope="row" data-label="Symptom">{{ t.symptom }}</th>
                <td data-label="Likely cause">{{ t.cause }}</td>
                <td data-label="First thing to try">{{ t.fix }}</td>
              </tr>
            </tbody>
          </table>
          <p class="fine fine--tight">
            Still stuck? The workshop answers within one working day at
            <a class="inline-link" href="mailto:hello@bellinibrass.example">hello@bellinibrass.example</a>.
          </p>
        </div>
      </div>

      <div class="checklist">
        <div class="checklist__head">
          <div>
            <h3 class="journal-h">Maintenance checklist</h3>
            <p class="checklist__sub">Ticks are saved in this browser, so the list is still here the next time you open the page.</p>
          </div>
          <div class="checklist__meta">
            <p class="checklist__count" data-check-count aria-live="polite">{{ count }} of {{ CHECKLIST.length }} done</p>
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
