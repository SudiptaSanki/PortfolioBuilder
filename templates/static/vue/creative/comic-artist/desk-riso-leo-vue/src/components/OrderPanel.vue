<script setup>
import { reactive, ref, computed, nextTick } from 'vue';
import { X, Copy, Check, FileText, ArrowUpRight, RotateCcw } from 'lucide-vue-next';
import { PERSON, TOPICS, COMMISSIONS, WHOLESALE, PRINTSHOP, ORDER_META } from '../data/riso.js';
import { copyText } from '../lib/util.js';

const emit = defineEmits(['close', 'price', 'toast']);

const tab = ref('commissions');
const TABS = [
  { key: 'commissions', label: 'Commissions' },
  { key: 'wholesale', label: 'Wholesale' },
  { key: 'printshop', label: 'Print shop' },
];

const form = reactive({ name: '', email: '', topic: '', budget: '', message: '' });
const errors = reactive({ name: '', email: '', topic: '', message: '' });
const receipt = ref(null);
const copied = ref(false);
const receiptEl = ref(null);
const copiedTimer = ref(null);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate() {
  errors.name = form.name.trim().length >= 2 ? '' : 'Please add your name.';
  errors.email = EMAIL_RE.test(form.email.trim()) ? '' : 'A valid email, so the studio can reply.';
  errors.topic = form.topic ? '' : 'Choose what the slip is for.';
  errors.message = form.message.trim().length >= 12 ? '' : 'A line or two about the idea helps.';
  return !errors.name && !errors.email && !errors.topic && !errors.message;
}

function makeRef(name, email, topic) {
  const s = `${name}|${email}|${topic}|${Date.now()}|${Math.random()}`;
  let h = 5381;
  for (let i = 0; i < s.length; i += 1) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return `${PERSON.refPrefix}${1000 + (h % 9000)}`;
}

function slipText(r) {
  const lines = [
    `Order reference: ${r.id}`,
    `Name: ${r.name}`,
    `Email: ${r.email}`,
    `For: ${r.topic}`,
    r.budget ? `Budget / quantity: ${r.budget}` : null,
    '',
    r.message,
    '',
    '— sent from the studio desk of Leo Vance, Vance Press',
  ].filter((l) => l !== null);
  return lines.join('\n');
}

const mailtoHref = computed(() => {
  if (!receipt.value) return '#';
  const subject = `Print-shop slip ${receipt.value.id} — ${receipt.value.topic}`;
  return `mailto:${PERSON.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(slipText(receipt.value))}`;
});

async function onSubmit() {
  if (!validate()) {
    const first = errors.name ? 'f-name' : errors.email ? 'f-email' : errors.topic ? 'f-topic' : 'f-message';
    const el = document.getElementById(first);
    if (el) el.focus();
    return;
  }
  receipt.value = {
    id: makeRef(form.name.trim(), form.email.trim(), form.topic),
    name: form.name.trim(),
    email: form.email.trim(),
    topic: form.topic,
    budget: form.budget.trim(),
    message: form.message.trim(),
  };
  await nextTick();
  if (receiptEl.value) receiptEl.value.focus({ preventScroll: false });
}

function reset() {
  receipt.value = null;
  form.name = '';
  form.email = '';
  form.topic = '';
  form.budget = '';
  form.message = '';
  Object.keys(errors).forEach((k) => { errors[k] = ''; });
}

async function onCopyEmail() {
  const ok = await copyText(PERSON.email);
  copied.value = ok;
  clearTimeout(copiedTimer.value);
  copiedTimer.value = setTimeout(() => { copied.value = false; }, 2200);
  emit('toast', ok ? `Copied ${PERSON.email}` : `Copy blocked — it is ${PERSON.email}`);
}

async function onCopySlip() {
  if (!receipt.value) return;
  const ok = await copyText(slipText(receipt.value));
  emit('toast', ok ? `Copied order slip ${receipt.value.id}` : 'Copy blocked in this browser');
}
</script>

