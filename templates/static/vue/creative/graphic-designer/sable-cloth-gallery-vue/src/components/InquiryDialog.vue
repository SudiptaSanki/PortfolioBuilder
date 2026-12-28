<script setup>
import { ref, reactive, computed, watch, nextTick } from 'vue'
import { EDITIONS, EDITION_BY_ID } from '../data/editions'
import { useInquiry } from '../composables/useInquiry'
import { playTick } from '../composables/useAudio'

const { isOpen, editionId, closeInquiry } = useInquiry()

const dialogRef = ref(null)
const nameRef = ref(null)
const emailRef = ref(null)
const consentRef = ref(null)
const closeBtnRef = ref(null)

const form = reactive({
  name: '',
  email: '',
  edition: 'general',
  quantity: '1',
  region: 'United States',
  note: '',
  consent: false,
})
const errors = reactive({ name: '', email: '', consent: '' })
const status = ref('idle') // 'idle' | 'sent'
const refCode = ref('')
const sentSummary = ref(null)

const GENERAL = 'Studio visit or general question'
const REGIONS = ['United States', 'Canada', 'United Kingdom', 'Europe', 'Asia-Pacific', 'Local pickup — Hudson']

const selected = computed(() => (form.edition === 'general' ? null : EDITION_BY_ID[form.edition]))
const selectedLabel = computed(() =>
  selected.value ? `SC–${selected.value.no} — ${selected.value.title}` : GENERAL
)

function resetForm() {
  form.name = ''
  form.email = ''
  form.edition = editionId.value && EDITION_BY_ID[editionId.value] ? editionId.value : 'general'
  form.quantity = '1'
  form.region = 'United States'
  form.note = ''
  form.consent = false
  errors.name = ''
  errors.email = ''
  errors.consent = ''
  status.value = 'idle'
  sentSummary.value = null
}

function validate() {
  errors.name = form.name.trim().length >= 2 ? '' : 'Tell us who the inquiry is from.'
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()) ? '' : 'Use an email we can reply to.'
  errors.consent = form.consent ? '' : 'Tick the box so we may reply to this inquiry.'
  return !errors.name && !errors.email && !errors.consent
}

function onSubmit() {
  playTick(0.6)
  if (!validate()) {
    nextTick(() => {
      if (errors.name && nameRef.value) nameRef.value.focus()
      else if (errors.email && emailRef.value) emailRef.value.focus()
      else if (errors.consent && consentRef.value) consentRef.value.focus()
    })
    return
  }
  const n = 1000 + Math.floor(Math.random() * 9000)
  refCode.value = `SC–26–${n}`
  sentSummary.value = {
    name: form.name.trim(),
    email: form.email.trim(),
    edition: selectedLabel.value,
    quantity: form.quantity,
    region: form.region,
  }
  status.value = 'sent'
  nextTick(() => {
    if (closeBtnRef.value) closeBtnRef.value.focus({ preventScroll: true })
  })
}

function sendAnother() {
  resetForm()
  nextTick(() => {
    if (nameRef.value) nameRef.value.focus({ preventScroll: true })
  })
}

function requestClose() {
  if (dialogRef.value && dialogRef.value.open) dialogRef.value.close()
}

function onDialogClick(e) {
  if (e.target === dialogRef.value) requestClose()
}

function onClosed() {
  document.body.classList.remove('no-scroll')
  closeInquiry()
}

watch(isOpen, (open) => {
  const dlg = dialogRef.value
  if (!dlg) return
  if (open) {
    resetForm()
    if (!dlg.open) {
      if (typeof dlg.showModal === 'function') dlg.showModal()
      else dlg.setAttribute('open', '')
    }
    document.body.classList.add('no-scroll')
    nextTick(() => {
      if (nameRef.value) nameRef.value.focus({ preventScroll: true })
    })
  } else {
    document.body.classList.remove('no-scroll')
    if (dlg.open) dlg.close()
  }
})

</script>

