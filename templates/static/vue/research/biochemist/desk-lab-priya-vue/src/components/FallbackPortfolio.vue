<script setup>
import { ref, onBeforeUnmount } from 'vue';
import { Copy, Check, FileText } from 'lucide-vue-next';
import {
  PERSON, SAMPLES, METHODS, GRANTS, TEAM, PLATE, PLATE_GROUPS, PROTOCOLS, DATASETS, OPEN_CODE, COLLAB, SPEAK, JOIN,
} from '../data/lab.js';
import { copyText } from '../lib/util.js';
import CvDialog from './CvDialog.vue';

const copied = ref(false);
const cvOpen = ref(false);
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
      <a class="fb-mark" href="#top" aria-label="Dr. Priya Nair — top">
        <span class="fb-mark-box">PN</span>
        <span class="fb-mark-name">Dr. Priya Nair</span>
      </a>
      <nav class="fb-nav" aria-label="Sections">
        <a href="#samples">Samples</a>
        <a href="#methods">Methods</a>
        <a href="#binder">Binder</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>

    <main id="top">
      <section class="fb-hero">
        <p class="fb-kicker">Medical researcher’s lab bench — cellular biophysics</p>
        <h1 class="fb-title">Dr. Priya<br />Nair</h1>
        <p class="fb-role">{{ PERSON.role }}</p>
        <p class="fb-bio">{{ PERSON.shortBio }}</p>
        <p class="fb-meta">{{ PERSON.studio }} · <a :href="`mailto:${PERSON.email}`">{{ PERSON.email }}</a></p>
        <p class="fb-avail">{{ PERSON.availability }}</p>
        <div class="fb-cta">
          <button type="button" class="fb-btn fb-btn--light" data-fb-copy @click="onCopy">
            <component :is="copied ? Check : Copy" :size="15" :stroke-width="2" aria-hidden="true" />
            {{ copied ? 'Copied' : 'Copy email' }}
          </button>
          <button type="button" class="fb-btn" data-fb-cv @click="cvOpen = true">
            <FileText :size="15" :stroke-width="1.9" aria-hidden="true" />
            Academic CV
          </button>
        </div>
        <p class="fb-notice" role="status" aria-live="polite">{{ notice }}</p>
        <p class="fb-note">
          The interactive 3D bench needs WebGL, which this browser or device has switched off. Everything on the bench is
          below, in plain reading order.
        </p>
      </section>

      <section id="samples" class="fb-section" aria-labelledby="fb-samples-h">
        <h2 id="fb-samples-h" class="fb-h2">Six slides on the bench</h2>
        <div class="fb-slides">
          <article v-for="s in SAMPLES" :key="s.id" class="fb-slide">
            <div class="fb-slide-swatch" :class="`is-${s.signal}`" aria-hidden="true">
              <span class="fb-slide-n">{{ s.n }}</span>
              <span class="fb-slide-swatch-label">{{ s.slideLabel }}</span>
            </div>
            <h3 class="fb-slide-title">{{ s.title }}</h3>
            <p class="fb-slide-place">{{ s.cell }}</p>
            <dl class="fb-slide-meta">
              <div><dt>channel</dt><dd>{{ s.marker }}</dd></div>
              <div><dt>objective</dt><dd>{{ s.objective }} · field {{ s.field }}</dd></div>
              <div><dt>study</dt><dd>{{ s.study }}</dd></div>
              <div><dt>journal</dt><dd>{{ s.journal }} · {{ s.year }} · doi:{{ s.doi }} (placeholder)</dd></div>
            </dl>
            <p class="fb-slide-label">cohort &amp; methods</p>
            <p class="fb-slide-note">{{ s.cohort }}</p>
            <p class="fb-slide-label">key finding</p>
            <p class="fb-slide-note">{{ s.finding }}</p>
            <p class="fb-slide-quote">{{ s.note }}</p>
          </article>
        </div>
      </section>

      <section id="methods" class="fb-section fb-two" aria-labelledby="fb-methods-h">
        <div>
          <h2 id="fb-methods-h" class="fb-h2">Inside the lab</h2>
          <h3 class="fb-label">methods</h3>
          <div v-for="m in METHODS" :key="m.name" class="fb-body">
            <h4 class="fb-h3">{{ m.name }}</h4>
            <p>{{ m.detail }}</p>
          </div>
          <h3 class="fb-label">grants</h3>
          <ul class="fb-grants">
            <li v-for="g in GRANTS" :key="g.name">
              <strong>{{ g.name }}</strong> — {{ g.agency }} · {{ g.years }} · {{ g.amount }} · {{ g.status }}
              <em>{{ g.note }}</em>
            </li>
          </ul>
        </div>
        <div>
          <h3 class="fb-label">live plate map — {{ PLATE.title }}</h3>
          <p class="fb-plate-desc">{{ PLATE.desc }}. {{ PLATE.measure }}.</p>
          <table class="fb-plate" data-fb-plate>
            <thead>
              <tr>
                <th scope="col"><span class="sr-only">row</span></th>
                <th v-for="c in PLATE.cols" :key="'c' + c" scope="col">{{ c }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(r, ri) in PLATE.rows" :key="r">
                <th scope="row">{{ r }}</th>
                <td
                  v-for="c in PLATE.cols"
                  :key="r + c"
                  :class="`is-${PLATE.wells[ri * 12 + c - 1].group}`"
                  :title="`${r}${c} — ${PLATE.wells[ri * 12 + c - 1].groupLabel}`"
                >{{ PLATE.wells[ri * 12 + c - 1].value.toFixed(2) }}</td>
              </tr>
            </tbody>
          </table>
          <ul class="fb-plate-legend">
            <li v-for="g in PLATE_GROUPS" :key="g.key"><span :class="`sw is-${g.key}`" aria-hidden="true" />{{ g.label }} (columns {{ g.cols[0] }}–{{ g.cols[2] }})</li>
          </ul>
          <p class="fb-plate-desc">Readings are illustrative, generated deterministically for this bench.</p>
          <h3 class="fb-label">team</h3>
          <ul class="fb-team">
            <li v-for="p in TEAM" :key="p.name">
              <strong>{{ p.name }}</strong> — {{ p.role }}. {{ p.focus }}
            </li>
          </ul>
        </div>
      </section>

      <section id="binder" class="fb-section" aria-labelledby="fb-binder-h">
        <h2 id="fb-binder-h" class="fb-h2">Protocols, datasets &amp; open code</h2>
        <div class="fb-three">
          <div>
            <h3 class="fb-label">protocols</h3>
            <ol class="fb-proto">
              <li v-for="p in PROTOCOLS" :key="p.code">
                <span class="fb-proto-code">{{ p.code }}</span>
                <span><strong>{{ p.title }}</strong><br /><em>{{ p.meta }}</em> — {{ p.detail }}</span>
              </li>
            </ol>
          </div>
          <div>
            <h3 class="fb-label">datasets</h3>
            <ol class="fb-proto">
              <li v-for="d in DATASETS" :key="d.name">
                <span class="fb-proto-code">data</span>
                <span><strong>{{ d.name }}</strong><br /><em>{{ d.meta }} · doi:{{ d.doi }} (placeholder)</em><br />{{ d.detail }}</span>
              </li>
            </ol>
          </div>
          <div>
            <h3 class="fb-label">open code</h3>
            <ol class="fb-proto">
              <li v-for="c in OPEN_CODE" :key="c.name">
                <span class="fb-proto-code">{{ c.lang }}</span>
                <span><strong>{{ c.name }}</strong><br /><em>{{ c.meta }}</em><br />{{ c.detail }}<br /><code>{{ c.line }}</code></span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section id="contact" class="fb-section" aria-labelledby="fb-contact-h">
        <h2 id="fb-contact-h" class="fb-h2">Work with the lab</h2>
        <div class="fb-three">
          <div>
            <h3 class="fb-label">collaborate</h3>
            <ul class="fb-plain">
              <li v-for="c in COLLAB" :key="c.title"><strong>{{ c.title }}</strong> — {{ c.detail }}</li>
            </ul>
          </div>
          <div>
            <h3 class="fb-label">speak</h3>
            <ul class="fb-plain">
              <li v-for="s in SPEAK" :key="s.title"><strong>{{ s.title }}</strong> — {{ s.detail }}</li>
            </ul>
          </div>
          <div>
            <h3 class="fb-label">join the lab</h3>
            <ul class="fb-plain">
              <li v-for="j in JOIN" :key="j.title"><strong>{{ j.title }}</strong> — {{ j.detail }} ({{ j.status }})</li>
            </ul>
          </div>
        </div>
        <p class="fb-book-line">
          Write to <a :href="`mailto:${PERSON.email}`">{{ PERSON.email }}</a> with the topic, your group and a line or two
          about the idea — replies come within two working days.
        </p>
        <div class="fb-cta">
          <a class="fb-btn fb-btn--light" :href="`mailto:${PERSON.email}?subject=${encodeURIComponent('Lab enquiry — bench')}`">Email the lab</a>
          <button type="button" class="fb-btn" @click="cvOpen = true">Academic CV</button>
        </div>
      </section>
    </main>

    <footer class="fb-foot">
      <span>{{ PERSON.name }} — {{ PERSON.studio }}</span>
      <span>{{ PERSON.handle }}</span>
    </footer>

    <CvDialog :open="cvOpen" @close="cvOpen = false" />
  </div>
</template>
