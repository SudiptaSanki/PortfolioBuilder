<script setup>
import { SPEC_COLUMNS, SPEC_ROWS, CHASSIS } from '../data/showroom'

defineProps({ build: { type: Object, required: true } })
</script>

<template>
  <section id="specs" class="section" aria-labelledby="specs-title">
    <div class="wrap">
      <header class="section__head">
        <p class="kicker">Specifications</p>
        <h2 id="specs-title">The wheels change the numbers.</h2>
        <p class="lede">
          One powertrain, three wheel designs. Aerodynamics and unsprung weight move range, drag and the 0–100 km/h
          time, so the table follows the wheel you chose above.
        </p>
      </header>

      <div class="spec-wrap">
        <table class="spec-table" aria-describedby="specs-note">
          <thead>
            <tr>
              <th scope="col"><span class="sr-only">Specification</span></th>
              <th
                v-for="c in SPEC_COLUMNS"
                :key="c.id"
                scope="col"
                :class="{ 'is-current': build.wheel === c.id }"
              >
                <span class="spec-table__col">{{ c.name }}</span>
                <span v-if="build.wheel === c.id" class="spec-table__you">Your build</span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in SPEC_ROWS" :key="r.label">
              <th scope="row">{{ r.label }}</th>
              <td
                v-for="c in SPEC_COLUMNS"
                :key="c.id"
                :class="{ 'is-current': build.wheel === c.id }"
              >
                <span class="spec-table__v">{{ r.values[c.id] }}</span>
                <span class="spec-table__u">{{ r.unit }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p id="specs-note" class="fine">
        WLTP figures on 21-inch wheels with a 75 kg driver. Real range depends on speed, temperature and driving style —
        the planner below estimates it.
      </p>

      <div class="chassis">
        <article v-for="c in CHASSIS" :key="c.title" class="chassis__item">
          <h3>{{ c.title }}</h3>
          <p>{{ c.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
