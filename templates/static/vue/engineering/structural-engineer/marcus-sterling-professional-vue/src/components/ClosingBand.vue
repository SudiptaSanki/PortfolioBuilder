<script setup>
import { IMAGES, NAV, PROFILE } from '../data/practice.js'
import SplitText from './SplitText.vue'

const emit = defineEmits(['book'])

function goTo(id) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}
</script>

<template>
  <section class="closing theme-dark" data-zone="dark" aria-labelledby="closing-title">
    <div class="closing__bg curtain" aria-hidden="true">
      <img :src="IMAGES.ctaNight" width="1500" height="844" alt="" loading="lazy" decoding="async" />
    </div>
    <div class="closing__veil" aria-hidden="true"></div>

    <div class="shell closing__inner reveal">
      <div class="closing__copy">
        <p class="kicker"><span class="kicker__num">05</span> Enquiries</p>
        <SplitText
          id="closing-title"
          class="closing__title"
          :parts="[{ t: 'Bring the drawing. ' }, { t: 'We will read the joints.', em: true }]"
        />
        <p class="closing__lede">
          An initial 30-minute consultation is free of charge. Engagements are accepted in the United Kingdom,
          Singapore and Ontario, subject to a conflict check.
        </p>
        <div class="closing__ctas">
          <button class="btn btn--amber" type="button" @click="emit('book', 'General enquiry')">
            Book Consultation <span class="btn__arr" aria-hidden="true">→</span>
          </button>
          <a class="btn btn--ghost" :href="`mailto:${PROFILE.email}`">Email the practice</a>
        </div>
      </div>

      <dl class="closing__facts">
        <div class="closing__fact">
          <dt class="mono">Practice</dt>
          <dd>{{ PROFILE.practice }}</dd>
        </div>
        <div class="closing__fact">
          <dt class="mono">Principal</dt>
          <dd>{{ PROFILE.name }} · {{ PROFILE.credentialsLine }}</dd>
        </div>
        <div class="closing__fact">
          <dt class="mono">Email</dt>
          <dd><a class="closing__mail" :href="`mailto:${PROFILE.email}`">{{ PROFILE.email }}</a></dd>
        </div>
        <div class="closing__fact">
          <dt class="mono">Admitted in</dt>
          <dd>{{ PROFILE.cities }}</dd>
        </div>
        <div class="closing__fact">
          <dt class="mono">Response</dt>
          <dd>Within two working days</dd>
        </div>
      </dl>
    </div>
  </section>

  <!-- clean two-line footer -->
  <footer class="ft theme-dark">
    <div class="shell ft__inner">
      <div class="ft__row">
        <a class="ft__brand" href="#top" @click.prevent="goTo('top')">
          <svg width="28" height="28" viewBox="0 0 34 34" fill="none" aria-hidden="true">
            <rect x="0.5" y="0.5" width="33" height="33" stroke="rgba(148,163,184,0.4)" />
            <path d="M6 27h7v-8h7v-8h7" stroke="#F59E0B" stroke-width="3" />
          </svg>
          <span class="ft__word">STERLING<small>FACADE &amp; STRUCTURE</small></span>
        </a>
        <nav class="ft__nav" aria-label="Footer">
          <a v-for="n in NAV" :key="n.id" :href="`#${n.id}`" @click.prevent="goTo(n.id)">{{ n.label }}</a>
        </nav>
        <button class="ft__top-btn mono" type="button" @click="goTo('top')">Back to top ↑</button>
      </div>

      <p class="ft__line">
        © 2026 {{ PROFILE.practice }} — demonstration portfolio; Dr. Marcus Sterling is fictional and all commissions,
        figures and endorsements are illustrative. Photography: Pexels (free licence). Type: SIL Open Font Licence 1.1.
      </p>
    </div>
  </footer>
</template>
