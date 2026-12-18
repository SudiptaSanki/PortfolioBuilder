'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowUp,
  Blocks,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  LayoutTemplate,
  ListTree,
  Monitor,
  Palette,
  Plus,
  Search,
  SlidersHorizontal,
  Smartphone,
  Tablet,
  Trash2,
  X,
} from 'lucide-react';
import { fetchFullCatalog, getLoadedCatalog, getLoadedSearchIndex } from '@/lib/catalogLoader';
import {
  createSearchIndex,
  runSmartSearch,
  type SearchableTemplate,
  type SearchIndex,
} from '@/lib/smartSearch';
import featuredTemplates from '@/data/featured-templates.json';
import {
  fetchAndExtractTemplateSections,
  nextStudioSectionUid,
  type ExtractableTemplateMeta,
  type StudioSectionBlock,
  type StudioSectionStyleOverrides,
} from '@/lib/templateSectionExtractor';
import {
  compileDocumentBodyHtml,
  compileDocumentStylesCss,
  compileForFormat,
  compileStandaloneHtml,
  STUDIO_THEME_PRESETS,
  type ExportFormatId,
  type StudioPageDocument,
  type StudioThemePalette,
} from '@/lib/codeCompilers';

export interface IncomingStudioComponent {
  id: string;
  name: string;
  category: string;
  html: string;
  css: string;
  js: string;
  nonce: number;
}

interface LabsSandboxBuilderProps {
  initialTemplateId?: string | null;
  incomingComponent?: IncomingStudioComponent | null;
}

interface ReadyBlockPreset {
  id: string;
  kind: StudioSectionBlock['kind'];
  label: string;
  summary: string;
  html: string;
  css: string;
  js: string;
}

