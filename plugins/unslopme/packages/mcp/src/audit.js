/**
 * The UnslopMe auditor.
 *
 * `auditSource(code, options)` scores one file, `auditFiles(files)` scores a
 * project, and `auditTarget(pathOrCode)` handles a directory, a file or a raw
 * code string. Output is stable JSON so any agent, CI job or bot can consume it:
 *
 *   {
 *     score, grade, passed,
 *     findings: [{ id, title, category, severity, count, why, fix, evidence[] }],
 *     summary: { bySeverity, byCategory, checksRun, filesScanned },
 *     topFixes: [...],
 *     paletteSuggestion, heroSuggestion,
 *     stats: { files, bytes, lines, truncated }
 *   }
 */

/**
 * Scoring, aligned with the UnslopMe CLI and core engine so a score means the
 * same thing on every surface:
 *
 *   weight  high 9 · medium 6 · low 3
 *   factor  min(1.5, 0.6 + 0.18 x (hits - 1)) — a pattern seen once is a defect,
 *           seen five times is a habit, and the penalty says so without
 *           collapsing to zero on the first three findings.
 *   bands   A+ 97 · A 93 · B 85 · C 75 · D 60 · F below
 *   pass    score >= 85 with no high-severity finding
 */

import fs from 'node:fs';
import path from 'node:path';
import { ALL_CHECKS, SEVERITY_WEIGHT, CATEGORIES, lineStarts } from './rules-data.js';
import { generatePalette } from './palette.js';
import { pickHero } from './heroes.js';

export const PASS_THRESHOLD = 85;

export const SOURCE_EXTENSIONS = ['.html', '.htm', '.css', '.scss', '.js', '.jsx', '.ts', '.tsx', '.vue', '.svelte', '.astro'];
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.nuxt', 'coverage', '.cache', 'vendor', '.unslopme']);
const MAX_FILES = 400;
const MAX_BYTES_PER_FILE = 2 * 1024 * 1024;

const GRADE_TABLE = [
  { min: 97, grade: 'A+' },
  { min: 93, grade: 'A' },
  { min: 85, grade: 'B' },
  { min: 75, grade: 'C' },
  { min: 60, grade: 'D' },
  { min: 0, grade: 'F' }
];

export const gradeFor = (score) => GRADE_TABLE.find((row) => score >= row.min).grade;

const isScannable = (file) => SOURCE_EXTENSIONS.includes(path.extname(file).toLowerCase());

function makeDoc(text, filename, isProject = false) {
  return { text, filename, starts: lineStarts(text), isProject };
}

/* ------------------------------------------------------------------- source */

function runChecks(docs) {
  const findings = [];
  const projectText = docs.map((d) => d.text).join('\n\n/* --- next file --- */\n\n');
  const projectDoc = makeDoc(projectText, '<project>', true);

  for (const check of ALL_CHECKS) {
    const targets = check.scope === 'project' ? [projectDoc] : docs;
    let count = 0;
    const evidence = [];
    for (const doc of targets) {
      let result = null;
      try {
        result = check.scan(doc);
      } catch {
        result = null;
      }
      if (!result) continue;
      count += result.count;
      for (const ev of result.evidence) {
        if (evidence.length >= 5) break;
        evidence.push({ ...ev, file: doc.isProject ? null : doc.filename });
      }
    }
    if (!count) continue;
    findings.push({
      id: check.id,
      title: check.title,
      category: check.category,
      categoryLabel: CATEGORIES[check.category] || check.category,
      group: check.group,
      severity: check.severity,
      count,
      why: check.why,
      fix: check.fix,
      evidence
    });
  }

  const order = { high: 0, medium: 1, low: 2 };
  findings.sort((a, b) => order[a.severity] - order[b.severity] || b.count - a.count);
  return findings;
}

