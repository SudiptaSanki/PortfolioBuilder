<script setup>
import { CALENDAR } from '../data/pieces.js'

const emit = defineEmits(['commission'])
const nextOpen = CALENDAR.find((c) => c.tone === 'open') || CALENDAR[1]

function ask() {
  emit('commission', { firingId: nextOpen.id })
}
</script>

<template>
  <section id="kiln" class="kiln section" aria-labelledby="kiln-title">
    <div class="wrap">
      <header class="section-head" v-reveal>
        <p class="eyebrow"><span class="eyebrow__rule"></span>03 — Kiln Calendar</p>
        <h2 id="kiln-title" class="section-title">2026–2027 firing dates.</h2>
        <p class="section-lede">Commissions are made to a firing. Each cycle takes eight to twelve weeks from first sketch to unloading: throwing, slow drying, bisque, glazing, then the fire itself.</p>
      </header>

      <ul class="kiln-list" role="list" v-reveal>
        <li v-for="row in CALENDAR" :key="row.id" class="kiln-row" :class="`is-${row.tone}`" :data-firing="row.id">
          <span class="kiln-row__date">{{ row.date }}</span>
          <span class="kiln-row__title">{{ row.title }}</span>
          <span class="kiln-row__detail">{{ row.detail }}</span>
          <span class="kiln-row__status"><span class="status-dot" aria-hidden="true"></span>{{ row.status }}</span>
        </li>
      </ul>

      <div class="kiln-foot" v-reveal>
        <p>Two places in each firing are kept for commissions. The rest of the kiln goes to the studio editions.</p>
        <button class="text-link" type="button" data-cta="ask-firing" @click="ask">
          Ask about a firing place <span class="arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  </section>
</template>
