import './fonts.css';
import './styles/globals.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/dialog.css';
import BenchProvider from './components/BenchProvider.jsx';
import Preloader from './components/Preloader.jsx';
import HudCursor from './components/HudCursor.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import VisitDialog from './components/VisitDialog.jsx';
import { FONT_PRELOADS } from './font-preloads.js';

export const metadata = {
  title: 'Prof. Kenji Morimoto — Quantum Optics & Photonics Lab · Academic Portfolio',
  description:
    'Academic and faculty portfolio for Prof. Kenji Morimoto, Chair of Experimental Photonics at the Kyoto Institute of Photonic Sciences. Drag a live Three.js prism, switch laser wavelengths from 450 nm to white, and read Snell’s law in real time — plus appointments, active grants, research themes, selected publications, courses and PhD / postdoc openings.',
  keywords: [
    'academic portfolio',
    'faculty portfolio',
    'professor portfolio template',
    'quantum optics',
    'photonics lab',
    'optical bench',
    'Three.js prism',
    'Snell’s law simulator',
    'dispersion',
    'publications library',
    'Next.js 15 static export',
    'Kenji Morimoto',
    'KIPS Kyoto',
  ],
  authors: [{ name: 'Prof. Kenji Morimoto — fictional Academic / Faculty portfolio persona' }],
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23050811'/%3E%3Cpath d='M32 10 55 50H9L32 10Z' fill='none' stroke='%23F8FAFC' stroke-width='3' stroke-linejoin='round'/%3E%3Cpath d='M5 36 24 32h9l22-13' fill='none' stroke='%2306B6D4' stroke-width='3.2' stroke-linecap='round'/%3E%3Cpath d='M33 32 47 46' fill='none' stroke='%2310B981' stroke-width='2.6' stroke-linecap='round'/%3E%3C/svg%3E",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050811',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {FONT_PRELOADS.map((f) => (
          <link key={f.family + f.weight + f.style} rel="preload" as="font" type="font/woff2" href={f.href} crossOrigin="anonymous" />
        ))}
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html:
                '.preloader,.hud,.hud-guide{display:none!important}.hero{height:auto;min-height:0}.hero__stage{display:none}.hero__content{padding-top:96px}',
            }}
          />
        </noscript>
        <BenchProvider>
          <Preloader />
          <HudCursor />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <VisitDialog />
        </BenchProvider>
      </body>
    </html>
  );
}
