'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  Blocks,
  Bold,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileCode2,
  ImagePlus,
  Italic,
  LayoutTemplate,
  ListTree,
  Monitor,
  Palette,
  Plus,
  Redo2,
  Search,
  SlidersHorizontal,
  Smartphone,
  Tablet,
  Trash2,
  Underline,
  Undo2,
  X,
} from 'lucide-react';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';
import featuredTemplates from '@/data/featured-templates.json';
import { fetchFullCatalog, getLoadedCatalog, getLoadedSearchIndex } from '@/lib/catalogLoader';
import {
  createSearchIndex,
  runSmartSearch,
  type SearchableTemplate,
  type SearchIndex,
} from '@/lib/smartSearch';
import {
  fetchAndExtractTemplateSections,
  nextStudioSectionUid,
  type ExtractableTemplateMeta,
  type StudioBreakpoint,
  type StudioElementStyleOverride,
  type StudioSectionBlock,
  type StudioSectionStyleOverrides,
} from '@/lib/templateSectionExtractor';
import {
  compileBlockElementOverridesCss,
  compileForFormat,
  compileStandaloneHtml,
  STUDIO_THEME_PRESETS,
  type ExportFormatId,
  type StudioPageDocument,
  type StudioThemePalette,
} from '@/lib/codeCompilers';
import {
  generateSessionToken,
  sanitizeColorOrGradient,
  sanitizeUrl,
} from '@/lib/studioSanitize';
import { openSandboxedBlobTab, type BlobShellSession } from '@/lib/studioBlobShell';
import { getLuminance } from '@/lib/colorContrast';

export interface IncomingStudioComponent {
  id: string;
  name: string;
  category: string;
  html: string;
  css: string;
  js: string;
  jsMode?: 'global' | 'scoped-root';
  nonce: number;
}

interface LabsSandboxBuilderProps {
  initialTemplateId?: string | null;
  incomingComponent?: IncomingStudioComponent | null;
  handoffDoc?: StudioPageDocument | null;
  handoffNonce?: number;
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

interface StudioHistorySnapshot {
  title: string;
  palette: StudioThemePalette;
  blocks: StudioSectionBlock[];
  templateBaseStyles: Record<string, string>;
  documentClasses: Record<string, string>;
}

interface RpcComponentItem {
  id: string;
  name: string;
  cat: string;
  note: string;
  js: boolean;
  kind?: string;
}

const MAX_HISTORY = 40;
const RPC_PAGE_SIZE = 24;
const ALLOWED_RASTER_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
  'image/avif',
]);
const MAX_UPLOAD_BYTES = 2 * 1024 * 1024;

