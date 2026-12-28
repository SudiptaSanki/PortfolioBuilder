<script setup>
import { ref, reactive, computed, watch, nextTick, onBeforeUnmount } from 'vue'
import { PIECES, CALENDAR, BUDGETS, pieceById, glazeById, formatPrice } from '../data/pieces.js'

const props = defineProps({
  open: Boolean,
  prefill: { type: Object, default: () => ({}) },
})
const emit = defineEmits(['update:open'])

const dlg = ref(null)
const summaryEl = ref(null)
const nameEl = ref(null)
const successEl = ref(null)

const form = reactive({ piece: 'new', firing: 'any', name: '', email: '', budget: '', message: '' })
const errors = reactive({})
const summary = ref('')
const success = ref(null)

let lastFocus = null
let downOutside = false

const bookable = CALENDAR.filter((c) => c.bookable)
const msgLen = computed(() => form.message.length)
const selectedPiece = computed(() => (form.piece === 'new' ? null : pieceById(form.piece)))
const selectedFiring = computed(() => bookable.find((f) => f.id === form.firing) || null)
const pieceLabel = computed(() =>
  selectedPiece.value ? `${selectedPiece.value.name} · ${selectedPiece.value.form}` : 'A new commission'
)
const firingLabel = computed(() =>
  selectedFiring.value ? `${selectedFiring.value.title} · ${selectedFiring.value.date}` : 'No preference'
)

function reset() {
  const pf = props.prefill || {}
  form.piece = pf.pieceId && pieceById(pf.pieceId) ? pf.pieceId : 'new'
  form.firing = pf.firingId && bookable.some((f) => f.id === pf.firingId) ? pf.firingId : 'any'
  form.name = ''
  form.email = ''
  form.budget = ''
  form.message = ''
  for (const k of Object.keys(errors)) delete errors[k]
  summary.value = ''
  success.value = null
}

function validate() {
  const e = {}
  if (form.name.trim().length < 2) e.name = 'Please enter your name.'
  const email = form.email.trim()
  if (!email) e.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = 'That email address does not look complete.'
  if (!form.budget) e.budget = 'Please choose a budget range.'
  if (form.message.trim().length < 12) e.message = 'Tell me a little more, at least 12 characters.'
  return e
}

function clearError(key) {
  if (errors[key]) delete errors[key]
  if (summary.value) {
    const remaining = Object.keys(errors).length
    if (remaining === 0) summary.value = ''
  }
}

async function submit() {
  const found = validate()
  for (const k of Object.keys(errors)) delete errors[k]
  Object.assign(errors, found)
  const n = Object.keys(found).length
  if (n) {
    const labels = { name: 'Name', email: 'Email', budget: 'Budget', message: 'Message' }
    summary.value = `Please check ${n} field${n > 1 ? 's' : ''}: ${Object.keys(found)
      .map((k) => labels[k])
      .join(', ')}.`
    await nextTick()
    summaryEl.value?.focus()
    return
  }
  summary.value = ''
  const refCode = 'HS-26-' + String(Math.floor(1000 + Math.random() * 9000))
  success.value = {
    ref: refCode,
    name: form.name.trim(),
    email: form.email.trim(),
    piece: pieceLabel.value,
    firing: firingLabel.value,
    budget: form.budget,
    message: form.message.trim(),
  }
  await nextTick()
  successEl.value?.focus({ preventScroll: true })
}

function sendAnother() {
  reset()
  nextTick(() => nameEl.value?.focus({ preventScroll: true }))
}

function requestClose() {
  if (dlg.value?.open) dlg.value.close()
}

function onClose() {
  if (!document.querySelector('dialog[open]')) {
    document.documentElement.classList.remove('modal-open')
  }
  emit('update:open', false)
  lastFocus?.focus?.({ preventScroll: true })
  lastFocus = null
}

function onCancel(e) {
  e.preventDefault()
  requestClose()
}

function onPointerDown(e) {
  downOutside = e.target === dlg.value
}

function onClick(e) {
  if (e.target === dlg.value && downOutside) requestClose()
  downOutside = false
}

watch(
  () => props.open,
  async (v) => {
    if (v) {
      lastFocus = document.activeElement
      reset()
      await nextTick()
      document.documentElement.classList.add('modal-open')
      if (dlg.value && !dlg.value.open) dlg.value.showModal()
      nameEl.value?.focus({ preventScroll: true })
    } else if (dlg.value?.open) {
      dlg.value.close()
    }
  }
)

onBeforeUnmount(() => {
  if (!document.querySelector('dialog[open]')) {
    document.documentElement.classList.remove('modal-open')
  }
})
</script>

