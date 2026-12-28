<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { SESSIONS, SESSION_LABEL, SLOTS } from '../data/office'
import { useAudio } from '../composables/useAudio'

const props = defineProps({
  open: { type: Boolean, default: false },
  preset: { type: String, default: '' },
})

const emit = defineEmits(['close'])

const { playBlip } = useAudio()

const dlg = ref(null)
const nameEl = ref(null)
const summaryEl = ref(null)

const name = ref('')
const email = ref('')
const session = ref('advising')
const date = ref('')
const slot = ref('')
const topic = ref('')

const errors = ref({})
const summary = ref([])
const submitted = ref(false)
const booking = ref(null)

const SESSION_IDS = SESSIONS.map((s) => s.id)

const pad2 = (n) => String(n).padStart(2, '0')
const toISO = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
const startOfToday = () => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}
const addDays = (base, n) => {
  const d = new Date(base.getTime())
  d.setDate(d.getDate() + n)
  return d
}
const minDate = computedMin(2)
const maxDate = computedMin(60)

function computedMin(n) {
  return toISO(addDays(startOfToday(), n))
}

function parseDate(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || '')
  if (!m) return null
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
  if (d.getFullYear() !== Number(m[1]) || d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])) {
    return null
  }
  return d
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function longDate(d) {
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

function validate() {
  const e = {}
  if (name.value.trim().length < 2) e.name = 'Enter your full name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
    e.email = 'Enter a valid email address, for example you@ridge.edu.'
  }
  if (!SESSION_IDS.includes(session.value)) e.session = 'Choose a session type.'
  if (!date.value) {
    e.date = 'Choose a date for your visit.'
  } else {
    const d = parseDate(date.value)
    if (!d) {
      e.date = 'Enter a real calendar date (YYYY-MM-DD).'
    } else {
      const dd = Math.round((d.getTime() - startOfToday().getTime()) / 86400000)
      const dow = d.getDay()
      if (dd < 2) e.date = 'Bookings close 48 hours ahead — choose a date at least two days from today.'
      else if (dd > 60) e.date = 'Choose a date within the next 60 days.'
      else if (dow === 0 || dow === 6) e.date = 'Office hours run Monday to Friday — choose a weekday.'
    }
  }
  if (!SLOTS.includes(slot.value)) e.slot = 'Choose a time slot.'
  return e
}

async function handleSubmit() {
  const e = validate()
  errors.value = e
  summary.value = Object.values(e)
  if (summary.value.length) {
    playBlip(380, 0.7)
    await nextTick()
    if (summaryEl.value) summaryEl.value.focus()
    return
  }
  const d = parseDate(date.value)
  const sess = SESSIONS.find((s) => s.id === session.value)
  const yr = String(new Date().getFullYear()).slice(-2)
  const refNo = `AO-${yr}-${1000 + Math.floor(Math.random() * 9000)}`
  booking.value = {
    ref: refNo,
    name: name.value.trim(),
    email: email.value.trim(),
    session: sess.label,
    mins: sess.mins,
    dateLong: longDate(d),
    slot: slot.value,
    topic: topic.value.trim(),
  }
  submitted.value = true
  playBlip(860, 0.8)
  await nextTick()
  const okBtn = dlg.value && dlg.value.querySelector('.dlg-success .btn')
  if (okBtn) okBtn.focus()
}

function resetForm(keepSession = false) {
  name.value = ''
  email.value = ''
  date.value = ''
  slot.value = ''
  topic.value = ''
  if (!keepSession) session.value = SESSION_IDS.includes(props.preset) ? props.preset : 'advising'
  errors.value = {}
  summary.value = []
  submitted.value = false
  booking.value = null
}

function bookAnother() {
  const keep = session.value
  resetForm(true)
  session.value = keep
  nextTick(() => {
    if (nameEl.value) nameEl.value.focus()
  })
}

function closeDialog() {
  if (dlg.value && dlg.value.open) dlg.value.close()
  else emit('close')
}

function onNativeClose() {
  document.body.style.overflow = ''
  emit('close')
}

function onBackdrop(e) {
  if (e.target === dlg.value) closeDialog()
}

watch(
  () => props.open,
  async (isOpen) => {
    const d = dlg.value
    if (!d) return
    if (isOpen) {
      if (submitted.value) resetForm(false)
      if (SESSION_IDS.includes(props.preset)) session.value = props.preset
      errors.value = {}
      summary.value = []
      document.body.style.overflow = 'hidden'
      await nextTick()
      if (!d.open) {
        try {
          d.showModal()
        } catch {
          d.setAttribute('open', '')
        }
      }
      if (nameEl.value) nameEl.value.focus()
    } else if (d.open) {
      d.close()
    }
  }
)

