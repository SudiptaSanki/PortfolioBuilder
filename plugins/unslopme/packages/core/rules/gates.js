/**
 * The 1.4.0 gates: the pairs of checks that a screenshot cannot pass for you.
 *
 * A static rule reads the source. A runtime gate measures the rendered page in
 * headless Chromium. Each gate below lists both halves, so an agent, a bot or a
 * CI job can run the same definition the CLI and the site describe.
 *
 *  - Hover-Delta: every button, link and card must change at least one visible
 *    computed property under the pointer or on keyboard focus. ns-ui gates its
 *    own registry this way.
 *  - Zero-CLS Streaming & Reduced Motion: a live or streamed container must
 *    reserve its space, cumulative layout shift stays under 0.1, and a canvas
 *    render loop must stop when reduced motion is requested.
 */

export const GATE_THRESHOLDS = {
  cls: 0.1,
  clsWarn: 0.05,
  hoverProps: [
    'transform',
    'background-color',
    'color',
    'border-color',
    'box-shadow',
    'opacity',
    'filter',
    'outline',
    'text-decoration',
    'letter-spacing',
    'clip-path',
  ],
  framesPer600ms: 18,
  touchTarget: 44,
};

export const GATES = [
  {
    id: 'hover-delta',
    name: 'Hover-Delta Gate',
    inspiredBy: 'ns-ui (github.com/nikolas-sapa/ns-ui)',
    summary:
      'A control that looks identical at rest and under the pointer is a picture of a control. The gate hovers each button, link and card, then focuses it, and compares the visible computed properties against the resting state.',
    runtime: ['hover-delta'],
    static: ['flat-hover-state'],
    threshold: 'Every measured control changes at least one of transform, background, colour, border, shadow, opacity, outline, underline, tracking or clip-path.',
    failsWhen:
      'A control reports no visible delta on hover and none on focus, or its only hover declaration is `cursor: pointer`.',
    fix:
      'Add one visible change on `:hover` and one on `:focus-visible` — fill, border, a 1 to 2% scale, a small translate, an underline or a shadow — under 200ms, and keep the focus ring.',
    measure: 'Playwright moves a real pointer to the control, waits for the transition, and reads `getComputedStyle` on the element and up to three children.',
  },
  {
    id: 'zero-cls-streaming',
    name: 'Zero-CLS Streaming & Reduced-Motion Gate',
    inspiredBy: 'affectUI (affectui.com) and easy-3dkit (github.com/Agrim-Sigdel/easy-3dkit)',
    summary:
      'A streamed answer, feed or result list that grows after paint moves everything below it, and a canvas loop that ignores the motion preference keeps drawing for someone who asked it to stop. The gate reads layout-shift entries, inspects live containers for reserved space, and counts animation frames under emulated reduced motion.',
    runtime: ['layout-shift', 'streaming-container', 'canvas-motion'],
    static: ['uncontained-stream', 'reduced-motion', 'motion-library-reduced-motion'],
    threshold: 'Cumulative layout shift under 0.1, every live container reserving height or containment, and under 18 canvas frames per 600ms with reduced motion on.',
    failsWhen:
      'CLS reaches 0.1, a live or streaming container reserves no height, or a visible canvas keeps drawing more than 18 frames in 600ms with `prefers-reduced-motion: reduce`.',
    fix:
      'Reserve the streaming region with `min-height`, `aspect-ratio` or `contain-intrinsic-size`; insert rows at the end of the reserved block; gate the render loop on `matchMedia("(prefers-reduced-motion: reduce)")` and draw one static frame instead.',
    measure: 'A PerformanceObserver records layout-shift entries from first paint, a probe reads computed min-height, aspect-ratio and containment on live containers, and a wrapped requestAnimationFrame counts frames under emulated reduced motion.',
  },
  {
    id: 'restraint-cssom',
    name: 'Radical Restraint & CSSOM Craft Gate',
    inspiredBy: 'Radical Restraint (2026-12-23) and ui-skills.com craft rules (2026-12-24)',
    summary:
      'A hero buried under fake telemetry, KPI strips, pill walls and ALL-CAPS eyebrows spends its attention on interface noise instead of the work. And three quiet CSS habits break real devices: :hover rules that latch after a tap, ease-in and scale(0) opens, sluggish transitions, dialogs that chain-scroll the page behind them, and tap targets under 44px. The gate counts the HUD clutter at the source, reads the live CSSOM for hover wrapping, timing curves, overscroll containment and target size, and presses each sampled control with a real pointer to confirm it answers.',
    runtime: ['touch-targets', 'hover-media-query', 'ease-in-transition', 'dialog-overscroll', 'transition-timing', 'active-feedback'],
    static: ['fake-hud-telemetry', 'hud-stat-strip', 'pill-wall-cluster', 'allcaps-eyebrow', 'hover-outside-hover-media', 'ease-in-motion', 'dialog-missing-overscroll', 'touch-target-undersized'],
    threshold: 'No fake telemetry, hero KPI strip, 5+ pill wall or ALL-CAPS eyebrow; every :hover rule sits inside @media (hover: hover); no ease-in open or scale(0); transitions stay at or under 700ms with delays under 250ms; every dialog or drawer carries overscroll-behavior: contain; every interactive target is at least 44×44px; every pressed control shows a visible :active state.',
    failsWhen: 'A coordinate, bearing, clock or figure label appears as chrome; 4+ stat tiles or 5+ pills stack in the hero; an eyebrow is ALL CAPS; :hover leaks outside (hover: hover); ease-in or scale(0) opens an element; a transition runs past 700ms; a dialog lacks overscroll-behavior: contain; a tap target measures under 44px; a pressed control looks identical to its hovered state.',
    fix: 'Cut the HUD: one wordmark, one headline and one control (the scene itself). Wrap every :hover block in @media (hover: hover). Use ease-out or a spring and never scale(0). Add overscroll-behavior: contain to dialogs and drawers. Give every button, tab, icon link and input a 44×44px minimum hit area.',
    measure: 'Static rules read the markup and stylesheets; the runtime half walks document.styleSheets (CSSOM) for :hover outside hover media queries, ease-in, scale(0) and slow transition timing and dialog overscroll rules, measures getBoundingClientRect() on every interactive control, and holds each sampled control down with a real pointer to compare its pressed and hovered computed styles.',
  },
];

