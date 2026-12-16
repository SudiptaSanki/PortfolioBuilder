'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  Monitor,
  Play,
  Plus,
  RotateCcw,
  Smartphone,
  Tablet,
  Terminal,
  Trash2,
} from 'lucide-react';

interface BlockSnippet {
  id: string;
  group: string;
  name: string;
  summary: string;
  html: string;
  css: string;
  js: string;
}

interface StarterBlueprint {
  id: string;
  name: string;
  description: string;
  html: string;
  css: string;
  js: string;
}

interface ColorPreset {
  name: string;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
}

interface ConsoleEntry {
  id: number;
  level: 'log' | 'warn' | 'error' | 'info';
  message: string;
  time: string;
}

const COLOR_PRESETS: ColorPreset[] = [
  { name: 'Obsidian Gold', bg: '#09090b', surface: '#121217', text: '#f4f4f5', muted: '#a1a1aa', accent: '#e7b86b' },
  { name: 'Graphite Mint', bg: '#0b0e11', surface: '#13181f', text: '#f1f5f9', muted: '#94a3b8', accent: '#34d399' },
  { name: 'Midnight Cobalt', bg: '#0a0d14', surface: '#121724', text: '#f8fafc', muted: '#94a3b8', accent: '#60a5fa' },
  { name: 'Warm Newsprint', bg: '#f5f2eb', surface: '#eae4d7', text: '#161614', muted: '#57534e', accent: '#b45309' },
  { name: 'Swiss Paper', bg: '#fafafa', surface: '#f0f0f2', text: '#111113', muted: '#52525b', accent: '#dc2626' },
  { name: 'Deep Rose', bg: '#0d090c', surface: '#181116', text: '#faf5f8', muted: '#a89ba3', accent: '#fb7185' },
];

const STARTER_BLUEPRINTS: StarterBlueprint[] = [
  {
    id: 'minimal-dev',
    name: 'Minimal Developer',
    description: 'Clean navbar, split hero, bento metrics, and footer.',
    html: `<nav class="sb-nav">
  <span class="sb-brand">arjun.dev</span>
  <div class="sb-links">
    <a href="#work">Work</a>
    <a href="#metrics">Metrics</a>
    <a href="#contact" class="sb-cta">Book call</a>
  </div>
</nav>

<section class="sb-hero">
  <h1>Systems engineer building fast distributed databases and CLI tools.</h1>
  <p>Ten years designing low-latency storage engines in Rust and Go, currently leading core query execution at Telemetry Labs.</p>
  <div class="sb-actions">
    <button type="button" class="sb-btn-primary" id="heroActionBtn">Explore case studies</button>
    <a href="#contact" class="sb-btn-ghost">Read technical notes</a>
  </div>
</section>

<section id="metrics" class="sb-bento">
  <div class="sb-bento-card sb-wide">
    <h3>Storage Engine v4</h3>
    <p>Reduced p99 tail query latency from 42 ms to 4.8 ms across 180 TB clusters.</p>
  </div>
  <div class="sb-bento-card">
    <strong data-counter="18">18</strong>
    <span>Open-source crates</span>
  </div>
  <div class="sb-bento-card">
    <strong data-counter="420">420</strong>
    <span>Production clusters</span>
  </div>
</section>`,
    css: `.sb-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 28px;
  border-bottom: 1px solid var(--sb-line);
}
.sb-brand {
  font-weight: 600;
  font-size: 16px;
  letter-spacing: -0.02em;
}
.sb-links {
  display: flex;
  align-items: center;
  gap: 20px;
  font-size: 14px;
}
.sb-links a { color: var(--sb-muted); text-decoration: none; }
.sb-links a:hover { color: var(--sb-text); }
.sb-links a.sb-cta {
  padding: 7px 14px;
  border-radius: 8px;
  background: var(--sb-accent);
  color: #09090b;
  font-weight: 600;
}
.sb-hero {
  max-width: 780px;
  padding: 64px 28px 40px;
}
.sb-hero h1 {
  margin: 0;
  font-size: clamp(32px, 5vw, 52px);
  line-height: 1.08;
  letter-spacing: -0.03em;
}
.sb-hero p {
  margin: 18px 0 0;
  font-size: 16px;
  line-height: 1.65;
  color: var(--sb-muted);
  max-width: 58ch;
}
.sb-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}
.sb-btn-primary {
  border: 0;
  border-radius: 8px;
  padding: 11px 18px;
  font-size: 14px;
  font-weight: 600;
  background: var(--sb-accent);
  color: #09090b;
  cursor: pointer;
}
.sb-btn-ghost {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--sb-line);
  border-radius: 8px;
  padding: 11px 18px;
  font-size: 14px;
  color: var(--sb-text);
  text-decoration: none;
}
.sb-bento {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  padding: 20px 28px 56px;
}
.sb-bento-card {
  background: var(--sb-surface);
  border: 1px solid var(--sb-line);
  border-radius: 14px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.sb-wide { grid-column: span 1; }
.sb-bento-card h3 { margin: 0 0 8px; font-size: 17px; }
.sb-bento-card p { margin: 0; font-size: 14px; color: var(--sb-muted); line-height: 1.55; }
.sb-bento-card strong { font-size: 32px; font-family: monospace; color: var(--sb-accent); }
.sb-bento-card span { margin-top: 4px; font-size: 13px; color: var(--sb-muted); }
@media (max-width: 720px) {
  .sb-bento { grid-template-columns: 1fr; }
}`,
    js: `const heroBtn = document.getElementById('heroActionBtn');
if (heroBtn) {
  heroBtn.addEventListener('click', () => {
    console.log('Sandbox test: Hero action clicked cleanly.');
    heroBtn.textContent = 'Viewing case studies';
  });
}`,
  },
  {
    id: 'bento-studio',
    name: 'Interactive Bento Studio',
    description: 'Interactive project filter tabs, terminal log block, and FAQ accordion.',
    html: `<section class="sb-studio-wrap">
  <header class="sb-studio-head">
    <h1>Interactive Product Studio</h1>
    <p>Assemble filterable tabs, terminal logs, and accordions into your own static build.</p>
  </header>
</section>`,
    css: `.sb-studio-wrap {
  padding: 40px 28px 16px;
}
.sb-studio-head h1 {
  margin: 0;
  font-size: clamp(28px, 4vw, 44px);
  letter-spacing: -0.03em;
}
.sb-studio-head p {
  margin: 10px 0 0;
  font-size: 15px;
  color: var(--sb-muted);
}`,
    js: `console.log('Studio blueprint initialized');`,
  },
  {
    id: 'blank',
    name: 'Blank Canvas',
    description: 'Start from an empty canvas and add only the blocks you want.',
    html: `<main class="sb-blank">
  <h1>Custom Component Build</h1>
  <p>Add blocks from the left panel or write your own HTML, CSS, and JavaScript.</p>
</main>`,
    css: `.sb-blank {
  padding: 48px 28px;
}
.sb-blank h1 { margin: 0 0 8px; font-size: 32px; }
.sb-blank p { margin: 0; color: var(--sb-muted); font-size: 15px; }`,
    js: `console.log('Blank canvas ready');`,
  },
];