onMounted(() => {
  if (props.open && dlg.value && !dlg.value.open) dlg.value.showModal()
})
onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <dialog ref="dlg" class="office-dialog" aria-labelledby="dialog-title" @close="onNativeClose" @click="onBackdrop">
      <div class="dlg-inner">
        <div class="dlg-head">
          <div>
            <p class="dlg-k mono">OFFICE OF DR. AMARA OKAFOR · RIDGE HOUSE 2-04</p>
            <h2 id="dialog-title" class="dlg-title display">Book office hours</h2>
          </div>
          <button class="dlg-close" type="button" aria-label="Close booking dialog" @click="closeDialog">
            <span class="mono">ESC</span>
            <i aria-hidden="true">×</i>
          </button>
        </div>

        <form v-if="!submitted" class="dlg-form" novalidate @submit.prevent="handleSubmit">
          <div v-if="summary.length" ref="summaryEl" class="dlg-errors" role="alert" tabindex="-1">
            <p class="dlg-errors-k mono">
              PLEASE FIX {{ summary.length }} {{ summary.length === 1 ? 'THING' : 'THINGS' }}
            </p>
            <ul>
              <li v-for="msg in summary" :key="msg">{{ msg }}</li>
            </ul>
          </div>

          <div class="field-row">
            <div class="field">
              <label class="field-label mono" for="oh-name">FULL NAME</label>
              <input
                id="oh-name"
                ref="nameEl"
                v-model="name"
                class="field-input"
                type="text"
                autocomplete="name"
                placeholder="e.g. Ada Mensah"
                :aria-invalid="errors.name ? 'true' : undefined"
                :aria-describedby="errors.name ? 'err-name' : undefined"
              />
              <p v-if="errors.name" id="err-name" class="field-err mono">{{ errors.name }}</p>
            </div>

            <div class="field">
              <label class="field-label mono" for="oh-email">EMAIL</label>
              <input
                id="oh-email"
                v-model="email"
                class="field-input"
                type="email"
                autocomplete="email"
                placeholder="you@ridge.edu"
                :aria-invalid="errors.email ? 'true' : undefined"
                :aria-describedby="errors.email ? 'err-email' : undefined"
              />
              <p v-if="errors.email" id="err-email" class="field-err mono">{{ errors.email }}</p>
            </div>
          </div>

          <div class="field-row">
            <div class="field">
              <label class="field-label mono" for="oh-session">SESSION TYPE</label>
              <select
                id="oh-session"
                v-model="session"
                class="field-input"
                :aria-invalid="errors.session ? 'true' : undefined"
                :aria-describedby="errors.session ? 'err-session' : undefined"
              >
                <option v-for="s in SESSIONS" :key="s.id" :value="s.id">
                  {{ s.label }} · {{ s.mins }} min
                </option>
              </select>
              <p v-if="errors.session" id="err-session" class="field-err mono">{{ errors.session }}</p>
            </div>

            <div class="field">
              <label class="field-label mono" for="oh-date">DATE</label>
              <input
                id="oh-date"
                v-model="date"
                class="field-input"
                type="date"
                :min="minDate"
                :max="maxDate"
                :aria-invalid="errors.date ? 'true' : undefined"
                :aria-describedby="errors.date ? 'err-date' : 'hint-date'"
              />
              <p id="hint-date" class="field-hint mono">Mon–Fri · at least 2 days ahead · within 60 days</p>
              <p v-if="errors.date" id="err-date" class="field-err mono">{{ errors.date }}</p>
            </div>
          </div>

          <div class="field-row">
            <div class="field">
              <label class="field-label mono" for="oh-slot">TIME SLOT</label>
              <select
                id="oh-slot"
                v-model="slot"
                class="field-input"
                :aria-invalid="errors.slot ? 'true' : undefined"
                :aria-describedby="errors.slot ? 'err-slot' : undefined"
              >
                <option value="" disabled>Choose a time…</option>
                <option v-for="t in SLOTS" :key="t" :value="t">{{ t }}</option>
              </select>
              <p v-if="errors.slot" id="err-slot" class="field-err mono">{{ errors.slot }}</p>
            </div>

            <div class="field">
              <label class="field-label mono" for="oh-topic">WHAT SHOULD WE PREPARE? <span>(optional)</span></label>
              <textarea
                id="oh-topic"
                v-model="topic"
                class="field-input field-textarea"
                rows="2"
                placeholder="One sentence is plenty."
              ></textarea>
            </div>
          </div>

          <div class="dlg-actions">
            <button class="btn btn-coral" type="submit">
              Request this slot <span class="arr" aria-hidden="true">→</span>
            </button>
            <p class="dlg-note">
              Fictional demo — nothing leaves your browser. A reference number is generated after
              the date checks pass.
            </p>
          </div>
        </form>

        <div v-else class="dlg-success" role="status">
          <p class="dlg-ok-k mono">REQUEST LOGGED · {{ booking.ref }}</p>
          <h3 class="dlg-ok-title display">See you on the ridge.</h3>
          <dl class="dlg-recap">
            <div>
              <dt class="mono">Name</dt>
              <dd>{{ booking.name }}</dd>
            </div>
            <div>
              <dt class="mono">Session</dt>
              <dd>{{ booking.session }} · {{ booking.mins }} min</dd>
            </div>
            <div>
              <dt class="mono">When</dt>
              <dd>{{ booking.dateLong }} · {{ booking.slot }}</dd>
            </div>
            <div>
              <dt class="mono">Where</dt>
              <dd>Ridge House, Room 2-04 · Aurelia Ridge Observatory</dd>
            </div>
            <div v-if="booking.topic">
              <dt class="mono">Topic</dt>
              <dd>{{ booking.topic }}</dd>
            </div>
            <div>
              <dt class="mono">Confirmation to</dt>
              <dd>{{ booking.email }}</dd>
            </div>
          </dl>
          <p class="dlg-note">
            Keep the reference <strong class="mono">{{ booking.ref }}</strong> — quote it at the
            Ridge House door. This is a fictional template: no email has been sent.
          </p>
          <div class="dlg-actions">
            <button class="btn btn-cyan" type="button" @click="bookAnother">
              Book another <span class="arr" aria-hidden="true">→</span>
            </button>
            <button class="btn btn-ghost" type="button" @click="closeDialog">Close</button>
          </div>
        </div>
      </div>
    </dialog>
  </Teleport>
</template>
