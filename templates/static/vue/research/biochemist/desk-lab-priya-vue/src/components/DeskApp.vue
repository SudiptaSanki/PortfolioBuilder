<script setup>
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { DeskStage } from '../lib/stage.js';
import { fontsReady } from '../lib/util.js';
import { PERSON, SAMPLES } from '../data/lab.js';
import Chrome from './Chrome.vue';
import ScopeOverlay from './ScopeOverlay.vue';
import MethodsPanel from './MethodsPanel.vue';
import BinderSheet from './BinderSheet.vue';
import ContactPanel from './ContactPanel.vue';
import DossierDialog from './DossierDialog.vue';
import CvDialog from './CvDialog.vue';

const emit = defineEmits(['fail']);

const canvasRef = ref(null);
const binderHostRef = ref(null);
const stageRef = ref(null);

const state = reactive({
  view: 'desk',
  light: 'bright',
  sampleIndex: 0,
  hover: null,
  overlayReady: false,
  reduced: false,
  portrait: false,
  circle: null,
});
const ready = ref(false);
const dossierOpen = ref(false);
const dossierIndex = ref(0);
const cvOpen = ref(false);
const toast = ref(null);
const toastTimer = ref(null);
const coarse = ref(false);
const narrow = ref(false);
const short = ref(false);
let narrowMq = null;

const dialogOpen = computed(() => dossierOpen.value || cvOpen.value);
const current = computed(() => SAMPLES[state.sampleIndex] || SAMPLES[0]);

function showToast(msg) {
  toast.value = { msg, id: Date.now() };
  clearTimeout(toastTimer.value);
  toastTimer.value = setTimeout(() => { toast.value = null; }, 2600);
}

function openDossier(i) {
  const n = SAMPLES.length;
  dossierIndex.value = ((i % n) + n) % n;
  dossierOpen.value = true;
  if (stageRef.value) stageRef.value.setSample(dossierIndex.value);
}

function onDossierChange(i) {
  dossierIndex.value = i;
  if (stageRef.value) stageRef.value.setSample(i);
}

function onShortcut(key) {
  const st = stageRef.value;
  if (!st) return;
  if (key === 'slides') {
    openDossier(state.sampleIndex);
  } else if (key === 'methods') {
    st.go(state.view === 'methods' ? 'desk' : 'methods');
  } else if (key === 'binder') {
    st.go(state.view === 'binder' ? 'desk' : 'binder');
  } else if (key === 'contact') {
    st.go(state.view === 'contact' ? 'desk' : 'contact');
  } else if (key === 'uv') {
    st.toggleLight();
  }
}

function onBack() {
  if (stageRef.value) stageRef.value.back();
}

function onWell(i) {
  if (stageRef.value) stageRef.value.setPlateFocus(i);
}

function onScopeStep(dir) {
  if (stageRef.value) stageRef.value.stepSample(dir);
}

watch(
  () => state.view,
  (v) => {
    if (v !== 'methods' && stageRef.value) stageRef.value.setPlateFocus(null);
  },
);

function computeNarrow() {
  narrow.value = (narrowMq && narrowMq.matches) || window.innerWidth / window.innerHeight < 0.82;
  short.value = window.innerHeight < 470;
}

onMounted(async () => {
  coarse.value = window.matchMedia('(pointer: coarse)').matches;
  narrowMq = window.matchMedia('(max-width: 760px)');
  narrowMq.addEventListener('change', computeNarrow);
  window.addEventListener('resize', computeNarrow);
  computeNarrow();

  try {
    await fontsReady();
    const stage = new DeskStage(canvasRef.value, { onChange: (snap) => Object.assign(state, snap) });
    stage.onOpenDossier = (i) => openDossier(i);
    stage.onToast = (msg) => showToast(msg);
    stageRef.value = stage;
    await stage.init();
    if (!stageRef.value) {
      stage.dispose();
      return;
    }
    stage.attachOverlay(binderHostRef.value);
    stage.emit(true);
    window.__desk = {
      stage,
      get: () => stage.debug(),
      slide: (i) => stage.screenOfSlide(i),
      microscope: () => stage.screenOfMicroscope(),
      uv: () => stage.screenOfUv(),
      plate: () => stage.screenOfPlate(),
      well: (i) => stage.screenOfWell(i),
      binder: () => stage.screenOfBinder(),
      badge: () => stage.screenOfBadge(),
      scopeCircle: () => stage.scopeCircle(),
      openDossier,
      closeDossier: () => { dossierOpen.value = false; },
      go: (v) => stage.go(v),
      toggleLight: () => stage.toggleLight(),
      setSample: (i) => stage.setSample(i),
      setPlateFocus: (i) => stage.setPlateFocus(i),
    };
    ready.value = true;
  } catch (err) {
    console.warn('Bench stage unavailable — showing the text fallback:', err && err.message ? err.message : err);
    emit('fail');
  }
});

