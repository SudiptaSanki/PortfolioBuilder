import { define } from '../_kit.js';

/* 22 — Layered editorial cover
   A magazine cover built in layers: the photograph, the masthead that sits
   over it, the cover lines that sit under it again, an issue block and a
   sticker. Clicking turns the whole cover in 3D to the inside page. */

export const meta = {
  slug: 'layered-editorial-cover',
  name: 'Layered editorial cover',
  group: 'Cutout Heroes',
  blurb: 'A cover in layers — masthead over the photograph, cover lines under it, an issue block and a sticker — that turns in 3D to the inside page.',
  hint: 'click the cover to turn it'
};

const html = `
<div class="fx-ec" data-root>
  <div class="fx-ec__stage" data-stage tabindex="0" role="img" aria-label="Layered magazine cover that turns to reveal the inside page">
    <div class="fx-ec__book" data-book>
      <div class="fx-ec__sheet fx-ec__sheet--front">
        <img loading="lazy" class="fx-ec__photo" src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&amp;fit=crop&amp;w=560&amp;h=750&amp;q=76" alt="Glass architecture against the sky" decoding="async" />
        <div class="fx-ec__scrim" aria-hidden="true"></div>

        <div class="fx-ec__mast" data-mast>APERTURE</div>

        <ul class="fx-ec__lines" aria-hidden="true">
          <li><b>01</b>The depth issue</li>
          <li><b>02</b>Glass, cut and stacked</li>
          <li><b>03</b>A study in four planes</li>
        </ul>

        <div class="fx-ec__issue" aria-hidden="true">
          <span>ISSUE 04</span>
          <span>WINTER · 2026</span>
        </div>

        <div class="fx-ec__sticker" aria-hidden="true">
          <span>DEPTH</span>
          <span>STUDY</span>
        </div>

        <div class="fx-ec__barcode" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <span class="fx-ec__credit" aria-hidden="true">COVER · 04 / 12</span>
      </div>

      <div class="fx-ec__sheet fx-ec__sheet--back">
        <img loading="lazy" class="fx-ec__photo" src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&amp;fit=crop&amp;w=560&amp;h=750&amp;q=76" alt="A green valley ringed by hills" decoding="async" />
        <div class="fx-ec__scrim fx-ec__scrim--back" aria-hidden="true"></div>
        <div class="fx-ec__inside" aria-hidden="true">
          <span class="fx-ec__insideKicker">INSIDE 04</span>
          <h3 class="fx-ec__insideTitle">Four planes,<br />one frame</h3>
          <ol class="fx-ec__contents">
            <li><b>012</b>Masthead over photograph</li>
            <li><b>024</b>Cover lines under glass</li>
            <li><b>036</b>Sticker on the third plane</li>
            <li><b>048</b>Turn to the inside page</li>
          </ol>
        </div>
        <span class="fx-ec__backMark" aria-hidden="true">A</span>
      </div>
    </div>
  </div>

  <div class="fx-ec__hud">
    <span class="fx-ec__tag">EDITORIAL COVER · 5 LAYERS</span>
    <span class="fx-ec__read" data-read>COVER</span>
  </div>
  <p class="fx-ec__hint">CLICK OR PRESS ENTER TO TURN · DRAG TO TILT</p>
</div>
`;

