<template>
  <section id="contact" class="section contact" aria-labelledby="contact-title">
    <div class="container contact__grid">
      <div class="contact__intro">
        <h2 id="contact-title" class="section-title">Start a project</h2>
        <p class="section-lede">
          Tell us what you are making and when it needs to exist. We reply to every inquiry
          within two working days.
        </p>

        <div class="contact__direct">
          <p class="contact__direct-label">Prefer email?</p>
          <p class="contact__email">
            <a :href="`mailto:${STUDIO_EMAIL}`" data-testid="studio-email">{{ STUDIO_EMAIL }}</a>
          </p>
          <button
            type="button"
            class="btn btn--ghost btn--small"
            data-testid="copy-email"
            @click="copyStudio"
          >
            <Check v-if="copied" :size="16" :stroke-width="2" aria-hidden="true" />
            <Copy v-else :size="16" :stroke-width="1.75" aria-hidden="true" />
            <span>{{ copied ? 'Copied' : 'Copy email' }}</span>
          </button>
        </div>

        <p class="contact__note">Inquiries are read by Mira and Ines.</p>
      </div>

      <div class="contact__panel">
        <form
          v-if="!receipt"
          ref="formEl"
          class="inquiry"
          :class="{ 'is-shaking': shake }"
          novalidate
          data-testid="inquiry-form"
          @submit.prevent="onSubmit"
        >
          <div class="field">
            <label for="inq-name">Name</label>
            <input
              id="inq-name"
              v-model="form.name"
              name="name"
              type="text"
              autocomplete="name"
              placeholder="Your name"
              :aria-invalid="errors.name ? 'true' : 'false'"
              :aria-describedby="errors.name ? 'err-name' : undefined"
              @blur="touch('name')"
              @input="onInput('name')"
            />
            <p v-if="errors.name" id="err-name" class="field__error">{{ errors.name }}</p>
          </div>

          <div class="field">
            <label for="inq-email">Email</label>
            <input
              id="inq-email"
              v-model="form.email"
              name="email"
              type="email"
              autocomplete="email"
              placeholder="you@studio.com"
              :aria-invalid="errors.email ? 'true' : 'false'"
              :aria-describedby="errors.email ? 'err-email' : undefined"
              @blur="touch('email')"
              @input="onInput('email')"
            />
            <p v-if="errors.email" id="err-email" class="field__error">{{ errors.email }}</p>
          </div>

          <div class="field-row">
            <div class="field">
              <label for="inq-engagement">Engagement</label>
              <select
                id="inq-engagement"
                v-model="form.engagement"
                name="engagement"
                :aria-invalid="errors.engagement ? 'true' : 'false'"
                :aria-describedby="errors.engagement ? 'err-engagement' : undefined"
                @blur="touch('engagement')"
                @change="onInput('engagement')"
              >
                <option value="" disabled>Choose one</option>
                <option v-for="opt in ENGAGEMENTS" :key="opt" :value="opt">{{ opt }}</option>
              </select>
              <p v-if="errors.engagement" id="err-engagement" class="field__error">
                {{ errors.engagement }}
              </p>
            </div>

            <div class="field">
              <label for="inq-timeline">Timeline</label>
              <select id="inq-timeline" v-model="form.timeline" name="timeline">
                <option value="" disabled>Choose one</option>
                <option v-for="opt in TIMELINES" :key="opt" :value="opt">{{ opt }}</option>
              </select>
            </div>
          </div>

          <div class="field">
            <label for="inq-message">What are you making?</label>
            <textarea
              id="inq-message"
              v-model="form.message"
              name="message"
              rows="4"
              placeholder="A sentence or two about the product, the deadline and anything already in motion."
              :aria-invalid="errors.message ? 'true' : 'false'"
              :aria-describedby="errors.message ? 'err-message' : undefined"
              @blur="touch('message')"
              @input="onInput('message')"
            ></textarea>
            <p v-if="errors.message" id="err-message" class="field__error">{{ errors.message }}</p>
          </div>

          <p v-if="errorSummary" class="inquiry__error" role="alert">{{ errorSummary }}</p>

          <button type="submit" class="btn btn--primary btn--wide" data-testid="inquiry-submit">
            Send inquiry
          </button>
          <p class="inquiry__fine">
            No newsletter. Your note is only used to reply to this inquiry.
          </p>
        </form>

        <div
          v-else
          ref="receiptRef"
          class="receipt"
          tabindex="-1"
          aria-live="polite"
          data-testid="inquiry-receipt"
        >
          <p class="receipt__kicker">Inquiry received</p>
          <p class="receipt__code" data-testid="receipt-code">{{ receipt.code }}</p>
          <p class="receipt__lede">
            Thank you, {{ firstName }}. Your note is logged and we will reply to
            {{ receipt.email }} within two working days.
          </p>

          <dl class="receipt__summary">
            <div>
              <dt>Name</dt>
              <dd>{{ receipt.name }}</dd>
            </div>
            <div>
              <dt>Engagement</dt>
              <dd>{{ receipt.engagement }}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{{ receipt.timeline || 'Not specified' }}</dd>
            </div>
            <div>
              <dt>Note</dt>
              <dd class="receipt__note">{{ receipt.message }}</dd>
            </div>
          </dl>

          <div class="receipt__actions">
            <a
              class="btn btn--primary"
              :href="mailtoHref"
              data-testid="receipt-mailto"
              target="_blank"
              rel="noopener"
            >
              <Mail :size="16" :stroke-width="1.75" aria-hidden="true" />
              <span>Open mail draft</span>
            </a>
            <button type="button" class="btn btn--ghost" data-testid="receipt-copy" @click="copyStudio">
              <Check v-if="copied" :size="16" :stroke-width="2" aria-hidden="true" />
              <Copy v-else :size="16" :stroke-width="1.75" aria-hidden="true" />
              <span>{{ copied ? 'Copied' : 'Copy email' }}</span>
            </button>
          </div>

          <button type="button" class="receipt__reset" data-testid="receipt-reset" @click="reset">
            Start another inquiry
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref, computed, nextTick } from 'vue'
import { Check, Copy, Mail } from 'lucide-vue-next'
import { ENGAGEMENTS, TIMELINES, STUDIO_EMAIL } from '../data/projects.js'

