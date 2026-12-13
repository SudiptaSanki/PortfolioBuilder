/* ============================================================
   Ghost Type & Blueprint — component kit
   Mounts one component into any container, gives back a destroy()
   that leaves no nodes, styles, listeners, timers or observers
   behind, and builds the three drop-in code strings that every
   module exports (HTML + CSS + Vanilla JS · Tailwind · React JSX).

   Each component module owns three pieces:
     html  — the inner markup (no wrapper div)
     css   — scoped with the component's own root class
     setup — a self-contained function (root) => cleanup

   `setup` is serialised into the snippets with Function#toString,
   so it may only touch its argument and browser globals.
   ============================================================ */

export const INK = {
  bg: '#0E0E0E',
  panel: '#141414',
  raise: '#1A1A1A',
  line: 'rgba(237,235,230,.12)',
  bone: '#EDEBE6',
  mute: '#8C8D87',
  cyan: '#7FD8E8',
  amber: '#E3A65C'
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
  usemap: 'useMap'
};

/** Turn authored HTML into JSX. Ids are dropped: a React component may
 *  appear more than once and the setup hooks run on the ref, not an id. */
export function htmlToJsx(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\sid=("[^"]*"|'[^']*')/g, '')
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

/** Mount one component. Returns { root, meta, destroy }. */
export function mountComponent(def, container, options = {}) {
  if (!container || !container.appendChild) throw new Error('mount(container): a container element is required');
  const { meta, html, css, setup, rootClass } = def;

  const style = document.createElement('style');
  style.setAttribute('data-gx-style', meta.slug);
  style.textContent = css;

  const root = document.createElement('div');
  root.className = `gx-root ${rootClass}`;
  root.setAttribute('data-gx', meta.slug);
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

/** Build the three drop-in strings for a component definition. */
export function buildCode(def) {
  const { meta, html, css, setup, rootClass, twHtml, twCss } = def;
  templateSafe(html, `${meta.slug} html`);
  templateSafe(css, `${meta.slug} css`);
  templateSafe(twHtml, `${meta.slug} twHtml`);
  templateSafe(twCss, `${meta.slug} twCss`);
  if (/{|}/.test(html.replace(/<!--[\s\S]*?-->/g, ''))) {
    throw new Error(`${meta.slug}: markup contains braces, which break JSX text`);
  }

  const setupSrc = setup.toString();
  const jsx = htmlToJsx(html);

  const htmlCssJs = `<!-- ${meta.name} · ${meta.group}
     Drop-in: one wrapper, the scoped CSS, then the vanilla JS.
     One instance per page — or change the id. -->
<div id="gx-${meta.slug}" class="${rootClass}">
${indent(html.trim(), 2)}
</div>

<style>
${css.trim()}
</style>

<script>
(() => {
  const root = document.getElementById('gx-${meta.slug}');
  if (!root) return;

  /* setup(root) returns a cleanup function — call it before you remove the node. */
  const destroy = (${setupSrc})(root, {});
  window.gxDestroy = destroy;
})();
</script>
`;

  const tailwind = `<!-- ${meta.name} · ${meta.group}
     Tailwind build. The utilities carry layout, colour and type;
     the small style block keeps the keyframes, state hooks and canvas rules
     that utilities cannot express. Requires Tailwind CSS (v3 or v4). -->
<div id="gx-${meta.slug}-tw" class="${rootClass} ${def.twRoot || ''}">
${indent(twHtml.trim(), 2)}
</div>

<style>
${twCss.trim()}
</style>

<script>
(() => {
  const root = document.getElementById('gx-${meta.slug}-tw');
  if (!root) return;

  const destroy = (${setupSrc})(root, {});
  window.gxDestroy = destroy;
})();
</script>
`;

  const reactJsx = `// ${meta.name} · ${meta.group}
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

  return { htmlCssJs, tailwind, reactJsx };
}

/** Common mount helper every module uses. */
export function define(def) {
  return {
    meta: def.meta,
    code: buildCode(def),
    mount(container, options = {}) {
      return mountComponent(def, container, options);
    },
    def
  };
}
