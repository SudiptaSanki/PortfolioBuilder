<script setup>
import { computed } from 'vue'
import { FINISH_BY_ID, WOOD_BY_ID, TRIM_BY_ID, LOOK_RENDER } from '../data/espresso'

const props = defineProps({
  finish: { type: String, default: 'stainless' },
  wood: { type: String, default: 'walnut' },
  trim: { type: String, default: 'brass' },
  look: { type: String, default: 'studio' },
  cutaway: { type: Boolean, default: false },
})

function mix(hex, target, t) {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  const tr = (target >> 16) & 255, tg = (target >> 8) & 255, tb = target & 255
  return '#' + [r + (tr - r) * t, g + (tg - g) * t, b + (tb - b) * t].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
}

const f = computed(() => FINISH_BY_ID[props.finish] || FINISH_BY_ID.stainless)
const w = computed(() => WOOD_BY_ID[props.wood] || WOOD_BY_ID.walnut)
const t = computed(() => TRIM_BY_ID[props.trim] || TRIM_BY_ID.brass)
const lookBg = computed(() => {
  const L = LOOK_RENDER[props.look] || LOOK_RENDER.studio
  return `radial-gradient(120% 95% at 50% 38%, ${mix(L.bg, 0xffffff, 0.13)} 0%, ${L.bg} 62%)`
})
const stops = computed(() => ({
  hi: mix(f.value.hex, 0xffffff, f.value.metalness > 0.9 ? 0.42 : 0.26),
  mid: f.value.hex,
  lo: mix(f.value.hex, 0x0b0e12, f.value.metalness > 0.9 ? 0.52 : 0.44),
  trimHi: mix(t.value.hex, 0xffffff, 0.5),
  trimLo: mix(t.value.hex, 0x0b0e12, 0.45),
}))
const needleBrew = computed(() => 270 * (9.0 / 16) - 135)
const needleSteam = computed(() => 270 * (1.26 / 3) - 135)
</script>

