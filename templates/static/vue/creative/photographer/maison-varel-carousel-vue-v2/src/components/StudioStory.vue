<script setup>
// #about — Studio story and editorial monograph: statement, story, studio
// facts, a paired plate spread drawn from the same eight photographs, selected
// clients and recognition.
import { computed } from 'vue'
import { ABOUT } from '../data/site.js'
import { plateBySlug } from '../data/plates.js'

const emit = defineEmits(['open'])

const pair = computed(() =>
  ABOUT.pair
    .map((item) => ({ ...item, plate: plateBySlug(item.slug) }))
    .filter((item) => item.plate)
)

function openPair(slug) {
  emit('open', slug, 'about')
}
</script>

<template>
  <section id="about" class="section about-section" data-section="about" aria-labelledby="about-title">
    <div class="section-inner">
      <header class="about-head" data-reveal>
        <p class="about-kicker">{{ ABOUT.kicker }}</p>
        <h2 id="about-title" class="about-statement">{{ ABOUT.statement }}</h2>
      </header>

      <div class="about-grid" data-reveal>
        <div class="about-story">
          <p class="about-lead">{{ ABOUT.intro }}</p>
          <p v-for="(para, i) in ABOUT.paragraphs" :key="i">{{ para }}</p>
        </div>
        <aside class="about-facts" aria-label="Studio facts">
          <dl>
            <div v-for="f in ABOUT.facts" :key="f.label" class="fact-row">
              <dt>{{ f.label }}</dt>
              <dd>{{ f.value }}</dd>
            </div>
          </dl>
        </aside>
      </div>

      <div class="about-pair" data-reveal>
        <div
          v-for="(item, i) in pair"
          :key="item.slug"
          class="about-plate"
          :class="[`is-${item.plate.format}`, `is-${i}`]"
        >
          <button
            type="button"
            class="about-plate-btn"
            :aria-label="`Open case study: ${item.plate.title}`"
            :data-slug="item.plate.slug"
            @click="openPair(item.slug)"
          >
            <span class="about-plate-frame" :style="{ aspectRatio: item.plate.aspect }">
              <img
                :src="item.plate.image"
                :alt="item.plate.alt"
                :style="{ objectPosition: item.plate.cardPosition }"
                draggable="false"
                decoding="async"
              />
            </span>
          </button>
          <p class="about-plate-cap">
            <span>{{ item.caption }}</span>
            <span class="about-plate-open">Open case study</span>
          </p>
        </div>
      </div>

      <div class="about-columns" data-reveal>
        <div class="about-col">
          <h3 class="about-h3">Selected clients</h3>
          <ul class="client-list">
            <li v-for="c in ABOUT.clients" :key="c">{{ c }}</li>
          </ul>
        </div>
        <div class="about-col">
          <h3 class="about-h3">Recognition</h3>
          <ul class="recog-list">
            <li v-for="r in ABOUT.recognition" :key="r.year + r.text">
              <span class="recog-year tabular">{{ r.year }}</span>
              <span>{{ r.text }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="about-cta" data-reveal>
        <p class="about-cta-line">Have something in mind?</p>
        <a class="btn-primary" href="#contact">Start a conversation</a>
      </div>
    </div>
  </section>
</template>