function scoreFindings(findings) {
  const penalty = findings.reduce((sum, f) => {
    const weight = SEVERITY_WEIGHT[f.severity] || 3;
    const hits = Math.max(1, f.count || 1);
    const factor = Math.min(1.5, 0.6 + 0.18 * (hits - 1));
    return sum + weight * factor;
  }, 0);
  const score = Math.max(0, Math.min(100, Math.round(100 - penalty)));
  const highCount = findings.filter((f) => f.severity === 'high').length;
  return {
    score,
    grade: gradeFor(score),
    passed: score >= PASS_THRESHOLD && highCount === 0,
    penalty: Math.round(penalty * 100) / 100,
    threshold: PASS_THRESHOLD
  };
}

export function summarise(findings, extras = {}) {
  const bySeverity = { high: 0, medium: 0, low: 0 };
  const byCategory = {};
  for (const f of findings) {
    bySeverity[f.severity] += 1;
    byCategory[f.category] = (byCategory[f.category] || 0) + 1;
  }
  const topFixes = [];
  const seen = new Set();
  for (const f of findings) {
    if (seen.has(f.fix)) continue;
    seen.add(f.fix);
    topFixes.push({ id: f.id, title: f.title, severity: f.severity, fix: f.fix });
    if (topFixes.length >= 5) break;
  }
  return { bySeverity, byCategory, topFixes, ...extras };
}

/**
 * Audit one file's source code.
 *
 * @param {string} code
 * @param {object} [options]
 * @param {string} [options.filename]
 * @param {string} [options.seed]
 * @param {boolean} [options.suggest]  include palette + hero suggestions (default true)
 */
export function auditSource(code, options = {}) {
  const { filename = 'input.html', seed, suggest = true } = options;
  const text = String(code ?? '');
  if (!text.trim()) {
    return {
      ok: false,
      error: 'Empty input: pass HTML, CSS or component source to audit.',
      score: null,
      grade: null,
      passed: null,
      findings: [],
      summary: summarise([])
    };
  }
  const doc = makeDoc(text, filename);
  const findings = runChecks([doc]);
  const scored = scoreFindings(findings);
  const paletteSuggestion = suggest ? generatePalette({ seed: seed || filename }) : null;
  const heroSuggestion = suggest ? pickHero({ seed: seed || filename }) : null;

  return {
    ok: true,
    score: scored.score,
    grade: scored.grade,
    passed: scored.passed,
    threshold: scored.threshold,
    penalty: scored.penalty,
    findings,
    summary: summarise(findings, {
      checksRun: ALL_CHECKS.length,
      indicatorsRun: ALL_CHECKS.filter((c) => c.group === 'indicator').length,
      structuralRun: ALL_CHECKS.filter((c) => c.group === 'structural').length,
      filesScanned: 1
    }),
    paletteSuggestion: paletteSuggestion
      ? {
          mood: paletteSuggestion.mood,
          harmony: paletteSuggestion.harmony,
          roles: paletteSuggestion.roles,
          contrast: paletteSuggestion.contrast,
          cssVariables: paletteSuggestion.cssVariables
        }
      : null,
    heroSuggestion: heroSuggestion ? { id: heroSuggestion.id, name: heroSuggestion.name, summary: heroSuggestion.summary } : null,
    stats: { files: 1, bytes: Buffer.byteLength(text), lines: text.split('\n').length, truncated: false, filename }
  };
}

/* ------------------------------------------------------------------ project */

function walk(dir, collected, state) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (collected.length >= MAX_FILES) {
      state.truncated = true;
      return;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name) || entry.name.startsWith('.')) continue;
      walk(full, collected, state);
    } else if (entry.isFile() && isScannable(entry.name)) {
      collected.push(full);
    }
  }
}

function readSources(target) {
  const stat = fs.statSync(target);
  if (stat.isFile()) return { files: [target], truncated: false };
  const collected = [];
  const state = { truncated: false };
  walk(target, collected, state);
  return { files: collected.slice(0, MAX_FILES), truncated: state.truncated };
}

/**
 * Audit a directory or a list of files.
 *
 * @param {string|string[]} target
 * @param {object} [options]
 */