<template>
  <aside class="panel order-panel" role="region" aria-label="Commissions and print shop" data-panel="order">
    <button type="button" class="panel-close panel-close--ink" aria-label="Close commissions and print shop" data-panel-close @click="emit('close')">
      <X :size="18" :stroke-width="2" aria-hidden="true" />
    </button>

    <template v-if="!receipt">
      <header class="panel-head">
        <p class="panel-meta panel-meta--ink">Commissions &amp; print shop · 2027</p>
        <h2 class="panel-title panel-title--ink">{{ ORDER_META.headline }}</h2>
        <p class="panel-lede panel-lede--ink">{{ ORDER_META.lede }}</p>
      </header>

      <div class="panel-scroll panel-scroll--ink">
        <div class="c-tabs" role="tablist" aria-label="What the studio offers">
          <button
            v-for="t in TABS"
            :key="t.key"
            type="button"
            role="tab"
            class="c-tab"
            :class="{ 'is-on': tab === t.key }"
            :aria-selected="tab === t.key"
            :data-ctab="t.key"
            @click="tab = t.key"
          >
            {{ t.label }}
          </button>
        </div>

        <div v-if="tab === 'commissions'" class="c-pane" role="tabpanel" aria-label="Commissions" data-cpane="commissions">
          <ul class="c-list">
            <li v-for="c in COMMISSIONS" :key="c.title" class="c-item">
              <div class="c-item-top">
                <h3 class="c-item-title">{{ c.title }}</h3>
                <span class="c-chip">{{ c.from }}</span>
              </div>
              <p class="c-item-text">{{ c.detail }}</p>
            </li>
          </ul>
        </div>
        <div v-else-if="tab === 'wholesale'" class="c-pane" role="tabpanel" aria-label="Wholesale and stockists" data-cpane="wholesale">
          <ul class="c-list">
            <li v-for="w in WHOLESALE" :key="w.title" class="c-item">
              <div class="c-item-top">
                <h3 class="c-item-title">{{ w.title }}</h3>
                <span class="c-chip">{{ w.chip }}</span>
              </div>
              <p class="c-item-text">{{ w.detail }}</p>
            </li>
          </ul>
          <p class="c-note">Wholesale boxes leave the studio on Thursdays. Mention your shop and city in the slip and a stockist sheet comes back.</p>
        </div>
        <div v-else class="c-pane" role="tabpanel" aria-label="Print shop" data-cpane="printshop">
          <ul class="c-list">
            <li v-for="p in PRINTSHOP" :key="p.title" class="c-item">
              <div class="c-item-top">
                <h3 class="c-item-title">{{ p.title }}</h3>
                <span class="c-chip">{{ p.chip }}</span>
              </div>
              <p class="c-item-text">{{ p.detail }}</p>
            </li>
          </ul>
          <p class="c-note">All prices are in USD and hold through 2027. Every print is hand-pulled, signed and numbered.</p>
        </div>

        <div class="c-actions">
          <button type="button" class="ink-btn" data-copy-email @click="onCopyEmail">
            <component :is="copied ? Check : Copy" :size="15" :stroke-width="2" aria-hidden="true" />
            {{ copied ? 'Copied' : 'Copy email' }}
          </button>
          <button type="button" class="ink-btn" data-open-price @click="emit('price')">
            <FileText :size="15" :stroke-width="1.9" aria-hidden="true" />
            Edition price list
          </button>
        </div>
        <p class="c-email">{{ PERSON.email }}</p>

        <form class="slip-form" novalidate data-order-form @submit.prevent="onSubmit">
          <h3 class="form-title">Stamp a slip for Leo</h3>

          <div class="field">
            <label for="f-name">Name</label>
            <input
              id="f-name"
              v-model="form.name"
              type="text"
              name="name"
              autocomplete="name"
              placeholder="Who is writing"
              :aria-invalid="!!errors.name"
              :aria-describedby="errors.name ? 'e-name' : undefined"
              @input="errors.name = ''"
            />
            <p id="e-name" class="field-err" :class="{ 'is-on': !!errors.name }" role="alert" data-err="name">{{ errors.name }}</p>
          </div>

          <div class="field">
            <label for="f-email">Email</label>
            <input
              id="f-email"
              v-model="form.email"
              type="email"
              name="email"
              autocomplete="email"
              placeholder="you@studio.example"
              :aria-invalid="!!errors.email"
              :aria-describedby="errors.email ? 'e-email' : undefined"
              @input="errors.email = ''"
            />
            <p id="e-email" class="field-err" :class="{ 'is-on': !!errors.email }" role="alert" data-err="email">{{ errors.email }}</p>
          </div>

          <div class="field-row">
            <div class="field">
              <label for="f-topic">What is it for?</label>
              <select
                id="f-topic"
                v-model="form.topic"
                name="topic"
                :aria-invalid="!!errors.topic"
                :aria-describedby="errors.topic ? 'e-topic' : undefined"
                @change="errors.topic = ''"
              >
                <option value="" disabled>Choose one</option>
                <option v-for="t in TOPICS" :key="t" :value="t">{{ t }}</option>
              </select>
              <p id="e-topic" class="field-err" :class="{ 'is-on': !!errors.topic }" role="alert" data-err="topic">{{ errors.topic }}</p>
            </div>
            <div class="field">
              <label for="f-budget">Budget or quantity</label>
              <input id="f-budget" v-model="form.budget" type="text" name="budget" placeholder="Optional" />
            </div>
          </div>

          <div class="field">
            <label for="f-message">Message</label>
            <textarea
              id="f-message"
              v-model="form.message"
              name="message"
              rows="3"
              placeholder="The idea, the dates, the colours — whatever matters most."
              :aria-invalid="!!errors.message"
              :aria-describedby="errors.message ? 'e-message' : undefined"
              @input="errors.message = ''"
            />
            <p id="e-message" class="field-err" :class="{ 'is-on': !!errors.message }" role="alert" data-err="message">{{ errors.message }}</p>
          </div>

          <button type="submit" class="submit-btn" data-submit>Stamp the slip</button>
          <p class="form-legal">Nothing is sent from this desk — you get an LV-26 reference and an email draft to send yourself.</p>
        </form>
      </div>
    </template>

    <div v-else ref="receiptEl" class="receipt" tabindex="-1" role="status" aria-live="polite" data-receipt>
      <p class="panel-meta panel-meta--ink">Order reference</p>
      <p class="receipt-id" data-receipt-id>{{ receipt.id }}</p>
      <h2 class="panel-title panel-title--ink receipt-title">Slip stamped</h2>
      <p class="panel-lede panel-lede--ink">Write the reference down, or open the email draft — everything below is already in it.</p>
      <dl class="receipt-list">
        <div><dt>Name</dt><dd>{{ receipt.name }}</dd></div>
        <div><dt>Email</dt><dd>{{ receipt.email }}</dd></div>
        <div><dt>For</dt><dd>{{ receipt.topic }}</dd></div>
        <div v-if="receipt.budget"><dt>Budget / qty</dt><dd>{{ receipt.budget }}</dd></div>
        <div><dt>Message</dt><dd>{{ receipt.message }}</dd></div>
      </dl>
      <div class="receipt-actions">
        <a class="submit-btn submit-btn--link" :href="mailtoHref" data-mailto>
          Open email draft
          <ArrowUpRight :size="16" :stroke-width="2.1" aria-hidden="true" />
        </a>
        <button type="button" class="ink-btn" data-copy-slip @click="onCopySlip">
          <Copy :size="15" :stroke-width="1.9" aria-hidden="true" />
          Copy slip
        </button>
        <button type="button" class="ink-btn" data-write-another @click="reset">
          <RotateCcw :size="15" :stroke-width="1.9" aria-hidden="true" />
          Write another
        </button>
      </div>
    </div>
  </aside>
</template>
