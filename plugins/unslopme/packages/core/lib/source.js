/**
 * Project loading: turn a directory, a file, an HTML string, or an in-memory
 * set of sources into one analysable context.
 */

import { promises as fs } from 'node:fs';
import path from 'node:path';
import { buildLineIndex, lineAt } from './text.js';
import { parseStylesheet, extractFontFamilies } from './css.js';
import { tokenizeMarkup, classFrequency, extractHeadings, documentMeta, visibleText } from './markup.js';

export const DEFAULT_IGNORE_DIRS = new Set([
  'node_modules', '.git', '.svn', '.hg', 'dist', 'build', 'out', '.next', '.nuxt',
  '.svelte-kit', '.astro', '.output', 'coverage', 'vendor', 'bower_components',
  '.cache', '.turbo', '.vercel', '.idea', '.gitbook', 'tmp', 'temp', '__snapshots__',
  '.yarn', '.pnpm-store', 'Pods', 'DerivedData', 'target',
  'test', 'tests', '__tests__', '__mocks__', 'spec', 'specs',
]);

const IGNORE_FILE = /^(package-lock\.json|yarn\.lock|pnpm-lock\.yaml|bun\.lockb|composer\.lock|Gemfile\.lock|\.DS_Store)$|\.(min|bundle)\.(js|css|mjs)$|\.map$/i;

export const KIND_BY_EXT = {
  '.html': 'markup',
  '.htm': 'markup',
  '.svg': 'markup',
  '.vue': 'component',
  '.svelte': 'component',
  '.astro': 'component',
  '.jsx': 'component',
  '.tsx': 'component',
  '.css': 'style',
  '.scss': 'style',
  '.sass': 'style',
  '.less': 'style',
  '.js': 'script',
  '.mjs': 'script',
  '.cjs': 'script',
  '.ts': 'script',
  '.mts': 'script',
  '.md': 'doc',
  '.mdx': 'doc',
  '.json': 'data',
  '.jsonc': 'data',
  '.sql': 'data',
  '.yml': 'data',
  '.yaml': 'data',
  '.toml': 'data',
};

const BINARY_EXTENSIONS = /\.(png|jpe?g|gif|webp|avif|ico|bmp|tiff?|woff2?|ttf|otf|eot|mp[34]|wav|ogg|webm|mov|avi|pdf|zip|gz|tgz|rar|7z|exe|dll|so|dylib|wasm|glb|gltf|hdr|exr)$/i;

const TEXT_EXTENSIONS = new Set(Object.keys(KIND_BY_EXT));

export function kindForPath(filePath) {
  const ext = path.extname(String(filePath)).toLowerCase();
  return KIND_BY_EXT[ext] || null;
}

/** Build a SourceFile record with precomputed line offsets. */
export function createSourceFile(input) {
  const content = String(input.content ?? '');
  const relPath = input.relPath || path.basename(String(input.path || 'source'));
  const kind = input.kind || kindForPath(relPath) || 'other';
  return {
    path: input.path || null,
    relPath,
    label: input.label || relPath,
    kind,
    ext: path.extname(relPath).toLowerCase(),
    content,
    lineStarts: buildLineIndex(content),
    lineOffset: input.lineOffset || 0,
    origin: input.origin || null,
  };
}

/** Reported (absolute) line for an offset inside a source file. */
export function reportedLine(file, offset) {
  return lineAt(file.lineStarts, offset) + (file.lineOffset || 0);
}

async function isFile(candidate) {
  try {
    const stat = await fs.lstat(candidate);
    return stat.isFile();
  } catch {
    return false;
  }
}

async function isDirectory(candidate) {
  try {
    const stat = await fs.lstat(candidate);
    return stat.isDirectory();
  } catch {
    return false;
  }
}