<template>
  <dialog
    ref="dialogRef"
    class="inq"
    aria-labelledby="inq-title"
    data-inquiry-dialog
    @click="onDialogClick"
    @close="onClosed"
  >
    <div class="inq-panel">
      <button type="button" class="inq-x" aria-label="Close inquiry" data-inq-close @click="requestClose">×</button>

      <template v-if="status === 'idle'">
        <p class="inq-kicker">Edition inquiry</p>
        <h2 id="inq-title" class="inq-title">Ask about a sheet or a bolt</h2>
        <p class="inq-lede">
          Tell us which edition you have in mind and where it is going. We reply within two working days.
        </p>

        <div v-if="selected" class="inq-pick" aria-live="polite">
          <span class="inq-pick-no">SC–{{ selected.no }}</span>
          <span class="inq-pick-title">{{ selected.title }}</span>
          <span class="inq-pick-meta">{{ selected.medium }} · {{ selected.sheet }} · ${{ selected.price }}</span>
        </div>

        <form class="inq-form" novalidate @submit.prevent="onSubmit">
          <div class="inq-row">
            <label class="inq-field">
              <span class="inq-lab">Your name</span>
              <input
                ref="nameRef"
                v-model="form.name"
                type="text"
                name="name"
                autocomplete="name"
                :aria-invalid="errors.name ? 'true' : 'false'"
                aria-describedby="inq-err-name"
                data-inq-name
              />
              <span v-if="errors.name" id="inq-err-name" class="inq-err" role="alert">{{ errors.name }}</span>
            </label>
            <label class="inq-field">
              <span class="inq-lab">Email</span>
              <input
                ref="emailRef"
                v-model="form.email"
                type="email"
                name="email"
                autocomplete="email"
                :aria-invalid="errors.email ? 'true' : 'false'"
                aria-describedby="inq-err-email"
                data-inq-email
              />
              <span v-if="errors.email" id="inq-err-email" class="inq-err" role="alert">{{ errors.email }}</span>
            </label>
          </div>

          <div class="inq-row">
            <label class="inq-field">
              <span class="inq-lab">Edition</span>
              <select v-model="form.edition" name="edition" data-inq-edition>
                <option value="general">{{ GENERAL }}</option>
                <option v-for="e in EDITIONS" :key="e.id" :value="e.id">
                  SC–{{ e.no }} — {{ e.title }} (${{ e.price }})
                </option>
              </select>
            </label>
            <label class="inq-field inq-field--sm">
              <span class="inq-lab">Quantity</span>
              <select v-model="form.quantity" name="quantity" data-inq-quantity>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
              </select>
            </label>
          </div>

          <label class="inq-field">
            <span class="inq-lab">Where it is going</span>
            <select v-model="form.region" name="region" data-inq-region>
              <option v-for="r in REGIONS" :key="r" :value="r">{{ r }}</option>
            </select>
          </label>

          <label class="inq-field">
            <span class="inq-lab">Anything we should know <em>(optional)</em></span>
            <textarea
              v-model="form.note"
              name="note"
              rows="3"
              placeholder="A framing question, a deadline, a wall to measure for."
              data-inq-note
            ></textarea>
          </label>

          <label class="inq-check">
            <input
              ref="consentRef"
              v-model="form.consent"
              type="checkbox"
              name="consent"
              :aria-invalid="errors.consent ? 'true' : 'false'"
              aria-describedby="inq-err-consent"
              data-inq-consent
            />
            <span>It is fine to email me back about this inquiry. Nothing else.</span>
          </label>
          <span v-if="errors.consent" id="inq-err-consent" class="inq-err inq-err--check" role="alert">{{ errors.consent }}</span>

          <div class="inq-actions">
            <button type="submit" class="btn btn--lime inq-submit" data-inq-submit>Send inquiry</button>
            <button type="button" class="btn btn--ghost" @click="requestClose">Cancel</button>
          </div>
          <p class="inq-fine">
            Sable &amp; Cloth is a template studio: this form validates and confirms in your browser, it does not send mail or store your details.
          </p>
        </form>
      </template>

      <template v-else>
        <p class="inq-kicker">Inquiry recorded</p>
        <h2 id="inq-title" class="inq-title">The shape of your request is set</h2>
        <div class="inq-done" role="status" aria-live="polite">
          <p class="inq-done-code" data-inq-ref>{{ refCode }}</p>
          <dl class="inq-sum">
            <div><dt>From</dt><dd>{{ sentSummary.name }} · {{ sentSummary.email }}</dd></div>
            <div><dt>Edition</dt><dd>{{ sentSummary.edition }}</dd></div>
            <div><dt>Quantity</dt><dd>{{ sentSummary.quantity }}</dd></div>
            <div><dt>Destination</dt><dd>{{ sentSummary.region }}</dd></div>
          </dl>
          <p class="inq-fine inq-fine--done">
            This is a demo studio — no email was sent and nothing left your browser. In a live studio this note would land at studio@sableandcloth.example with the reference above.
          </p>
        </div>
        <div class="inq-actions">
          <button ref="closeBtnRef" type="button" class="btn btn--lime" data-inq-done-close @click="requestClose">Close</button>
          <button type="button" class="btn btn--ghost" data-inq-again @click="sendAnother">Send another inquiry</button>
        </div>
      </template>
    </div>
  </dialog>
</template>
