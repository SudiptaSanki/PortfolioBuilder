<script setup>
import { ref, reactive, computed, nextTick } from 'vue'
import { ENGAGEMENT_TYPES, JURISDICTION_OPTIONS, TIME_SLOTS, PROFILE } from '../data/practice.js'

const emit = defineEmits(['booked'])

const dlg = ref(null)
const formEl = ref(null)
const doneBtn = ref(null)
const errors = reactive({})
const submitted = ref(false)
const bookingRef = ref('')
const summary = ref(null)
const minDate = ref('')
const maxDate = ref('')

const blank = () => ({
  type: 'General enquiry',
  name: '',
  email: '',
  org: '',
  jurisdiction: 'United Kingdom',
  date: '',
  slot: '11:00',
  brief: '',
})

const form = reactive(blank())

const briefCount = computed(() => form.brief.length)
const errorList = computed(() => Object.values(errors).filter(Boolean))

const pad2 = (n) => String(n).padStart(2, '0')
const iso = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`

function setDateWindow() {
  const now = new Date()
  const min = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2)
  const max = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 120)
  minDate.value = iso(min)
  maxDate.value = iso(max)
}

function show(presetType) {
  Object.assign(form, blank())
  for (const k of Object.keys(errors)) delete errors[k]
  submitted.value = false
  summary.value = null
  if (presetType && ENGAGEMENT_TYPES.includes(presetType)) form.type = presetType
  setDateWindow()
  const el = dlg.value
  if (el && !el.open) {
    el.showModal()
    document.body.classList.add('modal-open')
  }
}

function close() {
  dlg.value?.close()
}

function onClose() {
  document.body.classList.remove('modal-open')
}

function clearErr(key) {
  if (errors[key]) delete errors[key]
}

function parseDate(str) {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d, 12, 0, 0)
}

function validate() {
  for (const k of Object.keys(errors)) delete errors[k]

  if (form.name.trim().length < 2) errors.name = 'Please enter your full name.'
  else if (form.name.trim().length > 80) errors.name = 'Please keep your name under 80 characters.'

  if (!form.email.trim()) errors.email = 'An email address is needed for the confirmation.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
    errors.email = 'Enter a valid email address, for example name@practice.com.'

  if (!form.date) {
    errors.date = 'Choose a preferred date for the call.'
  } else {
    const chosen = parseDate(form.date)
    const today = new Date()
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    const chosenDay = new Date(chosen.getFullYear(), chosen.getMonth(), chosen.getDate())
    const diffDays = Math.round((chosenDay - startOfToday) / 86400000)
    const dow = chosen.getDay()
    if (Number.isNaN(chosen.getTime())) errors.date = 'Enter a valid date.'
    else if (dow === 0 || dow === 6) errors.date = 'Consultation calls run Monday to Friday — pick a weekday.'
    else if (diffDays < 2) errors.date = 'Please choose a date at least two days ahead.'
    else if (diffDays > 120) errors.date = 'Please choose a date within the next 120 days.'
  }

  if (form.brief.trim().length < 20)
    errors.brief = 'Tell me a little more — at least 20 characters (project, stage, and the question).'
  else if (form.brief.length > 600) errors.brief = 'Please keep the brief under 600 characters.'

  return Object.keys(errors).length === 0
}

function makeRef(dateStr) {
  const d = parseDate(dateStr)
  const seed = `${form.name}|${form.email}|${dateStr}|${form.brief}`.split('').reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7)
  return `MS-${String(d.getFullYear()).slice(2)}-${String(1000 + (seed % 9000))}`
}

async function onSubmit() {
  if (!validate()) {
    await nextTick()
    const firstKey = ['name', 'email', 'date', 'brief'].find((k) => errors[k])
    const field = formEl.value?.querySelector(`[name="${firstKey}"]`)
    field?.focus()
    return
  }
  const chosen = parseDate(form.date)
  const longDate = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(chosen)
  bookingRef.value = makeRef(form.date)
  summary.value = {
    type: form.type,
    name: form.name.trim(),
    email: form.email.trim(),
    org: form.org.trim(),
    jurisdiction: form.jurisdiction,
    when: `${longDate} · ${form.slot} (London)`,
  }
  submitted.value = true
  emit('booked', bookingRef.value)
  await nextTick()
  doneBtn.value?.focus()
}

function editRequest() {
  submitted.value = false
  nextTick(() => formEl.value?.querySelector('[name="name"]')?.focus())
}

function onBackdrop(e) {
  if (e.target === dlg.value) close()
}

defineExpose({ show, close })
</script>

<template>
  <dialog ref="dlg" class="modal consult" aria-labelledby="bk-title" @close="onClose" @click="onBackdrop">
    <div class="consult__panel">
      <header class="consult__head">
        <div>
          <p class="mono consult__kicker">Consultation booking · {{ PROFILE.credentialsLine }}</p>
          <h2 id="bk-title" class="consult__title">{{ submitted ? 'Request logged.' : 'A 30-minute first call.' }}</h2>
        </div>
        <button class="modal__close" type="button" aria-label="Close consultation booking" @click="close">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M1.5 1.5l13 13M14.5 1.5l-13 13" stroke="currentColor" stroke-width="1.6" />
          </svg>
        </button>
      </header>

      <!-- ============== FORM ============== -->
      <form v-if="!submitted" ref="formEl" class="consult__form" novalidate @submit.prevent="onSubmit">
        <p class="consult__intro">
          Tell me enough to run a conflict check and pick the right engagement. Initial calls are free of charge and
          held as 30-minute slots, London time. <strong>This demonstration form does not transmit data.</strong>
        </p>

        <div v-if="errorList.length" class="consult__alert" role="alert">
          <strong>Please fix {{ errorList.length }} {{ errorList.length === 1 ? 'field' : 'fields' }} before sending:</strong>
          <ul>
            <li v-for="msg in errorList" :key="msg">{{ msg }}</li>
          </ul>
        </div>

        <div class="consult__grid">
          <div class="field field--full">
            <label class="field__label mono" for="bk-type">Engagement type</label>
            <select id="bk-type" v-model="form.type" name="type" class="field__input field__select">
              <option v-for="t in ENGAGEMENT_TYPES" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>

          <div class="field" :class="{ 'has-err': errors.name }">
            <label class="field__label mono" for="bk-name">Full name <span aria-hidden="true">*</span></label>
            <input
              id="bk-name"
              v-model="form.name"
              name="name"
              type="text"
              class="field__input"
              autocomplete="name"
              placeholder="Alex Morgan"
              autofocus
              :aria-invalid="errors.name ? 'true' : undefined"
              :aria-describedby="errors.name ? 'bk-name-err' : undefined"
              @input="clearErr('name')"
            />
            <p v-if="errors.name" id="bk-name-err" class="field__err">{{ errors.name }}</p>
          </div>

          <div class="field" :class="{ 'has-err': errors.email }">
            <label class="field__label mono" for="bk-email">Email <span aria-hidden="true">*</span></label>
            <input
              id="bk-email"
              v-model="form.email"
              name="email"
              type="email"
              class="field__input"
              autocomplete="email"
              placeholder="alex@company.com"
              :aria-invalid="errors.email ? 'true' : undefined"
              :aria-describedby="errors.email ? 'bk-email-err' : undefined"
              @input="clearErr('email')"
            />
            <p v-if="errors.email" id="bk-email-err" class="field__err">{{ errors.email }}</p>
          </div>

          <div class="field">
            <label class="field__label mono" for="bk-org">Organisation / project</label>
            <input
              id="bk-org"
              v-model="form.org"
              name="org"
              type="text"
              class="field__input"
              autocomplete="organization"
              placeholder="Optional"
            />
          </div>

          <div class="field">
            <label class="field__label mono" for="bk-jur">Jurisdiction / site location <span aria-hidden="true">*</span></label>
            <select id="bk-jur" v-model="form.jurisdiction" name="jurisdiction" class="field__input field__select">
              <option v-for="j in JURISDICTION_OPTIONS" :key="j" :value="j">{{ j }}</option>
            </select>
          </div>

          <div class="field" :class="{ 'has-err': errors.date }">
            <label class="field__label mono" for="bk-date">Preferred date <span aria-hidden="true">*</span></label>
            <input
              id="bk-date"
              v-model="form.date"
              name="date"
              type="date"
              class="field__input"
              :min="minDate"
              :max="maxDate"
              :aria-invalid="errors.date ? 'true' : undefined"
              :aria-describedby="errors.date ? 'bk-date-err' : 'bk-date-hint'"
              @input="clearErr('date')"
            />
            <p v-if="errors.date" id="bk-date-err" class="field__err">{{ errors.date }}</p>
            <p v-else id="bk-date-hint" class="field__hint">Weekdays only · at least 2 days ahead · within 120 days</p>
          </div>

          <div class="field">
            <label class="field__label mono" for="bk-slot">Time slot (London)</label>
            <select id="bk-slot" v-model="form.slot" name="slot" class="field__input field__select">
              <option v-for="t in TIME_SLOTS" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>

          <div class="field field--full" :class="{ 'has-err': errors.brief }">
            <label class="field__label mono" for="bk-brief">
              Brief <span aria-hidden="true">*</span>
              <span class="field__count" :class="{ 'is-over': briefCount > 600 }">{{ briefCount }} / 600</span>
            </label>
            <textarea
              id="bk-brief"
              v-model="form.brief"
              name="brief"
              class="field__input field__textarea"
              rows="4"
              maxlength="600"
              placeholder="Building type, stage (concept, tender, post-handover), and the question you need answered."
              :aria-invalid="errors.brief ? 'true' : undefined"
              :aria-describedby="errors.brief ? 'bk-brief-err' : undefined"
              @input="clearErr('brief')"
            ></textarea>
            <p v-if="errors.brief" id="bk-brief-err" class="field__err">{{ errors.brief }}</p>
          </div>
        </div>

        <footer class="consult__foot">
          <p class="consult__note mono">No fee for the first call · Conflict check before any instruction</p>
          <div class="consult__actions">
            <button class="btn btn--ghost consult__cancel" type="button" @click="close">Cancel</button>
            <button class="btn btn--amber" type="submit">Request consultation <span class="btn__arr" aria-hidden="true">→</span></button>
          </div>
        </footer>
      </form>

      <!-- ============== SUCCESS ============== -->
      <div v-else class="consult__done" role="status">
        <div class="consult__check" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
            <path d="M3 13.5l7 7L23 5.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" />
          </svg>
        </div>
        <p class="consult__ref mono">Reference {{ bookingRef }}</p>
        <dl class="consult__summary">
          <div><dt class="mono">Engagement</dt><dd>{{ summary.type }}</dd></div>
          <div><dt class="mono">Requested slot</dt><dd>{{ summary.when }}</dd></div>
          <div><dt class="mono">Name</dt><dd>{{ summary.name }}<template v-if="summary.org"> · {{ summary.org }}</template></dd></div>
          <div><dt class="mono">Email</dt><dd>{{ summary.email }}</dd></div>
          <div><dt class="mono">Jurisdiction</dt><dd>{{ summary.jurisdiction }}</dd></div>
        </dl>
        <p class="consult__demo">
          <strong>Demo form — nothing was sent.</strong> In a live practice this request would reach
          {{ PROFILE.email }}, trigger a conflict check and return a calendar hold within two working days.
        </p>
        <div class="consult__actions">
          <button class="btn btn--ghost" type="button" @click="editRequest">Edit request</button>
          <button ref="doneBtn" class="btn btn--amber" type="button" @click="close">Close</button>
        </div>
      </div>
    </div>
  </dialog>
</template>
