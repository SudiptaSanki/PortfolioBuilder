<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue';
import { DeskStage } from '../lib/stage.js';
import { fontsReady } from '../lib/util.js';
import { PERSON, SLIDES } from '../data/portfolio.js';
import Chrome from './Chrome.vue';
import GearPanel from './GearPanel.vue';
import PressSheet from './PressSheet.vue';
import BookingPanel from './BookingPanel.vue';
import SlideDialog from './SlideDialog.vue';
import TearsheetDialog from './TearsheetDialog.vue';

const emit = defineEmits(['fail']);

const canvasRef = ref(null);
const pressHostRef = ref(null);
const flashRef = ref(null);
const stageRef = ref(null);

const state = reactive({
  view: 'desk',
  light: 'on',
  slideIndex: 0,
  hover: null,
  overlayReady: false,
  reduced: false,
  portrait: false,
});
const ready = ref(false);
const sheetOpen = ref(false);
const sheetIndex = ref(0);
const tearsheetOpen = ref(false);
const toast = ref(null);
const toastTimer = ref(null);
const coarse = ref(false);
const narrow = ref(false);
const short = ref(false);
let narrowMq = null;
let narrowMqWide = null;

const dialogOpen = computed(() => sheetOpen.value || tearsheetOpen.value);

function showToast(msg) {
  toast.value = { msg, id: Date.now() };
  clearTimeout(toastTimer.value);
  toastTimer.value = setTimeout(() => { toast.value = null; }, 2600);
}

function openSheet(i) {
  sheetIndex.value = ((i % SLIDES.length) + SLIDES.length) % SLIDES.length;
  sheetOpen.value = true;
  if (stageRef.value) stageRef.value.focusSlide(sheetIndex.value);
}

function onSheetChange(i) {
  sheetIndex.value = i;
  if (stageRef.value) stageRef.value.focusSlide(i);
}

function onSheetClose() {
  sheetOpen.value = false;
}

function onShortcut(key) {
  const st = stageRef.value;
  if (!st) return;
  if (key === 'slides') {
    openSheet(state.slideIndex);
  } else if (key === 'gear') {
    st.go(state.view === 'camera' ? 'desk' : 'camera');
  } else if (key === 'press') {
    st.go(state.view === 'press' ? 'desk' : 'press');
  } else if (key === 'book') {
    st.go(state.view === 'booking' ? 'desk' : 'booking');
  }
}

function onBack() {
  if (stageRef.value) stageRef.value.back();
}

function onLight() {
  if (stageRef.value) stageRef.value.toggleLight();
}

function handleShutter(kind) {
  const el = flashRef.value;
  if (el && typeof el.animate === 'function') {
    const ms = state.reduced ? 140 : 440;
    const peak = state.reduced ? 0.5 : 0.86;
    try {
      el.animate(
        [
          { opacity: 0 },
          { opacity: peak, offset: 0.12 },
          { opacity: peak * 0.45, offset: 0.3 },
          { opacity: 0 },
        ],
        { duration: ms, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      );
    } catch (e) {
      /* noop */
    }
  }
  showToast(kind === 'enter' ? 'Shutter fired · 1/125 s · f/5.6' : 'Shutter fired again · 1/125 s');
}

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
    stage.onOpenSlide = (i) => openSheet(i);
    stage.onShutter = (kind) => handleShutter(kind);
    stage.onToast = (msg) => showToast(msg);
    stageRef.value = stage;
    await stage.init();
    if (!stageRef.value) {
      stage.dispose();
      return;
    }
    stage.attachOverlay(pressHostRef.value);
    stage.emit(true);
    window.__desk = {
      stage,
      get: () => stage.debug(),
      slide: (i) => stage.screenOfSlide(i),
      power: () => stage.screenOfPower(),
      camera: () => stage.screenOfCamera(),
      book: () => stage.screenOfBook(),
      bookings: () => stage.screenOfBookings(),
      openSheet,
      closeSheet: () => { sheetOpen.value = false; },
      go: (v) => stage.go(v),
      toggleLight: () => stage.toggleLight(),
    };
    ready.value = true;
  } catch (err) {
    console.warn('Desk stage unavailable — showing the text fallback:', err && err.message ? err.message : err);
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
      aria-label="Interactive top-down 3D desk with a glowing slide light table, a brass loupe, a silver rangefinder camera, a leather contact-sheet book and film canisters with a red grease pencil. A text version follows for screen readers."
    />

    <div class="safelight-vignette" :class="{ 'is-on': state.light === 'safe' }" aria-hidden="true" />
    <div ref="flashRef" class="shutter-flash" aria-hidden="true" />

    <!-- Press spread projected over the open contact-sheet book -->
    <div
      ref="pressHostRef"
      class="press-host"
      :class="{ 'is-on': state.view === 'press' && state.overlayReady }"
      :inert="!(state.view === 'press' && state.overlayReady) || undefined"
    >
      <PressSheet v-if="ready" :narrow="narrow" @tearsheet="tearsheetOpen = true" />
    </div>

    <GearPanel v-if="ready && state.view === 'camera'" @close="onBack" />
    <BookingPanel
      v-if="ready && state.view === 'booking'"
      @close="onBack"
      @tearsheet="tearsheetOpen = true"
      @toast="showToast"
    />

    <Chrome
      :state="state"
      :coarse="coarse"
      :narrow="narrow || short"
      :dialog-open="dialogOpen"
      :toast="toast"
      @shortcut="onShortcut"
      @back="onBack"
      @light="onLight"
    />

    <SlideDialog :open="sheetOpen" :index="sheetIndex" @close="onSheetClose" @change="onSheetChange" />
    <TearsheetDialog :open="tearsheetOpen" @close="tearsheetOpen = false" />

    <!-- semantic outline for assistive tech; the full styled fallback renders when WebGL is off -->
    <div class="sr-only" data-sr-summary>
      <h1>{{ PERSON.name }} — {{ PERSON.role }}</h1>
      <p>{{ PERSON.shortBio }}</p>
      <p>{{ PERSON.studio }} · {{ PERSON.email }}</p>
      <h2>Eight slides on the light table</h2>
      <ul>
        <li v-for="s in SLIDES" :key="s.id">
          {{ s.n }} — {{ s.title }}. {{ s.place }}, {{ s.year }}. {{ s.camera }}, {{ s.lens }}, {{ s.film }}, {{ s.exposure }}. {{ s.note }}
        </li>
      </ul>
      <p>Use the Slides, Gear, Press and Book buttons to open each panel, and the Light button (or the L key) to switch the light table between 5500 K white and safelight red.</p>
    </div>
  </div>
</template>
