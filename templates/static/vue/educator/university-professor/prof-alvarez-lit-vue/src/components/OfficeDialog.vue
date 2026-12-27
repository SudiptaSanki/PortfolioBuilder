<script setup>
import { ref, reactive, computed, watch, nextTick } from 'vue'
import { useAudio } from '../composables/useAudio'

const emit = defineEmits(['closed'])
const { playKey, playReturn } = useAudio()

const FORMATS = [
  { id: 'dropin', name: 'Drop-in · 15 min', desc: 'One question, one page', short: 'Drop-in · 15 min' },
  { id: 'tutorial', name: 'Tutorial · 30 min', desc: 'Close reading of a page', short: 'Tutorial · 30 min' },
  { id: 'dissertation', name: 'Dissertation · 45 min', desc: 'Chapter, outline, argument', short: 'Dissertation · 45 min' },
]

const SLOTS = [
  { value: '14:00', day: 2, label: '14:00 — Tuesday afternoon' },
  { value: '14:30', day: 2, label: '14:30 — Tuesday afternoon' },
  { value: '15:00', day: 2, label: '15:00 — Tuesday afternoon' },
  { value: '15:30', day: 2, label: '15:30 — Tuesday afternoon' },
  { value: '16:00', day: 2, label: '16:00 — Tuesday afternoon' },
  { value: '10:00', day: 4, label: '10:00 — Thursday morning' },
  { value: '10:30', day: 4, label: '10:30 — Thursday morning' },
  { value: '11:00', day: 4, label: '11:00 — Thursday morning' },
  { value: '11:30', day: 4, label: '11:30 — Thursday morning' },
  { value: '12:00', day: 4, label: '12:00 — Thursday morning' },
]

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
const DAY_MS = 86400000
const WINTER_START = new Date(2026, 11, 24)
const WINTER_END = new Date(2027, 0, 3)
const READING_START = new Date(2027, 1, 15)
const READING_END = new Date(2027, 1, 19)

