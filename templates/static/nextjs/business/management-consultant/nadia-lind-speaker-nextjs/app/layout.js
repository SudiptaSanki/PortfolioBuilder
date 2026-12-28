import './fonts.css';
import './styles/base.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/dialogs.css';

export const metadata = {
  title: 'Nadia Lind — Keynote Speaker & Brand Strategist',
  description:
    'Nadia Lind is a keynote speaker and brand strategist based in Stockholm. Six talks and keynotes on brand strategy, clarity and customer retention, with abstracts, stage riders, a 2027 speaking calendar, press kit and speaking inquiry form.',
  keywords: [
    'Nadia Lind',
    'keynote speaker',
    'keynote speaker portfolio',
    'brand strategist',
    'speaker portfolio template',
    'professional portfolio',
    'editorial portfolio',
    'outlined cutout hero',
    'speaking calendar',
    'press kit',
    'Next.js 15 static export',
    'keynote speaker website template',
  ],
  authors: [{ name: 'Nadia Lind (fictional template persona)' }],
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%230B1F1B'/%3E%3Crect x='5' y='5' width='54' height='54' fill='none' stroke='%23D4AF37' stroke-width='1.5'/%3E%3Ctext x='32' y='44' font-family='Georgia,serif' font-style='italic' font-size='38' fill='%23F3F0E6' text-anchor='middle'%3EN%3C/text%3E%3C/svg%3E",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B1F1B',
};

// No manual <head> element on purpose: static hosts such as CodeSandbox / Cloudflare inject
// scripts and whitespace into <head>, and React 19 treats any unexpected child there as a
// hydration mismatch. Metadata, fonts (WOFF2 data URIs inside the CSS bundle) and the favicon
// are all handled by Next's metadata API, so hydration stays clean on the live preview.
// The tiny inline script only flips the scroll-reveal rules on when JS is available, so
// content stays visible with JavaScript disabled.
const JS_FLAG = "document.documentElement.classList.add('js');";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
