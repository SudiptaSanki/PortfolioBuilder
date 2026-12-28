<script setup>
import { reactive, ref, watch, nextTick, computed } from 'vue'
import { CheckCircle2, AlertCircle, Mail, Copy, Check, RotateCcw } from 'lucide-vue-next'
import { FORM_BOARDS, FORM_SWITCHES, EDITION_BY_ID, SWITCH_BY_ID, STUDIO_EMAIL } from '../data/catalog.js'

const props = defineProps({
  presetBoard: { type: String, default: '' },
})

const form = reactive({
  name: '',
  email: '',
  board: '',
  sw: 'recommend',
  notes: '',
})
const errors = reactive({ name: '', email: '', board: '' })
const result = ref(null)
const copied = ref(false)
const copyState = ref('')
const nameEl = ref(null)
const confirmEl = ref(null)
const formEl = ref(null)
let copyTimer = null

watch(
  () => props.presetBoard,
  (id) => {
    if (id && EDITION_BY_ID[id]) {
      form.board = id
      errors.board = ''
      nextTick(() => {
        window.setTimeout(() => {
          if (nameEl.value && !document.querySelector('dialog[open]')) {
            nameEl.value.focus({ preventScroll: true })
          }
        }, 420)
      })
    }
  },
  { immediate: true }
)

const boardLabel = computed(() => FORM_BOARDS.find((b) => b.value === form.board)?.label || '')
const switchLabel = computed(() => FORM_SWITCHES.find((s) => s.value === form.sw)?.label || '')

const PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(field) {
  if (field === 'name') {
    errors.name = form.name.trim().length >= 2 ? '' : 'Please tell us your name.'
  }
  if (field === 'email') {
    const v = form.email.trim()
    errors.email = !v ? 'We need an email to reply to.' : PATTERN.test(v) ? '' : 'That email address looks incomplete.'
  }
  if (field === 'board') {
    errors.board = form.board ? '' : "Pick a board, or choose “Not sure yet”."
  }
}

function onBlur(field) {
  validate(field)
}

function makeCode() {
  let n = 0
  try {
    const buf = new Uint16Array(1)
    window.crypto.getRandomValues(buf)
    n = 1000 + (buf[0] % 9000)
  } catch (err) {
    n = 1000 + Math.floor(Math.random() * 9000)
  }
  return `KK-26-${n}`
}

