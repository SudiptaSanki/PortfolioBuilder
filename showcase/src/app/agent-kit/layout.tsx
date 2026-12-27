import type { Metadata } from 'next';
import {
  GITHUB_REPO,
  SITE_ORIGIN,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  serializeJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Agent Kit & Zero-Dependency MCP Server for Coding Agents',
  description:
    'Connect Claude Code, Gemini CLI, Cursor, ChatGPT/Codex, or Antigravity to Portfolio Builder with 6 stdio MCP tools, 8 design skills, 6 prompts, and 4 portfolio stack recipes.',
  path: '/agent-kit/',
  keywords: [
    'MCP server portfolio templates',
    'Claude Code MCP',
    'Cursor MCP server',
    'Gemini CLI design skills',
    'AI agent UI kit',
  ],
});

const agentKitStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareSourceCode',
      name: 'Portfolio Builder Agent Kit & Stdio MCP Server',
      url: `${SITE_ORIGIN}/agent-kit/`,
      codeRepository: GITHUB_REPO,
      programmingLanguage: 'JavaScript',
      runtimePlatform: 'Node.js',
      license: 'https://opensource.org/licenses/MIT',
      description:
        'Zero-dependency stdio Model Context Protocol server (mcp/server.js) exposing 6 tools plus curated design skills, prompts, and stack recipes.',
    },
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Agent Kit & MCP', path: '/agent-kit/' },
    ]),
  ],
};

export default function AgentKitLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(agentKitStructuredData) }}
      />
      {children}
    </>
  );
}
