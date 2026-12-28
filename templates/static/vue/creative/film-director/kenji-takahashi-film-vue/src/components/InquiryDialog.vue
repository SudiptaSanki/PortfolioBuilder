<script setup>
import { ref, reactive, computed, watch, nextTick } from 'vue'
import { studio, inquiryKinds, inquiryTimelines, inquiryBudgets } from '../data/content.js'

const props = defineProps({
  open: { type: Boolean, default: false },
})
const emit = defineEmits(['update:open'])

const dlgEl = ref(null)
const closeBtn = ref(null)
const nameEl = ref(null)
const emailEl = ref(null)
const kindEl = ref(null)
const messageEl = ref(null)

const form = reactive({
  name: '',
  email: '',
  kind: '',
  timeline: '',
  budget: '',
  message: '',
})
const errors = reactive({ name: '', email: '', kind: '', message: '' })
const attempted = ref(false)
const liveMsg = ref('')
const done = ref(false)
const mailtoHref = ref('')
const copied = ref(false)
let copyTimer = 0

const fieldRefs = { name: nameEl, email: emailEl, kind: kindEl, message: messageEl }

const checks = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Add your name so I know who is writing.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'That email address looks incomplete.'),
  kind: (v) => (v ? '' : 'Pick the closest kind of work.'),
  message: (v) => {
    const n = v.trim().length
    return n >= 20 ? '' : n === 0 ? 'Tell me a little about the project.' : `A few more words, please (${20 - n} to go).`
  },
}

function validateField(key) {
  errors[key] = checks[key](form[key])
  return !errors[key]
}

function onInput(key) {
  if (attempted.value || errors[key]) {
    errors[key] = checks[key](form[key])
  }
}

function onBlur(key) {
  if (form[key] !== '' || attempted.value) validateField(key)
}

function focusField(key) {
  const r = fieldRefs[key]
  const el = r && r.value
  if (el && el.focus) el.focus({ preventScroll: false })
}

function submit() {
  attempted.value = true
  const order = ['name', 'email', 'kind', 'message']
  const bad = order.filter((k) => !validateField(k))
  if (bad.length) {
    liveMsg.value = `${bad.length} ${bad.length === 1 ? 'field needs' : 'fields need'} attention: ${bad.join(', ')}.`
    focusField(bad[0])
    return
  }
  liveMsg.value = ''
  const name = form.name.trim()
  const subject = `Commission inquiry: ${name} (${form.kind})`
  const body = [
    `Name: ${name}`,
    `Email: ${form.email.trim()}`,
    `Kind of work: ${form.kind}`,
    `Timeline: ${form.timeline || 'Not sure yet'}`,
    `Budget: ${form.budget || 'Not specified'}`,
    '',
    'About the project',
    form.message.trim(),
    '',
    'Sent from the commission inquiry form at kenjitakahashi.film',
  ].join('\r\n')
  mailtoHref.value = `mailto:${studio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  done.value = true
  nextTick(() => {
    if (dlgEl.value) dlgEl.value.scrollTop = 0
  })
}

function summaryText() {
  return [
    `Commission inquiry`,
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Kind of work: ${form.kind}`,
    `Timeline: ${form.timeline || 'Not sure yet'}`,
    `Budget: ${form.budget || 'Not specified'}`,
    '',
    form.message.trim(),
  ].join('\n')
}

async function copyNote() {
  const text = summaryText()
  let ok = false
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
      ok = true
    }
  } catch (e) {
    ok = false
  }
  if (!ok) {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      ok = document.execCommand('copy')
      ta.remove()
    } catch (e) {
      ok = false
    }
  }
  if (ok) {
    copied.value = true
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => (copied.value = false), 3000)
  }
}

function editAgain() {
  done.value = false
  nextTick(() => focusField('name'))
}