const form = reactive({ name: '', email: '', engagement: '', timeline: '', message: '' })
const errors = reactive({ name: '', email: '', engagement: '', message: '' })
const touched = reactive({ name: false, email: false, engagement: false, message: false })
const errorSummary = ref('')
const shake = ref(false)
const receipt = ref(null)
const copied = ref(false)
const formEl = ref(null)
const receiptRef = ref(null)
let copyTimer = 0
let shakeTimer = 0

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateField(key) {
  const v = String(form[key] ?? '').trim()
  let msg = ''
  if (key === 'name' && v.length < 2) msg = 'Please tell us your name.'
  if (key === 'email' && !EMAIL_RE.test(v)) msg = 'Enter a valid email, like you@studio.com.'
  if (key === 'engagement' && !v) msg = 'Choose the kind of engagement.'
  if (key === 'message' && v.length < 12) msg = 'A sentence or two about the project helps.'
  errors[key] = msg
  return !msg
}

function touch(key) {
  touched[key] = true
  validateField(key)
}

function onInput(key) {
  if (touched[key]) validateField(key)
  if (errorSummary.value) {
    const keys = ['name', 'email', 'engagement', 'message']
    if (keys.every((k) => !errors[k])) errorSummary.value = ''
  }
}

function validateAll() {
  const keys = ['name', 'email', 'engagement', 'message']
  keys.forEach((k) => {
    touched[k] = true
  })
  let first = ''
  for (const k of keys) {
    if (!validateField(k) && !first) first = k
  }
  return first
}

function onSubmit() {
  const first = validateAll()
  if (first) {
    errorSummary.value = 'Please fix the highlighted fields and send again.'
    shake.value = false
    clearTimeout(shakeTimer)
    requestAnimationFrame(() => {
      shake.value = true
      shakeTimer = setTimeout(() => {
        shake.value = false
      }, 420)
    })
    const el = formEl.value?.querySelector(`[name="${first}"]`)
    if (el) el.focus()
    return
  }
  errorSummary.value = ''
  const digits = String(Math.floor(1000 + Math.random() * 9000))
  receipt.value = {
    code: `H6-26-${digits}`,
    name: form.name.trim(),
    email: form.email.trim(),
    engagement: form.engagement,
    timeline: form.timeline,
    message: form.message.trim(),
  }
  nextTick(() => {
    receiptRef.value?.focus({ preventScroll: false })
  })
}

const firstName = computed(() => {
  const n = receipt.value?.name || ''
  return n.split(/\s+/)[0] || 'there'
})

const mailtoHref = computed(() => {
  const r = receipt.value
  if (!r) return '#'
  const subject = `Project inquiry ${r.code} from ${r.name}`
  const body = [
    'Hello Helix 6,',
    '',
    r.message,
    '',
    `Name: ${r.name}`,
    `Email: ${r.email}`,
    `Engagement: ${r.engagement}`,
    `Timeline: ${r.timeline || 'Not specified'}`,
    `Receipt: ${r.code}`,
  ].join('\n')
  return `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
})

async function writeClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* fall through */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

async function copyStudio() {
  const ok = await writeClipboard(STUDIO_EMAIL)
  if (!ok) return
  copied.value = true
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 1800)
}

function reset() {
  receipt.value = null
  form.name = ''
  form.email = ''
  form.engagement = ''
  form.timeline = ''
  form.message = ''
  for (const k of Object.keys(errors)) errors[k] = ''
  for (const k of Object.keys(touched)) touched[k] = false
  errorSummary.value = ''
  nextTick(() => {
    const el = formEl.value?.querySelector('[name="name"]')
    if (el) el.focus()
  })
}
</script>
