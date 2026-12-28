import './fonts.css';
import './styles/base.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/dialogs.css';

export const metadata = {
  title: 'Loom & Meridian · A podcast about people who make things slowly',
  description:
    'Loom & Meridian is a fortnightly podcast and essay series hosted by Mara Okafor: long conversations with weavers, piano tuners, book conservators, radio essayists and other people who make things slowly. Six episodes, notable guests, show format, recording notes and a guest or sponsor inquiry form.',
  keywords: [
    'Loom & Meridian',
    'Loom and Meridian',
    'Mara Okafor',
    'podcast portfolio',
    'podcaster portfolio',
    'podcast website template',
    'cultural essays',
    'interview podcast',
    'editorial portfolio',
    'outlined cutout hero',
    'episode index',
    'show notes',
    'guest inquiry form',
    'sponsor inquiry form',
    'Next.js 15 static export',
    'podcast template',
  ],
  authors: [{ name: 'Loom & Meridian (fictional template show)' }],
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%2314101A'/%3E%3Crect x='5' y='5' width='54' height='54' fill='none' stroke='%23C4B5FD' stroke-width='1.5'/%3E%3Ctext x='32' y='43' font-family='Georgia,serif' font-style='italic' font-size='34' fill='%23F4F2F7' text-anchor='middle'%3EL%3C/text%3E%3C/svg%3E",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#14101A',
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
