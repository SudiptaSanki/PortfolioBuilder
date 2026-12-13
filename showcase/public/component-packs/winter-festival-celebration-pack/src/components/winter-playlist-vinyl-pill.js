import { define } from '../_kit.js';

/* 29 — Winter playlist vinyl pill
   A compact player: a record that turns while it plays, the track and artist,
   a scrub rail and a running clock. Next rotates through three winter sides. */

export const meta = {
  slug: 'winter-playlist-vinyl-pill',
  name: 'Winter playlist vinyl pill',
  group: 'Seasonal Commerce & RSVP Micro-UI',
  blurb: 'A pill player with a record that actually turns while it plays. Three winter sides rotate on Next, the rail fills with the clock, and the readout tells you the state.',
  hint: 'press play'
};

const html = `
<div class="wf-wvp__hud">
  <span>PLAYLIST / VINYL 29</span>
  <span class="wf-wvp__read" data-read>PAUSED · 00:00</span>
</div>
<div class="wf-wvp__pill">
  <span class="wf-wvp__sleeve" aria-hidden="true">
    <span class="wf-wvp__vinyl" data-vinyl><i></i></span>
  </span>
  <div class="wf-wvp__meta">
    <span class="wf-wvp__kicker">NOW PLAYING · SIDE B</span>
    <p class="wf-wvp__track" data-track>Midwinter, Side B</p>
    <span class="wf-wvp__artist" data-artist>The Lantern Choir</span>
  </div>
  <button type="button" class="wf-wvp__play" data-play aria-pressed="false" aria-label="Play">
    <span data-icon aria-hidden="true">▶</span>
  </button>
</div>
<div class="wf-wvp__rail"><span class="wf-wvp__prog" data-prog></span></div>
<div class="wf-wvp__foot">
  <span class="wf-wvp__time" data-time>00:00 / 03:20</span>
  <button type="button" class="wf-wvp__next" data-next>Next track</button>
</div>
`;

const css = `
.wf-wvp{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F3EFE5;
  background:radial-gradient(120% 110% at 30% 0%,#191A17 0%,#101110 50%,#070807 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;
  justify-content:center;padding:16px 18px 14px}
.wf-wvp *,.wf-wvp *::before,.wf-wvp *::after{box-sizing:border-box}
.wf-wvp__hud{position:absolute;left:18px;right:18px;top:14px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.15em;color:#7E8378}
.wf-wvp__read{color:#D8C48C;font-variant-numeric:tabular-nums}
.wf-wvp__pill{display:flex;align-items:center;gap:12px;padding:9px 12px 9px 9px;border:1px solid rgba(228,194,123,.2);
  border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.01));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 14px 24px -18px rgba(0,0,0,.9)}
.wf-wvp__sleeve{position:relative;width:64px;height:64px;flex:none;border-radius:50%;
  background:linear-gradient(150deg,#2A2B27,#141513);display:grid;place-items:center;
  box-shadow:inset 0 0 0 1px rgba(228,194,123,.16)}
.wf-wvp__vinyl{position:relative;width:52px;height:52px;border-radius:50%;
  background:
    repeating-radial-gradient(circle at 50% 50%,rgba(255,255,255,.07) 0 1px,transparent 1px 4px),
    radial-gradient(circle at 50% 50%,#262622 0%,#101010 62%,#1A1A17 100%);
  box-shadow:inset 0 0 12px rgba(0,0,0,.9)}
.wf-wvp__vinyl::before{content:'';position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;
  border-radius:50%;background:radial-gradient(circle at 40% 35%,#E9D49E,#B0894A 60%,#6E5423)}
.wf-wvp__vinyl::after{content:'';position:absolute;left:50%;top:50%;width:3px;height:3px;margin:-1.5px 0 0 -1.5px;
  border-radius:50%;background:#0C0C0B}
.wf-wvp__vinyl i{position:absolute;left:8%;top:16%;width:30%;height:12%;border-radius:50%;
  background:linear-gradient(120deg,rgba(255,255,255,.35),transparent);transform:rotate(-28deg);filter:blur(1px)}
.wf-wvp.is-playing .wf-wvp__vinyl{animation:wf-wvp-spin 4.4s linear infinite}
@keyframes wf-wvp-spin{to{transform:rotate(360deg)}}
.wf-wvp__meta{min-width:0;flex:1}
.wf-wvp__kicker{display:block;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.2em;color:#8C8267}
.wf-wvp__track{margin:4px 0 3px;font-size:clamp(14px,2.2vw,17px);font-weight:500;letter-spacing:-.02em;color:#F4F0E4;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wf-wvp__artist{font-size:9px;color:#8E9389;letter-spacing:.01em}
.wf-wvp__play{flex:none;width:38px;height:38px;border-radius:50%;border:1px solid rgba(228,194,123,.5);
  background:radial-gradient(circle at 40% 30%,#F2DEA9,#C9A35A 62%,#8C6A2C);cursor:pointer;
  display:grid;place-items:center;color:#241A06;font-size:11px;padding-left:2px;
  box-shadow:0 6px 14px -6px rgba(0,0,0,.8);transition:transform .18s,filter .18s}
.wf-wvp__play:hover{filter:brightness(1.08)}
.wf-wvp__play:active{transform:scale(.94)}
.wf-wvp__play:focus-visible{outline:1px solid #E4C27B;outline-offset:3px}
.wf-wvp__play[aria-pressed="true"]{padding-left:0}
.wf-wvp__rail{position:relative;height:3px;margin:14px 2px 8px;background:rgba(220,220,206,.12);overflow:hidden}
.wf-wvp__prog{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#8C6A34,#E4C27B);
  transition:width .35s linear}
.wf-wvp__foot{display:flex;align-items:center;justify-content:space-between;gap:10px}
.wf-wvp__time{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:#A8A491;
  font-variant-numeric:tabular-nums}
.wf-wvp__next{appearance:none;cursor:pointer;min-height:26px;padding:4px 8px;border:1px solid rgba(210,214,200,.18);
  background:transparent;color:#B9BEAF;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;
  letter-spacing:.13em;text-transform:uppercase;transition:background .22s,color .22s}
.wf-wvp__next:hover{background:#E8E4D6;color:#131410}
.wf-wvp__next:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
@media (max-width:480px){.wf-wvp{padding:14px 12px 12px}.wf-wvp__pill{gap:9px;padding:8px 10px 8px 8px}
  .wf-wvp__sleeve{width:54px;height:54px}.wf-wvp__vinyl{width:44px;height:44px}}
`;

