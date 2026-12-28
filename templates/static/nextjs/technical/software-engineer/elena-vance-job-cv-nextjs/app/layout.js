import './fonts.css';
import { FONT_PRELOADS } from './font-preloads';
import './styles/assets.css';
import './styles/globals.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/dialogs.css';
import './styles/print.css';

export const metadata = {
  title: 'Elena Vance — Staff Systems Engineer · Job & CV Portfolio',
  description:
    'Job and CV portfolio for Elena Vance, Staff Systems Engineer: four-role career timeline, technical proficiency matrix, four deep engineering case studies, patents and a printable CV sheet. Open to Staff / Principal Systems roles, remote or London.',
  keywords: [
    'Elena Vance',
    'Staff Systems Engineer',
    'Principal Systems Engineer',
    'job portfolio',
    'CV portfolio',
    'resume template',
    'Next.js 15 static export',
    'distributed systems portfolio',
    'hire systems engineer',
    'printable CV',
  ],
  authors: [{ name: 'Elena Vance (fictional template persona)' }],
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%23080C10'/%3E%3Crect x='4' y='4' width='56' height='56' rx='9' fill='none' stroke='%2306B6D4' stroke-width='3'/%3E%3Cpath d='M18 20v24h10M17 32h9M38 20v24h10M37 32h9' fill='none' stroke='%23F8FAFC' stroke-width='4'/%3E%3Ccircle cx='32' cy='53' r='3' fill='%2306B6D4'/%3E%3C/svg%3E",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#080C10',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {FONT_PRELOADS.map((f) => (
          <link key={f.family} rel="preload" as="font" type="font/woff2" href={f.href} crossOrigin="anonymous" />
        ))}
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html: '[data-reveal]{opacity:1!important;transform:none!important}.preloader{display:none!important}.hud{display:none!important}',
            }}
          />
        </noscript>
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
