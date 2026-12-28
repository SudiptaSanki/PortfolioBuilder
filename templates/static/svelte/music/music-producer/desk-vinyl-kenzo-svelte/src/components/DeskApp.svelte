<script>
  import { onMount } from 'svelte';
  import { DeskStage } from '../lib/stage.js';
  import { fontsReady } from '../lib/util.js';
  import { PERSON, RELEASES } from '../data/portfolio.js';
  import Chrome from './Chrome.svelte';
  import CrateSheet from './CrateSheet.svelte';
  import RigPanel from './RigPanel.svelte';
  import BookingPanel from './BookingPanel.svelte';
  import ReleaseDialog from './ReleaseDialog.svelte';
  import GearlistDialog from './GearlistDialog.svelte';

  let { onFail } = $props();

  let canvasEl = $state(null);
  let crateHostEl = $state(null);
  let stage = null;
  let ready = $state(false);

  let view = $state('desk');
  let needle = $state('up');
  let voicing = $state('flat');
  let releaseIndex = $state(0);
  let hover = $state(null);
  let overlayReady = $state(false);
  let reduced = $state(false);
  let portrait = $state(false);

  let releaseOpen = $state(false);
  let releaseIdx = $state(0);
  let gearlistOpen = $state(false);
  let toast = $state(null);
  let toastTimer = null;
  let coarse = $state(false);
  let narrow = $state(false);
  let short = $state(false);
  let narrowMq = null;

  const dialogOpen = $derived(releaseOpen || gearlistOpen);

  function showToast(msg) {
    toast = { msg, id: Date.now() };
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast = null; }, 2600);
  }

  function openRelease(i) {
    const n = RELEASES.length;
    releaseIdx = ((i % n) + n) % n;
    releaseOpen = true;
    if (stage) stage.focusRelease(releaseIdx);
  }

  function onReleaseChange(i) {
    releaseIdx = i;
    if (stage) stage.focusRelease(i);
  }

  function onReleaseClose() {
    releaseOpen = false;
  }

  function onShortcut(key) {
    if (!stage) return;
    if (key === 'deck') {
      stage.go('desk');
    } else if (key === 'releases') {
      stage.go(view === 'crate' ? 'desk' : 'crate');
    } else if (key === 'rig') {
      stage.go(view === 'rig' ? 'desk' : 'rig');
    } else if (key === 'book') {
      stage.go(view === 'booking' ? 'desk' : 'booking');
    }
  }

  function onBack() {
    if (stage) stage.back();
  }

  function onNeedle() {
    if (stage) stage.toggleNeedle();
  }

  function computeNarrow() {
    narrow = (narrowMq && narrowMq.matches) || window.innerWidth / window.innerHeight < 0.82;
    short = window.innerHeight < 470;
  }

  onMount(() => {
    let disposed = false;
    coarse = window.matchMedia('(pointer: coarse)').matches;
    narrowMq = window.matchMedia('(max-width: 760px)');
    narrowMq.addEventListener('change', computeNarrow);
    window.addEventListener('resize', computeNarrow);
    computeNarrow();

    (async () => {
      try {
        await fontsReady();
        if (disposed) return;
        const st = new DeskStage(canvasEl, {
          onChange: (snap) => {
            view = snap.view;
            needle = snap.needle;
            voicing = snap.voicing;
            releaseIndex = snap.releaseIndex;
            hover = snap.hover;
            overlayReady = snap.overlayReady;
            reduced = snap.reduced;
            portrait = snap.portrait;
          },
        });
        st.onOpenRelease = (i) => openRelease(i);
        st.onToast = (msg) => showToast(msg);
        st.onNeedle = (down) =>
          showToast(down ? 'Needle down · spinning at 33⅓' : 'Needle lifted · deck stopped');
        st.onVoicing = (idx) =>
          showToast(
            `Voicing · ${['Flat', 'Warm', 'Club'][idx]} — ${
              ['the lathe reference curve', 'low +5 dB, high −5 dB', 'low +7 dB, high +3 dB'][idx]
            }`,
          );
        stage = st;
        await st.init();
        if (disposed || stage !== st) {
          st.dispose();
          return;
        }
        st.attachOverlay(crateHostEl);
        st.emit(true);
        window.__desk = {
          stage: st,
          get: () => st.debug(),
          deck: () => st.screenOfDeck(),
          crate: () => st.screenOfCrate(),
          crateZone: () => st.screenOfCrateZone(),
          rig: () => st.screenOfRig(),
          book: () => st.screenOfBook(),
          tape: (i) => st.screenOfTape(i),
          fader: (i) => st.screenOfFader(i),
          faderAt: (i, v) => st.faderAtPoint(i, v),
          voice: (i) => st.screenOfVoice(i),
          vu: () => st.screenOfVu(),
          openRelease,
          closeRelease: () => {
            releaseOpen = false;
          },
          go: (v) => st.go(v),
          toggleNeedle: () => st.toggleNeedle(),
          setVoicing: (i) => st.setVoicing(i),
          stepCrate: (d) => st.stepCrate(d),
        };
        ready = true;
      } catch (err) {
        console.warn(
          'Desk stage unavailable — showing the text fallback:',
          err && err.message ? err.message : err,
        );
        if (!disposed && onFail) onFail();
      }
    })();

    return () => {
      disposed = true;
      clearTimeout(toastTimer);
      if (narrowMq) narrowMq.removeEventListener('change', computeNarrow);
      window.removeEventListener('resize', computeNarrow);
      const st = stage;
      stage = null;
      if (st) st.dispose();
    };
  });
