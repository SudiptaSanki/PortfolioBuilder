<script setup>
import { ref } from 'vue'
import { STUDIO, PROCESS, FACT_LEDGER, STUDIO_FAQS } from '../data/site'
import { STUDIO_PLATES } from '../data/photos'
import { openInquiry } from '../composables/useInquiry'
import { playTick } from '../composables/useAudio'

const openFaq = ref(-1)

function toggleFaq(i) {
  openFaq.value = openFaq.value === i ? -1 : i
  playTick(0.5)
}

function setFaq(i, e) {
  if (e.key !== 'Enter' && e.key !== ' ') return
  e.preventDefault()
  toggleFaq(i)
}
</script>

<template>
  <div class="view view--studio">
    <header class="page-head">
      <div class="page-head-in">
        <p class="eyebrow eyebrow--light">The studio · {{ STUDIO.place }}</p>
        <h1 class="page-title">Two presses, one dye vat, and a lot of pegs</h1>
        <p class="page-lede">
          Sable &amp; Cloth is a two-person print studio on Warren Street in Hudson, New York, founded in 2019 by {{ STUDIO.founders }}. We print posters on paper and pattern cloth by the bolt, both by hand.
        </p>
      </div>
    </header>

    <section class="plates" aria-label="Inside the studio">
      <ul class="plates-grid">
        <li v-for="(p, i) in STUDIO_PLATES" :key="p.id" class="plate" :class="`plate--${i + 1}`">
          <figure class="plate-fig">
            <img :src="p.url" :alt="p.alt" loading="lazy" decoding="async" />
            <figcaption class="plate-cap">{{ p.caption }}</figcaption>
          </figure>
        </li>
      </ul>
    </section>

    <section class="story" aria-labelledby="story-title">
      <div class="story-in">
        <div class="story-copy">
          <h2 id="story-title" class="section-title">What we do, and how</h2>
          <p>
            The studio began with one proof press and a box of wood type bought second-hand upstate. Seven years on there are two proof presses, a 1954 platen press that still needs a spanner to wake up, and a six-station screen carousel that turns out most of the posters.
          </p>
          <p>
            The cloth side runs out of the back room: one 12-metre indigo vat, a scoured bolt on the table, and a line of pegs across the yard. Dye recipes are written on the wall and corrected in pencil. Every cloth piece in an edition is cut from the same bolt.
          </p>
          <p>
            We print in small runs on purpose. A poster edition is twenty-four to sixty sheets; a cloth edition is twelve to thirty lengths. When a run is gone the screen is reclaimed or the block is retired — the only way to get a sheet is to ask about the ones still on the wall.
          </p>
        </div>

        <dl class="fact-ledger">
          <div v-for="f in FACT_LEDGER" :key="f.label" class="fact-row">
            <dt class="fact-lab">{{ f.label }}</dt>
            <dd class="fact-val">{{ f.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="process" aria-labelledby="process-title">
      <div class="process-in">
        <h2 id="process-title" class="section-title">From drawing to rack</h2>
        <ol class="process-list">
          <li v-for="p in PROCESS" :key="p.step" class="process-step">
            <h3 class="process-name">{{ p.step }}</h3>
            <p class="process-body">{{ p.body }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="visit" aria-labelledby="visit-title">
      <div class="visit-in">
        <div class="visit-col">
          <h2 id="visit-title" class="section-title">Visit the press floor</h2>
          <p class="visit-addr">
            {{ STUDIO.address[0] }}<br />
            {{ STUDIO.address[1] }}
          </p>
          <p class="visit-p">{{ STUDIO.hours }}</p>
          <p class="visit-p">{{ STUDIO.pressFloor }}</p>
          <p class="visit-p visit-mono">{{ STUDIO.email }} · {{ STUDIO.phone }}</p>
          <div class="visit-btns">
            <button type="button" class="btn btn--lime" data-visit-inquire @click="openInquiry('general')">Start an inquiry</button>
            <a class="btn btn--ghost" href="#/editions">See the 2026 editions</a>
          </div>
        </div>

        <div class="faq" aria-label="Studio questions">
          <div v-for="(f, i) in STUDIO_FAQS" :key="f.q" class="faq-item" :class="{ 'is-open': openFaq === i }">
            <h3 class="faq-h">
              <button
                type="button"
                class="faq-btn"
                :aria-expanded="openFaq === i"
                :aria-controls="`faq-panel-${i}`"
                :id="`faq-btn-${i}`"
                :data-faq="i"
                @click="toggleFaq(i)"
                @keydown="setFaq(i, $event)"
              >
                <span>{{ f.q }}</span>
                <span class="faq-ico" aria-hidden="true">{{ openFaq === i ? '−' : '+' }}</span>
              </button>
            </h3>
            <div
              :id="`faq-panel-${i}`"
              class="faq-panel"
              role="region"
              :aria-labelledby="`faq-btn-${i}`"
              :hidden="openFaq !== i"
            >
              <p class="faq-a">{{ f.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