function startOfDay(d) {
  const x = new Date(d)
  x.setHours(0, 0, 0, 0)
  return x
}
function toISO(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
function parseISO(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s || '')) return null
  const [y, m, d] = s.split('-').map(Number)
  const dt = new Date(y, m - 1, d)
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null
  return dt
}
function formatLong(d) {
  return `${WEEK[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

const today = startOfDay(new Date())
const minDate = computed(() => {
  const d = new Date(today)
  d.setDate(d.getDate() + 1)
  return toISO(d)
})
const maxDate = computed(() => {
  const d = new Date(today)
  d.setDate(d.getDate() + 112)
  return toISO(d)
})

const dlg = ref(null)
const step = ref('form')
const attempted = ref(false)
const submitted = ref(null)

const form = reactive({
  format: '',
  name: '',
  email: '',
  date: '',
  time: '',
  topic: '',
})
const errors = reactive({})
const errorList = ref([])

function collectErrors() {
  const e = {}
  if (!form.format) e.format = 'Choose a format for the meeting.'
  if (form.name.trim().length < 2) e.name = 'Enter your full name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    e.email = 'Enter a valid email address, e.g. name@calderbridge.example.'
  }

  const d = parseISO(form.date)
  if (!form.date) {
    e.date = 'Choose a date.'
  } else if (!d) {
    e.date = 'Enter a real date as YYYY-MM-DD.'
  } else {
    const day = startOfDay(d)
    const diff = Math.round((day - today) / DAY_MS)
    if (diff <= 0) e.date = 'Choose a date after today — bookings open from tomorrow.'
    else if (diff > 112) e.date = 'Bookings open up to 16 weeks (112 days) ahead.'
    else if (day >= WINTER_START && day <= WINTER_END)
      e.date = 'The Old Library Court is closed for winter recess (24 Dec – 3 Jan). Choose a date after 3 January.'
    else if (day >= READING_START && day <= READING_END)
      e.date = 'Reading week — no advising 15–19 February 2027.'
    else if (day.getDay() !== 2 && day.getDay() !== 4)
      e.date = 'Office hours run on Tuesdays and Thursdays only.'
  }

  if (!form.time) {
    e.time = 'Choose a time slot.'
  } else if (d) {
    const slot = SLOTS.find((s) => s.value === form.time)
    const wd = d.getDay()
    if (slot && wd === 2 && slot.day !== 2) e.time = 'Tuesday dates take afternoon slots (14:00–16:00).'
    else if (slot && wd === 4 && slot.day !== 4) e.time = 'Thursday dates take morning slots (10:00–12:00).'
  }

  if (form.topic.trim().length < 10) {
    e.topic = 'Tell me what you would like to look at (at least 10 characters).'
  }
  return e
}

function applyErrors(e) {
  for (const k of Object.keys(errors)) delete errors[k]
  Object.assign(errors, e)
  errorList.value = Object.entries(e).map(([key, msg]) => ({ key, msg, id: `dlg-${key}` }))
  return Object.keys(e).length === 0
}

function focusField(key) {
  const el = document.getElementById(`dlg-${key}`)
  if (el) el.focus()
}

function submit() {
  attempted.value = true
  const ok = applyErrors(collectErrors())
  if (!ok) {
    playKey(0.75)
    nextTick(() => {
      const first = Object.keys(errors)[0]
      if (first) focusField(first)
    })
    return
  }
  playReturn()
  const seed = `${form.name}|${form.date}|${form.time}`
  let h = 0x811c9dc5
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  const ref = 'MA-27-' + (h % 0xffff).toString(16).toUpperCase().padStart(4, '0')
  const fmt = FORMATS.find((f) => f.id === form.format)
  submitted.value = {
    ref,
    format: fmt ? fmt.short : form.format,
    dateLong: formatLong(parseISO(form.date)),
    time: form.time,
    name: form.name.trim(),
    topic: form.topic.trim(),
  }
  step.value = 'success'
  nextTick(() => {
    const btn = dlg.value ? dlg.value.querySelector('[data-success-done]') : null
    if (btn) btn.focus()
  })
}

watch(
  form,
  () => {
    if (attempted.value && step.value === 'form') applyErrors(collectErrors())
  },
  { deep: true }
)

function reset() {
  Object.assign(form, { format: '', name: '', email: '', date: '', time: '', topic: '' })
  for (const k of Object.keys(errors)) delete errors[k]
  errorList.value = []
  submitted.value = null
  attempted.value = false
}

function open() {
  reset()
  step.value = 'form'
  if (dlg.value && !dlg.value.open) dlg.value.showModal()
  document.body.classList.add('no-scroll')
  nextTick(() => {
    const first = document.getElementById('dlg-format')
    if (first) first.focus()
  })
}

function close() {
  if (dlg.value && dlg.value.open) dlg.value.close()
}

function onNativeClose() {
  document.body.classList.remove('no-scroll')
  emit('closed')
}

function onBackdrop(e) {
  if (e.target === dlg.value) close()
}

function bookAnother() {
  step.value = 'form'
  reset()
  nextTick(() => {
    const first = document.getElementById('dlg-format')
    if (first) first.focus()
  })
}

defineExpose({ open, close })
</script>

<template>
  <dialog
    ref="dlg"
    class="book-dialog"
    aria-labelledby="dlg-title"
    data-book-dialog
    @close="onNativeClose"
    @click="onBackdrop"
  >
    <div class="dlg-card">
      <button
        type="button"
        class="dlg-x"
        aria-label="Close booking dialog"
        data-dialog-close
        @click="close"
      >
        ×
      </button>

      <!-- FORM STEP -->
      <template v-if="step === 'form'">
        <p class="kicker">Book a desk · Room 14</p>
        <h2 id="dlg-title" class="dlg-title">Office hours &amp; dissertation desk</h2>
        <p class="dlg-sub">
          Tuesdays 14:00–16:30 · Thursdays 10:00–12:00 · Old Library Court. Bookings open 16 weeks
          ahead; the court is closed 24 Dec–3 Jan and reading week 15–19 Feb.
        </p>

        <div v-if="errorList.length" class="dlg-errors" role="alert" data-error-summary>
          <p>
            <b>{{ errorList.length }} {{ errorList.length === 1 ? 'thing' : 'things' }} to fix before the desk is booked</b>
          </p>
          <ul>
            <li v-for="er in errorList" :key="er.key">
              <a :href="`#${er.id}`" @click.prevent="focusField(er.key)">{{ er.msg }}</a>
            </li>
          </ul>
        </div>

        <form class="book-form" novalidate @submit.prevent="submit">
          <div class="f-field">
            <label for="dlg-format">Format</label>
            <select
              id="dlg-format"
              v-model="form.format"
              :aria-invalid="!!errors.format"
              :aria-describedby="errors.format ? 'dlg-format-err' : undefined"
            >
              <option value="">Choose a format…</option>
              <option v-for="f in FORMATS" :key="f.id" :value="f.id">{{ f.name }} — {{ f.desc }}</option>
            </select>
            <p v-if="errors.format" id="dlg-format-err" class="field-err">{{ errors.format }}</p>
          </div>

          <div class="f-row">
            <div class="f-field">
              <label for="dlg-name">Full name</label>
              <input
                id="dlg-name"
                v-model="form.name"
                type="text"
                autocomplete="name"
                placeholder="e.g. Ines Carvalho"
                :aria-invalid="!!errors.name"
                :aria-describedby="errors.name ? 'dlg-name-err' : undefined"
              />
              <p v-if="errors.name" id="dlg-name-err" class="field-err">{{ errors.name }}</p>
            </div>
            <div class="f-field">
              <label for="dlg-email">Email</label>
              <input
                id="dlg-email"
                v-model="form.email"
                type="email"
                autocomplete="email"
                placeholder="name@calderbridge.example"
                :aria-invalid="!!errors.email"
                :aria-describedby="errors.email ? 'dlg-email-err' : undefined"
              />
              <p v-if="errors.email" id="dlg-email-err" class="field-err">{{ errors.email }}</p>
            </div>
          </div>

          <div class="f-row">
            <div class="f-field">
              <label for="dlg-date">Date <small>Tue or Thu</small></label>
              <input
                id="dlg-date"
                v-model="form.date"
                type="date"
                :min="minDate"
                :max="maxDate"
                :aria-invalid="!!errors.date"
                :aria-describedby="errors.date ? 'dlg-date-err dlg-date-hint' : 'dlg-date-hint'"
              />
              <p id="dlg-date-hint" class="field-hint">Up to 16 weeks ahead · closed 24 Dec–3 Jan · reading week 15–19 Feb</p>
              <p v-if="errors.date" id="dlg-date-err" class="field-err">{{ errors.date }}</p>
            </div>
            <div class="f-field">
              <label for="dlg-time">Time slot</label>
              <select
                id="dlg-time"
                v-model="form.time"
                :aria-invalid="!!errors.time"
                :aria-describedby="errors.time ? 'dlg-time-err' : undefined"
              >
                <option value="">Choose a time…</option>
                <option v-for="s in SLOTS" :key="s.value" :value="s.value">{{ s.label }}</option>
              </select>
              <p v-if="errors.time" id="dlg-time-err" class="field-err">{{ errors.time }}</p>
            </div>
          </div>

          <div class="f-field">
            <label for="dlg-topic">What would you like to look at?</label>
            <textarea
              id="dlg-topic"
              v-model="form.topic"
              rows="3"
              placeholder="e.g. My chapter’s opening paragraph will not start — I want to read the first two pages together."
              :aria-invalid="!!errors.topic"
              :aria-describedby="errors.topic ? 'dlg-topic-err' : undefined"
            ></textarea>
            <p v-if="errors.topic" id="dlg-topic-err" class="field-err">{{ errors.topic }}</p>
          </div>

          <div class="dlg-actions">
            <button type="submit" class="btn btn-primary" data-submit>
              Request this slot <span class="arr" aria-hidden="true">→</span>
            </button>
            <button type="button" class="btn btn-ghost" data-dialog-cancel @click="close">Cancel</button>
          </div>
          <p class="dlg-fine">
            This template keeps the booking on screen only: your reference appears here to bring to
            the desk.
          </p>
        </form>
      </template>

      <!-- SUCCESS STEP -->
      <div v-else class="dlg-success" data-success>
        <p class="kicker">Desk booked</p>
        <h2 id="dlg-title" class="dlg-title">The desk is yours, {{ submitted.name.split(' ')[0] }}.</h2>
        <p class="dlg-sub">
          Keep this reference and bring it — with the page you are afraid of — to Room 14, Old
          Library Court.
        </p>

        <div class="success-ref">
          <span class="folio">Booking reference</span>
          <b data-ref>{{ submitted.ref }}</b>
        </div>

        <dl class="success-summary">
          <div>
            <dt>Format</dt>
            <dd>{{ submitted.format }}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd data-success-date>{{ submitted.dateLong }}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{{ submitted.time }}</dd>
          </div>
          <div>
            <dt>Place</dt>
            <dd>Room 14, Old Library Court</dd>
          </div>
          <div class="wide">
            <dt>Topic</dt>
            <dd>{{ submitted.topic }}</dd>
          </div>
        </dl>

        <div class="dlg-actions">
          <button type="button" class="btn btn-primary" data-success-done @click="close">Done</button>
          <button type="button" class="btn btn-ghost" data-book-another @click="bookAnother">
            Book another slot
          </button>
        </div>
      </div>
    </div>
  </dialog>
</template>
