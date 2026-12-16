import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Agent Kit & MCP Server | Portfolio Builder',
  description:
    'Connect Antigravity, Claude Code, Cursor, VS Code, or Windsurf to Portfolio Builder via our zero-dependency MCP server, design skills, vertical prompts, and page recipes.',
};

export default function AgentKitLayout({ children }: { children: React.ReactNode }) {
  return children;
}
