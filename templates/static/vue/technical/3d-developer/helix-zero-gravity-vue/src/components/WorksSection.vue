<template>
  <section id="work" class="section works" aria-labelledby="works-title">
    <div class="container">
      <header class="section-head">
        <div class="section-head__text">
          <h2 id="works-title" class="section-title">Selected work</h2>
          <p class="section-lede">
            Eight projects from 2025 and 2026. Open any plate for the case sheet.
          </p>
        </div>
        <div class="filter-row" role="group" aria-label="Filter projects by discipline">
          <button
            v-for="cat in CATEGORIES"
            :key="cat"
            type="button"
            class="filter-chip"
            :class="{ 'is-active': activeFilter === cat }"
            :aria-pressed="activeFilter === cat ? 'true' : 'false'"
            :data-filter="cat"
            @click="$emit('filter', cat)"
          >
            <span>{{ cat }}</span>
            <span class="filter-chip__count">{{ counts[cat] }}</span>
          </button>
        </div>
      </header>

      <p class="sr-only" role="status" aria-live="polite">{{ filtered.length }} projects shown</p>

      <div :key="activeFilter" class="works-grid" data-testid="works-grid">
        <button
          v-for="(item, i) in filtered"
          :key="item.p.id"
          type="button"
          class="work-card"
          :style="{ '--i': i }"
          :data-project="item.p.id"
          @click="$emit('open', item.idx)"
        >
          <span class="work-card__art"><PlateArt :project="item.p" /></span>
          <span class="work-card__body">
            <span class="work-card__row">
              <span class="work-card__title">{{ item.p.title }}</span>
              <span class="work-card__index">{{ item.p.index }}</span>
            </span>
            <span class="work-card__row work-card__row--meta">
              <span class="work-card__cat">{{ item.p.category }}</span>
              <span class="work-card__year">{{ item.p.year }}</span>
            </span>
          </span>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { CATEGORIES } from '../data/projects.js'
import PlateArt from './PlateArt.vue'

const props = defineProps({
  projects: { type: Array, required: true },
  activeFilter: { type: String, default: 'All' },
})
defineEmits(['filter', 'open'])

const counts = computed(() => {
  const c = { All: props.projects.length }
  for (const cat of CATEGORIES) {
    if (cat === 'All') continue
    c[cat] = props.projects.filter((p) => p.category === cat).length
  }
  return c
})

const filtered = computed(() =>
  props.projects
    .map((p, idx) => ({ p, idx }))
    .filter(({ p }) => props.activeFilter === 'All' || p.category === props.activeFilter),
)
</script>
