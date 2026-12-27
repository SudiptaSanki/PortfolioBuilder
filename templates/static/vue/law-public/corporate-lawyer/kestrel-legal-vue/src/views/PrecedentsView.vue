<script setup>
import { computed } from 'vue'
import PrecedentCard from '../components/PrecedentCard.vue'
import { CATEGORIES, PRECEDENTS, PRECEDENT_COUNT_BY_CAT } from '../data/precedents'
import { PHOTOS } from '../data/photos'
import { usePrecedentsState } from '../composables/usePrecedentsState'
import { useAudio } from '../composables/useAudio'

const { category, query, reset } = usePrecedentsState()
const { playTick, playGavel } = useAudio()

const activeLabel = computed(() => CATEGORIES.find((c) => c.id === category.value)?.label || 'All briefs')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return PRECEDENTS.filter((p) => {
    if (category.value !== 'all' && p.category !== category.value) return false
    if (!q) return true
    const hay = [p.name, p.short, p.cite, p.question, p.held, p.hook, p.note, p.tags.join(' ')]
      .join(' ')
      .toLowerCase()
    return q.split(/\s+/).every((w) => hay.includes(w))
  })
})

const isDirty = computed(() => category.value !== 'all' || query.value.trim() !== '')

function setCat(id) {
  if (category.value === id) return
  category.value = id
  playTick(0.55)
}

function onSearch() {
  /* v-model updates query; nothing else to do */
}

function clearAll() {
  reset()
  playGavel(0.5)
}
</script>

<template>
  <div class="view view-precedents">
    <header class="page-head page-head-precedents">
      <div class="wrap page-head-grid">
        <div>
          <p class="eyebrow mono">02 · Precedents &amp; case briefs</p>
          <h1 class="page-title">Precedents &amp; Case Briefs</h1>
          <p class="page-lead">
            Twelve briefs across four benches — copyright, patent, media and AI-rights. Flip any
            card for the holding, the statutory hook and the practice note we carry into the next
            matter.
          </p>
          <ul class="page-meta" role="list">
            <li><b>12</b> briefs</li>
            <li><b>4</b> benches</li>
            <li><b>sealed</b> Dec 2026</li>
          </ul>
        </div>
        <figure class="page-plate">
          <img
            :src="PHOTOS.precedentsPlate"
            alt="A patent drawing of a camera for a modern photograph, lying beside the lens it describes"
            width="1200"
            height="800"
          />
          <figcaption class="mono">Archive plate · patent drawing · Pexels 4172287</figcaption>
        </figure>
      </div>
    </header>

    <div class="filter-bar" data-filter-bar>
      <div class="wrap filter-in">
        <div class="filter-chips" role="group" aria-label="Filter briefs by bench">
          <button
            v-for="c in CATEGORIES"
            :key="c.id"
            type="button"
            class="filter-chip"
            :class="{ active: category === c.id }"
            :aria-pressed="category === c.id"
            :data-cat="c.id"
            @click="setCat(c.id)"
          >
            {{ c.label }} <span class="chip-n">{{ PRECEDENT_COUNT_BY_CAT[c.id] }}</span>
          </button>
        </div>

        <div class="filter-search">
          <label class="sr-only" for="precedent-search">Search case briefs</label>
          <svg class="search-ic" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8" />
            <path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          <input
            id="precedent-search"
            v-model="query"
            type="search"
            class="search-input"
            placeholder="Search names, holdings, citations…"
            autocomplete="off"
            data-search
            @input="onSearch"
          />
        </div>

        <div class="filter-status">
          <p class="filter-count mono" aria-live="polite" data-count>
            Showing <b>{{ filtered.length }}</b> of {{ PRECEDENTS.length }} briefs
            <span v-if="isDirty" class="count-cat">· {{ activeLabel }}</span>
          </p>
          <button type="button" class="filter-reset" :class="{ 'is-dirty': isDirty }" data-reset @click="clearAll">
            Reset
          </button>
        </div>
      </div>
    </div>

    <div class="precedents-body">
      <div class="wrap">
        <div v-if="filtered.length" class="cards-grid" data-cards>
          <PrecedentCard v-for="p in filtered" :key="p.id" :item="p" :total="PRECEDENTS.length" />
        </div>

        <div v-else class="empty" data-empty>
          <p class="empty-kicker mono">Nothing on the shelf</p>
          <h2 class="empty-title">No briefs match those filters.</h2>
          <p class="empty-text">
            Try a broader word — “licence”, “voice”, “inventive step” — or clear the bench filter
            and search again across all twelve briefs.
          </p>
          <button type="button" class="btn btn-crimson" data-empty-reset @click="clearAll">
            Clear filters
          </button>
        </div>

        <section class="legend" aria-labelledby="legend-title">
          <h2 id="legend-title" class="legend-title">How to read a brief</h2>
          <div class="legend-grid">
            <div class="legend-item">
              <p class="legend-n mono">01</p>
              <h3>Held</h3>
              <p>The rule the bench drew from the facts — written to be quoted in a letter before action.</p>
            </div>
            <div class="legend-item">
              <p class="legend-n mono">02</p>
              <h3>Statutory hook</h3>
              <p>The section, article or principle the argument hangs on, so you know where to look next.</p>
            </div>
            <div class="legend-item">
              <p class="legend-n mono">03</p>
              <h3>Practice note</h3>
              <p>The habit we recommend before the next matter gets to court.</p>
            </div>
          </div>
          <p class="legend-note mono">
            All twelve cases, parties and citations are fictional — written to show how the bench reasons, not as authority.
          </p>
        </section>
      </div>
    </div>
  </div>
</template>
