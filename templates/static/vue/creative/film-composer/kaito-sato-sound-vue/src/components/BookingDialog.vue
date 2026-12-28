<script setup>
import { ref, reactive, computed, nextTick } from 'vue'
import { TIERS, ADDONS, BOOKING_TYPES, BOOKING_TIMELINES, BOOKING_BUDGETS, SITE } from '../data/content.js'

const dlgEl = ref(null)
const success = ref(null)
const submitAttempted = ref(false)
const context = reactive({ tierId: null, addonIds: [], sourceCue: '' })

const form = reactive({
  name: '',
  email: '',
  projectType: '',
  timeline: '',
  budget: '',
  brief: '',
  consent: false,
})

const errors = reactive({
  name: '',
  email: '',
  projectType: '',
  timeline: '',
  budget: '',
  brief: '',
  consent: '',
})

let returnFocus = null

const ERROR_FIELDS = ['name', 'email', 'projectType', 'timeline', 'budget', 'brief', 'consent']

const contextTier = computed(() => TIERS.find((t) => t.id === context.tierId) || null)
const contextAddons = computed(() => ADDONS.filter((a) => context.addonIds.includes(a.id)))
const contextTotal = computed(
  () => (contextTier.value?.price || 0) + contextAddons.value.reduce((s, a) => s + a.price, 0)
)
const hasContext = computed(
  () => !!contextTier.value || contextAddons.value.length > 0 || !!context.sourceCue
)

const errorCount = computed(() => ERROR_FIELDS.filter((f) => errors[f]).length)

function mapTierToType(tierId) {
  const map = { indie: 'Indie Film', commercial: 'Commercial', game: 'Game Audio' }
  return map[tierId] || ''
}

function clearErrors() {
  ERROR_FIELDS.forEach((f) => {
    errors[f] = ''
  })
  submitAttempted.value = false
}

function show(payload = {}) {
  clearErrors()
  success.value = null
  form.name = ''
  form.email = ''
  form.projectType = ''
  form.timeline = ''
  form.budget = ''
  form.brief = ''
  form.consent = false

  context.tierId = payload.tierId || null
  context.addonIds = Array.isArray(payload.addons) ? [...payload.addons] : []
  context.sourceCue = payload.sourceCue || ''
  const tier = TIERS.find((t) => t.id === context.tierId)
  form.projectType = payload.projectType || mapTierToType(payload.tierId) || ''
  if (payload.sourceCue) {
    form.brief = `Reference cue: ${payload.sourceCue}\n\n`
  }
  if (tier && tier.id === 'commercial' && !form.budget) {
    // leave budget for the sender to choose — just preselect the matching type
  }

  returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  nextTick(() => {
    const d = dlgEl.value
    if (!d) return
    if (!d.open) d.showModal()
    document.documentElement.classList.add('modal-open')
    const first = d.querySelector('[name="name"]')
    first?.focus()
  })
}

function close() {
  const d = dlgEl.value
  if (d?.open) d.close()
}

function onClose() {
  const anyOpen = !!document.querySelector('dialog[open]')
  if (!anyOpen) document.documentElement.classList.remove('modal-open')
  const el = returnFocus
  returnFocus = null
  nextTick(() => el?.focus?.())
}

function onBackdrop(e) {
  if (e.target === dlgEl.value) close()
}