const twHtml = `
<div class="wf-wvp relative flex h-full min-h-[300px] w-full flex-col justify-center overflow-hidden bg-[#090A09] px-3 py-3.5 font-sans text-[#F3EFE5] sm:px-[18px]">
  <div class="absolute inset-x-3.5 top-3.5 flex justify-between font-mono text-[7.5px] tracking-[0.15em] text-[#7E8378] sm:inset-x-[18px]">
    <span>PLAYLIST / VINYL 29</span><span class="tabular-nums text-[#D8C48C]" data-read>PAUSED · 00:00</span>
  </div>
  <div class="flex items-center gap-3 rounded-full border border-[rgba(228,194,123,0.2)] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.01))] py-2 pl-2 pr-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_14px_24px_-18px_rgba(0,0,0,0.9)]">
    <span class="grid h-[54px] w-[54px] flex-none place-items-center rounded-full bg-[linear-gradient(150deg,#2A2B27,#141513)] shadow-[inset_0_0_0_1px_rgba(228,194,123,0.16)] sm:h-16 sm:w-16" aria-hidden="true">
      <span class="wf-wvp__vinyl relative h-11 w-11 rounded-full sm:h-[52px] sm:w-[52px]" data-vinyl><i></i></span>
    </span>
    <div class="min-w-0 flex-1">
      <span class="block font-mono text-[6px] tracking-[0.2em] text-[#8C8267]">NOW PLAYING · SIDE B</span>
      <p class="mb-[3px] mt-1 overflow-hidden text-ellipsis whitespace-nowrap text-[clamp(14px,2.2vw,17px)] font-medium tracking-[-0.02em] text-[#F4F0E4]" data-track>Midwinter, Side B</p>
      <span class="text-[9px] tracking-[0.01em] text-[#8E9389]" data-artist>The Lantern Choir</span>
    </div>
    <button type="button" class="grid h-[38px] w-[38px] flex-none cursor-pointer place-items-center rounded-full border border-[rgba(228,194,123,0.5)] bg-[radial-gradient(circle_at_40%_30%,#F2DEA9,#C9A35A_62%,#8C6A2C)] pl-0.5 text-[11px] text-[#241A06] shadow-[0_6px_14px_-6px_rgba(0,0,0,0.8)]" data-play aria-pressed="false" aria-label="Play"><span aria-hidden="true" data-icon>▶</span></button>
  </div>
  <div class="relative mx-0.5 my-3.5 h-[3px] overflow-hidden bg-[rgba(220,220,206,0.12)]"><span class="absolute inset-y-0 left-0 w-0 bg-[linear-gradient(90deg,#8C6A34,#E4C27B)]" data-prog></span></div>
  <div class="flex items-center justify-between gap-2.5">
    <span class="font-mono text-[7.5px] tabular-nums tracking-[0.12em] text-[#A8A491]" data-time>00:00 / 03:20</span>
    <button type="button" class="min-h-[26px] cursor-pointer border border-[rgba(210,214,200,0.18)] bg-transparent px-2 py-1 font-mono text-[6.5px] uppercase tracking-[0.13em] text-[#B9BEAF]" data-next>Next track</button>
  </div>
</div>
`;

