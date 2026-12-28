/* ============================================================
   Loaders & Progress Bench — component kit (Pack 20)

   Mounts one module into any container, hands back a destroy()
   that leaves no nodes, styles, listeners, timers or observers
   behind, and builds the three drop-in code strings every module
   exports (HTML + CSS + Vanilla JS · Tailwind · React JSX).

   Every module owns five pieces:
     html  — the inner markup (no wrapper div)
     css   — scoped with the module's own root class
     setup — a self-contained function (root) => cleanup
     twHtml / twCss — the Tailwind build's markup + state CSS

   `setup` is serialised into the snippets with Function#toString,
   so it may only touch its argument and browser globals.
   ============================================================ */

export const INK = {
  base: '#0F1216',
  panel: '#161B22',
  line: '#262E3A',
  cyan: '#22D3EE',
  cyanSoft: '#A5F3FC',
  cyanDeep: '#0E7490',
  mint: '#34D399',
  mintSoft: '#A7F3D0',
  amber: '#F59E0B',
  ink: '#E6EDF3',
  mute: '#94A3B8'
};

const camel = (name) => name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

const ATTRS = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  maxlength: 'maxLength',
  minlength: 'minLength',
  readonly: 'readOnly',
  contenteditable: 'contentEditable',
  spellcheck: 'spellCheck',
  autocomplete: 'autoComplete',
  autofocus: 'autoFocus',
  accesskey: 'accessKey',
  crossorigin: 'crossOrigin',
  datetime: 'dateTime',
  srcset: 'srcSet',
  usemap: 'useMap',
  viewbox: 'viewBox',
  preserveaspectratio: 'preserveAspectRatio',
  gradientunits: 'gradientUnits',
  gradienttransform: 'gradientTransform',
  patternunits: 'patternUnits',
  clippathunits: 'clipPathUnits',
  maskunits: 'maskUnits',
  maskcontentunits: 'maskContentUnits',
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'fill-opacity': 'fillOpacity',
  'stroke-opacity': 'strokeOpacity',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  'clip-path': 'clipPath',
  'mix-blend-mode': 'mixBlendMode',
  'flood-color': 'floodColor',
  'flood-opacity': 'floodOpacity',
  'basefrequency': 'baseFrequency',
  'numoctaves': 'numOctaves',
  'stddeviation': 'stdDeviation',
  'color-interpolation-filters': 'colorInterpolationFilters',
  'primitiveunits': 'primitiveUnits',
  'referrerpolicy': 'referrerPolicy',
  'loading': 'loading',
  'decoding': 'decoding'
};

/** Turn authored HTML into JSX. Element ids are kept because SVG makes
 *  references to them (clipPath, mask, gradients); a duplicate instance
 *  resolves to the first match, whose geometry is identical. */
export function htmlToJsx(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s([a-zA-Z][a-zA-Z0-9]*(?:-[a-zA-Z0-9]+)+)=/g, (match, name) => {
      if (name.startsWith('data-') || name.startsWith('aria-')) return match;
      const mapped = ATTRS[name] || camel(name);
      return ` ${mapped}=`;
    })
    .replace(/\sclass=/g, ' className=');
}

function templateSafe(text, label) {
  if (text.includes('`')) throw new Error(`${label}: authored code contains a backtick`);
  if (text.includes('${')) throw new Error(`${label}: authored code contains \${`);
  if (/\sstyle=/.test(text)) throw new Error(`${label}: authored markup uses a style attribute`);
}

function indent(text, spaces) {
  const pad = ' '.repeat(spaces);
  return text
    .split('\n')
    .map((line) => (line.trim() ? pad + line : line))
    .join('\n');
}

/** Mount one module. Returns { root, meta, destroy }. */
export function mountComponent(def, container, options = {}) {
  if (!container || !container.appendChild) throw new Error('mount(container): a container element is required');
  const { meta, html, css, setup, rootClass } = def;

  const style = document.createElement('style');
  style.setAttribute('data-fx-style', meta.slug);
  style.textContent = css;

  const root = document.createElement('div');
  root.className = `fx-root ${rootClass}`;
  root.setAttribute('data-fx', meta.slug);
  root.innerHTML = html;

  container.appendChild(style);
  container.appendChild(root);

  let cleanup = null;
  try {
    cleanup = setup(root, options) || null;
  } catch (error) {
    console.error(`[${meta.slug}] setup failed`, error);
  }

  let destroyed = false;
  return {
    root,
    meta,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      try {
        if (typeof cleanup === 'function') cleanup();
      } catch (error) {
        console.error(`[${meta.slug}] cleanup failed`, error);
      }
      root.remove();
      style.remove();
    }
  };
}

