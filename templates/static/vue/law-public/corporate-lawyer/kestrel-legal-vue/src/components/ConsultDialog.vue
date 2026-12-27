<script setup>
import { ref, reactive, computed, nextTick } from 'vue'
import { useAudio } from '../composables/useAudio'
import {
  validateConsultDate,
  parseISODate,
  formatLongDate,
  minBookableDate,
  startOfToday,
} from '../lib/date'

const { playGavel, playTick } = useAudio()

const MATTERS = [
  { id: 'copyright', label: 'Copyright & licensing' },
  { id: 'patent', label: 'Patents & technology' },
  { id: 'media', label: 'Media, defamation & privacy' },
  { id: 'ai', label: 'AI & data rights' },
  { id: 'commercial', label: 'Commercial IP & contracts' },
  { id: 'other', label: 'Something else' },
]

const FORMATS = [
  { id: 'first', label: 'First consultation · 45 min' },
  { id: 'briefing', label: 'Client briefing · 90 min' },
  { id: 'urgent', label: 'Urgent takedown or injunction' },
]

const SLOTS = ['09:30', '11:00', '14:00', '16:00']

const FIELD_LABELS = {
  name: 'Full name',
  email: 'Email',
  matter: 'Bench',
  format: 'Format',
  date: 'Preferred date',
  slot: 'Preferred time',
  brief: 'Brief summary',
  consent: 'Confirmation',
}
const ORDER = ['name', 'email', 'matter', 'format', 'date', 'slot', 'brief', 'consent']

const DEFAULTS = {
  name: '',
  email: '',
  org: '',
  matter: '',
  format: 'first',
  date: '',
  slot: '',
  brief: '',
  consent: false,
}

const dlg = ref(null)
const stage = ref('form') // 'form' | 'success'
const lastTrigger = ref(null)
const submitAttempted = ref(false)
const booking = ref(null)
const today = ref(new Date())

const form = reactive({ ...DEFAULTS })
const errors = reactive({})

const minDate = computed(() => minBookableDate(today.value))
const errorKeys = computed(() => ORDER.filter((k) => errors[k]))
const errorCount = computed(() => errorKeys.value.length)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function clearErrors() {
  Object.keys(errors).forEach((k) => delete errors[k])
}

function clearField(k) {
  if (errors[k]) delete errors[k]
}

function resetAll() {
  Object.assign(form, DEFAULTS)
  clearErrors()
  submitAttempted.value = false
  booking.value = null
  stage.value = 'form'
}

function open(opts = {}) {
  lastTrigger.value = document.activeElement instanceof HTMLElement ? document.activeElement : null
  if (stage.value === 'success') resetAll()
  today.value = new Date()
  clearErrors()
  submitAttempted.value = false
  // A format card preselects its own format; a generic request resets to the default.
  if (opts.format && FORMATS.some((f) => f.id === opts.format)) form.format = opts.format
  else form.format = 'first'
  if (opts.matter && MATTERS.some((m) => m.id === opts.matter)) form.matter = opts.matter
  nextTick(() => {
    const el = dlg.value
    if (!el) return
    if (!el.open) el.showModal()
    document.body.classList.add('no-scroll')
    const first = el.querySelector('[data-field="name"]')
    if (first) first.focus({ preventScroll: true })
  })
}

function close() {
  if (dlg.value && dlg.value.open) dlg.value.close()
}

function onClose() {
  document.body.classList.remove('no-scroll')
  const t = lastTrigger.value
  lastTrigger.value = null
  if (t && typeof t.focus === 'function') t.focus({ preventScroll: true })
}

function onBackdrop(e) {
  if (e.target === dlg.value) close()
}

function focusField(k) {
  const el = dlg.value?.querySelector(`[data-field="${k}"]`)
  if (el) el.focus()
}

function validate() {
  const e = {}
  const name = form.name.trim()
  if (name.length < 2) e.name = 'Enter your full name (at least 2 characters).'
  const email = form.email.trim()
  if (!email) e.email = 'Enter your email address.'
  else if (!EMAIL_RE.test(email)) e.email = 'Enter a valid email address, such as name@firm.com.'
  if (!form.matter) e.matter = 'Choose the bench closest to your matter.'
  if (!form.format) e.format = 'Choose a consultation format.'
  const dateErr = validateConsultDate(form.date)
  if (dateErr) e.date = dateErr
  if (!form.slot) e.slot = 'Choose a preferred time.'
  if (form.brief.trim().length < 12) e.brief = 'Tell us briefly what the matter is about (at least 12 characters).'
  if (!form.consent) e.consent = 'Please confirm you understand this enquiry does not create a lawyer–client relationship.'
  return e
}

