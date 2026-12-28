<script setup>
import { reactive, ref, computed, nextTick } from 'vue';
import { X, Copy, Check, FileText, ArrowUpRight, RotateCcw } from 'lucide-vue-next';
import { PERSON, TOPICS, COLLAB, SPEAK, JOIN } from '../data/lab.js';
import { copyText } from '../lib/util.js';

const emit = defineEmits(['close', 'cv', 'toast']);

const tab = ref('collab');
const TABS = [
  { key: 'collab', label: 'Collaborate' },
  { key: 'speak', label: 'Speak' },
  { key: 'join', label: 'Join lab' },
];

const form = reactive({ name: '', email: '', topic: '', institution: '', message: '' });
const errors = reactive({ name: '', email: '', topic: '', message: '' });
const receipt = ref(null);
const copied = ref(false);
const receiptEl = ref(null);
const copiedTimer = ref(null);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate() {
  errors.name = form.name.trim().length >= 2 ? '' : 'Please add your name.';
  errors.email = EMAIL_RE.test(form.email.trim()) ? '' : 'A valid email, so the lab can reply.';
  errors.topic = form.topic ? '' : 'Choose what this is about.';
  errors.message = form.message.trim().length >= 12 ? '' : 'A line or two about the idea helps.';
  return !errors.name && !errors.email && !errors.topic && !errors.message;
}

function makeRef(name, email, topic) {
  const s = `${name}|${email}|${topic}|${Date.now()}`;
  let h = 5381;
  for (let i = 0; i < s.length; i += 1) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return `${PERSON.refPrefix}${1000 + (h % 9000)}`;
}

function briefText(r) {
  const lines = [
    `Enquiry reference: ${r.id}`,
    `Name: ${r.name}`,
    `Email: ${r.email}`,
    `Topic: ${r.topic}`,
    r.institution ? `Group / institution: ${r.institution}` : null,
    '',
    r.message,
    '',
    '— sent from the lab bench of Dr. Priya Nair',
  ].filter((l) => l !== null);
  return lines.join('\n');
}

