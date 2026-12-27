<script setup>
import { ref } from 'vue'
import ConsultDialog from '../components/ConsultDialog.vue'
import { FAQ } from '../data/faq'
import { PHOTOS } from '../data/photos'
import { useAudio } from '../composables/useAudio'

const { playTick, playGavel } = useAudio()

const dialogRef = ref(null)
const openIdx = ref(-1)

const FORMATS = [
  {
    id: 'first',
    no: '01',
    name: 'First consultation',
    meta: '45 minutes · video or in person',
    body: 'A structured first read of the issue — the documents, the deadline, the rights involved and the options that are still open.',
    fee: 'No charge for first-time rights holders',
  },
  {
    id: 'briefing',
    no: '02',
    name: 'Client briefing',
    meta: '90 minutes · chambers or your office',
    body: 'For teams facing a live dispute or a deal on a short clock. Bring the drafts, the correspondence and the redlines.',
    fee: 'Fixed fee, credited against the engagement',
  },
  {
    id: 'urgent',
    no: '03',
    name: 'Urgent takedown or injunction',
    meta: 'Same day · pre-publication or live threat',
    body: 'Pre-publication restraint, platform takedowns, preservation notices and urgent applications where the harm is about to land.',
    fee: 'Out-of-hours line for existing clients',
  },
]

function openDialog(opts = {}) {
  playGavel(0.55)
  dialogRef.value?.open(opts)
}

function toggleFaq(i) {
  openIdx.value = openIdx.value === i ? -1 : i
  playTick(0.55)
}
</script>

