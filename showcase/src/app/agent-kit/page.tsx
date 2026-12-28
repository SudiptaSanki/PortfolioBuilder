'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  FileText,
  Layers,
  Menu,
  Terminal,
  X,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import MarkdownDocView from '@/components/MarkdownDocView';
import agentKitData from '@/data/agent-kit.json';
import catalogStats from '@/data/catalog-stats.json';
import componentsMeta from '@/data/components-meta.json';

type ClientId = 'antigravity' | 'claude' | 'cursor' | 'vscode' | 'windsurf';

const MCP_CLIENTS: Array<{
  id: ClientId;
  label: string;
  configPath: string;
  snippet: string;
}> = [
  {
    id: 'antigravity',
    label: 'Antigravity',
    configPath: 'mcp_config.json / Workspace MCP settings',
    snippet: `{
  "mcpServers": {
    "portfolio-builder": {
      "command": "node",
      "args": ["mcp/server.js"]
    }
  }
}`,
  },
  {
    id: 'claude',
    label: 'Claude Code',
    configPath: '.mcp.json (project root) or claude mcp add',
    snippet: `{
  "mcpServers": {
    "portfolio-builder": {
      "command": "node",
      "args": ["./mcp/server.js"]
    }
  }
}`,
  },
  {
    id: 'cursor',
    label: 'Cursor',
    configPath: '.cursor/mcp.json',
    snippet: `{
  "mcpServers": {
    "portfolio-builder": {
      "command": "node",
      "args": ["mcp/server.js"]
    }
  }
}`,
  },
  {
    id: 'vscode',
    label: 'VS Code',
    configPath: '.vscode/mcp.json',
    snippet: `{
  "servers": {
    "portfolio-builder": {
      "type": "stdio",
      "command": "node",
      "args": ["\${workspaceFolder}/mcp/server.js"]
    }
  }
}`,
  },
  {
    id: 'windsurf',
    label: 'Windsurf',
    configPath: '~/.codeium/windsurf/mcp_config.json',
    snippet: `{
  "mcpServers": {
    "portfolio-builder": {
      "command": "node",
      "args": ["/abs/path/to/PortfolioBuilder/mcp/server.js"]
    }
  }
}`,
  },
];

const MCP_TOOLS_LIST = [
  {
    name: 'search_templates',
    args: 'query?, category?, stack?, tone?, color?, style?, limit?',
    desc: `Typo-tolerant search across ${catalogStats.templateCount.toLocaleString('en-US')} deployed portfolio templates.`,
  },
  {
    name: 'get_template_code',
    args: 'templateId? | path?, maxCharsPerFile?',
    desc: 'Reads real template.json, index.html, CSS, and JS source files safely.',
  },
  {
    name: 'list_component_taxonomy',
    args: '(none)',
    desc: `Returns the 6 React Bits-inspired groups mapped to all 26 Shelf categories and ${catalogStats.packCount} packs.`,
  },
  {
    name: 'search_components',
    args: 'query?, group?',
    desc: 'Finds matching Effects Shelf families and standalone component packs.',
  },
  {
    name: 'recommend_portfolio_stack',
    args: 'brief, tone?, stack?',
    desc: 'Maps a plain brief to matching starter templates, Design Skill, Recipe, and Shelf categories.',
  },
  {
    name: 'get_agent_kit_item',
    args: 'slug?, kind?',
    desc: 'Lists or fetches markdown guides from agent-kit/ (SKILL, design skills, prompts, recipes).',
  },
];

type DocSection =
  | { type: 'overview' }
  | { type: 'mcp' }
  | { type: 'skill' }
  | { type: 'item'; group: 'Design Skill' | 'Page Prompt' | 'Recipe'; slug: string };