export function gateIds() {
  return GATES.map((gate) => gate.id);
}

export function getGate(id) {
  return GATES.find((gate) => gate.id === id) || null;
}

/** Every rule id a gate covers, static and runtime. */
export function gateCheckIds() {
  return GATES.flatMap((gate) => [...gate.static, ...gate.runtime]);
}

/** Markdown catalogue for MCP resources, docs and the site. */
export function gatesMarkdown() {
  const lines = ['# The UnslopMe gates', '', 'The checks a screenshot cannot pass for you.', ''];
  for (const gate of GATES) {
    lines.push(`## ${gate.name}`, '');
    lines.push(gate.summary, '');
    lines.push(`- **Inspired by:** ${gate.inspiredBy}`);
    lines.push(`- **Static rules:** ${gate.static.map((id) => '`' + id + '`').join(', ')}`);
    lines.push(`- **Runtime checks:** ${gate.runtime.map((id) => '`' + id + '`').join(', ')}`);
    lines.push(`- **Passes when:** ${gate.threshold}`);
    lines.push(`- **Fails when:** ${gate.failsWhen}`);
    lines.push(`- **How it measures:** ${gate.measure}`);
    lines.push(`- **Fix:** ${gate.fix}`);
    lines.push('');
  }
  lines.push('Run the runtime half with `npx unslopme-verify --dir <build>` or `--url <page>`.');
  lines.push('');
  return lines.join('\n');
}
