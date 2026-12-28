import './fonts.css';
import './styles/base.css';
import './styles/hero.css';
import './styles/sections.css';

export const metadata = {
  title: 'Dither Gate — Print-meets-shader editorial lab and interactive web studio',
  description:
    'Dither Gate is a print-meets-shader editorial lab and interactive web studio. A live Three.js split-portal hero renders a rotating torus knot in 4x4 Bayer ordered dither outside the gate and crisp ASCII glyphs inside it, followed by six filterable cases, three field notes and a validated inquiry form.',
  keywords: [
    'Dither Gate',
    'dither gate template',
    'Dither Gate studio',
    'ascii shader',
    'ASCII shader studio',
    'bayer dither',
    'Bayer dithering',
    'ordered dithering',
    '4x4 Bayer matrix',
    'split portal',
    'portal shader',
    'dual pass shader',
    'post processing',
    'Three.js r170',
    'Three.js template',
    'GLSL shader',
    'webgl portfolio',
    'render target',
    'offscreen render target',
    'ASCII glyph atlas',
    'glyph ramp',
    'text shader',
    'creative technology studio',
    'digital publication studio',
    'editorial lab',
    'print meets shader',
    'print and shader studio',
    'Next.js 15 template',
    'Next.js App Router',
    'static export',
    'React 19',
    'lucide-react',
    'codrops inspired',
    'codrops ascii shaders alternative',
    'ascii shaders study',
    'thibaut lefrancois inspired',
    'dither art portfolio',
    'generative print portfolio',
    'violet acid green palette',
    'dark editorial template',
    'zero CLS template',
    'prefers-reduced-motion',
    'self-hosted fonts',
    'Archivo',
    'IBM Plex Mono',
    'colophon sheet',
    'native dialog',
    'case archive',
    'dither gate nextjs',
    'dithergate',
    'ascii art portfolio template',
    'shader hero portfolio',
    'interactive studio portfolio',
  ],
  authors: [{ name: 'Dither Gate (fictional template brand)' }],
  creator: 'Dither Gate',
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%2313161B'/%3E%3Crect x='10' y='14' width='44' height='36' fill='none' stroke='%23ECEFF3' stroke-width='4'/%3E%3Crect x='28' y='14' width='8' height='36' fill='%233CFF8F'/%3E%3C/svg%3E",
  },
  openGraph: {
    title: 'Dither Gate — Every image has two prints.',
    description:
      'A print-meets-shader studio portfolio with a live dual-pass ordered dither and ASCII split-portal hero, six cases and three field notes.',
    type: 'website',
    siteName: 'Dither Gate',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#13161B',
  colorScheme: 'dark',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
