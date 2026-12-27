<script setup>
import { ref, reactive, computed, nextTick } from 'vue'
import { SESSIONS, TIME_SLOTS, TOPICS } from '../data/vessel'
import { useAudio } from '../composables/useAudio'

const { playBlip } = useAudio()

const dlg = ref(null)
const summaryEl = ref(null)
const confirmEl = ref(null)
const nameInput = ref(null)

const form = reactive({
  name: '',
  email: '',
  session: 'advising',
  date: '',
  slot: '09:00',
  topic: 'Coral ecology',
  notes: '',
})

const errors = ref({})
const submitted = ref(null)

const FIELDS = ['name', 'email', 'session', 'date', 'slot', 'topic', 'notes']

const summary = computed(() =>
  FIELDS.filter((f) => errors.value[f]).map((f) => ({ field: f, msg: errors.value[f] }))
)

/* ---------- date rules ---------- */
const DAY = 86400000
function midnight(d = new Date()) {
  const x = new Date(d)
  x.setHours(0, 0, 0, 0)
  return x
}
function addDays(d, n) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
}
function iso(d) {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}
function parseISO(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '')
  if (!m) return null
  const d = new Date(+m[1], +m[2] - 1, +m[3])
  if (d.getFullYear() !== +m[1] || d.getMonth() !== +m[2] - 1 || d.getDate() !== +m[3]) return null
  return d
}
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]
function fmtShort(d) {
  return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`
}
function fmtLong(d) {
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

const today = midnight()
const minDate = addDays(today, 2)
const maxDate = addDays(today, 60)
const minISO = iso(minDate)
const maxISO = iso(maxDate)

const dateHint = `Monday to Friday · earliest ${fmtShort(minDate)} · latest ${fmtShort(maxDate)}`

/* ---------- open / close ---------- */
function resetForm() {
  form.name = ''
  form.email = ''
  form.session = 'advising'
  form.date = ''
  form.slot = '09:00'
  form.topic = 'Coral ecology'
  form.notes = ''
  errors.value = {}
  submitted.value = null
}

function open(prefill = {}) {
  resetForm()
  if (prefill.session && SESSIONS.some((s) => s.id === prefill.session)) form.session = prefill.session
  if (prefill.topic && TOPICS.includes(prefill.topic)) form.topic = prefill.topic
  if (!dlg.value) return
  if (!dlg.value.open) dlg.value.showModal()
  nextTick(() => {
    if (nameInput.value) nameInput.value.focus()
  })
}

function close() {
  if (dlg.value && dlg.value.open) dlg.value.close()
}

function onBackdrop(e) {
  if (e.target === dlg.value) close()
}

function onDialogClose() {
  document.body.style.overflow = ''
}

/* ---------- validation ---------- */
function validate() {
  const e = {}
  const name = (form.name || '').trim()
  if (!name) e.name = 'Tell us who is asking — your name is required.'
  else if (name.length < 2) e.name = 'Your name needs at least 2 characters.'

  const email = (form.email || '').trim()
  if (!email) e.email = 'An email address is required so the confirmation can reach you.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    e.email = 'That email address does not look complete — check for a missing @ or domain.'

  if (!SESSIONS.some((s) => s.id === form.session)) e.session = 'Choose one of the three session formats.'

  if (!form.date) {
    e.date = 'Choose a preferred date.'
  } else {
    const d = parseISO(form.date)
    if (!d) {
      e.date = 'Enter a valid date.'
    } else if (d.getDay() === 0 || d.getDay() === 6) {
      e.date = `Sessions run Monday to Friday — ${fmtLong(d)} is a weekend.`
    } else if (d < minDate) {
      e.date = `Pick a date at least 2 days from today — the earliest is ${fmtShort(minDate)}.`
    } else if (d > maxDate) {
      e.date = `Pick a date within the next 60 days — the latest is ${fmtShort(maxDate)}.`
    }
  }

  if (!TIME_SLOTS.includes(form.slot)) e.slot = 'Choose one of the four time slots.'
  if (!TOPICS.includes(form.topic)) e.topic = 'Choose a topic so we can prepare.'
  if ((form.notes || '').length > 400) e.notes = 'Keep the notes under 400 characters.'

  return e
}

function focusField(field) {
  const el = document.getElementById(`ad-${field}`)
  if (el) el.focus()
}

const errorsCount = computed(() => summary.value.length)

function submit() {
  const e = validate()
  errors.value = e
  if (Object.keys(e).length) {
    playBlip(300, 0.8)
    nextTick(() => {
      if (summaryEl.value) summaryEl.value.focus()
    })
    return
  }
  const session = SESSIONS.find((s) => s.id === form.session)
  const d = parseISO(form.date)
  submitted.value = {
    code: 'KS-27-' + String(Math.floor(1000 + Math.random() * 9000)),
    name: form.name.trim(),
    email: form.email.trim(),
    sessionLabel: session.label,
    dateLabel: fmtLong(d),
    slot: form.slot,
    topic: form.topic,
    notes: form.notes.trim(),
  }
  playBlip(880, 0.8)
  nextTick(() => {
    if (confirmEl.value) confirmEl.value.focus()
  })
}

function bookAnother() {
  const keepEmail = form.email
  const keepName = form.name
  resetForm()
  form.email = keepEmail
  form.name = keepName
  errors.value = {}
  nextTick(() => {
    if (nameInput.value) nameInput.value.focus()
  })
}

defineExpose({ open, close })
</script>

<template>
  <dialog
    ref="dlg"
    class="advise-dialog"
    aria-labelledby="advise-title"
    @close="onDialogClose"
    @click="onBackdrop"
  >
    <div class="ad-shell">
      <header class="ad-head">
        <div>
          <p class="eyebrow">Vessel &amp; advising desk</p>
          <h2 id="advise-title" class="ad-title display">
            {{ submitted ? 'Session requested' : 'Request a session' }}
          </h2>
        </div>
        <button class="ad-x" type="button" aria-label="Close dialog" @click="close">✕</button>
      </header>

      <!-- form view -->
      <form v-if="!submitted" class="ad-form" novalidate @submit.prevent="submit">
        <p class="ad-intro">
          Advising, thesis review and field-safety briefings with Prof. Sato and the KIOS reef team.
          All fields marked <span aria-hidden="true">*</span> are required; dates follow the station
          calendar (Mon–Fri, 2–60 days ahead).
        </p>

        <div
          v-if="summary.length"
          ref="summaryEl"
          class="ad-errors"
          role="alert"
          tabindex="-1"
          aria-label="Form errors"
        >
          <p class="ad-errors-title">
            Please fix {{ errorsCount }} {{ errorsCount === 1 ? 'item' : 'items' }} before sending:
          </p>
          <ul>
            <li v-for="s in summary" :key="s.field">
              <a :href="`#ad-${s.field}`" @click.prevent="focusField(s.field)">{{ s.msg }}</a>
            </li>
          </ul>
        </div>

        <div class="ad-grid">
          <div class="ad-field" :class="{ 'has-error': errors.name }">
            <label for="ad-name">Your name <span aria-hidden="true">*</span></label>
            <input
              id="ad-name"
              ref="nameInput"
              v-model="form.name"
              type="text"
              name="name"
              autocomplete="name"
              placeholder="e.g. Aiko Higa"
              :aria-invalid="errors.name ? 'true' : 'false'"
              :aria-describedby="errors.name ? 'ad-name-err' : undefined"
            />
            <p v-if="errors.name" id="ad-name-err" class="ad-err">{{ errors.name }}</p>
          </div>

          <div class="ad-field" :class="{ 'has-error': errors.email }">
            <label for="ad-email">Email <span aria-hidden="true">*</span></label>
            <input
              id="ad-email"
              v-model="form.email"
              type="email"
              name="email"
              autocomplete="email"
              placeholder="you@university.example"
              :aria-invalid="errors.email ? 'true' : 'false'"
              :aria-describedby="errors.email ? 'ad-email-err' : undefined"
            />
            <p v-if="errors.email" id="ad-email-err" class="ad-err">{{ errors.email }}</p>
          </div>

          <div class="ad-field" :class="{ 'has-error': errors.session }">
            <label for="ad-session">Session format <span aria-hidden="true">*</span></label>
            <select
              id="ad-session"
              v-model="form.session"
              name="session"
              :aria-invalid="errors.session ? 'true' : 'false'"
              :aria-describedby="errors.session ? 'ad-session-err' : undefined"
            >
              <option v-for="s in SESSIONS" :key="s.id" :value="s.id">{{ s.label }}</option>
            </select>
            <p v-if="errors.session" id="ad-session-err" class="ad-err">{{ errors.session }}</p>
          </div>

          <div class="ad-field" :class="{ 'has-error': errors.slot }">
            <label for="ad-slot">Time slot <span aria-hidden="true">*</span></label>
            <select
              id="ad-slot"
              v-model="form.slot"
              name="slot"
              :aria-invalid="errors.slot ? 'true' : 'false'"
              :aria-describedby="errors.slot ? 'ad-slot-err' : undefined"
            >
              <option v-for="t in TIME_SLOTS" :key="t" :value="t">{{ t }} station time</option>
            </select>
            <p v-if="errors.slot" id="ad-slot-err" class="ad-err">{{ errors.slot }}</p>
          </div>

          <div class="ad-field" :class="{ 'has-error': errors.date }">
            <label for="ad-date">Preferred date <span aria-hidden="true">*</span></label>
            <input
              id="ad-date"
              v-model="form.date"
              type="date"
              name="date"
              :min="minISO"
              :max="maxISO"
              :aria-invalid="errors.date ? 'true' : 'false'"
              aria-describedby="ad-date-hint ad-date-err"
            />
            <p id="ad-date-hint" class="ad-hint">{{ dateHint }}</p>
            <p v-if="errors.date" id="ad-date-err" class="ad-err">{{ errors.date }}</p>
          </div>

          <div class="ad-field" :class="{ 'has-error': errors.topic }">
            <label for="ad-topic">Topic <span aria-hidden="true">*</span></label>
            <select
              id="ad-topic"
              v-model="form.topic"
              name="topic"
              :aria-invalid="errors.topic ? 'true' : 'false'"
              :aria-describedby="errors.topic ? 'ad-topic-err' : undefined"
            >
              <option v-for="t in TOPICS" :key="t" :value="t">{{ t }}</option>
            </select>
            <p v-if="errors.topic" id="ad-topic-err" class="ad-err">{{ errors.topic }}</p>
          </div>

          <div class="ad-field ad-field--full" :class="{ 'has-error': errors.notes }">
            <label for="ad-notes">Anything we should know before you arrive?</label>
            <textarea
              id="ad-notes"
              v-model="form.notes"
              name="notes"
              rows="3"
              maxlength="420"
              placeholder="Dive certification, berth request, access needs, a question you want to bring…"
              :aria-invalid="errors.notes ? 'true' : 'false'"
              :aria-describedby="errors.notes ? 'ad-notes-err ad-notes-count' : 'ad-notes-count'"
            ></textarea>
            <p id="ad-notes-count" class="ad-hint">{{ form.notes.length }} / 400 characters</p>
            <p v-if="errors.notes" id="ad-notes-err" class="ad-err">{{ errors.notes }}</p>
          </div>
        </div>

        <div class="ad-actions">
          <button class="btn btn-coral" type="submit">Request session <span class="arr" aria-hidden="true">→</span></button>
          <button class="btn btn-ghost" type="button" @click="close">Cancel</button>
        </div>
      </form>

      <!-- confirmation view -->
      <div v-else class="ad-success" role="status">
        <p class="ad-code-label mono">CONFIRMATION CODE</p>
        <p ref="confirmEl" class="ad-code display" tabindex="-1">{{ submitted.code }}</p>
        <p class="ad-success-lede">
          Thank you, {{ submitted.name }}. Your session — <strong>{{ submitted.sessionLabel }}</strong> —
          is pencilled into the station diary, and a copy will be sent to
          <span class="mono">{{ submitted.email }}</span>.
        </p>
        <dl class="ad-recap">
          <div>
            <dt class="mono">Session</dt>
            <dd>{{ submitted.sessionLabel }}</dd>
          </div>
          <div>
            <dt class="mono">Date</dt>
            <dd>{{ submitted.dateLabel }}</dd>
          </div>
          <div>
            <dt class="mono">Time</dt>
            <dd>{{ submitted.slot }} station time</dd>
          </div>
          <div>
            <dt class="mono">Topic</dt>
            <dd>{{ submitted.topic }}</dd>
          </div>
          <div class="ad-recap-full">
            <dt class="mono">Place</dt>
            <dd>KIOS Onna Reef Station, Room 2-14 — or a video link if you are off the island</dd>
          </div>
        </dl>
        <p v-if="submitted.notes" class="ad-success-note">
          <span class="mono">YOUR NOTE · </span>{{ submitted.notes }}
        </p>
        <p class="ad-success-fine">
          Bring a logbook or a laptop if you have one. If plans change, reply to the confirmation email
          at least 24 hours ahead.
        </p>
        <div class="ad-actions">
          <button class="btn btn-dark" type="button" @click="bookAnother">Book another session</button>
          <button class="btn btn-ghost" type="button" @click="close">Close</button>
        </div>
      </div>
    </div>
  </dialog>
</template>