const css = `
.fx-ec{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(120% 110% at 50% 24%,#101C26 0%,#0D1117 52%,#060A0E 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-ec *,.fx-ec *::before,.fx-ec *::after{box-sizing:border-box}
.fx-ec__stage{position:absolute;inset:0;display:grid;place-items:center;perspective:1500px;outline:none;cursor:pointer;touch-action:pan-y}
.fx-ec__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-ec__book{position:relative;width:min(46cqw,270px);aspect-ratio:3/4;transform-style:preserve-3d;
  transform:rotateX(4deg) rotateY(-10deg) rotateZ(-1deg);transition:transform .8s cubic-bezier(.16,1,.3,1);will-change:transform}
.fx-ec__sheet{position:absolute;inset:0;overflow:hidden;border-radius:3px;backface-visibility:hidden;
  background:#0B141C;box-shadow:0 34px 60px rgba(0,0,0,.66),0 0 0 1px rgba(241,245,249,.16)}
.fx-ec__sheet--front{transform:translateZ(1px)}
.fx-ec__sheet--back{transform:rotateY(180deg);background:#0E1A22}
.fx-ec__book.is-open{transform:rotateX(0deg) rotateY(172deg) rotateZ(1deg)}
.fx-ec__photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.82) contrast(1.06)}
.fx-ec__scrim{position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,8,12,.62) 0%,transparent 34%,transparent 56%,rgba(4,8,12,.86) 100%)}
.fx-ec__scrim--back{background:linear-gradient(180deg,rgba(4,8,12,.5),rgba(4,8,12,.9))}
.fx-ec__mast{position:absolute;left:0;right:0;top:5%;text-align:center;font-size:40px;font-size:clamp(22px,5.6cqw,42px);
  font-weight:700;letter-spacing:-.03em;line-height:.9;color:#F1F5F9;
  text-shadow:0 1px 0 #A5F3FC,0 2px 0 #06B6D4,0 12px 26px rgba(0,0,0,.8);z-index:3}
.fx-ec__lines{position:absolute;left:0;right:0;bottom:24%;z-index:1;margin:0;padding:0 9%;list-style:none;display:flex;flex-direction:column;gap:2px}
.fx-ec__lines li{display:flex;align-items:baseline;gap:6px;font-size:9px;font-size:clamp(7px,1.5cqw,10px);letter-spacing:.01em;color:#DCEBF2}
.fx-ec__lines b{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.1em;color:#06B6D4;font-weight:400}
.fx-ec__issue{position:absolute;left:9%;top:calc(5% + 44px);z-index:3;display:flex;flex-direction:column;gap:1px;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.16em;color:#A5F3FC}
.fx-ec__sticker{position:absolute;right:8%;bottom:31%;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;
  width:58px;height:58px;border-radius:50%;background:#06B6D4;color:#04171C;transform:rotate(-9deg) translateZ(30px);
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.1em;font-weight:600;
  box-shadow:0 10px 22px rgba(0,0,0,.5)}
.fx-ec__barcode{position:absolute;left:9%;bottom:8%;z-index:3;display:flex;gap:2px;height:18px;align-items:flex-end}
.fx-ec__barcode i{display:block;width:2px;background:#DCEBF2;height:100%}
.fx-ec__barcode i:nth-child(2n){height:72%}
.fx-ec__barcode i:nth-child(3n){height:88%}
.fx-ec__credit{position:absolute;right:9%;bottom:8%;z-index:3;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:6px;letter-spacing:.14em;color:#A5F3FC}
.fx-ec__inside{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;padding:12% 9% 10%}
.fx-ec__insideKicker{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.2em;color:#A5F3FC}
.fx-ec__insideTitle{margin:0;font-size:24px;font-size:clamp(15px,3.4cqw,26px);font-weight:600;letter-spacing:-.03em;line-height:1.05;color:#F1F5F9}
.fx-ec__contents{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px;
  border-top:1px solid rgba(241,245,249,.2);padding-top:7px}
.fx-ec__contents li{display:flex;gap:7px;font-size:7.5px;color:#C7D6E1;letter-spacing:.01em}
.fx-ec__contents b{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6.5px;color:#06B6D4;font-weight:400}
.fx-ec__backMark{position:absolute;right:9%;top:8%;font-size:34px;font-weight:700;color:transparent;-webkit-text-stroke:1px rgba(165,243,252,.5)}
.fx-ec__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-ec__tag,.fx-ec__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-ec__tag{color:#A5F3FC}
.fx-ec__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-ec__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){.fx-ec__book{transition:none}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="absolute inset-0 grid cursor-pointer place-items-center outline-none [perspective:1500px] [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Layered magazine cover that turns to reveal the inside page">
    <div class="fx-ec__book relative aspect-[3/4] w-[min(46cqw,270px)] [transform-style:preserve-3d] [transform:rotateX(4deg)_rotateY(-10deg)_rotateZ(-1deg)] will-change-transform" data-book>
      <div class="fx-ec__sheet fx-ec__sheet--front">
        <img loading="lazy" class="fx-ec__photo" src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&amp;fit=crop&amp;w=560&amp;h=750&amp;q=76" alt="Glass architecture against the sky" decoding="async" />
        <div class="fx-ec__scrim" aria-hidden="true"></div>

        <div class="fx-ec__mast" data-mast>APERTURE</div>

        <ul class="fx-ec__lines" aria-hidden="true">
          <li><b>01</b>The depth issue</li>
          <li><b>02</b>Glass, cut and stacked</li>
          <li><b>03</b>A study in four planes</li>
        </ul>

        <div class="fx-ec__issue" aria-hidden="true">
          <span>ISSUE 04</span>
          <span>WINTER · 2026</span>
        </div>

        <div class="fx-ec__sticker" aria-hidden="true">
          <span>DEPTH</span>
          <span>STUDY</span>
        </div>

        <div class="fx-ec__barcode" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <span class="fx-ec__credit" aria-hidden="true">COVER · 04 / 12</span>
      </div>

      <div class="fx-ec__sheet fx-ec__sheet--back">
        <img loading="lazy" class="fx-ec__photo" src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&amp;fit=crop&amp;w=560&amp;h=750&amp;q=76" alt="A green valley ringed by hills" decoding="async" />
        <div class="fx-ec__scrim fx-ec__scrim--back" aria-hidden="true"></div>
        <div class="fx-ec__inside" aria-hidden="true">
          <span class="fx-ec__insideKicker">INSIDE 04</span>
          <h3 class="fx-ec__insideTitle">Four planes,<br />one frame</h3>
          <ol class="fx-ec__contents">
            <li><b>012</b>Masthead over photograph</li>
            <li><b>024</b>Cover lines under glass</li>
            <li><b>036</b>Sticker on the third plane</li>
            <li><b>048</b>Turn to the inside page</li>
          </ol>
        </div>
        <span class="fx-ec__backMark" aria-hidden="true">A</span>
      </div>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-ec__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">EDITORIAL COVER · 5 LAYERS</span>
    <span class="fx-ec__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>COVER</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">CLICK OR PRESS ENTER TO TURN · DRAG TO TILT</p>
</div>
`;

