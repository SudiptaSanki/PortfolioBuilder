<script setup>
import { ref, watch, nextTick } from 'vue';
import { X, Printer } from 'lucide-vue-next';
import { CV, PERSON } from '../data/lab.js';

const props = defineProps({
  open: { type: Boolean, default: false },
});
const emit = defineEmits(['close']);

const dlg = ref(null);

watch(
  () => props.open,
  async (v) => {
    await nextTick();
    if (!dlg.value) return;
    if (v && !dlg.value.open) {
      dlg.value.showModal();
      dlg.value.querySelector('.cv-close')?.focus();
    } else if (!v && dlg.value.open) {
      dlg.value.close();
    }
  },
);

function close() {
  if (dlg.value && dlg.value.open) dlg.value.close();
  else emit('close');
}
function onBackdrop(e) {
  if (e.target === dlg.value) close();
}
function doPrint() {
  try { window.print(); } catch (e) { /* noop */ }
}
</script>

<template>
  <dialog ref="dlg" class="cv-dialog" aria-labelledby="cv-title" data-cv-dialog @close="emit('close')" @click="onBackdrop">
    <article v-if="open" class="cv-sheet">
      <header class="cv-head">
        <div>
          <h2 id="cv-title" class="cv-name">{{ CV.headline }}</h2>
          <p class="cv-sub">{{ CV.sub }}</p>
          <p class="cv-contact">{{ CV.contact }}</p>
        </div>
        <div class="cv-tools">
          <button type="button" class="cv-print" data-cv-print @click="doPrint">
            <Printer :size="15" :stroke-width="1.9" aria-hidden="true" />
            Print
          </button>
          <button type="button" class="cv-close" aria-label="Close academic CV" data-cv-close @click="close">
            <X :size="18" :stroke-width="2" aria-hidden="true" />
          </button>
        </div>
      </header>

      <section class="cv-section">
        <h3 class="cv-label">at a glance</h3>
        <dl class="cv-rows">
          <div v-for="r in CV.rows" :key="r[0]">
            <dt>{{ r[0] }}</dt>
            <dd>{{ r[1] }}</dd>
          </div>
        </dl>
      </section>

      <div class="cv-cols">
        <section class="cv-section">
          <h3 class="cv-label">appointments</h3>
          <ol class="cv-timeline">
            <li v-for="a in CV.appointments" :key="a[1]">
              <span class="cv-when">{{ a[0] }}</span>
              <span class="cv-what">{{ a[1] }}</span>
            </li>
          </ol>
          <h3 class="cv-label cv-label--second">education</h3>
          <ol class="cv-timeline">
            <li v-for="e in CV.education" :key="e[1]">
              <span class="cv-when">{{ e[0] }}</span>
              <span class="cv-what">{{ e[1] }}</span>
            </li>
          </ol>
        </section>
        <section class="cv-section">
          <h3 class="cv-label">honours &amp; grants</h3>
          <ul class="cv-list">
            <li v-for="h in CV.honours" :key="h">{{ h }}</li>
          </ul>
          <h3 class="cv-label cv-label--second">teaching &amp; mentoring</h3>
          <ul class="cv-list">
            <li v-for="t in CV.teaching" :key="t">{{ t }}</li>
          </ul>
        </section>
      </div>

      <section class="cv-section">
        <h3 class="cv-label">selected publications</h3>
        <ul class="cv-list cv-list--pubs">
          <li v-for="p in CV.publications" :key="p">{{ p }}</li>
        </ul>
      </section>

      <section class="cv-section">
        <h3 class="cv-label">service &amp; open code</h3>
        <ul class="cv-list">
          <li v-for="s in CV.service" :key="s">{{ s }}</li>
        </ul>
      </section>

      <footer class="cv-foot">
        <span>{{ PERSON.name }} — academic CV</span>
        <span>{{ PERSON.email }}</span>
      </footer>
    </article>
  </dialog>
</template>