const READY_BLOCKS: ReadyBlockPreset[] = [
  {
    id: 'block-navbar',
    kind: 'navbar',
    label: 'Navigation Bar',
    summary: 'Clean sticky top bar with brand name and section links',
    html: `<nav class="pb-nav">
  <div class="pb-nav-in">
    <a href="#top" class="pb-brand">Studio Portfolio</a>
    <div class="pb-nav-links">
      <a href="#work">Work</a>
      <a href="#capabilities">Capabilities</a>
      <a href="#contact" class="pb-btn-primary pb-nav-cta">Start a project</a>
    </div>
  </div>
</nav>`,
    css: `.pb-nav { border-bottom: 1px solid rgba(128,128,128,0.18); padding: 16px 24px; background: var(--pb-bg); }
.pb-nav-in { max-width: 1120px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.pb-brand { font-weight: 700; font-size: 16px; color: var(--pb-text); text-decoration: none; letter-spacing: -0.02em; }
.pb-nav-links { display: flex; align-items: center; gap: 20px; font-size: 14px; }
.pb-nav-links a { color: var(--pb-muted); text-decoration: none; transition: color 150ms ease; }
.pb-nav-links a:hover { color: var(--pb-text); }
.pb-nav-cta { padding: 8px 14px; border-radius: 8px; background: var(--pb-accent); color: #09090b !important; font-weight: 600; }`,
    js: '',
  },
  {
    id: 'block-hero',
    kind: 'hero',
    label: 'Editorial Hero',
    summary: 'Headline, short bio, two clear action buttons, and accent tag',
    html: `<header class="pb-hero">
  <div class="pb-wrap">
    <p class="pb-hero-role pb-accent">Independent Product Designer and Engineer</p>
    <h1>Designing calm software and fast websites for growing teams.</h1>
    <p class="pb-hero-lead">Click any headline, paragraph, or button right on this canvas to customize it with your own story, or import sections from any template in the sidebar.</p>
    <div class="pb-hero-actions">
      <a href="#work" class="pb-btn-primary">View selected projects</a>
      <a href="#contact" class="pb-btn-ghost">Send inquiry</a>
    </div>
  </div>
</header>`,
    css: `.pb-wrap { max-width: 1120px; margin: 0 auto; padding: 72px 24px; }
.pb-hero-role { font-size: 13px; font-weight: 600; margin: 0 0 14px; color: var(--pb-accent); }
.pb-hero h1 { font-size: clamp(32px, 5vw, 56px); line-height: 1.06; letter-spacing: -0.03em; margin: 0 0 18px; max-width: 18ch; }
.pb-hero-lead { font-size: 17px; line-height: 1.65; color: var(--pb-muted); max-width: 56ch; margin: 0 0 28px; }
.pb-hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.pb-btn-primary { display: inline-flex; align-items: center; padding: 11px 20px; border-radius: 9px; background: var(--pb-accent); color: #09090b; font-weight: 600; font-size: 14px; text-decoration: none; }
.pb-btn-ghost { display: inline-flex; align-items: center; padding: 11px 20px; border-radius: 9px; border: 1px solid rgba(128,128,128,0.28); color: var(--pb-text); font-weight: 500; font-size: 14px; text-decoration: none; }`,
    js: '',
  },
  {
    id: 'block-work',
    kind: 'work',
    label: 'Project Showcase Grid',
    summary: 'Three-column selected work grid with category labels',
    html: `<section id="work" class="pb-work">
  <div class="pb-wrap">
    <div class="pb-sec-head">
      <h2>Selected Projects</h2>
      <p>Recent client launches, interactive products, and design systems.</p>
    </div>
    <div class="pb-grid-3">
      <article class="pb-card">
        <span class="pb-card-tag pb-accent">Design System</span>
        <h3>Northstar Cloud Console</h3>
        <p>Unified 42 dashboard workflows into one accessible component architecture with dark and light themes.</p>
      </article>
      <article class="pb-card">
        <span class="pb-card-tag pb-accent">Web Application</span>
        <h3>Fieldnotes Research Hub</h3>
        <p>Built an instant-search publication platform serving 18,000 weekly researchers across desktop and mobile.</p>
      </article>
      <article class="pb-card">
        <span class="pb-card-tag pb-accent">Interactive 3D</span>
        <h3>Solstice Audio Studio</h3>
        <p>Created a browser synthesizer and reactive showcase page running at steady 60fps with zero external dependencies.</p>
      </article>
    </div>
  </div>
</section>`,
    css: `.pb-wrap { max-width: 1120px; margin: 0 auto; padding: 64px 24px; }
.pb-sec-head h2 { font-size: 28px; margin: 0 0 8px; letter-spacing: -0.02em; }
.pb-sec-head p { margin: 0 0 28px; color: var(--pb-muted); font-size: 15px; }
.pb-grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; }
.pb-card { border-radius: 14px; border: 1px solid rgba(128,128,128,0.22); background: var(--pb-surface); padding: 24px; }
.pb-card-tag { display: inline-block; font-size: 12px; font-weight: 600; color: var(--pb-accent); margin-bottom: 10px; }
.pb-card h3 { font-size: 18px; margin: 0 0 10px; }
.pb-card p { margin: 0; font-size: 14px; line-height: 1.6; color: var(--pb-muted); }`,
    js: '',
  },
  {
    id: 'block-capabilities',
    kind: 'features',
    label: 'Capabilities & Services',
    summary: 'Two-column overview of core services and deliverable scope',
    html: `<section id="capabilities" class="pb-cap">
  <div class="pb-wrap">
    <h2>Capabilities</h2>
    <div class="pb-cap-grid">
      <div class="pb-cap-item">
        <h3>Interface Architecture</h3>
        <p>Responsive web applications, design systems, and clear information hierarchy built with maintainable semantic markup.</p>
      </div>
      <div class="pb-cap-item">
        <h3>Frontend Engineering</h3>
        <p>Fast, accessible React, Next.js, Vue, and vanilla TypeScript builds audited for contrast and keyboard navigation.</p>
      </div>
      <div class="pb-cap-item">
        <h3>Motion & Shaders</h3>
        <p>Purposeful transitions, smooth scrolling choreography, and WebGL scenes that respect reduced-motion preferences.</p>
      </div>
      <div class="pb-cap-item">
        <h3>Static Edge Hosting</h3>
        <p>Zero-bloat deployment pipelines ready for Cloudflare Pages, Vercel, Netlify, or GitHub Pages.</p>
      </div>
    </div>
  </div>
</section>`,
    css: `.pb-wrap { max-width: 1120px; margin: 0 auto; padding: 64px 24px; }
.pb-cap h2 { font-size: 28px; margin: 0 0 24px; letter-spacing: -0.02em; }
.pb-cap-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }
.pb-cap-item { padding: 20px 0; border-top: 1px solid rgba(128,128,128,0.22); }
.pb-cap-item h3 { margin: 0 0 8px; font-size: 16px; color: var(--pb-text); }
.pb-cap-item p { margin: 0; font-size: 14px; line-height: 1.6; color: var(--pb-muted); }`,
    js: '',
  },
  {
    id: 'block-timeline',
    kind: 'about',
    label: 'Experience Timeline',
    summary: 'Structured chronological career history and roles',
    html: `<section class="pb-timeline">
  <div class="pb-wrap">
    <h2>Experience</h2>
    <div class="pb-tl-list">
      <div class="pb-tl-row">
        <span class="pb-tl-year pb-accent">2024 - Present</span>
        <div>
          <h3>Principal Frontend Architect</h3>
          <p>Leading design systems and static site tooling across multi-region engineering teams.</p>
        </div>
      </div>
      <div class="pb-tl-row">
        <span class="pb-tl-year pb-accent">2021 - 2024</span>
        <div>
          <h3>Senior UI Engineer</h3>
          <p>Delivered high-traffic SaaS product experiences, interactive sandboxes, and visual builders.</p>
        </div>
      </div>
    </div>
  </div>
</section>`,
    css: `.pb-wrap { max-width: 1120px; margin: 0 auto; padding: 64px 24px; }
.pb-timeline h2 { font-size: 28px; margin: 0 0 24px; letter-spacing: -0.02em; }
.pb-tl-list { display: flex; flex-direction: column; gap: 16px; }
.pb-tl-row { display: grid; grid-template-columns: 160px 1fr; gap: 20px; padding: 18px; border-radius: 12px; border: 1px solid rgba(128,128,128,0.2); background: var(--pb-surface); }
@media (max-width: 640px) { .pb-tl-row { grid-template-columns: 1fr; gap: 6px; } }
.pb-tl-year { font-size: 13px; font-weight: 600; color: var(--pb-accent); }
.pb-tl-row h3 { margin: 0 0 6px; font-size: 16px; }
.pb-tl-row p { margin: 0; font-size: 14px; color: var(--pb-muted); }`,
    js: '',
  },
  {
    id: 'block-metrics',
    kind: 'section',
    label: 'Metrics Strip',
    summary: 'Three clear numerical facts in a balanced horizontal strip',
    html: `<section class="pb-metrics">
  <div class="pb-wrap">
    <div class="pb-metrics-grid">
      <div class="pb-metric-cell">
        <strong class="pb-accent">42</strong>
        <span>Products shipped to production</span>
      </div>
      <div class="pb-metric-cell">
        <strong class="pb-accent">99/100</strong>
        <span>Lighthouse accessibility median</span>
      </div>
      <div class="pb-metric-cell">
        <strong class="pb-accent">6 years</strong>
        <span>Building open-source web software</span>
      </div>
    </div>
  </div>
</section>`,
    css: `.pb-wrap { max-width: 1120px; margin: 0 auto; padding: 48px 24px; }
.pb-metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; border: 1px solid rgba(128,128,128,0.22); border-radius: 14px; padding: 24px; background: var(--pb-surface); }
.pb-metric-cell strong { display: block; font-size: 28px; color: var(--pb-accent); letter-spacing: -0.02em; }
.pb-metric-cell span { display: block; margin-top: 4px; font-size: 13px; color: var(--pb-muted); }`,
    js: '',
  },
  {
    id: 'block-testimonials',
    kind: 'testimonials',
    label: 'Client Testimonials',
    summary: 'Two balanced client quotes with attributions',
    html: `<section class="pb-quotes">
  <div class="pb-wrap">
    <h2>Collaborator Notes</h2>
    <div class="pb-quote-grid">
      <blockquote class="pb-quote-card">
        <p>"Our engineering team shipped the redesigned product site in two weeks with zero accessibility regressions."</p>
        <footer>Maya Lin, VP Product at Northstar</footer>
      </blockquote>
      <blockquote class="pb-quote-card">
        <p>"Rare combination of visual taste and clean frontend architecture that held up under heavy growth."</p>
        <footer>David Okafor, Founder at Fieldnotes</footer>
      </blockquote>
    </div>
  </div>
</section>`,
    css: `.pb-wrap { max-width: 1120px; margin: 0 auto; padding: 64px 24px; }
.pb-quotes h2 { font-size: 28px; margin: 0 0 24px; letter-spacing: -0.02em; }
.pb-quote-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 18px; }
.pb-quote-card { margin: 0; padding: 24px; border-radius: 14px; border: 1px solid rgba(128,128,128,0.22); background: var(--pb-surface); }
.pb-quote-card p { margin: 0 0 14px; font-size: 15px; line-height: 1.65; }
.pb-quote-card footer { font-size: 13px; color: var(--pb-muted); }`,
    js: '',
  },
  {
    id: 'block-contact-footer',
    kind: 'footer',
    label: 'Contact & Footer',
    summary: 'Direct call to action with email link and copyright line',
    html: `<footer id="contact" class="pb-footer">
  <div class="pb-wrap">
    <div class="pb-footer-card">
      <div>
        <h2>Ready to collaborate on your next launch?</h2>
        <p>Available for advisory work, design systems, and flagship product builds.</p>
      </div>
      <a href="mailto:hello@example.com" class="pb-btn-primary">Email studio</a>
    </div>
    <div class="pb-footer-bottom">
      <span>Built with Portfolio Builder Visual Studio</span>
      <span>MIT License</span>
    </div>
  </div>
</footer>`,
    css: `.pb-wrap { max-width: 1120px; margin: 0 auto; padding: 56px 24px 36px; }
.pb-footer-card { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px; padding: 32px; border-radius: 16px; border: 1px solid rgba(128,128,128,0.24); background: var(--pb-surface); }
.pb-footer-card h2 { margin: 0 0 6px; font-size: 24px; letter-spacing: -0.02em; }
.pb-footer-card p { margin: 0; color: var(--pb-muted); font-size: 14px; }
.pb-btn-primary { display: inline-flex; align-items: center; padding: 11px 20px; border-radius: 9px; background: var(--pb-accent); color: #09090b; font-weight: 600; font-size: 14px; text-decoration: none; }
.pb-footer-bottom { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-top: 28px; padding-top: 20px; border-top: 1px solid rgba(128,128,128,0.16); font-size: 12px; color: var(--pb-muted); }`,
    js: '',
  },
];

const EXPORT_FORMATS: Array<{ id: ExportFormatId; shortLabel: string }> = [
  { id: 'html', shortLabel: 'Standalone HTML' },
  { id: 'split', shortLabel: 'Split HTML/CSS/JS' },
  { id: 'tailwind', shortLabel: 'Tailwind CSS' },
  { id: 'react-tsx', shortLabel: 'React TSX' },
  { id: 'nextjs', shortLabel: 'Next.js' },
  { id: 'vue', shortLabel: 'Vue 3 (.vue)' },
  { id: 'svelte', shortLabel: 'Svelte (.svelte)' },
];

const BLOB_LIVE_CHANNEL = 'pb-visual-studio-live';

