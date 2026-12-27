<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import SeminarCard from '../components/SeminarCard.vue'
import { SEMINARS, CATEGORIES } from '../data/seminars'
import { PHOTOS } from '../data/photos'
import { pendingSeminar, pendingCategory, pendingQuery } from '../composables/useSeminarsState'
import { useAudio } from '../composables/useAudio'

const { playKey, playReturn, playPage } = useAudio()

const category = ref('All')
const query = ref('')
const openId = ref(null)
const searchInput = ref(null)

const counts = computed(() => {
  const map = { All: SEMINARS.length }
  CATEGORIES.forEach((c) => {
    map[c.id] = SEMINARS.filter((s) => s.category === c.id).length
  })
  return map
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return SEMINARS.filter((s) => {
    if (category.value !== 'All' && s.category !== category.value) return false
    if (!q) return true
    const hay = [
      s.code,
      s.title,
      s.category,
      s.blurb,
      s.day,
      s.time,
      s.room,
      s.prep,
      ...s.readings.map((r) => `${r.author} ${r.title} ${r.note}`),
    ]
      .join(' ')
      .toLowerCase()
    return q.split(/\s+/).every((word) => hay.includes(word))
  })
})

const hasFilters = computed(() => category.value !== 'All' || query.value.trim() !== '')
const activeCount = computed(() => filtered.value.length)

function setCategory(id) {
  category.value = id
  playKey(0.6)
}

function resetFilters() {
  category.value = 'All'
  query.value = ''
  playKey(0.6)
  if (searchInput.value) searchInput.value.focus({ preventScroll: true })
}

function clearQuery() {
  query.value = ''
  if (searchInput.value) searchInput.value.focus({ preventScroll: true })
}

function toggleCard(id) {
  if (openId.value === id) {
    closeCard(id)
    return
  }
  openId.value = id
  playReturn()
  nextTick(() => {
    const back = document.querySelector(`[data-card="${id}"] [data-close="${id}"]`)
    if (back) back.focus({ preventScroll: true })
  })
}

function closeCard(id) {
  openId.value = null
  playKey(0.5)
  nextTick(() => {
    const front = document.querySelector(`[data-card="${id}"] [data-flip="${id}"]`)
    if (front) front.focus({ preventScroll: true })
  })
}

function onKey(e) {
  if (e.key === 'Escape' && openId.value) {
    e.preventDefault()
    closeCard(openId.value)
  }
}

// If the active filters remove the flipped card, reset it so no hidden card stays open.
watch(filtered, (list) => {
  if (openId.value && !list.some((s) => s.id === openId.value)) openId.value = null
})

