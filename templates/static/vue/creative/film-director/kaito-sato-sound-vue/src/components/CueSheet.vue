<script setup>
import { ref, computed } from 'vue'
import { CUES, CUE_FILTERS } from '../data/content.js'
import WaveformCanvas from './WaveformCanvas.vue'

const emit = defineEmits(['open-cue'])

const filter = ref('all')
const activeId = ref(CUES[0].id)

const filteredCues = computed(() =>
  filter.value === 'all' ? CUES : CUES.filter((c) => c.category === filter.value)
)
const previewCue = computed(
  () => filteredCues.value.find((c) => c.id === activeId.value) || filteredCues.value[0]
)

function countFor(id) {
  return id === 'all' ? CUES.length : CUES.filter((c) => c.category === id).length
}

function setFilter(id) {
  filter.value = id
  const list = id === 'all' ? CUES : CUES.filter((c) => c.category === id)
  if (list.length && !list.some((c) => c.id === activeId.value)) {
    activeId.value = list[0].id
  }
}

function setActive(id) {
  activeId.value = id
}

function openCue(cue, event) {
  const trigger =
    event?.currentTarget?.tagName === 'TR'
      ? event.currentTarget.querySelector('.cue-row__open') || event.currentTarget
      : event?.currentTarget || null
  emit('open-cue', cue, trigger)
}

function slug(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-')
}
</script>

<template>
  <section id="cues" class="cues section" aria-labelledby="cues-title">
    <div class="container">
      <header class="cues__head reveal">
        <div>
          <span class="eyebrow eyebrow--ink"><i class="eyebrow__no">03</i> CUE SHEET · SELECTED DELIVERABLES</span>
          <h2 id="cues-title" class="section-title section-title--ink">Eight cues, <span class="grad-ink">annotated.</span></h2>
        </div>
        <div class="cues__stamp" aria-hidden="true">
          <span>KAITO SATO · MASTER CUE SHEET</span>
          <span>REV 2026.12 · SHEET 01 / 01</span>
        </div>
      </header>

      <div class="cues__preview reveal" data-testid="cue-preview" style="--i: 1">
        <div class="cue-preview__wave">
          <div class="cue-preview__label">
            <span>NOW PREVIEWING</span>
            <span data-testid="cue-preview-id">{{ previewCue.id }} · {{ previewCue.length }}</span>
          </div>
          <WaveformCanvas
            :seed="previewCue.seed"
            :label="`Waveform preview for ${previewCue.title}`"
          />
          <div class="cue-preview__wavefoot">
            <span>0:00</span>
            <span>{{ previewCue.role }}</span>
            <span>{{ previewCue.length }}</span>
          </div>
        </div>

        <div class="cue-preview__info">
          <span class="cue-preview__kicker">{{ previewCue.project }} · {{ previewCue.category }}</span>
          <h3 class="cue-preview__title" data-testid="cue-preview-title">{{ previewCue.title }}</h3>
          <dl class="cue-preview__stats">
            <div><dt>BPM</dt><dd>{{ previewCue.bpm }}</dd></div>
            <div><dt>KEY</dt><dd>{{ previewCue.key }}</dd></div>
            <div><dt>LOUDNESS</dt><dd>{{ previewCue.lufs }}</dd></div>
            <div><dt>STATUS</dt><dd><span class="status-dot" :class="slug(previewCue.status)"></span>{{ previewCue.status }}</dd></div>
          </dl>
          <p class="cue-preview__hint">
            Hover or focus a row to inspect it. Click any row to open the full cue breakdown.
          </p>
        </div>
      </div>

      <div class="cues__toolbar reveal" style="--i: 2">
        <div class="cues__filters" role="group" aria-label="Filter cues">
          <button
            v-for="f in CUE_FILTERS"
            :key="f.id"
            type="button"
            class="cue-filter"
            :class="{ 'is-active': filter === f.id }"
            :aria-pressed="filter === f.id"
            :data-testid="'cue-filter-' + f.id"
            @click="setFilter(f.id)"
          >
            {{ f.label }} <span class="cue-filter__count">{{ countFor(f.id) }}</span>
          </button>
        </div>
        <span class="cues__showing" data-testid="cue-showing">Showing {{ filteredCues.length }} of {{ CUES.length }} cues</span>
      </div>

      <div class="cues__tablewrap reveal" style="--i: 3">
        <table class="cue-table" data-testid="cue-table">
          <thead>
            <tr>
              <th scope="col">Cue</th>
              <th scope="col">Project</th>
              <th scope="col" class="col-type">Type</th>
              <th scope="col">Length</th>
              <th scope="col" class="col-bpm">Tempo / Key</th>
              <th scope="col" class="col-stems">Stems</th>
              <th scope="col" class="col-lufs">Loudness</th>
              <th scope="col">Status</th>
              <th scope="col"><span class="visually-hidden">Open breakdown</span></th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="cue in filteredCues"
              :key="cue.id"
              class="cue-row"
              :class="{ 'is-active': previewCue.id === cue.id }"
              tabindex="0"
              :data-testid="'cue-row-' + cue.id"
              @mouseenter="setActive(cue.id)"
              @focusin="setActive(cue.id)"
              @click="openCue(cue, $event)"
              @keydown.enter.prevent="openCue(cue, $event)"
              @keydown.space.prevent="openCue(cue, $event)"
            >
              <td class="cue-row__id">
                <span class="cue-row__num">{{ cue.id }}</span>
                <span class="cue-row__title">{{ cue.title }}</span>
              </td>
              <td class="cue-row__project">{{ cue.project }}</td>
              <td class="col-type"><span class="pill" :class="'pill--' + cue.category.toLowerCase()">{{ cue.category }}</span></td>
              <td class="num">{{ cue.length }}</td>
              <td class="col-bpm num">{{ cue.bpm }} · {{ cue.key }}</td>
              <td class="col-stems num">{{ cue.stems.length }} stems</td>
              <td class="col-lufs num">{{ cue.lufs }}</td>
              <td><span class="status-dot" :class="slug(cue.status)"></span>{{ cue.status }}</td>
              <td class="cue-row__go">
                <button
                  type="button"
                  class="cue-row__open"
                  :aria-label="`Open cue breakdown for ${cue.title}`"
                  :data-testid="'cue-open-' + cue.id"
                  @click.stop="openCue(cue, $event.currentTarget)"
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <p v-if="!filteredCues.length" class="cues__empty">No cues in this category.</p>
      </div>

      <p class="cues__note">
        All cue titles, projects and numbers are fictional samples for this portfolio template.
        Hover previews the musical metadata; click opens notes, instrumentation and signal chain.
      </p>
    </div>
  </section>
</template>
