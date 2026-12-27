/**
 * The 1.3.0 gates: the pairs of checks that a screenshot cannot pass for you.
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
