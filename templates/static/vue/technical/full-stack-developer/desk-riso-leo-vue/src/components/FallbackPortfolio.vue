<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { Copy, Check, FileText } from 'lucide-vue-next';
import {
  PERSON, PLATES, DRUMS, PRESS, ZINES, EXHIBITIONS, STOCKISTS, COMMISSIONS, WHOLESALE, PRINTSHOP, PRICES,
} from '../data/riso.js';
import { paintPlate } from '../lib/plates.js';
import { copyText, fontsReady } from '../lib/util.js';
import PriceListDialog from './PriceListDialog.vue';

const copied = ref(false);
const priceOpen = ref(false);
const notice = ref('');
const canvases = ref([]);
let timer = null;

async function onCopy() {
  const ok = await copyText(PERSON.email);
  copied.value = ok;
  notice.value = ok ? `Copied ${PERSON.email}` : `Select and copy: ${PERSON.email}`;
  clearTimeout(timer);
  timer = setTimeout(() => { copied.value = false; notice.value = ''; }, 2400);
}

function paint() {
  canvases.value.forEach((el, i) => {
    if (!el) return;
    const p = PLATES[i];
    paintPlate(el, p.kind, { misreg: 2, mode: 'day' });
  });
}

onMounted(async () => {
  try { await fontsReady(); } catch (e) { /* noop */ }
  await nextTick();
  paint();
});

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="fb" data-fallback>
    <header class="fb-bar">
      <a class="fb-mark" href="#top" aria-label="Leo Vance — top">
        <span class="fb-mark-box">LV</span>
        <span class="fb-mark-name">Leo Vance</span>
      </a>
      <nav class="fb-nav" aria-label="Sections">
        <a href="#plates">Plates</a>
        <a href="#press">Press</a>
        <a href="#zines">Zines</a>
        <a href="#order">Order</a>
      </nav>
    </header>

    <main id="top">
      <section class="fb-hero">
        <p class="fb-kicker">Comic illustrator &amp; risograph printmaker — Studio 214, Portland</p>
        <h1 class="fb-title">Leo Vance</h1>
        <p class="fb-role">{{ PERSON.role }}</p>
        <p class="fb-bio">{{ PERSON.shortBio }}</p>
        <p class="fb-meta">{{ PERSON.studio }} · <a :href="`mailto:${PERSON.email}`">{{ PERSON.email }}</a></p>
        <p class="fb-avail">{{ PERSON.availability }}</p>
        <div class="fb-cta">
          <button type="button" class="fb-btn fb-btn--pink" data-fb-copy @click="onCopy">
            <component :is="copied ? Check : Copy" :size="15" :stroke-width="2" aria-hidden="true" />
            {{ copied ? 'Copied' : 'Copy email' }}
          </button>
          <button type="button" class="fb-btn" data-fb-price @click="priceOpen = true">
            <FileText :size="15" :stroke-width="1.9" aria-hidden="true" />
            Edition price list
          </button>
        </div>
        <p class="fb-notice" role="status" aria-live="polite">{{ notice }}</p>
        <p class="fb-note">
          The interactive 3D studio desk needs WebGL, which this browser or device has switched off. Everything on the desk is below, in plain reading order — with all six plates still drawn in the same pink, blue and yellow inks.
        </p>
      </section>

      <section id="plates" class="fb-section" aria-labelledby="fb-plates-h">
        <h2 id="fb-plates-h" class="fb-h2">Six plates on the lightbox</h2>
        <div class="fb-plates">
          <article v-for="(p, i) in PLATES" :key="p.id" class="fb-plate-card">
            <div class="fb-plate-art">
              <canvas
                :ref="(el) => { if (el) canvases[i] = el }"
                class="fb-plate-canvas"
                width="760"
                height="550"
                role="img"
                :aria-label="`Risograph plate ${p.n}, ${p.title}: three ink layers printed on uncoated white paper`"
              />
              <span class="fb-plate-n">{{ p.n }}</span>
            </div>
            <h3 class="fb-plate-title">{{ p.title }}</h3>
            <p class="fb-plate-line">{{ p.paper }} {{ p.gsm }} gsm · {{ p.size }} · {{ p.run }}</p>
            <dl class="fb-plate-meta">
              <div v-for="d in DRUMS" :key="d.key">
                <dt><span class="fb-dot" :style="{ background: d.hex }" aria-hidden="true" />{{ d.label }}</dt>
                <dd>{{ p.layers[d.key] }}</dd>
              </div>
              <div><dt>Binding</dt><dd>{{ p.binding }}</dd></div>
              <div><dt>Edition</dt><dd>{{ p.edition }} · {{ p.colours }}</dd></div>
            </dl>
            <p class="fb-plate-story">{{ p.story }}</p>
            <p class="fb-plate-quote">{{ p.note }}</p>
          </article>
        </div>
      </section>

      <section id="press" class="fb-section" aria-labelledby="fb-press-h">
        <h2 id="fb-press-h" class="fb-h2">Press specs, papers &amp; process</h2>
        <div class="fb-press-grid">
          <article v-for="s in PRESS" :key="s.key" class="fb-press-item">
            <p class="fb-label">{{ s.lede }}</p>
            <h3 class="fb-h3">{{ s.title }}</h3>
            <p class="fb-body">{{ s.body }}</p>
            <dl class="fb-facts">
              <div v-for="f in s.facts" :key="f[0]">
                <dt>{{ f[0] }}</dt>
                <dd>{{ f[1] }}</dd>
              </div>
            </dl>
          </article>
        </div>
      </section>

      <section id="zines" class="fb-section" aria-labelledby="fb-zines-h">
        <h2 id="fb-zines-h" class="fb-h2">Zines, exhibitions &amp; stockists</h2>
        <div class="fb-three">
          <div>
            <p class="fb-label">zines</p>
            <ol class="fb-list">
              <li v-for="z in ZINES" :key="z.title">
                <span class="fb-code">{{ z.no }}</span>
                <span><strong>{{ z.title }}</strong><br /><em>{{ z.meta }}</em><br />{{ z.detail }}</span>
              </li>
            </ol>
          </div>
          <div>
            <p class="fb-label">exhibitions</p>
            <ol class="fb-list">
              <li v-for="e in EXHIBITIONS" :key="e.title + e.year">
                <span class="fb-code">{{ e.year }}</span>
                <span><strong>{{ e.title }}</strong><br /><em>{{ e.venue }} · {{ e.city }}</em><br />{{ e.note }}</span>
              </li>
            </ol>
          </div>
          <div>
            <p class="fb-label">stockists</p>
            <ol class="fb-list">
              <li v-for="s in STOCKISTS" :key="s.name">
                <span class="fb-code">shop</span>
                <span><strong>{{ s.name }}</strong><br /><em>{{ s.city }}</em><br />{{ s.note }}</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section id="order" class="fb-section" aria-labelledby="fb-order-h">
        <h2 id="fb-order-h" class="fb-h2">Commissions &amp; print shop</h2>
        <div class="fb-three">
          <div>
            <p class="fb-label">commissions</p>
            <ul class="fb-plain">
              <li v-for="c in COMMISSIONS" :key="c.title"><strong>{{ c.title }}</strong> — {{ c.detail }} <em>{{ c.from }}</em></li>
            </ul>
          </div>
          <div>
            <p class="fb-label">wholesale</p>
            <ul class="fb-plain">
              <li v-for="w in WHOLESALE" :key="w.title"><strong>{{ w.title }}</strong> — {{ w.detail }} <em>{{ w.chip }}</em></li>
            </ul>
          </div>
          <div>
            <p class="fb-label">print shop</p>
            <ul class="fb-plain">
              <li v-for="p in PRINTSHOP" :key="p.title"><strong>{{ p.title }}</strong> — {{ p.detail }} <em>{{ p.chip }}</em></li>
            </ul>
          </div>
        </div>

        <div class="fb-price-block" aria-label="Edition price list">
          <h3 class="fb-h3">{{ PRICES.headline }}</h3>
          <ul class="fb-price-rows">
            <li v-for="it in PRICES.items" :key="it.name">
              <span><strong>{{ it.name }}</strong> <em>{{ it.note }}</em></span>
              <span class="fb-price-tag">{{ it.price }}</span>
            </li>
          </ul>
          <p class="fb-price-note">{{ PRICES.notes[0] }} {{ PRICES.notes[1] }}</p>
        </div>

        <p class="fb-book-line">
          Write to <a :href="`mailto:${PERSON.email}`">{{ PERSON.email }}</a> with what the slip is for and a line or two
          about the idea — an LV-26 reference comes back the same week.
        </p>
        <div class="fb-cta">
          <a class="fb-btn fb-btn--pink" :href="`mailto:${PERSON.email}?subject=${encodeURIComponent('Print-shop slip — Vance Press')}`">Email the studio</a>
          <button type="button" class="fb-btn" @click="priceOpen = true">Edition price list</button>
        </div>
      </section>
    </main>

    <footer class="fb-foot">
      <span>{{ PERSON.name }} — {{ PERSON.studio }}</span>
      <span>{{ PERSON.handle }} · {{ PERSON.email }}</span>
    </footer>

    <PriceListDialog :open="priceOpen" @close="priceOpen = false" />
  </div>
</template>