async function walk(directory, options, state) {
  const extraIgnore = options.ignoreDirs instanceof Set ? options.ignoreDirs : new Set(options.ignoreDirs || []);
  if (state.files.length >= state.maxFiles) {
    state.truncated = true;
    return;
  }
  let entries;
  try {
    entries = await fs.readdir(directory, { withFileTypes: true });
  } catch {
    return;
  }
  entries.sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    if (state.files.length >= state.maxFiles) {
      state.truncated = true;
      return;
    }
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (DEFAULT_IGNORE_DIRS.has(entry.name)) continue;
      if (extraIgnore.has(entry.name)) continue;
      if (state.depth >= (options.maxDepth ?? 16)) continue;
      state.depth += 1;
      await walk(full, options, state);
      state.depth -= 1;
      continue;
    }
    if (entry.isSymbolicLink()) {
      if (!options.followSymlinks) continue;
      const target = await fs.stat(full).catch(() => null);
      if (!target?.isFile()) continue;
    } else if (!entry.isFile()) {
      continue;
    }
    if (IGNORE_FILE.test(entry.name)) {
      state.skipped += 1;
      continue;
    }
    const ext = path.extname(entry.name).toLowerCase();
    if (BINARY_EXTENSIONS.test(entry.name) || !TEXT_EXTENSIONS.has(ext)) {
      state.skipped += 1;
      continue;
    }
    const ignored = options.ignore?.some((pattern) =>
      typeof pattern === 'string' ? full.includes(pattern) || entry.name === pattern : pattern.test?.(full),
    );
    if (ignored) {
      state.skipped += 1;
      continue;
    }
    state.files.push(full);
  }
}

function looksLikeMarkup(value) {
  return /<[a-z!][\s\S]*>/i.test(value) || /^\s*<!doctype/i.test(value);
}

/**
 * Resolve any accepted target into a list of `{path, relPath, content}`.
 *
 * Accepted targets:
 * - a directory path
 * - a file path
 * - an HTML/JSX string
 * - `{html, css, js, jsx, files: [{path, content}]}` for in-memory audits
 */
export async function resolveTarget(target, options = {}) {
  if (target && typeof target === 'object' && !Array.isArray(target)) {
    const entries = [];
    const push = (name, content, kindLabel) => {
      if (content == null || content === '') return;
      const relPath = kindLabel === 'html' ? (target.name || 'index.html') : `${target.name ? target.name.replace(/\.[^.]+$/, '') : 'source'}.${kindLabel}`;
      entries.push({ path: null, relPath, content: String(content) });
    };
    push('html', target.html, 'html');
    push('css', target.css, 'css');
    push('js', target.js, 'js');
    push('jsx', target.jsx, 'jsx');
    if (Array.isArray(target.files)) {
      for (const file of target.files) {
        if (!file || file.content == null) continue;
        entries.push({
          path: file.path || null,
          relPath: file.path || file.relPath || `file-${entries.length + 1}${file.ext ? `.${file.ext}` : '.html'}`,
          content: String(file.content),
        });
      }
    }
    return { root: null, label: target.label || 'memory', kind: 'memory', entries, stats: { skipped: 0, truncated: false } };
  }

  const raw = String(target ?? '').trim();
  if (!raw) throw new Error('A target path or source string is required.');

  if (await isDirectory(raw)) {
    const state = { files: [], skipped: 0, depth: 0, maxFiles: options.maxFiles ?? 5000, truncated: false };
    await walk(path.resolve(raw), options, state);
    state.files.sort();
    return {
      root: path.resolve(raw),
      label: path.resolve(raw),
      kind: 'directory',
      entries: state.files.map((file) => ({
        path: file,
        relPath: path.relative(path.resolve(raw), file).split(path.sep).join('/'),
        content: null,
      })),
      stats: { skipped: state.skipped, truncated: state.truncated },
    };
  }

  if (await isFile(raw)) {
    const file = path.resolve(raw);
    return {
      root: path.dirname(file),
      label: file,
      kind: 'file',
      entries: [{ path: file, relPath: path.basename(file), content: null, explicit: true }],
      stats: { skipped: 0, truncated: false },
    };
  }

  if (looksLikeMarkup(raw) || raw.includes('\n')) {
    return {
      root: null,
      label: 'inline',
      kind: 'inline',
      entries: [{ path: null, relPath: options.inlineName || 'inline.html', content: raw }],
      stats: { skipped: 0, truncated: false },
    };
  }

  const error = new Error(`Target not found: ${raw}`);
  error.code = 'ENOENT';
  throw error;
}

async function readEntry(entry, options) {
  if (entry.content != null) return entry.content;
  const stat = await fs.stat(entry.path).catch(() => null);
  if (!stat) return null;
  const limit = entry.explicit
    ? Math.max(options.maxFileSize ?? 0, 8 * 1024 * 1024)
    : (options.maxFileSize ?? 512 * 1024);
  if (stat.size > limit) return null;
  const buffer = await fs.readFile(entry.path).catch(() => null);
  if (!buffer) return null;
  if (buffer.includes(0)) return null;
  return buffer.toString('utf8');
}

/**
 * Build the analysis context from resolved entries.
 * Adds synthetic stylesheet/script files for inline blocks so every detector
 * sees one uniform stream of declarations.
 */