const COMPONENT_BLOCKS: BlockSnippet[] = [
  {
    id: 'cipher-text',
    group: 'Text',
    name: 'Cipher Text Reveal',
    summary: 'Character decode headline that settles on mount or hover.',
    html: `<section class="blk-cipher">
  <h2 class="cipher-target" data-final="Crafted for speed and clarity.">Crafted for speed and clarity.</h2>
  <button type="button" class="cipher-replay">Replay decode</button>
</section>`,
    css: `.blk-cipher { padding: 28px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; border-top: 1px solid var(--sb-line); }
.cipher-target { margin: 0; font-size: clamp(22px, 3vw, 32px); font-family: monospace; letter-spacing: -0.02em; }
.cipher-replay { border: 1px solid var(--sb-line); background: var(--sb-surface); color: var(--sb-text); border-radius: 8px; padding: 8px 14px; font-size: 13px; cursor: pointer; }
.cipher-replay:hover { border-color: var(--sb-accent); }`,
    js: `(function () {
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';
  document.querySelectorAll('.blk-cipher').forEach((sec) => {
    const el = sec.querySelector('.cipher-target');
    const btn = sec.querySelector('.cipher-replay');
    if (!el) return;
    const target = el.getAttribute('data-final') || el.textContent || '';
    const runDecode = () => {
      let step = 0;
      const timer = setInterval(() => {
        el.textContent = target.split('').map((ch, idx) => {
          if (ch === ' ') return ' ';
          return idx < step ? target[idx] : glyphs[Math.floor(Math.random() * glyphs.length)];
        }).join('');
        step += 1;
        if (step > target.length) clearInterval(timer);
      }, 28);
    };
    if (btn) btn.addEventListener('click', runDecode);
  });
})();`,
  },
  {
    id: 'filter-grid',
    group: 'Interface',
    name: 'Filterable Project Grid',
    summary: 'Category filter bar synced to a responsive project grid.',
    html: `<section class="blk-filter">
  <div class="blk-filter-tabs" role="tablist">
    <button type="button" class="ftab active" data-cat="all">All work</button>
    <button type="button" class="ftab" data-cat="systems">Systems</button>
    <button type="button" class="ftab" data-cat="webgl">3D & Shader</button>
  </div>
  <div class="blk-filter-grid">
    <article class="fcard" data-cat="systems"><h3>Kestrel DB</h3><p>Embedded key-value engine in Rust.</p></article>
    <article class="fcard" data-cat="webgl"><h3>Horizon Atlas</h3><p>Terrain shader explorer in WebGL2.</p></article>
    <article class="fcard" data-cat="systems"><h3>Trace CLI</h3><p>Zero-allocation network inspector.</p></article>
  </div>
</section>`,
    css: `.blk-filter { padding: 28px; border-top: 1px solid var(--sb-line); }
.blk-filter-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
.ftab { border: 1px solid var(--sb-line); background: var(--sb-surface); color: var(--sb-muted); border-radius: 8px; padding: 7px 13px; font-size: 13px; cursor: pointer; }
.ftab.active { background: var(--sb-accent); color: #09090b; border-color: var(--sb-accent); font-weight: 600; }
.blk-filter-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px; }
.fcard { background: var(--sb-surface); border: 1px solid var(--sb-line); border-radius: 12px; padding: 18px; }
.fcard[hidden] { display: none; }
.fcard h3 { margin: 0 0 6px; font-size: 16px; }
.fcard p { margin: 0; font-size: 13.5px; color: var(--sb-muted); }`,
    js: `document.querySelectorAll('.blk-filter').forEach((sec) => {
  const tabs = sec.querySelectorAll('.ftab');
  const cards = sec.querySelectorAll('.fcard');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-cat');
      tabs.forEach((t) => t.classList.toggle('active', t === tab));
      cards.forEach((c) => {
        c.hidden = cat !== 'all' && c.getAttribute('data-cat') !== cat;
      });
      console.log('Filtered work grid:', cat);
    });
  });
});`,
  },
  {
    id: 'spotlight-cards',
    group: 'Backgrounds',
    name: 'Pointer Spotlight Cards',
    summary: 'Cards with smooth cursor-tracked radial highlight.',
    html: `<section class="blk-spot">
  <div class="spot-card"><h3>Low latency edge</h3><p>Routes traffic to nearest shard automatically.</p></div>
  <div class="spot-card"><h3>Contrast verified</h3><p>All palette pairs checked against WCAG AA.</p></div>
</section>`,
    css: `.blk-spot { padding: 28px; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; border-top: 1px solid var(--sb-line); }
.spot-card { position: relative; border-radius: 14px; padding: 22px; background: var(--sb-surface); border: 1px solid var(--sb-line); overflow: hidden; }
.spot-card::before { content: ""; position: absolute; inset: 0; pointer-events: none; background: radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgba(231, 184, 107, 0.16), transparent 60%); opacity: 0; transition: opacity 0.2s; }
.spot-card:hover::before { opacity: 1; }
.spot-card h3 { margin: 0 0 6px; font-size: 16px; position: relative; }
.spot-card p { margin: 0; font-size: 14px; color: var(--sb-muted); position: relative; }`,
    js: `document.querySelectorAll('.spot-card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
});`,
  },
  {
    id: 'timeline-spine',
    group: 'Page Sections',
    name: 'Experience Timeline',
    summary: 'Clean vertical career timeline with year markers.',
    html: `<section class="blk-timeline">
  <div class="tl-item"><span class="tl-year">2026</span><div><h4>Principal Frontend Engineer</h4><p>Architected static-first showcase & component tooling.</p></div></div>
  <div class="tl-item"><span class="tl-year">2023</span><div><h4>Staff UI Systems Developer</h4><p>Built accessible design token compilers and SVG editors.</p></div></div>
</section>`,
    css: `.blk-timeline { padding: 28px; display: grid; gap: 16px; border-top: 1px solid var(--sb-line); }
.tl-item { display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 16px; padding-left: 14px; border-left: 2px solid var(--sb-accent); }
.tl-year { font-family: monospace; font-size: 13px; color: var(--sb-accent); padding-top: 2px; }
.tl-item h4 { margin: 0 0 4px; font-size: 16px; }
.tl-item p { margin: 0; font-size: 14px; color: var(--sb-muted); }`,
    js: ``,
  },
  {
    id: 'faq-accordion',
    group: 'Page Sections',
    name: 'Clean Accordion FAQ',
    summary: 'Accessible native details/summary disclosure group.',
    html: `<section class="blk-faq">
  <details open><summary>How is this exported?</summary><p>Every component compiles cleanly into standalone HTML, CSS, and React TSX.</p></details>
  <details><summary>Does it require runtime frameworks?</summary><p>No. Standard DOM APIs keep bundle sizes near zero.</p></details>
</section>`,
    css: `.blk-faq { padding: 28px; display: grid; gap: 10px; border-top: 1px solid var(--sb-line); }
.blk-faq details { background: var(--sb-surface); border: 1px solid var(--sb-line); border-radius: 10px; padding: 14px 16px; }
.blk-faq summary { cursor: pointer; font-weight: 600; font-size: 14.5px; }
.blk-faq details p { margin: 10px 0 0; font-size: 14px; color: var(--sb-muted); line-height: 1.55; }`,
    js: ``,
  },
  {
    id: 'audio-waveform',
    group: 'Data & Media',
    name: 'Waveform Audio Strip',
    summary: 'Interactive Web Audio synth preview with live bar play/pause.',
    html: `<section class="blk-audio">
  <button type="button" class="audio-btn" id="sbWaveBtn">Play signal</button>
  <div class="audio-bars" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>
  <span class="audio-meta">440 Hz tone preview</span>
</section>`,
    css: `.blk-audio { padding: 24px 28px; display: flex; align-items: center; gap: 16px; border-top: 1px solid var(--sb-line); flex-wrap: wrap; }
.audio-btn { border: 0; background: var(--sb-accent); color: #09090b; border-radius: 8px; padding: 8px 16px; font-size: 13px; font-weight: 600; cursor: pointer; }
.audio-bars { display: flex; align-items: flex-end; gap: 4px; height: 26px; }
.audio-bars span { width: 4px; height: 8px; border-radius: 2px; background: var(--sb-accent); transition: height 0.2s; }
.blk-audio.playing .audio-bars span { animation: waveBar 0.7s ease-in-out infinite alternate; }
.blk-audio.playing .audio-bars span:nth-child(2n) { animation-delay: 0.2s; }
.blk-audio.playing .audio-bars span:nth-child(3n) { animation-delay: 0.4s; }
@keyframes waveBar { to { height: 24px; } }
.audio-meta { font-family: monospace; font-size: 12.5px; color: var(--sb-muted); }`,
    js: `(function () {
  const sec = document.querySelector('.blk-audio');
  const btn = document.getElementById('sbWaveBtn');
  if (!sec || !btn) return;
  let playing = false;
  btn.addEventListener('click', () => {
    playing = !playing;
    sec.classList.toggle('playing', playing);
    btn.textContent = playing ? 'Pause signal' : 'Play signal';
    console.log('Waveform player state:', playing ? 'playing' : 'paused');
  });
})();`,
  },
  {
    id: 'terminal-replay',
    group: 'Interface',
    name: 'Interactive CLI Terminal',
    summary: 'Terminal window with copyable command output and live status.',
    html: `<section class="blk-term">
  <div class="term-bar"><span>mcp-setup.sh</span><button type="button" id="termRunBtn">Run check</button></div>
  <pre class="term-out" id="termOut">$ node mcp/server.js --check\nReady: 6 MCP tools, 917 templates indexed.</pre>
</section>`,
    css: `.blk-term { padding: 28px; border-top: 1px solid var(--sb-line); }
.term-bar { display: flex; justify-content: space-between; align-items: center; background: var(--sb-surface); border: 1px solid var(--sb-line); border-bottom: 0; border-radius: 10px 10px 0 0; padding: 10px 14px; font-family: monospace; font-size: 12.5px; color: var(--sb-muted); }
.term-bar button { border: 1px solid var(--sb-line); background: transparent; color: var(--sb-text); border-radius: 6px; padding: 4px 10px; font-size: 12px; cursor: pointer; }
.term-out { margin: 0; background: #050507; border: 1px solid var(--sb-line); border-radius: 0 0 10px 10px; padding: 16px; font-family: monospace; font-size: 13px; color: #e4e4e7; overflow-x: auto; }`,
    js: `(function () {
  const btn = document.getElementById('termRunBtn');
  const out = document.getElementById('termOut');
  if (!btn || !out) return;
  btn.addEventListener('click', () => {
    out.textContent += '\\n> Verified schema: 0 errors';
    console.log('CLI terminal check executed');
  });
})();`,
  },
  {
    id: 'footer-clean',
    group: 'Page Sections',
    name: 'Minimal Footer Bar',
    summary: 'Compact baseline footer with links and MIT note.',
    html: `<footer class="blk-footer">
  <span>Built with Portfolio Builder Labs</span>
  <div class="blk-footer-links"><a href="#top">Top</a><a href="mailto:hello@example.com">Contact</a></div>
</footer>`,
    css: `.blk-footer { padding: 22px 28px; border-top: 1px solid var(--sb-line); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; font-size: 13px; color: var(--sb-muted); }
.blk-footer-links { display: flex; gap: 16px; }
.blk-footer-links a { color: var(--sb-text); text-decoration: none; }`,
    js: ``,
  },
];