function makeRef() {
  const base = `${form.name.trim()}|${form.date}|${form.slot}|${form.matter}`
  let h = 0
  for (let i = 0; i < base.length; i++) h = (Math.imul(h, 31) + base.charCodeAt(i)) >>> 0
  const n = 1000 + (h % 9000)
  const dt = parseISODate(form.date)
  const year = dt ? dt.getFullYear() : startOfToday().getFullYear()
  return `KLC-${year}-${n}`
}

function submit() {
  submitAttempted.value = true
  const e = validate()
  clearErrors()
  Object.assign(errors, e)
  if (Object.keys(e).length) {
    playTick(0.7)
    nextTick(() => focusField(errorKeys.value[0]))
    return
  }
  const dt = parseISODate(form.date)
  booking.value = {
    ref: makeRef(),
    firstName: form.name.trim().split(/\s+/)[0],
    name: form.name.trim(),
    matter: MATTERS.find((m) => m.id === form.matter)?.label || form.matter,
    format: FORMATS.find((f) => f.id === form.format)?.label || form.format,
    dateLong: formatLongDate(dt),
    dateISO: form.date,
    slot: form.slot,
  }
  stage.value = 'success'
  playGavel(0.9)
  nextTick(() => {
    const el = dlg.value?.querySelector('[data-success]')
    if (el) el.focus({ preventScroll: true })
  })
}

function again() {
  resetAll()
  nextTick(() => {
    const first = dlg.value?.querySelector('[data-field="name"]')
    if (first) first.focus({ preventScroll: true })
  })
}

defineExpose({ open, close })
</script>