<template>
  <div class="view view-consult">
    <header class="page-head page-head-consult">
      <div class="wrap page-head-grid">
        <div>
          <p class="eyebrow mono">04 · Consult chambers</p>
          <h1 class="page-title">Consult Chambers</h1>
          <p class="page-lead">
            Bring us the agreement, the complaint or the idea. A first consultation is forty-five
            minutes with the counsel who would actually run the matter — not a business-development
            call.
          </p>
          <ul class="page-meta" role="list">
            <li><b>45</b> min first consultation</li>
            <li><b>1</b> working day reply</li>
            <li><b>Mon–Fri</b> chambers hours</li>
          </ul>
          <div class="page-head-actions">
            <button type="button" class="btn btn-crimson" data-open-consult="" @click="openDialog({})">
              Request a consultation <span class="btn-arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
        <figure class="page-plate">
          <img
            :src="PHOTOS.consultPlate"
            alt="Counsel in conversation with two clients across a desk, law reports open between them"
            width="1200"
            height="800"
          />
          <figcaption class="mono">First consultations · chambers room · Pexels 7876149</figcaption>
        </figure>
      </div>
    </header>

    <!-- Three ways in -->
    <section class="section formats-band" aria-labelledby="formats-title">
      <div class="wrap">
        <header class="sec-head">
          <p class="eyebrow mono">Three ways in</p>
          <h2 id="formats-title" class="sec-title">Choose the room you need.</h2>
          <p class="sec-lead">
            Each route opens the consultation form with that format already selected. You will see
            exactly what we need from you before you send it.
          </p>
        </header>

        <div class="format-grid">
          <article v-for="f in FORMATS" :key="f.id" class="format-card" :data-format="f.id">
            <div class="format-top">
              <span class="format-n mono">{{ f.no }}</span>
              <span class="format-meta mono">{{ f.meta }}</span>
            </div>
            <h3 class="format-name">{{ f.name }}</h3>
            <p class="format-body">{{ f.body }}</p>
            <p class="format-fee">{{ f.fee }}</p>
            <button
              type="button"
              class="format-btn"
              :data-open-consult="f.id"
              @click="openDialog({ format: f.id })"
            >
              Request this slot <span aria-hidden="true">→</span>
            </button>
          </article>
        </div>
      </div>
    </section>

    <!-- Before you write + What happens next (paper band) -->
    <section class="section band-paper prepare-band" aria-labelledby="prepare-title">
      <div class="wrap prepare-grid">
        <div class="prepare-copy">
          <p class="eyebrow mono">What happens next</p>
          <h2 id="prepare-title" class="sec-title ink">From first message to fee letter.</h2>
          <ol class="steps" role="list">
            <li class="step">
              <span class="step-n mono">01</span>
              <div>
                <h3>Conflicts check</h3>
                <p>We search our records the same working day and confirm nothing on our books conflicts with your matter.</p>
              </div>
            </li>
            <li class="step">
              <span class="step-n mono">02</span>
              <div>
                <h3>Privilege note</h3>
                <p>Before the consultation we tell you who is reading your documents and whether privilege has attached yet.</p>
              </div>
            </li>
            <li class="step">
              <span class="step-n mono">03</span>
              <div>
                <h3>The consultation</h3>
                <p>Forty-five or ninety minutes with the counsel for your bench: the documents, the deadline and the options.</p>
              </div>
            </li>
            <li class="step">
              <span class="step-n mono">04</span>
              <div>
                <h3>Scope &amp; fee letter</h3>
                <p>If we are a fit, a short engagement letter sets the scope, the team, the budget and the next step — before work starts.</p>
              </div>
            </li>
          </ol>
        </div>

        <aside class="prepare-aside">
          <div class="checklist">
            <h3 class="checklist-h mono">Before you write</h3>
            <ul class="check-list" role="list">
              <li>The agreement, licence or contract — even a draft.</li>
              <li>Correspondence, with dates and who said what.</li>
              <li>Any court date, listing or platform deadline.</li>
              <li>Names of everyone involved, and who they work for.</li>
              <li>What you want to happen next — one sentence is fine.</li>
            </ul>
            <button type="button" class="btn btn-ink" data-open-consult="prepare" @click="openDialog({})">
              Start a request <span class="btn-arrow" aria-hidden="true">→</span>
            </button>
          </div>

          <figure class="prepare-figure">
            <img
              :src="PHOTOS.consultDetail"
              alt="Leather-bound law reports standing in a row on a dark library shelf"
              width="800"
              height="1200"
            />
            <figcaption class="mono">Law reports, chambers library · Pexels 3927126</figcaption>
          </figure>
        </aside>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section faq-band" aria-labelledby="faq-title">
      <div class="wrap faq-wrap">
        <header class="sec-head">
          <p class="eyebrow mono">Questions before you write</p>
          <h2 id="faq-title" class="sec-title">Six things people ask first.</h2>
        </header>

        <div class="faq-list" data-faq>
          <div
            v-for="(item, i) in FAQ"
            :key="i"
            class="faq-item"
            :class="{ open: openIdx === i }"
            :data-faq-item="i"
          >
            <h3 class="faq-h">
              <button
                type="button"
                class="faq-q"
                :id="`faq-q-${i}`"
                :aria-expanded="openIdx === i"
                :aria-controls="`faq-a-${i}`"
                data-faq-q
                @click="toggleFaq(i)"
              >
                <span class="faq-n mono">{{ String(i + 1).padStart(2, '0') }}</span>
                <span class="faq-qtext">{{ item.q }}</span>
                <span class="faq-ic" aria-hidden="true"></span>
              </button>
            </h3>
            <div
              v-show="openIdx === i"
              :id="`faq-a-${i}`"
              class="faq-a"
              role="region"
              :aria-labelledby="`faq-q-${i}`"
              data-faq-a
            >
              <p>{{ item.a }}</p>
            </div>
          </div>
        </div>

        <div class="faq-cta">
          <p>Still deciding whether to call? Send the form with the deadline you are working to — we will tell you plainly if we are the wrong chamber for it.</p>
          <button type="button" class="btn btn-crimson" data-open-consult="faq" @click="openDialog({})">
            Request a consultation <span class="btn-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>

    <ConsultDialog ref="dialogRef" />
  </div>
</template>
