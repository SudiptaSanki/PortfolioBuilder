<script setup>
import { computed } from 'vue'
import { SPEC_COLUMNS, SPEC_ROWS, ENGINEERING, SUPPLIES, SUPPLY_BY_ID } from '../data/espresso'

const props = defineProps({ build: { type: Object, required: true } })
const emit = defineEmits(['supply'])

const current = computed(() => SUPPLY_BY_ID[props.build.supply] || SUPPLY_BY_ID['220'])
</script>

<template>
  <section id="specs" class="section" aria-labelledby="specs-title">
    <div class="wrap">
      <header class="section__head">
        <p class="kicker">Specifications and café readiness</p>
        <h2 id="specs-title">One machine, three supplies.</h2>
        <p class="lede">
          The boilers are identical whichever supply you choose — it is the element, the warm-up and the hourly
          output that change. Pick the supply for your counter and the table follows the build you configured.
        </p>
      </header>

      <div class="readiness">
        <div class="readiness__pick">
          <p id="sup-label" class="readiness__label">Your supply</p>
          <div class="seg" role="group" aria-labelledby="sup-label">
            <button
              v-for="s in SUPPLIES"
              :key="s.id"
              type="button"
              class="seg__btn"
              :class="{ 'is-on': build.supply === s.id }"
              :aria-pressed="build.supply === s.id"
              :data-spec-supply="s.id"
              @click="emit('supply', s.id)"
            >{{ s.name }}</button>
          </div>
        </div>
        <p class="readiness__line" data-readiness aria-live="polite">
          <span class="readiness__big">{{ current.cupsHr }} cups/hr</span>
          <span class="readiness__sub">{{ current.power }} W element, {{ current.warmup }} min from cold, {{ current.warranty }}</span>
        </p>
      </div>

      <div class="spec-wrap">
        <table class="spec-table" aria-describedby="specs-note">
          <thead>
            <tr>
              <th scope="col"><span class="sr-only">Specification</span></th>
              <th
                v-for="c in SPEC_COLUMNS"
                :key="c.id"
                scope="col"
                :class="{ 'is-current': build.supply === c.id }"
              >
                <span class="spec-table__col">{{ c.name }}</span>
                <span v-if="build.supply === c.id" class="spec-table__you">Your build</span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in SPEC_ROWS" :key="r.label">
              <th scope="row">{{ r.label }}</th>
              <td
                v-for="c in SPEC_COLUMNS"
                :key="c.id"
                :class="{ 'is-current': build.supply === c.id }"
              >
                <span class="spec-table__v">{{ r.values[c.id] }}</span>
                <span v-if="r.unit" class="spec-table__u">{{ r.unit }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p id="specs-note" class="fine">
        Warm-up is measured from a cold machine at 20 °C. Output assumes a 20 g double basket, 9 bar and a 30-second
        flush between drinks. The café supply adds the plumb-in kit and a commercial warranty.
      </p>

      <div class="chassis">
        <article v-for="c in ENGINEERING" :key="c.title" class="chassis__item">
          <h3>{{ c.title }}</h3>
          <p>{{ c.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