const GRADIENT_PRESETS = [
  'linear-gradient(90deg, #e7b86b, #f472b6)',
  'linear-gradient(90deg, #38bdf8, #34d399)',
  'linear-gradient(90deg, #a78bfa, #38bdf8)',
  'linear-gradient(90deg, #f8fafc, #94a3b8)',
];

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
    summary: 'Headline, short bio, two clear action buttons, and role line',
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
      <p>Replace each card below with your own product launches, case studies, or repositories.</p>
    </div>
    <div class="pb-grid-3">
      <article class="pb-card">
        <span class="pb-card-tag pb-accent">Design System</span>
        <h3>Project One Title</h3>
        <p>Describe the user problem, component scope, and visual system you delivered across desktop and mobile.</p>
      </article>
      <article class="pb-card">
        <span class="pb-card-tag pb-accent">Web Application</span>
        <h3>Project Two Title</h3>
        <p>Summarize how you approached search, state management, and responsive layout performance.</p>
      </article>
      <article class="pb-card">
        <span class="pb-card-tag pb-accent">Interactive Build</span>
        <h3>Project Three Title</h3>
        <p>Highlight the engineering stack, browser rendering details, and links to live demos or source code.</p>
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
        <h3>Interface Design</h3>
        <p>Responsive web applications, design systems, and clear information hierarchy built with semantic markup.</p>
      </div>
      <div class="pb-cap-item">
        <h3>Frontend Engineering</h3>
        <p>Accessible React, Next.js, Vue, and vanilla TypeScript builds checked for contrast and keyboard navigation.</p>
      </div>
      <div class="pb-cap-item">
        <h3>Motion & Shaders</h3>
        <p>Purposeful transitions, smooth scrolling choreography, and WebGL scenes that respect reduced-motion preferences.</p>
      </div>
      <div class="pb-cap-item">
        <h3>Static Edge Hosting</h3>
        <p>Fast deployment pipelines ready for Cloudflare Pages, Vercel, Netlify, or GitHub Pages.</p>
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
          <h3>Role Title, Company Name</h3>
          <p>Outline the systems, launches, or team responsibilities you own in this position.</p>
        </div>
      </div>
      <div class="pb-tl-row">
        <span class="pb-tl-year pb-accent">2021 - 2024</span>
        <div>
          <h3>Previous Role, Company Name</h3>
          <p>Summarize the key product surfaces, tools, or outcomes you shipped during this period.</p>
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
    id: 'block-highlights',
    kind: 'section',
    label: 'Focus Highlights Strip',
    summary: 'Three editable highlight cells for key facts or focus areas',
    html: `<section class="pb-metrics">
  <div class="pb-wrap">
    <div class="pb-metrics-grid">
      <div class="pb-metric-cell">
        <strong class="pb-accent">Primary focus</strong>
        <span>Replace with your main discipline</span>
      </div>
      <div class="pb-metric-cell">
        <strong class="pb-accent">Core stack</strong>
        <span>Replace with tools and languages</span>
      </div>
      <div class="pb-metric-cell">
        <strong class="pb-accent">Availability</strong>
        <span>Replace with booking status or location</span>
      </div>
    </div>
  </div>
</section>`,
    css: `.pb-wrap { max-width: 1120px; margin: 0 auto; padding: 48px 24px; }
.pb-metrics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; border: 1px solid rgba(128,128,128,0.22); border-radius: 14px; padding: 24px; background: var(--pb-surface); }
.pb-metric-cell strong { display: block; font-size: 22px; color: var(--pb-accent); letter-spacing: -0.02em; }
.pb-metric-cell span { display: block; margin-top: 4px; font-size: 13px; color: var(--pb-muted); }`,
    js: '',
  },
  {
    id: 'block-quote-slots',
    kind: 'testimonials',
    label: 'Reference Quote Slots',
    summary: 'Two editable quote slots for verified collaborator notes',
    html: `<section class="pb-quotes">
  <div class="pb-wrap">
    <h2>Collaborator Notes</h2>
    <div class="pb-quote-grid">
      <blockquote class="pb-quote-card">
        <p>"Add a verified quote from a client, manager, or teammate here."</p>
        <footer>Reviewer Name, Role at Organization</footer>
      </blockquote>
      <blockquote class="pb-quote-card">
        <p>"Remove this section if you prefer to let selected work speak alone."</p>
        <footer>Reviewer Name, Role at Organization</footer>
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

function makeStarterBlocks(): StudioSectionBlock[] {
  const starterIds = ['block-navbar', 'block-hero', 'block-work', 'block-contact-footer'];
  return starterIds
    .map((id) => READY_BLOCKS.find((preset) => preset.id === id))
    .filter((preset): preset is ReadyBlockPreset => Boolean(preset))
    .map((preset) => ({
      uid: nextStudioSectionUid('blk'),
      sourceTemplateName: 'Ready Block',
      kind: preset.kind,
      label: preset.label,
      html: preset.html,
      css: preset.css,
      js: preset.js,
    }));
}

function buildPaletteFromTemplate(
  tplPal: { bg?: string; fg?: string; accent?: string } | undefined,
  fallback: StudioThemePalette
): StudioThemePalette {
  if (!tplPal || !tplPal.bg) return fallback;
  const bg = sanitizeColorOrGradient(tplPal.bg) || fallback.bg;
  const lum = getLuminance(bg);
  const isLight = lum > 0.45;
  const text = sanitizeColorOrGradient(tplPal.fg) || (isLight ? '#18181b' : '#f4f4f5');
  const accent = sanitizeColorOrGradient(tplPal.accent) || fallback.accent;
  return {
    id: 'template-imported',
    name: 'Template Palette',
    bg,
    surface: isLight ? '#ece8e1' : '#141418',
    text,
    muted: isLight ? '#52525b' : '#a1a1aa',
    accent,
  };
}

function parseOptionalNumber(raw: string): number | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : undefined;
}

export default function LabsSandboxBuilder({
  initialTemplateId = null,
  incomingComponent = null,
  handoffDoc = null,
  handoffNonce = 0,
}: LabsSandboxBuilderProps) {
  const [bridgeToken] = useState<string>(() => generateSessionToken());
  const [rpcToken] = useState<string>(() => generateSessionToken());

  const [pageTitle, setPageTitle] = useState('Custom Portfolio Build');
  const [palette, setPalette] = useState<StudioThemePalette>(STUDIO_THEME_PRESETS[0]);
  const [blocks, setBlocks] = useState<StudioSectionBlock[]>(() =>
    initialTemplateId ? [] : makeStarterBlocks()
  );
  const [templateBaseStyles, setTemplateBaseStyles] = useState<Record<string, string>>({});
  const [documentClasses, setDocumentClasses] = useState<Record<string, string>>({});
  const [spaNotice, setSpaNotice] = useState<string | null>(null);
  const [selectedUid, setSelectedUid] = useState<string | null>(null);

  // Undo / redo history stacks
  const [past, setPast] = useState<StudioHistorySnapshot[]>([]);
  const [future, setFuture] = useState<StudioHistorySnapshot[]>([]);

  // Structural revision triggers srcDoc rebuild ONLY for layout/style/code edits
  const [canvasRev, setCanvasRev] = useState(1);

  // Left sidebar tabs
  const [leftTab, setLeftTab] = useState<'templates' | 'components' | 'blocks' | 'outline'>(
    'templates'
  );
  const [templateQuery, setTemplateQuery] = useState('');
  const [catalog, setCatalog] = useState<SearchableTemplate[]>(
    () => (getLoadedCatalog() || featuredTemplates) as SearchableTemplate[]
  );
  const [loadingCatalog, setLoadingCatalog] = useState(false);

  // In-studio Effects Shelf RPC bridge state
  const [rpcMounted, setRpcMounted] = useState(false);
  const [rpcReady, setRpcReady] = useState(false);
  const [rpcTotal, setRpcTotal] = useState<number>(componentsMeta.totalPieces);
  const [rpcCategories, setRpcCategories] = useState<string[]>([]);
  const [rpcCategory, setRpcCategory] = useState('All');
  const [rpcQuery, setRpcQuery] = useState('');
  const [rpcOffset, setRpcOffset] = useState(0);
  const [rpcTotalMatches, setRpcTotalMatches] = useState(0);
  const [rpcItems, setRpcItems] = useState<RpcComponentItem[]>([]);
  const [rpcLoading, setRpcLoading] = useState(false);
  const [rpcFetchingId, setRpcFetchingId] = useState<string | null>(null);

  // Template section extraction state
  const [inspectingTemplate, setInspectingTemplate] = useState<ExtractableTemplateMeta | null>(null);
  const [extractedSections, setExtractedSections] = useState<StudioSectionBlock[]>([]);
  const [extractedBundleBaseCss, setExtractedBundleBaseCss] = useState<string>('');
  const [extractedBundleDocClasses, setExtractedBundleDocClasses] = useState<string>('');
  const [extractedBundleSpaNotice, setExtractedBundleSpaNotice] = useState<string | null>(null);
  const [extractingLoading, setExtractingLoading] = useState(false);
  const [extractNotice, setExtractNotice] = useState<string | null>(null);

  // Center & right UI states
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [activeBreakpoint, setActiveBreakpoint] = useState<StudioBreakpoint>('base');
  const [paletteMenuOpen, setPaletteMenuOpen] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [inspectorTab, setInspectorTab] = useState<'visual' | 'code'>('visual');
  const [exportOpen, setExportOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormatId>('html');
  const [copiedCode, setCopiedCode] = useState(false);
  const [dragOverCanvas, setDragOverCanvas] = useState(false);
  const [dragBlockIndex, setDragBlockIndex] = useState<number | null>(null);

  // Import custom code modal
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importTab, setImportTab] = useState<'html' | 'css' | 'js'>('html');
  const [importLabel, setImportLabel] = useState('Custom Section');
  const [importHtml, setImportHtml] = useState('');
  const [importCss, setImportCss] = useState('');
  const [importJs, setImportJs] = useState('');
  const [importJsMode, setImportJsMode] = useState<'scoped-root' | 'global'>('scoped-root');

  // Inline formatting and image controls
  const [formatColor, setFormatColor] = useState('#e7b86b');
  const [imageUrlDraft, setImageUrlDraft] = useState('');
  const [imageError, setImageError] = useState<string | null>(null);

  // Selected DOM element info synced from canvas iframe
  const [selectedTarget, setSelectedTarget] = useState<{
    uid: string;
    elId: string;
    tagName: string;
    text: string;
    href: string;
    src: string;
    alt: string;
    width: number;
    height: number;
    textAlign: string;
    fontSize: number;
  } | null>(null);

  const canvasIframeRef = useRef<HTMLIFrameElement | null>(null);
  const rpcIframeRef = useRef<HTMLIFrameElement | null>(null);
  const rpcReqSeqRef = useRef(0);
  const blobSessionRef = useRef<BlobShellSession | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const handledImportRef = useRef<string | null>(null);
  const handledComponentNonceRef = useRef<number>(0);
  const handledHandoffNonceRef = useRef<number>(0);
  const latestStateRef = useRef<StudioHistorySnapshot>({
    title: pageTitle,
    palette,
    blocks,
    templateBaseStyles,
    documentClasses,
  });
  const latestBlocksRef = useRef<StudioSectionBlock[]>(blocks);
  const pastRef = useRef<StudioHistorySnapshot[]>(past);
  const futureRef = useRef<StudioHistorySnapshot[]>(future);

  useEffect(() => {
    latestStateRef.current = {
      title: pageTitle,
      palette,
      blocks,
      templateBaseStyles,
      documentClasses,
    };
    latestBlocksRef.current = blocks;
    pastRef.current = past;
    futureRef.current = future;
  }, [pageTitle, palette, blocks, templateBaseStyles, documentClasses, past, future]);

  const snapshotHistory = useCallback(() => {
    const snap: StudioHistorySnapshot = {
      ...latestStateRef.current,
      blocks: latestStateRef.current.blocks.map((b) => ({
        ...b,
        overrides: b.overrides ? { ...b.overrides } : undefined,
        elementStyles: b.elementStyles ? JSON.parse(JSON.stringify(b.elementStyles)) : undefined,
      })),
      templateBaseStyles: { ...latestStateRef.current.templateBaseStyles },
      documentClasses: { ...latestStateRef.current.documentClasses },
    };
    const nextPast = [...pastRef.current.slice(-(MAX_HISTORY - 1)), snap];
    pastRef.current = nextPast;
    futureRef.current = [];
    setPast(nextPast);
    setFuture([]);
  }, []);

  const bumpCanvas = useCallback(() => {
    setCanvasRev((r) => r + 1);
  }, []);

  const restoreSnapshot = useCallback(
    (snap: StudioHistorySnapshot) => {
      setPageTitle(snap.title);
      setPalette(snap.palette);
      setBlocks(snap.blocks);
      setTemplateBaseStyles(snap.templateBaseStyles);
      setDocumentClasses(snap.documentClasses);
      bumpCanvas();
    },
    [bumpCanvas]
  );

  const handleUndo = useCallback(() => {
    const currPast = pastRef.current;
    if (currPast.length === 0) return;
    const target = currPast[currPast.length - 1];
    const nextPast = currPast.slice(0, -1);
    const nextFuture = [latestStateRef.current, ...futureRef.current.slice(0, MAX_HISTORY - 1)];
    pastRef.current = nextPast;
    futureRef.current = nextFuture;
    setPast(nextPast);
    setFuture(nextFuture);
    restoreSnapshot(target);
  }, [restoreSnapshot]);

  const handleRedo = useCallback(() => {
    const currFuture = futureRef.current;
    if (currFuture.length === 0) return;
    const target = currFuture[0];
    const nextFuture = currFuture.slice(1);
    const nextPast = [...pastRef.current.slice(-(MAX_HISTORY - 1)), latestStateRef.current];
    pastRef.current = nextPast;
    futureRef.current = nextFuture;
    setFuture(nextFuture);
    setPast(nextPast);
    restoreSnapshot(target);
  }, [restoreSnapshot]);

  // Global keyboard shortcuts (Undo/Redo + Escape closes modals)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (importModalOpen) setImportModalOpen(false);
        else if (exportOpen) setExportOpen(false);
        else if (paletteMenuOpen) setPaletteMenuOpen(false);
        return;
      }
      const target = e.target as HTMLElement | null;
      const isEditingText =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isEditingText) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [importModalOpen, exportOpen, paletteMenuOpen, handleUndo, handleRedo]);

  // Ensure full catalog loads for section extraction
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

  // Cleanup two-layer blob shell session on unmount
  useEffect(() => {
    return () => {
      if (blobSessionRef.current) {
        blobSessionRef.current.close();
        blobSessionRef.current = null;
      }
    };
  }, []);

  // Build current StudioPageDocument
  const currentDoc = useMemo<StudioPageDocument>(
    () => ({
      title: pageTitle,
      palette,
      blocks,
      templateBaseStyles,
      documentClasses,
    }),
    [pageTitle, palette, blocks, templateBaseStyles, documentClasses]
  );

  // Push live updates to active two-layer blob: browser tab
  useEffect(() => {
    if (!blobSessionRef.current) return;
    const html = compileStandaloneHtml(currentDoc, { interactiveCanvas: false });
    blobSessionRef.current.pushHtml(html);
  }, [currentDoc]);

  // Build canvas srcDoc ONLY when canvasRev updates (prevents resetting inline typing focus)
  const canvasDocSnapshot = useMemo(() => {
    return compileStandaloneHtml(currentDoc, {
      interactiveCanvas: true,
      bridgeToken,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvasRev, bridgeToken]);

  // Send live element-level CSS overrides without reloading srcDoc
  const pushLiveElementCss = useCallback(
    (nextBlocks: StudioSectionBlock[]) => {
      const cssText = nextBlocks
        .map((b) => compileBlockElementOverridesCss(b))
        .filter(Boolean)
        .join('\n\n');
      try {
        canvasIframeRef.current?.contentWindow?.postMessage(
          { type: 'pb-patch-style', token: bridgeToken, cssText },
          '*'
        );
      } catch {
        // Ignore cross-frame timing errors
      }
    },
    [bridgeToken]
  );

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

  // Send RPC list query to hidden Effects Shelf bridge iframe
  const requestRpcList = useCallback(
    (query: string, category: string, offset: number) => {
      if (!rpcReady || !rpcIframeRef.current?.contentWindow || typeof window === 'undefined') return;
      rpcReqSeqRef.current += 1;
      setRpcLoading(true);
      rpcIframeRef.current.contentWindow.postMessage(
        {
          type: 'pb-rpc-list',
          token: rpcToken,
          reqId: rpcReqSeqRef.current,
          query,
          category,
          offset,
          limit: RPC_PAGE_SIZE,
        },
        window.location.origin
      );
    },
    [rpcReady, rpcToken]
  );

  useEffect(() => {
    if (leftTab === 'components' && !rpcMounted) {
      Promise.resolve().then(() => setRpcMounted(true));
    }
  }, [leftTab, rpcMounted]);

  useEffect(() => {
    if (!rpcReady || leftTab !== 'components') return;
    const t = setTimeout(() => {
      requestRpcList(rpcQuery, rpcCategory, rpcOffset);
    }, 120);
    return () => clearTimeout(t);
  }, [rpcReady, leftTab, rpcQuery, rpcCategory, rpcOffset, requestRpcList]);

  // Extract sections from a chosen template
  const inspectAndExtractTemplate = useCallback(
    async (tpl: ExtractableTemplateMeta, autoImportFullPage = false) => {
      setInspectingTemplate(tpl);
      setExtractingLoading(true);
      setExtractNotice(null);
      setExtractedBundleSpaNotice(null);
      try {
        const bundle = await fetchAndExtractTemplateSections(tpl);
        setExtractedSections(bundle.sections);
        setExtractedBundleBaseCss(bundle.baseCss || '');
        setExtractedBundleDocClasses(bundle.documentClasses || '');
        setExtractedBundleSpaNotice(bundle.isSpaShell ? bundle.spaNotice || null : null);
        setExtractingLoading(false);

        if (autoImportFullPage && bundle.sections.length > 0) {
          snapshotHistory();
          setPageTitle(`${tpl.name} Remix`);
          setPalette((prev) => buildPaletteFromTemplate(tpl.palette, prev));
          setBlocks(bundle.sections);
          if (bundle.baseCss) {
            setTemplateBaseStyles({ [bundle.templateId]: bundle.baseCss });
          } else {
            setTemplateBaseStyles({});
          }
          if (bundle.documentClasses) {
            setDocumentClasses({ [bundle.templateId]: bundle.documentClasses });
          } else {
            setDocumentClasses({});
          }
          setSpaNotice(bundle.isSpaShell ? bundle.spaNotice || null : null);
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
    [bumpCanvas, snapshotHistory]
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

  // Handle homepage walkthrough handoffDoc (?mode=studio&handoff=1)
  useEffect(() => {
    if (!handoffDoc || handoffNonce <= handledHandoffNonceRef.current) return;
    handledHandoffNonceRef.current = handoffNonce;
    Promise.resolve().then(() => {
      snapshotHistory();
      setPageTitle(String(handoffDoc.title || 'Walkthrough Remix'));
      if (handoffDoc.palette) setPalette(handoffDoc.palette);
      setBlocks(handoffDoc.blocks || []);
      setTemplateBaseStyles(handoffDoc.templateBaseStyles || {});
      setDocumentClasses(handoffDoc.documentClasses || {});
      setSpaNotice(null);
      if (handoffDoc.blocks?.[0]) {
        setSelectedUid(handoffDoc.blocks[0].uid);
      }
      setLeftTab('outline');
      setExtractNotice(`Loaded "${handoffDoc.title || 'Walkthrough'}" from homepage walkthrough.`);
      bumpCanvas();
    });
  }, [handoffDoc, handoffNonce, snapshotHistory, bumpCanvas]);

  // Handle Effects Shelf "+ Studio" incoming component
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
      jsMode: incomingComponent.jsMode === 'global' ? 'global' : 'scoped-root',
    };
    Promise.resolve().then(() => {
      snapshotHistory();
      setBlocks((prev) => [...prev, newBlock]);
      setSelectedUid(newBlock.uid);
      setInspectorOpen(true);
      setExtractNotice(`Added "${incomingComponent.name}" component onto canvas.`);
      bumpCanvas();
    });
  }, [incomingComponent, bumpCanvas, snapshotHistory]);

  // Listen to authenticated canvas iframe AND Effects Shelf RPC bridge messages
  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      const d = ev.data;
      if (!d || typeof d !== 'object') return;

      // 1. Effects Shelf RPC bridge messages (strict origin + source + token)
      if (
        typeof window !== 'undefined' &&
        ev.origin === window.location.origin &&
        rpcIframeRef.current?.contentWindow &&
        ev.source === rpcIframeRef.current.contentWindow
      ) {
        if (d.type === 'pb-rpc-booted') {
          rpcIframeRef.current.contentWindow.postMessage(
            { type: 'pb-rpc-init', token: rpcToken },
            window.location.origin
          );
          return;
        }
        if (d.token !== rpcToken) return;
        if (d.type === 'pb-rpc-ready') {
          setRpcReady(true);
          if (typeof d.total === 'number') setRpcTotal(d.total);
          if (Array.isArray(d.categories)) setRpcCategories(d.categories.map(String));
          return;
        }
        if (d.type === 'pb-rpc-list-res') {
          if (d.reqId !== rpcReqSeqRef.current) return;
          setRpcLoading(false);
          setRpcTotalMatches(Number(d.totalMatches) || 0);
          setRpcItems(Array.isArray(d.items) ? d.items : []);
          return;
        }
        if (d.type === 'pb-rpc-get-res') {
          setRpcFetchingId(null);
          if (d.error || !d.component) {
            setExtractNotice(String(d.error || 'Could not load component.'));
            return;
          }
          const c = d.component;
          const compBlock: StudioSectionBlock = {
            uid: nextStudioSectionUid('comp'),
            sourceTemplateId: String(c.id || 'comp'),
            sourceTemplateName: `Effects Shelf (${String(c.category || 'Component')})`,
            kind: 'component',
            label: String(c.name || 'UI Component'),
            html: `<section style="padding:48px 24px;display:flex;justify-content:center;align-items:center;">\n${String(c.html || '')}\n</section>`,
            css: String(c.css || ''),
            js: String(c.js || ''),
            jsMode: 'scoped-root',
          };
          snapshotHistory();
          setBlocks((prev) => [...prev, compBlock]);
          setSelectedUid(compBlock.uid);
          setInspectorOpen(true);
          setExtractNotice(`Inserted "${compBlock.label}" from Effects Shelf.`);
          bumpCanvas();
          return;
        }
        return;
      }

      // 2. Sandboxed interactive canvas messages (strict source + token; opaque null origin)
      if (!canvasIframeRef.current?.contentWindow || ev.source !== canvasIframeRef.current.contentWindow) {
        return;
      }
      if (d.token !== bridgeToken) return;

      if (d.type === 'pb-canvas-select' && typeof d.uid === 'string') {
        setSelectedUid(d.uid);
        setInspectorOpen(true);
        const safeSrc = typeof d.src === 'string' ? d.src : '';
        setImageUrlDraft(safeSrc);
        setImageError(null);
        setSelectedTarget({
          uid: d.uid,
          elId: typeof d.elId === 'string' ? d.elId : '',
          tagName: String(d.tagName || 'DIV'),
          text: String(d.text || ''),
          href: String(d.href || ''),
          src: safeSrc,
          alt: String(d.alt || ''),
          width: Number(d.width) || 0,
          height: Number(d.height) || 0,
          textAlign: String(d.textAlign || 'left'),
          fontSize: Number(d.fontSize) || 16,
        });
        if (typeof d.html === 'string') {
          setBlocks((prev) =>
            prev.map((b) => (b.uid === d.uid ? { ...b, html: d.html } : b))
          );
        }
      } else if (
        d.type === 'pb-canvas-inline-edit' &&
        typeof d.uid === 'string' &&
        typeof d.html === 'string'
      ) {
        setBlocks((prev) =>
          prev.map((b) => (b.uid === d.uid ? { ...b, html: d.html } : b))
        );
      } else if (
        d.type === 'pb-canvas-drag' &&
        typeof d.uid === 'string' &&
        typeof d.elId === 'string'
      ) {
        const left = Number(d.left);
        const top = Number(d.top);
        if (!Number.isFinite(left) || !Number.isFinite(top)) return;
        setBlocks((prev) =>
          prev.map((b) => {
            if (b.uid !== d.uid) return b;
            const prevMap = b.elementStyles || {};
            const prevEl = prevMap[d.elId] || {};
            const prevBp = prevEl[activeBreakpoint] || {};
            return {
              ...b,
              elementStyles: {
                ...prevMap,
                [d.elId]: {
                  ...prevEl,
                  [activeBreakpoint]: { ...prevBp, left, top },
                },
              },
            };
          })
        );
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [bridgeToken, rpcToken, activeBreakpoint, bumpCanvas, snapshotHistory]);

  const selectedBlock = useMemo(
    () => blocks.find((b) => b.uid === selectedUid) || null,
    [blocks, selectedUid]
  );

  const activeElementStyle = useMemo<StudioElementStyleOverride>(() => {
    if (!selectedBlock || !selectedTarget || selectedTarget.uid !== selectedBlock.uid || !selectedTarget.elId) {
      return {};
    }
    return selectedBlock.elementStyles?.[selectedTarget.elId]?.[activeBreakpoint] || {};
  }, [selectedBlock, selectedTarget, activeBreakpoint]);

  const updateActiveElementStyle = useCallback(
    (patch: Partial<StudioElementStyleOverride>, recordHistory = false) => {
      if (!selectedBlock || !selectedTarget || !selectedTarget.elId) return;
      if (recordHistory) snapshotHistory();
      const targetUid = selectedBlock.uid;
      const elId = selectedTarget.elId;
      const nextBlocks = latestBlocksRef.current.map((b) => {
        if (b.uid !== targetUid) return b;
        const prevMap = b.elementStyles || {};
        const prevEl = prevMap[elId] || {};
        const prevBp = prevEl[activeBreakpoint] || {};
        const merged: StudioElementStyleOverride = { ...prevBp, ...patch };
        return {
          ...b,
          elementStyles: {
            ...prevMap,
            [elId]: { ...prevEl, [activeBreakpoint]: merged },
          },
        };
      });
      setBlocks(nextBlocks);
      pushLiveElementCss(nextBlocks);
    },
    [selectedBlock, selectedTarget, activeBreakpoint, snapshotHistory, pushLiveElementCss]
  );

  const resetActiveElementStyle = () => {
    if (!selectedBlock || !selectedTarget || !selectedTarget.elId) return;
    snapshotHistory();
    const targetUid = selectedBlock.uid;
    const elId = selectedTarget.elId;
    const nextBlocks = latestBlocksRef.current.map((b) => {
      if (b.uid !== targetUid || !b.elementStyles?.[elId]) return b;
      const nextEl = { ...b.elementStyles[elId] };
      delete nextEl[activeBreakpoint];
      return {
        ...b,
        elementStyles: { ...b.elementStyles, [elId]: nextEl },
      };
    });
    setBlocks(nextBlocks);
    pushLiveElementCss(nextBlocks);
    bumpCanvas();
  };

  const handleViewportChange = (nextVp: 'desktop' | 'tablet' | 'mobile') => {
    setViewport(nextVp);
    setActiveBreakpoint(nextVp === 'desktop' ? 'base' : nextVp);
  };

  const selectBlock = (uid: string) => {
    setSelectedUid(uid);
    setInspectorOpen(true);
    try {
      canvasIframeRef.current?.contentWindow?.postMessage(
        { type: 'pb-canvas-highlight', token: bridgeToken, uid },
        '*'
      );
    } catch {
      // Ignore cross-frame timing errors
    }
  };

  const addSectionToCanvas = (
    source: StudioSectionBlock | ReadyBlockPreset,
    insertIndex?: number
  ) => {
    snapshotHistory();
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
      jsMode: 'jsMode' in source ? source.jsMode : undefined,
      jsModule: 'jsModule' in source ? source.jsModule : undefined,
      externalStylesheets: 'externalStylesheets' in source ? source.externalStylesheets : undefined,
      overrides: 'overrides' in source && source.overrides ? { ...source.overrides } : undefined,
      elementStyles:
        'elementStyles' in source && source.elementStyles
          ? JSON.parse(JSON.stringify(source.elementStyles))
          : undefined,
    };

    if (
      block.sourceTemplateId &&
      inspectingTemplate &&
      block.sourceTemplateId === inspectingTemplate.id
    ) {
      if (extractedBundleBaseCss) {
        setTemplateBaseStyles((prev) => ({
          ...prev,
          [inspectingTemplate.id]: extractedBundleBaseCss,
        }));
      }
      if (extractedBundleDocClasses) {
        setDocumentClasses((prev) => ({
          ...prev,
          [inspectingTemplate.id]: extractedBundleDocClasses,
        }));
      }
    }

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
    snapshotHistory();
    const fresh = extractedSections.map((sec) => ({
      ...sec,
      uid: nextStudioSectionUid('tpl'),
    }));
    if (inspectingTemplate) {
      setPalette((prev) => buildPaletteFromTemplate(inspectingTemplate.palette, prev));
      if (extractedBundleBaseCss) {
        setTemplateBaseStyles((prev) => ({
          ...prev,
          [inspectingTemplate.id]: extractedBundleBaseCss,
        }));
      }
      if (extractedBundleDocClasses) {
        setDocumentClasses((prev) => ({
          ...prev,
          [inspectingTemplate.id]: extractedBundleDocClasses,
        }));
      }
      setSpaNotice(extractedBundleSpaNotice);
    }
    setBlocks((prev) => [...prev, ...fresh]);
    setSelectedUid(fresh[0].uid);
    setInspectorOpen(true);
    setExtractNotice(
      `Added ${fresh.length} sections from ${inspectingTemplate?.name || 'template'}.`
    );
    bumpCanvas();
  };

  const insertRpcComponent = (item: RpcComponentItem) => {
    if (!rpcReady || !rpcIframeRef.current?.contentWindow || typeof window === 'undefined') return;
    rpcReqSeqRef.current += 1;
    setRpcFetchingId(item.id);
    rpcIframeRef.current.contentWindow.postMessage(
      {
        type: 'pb-rpc-get',
        token: rpcToken,
        reqId: rpcReqSeqRef.current,
        id: item.id,
        accent: palette.accent,
      },
      window.location.origin
    );
  };

  const handleImportCustomCode = () => {
    if (!importHtml.trim()) return;
    snapshotHistory();
    const customBlock: StudioSectionBlock = {
      uid: nextStudioSectionUid('custom'),
      sourceTemplateName: 'Custom Import',
      kind: 'component',
      label: importLabel.trim() || 'Custom Section',
      html: importHtml,
      css: importCss,
      js: importJs,
      jsMode: importJsMode,
    };
    setBlocks((prev) => [...prev, customBlock]);
    setSelectedUid(customBlock.uid);
    setInspectorOpen(true);
    setImportModalOpen(false);
    setImportHtml('');
    setImportCss('');
    setImportJs('');
    setExtractNotice(`Imported "${customBlock.label}" onto canvas.`);
    bumpCanvas();
  };

  const moveBlock = (index: number, delta: number) => {
    const targetIdx = index + delta;
    if (targetIdx < 0 || targetIdx >= blocks.length) return;
    snapshotHistory();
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
    snapshotHistory();
    setBlocks((prev) => {
      const item = prev[index];
      if (!item) return prev;
      const copy: StudioSectionBlock = {
        ...item,
        uid: nextStudioSectionUid('dup'),
        label: `${item.label} (Copy)`,
        overrides: item.overrides ? { ...item.overrides } : undefined,
        elementStyles: item.elementStyles
          ? JSON.parse(JSON.stringify(item.elementStyles))
          : undefined,
      };
      const next = [...prev];
      next.splice(index + 1, 0, copy);
      return next;
    });
    bumpCanvas();
  };

  const removeBlock = (uid: string) => {
    snapshotHistory();
    setBlocks((prev) => prev.filter((b) => b.uid !== uid));
    if (selectedUid === uid) {
      setSelectedUid(null);
      setInspectorOpen(false);
    }
    bumpCanvas();
  };

  const updateSelectedOverrides = (patch: Partial<StudioSectionStyleOverrides>) => {
    if (!selectedBlock) return;
    snapshotHistory();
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
    snapshotHistory();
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

  const patchTargetElement = (patch: {
    text?: string;
    href?: string;
    src?: string;
    alt?: string;
  }) => {
    if (!selectedTarget) return;
    const next = { ...selectedTarget, ...patch };
    setSelectedTarget(next);
    try {
      canvasIframeRef.current?.contentWindow?.postMessage(
        { type: 'pb-canvas-patch-target', token: bridgeToken, ...next },
        '*'
      );
    } catch {
      // Ignore cross-frame error
    }
  };

  const formatSelection = (opts: {
    bold?: boolean;
    italic?: boolean;
    underline?: boolean;
    color?: string;
  }) => {
    if (!selectedBlock) return;
    try {
      canvasIframeRef.current?.contentWindow?.postMessage(
        {
          type: 'pb-canvas-format-selection',
          token: bridgeToken,
          uid: selectedBlock.uid,
          ...opts,
        },
        '*'
      );
    } catch {
      // Ignore cross-frame error
    }
  };

  const applyImageUrl = (rawUrl: string) => {
    setImageError(null);
    const safe = sanitizeUrl(rawUrl, 'src');
    if (!safe) {
      setImageError('Use a valid https:// image URL or raster data URL (no SVG/scripts).');
      return;
    }
    if (selectedTarget?.tagName === 'IMG') {
      patchTargetElement({ src: safe });
    } else if (selectedBlock) {
      snapshotHistory();
      const imgTag = `\n<div style="margin-top:16px;text-align:center;"><img src="${safe.replace(/"/g, '&quot;')}" alt="Inserted image" style="max-width:100%;height:auto;border-radius:10px;" /></div>`;
      setBlocks((prev) =>
        prev.map((b) => (b.uid === selectedBlock.uid ? { ...b, html: `${b.html}${imgTag}` } : b))
      );
      bumpCanvas();
    }
  };

  const handleImageFileUpload = (file: File | undefined) => {
    setImageError(null);
    if (!file) return;
    if (!ALLOWED_RASTER_TYPES.has(file.type)) {
      setImageError('Only PNG, JPEG, WebP, GIF, or AVIF images are allowed (SVG blocked).');
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setImageError('Image exceeds the 2 MB studio limit.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrlDraft('');
        applyImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Launch assembled site inside the two-layer trusted blob: wrapper shell (opaque null origin)
  const openLiveBlobTab = () => {
    const htmlDoc = compileStandaloneHtml(currentDoc, {
      interactiveCanvas: false,
    });
    if (blobSessionRef.current) {
      blobSessionRef.current.close();
      blobSessionRef.current = null;
    }
    blobSessionRef.current = openSandboxedBlobTab(currentDoc.title, htmlDoc);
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
    const safeName = filename.split('/').pop() || filename;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = safeName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const downloadAllExportFiles = () => {
    const files = [
      { filename: activeExportBundle.filename, code: activeExportBundle.code },
      ...(activeExportBundle.secondaryFiles || []),
    ];
    files.forEach((f, idx) => {
      setTimeout(() => downloadExportFile(f.filename, f.code), idx * 180);
    });
  };

  const frameWidth =
    viewport === 'mobile' ? '390px' : viewport === 'tablet' ? '768px' : '100%';
  const totalTemplatesLabel = catalogStats.templateCount;
  const totalRpcPages = Math.max(1, Math.ceil(rpcTotalMatches / RPC_PAGE_SIZE));
  const currentRpcPage = Math.floor(rpcOffset / RPC_PAGE_SIZE) + 1;

  return (
    <div className="flex min-h-[calc(100vh-114px)] flex-col bg-[#09090b] text-[#f4f4f5]">
      {/* Trusted first-party Effects Shelf RPC bridge (lazy-mounted only when Shelf tab opens) */}
      {rpcMounted && (
        <iframe
          ref={rpcIframeRef}
          src="/effects-shelf/bridge.html"
          title="Effects Shelf RPC Bridge"
          className="hidden"
          aria-hidden="true"
        />
      )}

      {/* Studio Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0d0d11] px-4 py-2.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <input
            type="text"
            value={pageTitle}
            onChange={(e) => setPageTitle(e.target.value)}
            aria-label="Project title"
            className="w-40 truncate rounded-md border border-white/[0.08] bg-[#131319] px-2.5 py-1 text-xs font-medium text-[#f4f4f5] focus:border-[#e7b86b]/70 focus:outline-none sm:w-52"
          />
          <div className="flex items-center gap-0.5 rounded-md border border-white/[0.08] bg-[#121217] p-0.5">
            <button
              type="button"
              onClick={handleUndo}
              disabled={past.length === 0}
              title="Undo (Ctrl+Z)"
              aria-label="Undo"
              className="cursor-pointer rounded p-1 text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={future.length === 0}
              title="Redo (Ctrl+Shift+Z)"
              aria-label="Redo"
              className="cursor-pointer rounded p-1 text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Redo2 className="h-3.5 w-3.5" />
            </button>
          </div>
          <span className="hidden font-mono text-xs text-[#71717a] sm:inline">
            {blocks.length} {blocks.length === 1 ? 'section' : 'sections'}
          </span>
        </div>

        {/* Center Viewport Toggle + Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="hidden items-center gap-0.5 rounded-lg border border-white/[0.08] bg-[#121217] p-0.5 md:flex"
            role="group"
            aria-label="Canvas viewport size"
          >
            <button
              type="button"
              onClick={() => handleViewportChange('desktop')}
              title="Desktop preview (Base breakpoint)"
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
              onClick={() => handleViewportChange('tablet')}
              title="Tablet preview (<= 1024px)"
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
              onClick={() => handleViewportChange('mobile')}
              title="Mobile preview (<= 640px)"
              className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs ${
                viewport === 'mobile'
                  ? 'bg-[#f4f4f5] font-medium text-[#09090b]'
                  : 'text-[#a1a1aa] hover:text-white'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setImportModalOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#131318] px-3 py-1.5 text-xs font-medium text-[#e4e4e7] hover:border-white/25"
          >
            <FileCode2 className="h-3.5 w-3.5 text-[#e7b86b]" />
            <span>Import code</span>
          </button>

          {/* Progressive Theme Popover */}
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
                        snapshotHistory();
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
            <span>Open live preview</span>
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
          aria-label="Template, component, and block library"
          className="flex flex-col border-b border-white/[0.08] bg-[#0b0b0f] lg:col-span-3 lg:border-b-0 lg:border-r"
        >
          {/* Left Mode Tabs */}
          <div className="grid grid-cols-4 border-b border-white/[0.08] bg-[#0e0e13] p-1 text-[11px]">
            <button
              type="button"
              onClick={() => setLeftTab('templates')}
              className={`inline-flex cursor-pointer items-center justify-center gap-1 rounded-md py-2 font-medium ${
                leftTab === 'templates'
                  ? 'bg-[#1a1a22] text-[#f4f4f5]'
                  : 'text-[#a1a1aa] hover:text-white'
              }`}
            >
              <LayoutTemplate className="h-3.5 w-3.5 shrink-0 text-[#e7b86b]" />
              <span className="truncate">Sites</span>
            </button>
            <button
              type="button"
              onClick={() => setLeftTab('components')}
              className={`inline-flex cursor-pointer items-center justify-center gap-1 rounded-md py-2 font-medium ${
                leftTab === 'components'
                  ? 'bg-[#1a1a22] text-[#f4f4f5]'
                  : 'text-[#a1a1aa] hover:text-white'
              }`}
            >
              <Plus className="h-3.5 w-3.5 shrink-0 text-[#e7b86b]" />
              <span className="truncate">Shelf</span>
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
              <Blocks className="h-3.5 w-3.5 shrink-0 text-[#e7b86b]" />
              <span className="truncate">Blocks</span>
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
              <ListTree className="h-3.5 w-3.5 shrink-0 text-[#e7b86b]" />
              <span className="truncate">({blocks.length})</span>
            </button>
          </div>

          <div className="max-h-[420px] flex-1 overflow-y-auto p-3.5 lg:max-h-[calc(100vh-170px)]">
            {/* Tab 1: Extract Sections from Templates */}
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
                    placeholder={`Search ${totalTemplatesLabel} templates...`}
                    className="w-full rounded-lg border border-white/[0.1] bg-[#131319] py-2 pl-8 pr-7 text-xs text-[#f4f4f5] placeholder-[#71717a] outline-none focus:border-white/30"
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
                          setExtractedBundleSpaNotice(null);
                        }}
                        className="cursor-pointer text-xs text-[#a1a1aa] hover:text-white"
                      >
                        Back to templates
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

                    {extractedBundleSpaNotice && (
                      <div className="mt-2.5 rounded-lg border border-amber-400/30 bg-amber-500/10 p-2.5 text-[11px] leading-relaxed text-amber-200">
                        {extractedBundleSpaNotice}
                      </div>
                    )}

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
                      <p className="text-xs text-[#71717a]">
                        Loading {totalTemplatesLabel}-template index...
                      </p>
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

            {/* Tab 2: Live Effects Shelf Component Picker (lazy RPC bridge) */}
            {leftTab === 'components' && (
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-medium text-[#f4f4f5]">
                    Effects Shelf ({rpcTotal.toLocaleString('en-US')})
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#71717a]">
                    Search and drop live UI components directly onto your active page.
                  </p>
                </div>

                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#71717a]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={rpcQuery}
                    onChange={(e) => {
                      setRpcQuery(e.target.value);
                      setRpcOffset(0);
                    }}
                    placeholder="Search buttons, cards, grids..."
                    className="w-full rounded-lg border border-white/[0.1] bg-[#131319] py-2 pl-8 pr-7 text-xs text-[#f4f4f5] placeholder-[#71717a] outline-none focus:border-white/30"
                  />
                  {rpcQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setRpcQuery('');
                        setRpcOffset(0);
                      }}
                      aria-label="Clear component search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-[#71717a] hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <select
                  value={rpcCategory}
                  onChange={(e) => {
                    setRpcCategory(e.target.value);
                    setRpcOffset(0);
                  }}
                  aria-label="Component category"
                  className="w-full rounded-lg border border-white/[0.1] bg-[#131319] px-2.5 py-1.5 text-xs text-[#f4f4f5] focus:border-white/30 focus:outline-none"
                >
                  <option value="All">All categories</option>
                  {rpcCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>

                {!rpcReady || rpcLoading ? (
                  <p className="rounded-lg border border-white/[0.08] bg-[#111116] p-3 text-xs text-[#a1a1aa]">
                    {!rpcReady ? 'Connecting component library...' : 'Searching components...'}
                  </p>
                ) : rpcItems.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-white/[0.1] p-3 text-xs text-[#71717a]">
                    No components matched your filter.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {rpcItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-[#121218] p-2.5 hover:border-[#e7b86b]/50"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[10px] text-[#e7b86b]">{item.cat}</span>
                          <p className="truncate text-xs font-medium text-[#f4f4f5]">{item.name}</p>
                        </div>
                        <button
                          type="button"
                          disabled={rpcFetchingId === item.id}
                          onClick={() => insertRpcComponent(item)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded border border-white/[0.12] bg-[#181822] px-2 py-1 text-[11px] font-medium text-[#f4f4f5] hover:border-[#e7b86b] disabled:opacity-50"
                        >
                          <Plus className="h-3 w-3" />
                          <span>{rpcFetchingId === item.id ? 'Adding' : 'Add'}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {rpcReady && rpcTotalMatches > RPC_PAGE_SIZE && (
                  <div className="flex items-center justify-between border-t border-white/[0.08] pt-2.5 text-[11px] text-[#a1a1aa]">
                    <button
                      type="button"
                      disabled={rpcOffset === 0}
                      onClick={() => setRpcOffset((o) => Math.max(0, o - RPC_PAGE_SIZE))}
                      className="cursor-pointer rounded border border-white/[0.1] px-2 py-1 hover:text-white disabled:opacity-35"
                    >
                      Previous
                    </button>
                    <span className="font-mono tabular-nums">
                      Page {currentRpcPage} / {totalRpcPages}
                    </span>
                    <button
                      type="button"
                      disabled={rpcOffset + RPC_PAGE_SIZE >= rpcTotalMatches}
                      onClick={() => setRpcOffset((o) => o + RPC_PAGE_SIZE)}
                      className="cursor-pointer rounded border border-white/[0.1] px-2 py-1 hover:text-white disabled:opacity-35"
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Ready Portfolio Blocks */}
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

            {/* Tab 4: Draggable Page Outline */}
            {leftTab === 'outline' && (
              <div className="space-y-2">
                {blocks.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-white/[0.1] p-4 text-center text-xs text-[#71717a]">
                    No sections on canvas yet. Add one from Sites, Shelf, or Blocks.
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
                          snapshotHistory();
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

        {/* Pane 2: Center Live Interactive Canvas */}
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
                Click any text, link, image, or box to edit inline, inspect pixels, or drag the dimension handle.
              </span>
            </div>
            {extractNotice && (
              <span className="font-mono text-[11px] text-[#e7b86b]">{extractNotice}</span>
            )}
          </div>

          {spaNotice && (
            <div className="mb-2.5 flex items-center justify-between gap-3 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
              <span>{spaNotice}</span>
              <button
                type="button"
                onClick={() => setSpaNotice(null)}
                aria-label="Dismiss notice"
                className="cursor-pointer text-amber-200/70 hover:text-amber-100"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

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
                    Import from {totalTemplatesLabel} templates
                  </div>
                  <p className="mt-1 text-xs text-[#71717a]">
                    Extract real sections from any portfolio site.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    snapshotHistory();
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
                  onClick={() => setImportModalOpen(true)}
                  className="cursor-pointer rounded-xl border border-white/[0.1] bg-[#121218] p-4 text-left transition-colors hover:border-[#e7b86b]/60"
                >
                  <FileCode2 className="h-4 w-4 text-[#e7b86b]" />
                  <div className="mt-2 text-sm font-semibold text-[#f4f4f5]">Import custom code</div>
                  <p className="mt-1 text-xs text-[#71717a]">
                    Paste HTML, CSS, and JS into the sandbox.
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
                  sandbox="allow-scripts"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[580px] w-full border-0"
                />
              </div>
            </div>
          )}
        </section>

        {/* Pane 3: Contextual Visual, Pixel & Code Inspector */}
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
                <span>Visual &amp; Pixel</span>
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
                <div className="space-y-4 text-xs">
                  {/* Active Element Inspector */}
                  {selectedTarget && selectedTarget.uid === selectedBlock.uid && (
                    <div className="space-y-3 rounded-lg border border-[#38bdf8]/35 bg-[#0e151d] p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-[#7dd3fc]">
                          &lt;{selectedTarget.tagName.toLowerCase()}&gt;
                        </span>
                        <span className="rounded bg-[#0a0f15] px-1.5 py-0.5 font-mono text-[10px] text-[#e4e4e7] tabular-nums">
                          {selectedTarget.width} x {selectedTarget.height} px
                        </span>
                      </div>

                      {/* Breakpoint Scope Tabs */}
                      <div className="grid grid-cols-3 gap-1 rounded-md bg-[#090d12] p-0.5 text-[10px]">
                        {(['base', 'tablet', 'mobile'] as StudioBreakpoint[]).map((bp) => (
                          <button
                            key={bp}
                            type="button"
                            onClick={() => {
                              setActiveBreakpoint(bp);
                              setViewport(bp === 'base' ? 'desktop' : bp);
                            }}
                            className={`cursor-pointer rounded py-1 font-medium capitalize ${
                              activeBreakpoint === bp
                                ? 'bg-[#38bdf8] text-[#09090b]'
                                : 'text-[#94a3b8] hover:text-white'
                            }`}
                          >
                            {bp}
                          </button>
                        ))}
                      </div>

                      {/* Selection Formatting Toolbar */}
                      {selectedTarget.tagName !== 'IMG' && (
                        <div>
                          <span className="text-[10px] text-[#94a3b8]">
                            Highlight words on canvas, then format:
                          </span>
                          <div className="mt-1 flex flex-wrap items-center gap-1">
                            <button
                              type="button"
                              onClick={() => formatSelection({ bold: true })}
                              title="Bold selected text"
                              aria-label="Bold"
                              className="cursor-pointer rounded border border-white/[0.12] bg-[#0a0f15] p-1.5 text-[#f8fafc] hover:border-[#38bdf8]"
                            >
                              <Bold className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => formatSelection({ italic: true })}
                              title="Italic selected text"
                              aria-label="Italic"
                              className="cursor-pointer rounded border border-white/[0.12] bg-[#0a0f15] p-1.5 text-[#f8fafc] hover:border-[#38bdf8]"
                            >
                              <Italic className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => formatSelection({ underline: true })}
                              title="Underline selected text"
                              aria-label="Underline"
                              className="cursor-pointer rounded border border-white/[0.12] bg-[#0a0f15] p-1.5 text-[#f8fafc] hover:border-[#38bdf8]"
                            >
                              <Underline className="h-3 w-3" />
                            </button>
                            <input
                              type="color"
                              value={formatColor}
                              onChange={(e) => setFormatColor(e.target.value)}
                              aria-label="Selection text color"
                              className="h-6 w-7 cursor-pointer rounded border border-white/[0.12] bg-transparent"
                            />
                            <button
                              type="button"
                              onClick={() => formatSelection({ color: formatColor })}
                              className="cursor-pointer rounded border border-white/[0.12] bg-[#0a0f15] px-2 py-1 text-[10px] text-[#e4e4e7] hover:border-[#38bdf8]"
                            >
                              Apply
                            </button>
                          </div>
                          <div className="mt-1.5 flex items-center gap-1">
                            {GRADIENT_PRESETS.map((grad) => (
                              <button
                                key={grad}
                                type="button"
                                onClick={() => formatSelection({ color: grad })}
                                title="Apply gradient to highlighted text"
                                aria-label="Apply gradient text color"
                                className="h-4 flex-1 cursor-pointer rounded border border-white/15"
                                style={{ background: grad }}
                              />
                            ))}
                          </div>
                        </div>
                      )}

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

                      {/* Pixel Position & Box Sizing */}
                      {selectedTarget.elId && (
                        <div className="space-y-2.5 border-t border-white/[0.08] pt-2.5">
                          <div
                            tabIndex={0}
                            onKeyDown={(e) => {
                              const step = e.shiftKey ? 10 : 1;
                              if (e.key === 'ArrowLeft') {
                                e.preventDefault();
                                updateActiveElementStyle({
                                  left: (activeElementStyle.left ?? 0) - step,
                                });
                              } else if (e.key === 'ArrowRight') {
                                e.preventDefault();
                                updateActiveElementStyle({
                                  left: (activeElementStyle.left ?? 0) + step,
                                });
                              } else if (e.key === 'ArrowUp') {
                                e.preventDefault();
                                updateActiveElementStyle({
                                  top: (activeElementStyle.top ?? 0) - step,
                                });
                              } else if (e.key === 'ArrowDown') {
                                e.preventDefault();
                                updateActiveElementStyle({
                                  top: (activeElementStyle.top ?? 0) + step,
                                });
                              }
                            }}
                            className="rounded border border-dashed border-white/[0.15] bg-[#090d12] px-2 py-1 text-[10px] text-[#94a3b8] focus:border-[#38bdf8] focus:outline-none"
                          >
                            Focus here and use Arrow keys to nudge 1px (Shift: 10px)
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <label className="text-[10px] text-[#94a3b8]">
                              <span>Offset X (left px)</span>
                              <input
                                type="number"
                                value={activeElementStyle.left ?? ''}
                                onChange={(e) =>
                                  updateActiveElementStyle({
                                    left: parseOptionalNumber(e.target.value),
                                  })
                                }
                                placeholder="0"
                                className="mt-0.5 w-full rounded border border-white/[0.1] bg-[#0a0f15] px-2 py-1 font-mono text-[11px] text-white"
                              />
                            </label>
                            <label className="text-[10px] text-[#94a3b8]">
                              <span>Offset Y (top px)</span>
                              <input
                                type="number"
                                value={activeElementStyle.top ?? ''}
                                onChange={(e) =>
                                  updateActiveElementStyle({
                                    top: parseOptionalNumber(e.target.value),
                                  })
                                }
                                placeholder="0"
                                className="mt-0.5 w-full rounded border border-white/[0.1] bg-[#0a0f15] px-2 py-1 font-mono text-[11px] text-white"
                              />
                            </label>
                            <label className="text-[10px] text-[#94a3b8]">
                              <span>Max Width (px)</span>
                              <input
                                type="number"
                                value={activeElementStyle.widthPx ?? ''}
                                onChange={(e) =>
                                  updateActiveElementStyle({
                                    widthPx: parseOptionalNumber(e.target.value),
                                  })
                                }
                                placeholder="auto"
                                className="mt-0.5 w-full rounded border border-white/[0.1] bg-[#0a0f15] px-2 py-1 font-mono text-[11px] text-white"
                              />
                            </label>
                            <label className="text-[10px] text-[#94a3b8]">
                              <span>Min Height (px)</span>
                              <input
                                type="number"
                                value={activeElementStyle.minHeightPx ?? ''}
                                onChange={(e) =>
                                  updateActiveElementStyle({
                                    minHeightPx: parseOptionalNumber(e.target.value),
                                  })
                                }
                                placeholder="auto"
                                className="mt-0.5 w-full rounded border border-white/[0.1] bg-[#0a0f15] px-2 py-1 font-mono text-[11px] text-white"
                              />
                            </label>
                          </div>

                          {/* Padding (T/R/B/L) */}
                          <div>
                            <span className="text-[10px] text-[#94a3b8]">Padding px (T / R / B / L)</span>
                            <div className="mt-0.5 grid grid-cols-4 gap-1">
                              {(['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'] as const).map((k) => (
                                <input
                                  key={k}
                                  type="number"
                                  aria-label={k}
                                  placeholder="0"
                                  value={activeElementStyle[k] ?? ''}
                                  onChange={(e) =>
                                    updateActiveElementStyle({
                                      [k]: parseOptionalNumber(e.target.value),
                                    })
                                  }
                                  className="w-full rounded border border-white/[0.1] bg-[#0a0f15] px-1.5 py-1 font-mono text-[10px] text-white"
                                />
                              ))}
                            </div>
                          </div>

                          {/* Margin (T/R/B/L) */}
                          <div>
                            <span className="text-[10px] text-[#94a3b8]">Margin px (T / R / B / L)</span>
                            <div className="mt-0.5 grid grid-cols-4 gap-1">
                              {(['marginTop', 'marginRight', 'marginBottom', 'marginLeft'] as const).map((k) => (
                                <input
                                  key={k}
                                  type="number"
                                  aria-label={k}
                                  placeholder="0"
                                  value={activeElementStyle[k] ?? ''}
                                  onChange={(e) =>
                                    updateActiveElementStyle({
                                      [k]: parseOptionalNumber(e.target.value),
                                    })
                                  }
                                  className="w-full rounded border border-white/[0.1] bg-[#0a0f15] px-1.5 py-1 font-mono text-[10px] text-white"
                                />
                              ))}
                            </div>
                          </div>

                          {/* Alignment & Typography */}
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-0.5">
                              {(
                                [
                                  ['left', AlignLeft],
                                  ['center', AlignCenter],
                                  ['right', AlignRight],
                                  ['justify', AlignJustify],
                                ] as const
                              ).map(([align, Icon]) => (
                                <button
                                  key={align}
                                  type="button"
                                  onClick={() => updateActiveElementStyle({ textAlign: align }, true)}
                                  aria-label={`Align ${align}`}
                                  className={`cursor-pointer rounded border p-1 ${
                                    activeElementStyle.textAlign === align
                                      ? 'border-[#38bdf8] bg-[#38bdf8]/20 text-white'
                                      : 'border-white/[0.1] bg-[#0a0f15] text-[#94a3b8] hover:text-white'
                                  }`}
                                >
                                  <Icon className="h-3 w-3" />
                                </button>
                              ))}
                            </div>
                            <input
                              type="number"
                              aria-label="Font size px"
                              placeholder={`${selectedTarget.fontSize}`}
                              value={activeElementStyle.fontSizePx ?? ''}
                              onChange={(e) =>
                                updateActiveElementStyle({
                                  fontSizePx: parseOptionalNumber(e.target.value),
                                })
                              }
                              className="w-16 rounded border border-white/[0.1] bg-[#0a0f15] px-1.5 py-1 font-mono text-[10px] text-white"
                            />
                            <select
                              aria-label="Font weight"
                              value={activeElementStyle.fontWeight || ''}
                              onChange={(e) =>
                                updateActiveElementStyle({
                                  fontWeight: (e.target.value || undefined) as StudioElementStyleOverride['fontWeight'],
                                })
                              }
                              className="rounded border border-white/[0.1] bg-[#0a0f15] px-1.5 py-1 text-[10px] text-white"
                            >
                              <option value="">Wt</option>
                              <option value="400">400</option>
                              <option value="500">500</option>
                              <option value="600">600</option>
                              <option value="700">700</option>
                              <option value="800">800</option>
                            </select>
                          </div>

                          {/* Layout Display Controls */}
                          <div className="grid grid-cols-2 gap-1.5">
                            <select
                              aria-label="Display mode"
                              value={activeElementStyle.display || ''}
                              onChange={(e) =>
                                updateActiveElementStyle({
                                  display: (e.target.value || undefined) as StudioElementStyleOverride['display'],
                                })
                              }
                              className="rounded border border-white/[0.1] bg-[#0a0f15] px-1.5 py-1 text-[10px] text-white"
                            >
                              <option value="">Display</option>
                              <option value="block">block</option>
                              <option value="flex">flex</option>
                              <option value="grid">grid</option>
                              <option value="inline-block">inline-block</option>
                            </select>
                            <input
                              type="number"
                              aria-label="Gap px"
                              placeholder="Gap px"
                              value={activeElementStyle.gapPx ?? ''}
                              onChange={(e) =>
                                updateActiveElementStyle({
                                  gapPx: parseOptionalNumber(e.target.value),
                                })
                              }
                              className="rounded border border-white/[0.1] bg-[#0a0f15] px-1.5 py-1 font-mono text-[10px] text-white"
                            />
                          </div>

                          {/* Color / Background / Radius */}
                          <div className="grid grid-cols-3 gap-1.5 text-[10px] text-[#94a3b8]">
                            <label>
                              <span>Text</span>
                              <input
                                type="color"
                                value={
                                  activeElementStyle.color && /^#/.test(activeElementStyle.color)
                                    ? activeElementStyle.color
                                    : palette.text
                                }
                                onChange={(e) =>
                                  updateActiveElementStyle({ color: e.target.value })
                                }
                                className="mt-0.5 h-6 w-full cursor-pointer rounded border border-white/[0.1] bg-transparent"
                              />
                            </label>
                            <label>
                              <span>BG</span>
                              <input
                                type="color"
                                value={
                                  activeElementStyle.background &&
                                  /^#/.test(activeElementStyle.background)
                                    ? activeElementStyle.background
                                    : palette.surface
                                }
                                onChange={(e) =>
                                  updateActiveElementStyle({ background: e.target.value })
                                }
                                className="mt-0.5 h-6 w-full cursor-pointer rounded border border-white/[0.1] bg-transparent"
                              />
                            </label>
                            <label>
                              <span>Radius px</span>
                              <input
                                type="number"
                                value={activeElementStyle.borderRadiusPx ?? ''}
                                onChange={(e) =>
                                  updateActiveElementStyle({
                                    borderRadiusPx: parseOptionalNumber(e.target.value),
                                  })
                                }
                                placeholder="0"
                                className="mt-0.5 w-full rounded border border-white/[0.1] bg-[#0a0f15] px-1.5 py-1 font-mono text-[10px] text-white"
                              />
                            </label>
                          </div>

                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={resetActiveElementStyle}
                              className="cursor-pointer font-mono text-[10px] text-[#94a3b8] hover:text-white"
                            >
                              Reset {activeBreakpoint} element styles
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Insert / Replace Image (URL or Raster File <= 2 MB) */}
                  <div className="space-y-2 rounded-lg border border-white/[0.08] bg-[#121218] p-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#f4f4f5]">
                      <ImagePlus className="h-3.5 w-3.5 text-[#e7b86b]" />
                      <span>
                        {selectedTarget?.tagName === 'IMG' ? 'Replace Image' : 'Insert Image'}
                      </span>
                    </div>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={imageUrlDraft}
                        onChange={(e) => setImageUrlDraft(e.target.value)}
                        placeholder="https://example.com/photo.webp"
                        className="min-w-0 flex-1 rounded border border-white/[0.12] bg-[#09090b] px-2 py-1 font-mono text-[11px] text-white"
                      />
                      <button
                        type="button"
                        onClick={() => applyImageUrl(imageUrlDraft)}
                        className="cursor-pointer rounded border border-white/[0.12] bg-[#181822] px-2 py-1 text-[11px] font-medium text-[#f4f4f5] hover:border-[#e7b86b]"
                      >
                        Set
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
                        onChange={(e) => handleImageFileUpload(e.target.files?.[0])}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full cursor-pointer rounded border border-dashed border-white/[0.18] bg-[#0d0d12] px-2 py-1.5 text-[11px] text-[#d4d4d8] hover:border-[#e7b86b]/60 hover:text-white"
                      >
                        Upload raster image (PNG/JPEG/WebP, max 2 MB)
                      </button>
                    </div>
                    {selectedTarget?.tagName === 'IMG' && (
                      <input
                        type="text"
                        value={selectedTarget.alt}
                        onChange={(e) => patchTargetElement({ alt: e.target.value })}
                        placeholder="Alt text"
                        className="w-full rounded border border-white/[0.12] bg-[#09090b] px-2 py-1 text-[11px] text-white"
                      />
                    )}
                    {imageError && <p className="text-[11px] text-red-400">{imageError}</p>}
                  </div>

                  {/* Visual Color & Spacing Sliders (Section-level) */}
                  <div className="space-y-3 border-t border-white/[0.08] pt-3">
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

      {/* Import Custom Code Modal */}
      {importModalOpen && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Import custom HTML, CSS, and JavaScript"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setImportModalOpen(false);
          }}
        >
          <div className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0c0c10] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
              <div>
                <h2 className="text-base font-semibold text-[#f4f4f5]">Import custom code</h2>
                <p className="mt-0.5 text-xs text-[#a1a1aa]">
                  Paste HTML, CSS, and JS from any source. Runs isolated inside the sandbox canvas.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setImportModalOpen(false)}
                aria-label="Close import modal"
                className="cursor-pointer rounded-lg border border-white/[0.1] bg-[#14141b] p-1.5 text-[#a1a1aa] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto p-5 text-xs">
              <div className="flex flex-wrap items-center gap-3">
                <label className="min-w-0 flex-1">
                  <span className="text-[#a1a1aa]">Section label</span>
                  <input
                    type="text"
                    value={importLabel}
                    onChange={(e) => setImportLabel(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/[0.12] bg-[#131319] px-3 py-1.5 text-xs text-white"
                  />
                </label>
                <label>
                  <span className="text-[#a1a1aa]">JS scope</span>
                  <select
                    value={importJsMode}
                    onChange={(e) =>
                      setImportJsMode(e.target.value === 'global' ? 'global' : 'scoped-root')
                    }
                    className="mt-1 block rounded-lg border border-white/[0.12] bg-[#131319] px-2.5 py-1.5 text-xs text-white"
                  >
                    <option value="scoped-root">Scoped root</option>
                    <option value="global">Global</option>
                  </select>
                </label>
              </div>

              <div className="flex gap-1.5 border-b border-white/[0.08] pb-2">
                {(['html', 'css', 'js'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setImportTab(t)}
                    className={`cursor-pointer rounded px-3 py-1 font-mono text-xs uppercase ${
                      importTab === t
                        ? 'bg-[#f4f4f5] font-semibold text-[#09090b]'
                        : 'text-[#a1a1aa] hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {importTab === 'html' && (
                <textarea
                  rows={10}
                  value={importHtml}
                  onChange={(e) => setImportHtml(e.target.value)}
                  placeholder="<section><h2>Custom heading</h2><p>Your markup here...</p></section>"
                  spellCheck={false}
                  className="w-full rounded-lg border border-white/[0.1] bg-[#08080b] p-3 font-mono text-xs text-[#e4e4e7]"
                />
              )}
              {importTab === 'css' && (
                <textarea
                  rows={10}
                  value={importCss}
                  onChange={(e) => setImportCss(e.target.value)}
                  placeholder="h2 { letter-spacing: -0.02em; }"
                  spellCheck={false}
                  className="w-full rounded-lg border border-white/[0.1] bg-[#08080b] p-3 font-mono text-xs text-[#e4e4e7]"
                />
              )}
              {importTab === 'js' && (
                <textarea
                  rows={10}
                  value={importJs}
                  onChange={(e) => setImportJs(e.target.value)}
                  placeholder="// In scoped-root mode, 'root' references this section element"
                  spellCheck={false}
                  className="w-full rounded-lg border border-white/[0.1] bg-[#08080b] p-3 font-mono text-xs text-[#e4e4e7]"
                />
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setImportModalOpen(false)}
                  className="cursor-pointer rounded-lg border border-white/[0.12] px-3.5 py-1.5 text-xs text-[#d4d4d8] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!importHtml.trim()}
                  onClick={handleImportCustomCode}
                  className="cursor-pointer rounded-lg bg-[#e7b86b] px-4 py-1.5 text-xs font-semibold text-[#09090b] hover:bg-[#f2ca81] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Add to canvas
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#a1a1aa]">
                <span className="font-mono text-[#e7b86b]">{activeExportBundle.filename}</span>
                <div className="flex flex-wrap items-center gap-2">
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
                  {activeExportBundle.secondaryFiles &&
                    activeExportBundle.secondaryFiles.length > 0 && (
                      <button
                        type="button"
                        onClick={downloadAllExportFiles}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#e7b86b]/50 bg-[#19150f] px-3 py-1 text-xs font-medium text-[#f3cb84] hover:border-[#e7b86b]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download all files</span>
                      </button>
                    )}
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