export default function AgentKitPage() {
  const [selected, setSelected] = useState<DocSection>({ type: 'overview' });
  const [activeClient, setActiveClient] = useState<ClientId>('antigravity');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [docViewMode, setDocViewMode] = useState<'formatted' | 'raw'>('formatted');

  const clientSpec = useMemo(
    () => MCP_CLIENTS.find((c) => c.id === activeClient) || MCP_CLIENTS[0],
    [activeClient]
  );

  const activeDoc = useMemo(() => {
    if (selected.type === 'skill') {
      return {
        eyebrow: 'Core Skill',
        title: agentKitData.coreSkill.title,
        relPath: agentKitData.coreSkill.relPath,
        content: agentKitData.coreSkill.content,
      };
    }
    if (selected.type === 'item') {
      const pool =
        selected.group === 'Design Skill'
          ? agentKitData.designSkills
          : selected.group === 'Page Prompt'
            ? agentKitData.prompts
            : agentKitData.recipes;
      const found = pool.find((x) => x.slug === selected.slug);
      if (found) {
        return {
          eyebrow: selected.group,
          title: found.title,
          relPath: found.relPath,
          content: found.content,
        };
      }
    }
    return null;
  }, [selected]);

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore blocked clipboard in strict headless browsers
    }
  };

  const selectDoc = (next: DocSection) => {
    setSelected(next);
    setMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <SiteHeader />

      <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row">
        {/* Mobile Docs Drawer Trigger */}
        <div className="flex items-center justify-between border-b border-[#1f1f27] bg-[#0d0d12] px-5 py-3 lg:hidden">
          <span className="text-sm font-medium text-[#f4f4f5]">Agent Kit Navigation</span>
          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#2a2a36] bg-[#15151c] px-3 py-1.5 text-xs font-medium text-[#f4f4f5]"
          >
            {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Browse docs</span>
          </button>
        </div>

        {/* Left Sidebar */}
        <aside
          aria-label="Agent Kit sections"
          className={`${
            mobileNavOpen ? 'block' : 'hidden lg:block'
          } w-full shrink-0 border-b border-white/[0.08] bg-[#0b0b0f] p-5 lg:sticky lg:top-[60px] lg:max-h-[calc(100vh-60px)] lg:w-[280px] lg:overflow-y-auto lg:border-b-0 lg:border-r`}
        >
          <div className="space-y-6">
            <div>
              <h2 className="px-2.5 text-xs font-semibold text-[#a1a1aa]">Get Started</h2>
              <div className="mt-2 space-y-1">
                <button
                  type="button"
                  onClick={() => selectDoc({ type: 'overview' })}
                  className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                    selected.type === 'overview'
                      ? 'bg-[#f4f4f5] font-medium text-[#09090b]'
                      : 'text-[#d4d4d8] hover:bg-[#14141c]'
                  }`}
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Overview</span>
                </button>
                <button
                  type="button"
                  onClick={() => selectDoc({ type: 'mcp' })}
                  className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                    selected.type === 'mcp'
                      ? 'bg-[#f4f4f5] font-medium text-[#09090b]'
                      : 'text-[#d4d4d8] hover:bg-[#14141c]'
                  }`}
                >
                  <Terminal className="h-4 w-4" />
                  <span>MCP Server Setup</span>
                </button>
                <button
                  type="button"
                  onClick={() => selectDoc({ type: 'skill' })}
                  className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                    selected.type === 'skill'
                      ? 'bg-[#f4f4f5] font-medium text-[#09090b]'
                      : 'text-[#d4d4d8] hover:bg-[#14141c]'
                  }`}
                >
                  <FileText className="h-4 w-4" />
                  <span>Core Agent Skill</span>
                </button>
              </div>
            </div>

            <div>
              <h2 className="flex items-center justify-between px-2.5 text-xs font-semibold text-[#a1a1aa]">
                <span>Design Skills</span>
                <span className="font-mono text-[#71717a]">{agentKitData.designSkills.length}</span>
              </h2>
              <div className="mt-2 space-y-1">
                {agentKitData.designSkills.map((item) => {
                  const active =
                    selected.type === 'item' &&
                    selected.group === 'Design Skill' &&
                    selected.slug === item.slug;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() =>
                        selectDoc({ type: 'item', group: 'Design Skill', slug: item.slug })
                      }
                      className={`w-full cursor-pointer rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                        active
                          ? 'border border-[#e7b86b]/50 bg-[#1a1a22] font-medium text-[#f4f4f5]'
                          : 'border border-transparent text-[#d4d4d8] hover:bg-[#14141c]'
                      }`}
                    >
                      {item.title.replace(/^Design Skill:\s*/i, '')}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="flex items-center justify-between px-2.5 text-xs font-semibold text-[#a1a1aa]">
                <span>Page Prompts</span>
                <span className="font-mono text-[#71717a]">{agentKitData.prompts.length}</span>
              </h2>
              <div className="mt-2 space-y-1">
                {agentKitData.prompts.map((item) => {
                  const active =
                    selected.type === 'item' &&
                    selected.group === 'Page Prompt' &&
                    selected.slug === item.slug;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() =>
                        selectDoc({ type: 'item', group: 'Page Prompt', slug: item.slug })
                      }
                      className={`w-full cursor-pointer rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                        active
                          ? 'border border-[#e7b86b]/50 bg-[#1a1a22] font-medium text-[#f4f4f5]'
                          : 'border border-transparent text-[#d4d4d8] hover:bg-[#14141c]'
                      }`}
                    >
                      {item.title.replace(/^Prompt:\s*/i, '')}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="flex items-center justify-between px-2.5 text-xs font-semibold text-[#a1a1aa]">
                <span>Page Recipes</span>
                <span className="font-mono text-[#71717a]">{agentKitData.recipes.length}</span>
              </h2>
              <div className="mt-2 space-y-1">
                {agentKitData.recipes.map((item) => {
                  const active =
                    selected.type === 'item' &&
                    selected.group === 'Recipe' &&
                    selected.slug === item.slug;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => selectDoc({ type: 'item', group: 'Recipe', slug: item.slug })}
                      className={`w-full cursor-pointer rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                        active
                          ? 'border border-[#e7b86b]/50 bg-[#1a1a22] font-medium text-[#f4f4f5]'
                          : 'border border-transparent text-[#d4d4d8] hover:bg-[#14141c]'
                      }`}
                    >
                      {item.title.replace(/^Recipe:\s*/i, '')}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        {/* Right Documentation Content Area */}
        <main className="min-w-0 flex-1 px-6 py-10 sm:px-10 lg:py-12">
          {selected.type === 'overview' && (
            <div className="max-w-4xl space-y-10">
              <div className="border-b border-[#1f1f27] pb-8">
                <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f5] sm:text-4xl">
                  Agent Kit & Open-Source MCP Server
                </h1>
                <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[#a1a1aa]">
                  Connect coding agents directly to Portfolio Builder. Your assistant can search all{' '}
                  {catalogStats.templateCount} templates, read source files, query{' '}
                  {componentsMeta.totalPieces.toLocaleString('en-US')} UI components, and follow structured design skills without guessing URLs or generating repetitive boilerplate.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setSelected({ type: 'mcp' })}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#f4f4f5] px-4 py-2 text-sm font-medium text-[#09090b] hover:bg-white"
                  >
                    <Terminal className="h-4 w-4" />
                    <span>Connect MCP Server</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelected({ type: 'skill' })}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#2a2a36] bg-[#14141b] px-4 py-2 text-sm font-medium text-[#f4f4f5] hover:border-[#444456]"
                  >
                    <FileText className="h-4 w-4 text-[#e7b86b]" />
                    <span>Read SKILL.md</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="rounded-xl border border-[#22222c] bg-[#111115] p-5">
                  <div className="font-mono text-xs text-[#e7b86b]">MCP Server (mcp/server.js)</div>
                  <h2 className="mt-2 text-base font-semibold text-[#f4f4f5]">6 Stdio Tools</h2>
                  <p className="mt-1.5 text-sm text-[#a1a1aa]">
                    Zero external dependencies. Runs locally over standard MCP JSON-RPC stdio.
                  </p>
                </div>
                <div className="rounded-xl border border-[#22222c] bg-[#111115] p-5">
                  <div className="font-mono text-xs text-[#e7b86b]">Design Skills</div>
                  <h2 className="mt-2 text-base font-semibold text-[#f4f4f5]">
                    {agentKitData.designSkills.length} Visual Directions
                  </h2>
                  <p className="mt-1.5 text-sm text-[#a1a1aa]">
                    Contrast-verified 60-30-10 color systems, typography scales, and Shelf pairings.
                  </p>
                </div>
                <div className="rounded-xl border border-[#22222c] bg-[#111115] p-5">
                  <div className="font-mono text-xs text-[#e7b86b]">Prompts & Recipes</div>
                  <h2 className="mt-2 text-base font-semibold text-[#f4f4f5]">
                    {agentKitData.prompts.length} Prompts · {agentKitData.recipes.length} Recipes
                  </h2>
                  <p className="mt-1.5 text-sm text-[#a1a1aa]">
                    Vertical briefs and 7-slot assembly maps ready for any portfolio role.
                  </p>
                </div>
              </div>

              {/* Quick Preview of Available Prompts */}
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-[#f4f4f5]">Included Design Skills</h2>
                  <Link
                    href="/labs/"
                    className="inline-flex items-center gap-1 text-xs text-[#e7b86b] hover:underline"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>Open Component Labs</span>
                  </Link>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {agentKitData.designSkills.map((sk) => (
                    <button
                      key={sk.slug}
                      type="button"
                      onClick={() =>
                        setSelected({ type: 'item', group: 'Design Skill', slug: sk.slug })
                      }
                      className="flex cursor-pointer items-center justify-between rounded-xl border border-[#22222c] bg-[#111115] p-4 text-left transition-colors hover:border-[#3e3e4d]"
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#f4f4f5]">
                          {sk.title.replace(/^Design Skill:\s*/i, '')}
                        </div>
                        <div className="mt-1 line-clamp-1 text-xs text-[#a1a1aa]">{sk.summary}</div>
                      </div>
                      <ArrowRight className="ml-3 h-4 w-4 shrink-0 text-[#71717a]" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {selected.type === 'mcp' && (
            <div className="max-w-4xl space-y-8">
              <div className="border-b border-[#1f1f27] pb-6">
                <h1 className="text-3xl font-semibold tracking-tight text-[#f4f4f5]">
                  MCP Server Setup
                </h1>
                <p className="mt-2 max-w-[65ch] text-base leading-relaxed text-[#a1a1aa]">
                  Run <code className="font-mono text-[#e7b86b]">node mcp/server.js</code> locally in any MCP-compatible editor or install the skill with <code className="font-mono text-[#e7b86b]">npm run agent-kit:install -- --target all</code>.
                </p>
              </div>

              {/* Client Config Switcher */}
              <div className="rounded-xl border border-[#22222c] bg-[#101014] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1d1d26] pb-3">
                  <div className="flex flex-wrap gap-1.5">
                    {MCP_CLIENTS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setActiveClient(c.id)}
                        className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                          activeClient === c.id
                            ? 'bg-[#f4f4f5] text-[#09090b]'
                            : 'bg-[#17171e] text-[#d4d4d8] hover:bg-[#1e1e28]'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(clientSpec.snippet, 'mcp-json')}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#2d2d3a] bg-[#16161d] px-3 py-1.5 text-xs font-medium text-[#f4f4f5]"
                  >
                    {copiedKey === 'mcp-json' ? (
                      <Check className="h-3.5 w-3.5 text-[#34d399]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedKey === 'mcp-json' ? 'Copied JSON' : 'Copy JSON'}</span>
                  </button>
                </div>

                <p className="mt-3 font-mono text-xs text-[#a1a1aa]">
                  Target config: {clientSpec.configPath}
                </p>
                <pre className="mt-3 overflow-x-auto rounded-lg border border-[#1d1d26] bg-[#060608] p-4 font-mono text-[13px] leading-relaxed text-[#e4e4e7]">
                  <code>{clientSpec.snippet}</code>
                </pre>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#1d1d26] bg-[#14141b] px-4 py-2.5 text-xs">
                  <code className="font-mono text-[#d4d4d8]">
                    node scripts/install-agent-kit.js --target all
                  </code>
                  <button
                    type="button"
                    onClick={() =>
                      copyText('node scripts/install-agent-kit.js --target all', 'install-cmd')
                    }
                    className="cursor-pointer font-medium text-[#e7b86b] hover:underline"
                  >
                    {copiedKey === 'install-cmd' ? 'Copied' : 'Copy CLI command'}
                  </button>
                </div>
              </div>

              {/* 6 Tools Reference Table */}
              <div>
                <h2 className="text-xl font-semibold text-[#f4f4f5]">Exposed MCP Tools (6)</h2>
                <div className="mt-4 space-y-3">
                  {MCP_TOOLS_LIST.map((tool) => (
                    <div
                      key={tool.name}
                      className="rounded-xl border border-[#22222c] bg-[#111115] p-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <code className="font-mono text-sm font-semibold text-[#e7b86b]">
                          {tool.name}
                        </code>
                        <code className="font-mono text-xs text-[#a1a1aa]">{tool.args}</code>
                      </div>
                      <p className="mt-1.5 text-sm text-[#d4d4d8]">{tool.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeDoc && (
            <div className="max-w-4xl">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-6">
                <div>
                  <span className="font-mono text-xs text-[#e7b86b]">{activeDoc.eyebrow}</span>
                  <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#f4f4f5]">
                    {activeDoc.title}
                  </h1>
                  <p className="mt-1 font-mono text-xs text-[#71717a]">{activeDoc.relPath}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Document view format"
                    className="inline-flex rounded-lg border border-white/[0.08] bg-[#111114] p-0.5 text-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setDocViewMode('formatted')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors ${
                        docViewMode === 'formatted'
                          ? 'bg-[#22222a] text-[#f4f4f5]'
                          : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
                      }`}
                    >
                      Formatted
                    </button>
                    <button
                      type="button"
                      onClick={() => setDocViewMode('raw')}
                      className={`cursor-pointer rounded-md px-2.5 py-1 font-medium transition-colors ${
                        docViewMode === 'raw'
                          ? 'bg-[#22222a] text-[#f4f4f5]'
                          : 'text-[#a1a1aa] hover:text-[#f4f4f5]'
                      }`}
                    >
                      Raw
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(activeDoc.content, activeDoc.relPath)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#f4f4f5] px-4 py-2 text-sm font-medium text-[#09090b] hover:bg-white"
                  >
                    {copiedKey === activeDoc.relPath ? (
                      <Check className="h-4 w-4 text-emerald-700" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    <span>
                      {copiedKey === activeDoc.relPath ? 'Copied markdown' : 'Copy markdown'}
                    </span>
                  </button>
                </div>
              </div>

              {docViewMode === 'formatted' ? (
                <div className="mt-8">
                  <MarkdownDocView content={activeDoc.content} />
                </div>
              ) : (
                <pre className="mt-6 overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/[0.08] bg-[#0b0b0f] p-6 font-mono text-[13.5px] leading-[1.7] text-[#e4e4e7]">
                  <code>{activeDoc.content}</code>
                </pre>
              )}
            </div>
          )}
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}