export function auditFiles(target, options = {}) {
  const walked = Array.isArray(target) ? null : readSources(target);
  const list = Array.isArray(target) ? target : walked.files;
  const truncated = Array.isArray(target) ? false : walked.truncated;
  const root = Array.isArray(target) ? process.cwd() : fs.statSync(target).isDirectory() ? target : path.dirname(target);
  const docs = [];
  let bytes = 0;
  let lines = 0;
  for (const file of list) {
    let text;
    try {
      const size = fs.statSync(file).size;
      if (size > MAX_BYTES_PER_FILE) continue;
      text = fs.readFileSync(file, 'utf8');
    } catch {
      continue;
    }
    bytes += Buffer.byteLength(text);
    lines += text.split('\n').length;
    docs.push(makeDoc(text, path.relative(root, file) || path.basename(file), false));
  }

  const findings = runChecks(docs);
  const scored = scoreFindings(findings);
  const seed = options.seed || path.basename(path.resolve(root));
  const paletteSuggestion = options.suggest === false ? null : generatePalette({ seed });
  const heroSuggestion = options.suggest === false ? null : pickHero({ seed });

  return {
    ok: true,
    score: scored.score,
    grade: scored.grade,
    passed: scored.passed,
    threshold: scored.threshold,
    penalty: scored.penalty,
    findings,
    summary: summarise(findings, {
      checksRun: ALL_CHECKS.length,
      indicatorsRun: ALL_CHECKS.filter((c) => c.group === 'indicator').length,
      structuralRun: ALL_CHECKS.filter((c) => c.group === 'structural').length,
      filesScanned: docs.length,
      skipped: list.length - docs.length
    }),
    paletteSuggestion: paletteSuggestion
      ? { mood: paletteSuggestion.mood, harmony: paletteSuggestion.harmony, roles: paletteSuggestion.roles, contrast: paletteSuggestion.contrast }
      : null,
    heroSuggestion: heroSuggestion ? { id: heroSuggestion.id, name: heroSuggestion.name, summary: heroSuggestion.summary } : null,
    stats: { files: docs.length, bytes, lines, truncated, root: path.resolve(root) }
  };
}

/**
 * One entry point for code or path: a path is scanned from disk, anything else
 * is treated as source. Returns the same shape either way.
 */
export function audit(target, options = {}) {
  const looksLikePath = typeof target === 'string' && target.length < 4096 && !target.includes('\n') && fs.existsSync(target);
  if (looksLikePath) return auditFiles(target, options);
  return auditSource(target, options);
}

/** Human-readable terminal report (no colour codes, safe for CI logs). */
export function formatReport(report) {
  if (!report.ok) return `UNSLOPME: ${report.error}`;
  const lines = [];
  const high = report.findings.filter((f) => f.severity === 'high').length;
  const reason = report.passed ? '' : high ? ` — ${high} high-severity finding${high === 1 ? '' : 's'} to fix` : ' — below the pass threshold';
  lines.push(`UNSLOPME CRAFT REPORT`);
  lines.push(`score ${report.score}/100 · grade ${report.grade} · ${report.passed ? 'PASS' : 'FAIL'}${reason}`);
  lines.push(
    `${report.stats.files} file(s), ${report.stats.lines} ${report.stats.lines === 1 ? 'line' : 'lines'} · ${report.summary.checksRun} checks (${report.summary.indicatorsRun} indicators + ${report.summary.structuralRun} structural)`
  );
  lines.push('');
  if (!report.findings.length) {
    lines.push('No slop indicators found. Ship it.');
  } else {
    for (const f of report.findings) {
      lines.push(`[${f.severity.toUpperCase()}] ${f.title} (${f.id}) ×${f.count}`);
      for (const ev of f.evidence.slice(0, 3)) {
        lines.push(`   ${ev.file ? `${ev.file}:` : ''}${ev.line ?? ''}  ${ev.snippet}`);
      }
      lines.push(`   fix: ${f.fix}`);
    }
  }
  if (report.paletteSuggestion) {
    const p = report.paletteSuggestion;
    lines.push('');
    lines.push(`suggested palette: ${p.mood} / ${p.harmony} — canvas ${p.roles.dominant}, accent ${p.roles.accent}`);
  }
  if (report.heroSuggestion) lines.push(`suggested hero: ${report.heroSuggestion.name} (${report.heroSuggestion.id})`);
  return lines.join('\n');
}
