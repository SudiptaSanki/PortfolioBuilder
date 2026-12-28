import './fonts.css';
import './styles/base.css';
import './styles/frame.css';
import './styles/bento.css';
import './styles/demos.css';
import './styles/dialogs.css';

export const metadata = {
  title: 'Kova Systems — Mina Kova, Staff Design Engineer',
  description:
    'Kova Systems is the portfolio of Mina Kova, a staff design engineer who designs interfaces and then builds the systems behind them. A dark notched-tab bento frame with four live, playable product demos: a swipe-to-send payment card, a self-merging pull-request feed, a dot-matrix loader lab and a spin-to-reveal 3D design-token sphere. Three case studies and a printable CV drawer.',
  keywords: [
    'Kova Systems',
    'Mina Kova',
    'staff design engineer portfolio',
    'design engineer portfolio',
    'product designer portfolio',
    'design systems portfolio',
    'dark bento portfolio',
    'notched tab bento',
    'bento grid portfolio',
    'employee portfolio website',
    'job portfolio template',
    'Next.js 15 portfolio template',
    'React 19 portfolio',
    'interactive product demos portfolio',
    'swipe to send payment demo',
    'self-merging PR feed',
    'dot matrix loader',
    '3D token sphere',
    'printable CV drawer',
    'case study sheets',
    'ui-skills playbook',
  ],
  authors: [{ name: 'Kova Systems (fictional template studio)' }],
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23101216'/%3E%3Cpath d='M15 15h22v10h12v24H15z' fill='none' stroke='%23D6F75A' stroke-width='4' stroke-linejoin='round'/%3E%3C/svg%3E",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#090A0D',
  colorScheme: 'dark',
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
