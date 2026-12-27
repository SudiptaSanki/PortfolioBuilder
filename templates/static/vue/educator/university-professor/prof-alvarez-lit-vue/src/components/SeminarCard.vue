<script setup>
import { computed } from 'vue'

const props = defineProps({
  seminar: { type: Object, required: true },
  open: { type: Boolean, default: false },
})
defineEmits(['toggle', 'close'])

const previewAuthors = computed(() =>
  props.seminar.readings
    .slice(0, 3)
    .map((r) => r.author)
    .join(' · ')
)
</script>

<template>
  <article class="s-card" :class="{ 'is-flipped': open }" :data-card="seminar.id">
    <div class="s-card-inner">
      <!-- FRONT -->
      <div class="s-face s-front" :inert="open" :aria-hidden="open">
        <div class="s-top">
          <span class="s-code">{{ seminar.code }}</span>
          <span class="s-cat">{{ seminar.category }}</span>
        </div>
        <h2 class="s-title">{{ seminar.title }}</h2>
        <p class="s-when">
          <span>{{ seminar.day }}</span> {{ seminar.time }} · {{ seminar.room }}
        </p>
        <p class="s-blurb">{{ seminar.blurb }}</p>
        <p class="s-preview">
          <span>Readings</span> {{ previewAuthors }} +{{ seminar.readings.length - 3 }}
        </p>
        <div class="s-foot">
          <span class="s-count">{{ seminar.readings.length }} readings · 14 seats</span>
          <button
            type="button"
            class="s-flip-btn"
            :aria-expanded="open"
            :aria-controls="`s-back-${seminar.id}`"
            :data-flip="seminar.id"
            @click="$emit('toggle', seminar.id)"
          >
            Reading list <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <!-- BACK -->
      <div class="s-face s-back" :id="`s-back-${seminar.id}`" :inert="!open" :aria-hidden="!open">
        <div class="s-top">
          <span class="s-code">{{ seminar.code }}</span>
          <span class="s-cat">Reading list</span>
        </div>
        <h3 class="s-back-title">{{ seminar.title }}</h3>
        <ol class="s-readings">
          <li v-for="(r, i) in seminar.readings" :key="r.title">
            <span class="r-num">{{ i + 1 }}</span>
            <span class="r-text">
              <b>{{ r.author }}</b> — <i>{{ r.title }}</i
              ><template v-if="r.note"> <span class="r-note">({{ r.note }})</span></template>
            </span>
          </li>
        </ol>
        <p class="s-prep"><span>Prep</span>{{ seminar.prep }}</p>
        <div class="s-foot">
          <span class="s-count">{{ seminar.day }} · {{ seminar.time }}</span>
          <button
            type="button"
            class="s-flip-btn s-close-btn"
            :data-close="seminar.id"
            @click="$emit('close', seminar.id)"
          >
            <span aria-hidden="true">←</span> Back to card
          </button>
        </div>
      </div>
    </div>
  </article>
</template>