<template>
  <div class="static-machine" :style="{ background: lookBg }" aria-hidden="true">
    <svg viewBox="0 0 600 640" preserveAspectRatio="xMidYMid meet" role="presentation">
      <defs>
        <linearGradient id="sm-finish" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" :stop-color="stops.hi" />
          <stop offset="0.42" :stop-color="stops.mid" />
          <stop offset="1" :stop-color="stops.lo" />
        </linearGradient>
        <linearGradient id="sm-finish-h" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" :stop-color="stops.hi" />
          <stop offset="1" :stop-color="stops.mid" />
        </linearGradient>
        <linearGradient id="sm-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#9aa3ad" />
          <stop offset="0.3" stop-color="#eef2f5" />
          <stop offset="0.55" stop-color="#c2cad2" />
          <stop offset="0.85" stop-color="#e4e9ee" />
          <stop offset="1" stop-color="#8e97a2" />
        </linearGradient>
        <linearGradient id="sm-trim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" :stop-color="stops.trimHi" />
          <stop offset="0.5" :stop-color="t.hex" />
          <stop offset="1" :stop-color="stops.trimLo" />
        </linearGradient>
        <linearGradient id="sm-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" :stop-color="w.light" />
          <stop offset="0.45" :stop-color="w.base" />
          <stop offset="1" :stop-color="w.dark" />
        </linearGradient>
        <linearGradient id="sm-copper" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#8f4f2c" />
          <stop offset="0.35" stop-color="#e19a63" />
          <stop offset="0.6" stop-color="#c87c49" />
          <stop offset="1" stop-color="#7e4424" />
        </linearGradient>
        <linearGradient id="sm-copper2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#8a4a28" />
          <stop offset="0.35" stop-color="#d68d58" />
          <stop offset="0.65" stop-color="#b86f40" />
          <stop offset="1" stop-color="#743d1f" />
        </linearGradient>
        <pattern id="sm-brush" width="6" height="6" patternUnits="userSpaceOnUse">
          <line x1="0" y1="1" x2="6" y2="1" stroke="rgba(255,255,255,0.16)" stroke-width="0.7" />
          <line x1="0" y1="4" x2="6" y2="4" stroke="rgba(0,0,0,0.18)" stroke-width="0.7" />
        </pattern>
        <radialGradient id="sm-shadow">
          <stop offset="0" stop-color="#030508" stop-opacity="0.78" />
          <stop offset="0.62" stop-color="#030508" stop-opacity="0.4" />
          <stop offset="1" stop-color="#030508" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- counter shadow + floor line -->
      <ellipse cx="300" cy="596" rx="254" ry="24" fill="url(#sm-shadow)" />
      <line x1="30" y1="590" x2="570" y2="590" stroke="rgba(214,223,233,0.16)" stroke-width="1.5" />

      <!-- rail + posts (behind the cups) -->
      <g fill="none" stroke="#d6dbe0" stroke-width="4" stroke-linecap="round">
        <rect x="96" y="58" width="408" height="44" rx="16" />
        <line x1="112" y1="60" x2="112" y2="102" stroke-width="3.4" />
        <line x1="488" y1="60" x2="488" y2="102" stroke-width="3.4" />
      </g>

      <!-- demitasse cups on the warmer -->
      <g>
        <ellipse cx="196" cy="98" rx="46" ry="8" fill="#e9ede9" stroke="#b9c0bc" stroke-width="1" />
        <path d="M 163 96 L 173 61 Q 196 56 219 61 L 229 96 Q 196 104 163 96 Z" fill="#e9ede9" stroke="#c4cac6" stroke-width="1" />
        <ellipse cx="196" cy="63" rx="22" ry="4.6" fill="#6b452a" />
        <path d="M 226 69 q 18 4 14 20 q -3 10 -16 8" fill="none" stroke="#e9ede9" stroke-width="6" stroke-linecap="round" />
        <ellipse cx="388" cy="98" rx="46" ry="8" fill="#e9ede9" stroke="#b9c0bc" stroke-width="1" />
        <path d="M 355 96 L 365 61 Q 388 56 411 61 L 421 96 Q 388 104 355 96 Z" fill="#e9ede9" stroke="#c4cac6" stroke-width="1" />
        <ellipse cx="388" cy="63" rx="22" ry="4.6" fill="#6b452a" />
        <path d="M 418 69 q 18 4 14 20 q -3 10 -16 8" fill="none" stroke="#e9ede9" stroke-width="6" stroke-linecap="round" />
      </g>

      <!-- feet + plinth -->
      <rect x="124" y="566" width="34" height="24" rx="6" fill="#14171b" />
      <rect x="442" y="566" width="34" height="24" rx="6" fill="#14171b" />
      <rect x="78" y="520" width="444" height="48" rx="11" fill="#262b33" stroke="rgba(255,255,255,0.1)" />
      <!-- drip tray -->
      <rect x="126" y="501" width="348" height="22" rx="5" fill="#0e1115" />
      <g stroke="#b6bdc5" stroke-width="3.2" stroke-linecap="round">
        <line v-for="i in 18" :key="i" :x1="132 + (i - 1) * 19.4" y1="504" :x2="132 + (i - 1) * 19.4" y2="520" />
      </g>

      <!-- body -->
      <rect x="100" y="118" width="400" height="388" rx="28" :fill="cutaway ? 'none' : 'url(#sm-finish)'" :fill-opacity="cutaway ? 0 : 1" :stroke="cutaway ? 'rgba(200,155,84,0.55)' : 'rgba(255,255,255,0.2)'" stroke-width="1.5" :stroke-dasharray="cutaway ? '9 7' : '0'" />
      <rect v-if="!cutaway" x="100" y="118" width="400" height="388" rx="28" fill="url(#sm-brush)" opacity="0.55" />
      <!-- belt line -->
      <rect x="98" y="486" width="404" height="6" rx="3" :fill="t.hex" />
      <!-- top slab -->
      <rect x="90" y="102" width="420" height="22" rx="8" fill="url(#sm-finish-h)" stroke="rgba(255,255,255,0.2)" />
      <rect x="122" y="100" width="356" height="6" rx="2" fill="#14171c" />

      <!-- badge -->
      <rect x="196" y="132" width="208" height="30" rx="6" fill="rgba(12,15,19,0.42)" stroke="rgba(200,155,84,0.35)" />
      <text x="300" y="153" text-anchor="middle" class="sm-badge">BELLINI BRASS</text>

      <!-- gauges -->
      <g v-for="(g, i) in [{ x: 220, max: 16, v: 9 }, { x: 380, max: 3, v: 1.26 }]" :key="i" :transform="`translate(${g.x} 214)`">
        <circle r="48" :fill="t.hex" stroke="rgba(0,0,0,0.35)" stroke-width="1.5" />
        <circle r="41" fill="#e7ebe5" stroke="#1a1e24" stroke-width="1.4" />
        <g stroke="#1a1e24" stroke-width="2.4" stroke-linecap="round">
          <line v-for="k in 9" :key="k" x1="0" y1="-38" x2="0" y2="-31" :transform="`rotate(${-135 + (k - 1) * 33.75})`" />
        </g>
        <path v-if="i === 0" d="M -26 16 A 31 31 0 0 1 -7 -30" fill="none" stroke="#2c6b57" stroke-width="5" />
        <path v-else d="M -31 -8 A 31 31 0 0 1 -6 -30" fill="none" stroke="#c89b54" stroke-width="5" />
        <g :transform="`rotate(${i === 0 ? needleBrew : needleSteam})`">
          <line x1="0" y1="7" x2="0" y2="-31" stroke="#15181d" stroke-width="2.8" stroke-linecap="round" />
        </g>
        <circle r="4.6" :fill="t.hex" stroke="#15181d" stroke-width="0.8" />
        <text x="0" y="27" text-anchor="middle" class="sm-dial">bar</text>
      </g>

      <!-- valve knobs -->
      <g v-for="kx in [146, 454]" :key="kx" :transform="`translate(${kx} 306)`">
        <circle r="21" fill="url(#sm-trim)" stroke="rgba(0,0,0,0.35)" />
        <circle r="9" fill="none" stroke="rgba(0,0,0,0.4)" stroke-width="1.6" />
        <line x1="0" y1="-19" x2="0" y2="-9" stroke="#15181d" stroke-width="3" stroke-linecap="round" />
      </g>

      <!-- group head + portafilter + handle -->
      <rect x="268" y="252" width="64" height="100" rx="12" fill="url(#sm-steel)" stroke="rgba(0,0,0,0.25)" />
      <circle cx="300" cy="300" r="42" fill="url(#sm-steel)" stroke="rgba(0,0,0,0.25)" />
      <circle cx="300" cy="300" r="25" fill="none" stroke="rgba(26,30,36,0.35)" stroke-width="2" />
      <circle cx="300" cy="300" r="11" fill="url(#sm-steel)" stroke="rgba(26,30,36,0.45)" stroke-width="1.5" />
      <rect x="272" y="350" width="56" height="10" rx="4" fill="#b6bdc5" />
      <rect x="270" y="358" width="60" height="40" rx="7" fill="url(#sm-steel)" stroke="rgba(0,0,0,0.25)" />
      <path d="M 286 398 l -7 17 M 314 398 l 7 17" stroke="#c2cad2" stroke-width="5.5" stroke-linecap="round" fill="none" />
      <g transform="rotate(9 328 376)">
        <rect x="328" y="363" width="14" height="28" rx="4" fill="#c2cad2" />
        <rect x="340" y="361" width="136" height="30" rx="15" fill="url(#sm-wood)" stroke="rgba(0,0,0,0.3)" />
      </g>
      <g transform="rotate(13 350 300)">
        <rect x="342" y="266" width="16" height="72" rx="8" fill="url(#sm-wood)" stroke="rgba(0,0,0,0.3)" />
      </g>
      <circle cx="350" cy="298" r="9" fill="url(#sm-steel)" stroke="rgba(0,0,0,0.3)" />

      <!-- PID + switch -->
      <rect x="116" y="410" width="88" height="38" rx="8" fill="#0c1114" stroke="#2a323b" />
      <text x="160" y="436" text-anchor="middle" class="sm-pid">93.0°C</text>
      <rect x="430" y="410" width="38" height="46" rx="8" fill="#b6bdc5" />
      <rect x="438" y="415" width="22" height="30" rx="5" fill="#15181d" />
      <circle cx="449" cy="452" r="3.4" fill="#9af5d2" />
      <rect x="228" y="499" width="144" height="5" rx="2.5" fill="#ffdca8" />

      <!-- wands -->
      <path d="M 100 288 C 56 284 40 330 44 372 S 52 430 56 448" fill="none" stroke="#d6dbe0" stroke-width="6" stroke-linecap="round" />
      <circle cx="56" cy="450" r="5" fill="#d6dbe0" />
      <path d="M 500 288 C 546 280 566 322 556 372 S 542 462 532 494" fill="none" stroke="#d6dbe0" stroke-width="7" stroke-linecap="round" />
      <path d="M 526 300 L 556 344" fill="none" stroke="#14171b" stroke-width="11" stroke-linecap="round" />
      <circle cx="532" cy="496" r="5.5" fill="#d6dbe0" />

      <!-- cutaway internals -->
      <g v-if="cutaway">
        <path d="M 250 450 C 240 470 250 490 272 492" fill="none" stroke="#c87c49" stroke-width="5" stroke-linecap="round" />
        <path d="M 230 262 C 250 250 262 256 270 268" fill="none" stroke="#c87c49" stroke-width="5" stroke-linecap="round" />
        <path d="M 388 250 C 420 252 446 268 456 284" fill="none" stroke="#c87c49" stroke-width="4.6" stroke-linecap="round" />
        <!-- brew boiler -->
        <rect x="146" y="250" width="84" height="152" rx="22" fill="url(#sm-copper)" stroke="rgba(0,0,0,0.35)" />
        <rect x="144" y="320" width="88" height="6" rx="3" fill="#b6bdc5" />
        <rect x="178" y="240" width="20" height="12" rx="3" fill="#c89b54" />
        <!-- steam boiler -->
        <rect x="270" y="236" width="126" height="188" rx="34" fill="url(#sm-copper2)" stroke="rgba(0,0,0,0.35)" />
        <rect x="268" y="326" width="130" height="7" rx="3.5" fill="#b6bdc5" />
        <rect x="312" y="224" width="26" height="14" rx="4" fill="#c89b54" />
        <!-- PID board -->
        <rect x="246" y="142" width="108" height="58" rx="6" fill="#1c493b" stroke="#2f6f5b" stroke-width="1.6" />
        <rect x="258" y="160" width="26" height="26" rx="2" fill="#101317" />
        <rect x="292" y="152" width="18" height="14" rx="2" fill="#101317" />
        <rect x="316" y="170" width="24" height="14" rx="2" fill="#0c1114" />
        <circle cx="264" cy="152" r="3" fill="#6ef7c4" />
        <circle cx="276" cy="152" r="3" fill="#ffb454" />
        <circle cx="344" cy="192" r="3" fill="#6ef7c4" />
        <!-- rotary pump -->
        <rect x="184" y="438" width="92" height="42" rx="18" fill="#3b424c" stroke="rgba(255,255,255,0.12)" />
        <rect x="276" y="444" width="30" height="30" rx="8" fill="#c89b54" />
        <rect x="304" y="434" width="10" height="20" rx="3" fill="#c89b54" />
        <!-- labels -->
        <g class="sm-labels">
          <text x="182" y="300" text-anchor="middle">Brew boiler · 0.8 L</text>
          <text x="332" y="226" text-anchor="middle">Steam boiler · 1.6 L</text>
          <text x="300" y="136" text-anchor="middle">PID controller</text>
          <text x="232" y="496" text-anchor="middle">Rotary pump</text>
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.static-machine {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 70px 3vw 56px;
}
.static-machine svg {
  width: min(680px, 100%);
  height: auto;
  max-height: 100%;
}
@media (min-width: 921px) {
  /* leave room for the hero headline on the left */
  .static-machine { padding-left: clamp(400px, 33vw, 520px); }
}
.sm-badge {
  font-family: 'Bodoni Moda', Georgia, serif;
  font-weight: 600;
  font-size: 20px;
  letter-spacing: 3px;
  fill: #e6c286;
}
.sm-dial {
  font-family: 'Geist Mono', monospace;
  font-size: 8.5px;
  fill: rgba(26, 30, 36, 0.75);
}
.sm-pid {
  font-family: 'Geist Mono', monospace;
  font-size: 16px;
  font-weight: 600;
  fill: #8cf2ce;
}
.sm-labels text {
  font-family: Switzer, sans-serif;
  font-size: 12.5px;
  font-weight: 600;
  fill: #f3f6f9;
  paint-order: stroke;
  stroke: rgba(14, 17, 22, 0.92);
  stroke-width: 5px;
  stroke-linejoin: round;
}
@media (max-width: 920px) {
  .static-machine { padding: 84px 4vw 118px; }
}
@media (max-height: 480px) {
  .static-machine { padding: 40px 4vw 44px; }
}
</style>