onBeforeUnmount(() => {
  clearTimeout(toastTimer.value);
  if (narrowMq) narrowMq.removeEventListener('change', computeNarrow);
  window.removeEventListener('resize', computeNarrow);
  const st = stageRef.value;
  stageRef.value = null;
  if (st) st.dispose();
});
</script>

<template>
  <div class="desk-app" :data-ready="ready ? '1' : '0'" :data-view="state.view" :data-light="state.light">
    <canvas
      ref="canvasRef"
      class="desk-canvas"
      role="img"
      aria-label="Interactive top-down 3D lab bench with a binocular fluorescence microscope and glowing specimen stage, a rack of six glass slides, a pipette stand and 96-well plate, a hardcover protocol binder and a laminated lab badge. A text version follows for screen readers."
    />

    <div class="uv-vignette" :class="{ 'is-on': state.light === 'uv' }" aria-hidden="true" />

    <!-- binder spread projected over the open protocol binder -->
    <div
      ref="binderHostRef"
      class="binder-host"
      :class="{ 'is-on': state.view === 'binder' && state.overlayReady }"
      :inert="!(state.view === 'binder' && state.overlayReady) || undefined"
    >
      <BinderSheet v-if="ready" @cv="cvOpen = true" />
    </div>

    <ScopeOverlay
      v-if="ready && state.view === 'scope'"
      :sample="current"
      :index="state.sampleIndex"
      :total="SAMPLES.length"
      :circle="state.circle"
      :light="state.light"
      :coarse="coarse"
      @prev="onScopeStep(-1)"
      @next="onScopeStep(1)"
      @dossier="openDossier(state.sampleIndex)"
    />

    <MethodsPanel v-if="ready && state.view === 'methods'" @close="onBack" @well="onWell" />
    <ContactPanel v-if="ready && state.view === 'contact'" @close="onBack" @cv="cvOpen = true" @toast="showToast" />

    <Chrome
      :state="state"
      :coarse="coarse"
      :narrow="narrow || short"
      :dialog-open="dialogOpen"
      :toast="toast"
      @shortcut="onShortcut"
      @back="onBack"
    />

    <DossierDialog :open="dossierOpen" :index="dossierIndex" :light="state.light" @close="dossierOpen = false" @change="onDossierChange" />
    <CvDialog :open="cvOpen" @close="cvOpen = false" />

    <!-- semantic outline for assistive tech; the full styled fallback renders when WebGL is off -->
    <div class="sr-only" data-sr-summary>
      <h1>{{ PERSON.name }} — {{ PERSON.role }}</h1>
      <p>{{ PERSON.shortBio }}</p>
      <p>{{ PERSON.studio }} · {{ PERSON.email }}</p>
      <h2>Six slides on the bench</h2>
      <ul>
        <li v-for="s in SAMPLES" :key="s.id">
          {{ s.n }} — {{ s.title }}. {{ s.cell }}, {{ s.marker }}, {{ s.objective }}, field {{ s.field }}. Study: {{ s.study }} ({{ s.journal }}, {{ s.year }}, doi:{{ s.doi }} placeholder). {{ s.finding }}
        </li>
      </ul>
      <p>Use the Slides, Methods, Binder and Contact buttons to open each panel, the UV button (or the U key) to cross-fade between Brightfield and UV fluorescence, arrow keys or the mouse wheel over the slide rack to change sample, and the microscope to look down the eyepiece.</p>
    </div>
  </div>
</template>
