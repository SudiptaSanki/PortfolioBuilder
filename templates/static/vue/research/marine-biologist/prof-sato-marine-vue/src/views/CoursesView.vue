<script setup>
import { ref, computed } from 'vue'
import { COURSES, TRACKS, TRACK_LABEL, COURSE_STATS } from '../data/courses'
import CourseCard from '../components/CourseCard.vue'
import { PHOTOS } from '../data/photos'
import { useAudio } from '../composables/useAudio'

const { playBlip } = useAudio()
const active = ref('all')
const query = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return COURSES.filter((c) => {
    const inTrack = active.value === 'all' || c.track === active.value
    if (!inTrack) return false
    if (!q) return true
    const hay = [c.code, c.title, c.blurb, TRACK_LABEL[c.track], c.level, c.term, ...c.units, c.reading]
      .join(' ')
      .toLowerCase()
    return hay.includes(q)
  })
})

const hasFilter = computed(() => active.value !== 'all' || query.value.trim() !== '')

function setTrack(id) {
  active.value = id
  playBlip(700, 0.6)
}

function onSearch() {
  /* reactive by v-model */
}

function reset() {
  active.value = 'all'
  query.value = ''
  playBlip(540, 0.6)
}
</script>

<template>
  <div class="view-courses">
    <!-- compact photo hero -->
    <section class="page-hero courses-hero" aria-labelledby="courses-title">
      <img
        class="page-hero__bg"
        :src="PHOTOS.coursesHero"
        alt=""
        width="1600"
        height="1200"
        fetchpriority="high"
        decoding="async"
      />
      <span class="page-hero__veil" aria-hidden="true"></span>
      <div class="shell page-hero__inner">
        <p class="eyebrow">02 · Autumn 2026 &amp; Spring 2027</p>
        <h1 id="courses-title" class="page-hero__title display">Field <em>Courses</em></h1>
        <p class="page-hero__lede">
          Twelve modules across marine biology, coral ecology, oceanography and underwater acoustics
          — every one built around days on the reef, not just slides in a lecture room.
        </p>
        <dl class="courses-stats">
          <div>
            <dt class="mono">Modules</dt>
            <dd class="display">{{ COURSE_STATS.total }}</dd>
          </div>
          <div>
            <dt class="mono">Tracks</dt>
            <dd class="display">{{ COURSE_STATS.tracks }}</dd>
          </div>
          <div>
            <dt class="mono">Credits</dt>
            <dd class="display">{{ COURSE_STATS.credits }}</dd>
          </div>
          <div>
            <dt class="mono">Field days</dt>
            <dd class="display">{{ COURSE_STATS.fieldDays }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- catalogue on Seafoam Mist -->
    <section class="section section--light on-light catalogue" aria-labelledby="catalogue-title">
      <div class="shell">
        <h2 id="catalogue-title" class="sr-only">Course catalogue</h2>

        <div class="filter-bar" role="search">
          <div class="filter-chips" role="group" aria-label="Filter modules by track">
            <button
              v-for="t in TRACKS"
              :key="t.id"
              class="chip"
              :class="{ 'is-active': active === t.id }"
              type="button"
              :aria-pressed="active === t.id ? 'true' : 'false'"
              @click="setTrack(t.id)"
            >
              {{ t.label }}
            </button>
          </div>

          <div class="filter-search">
            <label class="sr-only" for="course-search">Search modules</label>
            <input
              id="course-search"
              v-model="query"
              class="search-input"
              type="search"
              name="course-search"
              placeholder="Search: coral, sonar, pH, spawning…"
              autocomplete="off"
              @input="onSearch"
            />
            <button
              v-if="hasFilter"
              class="btn btn-sm btn-ghost filter-reset"
              type="button"
              @click="reset"
            >
              Reset filters
            </button>
          </div>

          <p class="filter-count mono" aria-live="polite">
            Showing {{ filtered.length }} of {{ COURSES.length }} modules
          </p>
        </div>

        <div v-if="filtered.length" class="course-grid">
          <CourseCard v-for="c in filtered" :key="c.id" :course="c" />
        </div>

        <div v-else class="course-empty" role="status">
          <p class="empty-code mono">404 · NO MODULE MATCHES</p>
          <p class="empty-title display">Nothing on this transect.</p>
          <p class="empty-lede">
            No module in the 2026–27 catalogue matches
            <strong v-if="query.trim()">“{{ query.trim() }}”</strong><span v-else>these filters</span>.
            Try <button class="empty-try" type="button" @click="query = 'coral'">coral</button>,
            <button class="empty-try" type="button" @click="query = 'sonar'">sonar</button> or
            <button class="empty-try" type="button" @click="query = 'pH'">pH</button> — or clear the
            filters and start again.
          </p>
          <button class="btn btn-dark" type="button" @click="reset">Clear filters</button>
        </div>

        <!-- how to read this catalogue -->
        <div class="how-band">
          <h3 class="how-title display">How to read this catalogue</h3>
          <div class="how-grid">
            <div class="how-item">
              <p class="how-k mono">Codes</p>
              <p>
                <strong>MB</strong> Marine Biology · <strong>CE</strong> Coral Ecology ·
                <strong>OC</strong> Oceanography · <strong>AC</strong> Acoustic. The first digit is
                the year you normally take it — 2 for second year, 3 for third and beyond.
              </p>
            </div>
            <div class="how-item">
              <p class="how-k mono">Credits &amp; field days</p>
              <p>
                One credit is roughly ten hours of study. Field days are full days on the reef flat
                or the vessel — count them as eight-hour blocks before you build your timetable.
              </p>
            </div>
            <div class="how-item">
              <p class="how-k mono">Flip any card</p>
              <p>
                Press <em>Open syllabus</em> and the card turns over: five units, the assessment
                split, the prerequisite and the core reading for each module.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- closing strip -->
    <section class="courses-close" aria-labelledby="courses-close-title">
      <div class="shell courses-close__inner">
        <div>
          <p class="eyebrow">Not sure which module fits?</p>
          <h2 id="courses-close-title" class="display courses-close__title">
            Twenty minutes on the quay decides it.
          </h2>
        </div>
        <div class="courses-close__actions">
          <a class="btn btn-coral" href="#/vessel">Book advising <span class="arr" aria-hidden="true">→</span></a>
          <a class="btn btn-ghost" href="#/lab">Test a heatwave in the Reef Lab</a>
        </div>
      </div>
    </section>
  </div>
</template>