<template>
  <dialog
    ref="dlg"
    class="modal inq-modal"
    aria-labelledby="inq-title"
    @close="onClose"
    @cancel="onCancel"
    @pointerdown="onPointerDown"
    @click="onClick"
  >
    <div class="modal__card inq" role="document">
      <header class="modal__top">
        <div>
          <p class="eyebrow"><span class="eyebrow__rule"></span>Commission Inquiry</p>
          <h2 id="inq-title" class="modal__title inq__title">
            {{ success ? 'Inquiry received' : 'Commission a piece' }}
          </h2>
        </div>
        <button class="modal__close" type="button" aria-label="Close commission inquiry" @click="requestClose">×</button>
      </header>

      <template v-if="!success">
        <p class="inq__lede">Pieces are made to a firing. Tell me what you have in mind and I will reply within three working days.</p>

        <form class="inq__form" novalidate @submit.prevent="submit">
          <div v-if="summary" ref="summaryEl" class="form-alert" role="alert" tabindex="-1">
            {{ summary }}
            <ul>
              <li v-for="(msg, key) in errors" :key="key">{{ msg }}</li>
            </ul>
          </div>

          <div class="inq__grid">
            <div class="field field--full">
              <label for="inq-piece">Piece</label>
              <select id="inq-piece" v-model="form.piece" name="piece">
                <option value="new">A new commission</option>
                <option v-for="p in PIECES" :key="p.id" :value="p.id">
                  {{ p.name }} · {{ p.form }} ({{ glazeById(p.glaze).name }}) · {{ formatPrice(p.price) }}
                </option>
              </select>
            </div>

            <div class="field">
              <label for="inq-firing">Preferred firing</label>
              <select id="inq-firing" v-model="form.firing" name="firing">
                <option value="any">No preference</option>
                <option v-for="f in bookable" :key="f.id" :value="f.id">{{ f.title }} · {{ f.date }}</option>
              </select>
            </div>

            <div class="field">
              <label for="inq-budget">Budget</label>
              <select
                id="inq-budget"
                v-model="form.budget"
                name="budget"
                :aria-invalid="errors.budget ? 'true' : undefined"
                :aria-describedby="errors.budget ? 'err-budget' : undefined"
                @change="clearError('budget')"
              >
                <option value="" disabled>Select a range</option>
                <option v-for="b in BUDGETS" :key="b" :value="b">{{ b }}</option>
              </select>
              <p v-if="errors.budget" id="err-budget" class="field__err">{{ errors.budget }}</p>
            </div>

            <div class="field">
              <label for="inq-name">Name</label>
              <input
                id="inq-name"
                ref="nameEl"
                v-model="form.name"
                type="text"
                name="name"
                autocomplete="name"
                placeholder="Your name"
                :aria-invalid="errors.name ? 'true' : undefined"
                :aria-describedby="errors.name ? 'err-name' : undefined"
                @input="clearError('name')"
              />
              <p v-if="errors.name" id="err-name" class="field__err">{{ errors.name }}</p>
            </div>

            <div class="field">
              <label for="inq-email">Email</label>
              <input
                id="inq-email"
                v-model="form.email"
                type="email"
                name="email"
                autocomplete="email"
                placeholder="you@studio.example"
                :aria-invalid="errors.email ? 'true' : undefined"
                :aria-describedby="errors.email ? 'err-email' : undefined"
                @input="clearError('email')"
              />
              <p v-if="errors.email" id="err-email" class="field__err">{{ errors.email }}</p>
            </div>

            <div class="field field--full">
              <label for="inq-message">What do you have in mind?</label>
              <textarea
                id="inq-message"
                v-model="form.message"
                name="message"
                maxlength="600"
                rows="4"
                placeholder="A chawan for daily tea, or a set of yunomi for a wedding…"
                :aria-invalid="errors.message ? 'true' : undefined"
                :aria-describedby="errors.message ? 'err-message' : undefined"
                @input="clearError('message')"
              ></textarea>
              <div class="field__foot">
                <p v-if="errors.message" id="err-message" class="field__err">{{ errors.message }}</p>
                <span v-else></span>
                <span class="field__count" data-testid="msg-count">{{ msgLen }} / 600</span>
              </div>
            </div>
          </div>

          <div class="inq__actions">
            <button class="btn" type="submit">Send inquiry</button>
            <button class="btn btn--ghost" type="button" @click="requestClose">Cancel</button>
          </div>
          <p class="modal__fine">This is a demo form. Nothing is sent or stored.</p>
        </form>
      </template>

      <div v-else ref="successEl" class="inq-success" tabindex="-1">
        <p class="inq__lede">Thank you, {{ success.name }}. Your inquiry has been recorded for this demo.</p>
        <div class="inq-success__ref">
          <span>Reference</span>
          <strong data-testid="inq-ref">{{ success.ref }}</strong>
        </div>
        <dl class="receipt">
          <div><dt>Piece</dt><dd>{{ success.piece }}</dd></div>
          <div><dt>Firing</dt><dd>{{ success.firing }}</dd></div>
          <div><dt>Name</dt><dd>{{ success.name }}</dd></div>
          <div><dt>Email</dt><dd>{{ success.email }}</dd></div>
          <div><dt>Budget</dt><dd>{{ success.budget }}</dd></div>
          <div><dt>Reply by</dt><dd>Three working days</dd></div>
        </dl>
        <p class="inq-success__note">Nothing was sent or stored. This is a portfolio template, so the reference and receipt exist only on this screen.</p>
        <div class="inq__actions">
          <button class="btn btn--ghost" type="button" data-cta="send-another" @click="sendAnother">Send another inquiry</button>
          <button class="btn" type="button" @click="requestClose">Close</button>
        </div>
      </div>
    </div>
  </dialog>
</template>
