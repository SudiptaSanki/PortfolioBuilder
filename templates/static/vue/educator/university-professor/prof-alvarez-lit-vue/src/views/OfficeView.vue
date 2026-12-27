<script setup>
import { ref } from 'vue'
import OfficeDialog from '../components/OfficeDialog.vue'
import { FAQS, PREP_LIST } from '../data/faq'
import { PHOTOS } from '../data/photos'
import { useAudio } from '../composables/useAudio'

const { playKey, playPage } = useAudio()
const dialogRef = ref(null)
const openFaq = ref(0)

const FORMATS = [
  {
    id: 'dropin',
    num: '01',
    name: 'Drop-in',
    mins: '15′',
    sub: 'No preparation',
    text: 'An essay question, a reading you cannot start, a sentence that will not open. Fifteen minutes at the desk — first come, first served, or book ahead to hold the chair.',
    bring: 'Bring: the question — and the book, if you have it.',
  },
  {
    id: 'tutorial',
    num: '02',
    name: 'Tutorial',
    mins: '30′',
    sub: 'One page, close reading',
    text: 'Bring one page you care about (double-spaced) and the question you cannot answer alone. We read the page aloud, together, line by line, until the difficulty shows itself.',
    bring: 'Bring: 1 page + the question you cannot answer.',
  },
  {
    id: 'dissertation',
    num: '03',
    name: 'Dissertation desk',
    mins: '45′',
    sub: 'Chapter, outline, argument',
    text: 'Send up to 3,000 words 48 hours ahead: a chapter, a chapter plan, or the three lines of an argument on the back of an envelope. We look for the spine of the thing.',
    bring: 'Send: 3,000 words, 48 h ahead.',
  },
]

function openDialog() {
  playKey(0.8)
  if (dialogRef.value) dialogRef.value.open()
}

function toggleFaq(i) {
  openFaq.value = openFaq.value === i ? -1 : i
  playKey(0.55)
}
</script>

<template>
  <div class="view office-view">
    <!-- Header band -->
    <header class="page-head office-head">
      <div class="wrap office-head-grid">
        <div>
          <p class="kicker">04 · Student advising · Room 14</p>
          <h1 class="page-title">Office Hours &amp; the <em>Dissertation Desk</em></h1>
          <p class="lead page-lead">
            Bring a paragraph you are afraid of. We will read it together, side by side, with the
            door closed and no need to have finished the book.
          </p>
          <ul class="head-meta">
            <li><b>03</b> advising formats</li>
            <li><b>Tue</b> 14:00–16:30</li>
            <li><b>Thu</b> 10:00–12:00</li>
            <li><b>14</b> seats a term, per seminar</li>
          </ul>
        </div>

        <aside class="desk-card" aria-label="Desk hours and booking">
          <p class="folio">The desk · Room 14, Old Library Court</p>
          <dl class="desk-hours">
            <div>
              <dt>Tuesday</dt>
              <dd>14:00–16:30</dd>
            </div>
            <div>
              <dt>Thursday</dt>
              <dd>10:00–12:00</dd>
            </div>
          </dl>
          <p class="desk-note">
            Drop-in is always open while the chair is warm. Book a slot and the desk is yours — a
            reference appears on screen to bring with you.
          </p>
          <button type="button" class="btn btn-primary desk-book" data-open-dialog @click="openDialog">
            Book a slot <span class="arr" aria-hidden="true">→</span>
          </button>
        </aside>
      </div>
    </header>

    <!-- 3 advising formats (mist band) -->
    <section class="section is-mist formats-sec" aria-labelledby="formats-title">
      <div class="wrap">
        <div class="sec-head split">
          <div>
            <p class="kicker">01 · Three ways to sit down</p>
            <h2 id="formats-title" class="h-sec">Choose the <em>chair</em> that fits the question.</h2>
          </div>
          <p class="lead">
            Every format is one conversation at the same desk. Pick the length that matches what you
            are bringing — and if you are unsure, a drop-in is the right first move.
          </p>
        </div>

        <div class="fmt-grid">
          <article v-for="f in FORMATS" :key="f.id" class="fmt-card">
            <div class="fmt-top">
              <span class="fmt-num">{{ f.num }}</span>
              <span class="fmt-mins">{{ f.mins }}</span>
            </div>
            <h3>{{ f.name }}</h3>
            <p class="fmt-sub">{{ f.sub }}</p>
            <p class="fmt-text">{{ f.text }}</p>
            <p class="fmt-bring">{{ f.bring }}</p>
            <button type="button" class="text-link fmt-book" :data-format-book="f.id" @click="openDialog">
              Book a {{ f.name.toLowerCase() }} <span aria-hidden="true">→</span>
            </button>
          </article>
        </div>
      </div>
    </section>

    <!-- Before you come + plate -->
    <section class="section office-prep" aria-labelledby="prep-title">
      <div class="wrap prep-grid">
        <div>
          <p class="kicker">02 · Before you come</p>
          <h2 id="prep-title" class="h-sec">Four things to <em>bring</em> to the desk.</h2>
          <ol class="prep-list">
            <li v-for="(p, i) in PREP_LIST" :key="p">
              <span class="prep-num">{{ String(i + 1).padStart(2, '0') }}</span>
              <p>{{ p }}</p>
            </li>
          </ol>
          <div class="prep-actions">
            <button type="button" class="btn btn-primary" data-open-dialog-2 @click="openDialog">
              Book office hours <span class="arr" aria-hidden="true">→</span>
            </button>
            <a class="btn btn-ghost" href="#/seminars" @click="playPage">Browse the seminars</a>
          </div>
        </div>

        <figure class="office-plate">
          <span class="op-tag">PL. 06 — Consultation</span>
          <img
            :src="PHOTOS.officePlate"
            alt="A professor in conversation with two students across a library desk"
            width="1000"
            height="1500"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <span>Hour two, Thursday</span> — no lectern, no queue: one page, three readers, one
            question at a time.
          </figcaption>
        </figure>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section is-mist faq-sec" aria-labelledby="faq-title">
      <div class="wrap faq-grid">
        <div class="faq-intro">
          <p class="kicker">03 · Questions students actually ask</p>
          <h2 id="faq-title" class="h-sec">Before you <em>write</em>.</h2>
          <p class="lead faq-lead">
            Six plain answers. If yours is not here, bring it to a drop-in — a question about
            procedure is already a good use of fifteen minutes.
          </p>
          <div class="faq-contact">
            <p class="folio">The desk</p>
            <p class="faq-email"><a href="mailto:m.alvarez@calderbridge.example">m.alvarez@calderbridge.example</a></p>
            <p class="faq-addr">Room 14, Old Library Court · Calderbridge University</p>
          </div>
        </div>

        <ul class="faq-list" data-faq>
          <li v-for="(item, i) in FAQS" :key="item.q" class="faq-item" :class="{ open: openFaq === i }">
            <button
              type="button"
              class="faq-q"
              :aria-expanded="openFaq === i"
              :aria-controls="`faq-a-${i}`"
              :data-faq-q="i"
              @click="toggleFaq(i)"
            >
              <span class="faq-num">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="faq-qtext">{{ item.q }}</span>
              <span class="faq-plus" aria-hidden="true"><span></span><span></span></span>
            </button>
            <div v-show="openFaq === i" :id="`faq-a-${i}`" class="faq-a">
              <p>{{ item.a }}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <OfficeDialog ref="dialogRef" />
  </div>
</template>