const mailtoHref = computed(() => {
  if (!receipt.value) return '#';
  const subject = `Lab enquiry ${receipt.value.id} — ${receipt.value.topic}`;
  return `mailto:${PERSON.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(briefText(receipt.value))}`;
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
    institution: form.institution.trim(),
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
  form.institution = '';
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

async function onCopyBrief() {
  if (!receipt.value) return;
  const ok = await copyText(briefText(receipt.value));
  emit('toast', ok ? `Copied enquiry ${receipt.value.id}` : 'Copy blocked in this browser');
}
</script>

<template>
  <aside class="panel contact-panel" role="region" aria-label="Collaborate, speak or join the lab" data-panel="contact">
    <button type="button" class="panel-close panel-close--ink" aria-label="Close contact panel" data-panel-close @click="emit('close')">
      <X :size="18" :stroke-width="2" aria-hidden="true" />
    </button>

    <template v-if="!receipt">
      <header class="panel-head">
        <p class="panel-meta panel-meta--ink">Contact · 2026 intake</p>
        <h2 class="panel-title panel-title--ink">Work with the lab</h2>
        <p class="panel-lede panel-lede--ink">{{ PERSON.availability }} Replies within two working days.</p>
      </header>

      <div class="panel-scroll panel-scroll--ink">
        <div class="c-tabs" role="tablist" aria-label="Ways to work with the lab">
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

        <div v-if="tab === 'collab'" class="c-pane" role="tabpanel" aria-label="Collaborate" data-cpane="collab">
          <ul class="c-list">
            <li v-for="c in COLLAB" :key="c.title" class="c-item">
              <h3 class="c-item-title">{{ c.title }}</h3>
              <p class="c-item-text">{{ c.detail }}</p>
            </li>
          </ul>
        </div>
        <div v-else-if="tab === 'speak'" class="c-pane" role="tabpanel" aria-label="Speak" data-cpane="speak">
          <ul class="c-list">
            <li v-for="s in SPEAK" :key="s.title" class="c-item">
              <h3 class="c-item-title">{{ s.title }}</h3>
              <p class="c-item-text">{{ s.detail }}</p>
            </li>
          </ul>
          <p class="c-note">Send the date, audience and whether travel is expected — remote talks are welcome.</p>
        </div>
        <div v-else class="c-pane" role="tabpanel" aria-label="Join the lab" data-cpane="join">
          <ul class="c-list">
            <li v-for="j in JOIN" :key="j.title" class="c-item c-item--join">
              <div class="c-item-top">
                <h3 class="c-item-title">{{ j.title }}</h3>
                <span class="c-chip">{{ j.status }}</span>
              </div>
              <p class="c-item-text">{{ j.detail }}</p>
            </li>
          </ul>
          <p class="c-note">Applications come through the Institute portal; mention the reference you receive here in your cover note.</p>
        </div>

        <div class="c-actions">
          <button type="button" class="ink-btn" data-copy-email @click="onCopyEmail">
            <component :is="copied ? Check : Copy" :size="15" :stroke-width="2" aria-hidden="true" />
            {{ copied ? 'Copied' : 'Copy email' }}
          </button>
          <button type="button" class="ink-btn" data-open-cv @click="emit('cv')">
            <FileText :size="15" :stroke-width="1.9" aria-hidden="true" />
            Academic CV
          </button>
        </div>
        <p class="c-email">{{ PERSON.email }}</p>

        <form class="booking-form" novalidate data-contact-form @submit.prevent="onSubmit">
          <h3 class="form-title">Write to Priya</h3>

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
              placeholder="you@lab.example"
              :aria-invalid="!!errors.email"
              :aria-describedby="errors.email ? 'e-email' : undefined"
              @input="errors.email = ''"
            />
            <p id="e-email" class="field-err" :class="{ 'is-on': !!errors.email }" role="alert" data-err="email">{{ errors.email }}</p>
          </div>

          <div class="field-row">
            <div class="field">
              <label for="f-topic">Topic</label>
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
              <label for="f-inst">Group / institution</label>
              <input id="f-inst" v-model="form.institution" type="text" name="institution" placeholder="Optional" />
            </div>
          </div>

          <div class="field">
            <label for="f-message">Message</label>
            <textarea
              id="f-message"
              v-model="form.message"
              name="message"
              rows="3"
              placeholder="The question, the sample, the dates — whatever matters most."
              :aria-invalid="!!errors.message"
              :aria-describedby="errors.message ? 'e-message' : undefined"
              @input="errors.message = ''"
            />
            <p id="e-message" class="field-err" :class="{ 'is-on': !!errors.message }" role="alert" data-err="message">{{ errors.message }}</p>
          </div>

          <button type="submit" class="submit-btn" data-submit>Finish the note</button>
          <p class="form-legal">Nothing is sent from this bench — you get a reference and an email draft to send yourself.</p>
        </form>
      </div>
    </template>

    <div v-else ref="receiptEl" class="receipt" tabindex="-1" role="status" aria-live="polite" data-receipt>
      <p class="panel-meta panel-meta--ink">Enquiry reference</p>
      <p class="receipt-id" data-receipt-id>{{ receipt.id }}</p>
      <h2 class="panel-title panel-title--ink receipt-title">Saved to the bench</h2>
      <p class="panel-lede panel-lede--ink">Write it down, or open the email draft — everything below is already in it.</p>
      <dl class="receipt-list">
        <div><dt>Name</dt><dd>{{ receipt.name }}</dd></div>
        <div><dt>Email</dt><dd>{{ receipt.email }}</dd></div>
        <div><dt>Topic</dt><dd>{{ receipt.topic }}</dd></div>
        <div v-if="receipt.institution"><dt>Group</dt><dd>{{ receipt.institution }}</dd></div>
        <div><dt>Message</dt><dd>{{ receipt.message }}</dd></div>
      </dl>
      <div class="receipt-actions">
        <a class="submit-btn submit-btn--link" :href="mailtoHref" data-mailto>
          Open email draft
          <ArrowUpRight :size="16" :stroke-width="2.1" aria-hidden="true" />
        </a>
        <button type="button" class="ink-btn" data-copy-brief @click="onCopyBrief">
          <Copy :size="15" :stroke-width="1.9" aria-hidden="true" />
          Copy note
        </button>
        <button type="button" class="ink-btn" data-write-another @click="reset">
          <RotateCcw :size="15" :stroke-width="1.9" aria-hidden="true" />
          Write another
        </button>
      </div>
    </div>
  </aside>
</template>