function validate() {
  const e = {}
  if (form.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = 'Enter a valid email address.'
  if (!form.projectType) e.projectType = 'Choose a project type.'
  if (!form.timeline) e.timeline = 'Pick a timeline.'
  if (!form.budget) e.budget = 'Pick a budget range.'
  if (form.brief.trim().length < 12) e.brief = 'Tell me a little about the project (at least 12 characters).'
  if (!form.consent) e.consent = 'Please confirm you understand this is a demo form.'
  return e
}

function focusField(field) {
  const d = dlgEl.value
  if (!d) return
  const el = d.querySelector(`[name="${field}"]`)
  if (el) {
    el.focus()
    if (typeof el.scrollIntoView === 'function') el.scrollIntoView({ block: 'center', behavior: 'auto' })
  }
}

function onSubmit() {
  clearErrors()
  const e = validate()
  const keys = Object.keys(e)
  if (keys.length) {
    submitAttempted.value = true
    keys.forEach((k) => {
      errors[k] = e[k]
    })
    nextTick(() => focusField(ERROR_FIELDS.find((f) => errors[f])))
    return
  }
  const refNo = `KS-2026-${1000 + Math.floor(Math.random() * 9000)}`
  success.value = {
    ref: refNo,
    name: form.name.trim(),
    email: form.email.trim(),
    projectType: form.projectType,
    timeline: form.timeline,
    budget: form.budget,
    brief: form.brief.trim(),
    tier: contextTier.value ? contextTier.value.name : null,
    addons: contextAddons.value.map((a) => a.label),
    estimate: contextTier.value ? `$${contextTotal.value.toLocaleString('en-US')}` : null,
  }
  nextTick(() => {
    const heading = dlgEl.value?.querySelector('.booking-receipt__title')
    heading?.focus?.()
  })
}

function clearError(field) {
  if (errors[field]) errors[field] = ''
}

function editBrief() {
  success.value = null
  submitAttempted.value = false
  nextTick(() => focusField('name'))
}

defineExpose({ show, close })
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dlgEl"
      class="modal booking-dialog"
      aria-labelledby="booking-dialog-title"
      data-testid="booking-dialog"
      @click="onBackdrop"
      @close="onClose"
    >
      <div class="modal__inner booking-dialog__inner">
        <header class="modal__head">
          <div>
            <span class="eyebrow"><i class="eyebrow__no">06</i> BOOKING · SCORING BRIEF</span>
            <h2 id="booking-dialog-title" class="modal__title">Start a scoring brief</h2>
            <p class="modal__sub">
              Reply within two working days · {{ SITE.availability }} · {{ SITE.locations }}
            </p>
          </div>
          <button type="button" class="modal__close" aria-label="Close booking form" data-testid="booking-close" @click="close">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
          </button>
        </header>

        <div v-if="success" class="booking-receipt" data-testid="booking-receipt" aria-live="polite">
          <div class="booking-receipt__badge">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </div>
          <span class="eyebrow">DEMO RECEIPT</span>
          <h3 class="booking-receipt__title" tabindex="-1">Brief logged in the demo console</h3>
          <p class="booking-receipt__ref" data-testid="booking-ref">Reference · <strong>{{ success.ref }}</strong></p>
          <dl class="booking-receipt__rows">
            <div><dt>Name</dt><dd>{{ success.name }}</dd></div>
            <div><dt>Email</dt><dd>{{ success.email }}</dd></div>
            <div><dt>Project type</dt><dd>{{ success.projectType }}</dd></div>
            <div><dt>Timeline</dt><dd>{{ success.timeline }}</dd></div>
            <div><dt>Budget</dt><dd>{{ success.budget }}</dd></div>
            <div v-if="success.tier"><dt>Scope context</dt><dd>{{ success.tier }}<template v-if="success.addons.length"> + {{ success.addons.join(', ') }}</template> · from {{ success.estimate }}</dd></div>
            <div class="booking-receipt__brief"><dt>Brief</dt><dd>{{ success.brief }}</dd></div>
          </dl>
          <p class="booking-receipt__note">
            This is a fictional portfolio template: nothing was sent or stored. On a live studio
            site this receipt would be emailed to Kaito and your address would be used only to reply.
          </p>
          <div class="modal__foot">
            <button type="button" class="btn btn--ghost btn--sm" data-testid="booking-edit" @click="editBrief">Edit brief</button>
            <button type="button" class="btn btn--cyan btn--sm" data-testid="booking-done" @click="close">Done</button>
          </div>
        </div>

        <form v-else class="booking-form" novalidate data-testid="booking-form" @submit.prevent="onSubmit">
          <div v-if="hasContext" class="booking-context" data-testid="booking-context">
            <span class="booking-context__k">FROM YOUR ESTIMATE</span>
            <span v-if="contextTier" class="booking-context__chip">{{ contextTier.name }} · ${{ contextTier.price.toLocaleString('en-US') }}</span>
            <span v-for="a in contextAddons" :key="a.id" class="booking-context__chip booking-context__chip--add">+ {{ a.label }} · ${{ a.price.toLocaleString('en-US') }}</span>
            <strong v-if="contextTier" class="booking-context__total">from ${{ contextTotal.toLocaleString('en-US') }}</strong>
            <span v-if="context.sourceCue" class="booking-context__cue">Reference: {{ context.sourceCue }}</span>
          </div>

          <div v-if="submitAttempted && errorCount" class="booking-form__alert" role="alert" data-testid="booking-errors">
            Please fix {{ errorCount }} field{{ errorCount > 1 ? 's' : '' }} below.
          </div>

          <div class="form-grid">
            <div class="field" :class="{ 'has-error': errors.name }">
              <label for="bk-name">Your name</label>
              <input id="bk-name" name="name" type="text" autocomplete="name" placeholder="e.g. Mira Okafor" :aria-invalid="!!errors.name" :aria-describedby="errors.name ? 'bk-name-err' : undefined" v-model="form.name" data-testid="booking-name" @input="clearError('name')" />
              <p v-if="errors.name" id="bk-name-err" class="field__err" data-testid="err-name">{{ errors.name }}</p>
            </div>

            <div class="field" :class="{ 'has-error': errors.email }">
              <label for="bk-email">Email</label>
              <input id="bk-email" name="email" type="email" autocomplete="email" placeholder="you@studio.com" :aria-invalid="!!errors.email" :aria-describedby="errors.email ? 'bk-email-err' : undefined" v-model="form.email" data-testid="booking-email" @input="clearError('email')" />
              <p v-if="errors.email" id="bk-email-err" class="field__err" data-testid="err-email">{{ errors.email }}</p>
            </div>

            <div class="field" :class="{ 'has-error': errors.projectType }">
              <label for="bk-project">Project type</label>
              <select id="bk-project" name="projectType" :aria-invalid="!!errors.projectType" :aria-describedby="errors.projectType ? 'bk-project-err' : undefined" v-model="form.projectType" data-testid="booking-project" @change="clearError('projectType')">
                <option value="" disabled>Choose one…</option>
                <option v-for="t in BOOKING_TYPES" :key="t" :value="t">{{ t }}</option>
              </select>
              <p v-if="errors.projectType" id="bk-project-err" class="field__err" data-testid="err-projectType">{{ errors.projectType }}</p>
            </div>

            <div class="field" :class="{ 'has-error': errors.timeline }">
              <label for="bk-timeline">Timeline</label>
              <select id="bk-timeline" name="timeline" :aria-invalid="!!errors.timeline" :aria-describedby="errors.timeline ? 'bk-timeline-err' : undefined" v-model="form.timeline" data-testid="booking-timeline" @change="clearError('timeline')">
                <option value="" disabled>When do you need it?</option>
                <option v-for="t in BOOKING_TIMELINES" :key="t" :value="t">{{ t }}</option>
              </select>
              <p v-if="errors.timeline" id="bk-timeline-err" class="field__err" data-testid="err-timeline">{{ errors.timeline }}</p>
            </div>

            <div class="field field--full" :class="{ 'has-error': errors.budget }">
              <label for="bk-budget">Budget range</label>
              <select id="bk-budget" name="budget" :aria-invalid="!!errors.budget" :aria-describedby="errors.budget ? 'bk-budget-err' : undefined" v-model="form.budget" data-testid="booking-budget" @change="clearError('budget')">
                <option value="" disabled>Select a range (USD)</option>
                <option v-for="b in BOOKING_BUDGETS" :key="b" :value="b">{{ b }}</option>
              </select>
              <p v-if="errors.budget" id="bk-budget-err" class="field__err" data-testid="err-budget">{{ errors.budget }}</p>
            </div>

            <div class="field field--full" :class="{ 'has-error': errors.brief }">
              <label for="bk-brief">The brief</label>
              <textarea id="bk-brief" name="brief" rows="4" placeholder="Logline, rough-cut length, references, deadline — whatever you have." :aria-invalid="!!errors.brief" :aria-describedby="errors.brief ? 'bk-brief-err' : undefined" v-model="form.brief" data-testid="booking-brief" @input="clearError('brief')"></textarea>
              <div class="field__meta">
                <p v-if="errors.brief" id="bk-brief-err" class="field__err" data-testid="err-brief">{{ errors.brief }}</p>
                <span class="field__count">{{ form.brief.trim().length }} chars</span>
              </div>
            </div>
          </div>

          <label class="consent" :class="{ 'has-error': errors.consent }">
            <input type="checkbox" name="consent" v-model="form.consent" data-testid="booking-consent" @change="clearError('consent')" />
            <span class="consent__box" aria-hidden="true">
              <svg viewBox="0 0 16 16"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </span>
            <span class="consent__txt">I understand this is a fictional demo template — submitting validates locally and sends nothing.</span>
          </label>
          <p v-if="errors.consent" class="field__err" data-testid="err-consent">{{ errors.consent }}</p>

          <div class="modal__foot booking-form__foot">
            <p class="booking-form__note">Demo form · nothing is transmitted or stored.</p>
            <div class="booking-form__buttons">
              <button type="button" class="btn btn--ghost btn--sm" data-testid="booking-cancel" @click="close">Cancel</button>
              <button type="submit" class="btn btn--cyan btn--sm" data-testid="booking-submit">
                Send the brief
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </button>
            </div>
          </div>
        </form>
      </div>
    </dialog>
  </Teleport>
</template>