const twCss = `
.fx-ec__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-ec__book{transition:transform 0.8s cubic-bezier(0.16,1,0.3,1)}
.fx-ec__sheet{position:absolute;inset:0;overflow:hidden;border-radius:3px;backface-visibility:hidden;background:#0B141C;box-shadow:0 34px 60px rgba(0,0,0,0.66),0 0 0 1px rgba(241,245,249,0.16)}
.fx-ec__sheet--front{transform:translateZ(1px)}
.fx-ec__sheet--back{transform:rotateY(180deg);background:#0E1A22}
.fx-ec__book.is-open{transform:rotateX(0deg) rotateY(172deg) rotateZ(1deg)}
.fx-ec__photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(0.82) contrast(1.06)}
.fx-ec__scrim{position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,8,12,0.62)_0%,transparent_34%,transparent_56%,rgba(4,8,12,0.86)_100%)}
.fx-ec__scrim--back{background:linear-gradient(180deg,rgba(4,8,12,0.5),rgba(4,8,12,0.9))}
.fx-ec__mast{position:absolute;left:0;right:0;top:5%;text-align:center;font-size:40px;font-size:clamp(22px,5.6cqw,42px);font-weight:700;letter-spacing:-0.03em;line-height:0.9;color:#F1F5F9;text-shadow:0 1px 0 #A5F3FC,0 2px 0 #06B6D4,0 12px 26px rgba(0,0,0,0.8);z-index:3}
.fx-ec__lines{position:absolute;left:0;right:0;bottom:24%;z-index:1;margin:0;padding:0 9%;list-style:none;display:flex;flex-direction:column;gap:2px}
.fx-ec__lines li{display:flex;align-items:baseline;gap:6px;font-size:9px;font-size:clamp(7px,1.5cqw,10px);letter-spacing:0.01em;color:#DCEBF2}
.fx-ec__lines b{font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.1em;color:#06B6D4;font-weight:400}
.fx-ec__issue{position:absolute;left:9%;top:calc(5% + 44px);z-index:3;display:flex;flex-direction:column;gap:1px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.16em;color:#A5F3FC}
.fx-ec__sticker{position:absolute;right:8%;bottom:31%;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;width:58px;height:58px;border-radius:50%;background:#06B6D4;color:#04171C;transform:rotate(-9deg) translateZ(30px);font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.1em;font-weight:600;box-shadow:0 10px 22px rgba(0,0,0,0.5)}
.fx-ec__barcode{position:absolute;left:9%;bottom:8%;z-index:3;display:flex;gap:2px;height:18px;align-items:flex-end}
.fx-ec__barcode i{display:block;width:2px;background:#DCEBF2;height:100%}
.fx-ec__barcode i:nth-child(2n){height:72%}
.fx-ec__barcode i:nth-child(3n){height:88%}
.fx-ec__credit{position:absolute;right:9%;bottom:8%;z-index:3;font-family:ui-monospace,Menlo,monospace;font-size:6px;letter-spacing:0.14em;color:#A5F3FC}
.fx-ec__inside{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;padding:12% 9% 10%}
.fx-ec__insideKicker{font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.2em;color:#A5F3FC}
.fx-ec__insideTitle{margin:0;font-size:24px;font-size:clamp(15px,3.4cqw,26px);font-weight:600;letter-spacing:-0.03em;line-height:1.05;color:#F1F5F9}
.fx-ec__contents{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px;border-top:1px solid rgba(241,245,249,0.2);padding-top:7px}
.fx-ec__contents li{display:flex;gap:7px;font-size:7.5px;color:#C7D6E1}
.fx-ec__contents b{font-family:ui-monospace,Menlo,monospace;font-size:6.5px;color:#06B6D4;font-weight:400}
.fx-ec__backMark{position:absolute;right:9%;top:8%;font-size:34px;font-weight:700;color:transparent;-webkit-text-stroke:1px rgba(165,243,252,0.5)}
@media (prefers-reduced-motion:reduce){.fx-ec__book{transition:none}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const book = root.querySelector('[data-book]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  let open = false;
  let rx = 4;
  let ry = -10;

  function paint() {
    book.classList.toggle('is-open', open);
    const baseY = open ? 172 : -10;
    book.style.transform = 'rotateX(' + rx.toFixed(1) + 'deg) rotateY(' + (baseY + ry + 10).toFixed(1) + 'deg) rotateZ(' + (open ? 1 : -1) + 'deg)';
    read.textContent = open ? 'INSIDE' : 'COVER';
  }

  function turn() {
    open = !open;
    paint();
  }

  stage.addEventListener('click', () => {
    turn();
  }, { signal });

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    ry = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    rx = 4 - ((event.clientY - rect.top) / rect.height - 0.5) * 8;
    paint();
  }, { signal });

  stage.addEventListener('pointerleave', () => { ry = -10; rx = 4; paint(); }, { signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); turn(); }
  }, { signal });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ec',
  componentName: 'LayeredEditorialCover'
});

export const mount = component.mount;
export const code = component.code;
export default component;