export async function buildProject(resolved, options = {}) {
  const files = [];
  for (const entry of resolved.entries) {
    const content = await readEntry(entry, options);
    if (content == null) continue;
    files.push(createSourceFile({ ...entry, content }));
  }

  const pseudo = [];
  const documents = [];
  for (const file of files) {
    if (!['markup', 'component'].includes(file.kind)) continue;
    const tokenized = tokenizeMarkup(file.content, { lineStarts: file.lineStarts });
    const headings = extractHeadings(file.content, tokenized.elements);
    const meta = documentMeta(file.content, tokenized.elements);
    const text = visibleText(file.content, tokenized);
    documents.push({ file, ...tokenized, headings, meta, text });

    let styleIndex = 0;
    for (const block of tokenized.blocks) {
      if (block.name === 'style') {
        styleIndex += 1;
        pseudo.push(
          createSourceFile({
            path: file.path,
            relPath: file.relPath,
            label: `${file.relPath}#style${styleIndex}`,
            kind: 'style',
            content: block.content,
            lineOffset: lineAt(file.lineStarts, block.start) - 1,
            origin: file.relPath,
          }),
        );
      } else if (block.name === 'script') {
        pseudo.push(
          createSourceFile({
            path: file.path,
            relPath: file.relPath,
            label: `${file.relPath}#script`,
            kind: 'script',
            content: block.content,
            lineOffset: lineAt(file.lineStarts, block.start) - 1,
            origin: file.relPath,
          }),
        );
      }
    }

    // Inline style attributes are their own tiny stylesheets.
    let inlineIndex = 0;
    for (const element of tokenized.elements) {
      if (!element.attrs.style) continue;
      inlineIndex += 1;
      pseudo.push(
        createSourceFile({
          path: file.path,
          relPath: file.relPath,
          label: `${file.relPath}#inline${inlineIndex}`,
          kind: 'style',
          content: element.attrs.style,
          lineOffset: element.line - 1,
          origin: file.relPath,
        }),
      );
    }
  }

  const allFiles = [...files, ...pseudo];
  const styleFiles = allFiles.filter((file) => file.kind === 'style');
  const scriptFiles = allFiles.filter((file) => file.kind === 'script' || file.kind === 'component');
  const markupFiles = files.filter((file) => file.kind === 'markup' || file.kind === 'component');
  const docFiles = files.filter((file) => file.kind === 'doc');

  const stylesheets = styleFiles.map((file) => ({ file, ...parseStylesheet(file.content, { lineStarts: file.lineStarts }) }));
  const declarations = stylesheets.flatMap((sheet) =>
    sheet.declarations.map((declaration) => ({ ...declaration, file: sheet.file, reportedLine: declaration.line + (sheet.file.lineOffset || 0) })),
  );
  const fonts = stylesheets.flatMap((sheet) =>
    extractFontFamilies(sheet.declarations).map((entry) => ({
      ...entry,
      file: sheet.file,
      reportedLine: entry.declaration.line + (sheet.file.lineOffset || 0),
    })),
  );

  const classCounts = new Map();
  const elements = [];
  for (const document of documents) {
    for (const [token, count] of classFrequency(document.elements)) {
      classCounts.set(token, (classCounts.get(token) || 0) + count);
    }
    elements.push(...document.elements.map((element) => ({ ...element, file: document.file })));
  }

  const visibleCopy = documents.map((document) => ({
    file: document.file,
    text: [document.meta.title, document.meta.description, document.text.text].filter(Boolean).join(' \n '),
    meta: document.meta,
    headings: document.headings,
  }));

  const bytes = files.reduce((total, file) => total + Buffer.byteLength(file.content, 'utf8'), 0);

  return {
    root: resolved.root,
    target: resolved.label,
    targetKind: resolved.kind,
    files,
    pseudoFiles: pseudo,
    allFiles,
    documents,
    stylesheets,
    declarations,
    fonts,
    styleFiles,
    scriptFiles,
    markupFiles,
    docFiles,
    elements,
    classCounts,
    visibleCopy,
    stats: {
      files: files.length,
      analysedFiles: allFiles.length,
      stylesheets: styleFiles.length,
      scripts: scriptFiles.length,
      markup: markupFiles.length,
      bytes,
      skipped: resolved.stats?.skipped ?? 0,
      truncated: Boolean(resolved.stats?.truncated),
    },
  };
}

/** Load any target into a project context. */
export async function loadProject(target, options = {}) {
  const resolved = await resolveTarget(target, options);
  return buildProject(resolved, options);
}

/** Convenience wrapper for in-memory audits. */
export async function loadSources(sources, options = {}) {
  return loadProject(sources, options);
}