<template>
  <dialog
    ref="dlg"
    class="consult-dialog"
    aria-labelledby="consult-title"
    data-consult-dialog
    @close="onClose"
    @click="onBackdrop"
  >
    <div class="dialog-panel">
      <header class="dialog-head">
        <div>
          <p class="dialog-kicker mono">Kestrel Legal · Consult chambers</p>
          <h2 id="consult-title" class="dialog-title">Request a consultation</h2>
        </div>
        <button type="button" class="dialog-x" aria-label="Close consultation form" data-dialog-close @click="close">
          <span aria-hidden="true">✕</span>
        </button>
      </header>

      <form v-if="stage === 'form'" class="consult-form" novalidate data-consult-form @submit.prevent="submit">
        <div v-if="submitAttempted && errorCount" class="err-summary" role="alert" data-err-summary>
          <strong>Please fix {{ errorCount }} {{ errorCount === 1 ? 'field' : 'fields' }} before sending the request.</strong>
          <ul>
            <li v-for="k in errorKeys" :key="k">
              <button type="button" class="err-link" @click="focusField(k)">{{ FIELD_LABELS[k] }} — {{ errors[k] }}</button>
            </li>
          </ul>
        </div>

        <div class="field-grid">
          <div class="field" :class="{ 'has-err': errors.name }">
            <label for="cf-name">Full name <span class="req" aria-hidden="true">*</span></label>
            <input
              id="cf-name"
              v-model="form.name"
              type="text"
              autocomplete="name"
              placeholder="Ada Lovelace"
              data-field="name"
              :aria-invalid="errors.name ? 'true' : undefined"
              :aria-describedby="errors.name ? 'err-name' : undefined"
              @input="clearField('name')"
            />
            <p v-if="errors.name" id="err-name" class="field-err" role="alert" data-err="name">{{ errors.name }}</p>
          </div>

          <div class="field" :class="{ 'has-err': errors.email }">
            <label for="cf-email">Work email <span class="req" aria-hidden="true">*</span></label>
            <input
              id="cf-email"
              v-model="form.email"
              type="email"
              autocomplete="email"
              placeholder="ada@studio.co"
              data-field="email"
              :aria-invalid="errors.email ? 'true' : undefined"
              :aria-describedby="errors.email ? 'err-email' : undefined"
              @input="clearField('email')"
            />
            <p v-if="errors.email" id="err-email" class="field-err" role="alert" data-err="email">{{ errors.email }}</p>
          </div>

          <div class="field field-wide">
            <label for="cf-org">Organisation <span class="opt">optional</span></label>
            <input id="cf-org" v-model="form.org" type="text" autocomplete="organization" placeholder="Studio, publisher or company" data-field="org" />
          </div>

          <div class="field" :class="{ 'has-err': errors.matter }">
            <label for="cf-matter">Bench <span class="req" aria-hidden="true">*</span></label>
            <select
              id="cf-matter"
              v-model="form.matter"
              data-field="matter"
              :aria-invalid="errors.matter ? 'true' : undefined"
              :aria-describedby="errors.matter ? 'err-matter' : undefined"
              @change="clearField('matter')"
            >
              <option value="">Choose a bench…</option>
              <option v-for="m in MATTERS" :key="m.id" :value="m.id">{{ m.label }}</option>
            </select>
            <p v-if="errors.matter" id="err-matter" class="field-err" role="alert" data-err="matter">{{ errors.matter }}</p>
          </div>

          <div class="field" :class="{ 'has-err': errors.format }">
            <label for="cf-format">Format <span class="req" aria-hidden="true">*</span></label>
            <select
              id="cf-format"
              v-model="form.format"
              data-field="format"
              :aria-invalid="errors.format ? 'true' : undefined"
              :aria-describedby="errors.format ? 'err-format' : undefined"
              @change="clearField('format')"
            >
              <option v-for="f in FORMATS" :key="f.id" :value="f.id">{{ f.label }}</option>
            </select>
            <p v-if="errors.format" id="err-format" class="field-err" role="alert" data-err="format">{{ errors.format }}</p>
          </div>

          <div class="field" :class="{ 'has-err': errors.date }">
            <label for="cf-date">Preferred date <span class="req" aria-hidden="true">*</span></label>
            <input
              id="cf-date"
              v-model="form.date"
              type="date"
              :min="minDate"
              data-field="date"
              :aria-invalid="errors.date ? 'true' : undefined"
              :aria-describedby="errors.date ? 'err-date' : undefined"
              @input="clearField('date')"
            />
            <p v-if="errors.date" id="err-date" class="field-err" role="alert" data-err="date">{{ errors.date }}</p>
            <p v-else class="field-hint">Monday–Friday, from tomorrow up to 90 days ahead.</p>
          </div>

          <div class="field" :class="{ 'has-err': errors.slot }">
            <label for="cf-slot">Preferred time <span class="req" aria-hidden="true">*</span></label>
            <select
              id="cf-slot"
              v-model="form.slot"
              data-field="slot"
              :aria-invalid="errors.slot ? 'true' : undefined"
              :aria-describedby="errors.slot ? 'err-slot' : undefined"
              @change="clearField('slot')"
            >
              <option value="">Choose a time…</option>
              <option v-for="s in SLOTS" :key="s" :value="s">{{ s }} GMT</option>
            </select>
            <p v-if="errors.slot" id="err-slot" class="field-err" role="alert" data-err="slot">{{ errors.slot }}</p>
          </div>

          <div class="field field-wide" :class="{ 'has-err': errors.brief }">
            <label for="cf-brief">What is the matter about? <span class="req" aria-hidden="true">*</span></label>
            <textarea
              id="cf-brief"
              v-model="form.brief"
              rows="3"
              placeholder="A sentence or two: the work, the dispute or the deadline you are facing."
              data-field="brief"
              :aria-invalid="errors.brief ? 'true' : undefined"
              :aria-describedby="errors.brief ? 'err-brief' : undefined"
              @input="clearField('brief')"
            ></textarea>
            <p v-if="errors.brief" id="err-brief" class="field-err" role="alert" data-err="brief">{{ errors.brief }}</p>
          </div>
        </div>

        <div class="field field-consent" :class="{ 'has-err': errors.consent }">
          <label class="consent-row" for="cf-consent">
            <input
              id="cf-consent"
              v-model="form.consent"
              type="checkbox"
              data-field="consent"
              :aria-invalid="errors.consent ? 'true' : undefined"
              :aria-describedby="errors.consent ? 'err-consent' : undefined"
              @change="clearField('consent')"
            />
            <span>
              I understand that sending this enquiry does <b>not</b> create a lawyer–client relationship,
              and that privilege attaches only once an engagement letter is signed.
            </span>
          </label>
          <p v-if="errors.consent" id="err-consent" class="field-err" role="alert" data-err="consent">{{ errors.consent }}</p>
        </div>

        <div class="dialog-actions">
          <button type="submit" class="btn btn-crimson" data-submit>
            Send request <span class="btn-arrow" aria-hidden="true">→</span>
          </button>
          <button type="button" class="btn btn-ghost" data-cancel @click="close">Cancel</button>
        </div>
      </form>

      <div v-else class="success" data-success tabindex="-1">
        <p class="succ-kicker mono">Request logged · demonstration</p>
        <h3 class="succ-title">Thank you, {{ booking.firstName }}.</h3>
        <p class="succ-ref mono">Reference <b data-success-ref>{{ booking.ref }}</b></p>
        <dl class="succ-summary">
          <div>
            <dt>Bench</dt>
            <dd>{{ booking.matter }}</dd>
          </div>
          <div>
            <dt>Format</dt>
            <dd>{{ booking.format }}</dd>
          </div>
          <div>
            <dt>Requested</dt>
            <dd data-success-when>{{ booking.dateLong }} · {{ booking.slot }}</dd>
          </div>
        </dl>
        <p class="succ-note">
          This is a demonstration confirmation — nothing has left this page. In a live chambers a clerk
          would confirm the time by email within one working day, after a conflicts check.
        </p>
        <div class="dialog-actions">
          <button type="button" class="btn btn-ghost" data-again @click="again">Make another request</button>
          <button type="button" class="btn btn-crimson" data-success-close @click="close">Close</button>
        </div>
      </div>
    </div>
  </dialog>
</template>