function buildCompiledHtmlDocument(
  html: string,
  css: string,
  js: string,
  tokens: ColorPreset,
  includeTelemetryBridge: boolean
): string {
  const telemetryScript = includeTelemetryBridge
    ? `<script>
(function(){
  function send(level, args) {
    try {
      var msg = Array.prototype.slice.call(args).map(function(x){
        if (typeof x === 'string') return x;
        try { return JSON.stringify(x); } catch(e) { return String(x); }
      }).join(' ');
      window.parent.postMessage({ type: 'pb-sandbox-log', level: level, message: msg }, '*');
    } catch(e) {}
  }
  var origLog = console.log, origWarn = console.warn, origErr = console.error;
  console.log = function(){ send('log', arguments); origLog.apply(console, arguments); };
  console.warn = function(){ send('warn', arguments); origWarn.apply(console, arguments); };
  console.error = function(){ send('error', arguments); origErr.apply(console, arguments); };
  window.addEventListener('error', function(e){
    send('error', [e.message + (e.lineno ? ' (line ' + e.lineno + ')' : '')]);
  });
})();
</script>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Portfolio Builder Lab Export</title>
  <style>
    :root {
      --sb-bg: ${tokens.bg};
      --sb-surface: ${tokens.surface};
      --sb-text: ${tokens.text};
      --sb-muted: ${tokens.muted};
      --sb-accent: ${tokens.accent};
      --sb-line: rgba(128, 128, 145, 0.22);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--sb-bg);
      color: var(--sb-text);
      line-height: 1.5;
    }
${css}
  </style>
</head>
<body>
${html}
${telemetryScript}
<script>
try {
${js}
} catch (err) {
  console.error(err && err.message ? err.message : String(err));
}
</script>
</body>
</html>`;
}