</script>

<div
  class="desk-app"
  data-ready={ready ? '1' : '0'}
  data-view={view}
  data-needle={needle}
  data-voicing={voicing}
>
  <canvas
    bind:this={canvasEl}
    class="desk-canvas"
    role="img"
    aria-label="Interactive top-down 3D console desk: a direct-drive turntable with a swinging tonearm at the centre, a clear crate of six cassette releases on the left, an analog EQ block with three faders, a VU meter and Flat, Warm and Club voicing buttons at top-right, coiled studio headphones at top-left, and a stamped liner sleeve that books a session at bottom-right. A text version follows for screen readers."
  ></canvas>

  <!-- warm spill from the VU meter when the deck is playing -->
  <div class="deck-vignette {needle === 'down' ? 'is-on' : ''}" aria-hidden="true"></div>

  <!-- release index projected beside the open crate -->
  <div
    bind:this={crateHostEl}
    class="crate-host {view === 'crate' && overlayReady ? 'is-on' : ''}"
    inert={!(view === 'crate' && overlayReady)}
  >
    {#if ready}
      <CrateSheet narrow={narrow || short} activeIndex={releaseIndex} onOpen={openRelease} />
    {/if}
  </div>

  {#if ready && view === 'rig'}
    <RigPanel onClose={onBack} />
  {/if}
  {#if ready && view === 'booking'}
    <BookingPanel onClose={onBack} onGearlist={() => (gearlistOpen = true)} onToast={showToast} />
  {/if}

  <Chrome
    {view}
    {needle}
    {voicing}
    {coarse}
    narrow={narrow || short}
    {dialogOpen}
    {toast}
    onShortcut={onShortcut}
    onBack={onBack}
    onNeedle={onNeedle}
  />

  {#if ready}
    <ReleaseDialog open={releaseOpen} index={releaseIdx} onClose={onReleaseClose} onChange={onReleaseChange} />
    <GearlistDialog open={gearlistOpen} onClose={() => (gearlistOpen = false)} />
  {/if}

  <!-- semantic outline for assistive tech; the full styled fallback renders when WebGL is off -->
  <div class="sr-only" data-sr-summary>
    <h1>{PERSON.name} — {PERSON.role}</h1>
    <p>{PERSON.shortBio}</p>
    <p>{PERSON.studio} · {PERSON.email}</p>
    <h2>Six releases in the cassette crate</h2>
    <ul>
      {#each RELEASES as r (r.id)}
        <li>{r.n} — {r.title} by {r.artist}. {r.format}, {r.label} {r.cat}, {r.year}. {r.bpm} BPM, {r.key}, {r.runtime}. {r.note}</li>
      {/each}
    </ul>
    <p>
      Use the Deck, Releases, Rig and Book buttons to open each view, the Needle button (or the N key) to drop or
      lift the tonearm, and the arrow keys in the crate view to flip through the six tapes.
    </p>
  </div>
</div>