function resetAll() {
  attempted.value = false
  liveMsg.value = ''
  done.value = false
  copied.value = false
  errors.name = ''
  errors.email = ''
  errors.kind = ''
  errors.message = ''
}

function close() {
  const d = dlgEl.value
  if (d && d.open) d.close()
}
function onClose() {
  emit('update:open', false)
}
function onBackdrop(e) {
  if (e.target === dlgEl.value) close()
}

watch(
  () => props.open,
  (v) => {
    const d = dlgEl.value
    if (!d) return
    if (v) {
      resetAll()
      if (!d.open) d.showModal()
      nextTick(() => {
        if (nameEl.value) nameEl.value.focus({ preventScroll: true })
      })
    } else if (d.open) {
      d.close()
    }
  }
)

const errorCount = computed(() => ['name', 'email', 'kind', 'message'].filter((k) => errors[k]).length)
</script>

<template>
  <dialog ref="dlgEl" class="sheet inquiry" aria-labelledby="inquiry-title" @close="onClose" @click="onBackdrop">
    <div class="inquiry__inner">
      <span class="dlg-corner dlg-corner--tl" aria-hidden="true"></span>
      <span class="dlg-corner dlg-corner--tr" aria-hidden="true"></span>
      <span class="dlg-corner dlg-corner--bl" aria-hidden="true"></span>
      <span class="dlg-corner dlg-corner--br" aria-hidden="true"></span>

      <header class="inquiry__bar">
        <span class="sheet__count">Commission inquiry</span>
        <button ref="closeBtn" class="sheet-close" type="button" data-cursor="hot" @click="close">
          <span class="sheet-close__x" aria-hidden="true"></span>
          <span>Close</span>
        </button>
      </header>

      <!-- STEP 1 — validated form -->
      <form v-if="!done" class="inquiry__form" novalidate @submit.prevent="submit">
        <p class="kicker"><span class="kicker__n">04</span> New work</p>
        <h2 id="inquiry-title" class="inquiry__title">Tell me what you're <em>making</em></h2>
        <p class="inquiry__lede">
          A commission, a cinematography job, a screening with a Q&amp;A: they all start the same way. Give me the shape of the project, when it needs to be finished and roughly what it can spend.
        </p>

        <div class="field-row">
          <div class="field" :class="{ 'is-invalid': errors.name }">
            <label for="inq-name">Name <span class="req">Required</span></label>
            <input
              id="inq-name"
              ref="nameEl"
              v-model="form.name"
              type="text"
              name="name"
              autocomplete="name"
              placeholder="Aiko Tanaka"
              required
              :aria-invalid="errors.name ? 'true' : 'false'"
              :aria-describedby="errors.name ? 'err-name' : undefined"
              @input="onInput('name')"
              @blur="onBlur('name')"
            />
            <p v-if="errors.name" id="err-name" class="field__err">{{ errors.name }}</p>
          </div>
          <div class="field" :class="{ 'is-invalid': errors.email }">
            <label for="inq-email">Email <span class="req">Required</span></label>
            <input
              id="inq-email"
              ref="emailEl"
              v-model="form.email"
              type="email"
              name="email"
              autocomplete="email"
              placeholder="you@studio.jp"
              required
              :aria-invalid="errors.email ? 'true' : 'false'"
              :aria-describedby="errors.email ? 'err-email' : undefined"
              @input="onInput('email')"
              @blur="onBlur('email')"
            />
            <p v-if="errors.email" id="err-email" class="field__err">{{ errors.email }}</p>
          </div>
        </div>

        <div class="field-row">
          <div class="field" :class="{ 'is-invalid': errors.kind }">
            <label for="inq-kind">Kind of work <span class="req">Required</span></label>
            <select
              id="inq-kind"
              ref="kindEl"
              v-model="form.kind"
              name="kind"
              required
              :aria-invalid="errors.kind ? 'true' : 'false'"
              :aria-describedby="errors.kind ? 'err-kind' : undefined"
              @change="onInput('kind')"
              @blur="onBlur('kind')"
            >
              <option value="" disabled>Choose one</option>
              <option v-for="k in inquiryKinds" :key="k" :value="k">{{ k }}</option>
            </select>
            <p v-if="errors.kind" id="err-kind" class="field__err">{{ errors.kind }}</p>
          </div>
          <div class="field">
            <label for="inq-timeline">Timeline <span class="opt">Optional</span></label>
            <select id="inq-timeline" v-model="form.timeline" name="timeline">
              <option value="">Not sure yet</option>
              <option v-for="t in inquiryTimelines" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>
        </div>

        <div class="field-row field-row--single">
          <div class="field">
            <label for="inq-budget">Budget range <span class="opt">Optional</span></label>
            <select id="inq-budget" v-model="form.budget" name="budget">
              <option value="">Rather not say</option>
              <option v-for="b in inquiryBudgets" :key="b" :value="b">{{ b }}</option>
            </select>
          </div>
        </div>

        <div class="field" :class="{ 'is-invalid': errors.message }">
          <label for="inq-message">
            About the project <span class="req">Required · 20 characters or more</span>
          </label>
          <textarea
            id="inq-message"
            ref="messageEl"
            v-model="form.message"
            name="message"
            rows="4"
            placeholder="What are we filming, where, and who is it for? A sentence or two about the schedule helps."
            required
            :aria-invalid="errors.message ? 'true' : 'false'"
            :aria-describedby="errors.message ? 'err-message' : undefined"
            @input="onInput('message')"
            @blur="onBlur('message')"
          ></textarea>
          <p v-if="errors.message" id="err-message" class="field__err">{{ errors.message }}</p>
        </div>

        <p class="sr-only" role="status" aria-live="polite">{{ liveMsg }}</p>
        <div v-if="attempted && errorCount" class="inquiry__alert" role="alert">
          {{ errorCount }} {{ errorCount === 1 ? 'field needs' : 'fields need' }} a second look before the note can be prepared.
        </div>

        <div class="inquiry__foot">
          <button class="btn-solid" type="submit" data-cursor="hot">Prepare inquiry</button>
          <p class="inquiry__fine">
            Nothing is sent from this page. On submit, the note is written up and opened as a draft in your own mail app, addressed to {{ studio.email }}.
          </p>
        </div>
      </form>

      <!-- STEP 2 — confirmation with mailto + copy fallbacks -->
      <div v-else class="inquiry__done">
        <p class="kicker"><span class="kicker__n">Ready</span> Not sent yet</p>
        <h2 id="inquiry-title" class="inquiry__title">Your note is <em>written</em></h2>
        <p class="inquiry__lede">
          Open the draft in your mail app, or copy the text and send it to
          <a :href="`mailto:${studio.email}`">{{ studio.email }}</a>. The site keeps no copy of what you typed.
        </p>

        <dl class="inquiry__summary">
          <div><dt>From</dt><dd>{{ form.name }} · {{ form.email }}</dd></div>
          <div><dt>Kind</dt><dd>{{ form.kind }}</dd></div>
          <div><dt>Timeline</dt><dd>{{ form.timeline || 'Not sure yet' }}</dd></div>
          <div><dt>Budget</dt><dd>{{ form.budget || 'Not specified' }}</dd></div>
          <div class="inquiry__summary-note"><dt>Note</dt><dd>{{ form.message }}</dd></div>
        </dl>

        <div class="inquiry__done-actions">
          <a class="btn-solid" :href="mailtoHref" data-cursor="hot">Open in mail app</a>
          <button class="btn-ghost" type="button" data-cursor="hot" @click="copyNote">
            {{ copied ? 'Copied to clipboard' : 'Copy inquiry text' }}
          </button>
          <button class="btn-ghost" type="button" data-cursor="hot" @click="editAgain">Edit details</button>
        </div>
      </div>
    </div>
  </dialog>
</template>
