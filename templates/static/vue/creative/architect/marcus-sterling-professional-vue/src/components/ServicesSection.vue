<script setup>
import { SERVICES, PRINCIPLES } from '../data/practice.js'
import SplitText from './SplitText.vue'

const emit = defineEmits(['book'])
</script>

<template>
  <section id="services" class="section theme-dark svc" data-zone="dark" aria-labelledby="svc-title">
    <div class="shell">
      <header class="sec-head">
        <div class="reveal">
          <p class="kicker"><span class="kicker__num">02</span> Advisory services &amp; engagement models</p>
          <SplitText id="svc-title" class="sec-title" :parts="[{ t: 'Three ways to ' }, { t: 'engage.', em: true }]" />
        </div>
        <p class="sec-lede reveal">
          Every engagement carries a fixed scope, a named deliverable and a date. Pick the one that fits the question
          in front of you — or open the booking dialog and we will settle it on the first call.
        </p>
      </header>

      <div class="svc__grid">
        <article v-for="s in SERVICES" :key="s.id" class="svc__card reveal">
          <div class="svc__top">
            <span class="svc__num" aria-hidden="true">{{ s.num }}</span>
            <span class="svc__tag mono">{{ s.tag }}</span>
          </div>
          <h3 class="svc__title">{{ s.title }}</h3>
          <p class="svc__summary">{{ s.summary }}</p>

          <div class="svc__block">
            <h4 class="svc__label mono">Scope</h4>
            <ul class="svc__scope">
              <li v-for="item in s.scope" :key="item"><span class="svc__tick" aria-hidden="true"></span>{{ item }}</li>
            </ul>
          </div>

          <div class="svc__block">
            <h4 class="svc__label mono">Typical timeline</h4>
            <p class="svc__timeline">
              <span class="svc__tl-short">{{ s.timelineShort }}</span>
              <span>{{ s.timeline }}</span>
            </p>
            <div class="svc__bar" aria-hidden="true"><i></i><i></i><i></i></div>
          </div>

          <div class="svc__block">
            <h4 class="svc__label mono">Deliverables</h4>
            <ul class="svc__chips">
              <li v-for="d in s.deliverables" :key="d">{{ d }}</li>
            </ul>
          </div>

          <footer class="svc__foot">
            <p class="svc__fee mono">{{ s.fee }}</p>
            <button class="btn btn--amber svc__btn" type="button" @click="emit('book', s.title)">
              Request this engagement <span class="btn__arr" aria-hidden="true">→</span>
            </button>
          </footer>
        </article>
      </div>

      <div class="svc__principles reveal">
        <h3 class="svc__principles-title mono">Engagement principles</h3>
        <ul>
          <li v-for="p in PRINCIPLES" :key="p.num">
            <span class="svc__pr-num mono" aria-hidden="true">{{ p.num }}</span>
            <div>
              <strong>{{ p.title }}</strong>
              <p>{{ p.text }}</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
