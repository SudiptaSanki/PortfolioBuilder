import './fonts.css';
import './styles/base.css';
import './styles/header.css';
import './styles/hero.css';
import './styles/work.css';
import './styles/systems.css';
import './styles/studio.css';
import './styles/contact.css';

export const metadata = {
  title: 'Sable Meridian | Fintech and design systems studio',
  description:
    'Sable Meridian is a high-energy fintech and design systems studio. Interfaces built for speed and trust: payment consoles, trading interfaces and design systems, drawn and engineered by a small senior team. A dark glass-shader studio template built with Next.js 15, React 19 and Three.js GLSL.',
  keywords: [
    'Sable Meridian',
    'fintech studio',
    'design systems studio',
    'fintech design agency',
    'payments UI design',
    'trading UI design',
    'order book interface',
    'design system template',
    'glass shader hero',
    'Three.js GLSL shader',
    'refractive glass bars',
    'cathedral light shader',
    'Prism Key CTA',
    'spectral rim button',
    'dark emerald portfolio',
    'midnight emerald slate',
    'Next.js 15 template',
    'Next.js 15 App Router static export',
    'React 19 template',
    'lucide-react',
    'self-hosted WOFF2 fonts',
    'Schibsted Grotesk',
    'Geist Mono',
    'studio portfolio template',
    'digital agency template',
    'design engineering studio',
    'case study dialog',
    'contact form receipt',
    'accessible components demo',
    'command palette demo',
    'focus ring stepper',
    'token pipeline demo',
    'form validation template',
    'UI craft rules',
    'zero CLS template',
    'reduced motion fallback',
    'sable meridian glass',
    'sablemeridian',
    'sable mirror studio template',
    'fintech portfolio nextjs',
  ],
  authors: [{ name: 'Sable Meridian (fictional template studio)' }],
  creator: 'Sable Meridian',
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%2307110F'/%3E%3Crect x='14' y='12' width='9' height='40' rx='4.5' fill='%232DD4BF'/%3E%3Crect x='27' y='18' width='9' height='34' rx='4.5' fill='%23E2C78E'/%3E%3Crect x='40' y='14' width='9' height='38' rx='4.5' fill='%23F2F6F4' fill-opacity='.78'/%3E%3C/svg%3E",
  },
  openGraph: {
    title: 'Sable Meridian | Fintech and design systems studio',
    description:
      'Interfaces built for speed and trust. A dark glass-shader studio template for payment, trading and design-system teams.',
    type: 'website',
    siteName: 'Sable Meridian',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#07110F',
  colorScheme: 'dark',
};

// Metadata, fonts (WOFF2 data URIs inside the CSS bundle) and the favicon are handled by
// Next's metadata API. No manual <head> children, so static hosts that inject scripts
// into <head> cannot cause a React 19 hydration mismatch.
export default function RootLayout({ children }) {
  return (
    <html lang="en" id="top">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
