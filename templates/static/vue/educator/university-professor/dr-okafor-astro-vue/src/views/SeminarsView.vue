<script setup>
import { ref, computed } from 'vue'
import { COURSES, TRACKS, TRACK_LABEL, COURSE_STATS } from '../data/courses'
import CourseCard from '../components/CourseCard.vue'
import { PHOTOS } from '../data/photos'

const activeTrack = ref('all')
const query = ref('')

const FILTERS = [{ id: 'all', label: 'All' }, ...TRACKS.map((t) => ({ id: t.id, label: t.label }))]

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return COURSES.filter((c) => {
    if (activeTrack.value !== 'all' && c.track !== activeTrack.value) return false
    if (!q) return true
    const hay = [
      c.code,
      c.title,
      c.blurb,
      c.track,
      TRACK_LABEL[c.track],
      c.level,
      c.reading,
      c.keywords,
      ...c.units,
    ]
      .join(' ')
      .toLowerCase()
    return q.split(/\s+/).every((part) => hay.includes(part))
  })
})

const countLabel = computed(() => `Showing ${filtered.value.length} of ${COURSES.length} seminars`)
const isEmpty = computed(() => filtered.value.length === 0)

const QUICK = ['transit', 'extremophile', 'biosignature', 'spectroscopy', 'instrument', 'methane']

function reset() {
  activeTrack.value = 'all'
  query.value = ''
}

function quickSearch(term) {
  activeTrack.value = 'all'
  query.value = term
}

function setTrack(id) {
  activeTrack.value = id
}
</script>

<template>
  <div class="view-seminars">
    <!-- page hero -->
    <section class="page-hero seminars-hero" aria-labelledby="seminars-title">
      <img
        class="page-hero__bg"
        :src="PHOTOS.coursesHero"
        alt=""
        width="1800"
        height="1012"
        fetchpriority="high"
        decoding="async"
      />
      <span class="page-hero__veil" aria-hidden="true"></span>
      <div class="shell page-hero__inner">
        <p class="crumb">02 · Seminars &amp; course catalogue</p>
        <h1 id="seminars-title" class="page-title">Seminars &amp; Course Catalogue</h1>
        <p class="page-lede">
          Twelve modules across four tracks — astrobiology, exoplanets, planetary science and
          instrumentation — taught on the ridge with field nights in the dome and practicals at the
          WET-1 bench. Flip any card for the five units, the assessment and the core reading.
        </p>
        <div class="page-stats">
          <div class="page-stat"><b>{{ COURSE_STATS.count }}</b><span>modules</span></div>
          <div class="page-stat"><b>{{ COURSE_STATS.tracks }}</b><span>tracks</span></div>
          <div class="page-stat"><b>{{ COURSE_STATS.credits }}</b><span>credits</span></div>
          <div class="page-stat"><b>{{ COURSE_STATS.fieldNights }}</b><span>field nights</span></div>
        </div>
      </div>
    </section>

    <!-- sticky filter bar -->
    <div class="filter-band">
      <div class="shell filter-inner">
        <div class="filter-chips" role="group" aria-label="Filter seminars by track">
          <button
            v-for="f in FILTERS"
            :key="f.id"
            class="chip"
            :class="{ 'is-active': activeTrack === f.id }"
            type="button"
            :aria-pressed="activeTrack === f.id ? 'true' : 'false'"
            @click="setTrack(f.id)"
          >
            {{ f.label }}
          </button>
        </div>

        <div class="filter-search">
          <label class="sr-only" for="seminar-search">Search seminars by title, code, gas or keyword</label>
          <input
            id="seminar-search"
            v-model="query"
            class="search-input"
            type="search"
            placeholder="Search title, code, gas or keyword…"
            autocomplete="off"
          />
        </div>

        <div class="filter-end">
          <button class="btn btn-sm btn-ghost" type="button" @click="reset">Reset</button>
          <p class="filter-count mono" role="status" aria-live="polite">{{ countLabel }}</p>
        </div>
      </div>
    </div>

    <!-- card grid / empty state -->
    <section class="section cards-sec" aria-label="Seminar modules">
      <div class="shell">
        <div v-if="!isEmpty" class="cards-grid">
          <CourseCard v-for="c in filtered" :key="c.id" :course="c" />
        </div>

        <div v-else class="empty-state" role="status">
          <p class="empty-k mono">0 SEMINARS FOUND</p>
          <h2 class="empty-title display">
            No seminars match “{{ query.trim() || 'those filters' }}”.
          </h2>
          <p class="empty-note">
            The catalogue reads titles, codes, blurbs, units, readings and keywords. Try a broader
            term, or clear the filter and search again.
          </p>
          <div class="empty-actions">
            <button class="btn btn-sm btn-cyan" type="button" @click="reset">Reset filters</button>
          </div>
          <p class="empty-k2 mono">QUICK SEARCHES</p>
          <div class="empty-quick">
            <button v-for="q in QUICK" :key="q" class="chip" type="button" @click="quickSearch(q)">
              {{ q }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- how to read this catalogue -->
    <section class="section section--light on-light how-sec" aria-labelledby="how-title">
      <div class="shell">
        <div class="section-head">
          <div>
            <p class="eyebrow">Reading the catalogue</p>
            <h2 id="how-title" class="section-title">How to read <em>a card.</em></h2>
          </div>
          <p class="section-lede">
            A short key to the codes, the credits and the back of each flip card — everything you
            need to plan a term on the ridge.
          </p>
        </div>

        <div class="how-grid">
          <ol class="how-list">
            <li class="how-item">
              <span class="how-no mono">01</span>
              <div>
                <h3 class="how-h">Codes &amp; levels</h3>
                <p>
                  AB — Astrobiology · EX — Exoplanets · PS — Planetary Science · IN — Instrumentation.
                  The first digit is the level: 100 foundation, 200 core, 300 research, 400 field.
                </p>
              </div>
            </li>
            <li class="how-item">
              <span class="how-no mono">02</span>
              <div>
                <h3 class="how-h">Flip a card</h3>
                <p>
                  Press <strong>Open syllabus</strong> to turn a card over: five units, assessment,
                  prerequisite and core reading. Press <strong>Close syllabus</strong> or <kbd>Esc</kbd>
                  to turn it back — focus follows you both ways.
                </p>
              </div>
            </li>
            <li class="how-item">
              <span class="how-no mono">03</span>
              <div>
                <h3 class="how-h">Filter &amp; search</h3>
                <p>
                  The chips filter by track; the search box reads titles, codes, blurb, units,
                  readings and keywords. When nothing matches, the empty state offers quick searches.
                </p>
              </div>
            </li>
          </ol>

          <figure class="how-plate">
            <img
              :src="PHOTOS.seminarRoom"
              alt="Students taking notes in a tiered wooden lecture hall"
              width="1400"
              height="933"
              loading="lazy"
              decoding="async"
            />
            <figcaption class="mono">
              Plate 05 — Ridge seminar room · Friday 16:00 · Pexels 8197505
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  </div>
</template>
