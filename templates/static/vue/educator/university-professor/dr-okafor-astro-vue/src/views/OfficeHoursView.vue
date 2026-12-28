<script setup>
import { ref } from 'vue'
import { SESSIONS, DESK_HOURS } from '../data/office'
import { FAQ } from '../data/faq'
import OfficeDialog from '../components/OfficeDialog.vue'
import { PHOTOS } from '../data/photos'
import { useAudio } from '../composables/useAudio'

const { playBlip } = useAudio()

const dialogOpen = ref(false)
const preset = ref('advising')

function openDialog(sessionId) {
  preset.value = sessionId
  dialogOpen.value = true
  playBlip(720, 0.6)
}

function onDialogClose() {
  dialogOpen.value = false
}

/* FAQ accordion */
const openIds = ref([])
const isOpen = (id) => openIds.value.includes(id)

function toggleFaq(id) {
  if (isOpen(id)) openIds.value = openIds.value.filter((x) => x !== id)
  else openIds.value = [...openIds.value, id]
  playBlip(660, 0.6)
}

function expandAllFaq() {
  openIds.value = FAQ.map((f) => f.id)
  playBlip(740, 0.6)
}

function collapseAllFaq() {
  openIds.value = []
  playBlip(520, 0.6)
}
</script>

<template>
  <div class="view-office">
    <!-- page hero -->
    <section class="page-hero office-hero" aria-labelledby="office-title">
      <img
        class="page-hero__bg office-hero__bg"
        :src="PHOTOS.officeHero"
        alt=""
        width="1400"
        height="1867"
        fetchpriority="high"
        decoding="async"
      />
      <span class="page-hero__veil" aria-hidden="true"></span>
      <div class="shell page-hero__inner">
        <p class="crumb">04 · Office hours &amp; the observing desk</p>
        <h1 id="office-title" class="page-title">Office Hours &amp; the Observing Desk</h1>
        <p class="page-lede">
          The door on the second floor of Ridge House is open on Tuesday afternoons and Thursday
          mornings. Book a 20-minute advising slot, a telescope-time proposal review, a seminar
          tutorial or a walk through the wet bench and the 26-metre dish.
        </p>
        <div class="office-chips">
          <span class="mono office-chip"><i aria-hidden="true"></i>TUE 14:00–16:00 · ADVISING</span>
          <span class="mono office-chip office-chip--alt"><i aria-hidden="true"></i>THU 10:00–12:00 · PROPOSALS</span>
          <span class="mono office-chip"><i aria-hidden="true"></i>FRI 16:00–17:00 · LAB TOUR</span>
        </div>
      </div>
    </section>

    <!-- session formats -->
    <section class="section office-sec" aria-labelledby="formats-title">
      <div class="shell">
        <div class="section-head">
          <div>
            <p class="eyebrow">Book a slot</p>
            <h2 id="formats-title" class="section-title">Four ways <em>through the door.</em></h2>
          </div>
          <p class="section-lede">
            Pick the format that fits the question. Each one opens the booking dialog with the
            session type already chosen; the date rules are the same for all four.
          </p>
        </div>

        <div class="format-grid">
          <article v-for="(s, i) in SESSIONS" :key="s.id" class="format-card">
            <div class="format-top">
              <span class="format-no mono">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="format-mins mono">{{ s.mins }} MIN</span>
            </div>
            <h3 class="format-title">{{ s.label }}</h3>
            <p class="format-desc">{{ s.desc }}</p>
            <p class="format-place mono">{{ s.place }}</p>
            <button
              class="btn btn-sm"
              :class="i === 0 ? 'btn-coral' : 'btn-ghost'"
              type="button"
              @click="openDialog(s.id)"
            >
              {{ s.cta }} <span class="arr" aria-hidden="true">→</span>
            </button>
          </article>
        </div>

        <!-- weekly desk hours -->
        <div class="desk-grid">
          <div>
            <p class="eyebrow">Weekly desk hours</p>
            <h2 class="section-title desk-title">When the door <em>is open.</em></h2>
            <p class="desk-note">
              Drop in without a booking for the Friday lab tour; everything else runs best with a
              slot. Other weekdays can be arranged — choose any weekday in the booking form.
            </p>
            <div class="desk-contact">
              <p class="mono desk-contact-k">THE DESK</p>
              <p>Ridge House, Room 2-04 · Aurelia Ridge Observatory · 2,920 m</p>
              <p class="mono desk-mail">a.okafor@aurelia-ridge.example</p>
            </div>
          </div>

          <table class="desk-table">
            <caption class="sr-only">Weekly office hours at Ridge House</caption>
            <thead>
              <tr>
                <th scope="col" class="mono">Day</th>
                <th scope="col" class="mono">Hours</th>
                <th scope="col" class="mono">What</th>
                <th scope="col" class="mono">Where</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="h in DESK_HOURS" :key="h.day">
                <td class="desk-day">{{ h.day }}</td>
                <td class="mono desk-time">{{ h.time }}</td>
                <td>{{ h.what }}</td>
                <td class="desk-where">{{ h.where }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- FAQ (light band) -->
    <section class="section section--light on-light faq-sec" aria-labelledby="faq-title">
      <div class="shell">
        <div class="section-head">
          <div>
            <p class="eyebrow">Before you ask</p>
            <h2 id="faq-title" class="section-title">Seven questions, <em>answered plainly.</em></h2>
          </div>
          <p class="section-lede">
            The things students ask most often at the door — about backgrounds, observing nights,
            telescope time and the dark-sky rule that keeps the ridge honest.
          </p>
        </div>

        <div class="faq-layout">
          <div class="faq-wrap">
            <div class="faq-bar">
              <p class="faq-count mono">{{ FAQ.length }} QUESTIONS · OFFICE OF DR. OKAFOR</p>
              <div class="faq-actions">
                <button class="btn btn-sm btn-ghost" type="button" @click="expandAllFaq">Expand all</button>
                <button class="btn btn-sm btn-ghost" type="button" @click="collapseAllFaq">Collapse all</button>
              </div>
            </div>

            <ol class="faq-list">
              <li v-for="f in FAQ" :key="f.id" class="faq-item" :class="{ 'is-open': isOpen(f.id) }">
                <button
                  class="faq-head"
                  type="button"
                  :aria-expanded="isOpen(f.id) ? 'true' : 'false'"
                  :aria-controls="`${f.id}-panel`"
                  @click="toggleFaq(f.id)"
                >
                  <span class="faq-no mono">{{ String(FAQ.indexOf(f) + 1).padStart(2, '0') }}</span>
                  <span class="faq-q">{{ f.q }}</span>
                  <span class="faq-plus" aria-hidden="true"></span>
                </button>
                <div :id="`${f.id}-panel`" class="faq-body" v-show="isOpen(f.id)">
                  <p>{{ f.a }}</p>
                </div>
              </li>
            </ol>
          </div>

          <aside class="desk-card" aria-label="What to bring">
            <p class="desk-card-k mono">WHAT TO BRING</p>
            <ul class="desk-card-list">
              <li><span class="mono">01</span> One question you cannot answer yet.</li>
              <li><span class="mono">02</span> One page of notes, a sketch or a light curve.</li>
              <li><span class="mono">03</span> One paper you have actually read.</li>
            </ul>
            <p class="desk-card-quote">
              “Bring the question, not the answer. The answer is what the ridge is for.”
            </p>
            <p class="desk-card-by mono">DR. AMARA OKAFOR</p>
          </aside>
        </div>
      </div>
    </section>

    <OfficeDialog :open="dialogOpen" :preset="preset" @close="onDialogClose" />
  </div>
</template>