/** Build the drop-in strings for a module definition. */
export function buildCode(def) {
  const { meta, html, css, setup, rootClass, twHtml, twCss } = def;
  templateSafe(html, `${meta.slug} html`);
  templateSafe(css, `${meta.slug} css`);
  templateSafe(twHtml, `${meta.slug} twHtml`);
  templateSafe(twCss, `${meta.slug} twCss`);
  if (/[{}]/.test(html.replace(/<!--[\s\S]*?-->/g, ''))) {
    throw new Error(`${meta.slug}: markup contains braces, which break JSX text`);
  }

  const setupSrc = setup.toString();
  const jsx = htmlToJsx(html);
  /* The Tailwind wrapper carries only the root class, so give it the module's
     base rule as well: the utilities describe the inside, the base rule sizes
     the mount point. */
  const baseMatch = new RegExp('\\.' + rootClass + '\\{[^}]*\\}').exec(css);
  const tailwindCss = (baseMatch ? baseMatch[0] + '\n' : '') + twCss;

  const markup = `<div id="fx-${meta.slug}" class="${rootClass}">\n${indent(html.trim(), 2)}\n</div>`;

  const js = `/* setup(root) returns a cleanup function — call it before you remove the node. */
const destroy = (${setupSrc})(root, {});

/* Later, when the node leaves the page: */
// destroy();`;

  const htmlCssJs = `<!-- ${meta.name} · ${meta.family || meta.group}
     Drop-in: one wrapper, the scoped CSS, then the vanilla JS.
     One instance per page — or change the id. -->
${markup}

<style>
${css.trim()}
</style>

<script>
(() => {
  const root = document.getElementById('fx-${meta.slug}');
  if (!root) return;

  /* setup(root) returns a cleanup function — call it before you remove the node. */
  const destroy = (${setupSrc})(root, {});
  window.fxDestroy = destroy;
})();
</script>
`;

  const tailwind = `<!-- ${meta.name} · ${meta.family || meta.group}
     Tailwind build. Utilities carry layout, colour and type;
     the style block keeps only the keyframes, state hooks and
     rules that utilities cannot express. Tailwind v3 or v4. -->
<div id="fx-${meta.slug}-tw" class="${rootClass} ${def.twRoot || ''}">
${indent(twHtml.trim(), 2)}
</div>

<style>
${tailwindCss.trim()}
</style>

<script>
(() => {
  const root = document.getElementById('fx-${meta.slug}-tw');
  if (!root) return;

  const destroy = (${setupSrc})(root, {});
  window.fxDestroy = destroy;
})();
</script>
`;

  const reactJsx = `// ${meta.name} · ${meta.family || meta.group}
// Zero dependencies beyond React itself. The effect runs the same
// setup the vanilla build uses, and its return value is the cleanup.
import { useEffect, useRef } from 'react';

const CSS = \`
${css.trim()}
\`;

${setupSrc}

export default function ${def.componentName}() {
  const host = useRef(null);

  useEffect(() => {
    const root = host.current;
    if (!root) return undefined;
    return setup(root, {});
  }, []);

  return (
    <>
      <style>{CSS}</style>
      <div ref={host} className="${rootClass}">
${indent(jsx.trim(), 8)}
      </div>
    </>
  );
}
`;

  return { html: markup, css, js, htmlCssJs, tailwind, react: reactJsx, reactJsx };
}

/** Common mount helper every module uses. */
export function define(def) {
  const code = buildCode(def);
  return {
    id: def.meta.slug,
    name: def.meta.name,
    group: def.meta.family || def.meta.group,
    summary: def.meta.blurb,
    previewHtml: def.html,
    meta: def.meta,
    code,
    mount(container, options = {}) {
      return mountComponent(def, container, options);
    },
    def
  };
}
