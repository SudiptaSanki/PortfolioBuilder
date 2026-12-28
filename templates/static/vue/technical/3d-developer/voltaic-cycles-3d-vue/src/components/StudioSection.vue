<script setup>
// Studio — engagement tiers, process, selected programmes with measured
// outcomes, testimonials and studio facts (Business / Industrial archetype).
import { TIERS, PROCESS, CASES, TESTIMONIALS, STUDIO_FACTS } from '../data/platform.js'

const emit = defineEmits(['inquiry'])

function scopeTier(t) {
  emit('inquiry', {
    type: 'studio',
    message: `Programme enquiry: ${t.name} (${t.weeks}, ${t.from}). Our platform is ______ and our target launch is ______.`,
  })
}
</script>

<template>
  <section id="studio" class="studio section" aria-labelledby="studio-title">
    <div class="wrap">
      <header class="sec-head" v-reveal>
        <p class="kicker mono"><span class="kicker__num">05</span> Studio · Programmes &amp; Proof</p>
        <h2 id="studio-title" class="sec-title">Sketch to <em>pilot build.</em></h2>
        <p class="sec-lede">
          Voltaic Cycles is a 14-person industrial design and mobility engineering studio. Frame architecture, drive
          integration and wind-tunnel validation sit in one room, so decisions do not wait on a hand-off.
        </p>
      </header>

      <!-- engagement tiers -->
      <div class="tiers">
        <article
          v-for="(t, i) in TIERS"
          :key="t.id"
          class="tier"
          :class="{ 'tier--flagship': t.flagship }"
          v-reveal="i * 80"
          :data-tier="t.id"
        >
          <div class="tier__head">
            <span class="tier__weeks mono">{{ t.weeks }}</span>
            <span v-if="t.flagship" class="tier__flag mono">MOST BOOKED</span>
          </div>
          <h3 class="tier__name">{{ t.name }}</h3>
          <p class="tier__body">{{ t.body }}</p>
          <ul class="tier__list">
            <li v-for="it in t.items" :key="it">{{ it }}</li>
          </ul>
          <div class="tier__foot">
            <span class="tier__price">{{ t.from }}</span>
            <button class="tier__cta" type="button" :data-scope="t.id" @click="scopeTier(t)">
              Scope a programme <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>
      </div>

      <!-- process -->
      <ol class="process" v-reveal>
        <li v-for="p in PROCESS" :key="p.n" class="process__step">
          <span class="process__n mono">{{ p.n }}</span>
          <h4 class="process__title">{{ p.title }}</h4>
          <p class="process__note">{{ p.note }}</p>
        </li>
      </ol>

      <!-- proof -->
      <div class="proof">
        <div class="proof__cases" v-reveal="60">
          <div class="proof__head mono">
            <span>SELECTED PROGRAMMES</span>
            <span>MEASURED OUTCOMES</span>
          </div>
          <article v-for="c in CASES" :key="c.client" class="case">
            <div class="case__stat">
              <strong>{{ c.stat }}</strong>
              <span class="mono">{{ c.statLabel }}</span>
            </div>
            <div class="case__body">
              <span class="case__client mono">{{ c.client }}</span>
              <h3 class="case__title">{{ c.title }}</h3>
              <p>{{ c.body }}</p>
            </div>
          </article>
        </div>

        <aside class="proof__side" v-reveal="140">
          <div class="quotes">
            <blockquote v-for="q in TESTIMONIALS" :key="q.name" class="quote">
              <p>“{{ q.quote }}”</p>
              <footer>
                <strong>{{ q.name }}</strong>
                <span class="mono">{{ q.role }}</span>
              </footer>
            </blockquote>
          </div>
          <dl class="facts">
            <div v-for="f in STUDIO_FACTS" :key="f[0]" class="facts__row">
              <dt class="mono">{{ f[0].toUpperCase() }}</dt>
              <dd>{{ f[1] }}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  </section>
</template>
