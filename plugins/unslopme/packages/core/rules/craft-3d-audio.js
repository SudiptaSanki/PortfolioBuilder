/**
 * Craft checks for 3D, WebGL, motion, and audio.
 *
 * These are not style opinions: a primitive shape used as a mascot, a WebGL
 * context that never disposes, audio that starts without consent, and motion
 * that ignores `prefers-reduced-motion` are all defects a reviewer will find.
 */

import { createFinding } from '../lib/findings.js';
import { buildLineIndex, lineAt, excerpt } from '../lib/text.js';
import { STATIC_UI_RULES } from './craft-static-ui.js';
import { INTERACTION_RULES } from './craft-interaction.js';
import { RESTRAINT_RULES } from './craft-restraint.js';

function findAll(text, pattern) {
  const flags = pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`;
  const regex = new RegExp(pattern.source, flags);
  const results = [];
  let match;
  while ((match = regex.exec(text))) {
    results.push({ index: match.index, text: match[0], groups: match.slice(1) });
    if (match.index === regex.lastIndex) regex.lastIndex += 1;
    if (results.length > 200) break;
  }
  return results;
}

function evidenceFor(file, index, note, radius = 60) {
  return {
    file: file.label,
    line: lineAt(file.lineStarts || buildLineIndex(file.content), index) + (file.lineOffset || 0),
    snippet: excerpt(file.content, index, radius),
    value: note,
  };
}

const PRIMITIVE = /(?:new\s+THREE\.)?(Box|Sphere|Cone|Cylinder|Capsule|Icosahedron|Octahedron|Dodecahedron|Tetrahedron|TorusKnot|Torus)Geometry/;
const CHARACTER_HINT = /character|avatar|mascot|persona|hero[-_ ]?figure|buddy|friend|creature|puppet/i;
const WEBGL_RENDERER = /new\s+THREE\.WebGLRenderer|<Canvas\b|createRenderer\(/;
const THREE_SCENE = /new\s+THREE\.(?:Scene|Mesh|Group)\b|<mesh\b|<primitive\b/;
const ANIMATION_LOOP = /requestAnimationFrame|setAnimationLoop/;
const ANIMATION_CSS = /@keyframes|animation\s*:|transition\s*:[^;]*\d{3,}ms/i;
const REDUCED_MOTION = /prefers-reduced-motion/i;
const AUDIO_CONTEXT = /new\s+(?:window\.)?(?:AudioContext|webkitAudioContext)\(|\.play\(\)/;
const AUDIO_TOGGLE = /sound[-_ ]?toggle|audio[-_ ]?toggle|mute|muted|sound(?:On|Off)|audioEnabled|opt[-_ ]?in/i;
const AUTOPLAY = /<audio[^>]*\bautoplay\b|<video[^>]*\bautoplay\b/i;

/** The craft checklist used by the CLI docs and MCP tools. */
export function craftChecklist() {
  return [
    {
      area: '3D',
      items: [
        'Characters are scanned humans, wool dolls, sculpted GLB models, or photography. No box, sphere, cone, capsule, or torus-knot mascots.',
        'Renderer, geometries, materials, and textures are disposed on unmount; the animation loop is cancelled.',
        'A context-loss handler exists and restores or degrades gracefully.',
        'Canvases carry a label or are marked decorative, and provide fallback content.',
        'The scene has a static, useful poster frame for reduced-motion visitors.',
      ],
    },
    {
      area: 'Motion',
      items: [
        'Every animation is guarded by `@media (prefers-reduced-motion: no-preference)` or a reduced-motion check.',
        'No autoplaying parallax or scroll hijacking. Scroll-linked motion is optional and interruptible.',
        'Hover-only information is also available on focus and on touch.',
      ],
    },
    {
      area: 'Audio',
      items: [
        'Audio never starts without a visible opt-in control, and the control persists on screen.',
        'The AudioContext is created or resumed inside a user gesture.',
        'The page is fully usable and understandable with sound off, and the toggle shows state.',
      ],
    },
    {
      area: '2D craft',
      items: [
        'One focal anchor per view, with type scale and spacing carrying the hierarchy.',
        'Imagery is real or intentionally generated, not a blurred placeholder shape.',
        'Controls have visible focus states and real hover, active, and disabled states.',
      ],
    },
    {
      area: 'Static UI',
      items: [
        'Hero media is a real capture or a layered scene, never an empty box with a gradient.',
        'Product shots sit in a real device or browser frame with one consistent radius and shadow.',
        'No placeholder image service (placehold.co and friends) in shipped markup.',
      ],
    },
    {
      area: 'Layout safety',
      items: [
        '`documentElement.scrollWidth` equals `innerWidth` at 1440, 390 and 844 wide.',
        'Containers use `width: min(100% - 2rem, 1200px)`, not a fixed pixel width.',
        'Body copy sets `overflow-wrap: anywhere` where a long URL or handle can appear.',
      ],
    },
    {
      area: 'Interaction states',
      items: [
        'Every button, link and clickable card changes visibly on hover and on `:focus-visible`, measured as a computed-style or transform delta rather than assumed from a `:hover` rule.',
        'Hover is never the only way to reach information: focus and touch expose the same thing.',
        'Motion stays under 200ms on a control and runs once, not in a loop.',
      ],
    },
    {
      area: 'Streaming layout',
      items: [
        'A streamed answer, live feed or results list reserves its space with `min-height`, `aspect-ratio` or `contain-intrinsic-size`.',
        'Cumulative layout shift on load stays under 0.1, and the growing region never sits under the button a reader is aiming at.',
        'New rows arrive at the end of the reserved block and announce through a polite live region.',
      ],
    },
  ];
}

export const CRAFT_RULES = [
  {
    id: 'primitive-character',
    title: 'Primitive geometry used as a character',
    area: '3D',
    severity: 'medium',
    weight: 5,
    description:
      'A sphere, box, capsule, or torus knot standing in for a person, mascot, or creature reads as programmer art. It is the fastest way to lose a non-technical audience.',
    fix:
      'Use a scanned human, a wool doll photograph, a sculpted GLB model, or a real object from the brand. If the scene is abstract, keep it abstract and do not label the primitive as a character.',
    detect(ctx) {
      const hits = [];
      for (const file of ctx.allFiles) {
        if (!['script', 'component', 'markup'].includes(file.kind)) continue;
        const text = file.content;
        const usesCharacterHint = CHARACTER_HINT.test(text);
        for (const match of findAll(text, PRIMITIVE)) {
          const windowStart = Math.max(0, match.index - 400);
          const windowText = text.slice(windowStart, match.index + 400);
          const nearCharacter = CHARACTER_HINT.test(windowText) || CHARACTER_HINT.test(file.relPath);
          if (!usesCharacterHint && !nearCharacter) continue;
          if (!nearCharacter) continue;
          hits.push(evidenceFor(file, match.index, `${match.groups[0] || 'primitive'} geometry near a character reference`));
        }
      }
      return hits;
    },
  },
  {
    id: 'webgl-disposal',
    title: 'WebGL resources are never disposed',
    area: '3D',
    severity: 'high',
    weight: 6,
    description:
      'A WebGL renderer, its geometries, materials, and textures, plus the animation loop, must be released when the component unmounts. Without disposal a single-page app leaks GPU memory until the context is lost.',
    fix:
      'Call `renderer.dispose()`, `geometry.dispose()`, `material.dispose()`, `texture.dispose()` in the cleanup path, cancel the animation frame or call `setAnimationLoop(null)`, and listen for `webglcontextlost`.',
    detect(ctx) {
      const hits = [];
      for (const file of ctx.allFiles) {
        if (!['script', 'component'].includes(file.kind)) continue;
        const text = file.content;
        const renderer = findAll(text, WEBGL_RENDERER);
        const scene = findAll(text, THREE_SCENE);
        if (!renderer.length && !scene.length) continue;
        const dispose = findAll(text, /\.dispose\s*\(/);
        const loop = findAll(text, ANIMATION_LOOP);
        const cancel = findAll(text, /cancelAnimationFrame|setAnimationLoop\s*\(\s*null|clearInterval/);
        if (renderer.length && !dispose.length) {
          hits.push(evidenceFor(file, renderer[0].index, 'renderer created without dispose()'));
        } else if (scene.length && dispose.length < 1) {
          hits.push(evidenceFor(file, scene[0].index, 'scene objects created without dispose()'));
        }
        if (loop.length && renderer.length && !cancel.length) {
          hits.push(evidenceFor(file, loop[0].index, 'animation loop started without cancellation'));
        }
      }
      return hits;
    },
  },
  {
    id: 'webgl-context-loss',
    title: 'No WebGL context-loss handling',
    area: '3D',
    severity: 'low',
    weight: 3,
    description:
      'Mobile browsers drop WebGL contexts when memory is tight or the tab is backgrounded. Without a handler the canvas freezes or goes black with no recovery.',
    fix: 'Listen for `webglcontextlost` (prevent default), pause the loop, then rebuild on `webglcontextrestored`.',
    detect(ctx) {
      const hits = [];
      for (const file of ctx.allFiles) {
        if (!['script', 'component'].includes(file.kind)) continue;
        if (!WEBGL_RENDERER.test(file.content)) continue;
        if (/webglcontextlost|contextlost/i.test(file.content)) continue;
        hits.push(evidenceFor(file, 0, 'WebGL renderer without context-loss handling', 40));
      }
      return hits;
    },
  },
  {
    id: 'audio-autoplay',
    title: 'Audio starts without an opt-in control',
    area: 'Audio',
    severity: 'high',
    weight: 5,
    description:
      'Autoplaying audio, or creating an AudioContext on load, takes control from the visitor. Browsers block it, and when it does play it is jarring and inaccessible.',
    fix:
      'Show a visible sound toggle. Create or resume the AudioContext inside the click handler, remember the choice, and keep the page fully usable with sound off.',
    detect(ctx) {
      const hits = [];
      const hasToggle = ctx.allFiles.some((file) => ['script', 'component', 'markup'].includes(file.kind) && AUDIO_TOGGLE.test(file.content));
      for (const file of ctx.allFiles) {
        if (!['script', 'component', 'markup'].includes(file.kind)) continue;
        for (const match of findAll(file.content, AUTOPLAY)) {
          const close = file.content.indexOf('>', match.index);
          const tagText = file.content.slice(match.index, close === -1 ? match.index + match.text.length : close + 1);
          if (/\bmuted\b/i.test(tagText)) continue;
          hits.push(evidenceFor(file, match.index, 'autoplay media element'));
        }
        for (const match of findAll(file.content, AUDIO_CONTEXT)) {
          if (hasToggle) continue;
          hits.push(evidenceFor(file, match.index, 'audio started without a visible toggle'));
        }
      }
      return hits;
    },
  },
  {
    id: 'reduced-motion',
    title: 'Motion ignores prefers-reduced-motion',
    area: 'Motion',
    severity: 'medium',
    weight: 5,
    description:
      'Animation and long transitions that run regardless of the user setting can cause dizziness and nausea. It is also the first thing an accessibility review checks on a 3D page.',
    fix:
      'Wrap decorative animation in `@media (prefers-reduced-motion: no-preference)`, or gate the render loop on `matchMedia("(prefers-reduced-motion: reduce)")` and show a static frame.',
    detect(ctx) {
      const hasMotion = ctx.allFiles.some((file) => ANIMATION_CSS.test(file.content) || ANIMATION_LOOP.test(file.content));
      if (!hasMotion) return [];
      const handled = ctx.allFiles.some((file) => REDUCED_MOTION.test(file.content));
      if (handled) return [];
      const hits = [];
      for (const file of ctx.allFiles) {
        if (!['style', 'script', 'component'].includes(file.kind)) continue;
        const match = findAll(file.content, /@keyframes|animation\s*:|requestAnimationFrame|setAnimationLoop/)[0];
        if (match) hits.push(evidenceFor(file, match.index, 'motion without a reduced-motion guard'));
      }
      return hits;
    },
  },
  {
    id: 'canvas-a11y',
    title: 'Canvas has no accessible name or fallback',
    area: '2D craft',
    severity: 'low',
    weight: 3,
    description:
      'A bare canvas is an empty rectangle to a screen reader. Without a name or fallback it announces nothing about the content or its purpose.',
    fix: 'Add `role="img"` and a descriptive `aria-label`, or mark it decorative with `aria-hidden="true"`, and include fallback text inside the element.',
    detect(ctx) {
      const hits = [];
      for (const file of ctx.allFiles) {
        if (!['markup', 'component'].includes(file.kind)) continue;
        const canvases = findAll(file.content, /<canvas\b[^>]*>/i);
        for (const match of canvases) {
          const tag = match.text;
          if (/aria-label|aria-labelledby|role="img"|aria-hidden="true"|role="presentation"/i.test(tag)) continue;
          hits.push(evidenceFor(file, match.index, 'canvas without accessible name'));
        }
      }
      return hits;
    },
  },
  ...STATIC_UI_RULES,
  ...INTERACTION_RULES,
  ...RESTRAINT_RULES,
];

export function craftRuleIds() {
  return CRAFT_RULES.map((rule) => rule.id);
}

/**
 * Run craft checks.
 * @param {object} ctx
 * @param {{only?: string[]}} [options]
 */
export function runCraftChecks(ctx, options = {}) {
  const only = Array.isArray(options.only) && options.only.length ? new Set(options.only) : options.only instanceof Set && options.only.size ? options.only : null;
  const findings = [];
  for (const rule of CRAFT_RULES) {
    if (only && !only.has(rule.id)) continue;
    let hits = [];
    try {
      hits = rule.detect(ctx) || [];
    } catch {
      hits = [];
    }
    if (!hits.length) continue;
    findings.push(
      createFinding({
        id: rule.id,
        title: rule.title,
        category: 'craft',
        severity: rule.severity,
        weight: rule.weight,
        message: rule.description,
        fix: rule.fix,
        evidence: hits,
        count: hits.length,
        source: 'craft',
        tags: ['craft', rule.area],
      }),
    );
  }
  return findings;
}

