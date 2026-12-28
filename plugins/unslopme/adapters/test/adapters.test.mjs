/**
 * Adapter validation — every Markdown, JSON and YAML file is parsed and checked
 * for the structure each tool actually reads.
 *
 * Run: node --test adapters/test/adapters.test.mjs
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const repo = path.resolve(root, '..', '..');

const file = (relative) => path.join(root, relative);
const read = (relative) => fs.readFileSync(file(relative), 'utf8');

const EXPECTED = [
  'README.md',
  'cursor/.cursor/rules/unslopme.mdc',
  'claude/.claude-plugin/plugin.json',
  'claude/SKILL.md',
  'claude/CLAUDE.md',
  'windsurf/.windsurfrules',
  'vscode/.vscode/mcp.json',
  'vscode/.github/copilot-instructions.md',
  'universal/AGENTS.md',
  'github-actions/unslopme-ci.yml',
  'mcp-configs/claude-desktop.json',
  'mcp-configs/cursor-mcp.json',
  'mcp-configs/vscode-mcp.json'
];

/* ------------------------------------------------------- minimal YAML parser */

/** Parse the small YAML subset used by workflow files into plain objects. */
function parseYaml(source) {
  const rows = source.split('\n').map((raw) => {
    const indent = raw.match(/^ */)[0].length;
    return { raw, indent, content: raw.trim(), blank: raw.trim() === '' };
  });

  let index = 0;
  const peek = () => {
    while (index < rows.length && (rows[index].blank || rows[index].content.startsWith('#'))) index += 1;
    return rows[index];
  };
  const stripComment = (value) => value.replace(/\s+#.*$/, '');

  function scalar(value) {
    const trimmed = stripComment(value).trim();
    if (trimmed === '' || trimmed === '~' || trimmed === 'null') return null;
    if (trimmed === 'true') return true;
    if (trimmed === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);
    if (/^'(.*)'$/.test(trimmed)) return trimmed.slice(1, -1);
    if (/^"(.*)"$/.test(trimmed)) return trimmed.slice(1, -1);
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      return trimmed
        .slice(1, -1)
        .split(',')
        .map((part) => scalar(part))
        .filter((part) => part !== null);
    }
    return trimmed;
  }

  function blockScalar(parentIndent) {
    const lines = [];
    while (index < rows.length) {
      const row = rows[index];
      if (!row.blank && row.indent <= parentIndent) break;
      lines.push(row.raw.slice(Math.min(row.indent, parentIndent + 2)));
      index += 1;
    }
    return lines.join('\n').replace(/\n+$/, '');
  }

  function parseMap(indent) {
    const map = {};
    for (;;) {
      const row = peek();
      if (!row || row.indent !== indent || row.content.startsWith('- ')) break;
      const match = /^([^:]+):(.*)$/.exec(row.content);
      if (!match) break;
      const key = match[1].trim().replace(/^['"]|['"]$/g, '');
      const rest = match[2].trim();
      index += 1;
      if (rest === '|' || rest === '>' || rest === '|-' || rest === '>-') {
        map[key] = blockScalar(indent);
      } else if (rest === '') {
        const next = peek();
        map[key] = next && next.indent > indent ? parseNode(next.indent) : null;
      } else {
        map[key] = scalar(rest);
      }
    }
    return map;
  }

  function parseSeq(indent) {
    const list = [];
    for (;;) {
      const row = peek();
      if (!row || row.indent !== indent || !row.content.startsWith('-')) break;
      const rest = row.content.slice(1).trim();
      index += 1;
      if (rest === '') {
        const next = peek();
        list.push(next && next.indent > indent ? parseNode(next.indent) : null);
        continue;
      }
      const inlineMap = /^([^:]+):(.*)$/.exec(rest);
      if (inlineMap) {
        const item = {};
        const key = inlineMap[1].trim();
        const value = inlineMap[2].trim();
        if (value === '') {
          const next = peek();
          item[key] = next && next.indent > indent + 1 ? parseNode(next.indent) : null;
        } else {
          item[key] = scalar(value);
        }
        const next = peek();
        if (next && next.indent > indent) {
          Object.assign(item, parseMap(next.indent));
        }
        list.push(item);
      } else {
        list.push(scalar(rest));
      }
    }
    return list;
  }

  function parseNode(indent) {
    const row = peek();
    if (!row) return null;
    return row.content.startsWith('-') ? parseSeq(row.indent) : parseMap(row.indent);
  }

  return parseNode(0);
}

/** Split YAML frontmatter from a Markdown file. */
function frontmatter(source, label) {
  assert.ok(source.startsWith('---\n'), `${label} must start with a frontmatter block`);
  const end = source.indexOf('\n---\n', 3);
  assert.ok(end > 0, `${label} frontmatter must close with ---`);
  const block = source.slice(4, end);
  const body = source.slice(end + 5);
  const data = {};
  for (const line of block.split('\n')) {
    const match = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
    if (match) data[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
  }
  return { data, body };
}

/* ------------------------------------------------------------------ tests */

test('every adapter file exists and is neither empty nor huge', () => {
  for (const relative of EXPECTED) {
    const full = file(relative);
    assert.ok(fs.existsSync(full), `missing adapter file: ${relative}`);
    const size = fs.statSync(full).size;
    const minimum = relative.endsWith('.json') ? 80 : relative.endsWith('.yml') ? 400 : 1200;
    assert.ok(size > minimum, `${relative} is too small to carry real rules (${size} bytes)`);
    assert.ok(size < 60_000, `${relative} is unreasonably large (${size} bytes)`);
  }
});

test('no adapter file uses tabs or lacks a trailing newline', () => {
  for (const relative of EXPECTED) {
    const source = read(relative);
    assert.ok(!source.includes('\t'), `${relative} must not contain tabs`);
    assert.ok(source.endsWith('\n'), `${relative} should end with a newline`);
  }
});

test('Cursor rule file has valid frontmatter and the core rules', () => {
  const source = read('cursor/.cursor/rules/unslopme.mdc');
  const { data, body } = frontmatter(source, 'unslopme.mdc');
  assert.ok(data.description.length > 40);
  assert.ok(data.globs.includes('*'));
  assert.equal(data.alwaysApply, 'true');
  assert.ok(body.length > 2500);
  for (const rule of ['two-column', '60%', '#000000', 'warm cream', '228-292', 'Instrument Serif', 'prefers-reduced-motion', 'Learn more']) {
    assert.ok(body.toLowerCase().includes(rule.toLowerCase()), `unslopme.mdc should mention ${rule}`);
  }
});

test('Claude plugin manifest is a valid manifest with a skill and an MCP server', () => {
  const manifest = JSON.parse(read('claude/.claude-plugin/plugin.json'));
  assert.equal(manifest.name, 'unslopme');
  assert.equal(manifest.version, '1.4.0');
  assert.equal(manifest.license, 'MIT');
  assert.ok(manifest.description.length > 60);
  assert.equal(typeof manifest.author, 'object');
  assert.ok(manifest.author.name.length > 0);
  assert.ok(manifest.homepage.startsWith('https://'));
  assert.ok(Array.isArray(manifest.keywords) && manifest.keywords.length >= 5);
  assert.ok(manifest.skills);
  assert.equal(manifest.mcpServers.unslopme.command, 'npx');
  assert.deepEqual(manifest.mcpServers.unslopme.args, ['-y', '@unslopme/mcp']);
});

test('Claude SKILL.md has frontmatter and names every tool', () => {
  const { data, body } = frontmatter(read('claude/SKILL.md'), 'SKILL.md');
  assert.equal(data.name, 'unslopme');
  assert.ok(data.description.length > 80);
  assert.equal(data.license, 'MIT');
  for (const tool of [
    'audit_unslop',
    'check_copy_humanizer',
    'suggest_palette',
    'suggest_hero_architecture',
    'get_craft_checklist',
    'generate_verify_config',
    'recommend_stack'
  ]) {
    assert.ok(body.includes(tool), `SKILL.md should describe ${tool}`);
  }
  assert.match(body, /Commons Clause/);
  assert.match(body, /Fontshare/);
});

test('the instruction files all carry the five rule families', () => {
  const files = ['claude/CLAUDE.md', 'windsurf/.windsurfrules', 'vscode/.github/copilot-instructions.md', 'universal/AGENTS.md'];
  const required = [
    ['stack', /unslopme (cli )?stack|recommend_stack/i],
    ['hero', /hero/i],
    ['colour', /colou?r/i],
    ['type', /typeface|font/i],
    ['copy', /copy/i],
    ['motion', /reduced-motion|motion/i],
    ['contrast', /contrast/i]
  ];
  for (const relative of files) {
    const source = read(relative);
    assert.ok(source.length > 1800, `${relative} needs real depth`);
    for (const [label, pattern] of required) {
      assert.match(source, pattern, `${relative} should cover ${label}`);
    }
    assert.match(source, /two-column|split hero/i, `${relative} should ban the split hero`);
  }
});

test('VS Code MCP config uses the servers key and a stdio command', () => {
  const config = JSON.parse(read('vscode/.vscode/mcp.json'));
  assert.ok(config.servers, 'VS Code needs a top-level `servers` key');
  assert.equal(config.servers.unslopme.type, 'stdio');
  assert.equal(config.servers.unslopme.command, 'npx');
  assert.deepEqual(config.servers.unslopme.args, ['-y', '@unslopme/mcp']);
});

test('the standalone MCP configs register the same server', () => {
  const claude = JSON.parse(read('mcp-configs/claude-desktop.json'));
  const cursor = JSON.parse(read('mcp-configs/cursor-mcp.json'));
  const vscode = JSON.parse(read('mcp-configs/vscode-mcp.json'));

  for (const config of [claude, cursor]) {
    assert.ok(config.mcpServers.unslopme);
    assert.equal(config.mcpServers.unslopme.command, 'npx');
    assert.deepEqual(config.mcpServers.unslopme.args, ['-y', '@unslopme/mcp']);
  }
  assert.ok(vscode.servers.unslopme);
  assert.equal(vscode.servers.unslopme.type, 'stdio');
});

test('the GitHub Actions workflow parses and gates on the score', () => {
  const workflow = parseYaml(read('github-actions/unslopme-ci.yml'));
  assert.equal(workflow.name, 'UnslopMe');
  assert.ok(workflow.on, 'workflow needs a trigger');
  assert.ok(workflow.on.push, 'workflow needs a push trigger');
  assert.equal(workflow.env.MIN_SCORE, '85');
  assert.ok(workflow.jobs.audit, 'workflow needs an audit job');
  assert.equal(workflow.jobs.audit['runs-on'], 'ubuntu-latest');

  const steps = workflow.jobs.audit.steps;
  assert.ok(Array.isArray(steps));
  assert.ok(steps.length >= 5);

  for (const step of steps) {
    assert.ok(step.name, 'every step needs a name');
    assert.ok(step.uses || step.run, `step "${step.name}" needs uses or run`);
    if (step.uses) assert.match(step.uses, /@v\d+/, `action ${step.uses} should be version pinned`);
  }

  const runText = steps
    .map((step) => step.run || '')
    .join('\n');
  assert.match(runText, /@unslopme\/cli audit/);
  assert.match(runText, /MIN_SCORE/);
  assert.match(runText, /severity === "high"/);

  const upload = steps.find((step) => String(step.uses || '').includes('upload-artifact'));
  assert.ok(upload, 'the report should be uploaded as an artifact');
  assert.equal(upload.with.name, 'unslopme-report');

  assert.ok(workflow.jobs.verify);
  assert.ok(workflow.jobs.verify.needs === 'audit');
  assert.match(String(workflow.jobs.verify.if), /UNSLOPME_VERIFY_URL/);
});

test('the workflow YAML has no tabs and no duplicate top-level keys', () => {
  const source = read('github-actions/unslopme-ci.yml');
  assert.ok(!source.includes('\t'));
  const topLevel = source
    .split('\n')
    .filter((line) => /^[a-z_]+:/.test(line))
    .map((line) => line.split(':')[0]);
  assert.equal(new Set(topLevel).size, topLevel.length, `duplicate top-level keys: ${topLevel.join(', ')}`);
});

test('adapters contain no private or workspace-specific references', () => {
  const forbidden = [
    { pattern: /\/workspace\//, label: 'absolute workspace path' },
    { pattern: /handoffs\//, label: 'internal handoff path' },
    { pattern: /USER\.md/, label: 'personal profile file' },
    { pattern: /\bPickle\b/, label: 'assistant product name' },
    { pattern: /csb\.app/, label: 'internal preview host' },
    { pattern: /@muse/i, label: 'personal handle' },
    { pattern: /\bMuse\b/, label: 'personal name' },
    { pattern: /\+1 \d{3}-\d{3}-\d{4}/, label: 'phone number' }
  ];

  const scan = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'test') continue;
        scan(full);
      } else if (/\.(md|mdc|json|yml|yaml|js|mjs)$/.test(entry.name)) {
        const source = fs.readFileSync(full, 'utf8');
        for (const rule of forbidden) {
          assert.ok(!rule.pattern.test(source), `${path.relative(repo, full)} contains a ${rule.label}`);
        }
      }
    }
  };

  scan(root);
});

test('the README documents every adapter and its install target', () => {
  const readme = read('README.md');
  for (const tool of ['Cursor', 'Claude Code', 'Windsurf', 'VS Code', 'GitHub Actions', 'AGENTS.md']) {
    assert.ok(readme.includes(tool), `README should document ${tool}`);
  }
  assert.match(readme, /node --test adapters\/test\/adapters\.test\.mjs/);
  assert.match(readme, /mcpServers/);
});