const twCss = `
.wf-wvp__vinyl{background:repeating-radial-gradient(circle at 50% 50%,rgba(255,255,255,0.07) 0 1px,transparent 1px 4px),radial-gradient(circle at 50% 50%,#262622 0%,#101010 62%,#1A1A17 100%);box-shadow:inset 0 0 12px rgba(0,0,0,0.9)}
.wf-wvp__vinyl::before{content:'';position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#E9D49E,#B0894A 60%,#6E5423)}
.wf-wvp__vinyl::after{content:'';position:absolute;left:50%;top:50%;width:3px;height:3px;margin:-1.5px 0 0 -1.5px;border-radius:50%;background:#0C0C0B}
.wf-wvp__vinyl i{position:absolute;left:8%;top:16%;width:30%;height:12%;border-radius:50%;background:linear-gradient(120deg,rgba(255,255,255,0.35),transparent);transform:rotate(-28deg);filter:blur(1px)}
.wf-wvp.is-playing .wf-wvp__vinyl{animation:wf-wvp-spin 4.4s linear infinite}
@keyframes wf-wvp-spin{to{transform:rotate(360deg)}}
[data-play]{transition:transform .18s,filter .18s}
[data-play]:hover{filter:brightness(1.08)}
[data-play]:active{transform:scale(.94)}
[data-play]:focus-visible{outline:1px solid #E4C27B;outline-offset:3px}
[data-prog]{transition:width .35s linear}
[data-next]{transition:background .22s,color .22s}
[data-next]:hover{background:#E8E4D6;color:#131410}
[data-next]:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
`;

function setup(root) {
  const play = root.querySelector('[data-play]');
  const icon = root.querySelector('[data-icon]');
  const track = root.querySelector('[data-track]');
  const artist = root.querySelector('[data-artist]');
  const time = root.querySelector('[data-time]');
  const prog = root.querySelector('[data-prog]');
  const read = root.querySelector('[data-read]');
  const next = root.querySelector('[data-next]');
  if (!play || !track) return () => {};
  const ac = new AbortController();
  const TRACKS = [
    { title: 'Midwinter, Side B', artist: 'The Lantern Choir', length: 200 },
    { title: 'Nine Pines', artist: 'Hollow Bell', length: 186 },
    { title: 'Snow on the Wire', artist: 'Mara Voss', length: 214 }
  ];
  let index = 0;
  let elapsed = 0;
  let playing = false;
  let timer = 0;

  const clock = (seconds) => {
    const safe = Math.max(0, Math.floor(seconds));
    return String(Math.floor(safe / 60)).padStart(2, '0') + ':' + String(safe % 60).padStart(2, '0');
  };

  const paint = () => {
    const current = TRACKS[index];
    if (track) track.textContent = current.title;
    if (artist) artist.textContent = current.artist;
    if (time) time.textContent = clock(elapsed) + ' / ' + clock(current.length);
    if (prog) prog.style.width = Math.min(100, (elapsed / current.length) * 100).toFixed(2) + '%';
    if (read) read.textContent = (playing ? 'PLAYING' : 'PAUSED') + ' · ' + clock(elapsed);
    root.dataset.elapsed = String(Math.floor(elapsed));
    root.dataset.trackIndex = String(index + 1);
    root.classList.toggle('is-playing', playing);
    if (icon) icon.textContent = playing ? '❙❙' : '▶';
    play.setAttribute('aria-pressed', playing ? 'true' : 'false');
    play.setAttribute('aria-label', playing ? 'Pause' : 'Play');
  };

  const tick = () => {
    if (!playing) return;
    elapsed += 0.5;
    if (elapsed >= TRACKS[index].length) {
      index = (index + 1) % TRACKS.length;
      elapsed = 0;
    }
    paint();
  };

  const start = () => {
    window.clearInterval(timer);
    timer = window.setInterval(tick, 500);
  };

  play.addEventListener('click', () => {
    playing = !playing;
    paint();
    if (playing) start();
    else window.clearInterval(timer);
  }, { signal: ac.signal });

  if (next) {
    next.addEventListener('click', () => {
      index = (index + 1) % TRACKS.length;
      elapsed = 0;
      paint();
    }, { signal: ac.signal });
  }

  paint();

  return () => {
    window.clearInterval(timer);
    ac.abort();
    playing = false;
    root.classList.remove('is-playing');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-wvp',
  componentName: 'WinterPlaylistVinylPill'
});

export const mount = component.mount;
export const code = component.code;
export default component;
