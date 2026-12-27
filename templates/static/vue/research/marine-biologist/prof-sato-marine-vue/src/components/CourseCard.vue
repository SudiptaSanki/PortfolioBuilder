<script setup>
import { ref } from 'vue'
import { TRACK_LABEL } from '../data/courses'
import { useAudio } from '../composables/useAudio'

const props = defineProps({
  course: { type: Object, required: true },
})

const { playBlip } = useAudio()
const flipped = ref(false)

function flip() {
  flipped.value = !flipped.value
  playBlip(flipped.value ? 760 : 520, 0.6)
}
</script>

<template>
  <article class="course-card" :class="[`track-${course.track}`, { 'is-flipped': flipped }]">
    <div class="cc-inner">
      <!-- front face -->
      <div class="cc-face cc-front" :inert="flipped">
        <div class="cc-top">
          <span class="cc-track mono">{{ TRACK_LABEL[course.track] }}</span>
          <span class="cc-level mono">{{ course.level }}</span>
        </div>
        <p class="cc-code display">{{ course.code }}</p>
        <h3 class="cc-title">{{ course.title }}</h3>
        <p class="cc-blurb">{{ course.blurb }}</p>
        <div class="cc-meta mono">
          <span>{{ course.credits }} CR</span>
          <span>{{ course.term }}</span>
          <span>{{ course.fieldDays }} FIELD DAYS</span>
        </div>
        <button
          class="btn btn-sm btn-dark cc-btn"
          type="button"
          aria-expanded="false"
          :aria-controls="`syl-${course.id}`"
          @click="flip"
        >
          Open syllabus <span class="arr" aria-hidden="true">→</span>
        </button>
      </div>

      <!-- back face -->
      <div class="cc-face cc-back" :id="`syl-${course.id}`" :inert="!flipped">
        <div class="cc-top">
          <span class="cc-track mono">{{ course.code }} · Syllabus</span>
          <span class="cc-level mono">5 units</span>
        </div>
        <ol class="cc-units">
          <li v-for="(u, i) in course.units" :key="u">
            <span class="mono">{{ String(i + 1).padStart(2, '0') }}</span>{{ u }}
          </li>
        </ol>
        <dl class="cc-dl">
          <div>
            <dt class="mono">Assessment</dt>
            <dd>{{ course.assessment }}</dd>
          </div>
          <div>
            <dt class="mono">Prerequisite</dt>
            <dd>{{ course.prerequisite }}</dd>
          </div>
          <div>
            <dt class="mono">Core reading</dt>
            <dd>{{ course.reading }}</dd>
          </div>
        </dl>
        <button
          class="btn btn-sm btn-coral cc-btn"
          type="button"
          aria-expanded="true"
          :aria-controls="`syl-${course.id}`"
          @click="flip"
        >
          <span class="arr" aria-hidden="true">←</span> Close syllabus
        </button>
      </div>
    </div>
  </article>
</template>