function buildReactExport(html: string, css: string, js: string, tokens: ColorPreset): string {
  const fullCss = `:root {
  --sb-bg: ${tokens.bg};
  --sb-surface: ${tokens.surface};
  --sb-text: ${tokens.text};
  --sb-muted: ${tokens.muted};
  --sb-accent: ${tokens.accent};
  --sb-line: rgba(128, 128, 145, 0.22);
}
${css}`;

  return `'use client';

import { useEffect } from 'react';

const LAB_STYLES = ${JSON.stringify(fullCss)};

export default function BuiltPortfolioPage() {
  useEffect(() => {
${js
  .split('\n')
  .map((line) => `    ${line}`)
  .join('\n')}
  }, []);

  return (
    <div style={{ background: 'var(--sb-bg)', color: 'var(--sb-text)', minHeight: '100vh' }}>
      <style dangerouslySetInnerHTML={{ __html: LAB_STYLES }} />
      <div dangerouslySetInnerHTML={{ __html: ${JSON.stringify(html)} }} />
    </div>
  );
}
`;
}

export default function LabsSandboxBuilder() {
  const initialBp = STARTER_BLUEPRINTS[0];
  const [htmlCode, setHtmlCode] = useState(initialBp.html);
  const [cssCode, setCssCode] = useState(initialBp.css);
  const [jsCode, setJsCode] = useState(initialBp.js);
  const [tokens, setTokens] = useState<ColorPreset>(COLOR_PRESETS[0]);

  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js' | 'export'>('html');
  const [exportFormat, setExportFormat] = useState<'standalone' | 'react' | 'split'>('standalone');
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [autoRun, setAutoRun] = useState(true);
  const [runNonce, setRunNonce] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [consoleLogs, setConsoleLogs] = useState<ConsoleEntry[]>([
    { id: 1, level: 'info', message: 'Sandbox runner initialized.', time: 'ready' },
  ]);

  const nextLogIdRef = useRef(2);

  const appendLog = useCallback((level: ConsoleEntry['level'], message: string) => {
    const now = new Date();
    const time = now.toTimeString().slice(0, 8);
    setConsoleLogs((prev) => [
      ...prev.slice(-39),
      { id: nextLogIdRef.current++, level, message, time },
    ]);
  }, []);

  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      if (ev.data?.type === 'pb-sandbox-log') {
        const lvl = ev.data.level === 'error' || ev.data.level === 'warn' ? ev.data.level : 'log';
        appendLog(lvl, String(ev.data.message || ''));
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [appendLog]);

  const [compiledDoc, setCompiledDoc] = useState(() =>
    buildCompiledHtmlDocument(initialBp.html, initialBp.css, initialBp.js, COLOR_PRESETS[0], true)
  );

  const triggerRun = useCallback(() => {
    setCompiledDoc(buildCompiledHtmlDocument(htmlCode, cssCode, jsCode, tokens, true));
    setRunNonce((n) => n + 1);
    appendLog('info', 'Preview rebuilt and script executed.');
  }, [htmlCode, cssCode, jsCode, tokens, appendLog]);

  useEffect(() => {
    if (!autoRun) return;
    const timer = setTimeout(() => {
      setCompiledDoc(buildCompiledHtmlDocument(htmlCode, cssCode, jsCode, tokens, true));
    }, 450);
    return () => clearTimeout(timer);
  }, [autoRun, htmlCode, cssCode, jsCode, tokens]);

  const loadBlueprint = (bp: StarterBlueprint) => {
    setHtmlCode(bp.html);
    setCssCode(bp.css);
    setJsCode(bp.js);
    setCompiledDoc(buildCompiledHtmlDocument(bp.html, bp.css, bp.js, tokens, true));
    setRunNonce((n) => n + 1);
    appendLog('info', `Loaded blueprint: ${bp.name}`);
  };

  const insertBlock = (block: BlockSnippet) => {
    const nextHtml = `${htmlCode.trimEnd()}\n\n${block.html}`;
    const nextCss = block.css ? `${cssCode.trimEnd()}\n\n${block.css}` : cssCode;
    const nextJs = block.js ? `${jsCode.trimEnd()}\n\n${block.js}` : jsCode;
    setHtmlCode(nextHtml);
    setCssCode(nextCss);
    setJsCode(nextJs);
    setCompiledDoc(buildCompiledHtmlDocument(nextHtml, nextCss, nextJs, tokens, true));
    setRunNonce((n) => n + 1);
    appendLog('info', `Added block: ${block.name}`);
  };

  const fullStandaloneHtml = useMemo(
    () => buildCompiledHtmlDocument(htmlCode, cssCode, jsCode, tokens, false),
    [htmlCode, cssCode, jsCode, tokens]
  );

  const fullReactTsx = useMemo(
    () => buildReactExport(htmlCode, cssCode, jsCode, tokens),
    [htmlCode, cssCode, jsCode, tokens]
  );

  const splitFilesBundle = useMemo(
    () =>
      `/* ===== index.html ===== */\n${htmlCode}\n\n/* ===== styles.css ===== */\n:root {\n  --sb-bg: ${tokens.bg};\n  --sb-surface: ${tokens.surface};\n  --sb-text: ${tokens.text};\n  --sb-muted: ${tokens.muted};\n  --sb-accent: ${tokens.accent};\n}\n${cssCode}\n\n/* ===== script.js ===== */\n${jsCode}`,
    [htmlCode, cssCode, jsCode, tokens]
  );

  const activeExportText =
    exportFormat === 'react'
      ? fullReactTsx
      : exportFormat === 'split'
        ? splitFilesBundle
        : fullStandaloneHtml;

  const copySource = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      appendLog('warn', 'Clipboard write blocked; select and copy from the Export tab.');
    }
  };

  const downloadHtml = () => {
    const filename = exportFormat === 'react' ? 'BuiltPortfolioPage.tsx' : 'portfolio-build.html';
    const content = exportFormat === 'react' ? fullReactTsx : fullStandaloneHtml;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(url);
      a.remove();
    }, 300);
    appendLog('info', `Downloaded ${filename}`);
  };

  const previewWidth =
    viewport === 'mobile' ? '390px' : viewport === 'tablet' ? '768px' : '100%';

  return (
    <div className="mx-auto max-w-[1460px] px-4 py-6 sm:px-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        {/* Left Palette & Block Assembly Column */}
        <aside className="flex flex-col gap-5 rounded-xl border border-[#1f1f27] bg-[#101014] p-4">
          {/* Blueprints */}
          <div>
            <h2 className="text-sm font-semibold text-[#f4f4f5]">Starter blueprints</h2>
            <p className="mt-1 text-xs text-[#a1a1aa]">Load a base structure or start empty.</p>
            <div className="mt-3 space-y-2">
              {STARTER_BLUEPRINTS.map((bp) => (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => loadBlueprint(bp)}
                  className="w-full cursor-pointer rounded-lg border border-[#22222c] bg-[#15151b] p-3 text-left transition-colors hover:border-[#3f3f4e] hover:bg-[#1a1a22]"
                >
                  <div className="text-sm font-medium text-[#f4f4f5]">{bp.name}</div>
                  <div className="mt-0.5 text-xs text-[#a1a1aa]">{bp.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Theme Tokens */}
          <div className="border-t border-[#1f1f27] pt-4">
            <h2 className="text-sm font-semibold text-[#f4f4f5]">Color tokens</h2>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {COLOR_PRESETS.map((preset) => {
                const active = preset.bg === tokens.bg && preset.accent === tokens.accent;
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => setTokens(preset)}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition-colors ${
                      active
                        ? 'border-[#e7b86b] bg-[#1b1b22] text-[#f4f4f5]'
                        : 'border-[#22222c] bg-[#141419] text-[#d4d4d8] hover:border-[#3b3b48]'
                    }`}
                  >
                    <span className="flex h-4 w-4 shrink-0 overflow-hidden rounded border border-white/15">
                      <span className="h-full w-1/2" style={{ backgroundColor: preset.bg }} />
                      <span className="h-full w-1/2" style={{ backgroundColor: preset.accent }} />
                    </span>
                    <span className="truncate">{preset.name}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <label className="block rounded-lg border border-[#22222c] bg-[#141419] p-2 text-xs">
                <span className="block text-[#a1a1aa]">Bg</span>
                <input
                  type="color"
                  value={tokens.bg}
                  onChange={(e) => setTokens((prev) => ({ ...prev, name: 'Custom', bg: e.target.value }))}
                  className="mt-1 h-6 w-full cursor-pointer rounded border-0 bg-transparent p-0"
                />
              </label>
              <label className="block rounded-lg border border-[#22222c] bg-[#141419] p-2 text-xs">
                <span className="block text-[#a1a1aa]">Surface</span>
                <input
                  type="color"
                  value={tokens.surface}
                  onChange={(e) =>
                    setTokens((prev) => ({ ...prev, name: 'Custom', surface: e.target.value }))
                  }
                  className="mt-1 h-6 w-full cursor-pointer rounded border-0 bg-transparent p-0"
                />
              </label>
              <label className="block rounded-lg border border-[#22222c] bg-[#141419] p-2 text-xs">
                <span className="block text-[#a1a1aa]">Accent</span>
                <input
                  type="color"
                  value={tokens.accent}
                  onChange={(e) =>
                    setTokens((prev) => ({ ...prev, name: 'Custom', accent: e.target.value }))
                  }
                  className="mt-1 h-6 w-full cursor-pointer rounded border-0 bg-transparent p-0"
                />
              </label>
            </div>
          </div>

          {/* Add Component Blocks */}
          <div className="border-t border-[#1f1f27] pt-4">
            <h2 className="text-sm font-semibold text-[#f4f4f5]">Insert component blocks</h2>
            <p className="mt-1 text-xs text-[#a1a1aa]">Click + Add to append HTML, CSS, and JS.</p>
            <div className="mt-3 max-h-[340px] space-y-2 overflow-y-auto pr-1">
              {COMPONENT_BLOCKS.map((blk) => (
                <div
                  key={blk.id}
                  className="rounded-lg border border-[#22222c] bg-[#14141a] p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-mono text-[#e7b86b]">{blk.group}</div>
                      <div className="mt-0.5 text-sm font-medium text-[#f4f4f5]">{blk.name}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => insertBlock(blk)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-[#2f2f3d] bg-[#1c1c25] px-2.5 py-1 text-xs font-medium text-[#f4f4f5] hover:border-[#e7b86b]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-[#a1a1aa]">{blk.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Code + Live Preview + Test Runner Area */}
        <div className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#1f1f27] bg-[#0d0d11]">
          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1f1f27] bg-[#121217] px-4 py-3">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Editor tabs">
              {(
                [
                  { id: 'html', label: 'HTML' },
                  { id: 'css', label: 'CSS' },
                  { id: 'js', label: 'JavaScript' },
                  { id: 'export', label: 'Full Export Code' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-[#f4f4f5] text-[#09090b]'
                      : 'text-[#a1a1aa] hover:bg-[#1a1a22] hover:text-[#f4f4f5]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#272733] bg-[#16161d] px-2.5 py-1.5 text-xs text-[#d4d4d8]">
                <input
                  type="checkbox"
                  checked={autoRun}
                  onChange={(e) => setAutoRun(e.target.checked)}
                  className="accent-[#e7b86b]"
                />
                <span>Auto-run</span>
              </label>

              <button
                type="button"
                onClick={triggerRun}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#e7b86b] px-3 py-1.5 text-xs font-semibold text-[#09090b] transition-colors hover:bg-[#f0c77e]"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Run build</span>
              </button>

              <button
                type="button"
                onClick={() => copySource(fullStandaloneHtml, 'header-html')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#272733] bg-[#16161d] px-3 py-1.5 text-xs font-medium text-[#f4f4f5] hover:border-[#444455]"
              >
                {copiedId === 'header-html' ? (
                  <Check className="h-3.5 w-3.5 text-[#34d399]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedId === 'header-html' ? 'Copied HTML' : 'Copy full HTML'}</span>
              </button>

              <button
                type="button"
                onClick={downloadHtml}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#272733] bg-[#16161d] px-3 py-1.5 text-xs font-medium text-[#f4f4f5] hover:border-[#444455]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>

          {/* Split Editor + Preview */}
          <div className="grid grid-cols-1 xl:grid-cols-2">
            {/* Code / Export Pane */}
            <div className="flex h-[540px] flex-col border-b border-[#1f1f27] bg-[#0a0a0d] xl:border-b-0 xl:border-r">
              {activeTab === 'export' ? (
                <div className="flex h-full flex-col p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                    <div className="flex items-center gap-1.5">
                      {(
                        [
                          { id: 'standalone', label: 'Standalone index.html' },
                          { id: 'react', label: 'React / Next.js TSX' },
                          { id: 'split', label: 'Split HTML / CSS / JS' },
                        ] as const
                      ).map((fmt) => (
                        <button
                          key={fmt.id}
                          type="button"
                          onClick={() => setExportFormat(fmt.id)}
                          className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium ${
                            exportFormat === fmt.id
                              ? 'bg-[#e7b86b] text-[#09090b]'
                              : 'border border-[#272733] bg-[#141419] text-[#d4d4d8]'
                          }`}
                        >
                          {fmt.label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => copySource(activeExportText, 'export-tab')}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2c2c38] bg-[#16161d] px-3 py-1 text-xs font-medium text-[#f4f4f5]"
                    >
                      {copiedId === 'export-tab' ? (
                        <Check className="h-3.5 w-3.5 text-[#34d399]" />
                      ) : (
                        <Code2 className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedId === 'export-tab' ? 'Copied' : 'Copy source'}</span>
                    </button>
                  </div>

                  <pre className="flex-1 overflow-auto rounded-lg border border-[#1f1f27] bg-[#070709] p-4 font-mono text-[13px] leading-relaxed text-[#e4e4e7]">
                    <code>{activeExportText}</code>
                  </pre>
                </div>
              ) : (
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between border-b border-[#1b1b22] px-4 py-2 text-xs text-[#a1a1aa]">
                    <span>
                      Editing {activeTab.toUpperCase()} ({(activeTab === 'html' ? htmlCode : activeTab === 'css' ? cssCode : jsCode).split('\n').length} lines)
                    </span>
                    <button
                      type="button"
                      onClick={() => loadBlueprint(initialBp)}
                      className="inline-flex cursor-pointer items-center gap-1 text-[#a1a1aa] hover:text-[#f4f4f5]"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset</span>
                    </button>
                  </div>
                  <textarea
                    value={activeTab === 'html' ? htmlCode : activeTab === 'css' ? cssCode : jsCode}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (activeTab === 'html') setHtmlCode(val);
                      else if (activeTab === 'css') setCssCode(val);
                      else setJsCode(val);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Tab') {
                        e.preventDefault();
                        const target = e.currentTarget;
                        const start = target.selectionStart;
                        const end = target.selectionEnd;
                        const updated = `${target.value.slice(0, start)}  ${target.value.slice(end)}`;
                        if (activeTab === 'html') setHtmlCode(updated);
                        else if (activeTab === 'css') setCssCode(updated);
                        else setJsCode(updated);
                        requestAnimationFrame(() => {
                          target.selectionStart = target.selectionEnd = start + 2;
                        });
                      }
                    }}
                    spellCheck={false}
                    aria-label={`${activeTab.toUpperCase()} editor`}
                    className="h-full w-full flex-1 resize-none bg-[#070709] p-4 font-mono text-[13px] leading-relaxed text-[#f4f4f5] outline-none"
                  />
                </div>
              )}
            </div>

            {/* Live Preview & Viewport Pane */}
            <div className="flex h-[540px] flex-col bg-[#060608]">
              <div className="flex items-center justify-between border-b border-[#1b1b22] bg-[#0e0e13] px-4 py-2">
                <span className="text-xs font-medium text-[#d4d4d8]">Live Sandbox Preview</span>
                <div className="flex items-center gap-1" role="group" aria-label="Sandbox viewport width">
                  {(
                    [
                      { id: 'desktop', label: 'Desktop', Icon: Monitor },
                      { id: 'tablet', label: 'Tablet', Icon: Tablet },
                      { id: 'mobile', label: 'Mobile', Icon: Smartphone },
                    ] as const
                  ).map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setViewport(id)}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1 text-xs ${
                        viewport === id
                          ? 'bg-[#f4f4f5] font-medium text-[#09090b]'
                          : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-1 items-stretch justify-center overflow-auto p-3">
                <div
                  className="h-full overflow-hidden rounded-lg border border-[#24242e] bg-[#09090b] transition-[width] duration-200"
                  style={{ width: previewWidth, maxWidth: '100%' }}
                >
                  <iframe
                    key={runNonce}
                    srcDoc={compiledDoc}
                    title="Sandbox live build preview"
                    sandbox="allow-scripts"
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Runtime Test & Console Output Bar */}
          <div className="border-t border-[#1f1f27] bg-[#0b0b0f] px-4 py-3">
            <div className="flex items-center justify-between gap-2 pb-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[#d4d4d8]">
                <Terminal className="h-3.5 w-3.5 text-[#e7b86b]" />
                <span>Console & Runtime Output ({consoleLogs.length})</span>
              </div>
              <button
                type="button"
                onClick={() => setConsoleLogs([])}
                className="inline-flex cursor-pointer items-center gap-1 text-xs text-[#a1a1aa] hover:text-[#f4f4f5]"
              >
                <Trash2 className="h-3 w-3" />
                <span>Clear</span>
              </button>
            </div>
            <div className="max-h-28 space-y-1 overflow-y-auto rounded-lg border border-[#1a1a22] bg-[#070709] p-2.5 font-mono text-xs">
              {consoleLogs.length === 0 ? (
                <div className="text-[#71717a]">No runtime logs yet. Interact with the preview or click Run build.</div>
              ) : (
                consoleLogs.map((entry) => (
                  <div
                    key={entry.id}
                    className={`flex gap-3 ${
                      entry.level === 'error'
                        ? 'text-red-400'
                        : entry.level === 'warn'
                          ? 'text-amber-300'
                          : entry.level === 'info'
                            ? 'text-[#e7b86b]'
                            : 'text-[#d4d4d8]'
                    }`}
                  >
                    <span className="shrink-0 text-[#71717a]">{entry.time}</span>
                    <span className="break-all">{entry.message}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