function makeStarterBlocks(): StudioSectionBlock[] {
  return [READY_BLOCKS[0], READY_BLOCKS[1], READY_BLOCKS[2], READY_BLOCKS[7]].map((preset) => ({
    uid: nextStudioSectionUid('blk'),
    sourceTemplateName: 'Ready Block',
    kind: preset.kind,
    label: preset.label,
    html: preset.html,
    css: preset.css,
    js: preset.js,
  }));
}

export default function LabsSandboxBuilder({
  initialTemplateId = null,
  incomingComponent = null,
}: LabsSandboxBuilderProps) {
  const [pageTitle, setPageTitle] = useState('Custom Portfolio Build');
  const [palette, setPalette] = useState<StudioThemePalette>(STUDIO_THEME_PRESETS[0]);
  const [blocks, setBlocks] = useState<StudioSectionBlock[]>(() =>
    initialTemplateId ? [] : makeStarterBlocks()
  );
  const [selectedUid, setSelectedUid] = useState<string | null>(null);

  // Structural revision triggers srcDoc rebuild ONLY for layout/style/code edits (never during inline typing inside iframe)
  const [canvasRev, setCanvasRev] = useState(1);

  // Left sidebar tabs
  const [leftTab, setLeftTab] = useState<'templates' | 'blocks' | 'outline'>('templates');
  const [templateQuery, setTemplateQuery] = useState('');
  const [catalog, setCatalog] = useState<SearchableTemplate[]>(
    () => (getLoadedCatalog() || featuredTemplates) as SearchableTemplate[]
  );
  const [loadingCatalog, setLoadingCatalog] = useState(false);

  // Template section extraction state
  const [inspectingTemplate, setInspectingTemplate] = useState<ExtractableTemplateMeta | null>(null);
  const [extractedSections, setExtractedSections] = useState<StudioSectionBlock[]>([]);
  const [extractingLoading, setExtractingLoading] = useState(false);
  const [extractNotice, setExtractNotice] = useState<string | null>(null);

  // Center & right UI states
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [paletteMenuOpen, setPaletteMenuOpen] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [inspectorTab, setInspectorTab] = useState<'visual' | 'code'>('visual');
  const [exportOpen, setExportOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormatId>('html');
  const [copiedCode, setCopiedCode] = useState(false);
  const [dragOverCanvas, setDragOverCanvas] = useState(false);
  const [dragBlockIndex, setDragBlockIndex] = useState<number | null>(null);

  // Inline selected DOM element info synced from canvas iframe
  const [selectedTarget, setSelectedTarget] = useState<{
    uid: string;
    tagName: string;
    text: string;
    href: string;
    src: string;
    alt: string;
  } | null>(null);

  const canvasIframeRef = useRef<HTMLIFrameElement | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  const broadcastRef = useRef<BroadcastChannel | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const handledImportRef = useRef<string | null>(null);
  const handledComponentNonceRef = useRef<number>(0);

  // Ensure full 917-template catalog loads for section extraction
  const ensureCatalogLoaded = useCallback(() => {
    const cached = getLoadedCatalog();
    if (cached) {
      setCatalog(cached as SearchableTemplate[]);
      return Promise.resolve(cached as SearchableTemplate[]);
    }
    setLoadingCatalog(true);
    return fetchFullCatalog()
      .then((items) => {
        setCatalog(items as SearchableTemplate[]);
        setLoadingCatalog(false);
        return items as SearchableTemplate[];
      })
      .catch(() => {
        setLoadingCatalog(false);
        return catalog;
      });
  }, [catalog]);

  useEffect(() => {
    Promise.resolve().then(() => {
      ensureCatalogLoaded();
    });
  }, [ensureCatalogLoaded]);

  // Setup BroadcastChannel so any open blob: tab syncs live
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const ch = new BroadcastChannel(BLOB_LIVE_CHANNEL);
    broadcastRef.current = ch;
    return () => {
      ch.close();
      broadcastRef.current = null;
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, []);

  // Build current StudioPageDocument
  const currentDoc = useMemo<StudioPageDocument>(
    () => ({
      title: pageTitle,
      palette,
      blocks,
    }),
    [pageTitle, palette, blocks]
  );

  // Broadcast live document changes to any open blob: browser tab
  useEffect(() => {
    if (!broadcastRef.current) return;
    broadcastRef.current.postMessage({
      type: 'pb-blob-sync',
      title: currentDoc.title,
      stylesCss: compileDocumentStylesCss(currentDoc),
      bodyHtml: compileDocumentBodyHtml(currentDoc),
    });
  }, [currentDoc]);

  // Build canvas srcDoc ONLY when canvasRev updates (prevents resetting inline typing focus)
  const canvasDocSnapshot = useMemo(() => {
    return compileStandaloneHtml(currentDoc, { interactiveCanvas: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvasRev]);

  const bumpCanvas = useCallback(() => {
    setCanvasRev((r) => r + 1);
  }, []);

  // Search templates using Zero-Dead-End Search v2
  const searchIndex = useMemo<SearchIndex<SearchableTemplate>>(() => {
    const shared = getLoadedSearchIndex();
    const loaded = getLoadedCatalog();
    if (loaded && shared && catalog === loaded) {
      return shared as SearchIndex<SearchableTemplate>;
    }
    return createSearchIndex(catalog);
  }, [catalog]);

  const templateSearchMatches = useMemo(() => {
    const q = templateQuery.trim();
    if (!q) return catalog.slice(0, 24);
    const res = runSmartSearch(searchIndex, q);
    if (res.strictMatches.length > 0) return res.strictMatches.slice(0, 30).map((m) => m.item);
    if (res.partialMatches.length > 0) return res.partialMatches.slice(0, 24).map((m) => m.item);
    return res.fallbackMatches.slice(0, 18).map((m) => m.item);
  }, [catalog, searchIndex, templateQuery]);

  // Extract sections from a chosen template
  const inspectAndExtractTemplate = useCallback(
    async (tpl: ExtractableTemplateMeta, autoImportFullPage = false) => {
      setInspectingTemplate(tpl);
      setExtractingLoading(true);
      setExtractNotice(null);
      try {
        const bundle = await fetchAndExtractTemplateSections(tpl);
        setExtractedSections(bundle.sections);
        setExtractingLoading(false);

        if (autoImportFullPage && bundle.sections.length > 0) {
          setPageTitle(`${tpl.name} Remix`);
          setBlocks(bundle.sections);
          setSelectedUid(bundle.sections[0].uid);
          setInspectorOpen(true);
          setLeftTab('outline');
          setExtractNotice(`Imported ${bundle.sections.length} sections from ${tpl.name}.`);
          bumpCanvas();
        }
      } catch {
        setExtractingLoading(false);
        setExtractNotice(`Could not parse sections for ${tpl.name}.`);
      }
    },
    [bumpCanvas]
  );

  // Handle ?import=<templateId> deep link from /templates/
  useEffect(() => {
    if (!initialTemplateId || handledImportRef.current === initialTemplateId) return;
    handledImportRef.current = initialTemplateId;
    ensureCatalogLoaded().then((items) => {
      const target = items.find(
        (t) => t.id === initialTemplateId || t.name.toLowerCase() === initialTemplateId.toLowerCase()
      );
      if (target) {
        inspectAndExtractTemplate(target as ExtractableTemplateMeta, true);
      } else {
        setBlocks(makeStarterBlocks());
        bumpCanvas();
      }
    });
  }, [initialTemplateId, ensureCatalogLoaded, inspectAndExtractTemplate, bumpCanvas]);

  // Handle Effects Shelf "+ Visual Studio" incoming component
  useEffect(() => {
    if (!incomingComponent || incomingComponent.nonce <= handledComponentNonceRef.current) return;
    handledComponentNonceRef.current = incomingComponent.nonce;
    const newBlock: StudioSectionBlock = {
      uid: nextStudioSectionUid('comp'),
      sourceTemplateId: incomingComponent.id,
      sourceTemplateName: `Component (${incomingComponent.category})`,
      kind: 'component',
      label: incomingComponent.name,
      html: `<section style="padding:48px 24px;display:flex;justify-content:center;align-items:center;">\n${incomingComponent.html}\n</section>`,
      css: incomingComponent.css,
      js: incomingComponent.js,
    };
    Promise.resolve().then(() => {
      setBlocks((prev) => [...prev, newBlock]);
      setSelectedUid(newBlock.uid);
      setInspectorOpen(true);
      setExtractNotice(`Added "${incomingComponent.name}" component onto canvas.`);
      bumpCanvas();
    });
  }, [incomingComponent, bumpCanvas]);

  // Listen to interactive canvas iframe postMessage events (click-to-select & inline text edit)
  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      const d = ev.data;
      if (!d || typeof d !== 'object') return;
      if (d.type === 'pb-canvas-select' && typeof d.uid === 'string') {
        setSelectedUid(d.uid);
        setInspectorOpen(true);
        setSelectedTarget({
          uid: d.uid,
          tagName: String(d.tagName || 'DIV'),
          text: String(d.text || ''),
          href: String(d.href || ''),
          src: String(d.src || ''),
          alt: String(d.alt || ''),
        });
      } else if (d.type === 'pb-canvas-inline-edit' && typeof d.uid === 'string' && typeof d.html === 'string') {
        setBlocks((prev) =>
          prev.map((b) => (b.uid === d.uid ? { ...b, html: d.html } : b))
        );
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const selectedBlock = useMemo(
    () => blocks.find((b) => b.uid === selectedUid) || null,
    [blocks, selectedUid]
  );

  const selectBlock = (uid: string) => {
    setSelectedUid(uid);
    setInspectorOpen(true);
    try {
      canvasIframeRef.current?.contentWindow?.postMessage(
        { type: 'pb-canvas-highlight', uid },
        '*'
      );
    } catch {
      // Ignore cross-frame timing errors
    }
  };

  const addSectionToCanvas = (source: StudioSectionBlock | ReadyBlockPreset, insertIndex?: number) => {
    const block: StudioSectionBlock = {
      uid: nextStudioSectionUid('blk'),
      sourceTemplateId:
        'sourceTemplateId' in source
          ? source.sourceTemplateId
          : 'id' in source
            ? source.id
            : undefined,
      sourceTemplateName:
        'sourceTemplateName' in source && source.sourceTemplateName
          ? source.sourceTemplateName
          : 'Ready Block',
      kind: source.kind,
      label: source.label,
      html: source.html,
      css: source.css,
      js: source.js,
      externalStylesheets: 'externalStylesheets' in source ? source.externalStylesheets : undefined,
      overrides: 'overrides' in source && source.overrides ? { ...source.overrides } : undefined,
    };

    setBlocks((prev) => {
      const next = [...prev];
      if (typeof insertIndex === 'number' && insertIndex >= 0 && insertIndex <= next.length) {
        next.splice(insertIndex, 0, block);
      } else {
        next.push(block);
      }
      return next;
    });
    setSelectedUid(block.uid);
    setInspectorOpen(true);
    bumpCanvas();
  };

  const addAllExtractedSections = () => {
    if (extractedSections.length === 0) return;
    const fresh = extractedSections.map((sec) => ({
      ...sec,
      uid: nextStudioSectionUid('tpl'),
    }));
    setBlocks((prev) => [...prev, ...fresh]);
    setSelectedUid(fresh[0].uid);
    setInspectorOpen(true);
    setExtractNotice(`Added ${fresh.length} sections from ${inspectingTemplate?.name || 'template'}.`);
    bumpCanvas();
  };

  const moveBlock = (index: number, delta: number) => {
    const targetIdx = index + delta;
    setBlocks((prev) => {
      if (targetIdx < 0 || targetIdx >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(targetIdx, 0, moved);
      return next;
    });
    bumpCanvas();
  };

  const duplicateBlock = (index: number) => {
    setBlocks((prev) => {
      const item = prev[index];
      if (!item) return prev;
      const copy: StudioSectionBlock = {
        ...item,
        uid: nextStudioSectionUid('dup'),
        label: `${item.label} (Copy)`,
        overrides: item.overrides ? { ...item.overrides } : undefined,
      };
      const next = [...prev];
      next.splice(index + 1, 0, copy);
      return next;
    });
    bumpCanvas();
  };

  const removeBlock = (uid: string) => {
    setBlocks((prev) => prev.filter((b) => b.uid !== uid));
    if (selectedUid === uid) {
      setSelectedUid(null);
      setInspectorOpen(false);
    }
    bumpCanvas();
  };

  const updateSelectedOverrides = (patch: Partial<StudioSectionStyleOverrides>) => {
    if (!selectedBlock) return;
    setBlocks((prev) =>
      prev.map((b) =>
        b.uid === selectedBlock.uid
          ? { ...b, overrides: { ...(b.overrides || {}), ...patch } }
          : b
      )
    );
    bumpCanvas();
  };

  const resetSelectedOverrides = () => {
    if (!selectedBlock) return;
    setBlocks((prev) =>
      prev.map((b) => (b.uid === selectedBlock.uid ? { ...b, overrides: undefined } : b))
    );
    bumpCanvas();
  };

  const updateSelectedCodeField = (field: 'html' | 'css' | 'js' | 'label', value: string) => {
    if (!selectedBlock) return;
    setBlocks((prev) =>
      prev.map((b) => (b.uid === selectedBlock.uid ? { ...b, [field]: value } : b))
    );
    bumpCanvas();
  };

  const patchTargetElement = (patch: { text?: string; href?: string; src?: string; alt?: string }) => {
    if (!selectedTarget) return;
    const next = { ...selectedTarget, ...patch };
    setSelectedTarget(next);
    try {
      canvasIframeRef.current?.contentWindow?.postMessage(
        { type: 'pb-canvas-patch-target', ...next },
        '*'
      );
    } catch {
      // Ignore cross-frame error
    }
  };

  // Launch full assembled site inside a clean standalone blob: browser tab
  const openLiveBlobTab = () => {
    const htmlDoc = compileStandaloneHtml(currentDoc, {
      liveBlobChannel: BLOB_LIVE_CHANNEL,
      interactiveCanvas: false,
    });
    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
    }
    const url = URL.createObjectURL(blob);
    blobUrlRef.current = url;
    window.open(url, '_blank');
  };

  const activeExportBundle = useMemo(
    () => compileForFormat(currentDoc, exportFormat),
    [currentDoc, exportFormat]
  );

  const copyExportCode = async () => {
    try {
      const fullCopy = activeExportBundle.secondaryFiles
        ? `// === ${activeExportBundle.filename} ===\n${activeExportBundle.code}\n\n` +
          activeExportBundle.secondaryFiles
            .map((sf) => `// === ${sf.filename} ===\n${sf.code}`)
            .join('\n\n')
        : activeExportBundle.code;
      await navigator.clipboard.writeText(fullCopy);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const downloadExportFile = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const frameWidth =
    viewport === 'mobile' ? '390px' : viewport === 'tablet' ? '768px' : '100%';

  return (
    <div className="flex min-h-[calc(100vh-114px)] flex-col bg-[#09090b] text-[#f4f4f5]">
      {/* Studio Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0d0d11] px-4 py-2.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <input
            type="text"
            value={pageTitle}
            onChange={(e) => setPageTitle(e.target.value)}
            aria-label="Project title"
            className="w-44 truncate rounded-md border border-white/[0.08] bg-[#131319] px-2.5 py-1 text-xs font-medium text-[#f4f4f5] focus:border-[#e7b86b]/70 focus:outline-none sm:w-56"
          />
          <span className="hidden font-mono text-xs text-[#71717a] sm:inline">
            {blocks.length} {blocks.length === 1 ? 'section' : 'sections'}
          </span>
        </div>

        {/* Center Viewport Toggle + Theme Popover */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="hidden items-center gap-0.5 rounded-lg border border-white/[0.08] bg-[#121217] p-0.5 md:flex"
            role="group"
            aria-label="Canvas viewport size"
          >
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              title="Desktop preview"
              className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs ${
                viewport === 'desktop'
                  ? 'bg-[#f4f4f5] font-medium text-[#09090b]'
                  : 'text-[#a1a1aa] hover:text-white'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewport('tablet')}
              title="Tablet preview"
              className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs ${
                viewport === 'tablet'
                  ? 'bg-[#f4f4f5] font-medium text-[#09090b]'
                  : 'text-[#a1a1aa] hover:text-white'
              }`}
            >
              <Tablet className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              title="Mobile preview"
              className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs ${
                viewport === 'mobile'
                  ? 'bg-[#f4f4f5] font-medium text-[#09090b]'
                  : 'text-[#a1a1aa] hover:text-white'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Progressive Theme Popover (hidden until clicked) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setPaletteMenuOpen((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#131318] px-3 py-1.5 text-xs font-medium text-[#e4e4e7] hover:border-white/25"
            >
              <span
                className="h-3 w-3 rounded-full border border-white/20"
                style={{ backgroundColor: palette.accent }}
                aria-hidden="true"
              />
              <Palette className="h-3.5 w-3.5 text-[#a1a1aa]" />
              <span>Theme</span>
            </button>

            {paletteMenuOpen && (
              <div className="absolute right-0 top-10 z-50 w-72 rounded-xl border border-white/[0.12] bg-[#101015] p-3.5 shadow-2xl">
                <div className="mb-2.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#f4f4f5]">Color Theme</span>
                  <button
                    type="button"
                    onClick={() => setPaletteMenuOpen(false)}
                    aria-label="Close theme picker"
                    className="cursor-pointer text-[#71717a] hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {STUDIO_THEME_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setPalette(preset);
                        bumpCanvas();
                      }}
                      className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition-colors ${
                        palette.id === preset.id
                          ? 'border-[#e7b86b] bg-[#191713] text-white'
                          : 'border-white/[0.08] bg-[#14141a] text-[#d4d4d8] hover:border-white/20'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded border border-white/20"
                        style={{ backgroundColor: preset.accent }}
                      />
                      <span className="truncate">{preset.name}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/[0.08] pt-3 text-[11px] text-[#a1a1aa]">
                  <label className="flex flex-col gap-1">
                    <span>Background</span>
                    <input
                      type="color"
                      value={palette.bg}
                      onChange={(e) => {
                        setPalette((p) => ({ ...p, id: 'custom', bg: e.target.value }));
                        bumpCanvas();
                      }}
                      className="h-7 w-full cursor-pointer rounded border border-white/10 bg-transparent"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span>Text</span>
                    <input
                      type="color"
                      value={palette.text}
                      onChange={(e) => {
                        setPalette((p) => ({ ...p, id: 'custom', text: e.target.value }));
                        bumpCanvas();
                      }}
                      className="h-7 w-full cursor-pointer rounded border border-white/10 bg-transparent"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span>Accent</span>
                    <input
                      type="color"
                      value={palette.accent}
                      onChange={(e) => {
                        setPalette((p) => ({ ...p, id: 'custom', accent: e.target.value }));
                        bumpCanvas();
                      }}
                      className="h-7 w-full cursor-pointer rounded border border-white/10 bg-transparent"
                    />
                  </label>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              if (!selectedUid && blocks[0]) setSelectedUid(blocks[0].uid);
              setInspectorTab('code');
              setInspectorOpen((v) => !v || inspectorTab !== 'code');
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              inspectorOpen && inspectorTab === 'code'
                ? 'border-[#e7b86b]/60 bg-[#1a1711] text-[#f3cb84]'
                : 'border-white/[0.1] bg-[#131318] text-[#e4e4e7] hover:border-white/25'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>Edit code</span>
          </button>

          <button
            type="button"
            onClick={openLiveBlobTab}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#e7b86b]/50 bg-[#19150f] px-3 py-1.5 text-xs font-semibold text-[#f3cb84] transition-colors hover:border-[#e7b86b] hover:text-white"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Open live blob: tab</span>
          </button>

          <button
            type="button"
            onClick={() => setExportOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#f4f4f5] px-3.5 py-1.5 text-xs font-semibold text-[#09090b] transition-colors hover:bg-white"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export code</span>
          </button>
        </div>
      </div>

      {/* Main 3-Pane Progressive Studio */}
      <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
        {/* Pane 1: Left Library & Section Outline */}
        <aside
          aria-label="Template and block library"
          className="flex flex-col border-b border-white/[0.08] bg-[#0b0b0f] lg:col-span-3 lg:border-b-0 lg:border-r"
        >
          {/* Left Mode Tabs */}
          <div className="grid grid-cols-3 border-b border-white/[0.08] bg-[#0e0e13] p-1 text-xs">
            <button
              type="button"
              onClick={() => setLeftTab('templates')}
              className={`inline-flex cursor-pointer items-center justify-center gap-1 rounded-md py-2 font-medium ${
                leftTab === 'templates'
                  ? 'bg-[#1a1a22] text-[#f4f4f5]'
                  : 'text-[#a1a1aa] hover:text-white'
              }`}
            >
              <LayoutTemplate className="h-3.5 w-3.5 text-[#e7b86b]" />
              <span>917 Templates</span>
            </button>
            <button
              type="button"
              onClick={() => setLeftTab('blocks')}
              className={`inline-flex cursor-pointer items-center justify-center gap-1 rounded-md py-2 font-medium ${
                leftTab === 'blocks'
                  ? 'bg-[#1a1a22] text-[#f4f4f5]'
                  : 'text-[#a1a1aa] hover:text-white'
              }`}
            >
              <Blocks className="h-3.5 w-3.5 text-[#e7b86b]" />
              <span>Blocks</span>
            </button>
            <button
              type="button"
              onClick={() => setLeftTab('outline')}
              className={`inline-flex cursor-pointer items-center justify-center gap-1 rounded-md py-2 font-medium ${
                leftTab === 'outline'
                  ? 'bg-[#1a1a22] text-[#f4f4f5]'
                  : 'text-[#a1a1aa] hover:text-white'
              }`}
            >
              <ListTree className="h-3.5 w-3.5 text-[#e7b86b]" />
              <span>Outline ({blocks.length})</span>
            </button>
          </div>

          <div className="max-h-[420px] flex-1 overflow-y-auto p-3.5 lg:max-h-[calc(100vh-170px)]">
            {/* Tab 1: Extract Sections from Any of 917 Templates */}
            {leftTab === 'templates' && (
              <div>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717a]"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    type="text"
                    data-composite-input="true"
                    value={templateQuery}
                    onChange={(e) => setTemplateQuery(e.target.value)}
                    placeholder="Search 917 templates (e.g. y2, doctor)..."
                    className="w-full rounded-lg border border-white/[0.1] bg-[#131319] py-2 pl-8 pr-7 text-xs text-[#f4f4f5] placeholder-[#71717a] outline-none focus:border-white/30 focus:outline-none focus-visible:outline-none"
                  />
                  {templateQuery && (
                    <button
                      type="button"
                      onClick={() => setTemplateQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-[#71717a] hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {inspectingTemplate ? (
                  <div className="mt-3">
                    <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setInspectingTemplate(null);
                          setExtractedSections([]);
                        }}
                        className="cursor-pointer text-xs text-[#a1a1aa] hover:text-white"
                      >
                        ← Back to templates
                      </button>
                      {extractedSections.length > 0 && (
                        <button
                          type="button"
                          onClick={addAllExtractedSections}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-[#e7b86b] px-2.5 py-1 text-[11px] font-semibold text-[#09090b] hover:bg-[#f2ca81]"
                        >
                          <Plus className="h-3 w-3" />
                          <span>Import full page</span>
                        </button>
                      )}
                    </div>

                    <div className="mt-2.5">
                      <p className="text-xs font-semibold text-[#f4f4f5]">
                        {inspectingTemplate.name}
                      </p>
                      <p className="text-[11px] text-[#71717a]">
                        Drag any section below onto the canvas or click Add.
                      </p>
                    </div>

                    {extractingLoading ? (
                      <div className="mt-4 rounded-lg border border-white/[0.08] bg-[#111116] p-4 text-xs text-[#a1a1aa]">
                        Extracting template sections...
                      </div>
                    ) : (
                      <div className="mt-3 space-y-2">
                        {extractedSections.map((sec) => (
                          <div
                            key={sec.uid}
                            draggable
                            onDragStart={(e) => {
                              e.dataTransfer.setData(
                                'application/x-pb-section',
                                JSON.stringify(sec)
                              );
                            }}
                            className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-[#121218] p-2.5 hover:border-[#e7b86b]/50"
                          >
                            <div className="min-w-0">
                              <span className="font-mono text-[10px] uppercase text-[#e7b86b]">
                                {sec.kind}
                              </span>
                              <p className="truncate text-xs font-medium text-[#f4f4f5]">
                                {sec.label}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => addSectionToCanvas(sec)}
                              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded border border-white/[0.12] bg-[#181822] px-2 py-1 text-[11px] font-medium text-[#f4f4f5] hover:border-[#e7b86b]"
                            >
                              <Plus className="h-3 w-3" />
                              <span>Add</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-3 space-y-2">
                    {loadingCatalog && (
                      <p className="text-xs text-[#71717a]">Loading full 917-template index...</p>
                    )}
                    {templateSearchMatches.map((tpl) => {
                      const pal = tpl.palette || {
                        bg: '#131318',
                        fg: '#f4f4f5',
                        accent: '#e7b86b',
                      };
                      return (
                        <div
                          key={tpl.id}
                          className="flex items-center justify-between gap-2.5 rounded-lg border border-white/[0.07] bg-[#121217] p-2.5 transition-colors hover:border-white/20"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className="flex h-6 w-6 shrink-0 overflow-hidden rounded border border-white/15"
                              aria-hidden="true"
                            >
                              <span className="h-full w-1/2" style={{ backgroundColor: pal.bg }} />
                              <span
                                className="h-full w-1/2"
                                style={{ backgroundColor: pal.accent }}
                              />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium text-[#f4f4f5]">
                                {tpl.name}
                              </p>
                              <p className="truncate text-[11px] text-[#71717a]">
                                {tpl.role || tpl.category}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              inspectAndExtractTemplate(tpl as ExtractableTemplateMeta, false)
                            }
                            className="shrink-0 cursor-pointer rounded border border-white/[0.1] bg-[#181820] px-2 py-1 text-[11px] font-medium text-[#e4e4e7] hover:border-[#e7b86b]/60 hover:text-white"
                          >
                            Sections
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Ready Portfolio Blocks */}
            {leftTab === 'blocks' && (
              <div className="space-y-2.5">
                <p className="text-xs text-[#a1a1aa]">
                  Click Add or drag any ready section directly onto your page canvas.
                </p>
                {READY_BLOCKS.map((blk) => (
                  <div
                    key={blk.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('application/x-pb-preset', blk.id);
                    }}
                    className="rounded-lg border border-white/[0.08] bg-[#121218] p-3 transition-colors hover:border-[#e7b86b]/50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#f4f4f5]">{blk.label}</span>
                      <button
                        type="button"
                        onClick={() => addSectionToCanvas(blk)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded border border-white/[0.12] bg-[#181822] px-2 py-1 text-[11px] font-medium text-[#f4f4f5] hover:border-[#e7b86b]"
                      >
                        <Plus className="h-3 w-3" />
                        <span>Add</span>
                      </button>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#71717a]">{blk.summary}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 3: Draggable Page Outline */}
            {leftTab === 'outline' && (
              <div className="space-y-2">
                {blocks.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-white/[0.1] p-4 text-center text-xs text-[#71717a]">
                    No sections on canvas yet. Add one from 917 Templates or Ready Blocks.
                  </div>
                ) : (
                  blocks.map((blk, idx) => {
                    const isSelected = blk.uid === selectedUid;
                    return (
                      <div
                        key={blk.uid}
                        draggable
                        onDragStart={() => setDragBlockIndex(idx)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => {
                          if (dragBlockIndex === null || dragBlockIndex === idx) return;
                          setBlocks((prev) => {
                            const next = [...prev];
                            const [moved] = next.splice(dragBlockIndex, 1);
                            next.splice(idx, 0, moved);
                            return next;
                          });
                          setDragBlockIndex(null);
                          bumpCanvas();
                        }}
                        onClick={() => selectBlock(blk.uid)}
                        className={`cursor-pointer rounded-lg border p-2.5 transition-colors ${
                          isSelected
                            ? 'border-[#e7b86b]/70 bg-[#1a1712]'
                            : 'border-white/[0.08] bg-[#121218] hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <span className="font-mono text-[10px] uppercase text-[#e7b86b]">
                              {blk.kind}
                            </span>
                            <p className="truncate text-xs font-medium text-[#f4f4f5]">
                              {blk.label}
                            </p>
                          </div>
                          <div
                            className="flex shrink-0 items-center gap-0.5"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => moveBlock(idx, -1)}
                              disabled={idx === 0}
                              aria-label="Move section up"
                              className="cursor-pointer rounded p-1 text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white disabled:opacity-30"
                            >
                              <ArrowUp className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveBlock(idx, 1)}
                              disabled={idx === blocks.length - 1}
                              aria-label="Move section down"
                              className="cursor-pointer rounded p-1 text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white disabled:opacity-30"
                            >
                              <ArrowDown className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => duplicateBlock(idx)}
                              aria-label="Duplicate section"
                              className="cursor-pointer rounded p-1 text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white"
                            >
                              <Copy className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeBlock(blk.uid)}
                              aria-label="Remove section"
                              className="cursor-pointer rounded p-1 text-[#f87171] hover:bg-red-500/10"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </aside>

        {/* Pane 2: Calm Center Live Interactive Canvas */}
        <section
          aria-label="Interactive visual canvas"
          onDragOver={(e) => {
            e.preventDefault();
            setDragOverCanvas(true);
          }}
          onDragLeave={() => setDragOverCanvas(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOverCanvas(false);
            const rawSec = e.dataTransfer.getData('application/x-pb-section');
            if (rawSec) {
              try {
                const parsed = JSON.parse(rawSec) as StudioSectionBlock;
                addSectionToCanvas(parsed);
                return;
              } catch {
                // Ignore invalid drag payload
              }
            }
            const presetId = e.dataTransfer.getData('application/x-pb-preset');
            if (presetId) {
              const found = READY_BLOCKS.find((b) => b.id === presetId);
              if (found) addSectionToCanvas(found);
            }
          }}
          className={`relative flex flex-col bg-[#060608] p-3 sm:p-4 ${
            inspectorOpen && selectedBlock ? 'lg:col-span-6' : 'lg:col-span-9'
          }`}
        >
          {/* Quiet helper strip */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#a1a1aa]">
            <div className="flex items-center gap-2">
              <Eye className="h-3.5 w-3.5 text-[#e7b86b]" />
              <span>
                Click any text, link, or section on the canvas below to edit it live without coding.
              </span>
            </div>
            {extractNotice && (
              <span className="font-mono text-[11px] text-[#e7b86b]">{extractNotice}</span>
            )}
          </div>

          {blocks.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.12] bg-[#0b0b10] p-8 text-center">
              <h2 className="text-xl font-semibold text-[#f4f4f5]">Start your visual page build</h2>
              <p className="mt-2 max-w-md text-sm text-[#a1a1aa]">
                Pick a starting point below, or drag any section directly from the left library.
              </p>
              <div className="mt-6 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => {
                    setLeftTab('templates');
                    searchInputRef.current?.focus();
                  }}
                  className="cursor-pointer rounded-xl border border-white/[0.1] bg-[#121218] p-4 text-left transition-colors hover:border-[#e7b86b]/60"
                >
                  <LayoutTemplate className="h-4 w-4 text-[#e7b86b]" />
                  <div className="mt-2 text-sm font-semibold text-[#f4f4f5]">
                    Import from 917 templates
                  </div>
                  <p className="mt-1 text-xs text-[#71717a]">
                    Extract real sections from any portfolio site.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setBlocks(makeStarterBlocks());
                    setExtractNotice('Loaded 4-section starter portfolio layout.');
                    bumpCanvas();
                  }}
                  className="cursor-pointer rounded-xl border border-white/[0.1] bg-[#121218] p-4 text-left transition-colors hover:border-[#e7b86b]/60"
                >
                  <Blocks className="h-4 w-4 text-[#e7b86b]" />
                  <div className="mt-2 text-sm font-semibold text-[#f4f4f5]">
                    Load starter layout
                  </div>
                  <p className="mt-1 text-xs text-[#71717a]">
                    Navbar, Hero, Project Grid, and Contact Footer.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => addSectionToCanvas(READY_BLOCKS[1])}
                  className="cursor-pointer rounded-xl border border-white/[0.1] bg-[#121218] p-4 text-left transition-colors hover:border-[#e7b86b]/60"
                >
                  <Plus className="h-4 w-4 text-[#e7b86b]" />
                  <div className="mt-2 text-sm font-semibold text-[#f4f4f5]">Add custom hero</div>
                  <p className="mt-1 text-xs text-[#71717a]">
                    Begin with a clean editable hero block.
                  </p>
                </button>
              </div>
            </div>
          ) : (
            <div
              className={`relative flex flex-1 justify-center overflow-hidden rounded-xl border transition-colors ${
                dragOverCanvas
                  ? 'border-[#e7b86b] bg-[#12100b]'
                  : 'border-white/[0.1] bg-[#0b0b0f]'
              }`}
            >
              <div
                className="h-full min-h-[560px] overflow-hidden bg-[#09090b] transition-[width] duration-200"
                style={{ width: frameWidth, maxWidth: '100%' }}
              >
                <iframe
                  ref={canvasIframeRef}
                  srcDoc={canvasDocSnapshot}
                  title="Visual Page Studio Interactive Canvas"
                  sandbox="allow-scripts allow-same-origin"
                  className="h-full min-h-[580px] w-full border-0"
                />
              </div>
            </div>
          )}
        </section>

        {/* Pane 3: Contextual Visual & Code Inspector (Appears Only When Needed) */}
        {inspectorOpen && selectedBlock && (
          <aside
            aria-label="Selected section inspector"
            className="flex flex-col border-t border-white/[0.08] bg-[#0b0b0f] lg:col-span-3 lg:border-l lg:border-t-0"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#f4f4f5]">
                  {selectedBlock.label}
                </p>
                <p className="truncate font-mono text-[11px] text-[#71717a]">
                  {selectedBlock.sourceTemplateName || 'Custom section'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInspectorOpen(false)}
                aria-label="Close inspector"
                className="cursor-pointer rounded p-1 text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 border-b border-white/[0.08] bg-[#0e0e13] p-1 text-xs">
              <button
                type="button"
                onClick={() => setInspectorTab('visual')}
                className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md py-1.5 font-medium ${
                  inspectorTab === 'visual'
                    ? 'bg-[#1a1a22] text-white'
                    : 'text-[#a1a1aa] hover:text-white'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#e7b86b]" />
                <span>Visual Styles</span>
              </button>
              <button
                type="button"
                onClick={() => setInspectorTab('code')}
                className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md py-1.5 font-medium ${
                  inspectorTab === 'code'
                    ? 'bg-[#1a1a22] text-white'
                    : 'text-[#a1a1aa] hover:text-white'
                }`}
              >
                <Code2 className="h-3.5 w-3.5 text-[#e7b86b]" />
                <span>Section Code</span>
              </button>
            </div>

            <div className="max-h-[460px] flex-1 overflow-y-auto p-4 lg:max-h-[calc(100vh-215px)]">
              {inspectorTab === 'visual' ? (
                <div className="space-y-5 text-xs">
                  {/* Clicked Canvas Element Controls */}
                  {selectedTarget && selectedTarget.uid === selectedBlock.uid && (
                    <div className="space-y-3 rounded-lg border border-[#38bdf8]/35 bg-[#0e151d] p-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold text-[#7dd3fc]">
                          Selected &lt;{selectedTarget.tagName.toLowerCase()}&gt;
                        </span>
                      </div>

                      {selectedTarget.tagName !== 'IMG' && (
                        <label className="block">
                          <span className="text-[#a1a1aa]">Text content</span>
                          <input
                            type="text"
                            value={selectedTarget.text}
                            onChange={(e) => patchTargetElement({ text: e.target.value })}
                            className="mt-1 w-full rounded-md border border-white/[0.12] bg-[#0a0f15] px-2.5 py-1.5 text-xs text-white focus:border-[#38bdf8] focus:outline-none"
                          />
                        </label>
                      )}

                      {selectedTarget.tagName === 'A' && (
                        <label className="block">
                          <span className="text-[#a1a1aa]">Link destination (href)</span>
                          <input
                            type="text"
                            value={selectedTarget.href}
                            onChange={(e) => patchTargetElement({ href: e.target.value })}
                            placeholder="https://... or #work"
                            className="mt-1 w-full rounded-md border border-white/[0.12] bg-[#0a0f15] px-2.5 py-1.5 font-mono text-xs text-white focus:border-[#38bdf8] focus:outline-none"
                          />
                        </label>
                      )}

                      {selectedTarget.tagName === 'IMG' && (
                        <>
                          <label className="block">
                            <span className="text-[#a1a1aa]">Image URL</span>
                            <input
                              type="text"
                              value={selectedTarget.src}
                              onChange={(e) => patchTargetElement({ src: e.target.value })}
                              className="mt-1 w-full rounded-md border border-white/[0.12] bg-[#0a0f15] px-2.5 py-1.5 font-mono text-xs text-white focus:border-[#38bdf8] focus:outline-none"
                            />
                          </label>
                          <label className="block">
                            <span className="text-[#a1a1aa]">Alt text</span>
                            <input
                              type="text"
                              value={selectedTarget.alt}
                              onChange={(e) => patchTargetElement({ alt: e.target.value })}
                              className="mt-1 w-full rounded-md border border-white/[0.12] bg-[#0a0f15] px-2.5 py-1.5 text-xs text-white focus:border-[#38bdf8] focus:outline-none"
                            />
                          </label>
                        </>
                      )}
                    </div>
                  )}

                  {/* Visual Color & Spacing Sliders */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#f4f4f5]">Section Appearance</span>
                      <button
                        type="button"
                        onClick={resetSelectedOverrides}
                        className="cursor-pointer font-mono text-[11px] text-[#71717a] hover:text-white"
                      >
                        Reset
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <label className="flex flex-col gap-1 text-[11px] text-[#a1a1aa]">
                        <span>Background</span>
                        <input
                          type="color"
                          value={selectedBlock.overrides?.bgColor || palette.bg}
                          onChange={(e) => updateSelectedOverrides({ bgColor: e.target.value })}
                          className="h-8 w-full cursor-pointer rounded border border-white/10 bg-transparent"
                        />
                      </label>
                      <label className="flex flex-col gap-1 text-[11px] text-[#a1a1aa]">
                        <span>Text</span>
                        <input
                          type="color"
                          value={selectedBlock.overrides?.textColor || palette.text}
                          onChange={(e) => updateSelectedOverrides({ textColor: e.target.value })}
                          className="h-8 w-full cursor-pointer rounded border border-white/10 bg-transparent"
                        />
                      </label>
                      <label className="flex flex-col gap-1 text-[11px] text-[#a1a1aa]">
                        <span>Accent</span>
                        <input
                          type="color"
                          value={selectedBlock.overrides?.accentColor || palette.accent}
                          onChange={(e) => updateSelectedOverrides({ accentColor: e.target.value })}
                          className="h-8 w-full cursor-pointer rounded border border-white/10 bg-transparent"
                        />
                      </label>
                    </div>

                    <label className="block">
                      <div className="flex justify-between text-[#a1a1aa]">
                        <span>Vertical Padding</span>
                        <span className="font-mono text-[#e4e4e7]">
                          {selectedBlock.overrides?.paddingY ?? 0}px
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={120}
                        step={4}
                        value={selectedBlock.overrides?.paddingY ?? 0}
                        onChange={(e) =>
                          updateSelectedOverrides({ paddingY: Number(e.target.value) })
                        }
                        className="mt-1.5 w-full accent-[#e7b86b]"
                      />
                    </label>

                    <label className="block">
                      <div className="flex justify-between text-[#a1a1aa]">
                        <span>Corner Radius</span>
                        <span className="font-mono text-[#e4e4e7]">
                          {selectedBlock.overrides?.borderRadius ?? 0}px
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={40}
                        step={2}
                        value={selectedBlock.overrides?.borderRadius ?? 0}
                        onChange={(e) =>
                          updateSelectedOverrides({ borderRadius: Number(e.target.value) })
                        }
                        className="mt-1.5 w-full accent-[#e7b86b]"
                      />
                    </label>

                    <label className="block">
                      <div className="flex justify-between text-[#a1a1aa]">
                        <span>Text Scale</span>
                        <span className="font-mono text-[#e4e4e7]">
                          {selectedBlock.overrides?.fontScale ?? 100}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={85}
                        max={130}
                        step={5}
                        value={selectedBlock.overrides?.fontScale ?? 100}
                        onChange={(e) =>
                          updateSelectedOverrides({ fontScale: Number(e.target.value) })
                        }
                        className="mt-1.5 w-full accent-[#e7b86b]"
                      />
                    </label>
                  </div>

                  {/* Quick Section Position & Delete */}
                  <div className="flex items-center gap-2 border-t border-white/[0.08] pt-4">
                    <Link
                      href="/guide/"
                      className="text-[11px] text-[#71717a] underline underline-offset-4 hover:text-white"
                    >
                      Need help customizing?
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeBlock(selectedBlock.uid)}
                      className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-md border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-[11px] text-red-300 hover:bg-red-500/20"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Remove section</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-xs">
                  <label className="block">
                    <span className="text-[#a1a1aa]">Section Label</span>
                    <input
                      type="text"
                      value={selectedBlock.label}
                      onChange={(e) => updateSelectedCodeField('label', e.target.value)}
                      className="mt-1 w-full rounded-md border border-white/[0.1] bg-[#131319] px-2.5 py-1.5 text-xs text-white"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[#e7b86b]">HTML</span>
                    <textarea
                      rows={8}
                      value={selectedBlock.html}
                      onChange={(e) => updateSelectedCodeField('html', e.target.value)}
                      spellCheck={false}
                      className="mt-1 w-full rounded-lg border border-white/[0.1] bg-[#08080b] p-2.5 font-mono text-[11px] leading-relaxed text-[#e4e4e7] focus:border-[#e7b86b] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[#e7b86b]">CSS (automatically scoped)</span>
                    <textarea
                      rows={6}
                      value={selectedBlock.css}
                      onChange={(e) => updateSelectedCodeField('css', e.target.value)}
                      spellCheck={false}
                      className="mt-1 w-full rounded-lg border border-white/[0.1] bg-[#08080b] p-2.5 font-mono text-[11px] leading-relaxed text-[#e4e4e7] focus:border-[#e7b86b] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[#e7b86b]">JavaScript</span>
                    <textarea
                      rows={4}
                      value={selectedBlock.js}
                      onChange={(e) => updateSelectedCodeField('js', e.target.value)}
                      spellCheck={false}
                      className="mt-1 w-full rounded-lg border border-white/[0.1] bg-[#08080b] p-2.5 font-mono text-[11px] leading-relaxed text-[#e4e4e7] focus:border-[#e7b86b] focus:outline-none"
                    />
                  </label>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* Multi-Framework Code Export Modal */}
      {exportOpen && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Export multi-framework source code"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setExportOpen(false);
          }}
        >
          <div className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0c0c10] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
              <div>
                <h2 className="text-base font-semibold text-[#f4f4f5]">
                  Export compiled code ({activeExportBundle.label})
                </h2>
                <p className="mt-0.5 text-xs text-[#a1a1aa]">
                  Includes all {blocks.length} sections, scoped styles, and visual edits.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExportOpen(false)}
                aria-label="Close export modal"
                className="cursor-pointer rounded-lg border border-white/[0.1] bg-[#14141b] p-1.5 text-[#a1a1aa] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 border-b border-white/[0.08] bg-[#111116] px-5 py-2.5">
              {EXPORT_FORMATS.map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => {
                    setExportFormat(fmt.id);
                    setCopiedCode(false);
                  }}
                  className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    exportFormat === fmt.id
                      ? 'bg-[#f4f4f5] text-[#09090b]'
                      : 'text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {fmt.shortLabel}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto bg-[#08080b] p-5">
              <div className="mb-2 flex items-center justify-between text-xs text-[#a1a1aa]">
                <span className="font-mono text-[#e7b86b]">{activeExportBundle.filename}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={copyExportCode}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/[0.12] bg-[#14141a] px-3 py-1 text-xs font-medium text-[#f4f4f5] hover:border-white/25"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy code</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadExportFile(activeExportBundle.filename, activeExportBundle.code)
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#e7b86b] px-3 py-1 text-xs font-semibold text-[#09090b] hover:bg-[#f1c981]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download {activeExportBundle.filename}</span>
                  </button>
                </div>
              </div>

              <pre className="max-h-[45vh] overflow-auto rounded-xl border border-white/[0.08] bg-[#0c0c10] p-4 font-mono text-xs leading-relaxed text-[#d4d4d8]">
                {activeExportBundle.code}
              </pre>

              {activeExportBundle.secondaryFiles &&
                activeExportBundle.secondaryFiles.map((sf) => (
                  <div key={sf.filename} className="mt-4">
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-mono text-[#e7b86b]">{sf.filename}</span>
                      <button
                        type="button"
                        onClick={() => downloadExportFile(sf.filename, sf.code)}
                        className="cursor-pointer rounded border border-white/[0.1] bg-[#14141a] px-2.5 py-1 text-[11px] text-[#e4e4e7] hover:text-white"
                      >
                        Download {sf.filename}
                      </button>
                    </div>
                    <pre className="max-h-[28vh] overflow-auto rounded-xl border border-white/[0.08] bg-[#0c0c10] p-4 font-mono text-xs leading-relaxed text-[#d4d4d8]">
                      {sf.code}
                    </pre>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