function submit() {
  validate('name')
  validate('email')
  validate('board')
  if (errors.name || errors.email || errors.board) {
    const first = errors.name ? 'name' : errors.email ? 'email' : 'board'
    const el = formEl.value?.querySelector(`[data-field="${first}"]`)
    if (el) el.focus()
    return
  }
  const code = makeCode()
  const boardName = boardLabel.value
  const switchName = switchLabel.value
  const subject = `Commission inquiry ${code} — ${boardName}`
  const lines = [
    `Hi KuroKey Studio,`,
    '',
    `I'd like to commission a board (reference ${code}).`,
    '',
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Board: ${boardName}`,
    `Switch: ${switchName}`,
  ]
  if (form.notes.trim()) lines.push('', 'Notes:', form.notes.trim())
  lines.push('', 'Thanks,', form.name.trim())
  const body = lines.join('\n')
  const mailto = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  const emailText = `To: ${STUDIO_EMAIL}\nSubject: ${subject}\n\n${body}`
  result.value = {
    code,
    subject,
    mailto,
    emailText,
    summary: {
      name: form.name.trim(),
      email: form.email.trim(),
      board: boardName,
      sw: switchName,
      notes: form.notes.trim(),
      boardId: form.board,
      switchId: form.sw,
    },
  }
  copied.value = false
  copyState.value = ''
  nextTick(() => {
    if (confirmEl.value) confirmEl.value.focus()
  })
}

async function copyEmail() {
  if (!result.value) return
  const text = result.value.emailText
  let ok = false
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
      ok = true
    }
  } catch (err) {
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
      document.body.removeChild(ta)
    } catch (err) {
      ok = false
    }
  }
  copied.value = ok
  copyState.value = ok ? 'Copied to clipboard' : 'Copy failed — select the draft text instead'
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
    copyState.value = ''
  }, 2600)
}

function reset() {
  result.value = null
  errors.name = ''
  errors.email = ''
  errors.board = ''
  form.name = ''
  form.email = ''
  form.board = ''
  form.sw = 'recommend'
  form.notes = ''
  copied.value = false
  copyState.value = ''
  nextTick(() => {
    if (nameEl.value) nameEl.value.focus()
  })
}
</script>

<template>
  <section id="commission" class="section section--rule commission" aria-labelledby="commission-title">
    <div class="wrap commission__grid">
      <div class="commission__intro reveal">
        <h2 id="commission-title" class="section-title">Commission<br /><em>a board.</em></h2>
        <p class="commission__lede">
          Tell us what you type on and how you like it to sound. We reply within two working days with a build slot, a firm quote and a short list of finish options.
        </p>

        <div class="commission__steps">
          <p class="commission__steps-title">What happens next</p>
          <ul>
            <li>We read your notes and reply by email within two working days.</li>
            <li>You get a firm quote, a lead time and photos of the current glass batch.</li>
            <li>A 30% deposit holds your slot. The balance is due when the board is boxed.</li>
          </ul>
        </div>

        <p class="commission__mail">
          Prefer plain email?
          <a :href="`mailto:${STUDIO_EMAIL}`" class="commission__mail-link">{{ STUDIO_EMAIL }}</a>
        </p>
      </div>

      <div class="commission__card reveal">
        <form v-if="!result" ref="formEl" class="cform" novalidate @submit.prevent="submit">
          <div class="cform__row">
            <div class="field" :class="{ 'has-error': errors.name }">
              <label for="cf-name">Name</label>
              <input
                id="cf-name"
                ref="nameEl"
                v-model="form.name"
                data-field="name"
                type="text"
                name="name"
                autocomplete="name"
                placeholder="Mika Tanaka"
                :aria-invalid="!!errors.name"
                aria-describedby="cf-name-err"
                @blur="onBlur('name')"
              />
              <p v-if="errors.name" id="cf-name-err" class="field__err" role="alert">
                <AlertCircle :size="14" :stroke-width="2" aria-hidden="true" />
                {{ errors.name }}
              </p>
            </div>
            <div class="field" :class="{ 'has-error': errors.email }">
              <label for="cf-email">Email</label>
              <input
                id="cf-email"
                v-model="form.email"
                data-field="email"
                type="email"
                name="email"
                autocomplete="email"
                inputmode="email"
                placeholder="you@example.com"
                :aria-invalid="!!errors.email"
                aria-describedby="cf-email-err"
                @blur="onBlur('email')"
              />
              <p v-if="errors.email" id="cf-email-err" class="field__err" role="alert">
                <AlertCircle :size="14" :stroke-width="2" aria-hidden="true" />
                {{ errors.email }}
              </p>
            </div>
          </div>

          <div class="cform__row">
            <div class="field" :class="{ 'has-error': errors.board }">
              <label for="cf-board">Board</label>
              <select
                id="cf-board"
                v-model="form.board"
                data-field="board"
                name="board"
                :aria-invalid="!!errors.board"
                aria-describedby="cf-board-err"
                @blur="onBlur('board')"
              >
                <option value="" disabled>Choose a board</option>
                <option v-for="b in FORM_BOARDS" :key="b.value" :value="b.value">{{ b.label }}</option>
              </select>
              <p v-if="errors.board" id="cf-board-err" class="field__err" role="alert">
                <AlertCircle :size="14" :stroke-width="2" aria-hidden="true" />
                {{ errors.board }}
              </p>
            </div>
            <div class="field">
              <label for="cf-switch">Switch</label>
              <select id="cf-switch" v-model="form.sw" name="switch">
                <option v-for="s in FORM_SWITCHES" :key="s.value" :value="s.value">{{ s.label }}</option>
              </select>
            </div>
          </div>

          <div class="field">
            <label for="cf-notes">Anything else <span class="field__optional">optional</span></label>
            <textarea
              id="cf-notes"
              v-model="form.notes"
              name="notes"
              rows="4"
              maxlength="600"
              placeholder="Where will it live? Backlight colour? A layout you already love?"
            ></textarea>
          </div>

          <div class="cform__actions">
            <button type="submit" class="btn btn--primary">Request a build slot</button>
            <p class="cform__fineprint">No payment now. This demo form doesn’t send or store anything — the next step gives you an email draft to send yourself.</p>
          </div>
        </form>

        <div v-else class="confirm" role="status" aria-live="polite">
          <div class="confirm__icon" aria-hidden="true">
            <CheckCircle2 :size="26" :stroke-width="1.7" />
          </div>
          <p class="confirm__kicker">Request prepared</p>
          <h3 ref="confirmEl" class="confirm__title" tabindex="-1">Your inquiry is ready to send.</h3>
          <p class="confirm__code-label">Your reference</p>
          <p class="confirm__code mono">{{ result.code }}</p>

          <dl class="confirm__summary">
            <div>
              <dt>Board</dt>
              <dd>{{ result.summary.board }}</dd>
            </div>
            <div>
              <dt>Switch</dt>
              <dd>{{ result.summary.sw }}</dd>
            </div>
            <div>
              <dt>Reply to</dt>
              <dd>{{ result.summary.email }}</dd>
            </div>
            <div v-if="result.summary.notes">
              <dt>Notes</dt>
              <dd class="confirm__notes">{{ result.summary.notes }}</dd>
            </div>
          </dl>

          <div class="confirm__actions">
            <a :href="result.mailto" class="btn btn--primary confirm__mailto">
              <Mail :size="17" :stroke-width="1.9" aria-hidden="true" />
              Open email draft
            </a>
            <button type="button" class="btn btn--ghost" :class="{ 'is-copied': copied }" @click="copyEmail">
              <Check v-if="copied" :size="17" :stroke-width="2" aria-hidden="true" />
              <Copy v-else :size="17" :stroke-width="1.8" aria-hidden="true" />
              {{ copied ? 'Copied' : 'Copy email' }}
            </button>
          </div>
          <p class="confirm__copy-state" aria-live="polite">{{ copyState }}</p>

          <p class="confirm__fineprint">
            Include the reference <span class="mono">{{ result.code }}</span> if you write in separately. Nothing has been sent or stored yet — this demo form prepares the draft for you to send.
          </p>
          <button type="button" class="btn btn--quiet confirm__reset" @click="reset">
            <RotateCcw :size="15" :stroke-width="1.8" aria-hidden="true" />
            Start another request
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
