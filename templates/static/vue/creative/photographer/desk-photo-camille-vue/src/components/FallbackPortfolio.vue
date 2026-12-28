<script setup>
import { ref, onBeforeUnmount } from 'vue';
import { Copy, Check } from 'lucide-vue-next';
import { PERSON, SLIDES, GEAR, CLIENTS, EXHIBITIONS, PRESS, RATES } from '../data/portfolio.js';
import { copyText } from '../lib/util.js';
import TearsheetDialog from './TearsheetDialog.vue';

const copied = ref(false);
const tearsheetOpen = ref(false);
const notice = ref('');
let timer = null;

async function onCopy() {
  const ok = await copyText(PERSON.email);
  copied.value = ok;
  notice.value = ok ? `Copied ${PERSON.email}` : `Select and copy: ${PERSON.email}`;
  clearTimeout(timer);
  timer = setTimeout(() => { copied.value = false; notice.value = ''; }, 2400);
}

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="fb" data-fallback>
    <header class="fb-bar">
      <a class="fb-mark" href="#top" aria-label="Camille Beauregard — top">
        <span class="fb-mark-box">CB</span>
        <span class="fb-mark-name">Camille Beauregard</span>
      </a>
      <nav class="fb-nav" aria-label="Sections">
        <a href="#slides">Slides</a>
        <a href="#gear">Gear</a>
        <a href="#press">Press</a>
        <a href="#book">Book</a>
      </nav>
    </header>

    <main id="top">
      <section class="fb-hero">
        <p class="fb-kicker">Photographer’s light table — 6 × 6 and 35mm</p>
        <h1 class="fb-title">Camille<br />Beauregard</h1>
        <p class="fb-role">{{ PERSON.role }}</p>
        <p class="fb-bio">{{ PERSON.shortBio }}</p>
        <p class="fb-meta">{{ PERSON.studio }} · <a :href="`mailto:${PERSON.email}`">{{ PERSON.email }}</a></p>
        <p class="fb-avail">{{ PERSON.availability }}</p>
        <div class="fb-cta">
          <button type="button" class="fb-btn fb-btn--light" data-fb-copy @click="onCopy">
            <component :is="copied ? Check : Copy" :size="15" :stroke-width="2" aria-hidden="true" />
            {{ copied ? 'Copied' : 'Copy email' }}
          </button>
          <button type="button" class="fb-btn" data-fb-tearsheet @click="tearsheetOpen = true">Tearsheet CV</button>
        </div>
        <p class="fb-notice" role="status" aria-live="polite">{{ notice }}</p>
        <p class="fb-note">
          The interactive 3D desk needs WebGL, which this browser or device has switched off. Everything on the desk is
          below, in plain reading order.
        </p>
      </section>

      <section id="slides" class="fb-section" aria-labelledby="fb-slides-h">
        <h2 id="fb-slides-h" class="fb-h2">Eight slides on the light table</h2>
        <div class="fb-slides">
          <article v-for="s in SLIDES" :key="s.id" class="fb-slide">
            <div class="fb-slide-img" :class="{ 'is-square': s.square }">
              <img :src="s.photo" :alt="`${s.title} — ${s.place}, ${s.year}`" width="960" height="640" />
            </div>
            <p class="fb-slide-n">Series {{ s.n }} — {{ s.format }}</p>
            <h3 class="fb-slide-title">{{ s.title }}</h3>
            <p class="fb-slide-place">{{ s.place }}, {{ s.year }}</p>
            <dl class="fb-slide-meta">
              <div><dt>camera</dt><dd>{{ s.camera }}</dd></div>
              <div><dt>lens</dt><dd>{{ s.lens }}</dd></div>
              <div><dt>film</dt><dd>{{ s.film }}</dd></div>
              <div><dt>exposure</dt><dd>{{ s.exposure }}</dd></div>
              <div><dt>print</dt><dd>{{ s.print }}</dd></div>
            </dl>
            <p class="fb-slide-note">{{ s.note }}</p>
          </article>
        </div>
      </section>

      <section id="gear" class="fb-section fb-two" aria-labelledby="fb-gear-h">
        <div>
          <h2 id="fb-gear-h" class="fb-h2">Gear &amp; clients</h2>
          <div v-for="b in GEAR.bodies" :key="b.name" class="fb-body">
            <h3 class="fb-h3">{{ b.name }} <span>{{ b.kind }}</span></h3>
            <p>{{ b.note }}</p>
          </div>
          <h3 class="fb-label">film</h3>
          <ul class="fb-film">
            <li v-for="f in GEAR.film" :key="f.name"><strong>{{ f.name }}</strong> — {{ f.note }}</li>
          </ul>
          <h3 class="fb-label">kit &amp; lab</h3>
          <ul class="fb-list">
            <li v-for="k in GEAR.kit" :key="k">{{ k }}</li>
          </ul>
          <p class="fb-bag">{{ GEAR.bag }}</p>
        </div>
        <div>
          <h3 class="fb-label">selected clients</h3>
          <ul class="fb-clients">
            <li v-for="c in CLIENTS" :key="c.name">
              <span class="fb-client-name">{{ c.name }}</span>
              <span class="fb-client-kind">{{ c.kind }}</span>
              <span class="fb-client-years">{{ c.years }}</span>
            </li>
          </ul>
        </div>
      </section>

      <section id="press" class="fb-section fb-two" aria-labelledby="fb-press-h">
        <div>
          <h2 id="fb-press-h" class="fb-h2">Exhibitions</h2>
          <h3 class="fb-label">solo</h3>
          <ol class="fb-shows">
            <li v-for="e in EXHIBITIONS.solo" :key="e.title + e.year">
              <span class="fb-show-year">{{ e.year }}</span>
              <span><strong>{{ e.title }}</strong> — {{ e.venue }}, {{ e.city }}. <em>{{ e.note }}</em></span>
            </li>
          </ol>
          <h3 class="fb-label">group</h3>
          <ol class="fb-shows">
            <li v-for="e in EXHIBITIONS.group" :key="e.title + e.year">
              <span class="fb-show-year">{{ e.year }}</span>
              <span><strong>{{ e.title }}</strong> — {{ e.venue }}, {{ e.city }}</span>
            </li>
          </ol>
        </div>
        <div>
          <h2 class="fb-h2">Press</h2>
          <blockquote v-for="p in PRESS" :key="p.quote" class="fb-quote">
            <p>“{{ p.quote }}”</p>
            <footer>{{ p.source }} — {{ p.year }}</footer>
          </blockquote>
        </div>
      </section>

      <section id="book" class="fb-section" aria-labelledby="fb-book-h">
        <h2 id="fb-book-h" class="fb-h2">Booking &amp; rates</h2>
        <ul class="fb-rates">
          <li v-for="r in RATES" :key="r.name">
            <div class="fb-rate-top"><strong>{{ r.name }}</strong><span>{{ r.price }}</span></div>
            <p>{{ r.note }}</p>
          </li>
        </ul>
        <p class="fb-book-line">
          {{ PERSON.availability }} Write to
          <a :href="`mailto:${PERSON.email}`">{{ PERSON.email }}</a> with the dates, the kind of work and where it will
          be published — replies come within two working days.
        </p>
        <div class="fb-cta">
          <a class="fb-btn fb-btn--light" :href="`mailto:${PERSON.email}?subject=${encodeURIComponent('Booking enquiry — light-table desk')}`">Email the studio</a>
          <button type="button" class="fb-btn" @click="tearsheetOpen = true">Tearsheet CV</button>
        </div>
      </section>
    </main>

    <footer class="fb-foot">
      <span>{{ PERSON.name }} — {{ PERSON.studio }}</span>
      <span>{{ PERSON.handle }}</span>
    </footer>

    <TearsheetDialog :open="tearsheetOpen" @close="tearsheetOpen = false" />
  </div>
</template>
