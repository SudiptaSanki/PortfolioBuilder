import './fonts.css';
import './styles/base.css';
import './styles/hero.css';
import './styles/sections.css';

export const metadata = {
  title: 'Korn Studio — Design & engineering studio, Copenhagen & Oslo',
  description:
    'Korn Studio is a Scandinavian design and engineering studio building calm online stores for independent fashion, object and homeware brands. A live morphing ASCII field, eight selected projects, six services and a new business form.',
  keywords: [
    'Korn Studio',
    'Korn',
    'Korn Studio template',
    'Scandinavian design studio',
    'Copenhagen design studio',
    'Oslo design studio',
    'Nordic web studio',
    'design and engineering studio',
    'e-commerce studio',
    'online store design',
    'Shopify Hydrogen studio',
    'headless commerce agency',
    'independent brands',
    'fashion brand website',
    'homeware brand website',
    'ASCII art hero',
    'ASCII morph',
    'morphing ASCII',
    'ASCII website',
    'live ASCII field',
    'monospace typography',
    'canvas ASCII',
    'generative ASCII',
    'typographic portfolio',
    'editorial portfolio template',
    'agency portfolio template',
    'design agency website',
    'minimal agency template',
    'restrained design',
    'cool paper palette',
    'Nordic cobalt',
    'Next.js 15 template',
    'Next.js App Router',
    'static export',
    'React 19',
    'lucide-react',
    'self-hosted fonts',
    'Schibsted Grotesk',
    'Geist Mono',
    'zero CLS',
    'prefers-reduced-motion',
    'aino agency inspired',
    'aino agency alternative',
    'ASCII portfolio template',
    'korn studio nextjs',
    'kornstudio',
    'korn studio copenhagen',
  ],
  authors: [{ name: 'Korn Studio (fictional template brand)' }],
  creator: 'Korn Studio',
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%23141819'/%3E%3Cpath d='M32 12 L50 32 L32 52 L14 32 Z' fill='none' stroke='%23EFEFE9' stroke-width='4'/%3E%3Ctext x='32' y='39' font-family='monospace' font-size='20' font-weight='700' fill='%23EFEFE9' text-anchor='middle'%3EN%3C/text%3E%3C/svg%3E",
  },
  openGraph: {
    title: 'Korn Studio — Design & engineering studio, Copenhagen & Oslo',
    description:
      'A design and engineering studio building calm online stores for independent brands. Live ASCII diamond, torus and wave forms on cool architectural paper.',
    type: 'website',
    siteName: 'Korn Studio',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#EFEFE9',
  colorScheme: 'light',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
