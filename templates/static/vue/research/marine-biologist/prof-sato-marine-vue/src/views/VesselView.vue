<script setup>
import { ref, computed } from 'vue'
import AdvisingDialog from '../components/AdvisingDialog.vue'
import { PHOTOS } from '../data/photos'
import { VESSEL_SPECS, BERTHS, SESSIONS } from '../data/vessel'
import { FAQS } from '../data/faq'
import { useAudio } from '../composables/useAudio'

const { playBlip } = useAudio()
const dialog = ref(null)
const openFaq = ref([])

function openAdvising(prefill = {}) {
  playBlip(760, 0.7)
  if (dialog.value) dialog.value.open(prefill)
}

function isFaqOpen(i) {
  return openFaq.value.includes(i)
}

function toggleFaq(i) {
  if (isFaqOpen(i)) openFaq.value = openFaq.value.filter((x) => x !== i)
  else openFaq.value = [...openFaq.value, i]
  playBlip(640, 0.5)
}

const allFaqOpen = computed(() => openFaq.value.length === FAQS.length)

function toggleAllFaq() {
  openFaq.value = allFaqOpen.value ? [] : FAQS.map((_, i) => i)
  playBlip(720, 0.5)
}
</script>

<template>
  <div class="view-vessel">
    <!-- vessel hero -->
    <section class="page-hero vessel-hero" aria-labelledby="vessel-title">
      <img
        class="page-hero__bg"
        :src="PHOTOS.vesselHero"
        alt=""
        width="1800"
        height="1200"
        fetchpriority="high"
        decoding="async"
      />
      <span class="page-hero__veil" aria-hidden="true"></span>
      <div class="shell page-hero__inner">
        <p class="eyebrow">04 · Research vessel berth &amp; student advising</p>
        <h1 id="vessel-title" class="page-hero__title display">R/V <em>Kuroshio Dawn</em></h1>
        <p class="page-hero__lede">
          The institute’s 62-metre coastal research vessel — home port Onna, fourteen scientist
          berths, and a wet lab that smells of the sea before eight in the morning.
        </p>
        <dl class="courses-stats">
          <div>
            <dt class="mono">Home port</dt>
            <dd class="display">Onna</dd>
          </div>
          <div>
            <dt class="mono">Scientist berths</dt>
            <dd class="display">14</dd>
          </div>
          <div>
            <dt class="mono">Next sailing</dt>
            <dd class="display">12 Jan</dd>
          </div>
          <div>
            <dt class="mono">Cruises open</dt>
            <dd class="display">4</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- berth table (light) -->
    <section class="section section--light on-light berth" aria-labelledby="berth-title">
      <div class="shell">
        <div class="section-head">
          <div>
            <p class="eyebrow">Vessel berth · R/V Kuroshio Dawn</p>
            <h2 id="berth-title" class="section-title">
              Four sailings, <em>sixteen open berths.</em>
            </h2>
          </div>
          <p class="section-lede">
            Berths are open to KIOS students and visiting researchers. Dive berths need the matching
            certification; surface and lab berths need only curiosity and a booking.
          </p>
        </div>

        <div class="berth-top">
          <dl class="vessel-specs">
            <div v-for="s in VESSEL_SPECS" :key="s.k" class="spec">
              <dt class="mono">{{ s.k }}</dt>
              <dd>{{ s.v }}</dd>
            </div>
          </dl>

          <figure class="berth-photo">
            <img
              :src="PHOTOS.vesselDeck"
              alt="Crew in orange life vests working with equipment on the open deck of a research vessel"
              width="1200"
              height="800"
              loading="lazy"
              decoding="async"
            />
            <figcaption class="mono">
              Plate 05 — Deck crew rigging the CTD rosette · cruise KS-2603 · Pexels 13384294
            </figcaption>
          </figure>
        </div>

        <div class="berth-scroll">
          <table class="berth-table">
            <caption class="sr-only">
              Upcoming R/V Kuroshio Dawn cruises, dates, lead scientist, depth range and open berths
            </caption>
            <thead>
              <tr>
                <th scope="col">Cruise</th>
                <th scope="col">Dates</th>
                <th scope="col">Expedition</th>
                <th scope="col">Lead</th>
                <th scope="col">Depth</th>
                <th scope="col">Berths</th>
                <th scope="col"><span class="sr-only">Request</span></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="b in BERTHS" :key="b.code">
                <td class="bt-code mono">{{ b.code }}</td>
                <td class="bt-dates mono">{{ b.dates }}</td>
                <td class="bt-title">{{ b.title }}</td>
                <td>{{ b.lead }}</td>
                <td class="mono">{{ b.depth }}</td>
                <td>
                  <span class="bt-left mono">{{ b.left }} left</span>
                  <span class="bt-total mono">of {{ b.total }}</span>
                </td>
                <td class="bt-act">
                  <button
                    class="btn btn-sm btn-dark"
                    type="button"
                    :aria-label="`Request a berth on ${b.code}: ${b.title}`"
                    @click="openAdvising({ session: 'safety', topic: 'Cruise berth' })"
                  >
                    Request a berth
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="berth-fine">
          All sailings depart Onna Reef Station pier at 07:00. Medical declarations are due ten days
          before sailing; the field-safety briefing takes thirty minutes and covers both.
        </p>
      </div>
    </section>

    <!-- advising formats (dark) -->
    <section class="section section--mid advise" aria-labelledby="advise-formats-title">
      <div class="shell">
        <div class="section-head">
          <div>
            <p class="eyebrow">Student advising</p>
            <h2 id="advise-formats-title" class="section-title">
              Bring a question <em>to the quay.</em>
            </h2>
          </div>
          <div class="advise-head-actions">
            <p class="section-lede">
              Three formats, on the reef station or by video link. Choose a session, pick a weekday,
              and the desk confirms with a code you can quote on the day.
            </p>
            <button class="btn btn-coral" type="button" @click="openAdvising()">
              Book student advising <span class="arr" aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div class="session-grid">
          <article v-for="s in SESSIONS" :key="s.id" class="session-card">
            <p class="sc-dur display">{{ s.minutes }}<span class="mono">min</span></p>
            <h3 class="sc-title">{{ s.label }}</h3>
            <p class="sc-when mono">{{ s.when }}</p>
            <p class="sc-what">{{ s.what }}</p>
            <button
              class="btn btn-sm btn-ghost sc-btn"
              type="button"
              :aria-label="`Book ${s.label}`"
              @click="openAdvising({ session: s.id })"
            >
              Book this session <span class="arr" aria-hidden="true">→</span>
            </button>
          </article>
        </div>
        <p class="advise-place mono">
          WHERE · KIOS ONNA REEF STATION, ROOM 2-14 · OR VIDEO LINK · MON–FRI
        </p>
      </div>
    </section>

    <!-- FAQ (light) -->
    <section class="section section--light on-light faq-sec" aria-labelledby="faq-title">
      <div class="shell">
        <div class="section-head">
          <div>
            <p class="eyebrow">Frequently asked · from the dock</p>
            <h2 id="faq-title" class="section-title">
              Questions <em>before you dive in.</em>
            </h2>
          </div>
          <button class="btn btn-sm btn-ghost" type="button" @click="toggleAllFaq">
            {{ allFaqOpen ? 'Collapse all answers' : 'Expand all answers' }}
          </button>
        </div>

        <div class="faq-list">
          <div
            v-for="(f, i) in FAQS"
            :key="f.q"
            class="faq-item"
            :class="{ 'is-open': isFaqOpen(i) }"
          >
            <h3 class="faq-h">
              <button
                :id="`faq-q-${i}`"
                class="faq-q"
                type="button"
                :aria-expanded="isFaqOpen(i) ? 'true' : 'false'"
                :aria-controls="`faq-${i}`"
                @click="toggleFaq(i)"
              >
                <span class="faq-num mono">{{ String(i + 1).padStart(2, '0') }}</span>
                <span class="faq-qtext">{{ f.q }}</span>
                <span class="faq-plus" aria-hidden="true"></span>
              </button>
            </h3>
            <div
              :id="`faq-${i}`"
              class="faq-a"
              role="region"
              :aria-labelledby="`faq-q-${i}`"
              v-show="isFaqOpen(i)"
            >
              <p>{{ f.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- closing strip -->
    <section class="courses-close" aria-labelledby="vessel-close-title">
      <div class="shell courses-close__inner">
        <div>
          <p class="eyebrow">The desk is open</p>
          <h2 id="vessel-close-title" class="display courses-close__title">
            The tide will wait for no one — but the chair will.
          </h2>
        </div>
        <div class="courses-close__actions">
          <button class="btn btn-coral" type="button" @click="openAdvising()">
            Request a session <span class="arr" aria-hidden="true">→</span>
          </button>
          <a class="btn btn-ghost" href="#/courses">Browse field courses</a>
        </div>
      </div>
    </section>

    <AdvisingDialog ref="dialog" />
  </div>
</template>
