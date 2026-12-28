<script setup>
import { ref, computed } from 'vue'
import { EDITIONS, FILTERS } from '../data/editions'
import { openInquiry } from '../composables/useInquiry'
import { playTick } from '../composables/useAudio'
import EditionCard from '../components/EditionCard.vue'
import OpticsBar from '../components/OpticsBar.vue'

const filter = ref('all')

const counts = computed(() => ({
  all: EDITIONS.length,
  poster: EDITIONS.filter((e) => e.kind === 'poster').length,
  textile: EDITIONS.filter((e) => e.kind === 'textile').length,
}))

const filtered = computed(() =>
  filter.value === 'all' ? EDITIONS : EDITIONS.filter((e) => e.kind === filter.value)
)

function setFilter(id) {
  if (filter.value === id) return
  filter.value = id
  playTick(0.6)
}
</script>

<template>
  <div class="view view--editions">
    <header class="page-head">
      <div class="page-head-in">
        <p class="eyebrow eyebrow--light">Editions · 2026</p>
        <h1 class="page-title page-title--xl">Twelve editions, pulled by hand</h1>
        <p class="page-lede">
          Seven posters and five cloth pieces from this year’s run. Every card is a print: tap it to turn it over for the run notes, then inquire about the one you want.
        </p>
      </div>
    </header>

    <section class="editions" aria-label="The twelve 2026 editions">
      <div class="editions-in">
        <div class="editions-bar">
          <div class="filters" role="group" aria-label="Filter editions">
            <button
              v-for="f in FILTERS"
              :key="f.id"
              type="button"
              class="filter-chip"
              :class="{ 'is-on': filter === f.id }"
              :aria-pressed="filter === f.id"
              :data-filter="f.id"
              @click="setFilter(f.id)"
            >
              {{ f.label }} <span class="filter-count">{{ counts[f.id] }}</span>
            </button>
          </div>
          <OpticsBar />
        </div>

        <p class="editions-count" role="status" aria-live="polite" data-editions-count>
          Showing {{ filtered.length }} of {{ EDITIONS.length }}
        </p>

        <ul v-if="filtered.length" class="ecard-grid" data-edition-grid>
          <li v-for="e in filtered" :key="e.id" class="ecard-cell">
            <EditionCard :edition="e" />
          </li>
        </ul>
        <div v-else class="editions-empty" role="status">
          <p>No editions in this filter yet. Try “All editions”.</p>
          <button type="button" class="btn btn--ghost" @click="setFilter('all')">Show all 12</button>
        </div>

        <div class="editions-note">
          <p>
            Every edition is numbered, signed and pulled in batches of twelve to sixty. When a run sells out it is not reprinted; the screen or block is retired. Prices include a tube or board.
          </p>
          <button type="button" class="btn btn--ghost" data-editions-inquire @click="openInquiry('general')">
            Ask about a studio proof
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
