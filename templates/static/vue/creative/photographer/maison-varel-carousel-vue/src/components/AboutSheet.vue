<script setup>
import { ref } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import SheetBar from './SheetBar.vue'
import { ABOUT } from '../data/site.js'
import { useFocusTrap } from '../composables/useFocusTrap.js'

const emit = defineEmits(['close', 'contact'])
const sheetRef = ref(null)
useFocusTrap(sheetRef, { onEscape: () => emit('close') })
</script>

<template>
  <div
    ref="sheetRef"
    class="sheet about-sheet"
    role="dialog"
    aria-modal="true"
    aria-labelledby="about-title"
    tabindex="-1"
  >
    <SheetBar label="About" close-label="Close About" @close="emit('close')" />

    <main class="about-wrap">
      <header class="about-head">
        <p class="about-kicker">Antwerp, since <span class="tabular">2018</span></p>
        <h2 id="about-title" class="about-statement">{{ ABOUT.statement }}</h2>
      </header>

      <div class="about-grid">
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

      <section class="about-services" aria-labelledby="services-title">
        <h3 id="services-title" class="about-h3">What the studio does</h3>
        <ol class="service-list">
          <li v-for="(s, i) in ABOUT.services" :key="s.title" class="service-item">
            <span class="service-no tabular">{{ String(i + 1).padStart(2, '0') }}</span>
            <div class="service-body">
              <h4>{{ s.title }}</h4>
              <p>{{ s.body }}</p>
            </div>
          </li>
        </ol>
      </section>

      <section class="about-columns" aria-label="Clients and recognition">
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
      </section>

      <section class="about-cta">
        <p class="about-cta-line">Have something in mind?</p>
        <button type="button" class="btn-primary" @click="emit('contact')">
          <span>Start a conversation</span>
          <ArrowRight :size="16" :stroke-width="1.5" aria-hidden="true" />
        </button>
      </section>
    </main>
  </div>
</template>