onMounted(() => {
  if (pendingSeminar.value) {
    const target = SEMINARS.find((s) => s.id === pendingSeminar.value)
    category.value = pendingCategory.value || 'All'
    query.value = pendingQuery.value || ''
    if (target && category.value !== 'All' && category.value !== target.category) category.value = 'All'
    openId.value = pendingSeminar.value
    const id = pendingSeminar.value
    pendingSeminar.value = null
    nextTick(() => {
      const card = document.querySelector(`[data-card="${id}"]`)
      if (card) card.scrollIntoView({ block: 'center' })
      const back = document.querySelector(`[data-card="${id}"] [data-close="${id}"]`)
      if (back) back.focus({ preventScroll: true })
      playReturn()
    })
  }
  window.addEventListener('keydown', onKey)
})
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="view seminars-view">
    <!-- Header band -->
    <header class="page-head seminars-head">
      <div class="wrap seminars-head-grid">
        <div class="page-head-copy">
          <p class="kicker">02 · Seminar catalogue · Spring 2027</p>
          <h1 class="page-title">Seminars &amp; <em>Reading Lists</em></h1>
          <p class="lead page-lead">
            Twelve small seminars across four fields. Every card carries its full reading list, the
            preparation note, and the room where we will argue about it — flip any card to see what
            to read before the first meeting.
          </p>
          <ul class="head-meta">
            <li><b>12</b> seminars</li>
            <li><b>4</b> fields</li>
            <li><b>14</b> readers max</li>
            <li><b>7</b> weeks from 12 Jan</li>
          </ul>
        </div>
        <figure class="seminars-plate">
          <span class="sp-num">FIG. 02</span>
          <div class="sp-img">
            <img
              :src="PHOTOS.seminarBooks"
              alt="Round reading glasses resting on a stack of books beside a cup of tea"
              width="900"
              height="1350"
              decoding="async"
            />
          </div>
          <figcaption><span>Reading desk</span> — spectacles, three volumes, one question.</figcaption>
        </figure>
      </div>
    </header>

    <!-- Sticky filter bar -->
    <div class="filter-bar" role="region" aria-label="Filter seminars">
      <div class="wrap filter-in">
        <div class="filter-tabs" role="group" aria-label="Filter by field">
          <button
            type="button"
            class="f-tab"
            :class="{ active: category === 'All' }"
            :aria-pressed="category === 'All'"
            data-filter="All"
            @click="setCategory('All')"
          >
            All <span>{{ counts.All }}</span>
          </button>
          <button
            v-for="c in CATEGORIES"
            :key="c.id"
            type="button"
            class="f-tab"
            :class="{ active: category === c.id }"
            :aria-pressed="category === c.id"
            :data-filter="c.id"
            @click="setCategory(c.id)"
          >
            {{ c.label }} <span>{{ counts[c.id] }}</span>
          </button>
        </div>

        <div class="filter-tools">
          <label class="search-box">
            <span class="sr-only">Search seminars</span>
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8" />
              <path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
            <input
              ref="searchInput"
              v-model="query"
              type="search"
              placeholder="Search titles, codes, authors…"
              aria-label="Search seminars"
              autocomplete="off"
              data-search
            />
            <button
              v-if="query"
              type="button"
              class="search-clear"
              aria-label="Clear search"
              data-clear-search
              @click="clearQuery"
            >
              ×
            </button>
          </label>
          <p class="filter-count" aria-live="polite" data-count>
            Showing <b>{{ activeCount }}</b> of {{ SEMINARS.length }}
          </p>
          <button
            v-if="hasFilters"
            type="button"
            class="f-reset"
            data-reset-filters
            @click="resetFilters"
          >
            Reset filters
          </button>
        </div>
      </div>
    </div>

    <!-- Cards on mist -->
    <section class="section is-mist sem-grid-sec" aria-label="Seminar cards">
      <div class="wrap">
        <div v-if="filtered.length" class="sem-grid" data-sem-grid>
          <SeminarCard
            v-for="s in filtered"
            :key="s.id"
            :seminar="s"
            :open="openId === s.id"
            @toggle="toggleCard"
            @close="closeCard"
          />
        </div>

        <div v-else class="empty-state" role="status" data-empty>
          <p class="folio">Empty shelf · 0 results</p>
          <p class="empty-title">Nothing on this shelf.</p>
          <p class="empty-text">
            No seminar matches <b>“{{ query.trim() || category }}”</b> in {{ category === 'All' ? 'any field' : category }}.
            Try a broader term — <i>sonnet</i>, <i>exile</i>, <i>Plato</i> — or reset the filters.
          </p>
          <button type="button" class="btn btn-dark" data-empty-reset @click="resetFilters">
            Reset filters <span class="arr" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>

    <!-- How to read a card -->
    <section class="section how-band" aria-labelledby="how-title">
      <div class="wrap how-grid">
        <div>
          <p class="kicker">How to read a card</p>
          <h2 id="how-title" class="h-sec">Flip. Read the list. <em>Bring a question.</em></h2>
          <ol class="how-steps">
            <li>
              <span class="how-num">01</span>
              <div>
                <h3>Choose a field, or search a name</h3>
                <p>Literature, Philosophy, Poetics, Ethics — or type “translation” and see where it lands.</p>
              </div>
            </li>
            <li>
              <span class="how-num">02</span>
              <div>
                <h3>Flip the card for the reading list</h3>
                <p>Five titles, the edition note, and the one preparation I will ask about in the first ten minutes.</p>
              </div>
            </li>
            <li>
              <span class="how-num">03</span>
              <div>
                <h3>Bring the sentence you distrust</h3>
                <p>Every seminar begins with a page you have marked, not with a summary of the whole book.</p>
              </div>
            </li>
          </ol>
        </div>
        <figure class="how-plate">
          <img
            :src="PHOTOS.plateSeminar"
            alt="Students in a wood-panelled seminar room in discussion with their professor"
            width="1400"
            height="933"
            loading="lazy"
            decoding="async"
          />
          <figcaption><span>In session</span> LIT 204, Old Library Court — fourteen chairs, no lectern.</figcaption>
        </figure>
      </div>
    </section>

    <!-- Closing strip -->
    <section class="sem-cta" aria-labelledby="sem-cta-title">
      <div class="wrap sem-cta-in">
        <div>
          <p class="kicker">Torn between two?</p>
          <h2 id="sem-cta-title" class="sem-cta-title">Bring your <em>shortlist</em> to a drop-in.</h2>
        </div>
        <div class="sem-cta-actions">
          <a class="btn btn-primary" href="#/office-hours" @click="playPage">
            Book office hours <span class="arr" aria-hidden="true">→</span>
          </a>
          <a class="btn btn-ghost" href="#/scansion" @click="playPage">Open the Scansion Lab</a>
        </div>
      </div>
    </section>
  </div>
</template>
