import './fonts.css';
import './styles/studio.css';

export const metadata = {
  title: 'Driftwave Synth — Sound design studio and four-stem remix console',
  description:
    'Driftwave Synth is the sound design and composition studio of Ines Varga in Porto. Explore a live 3D reactive sound stage, a four-stem Web Audio remix console with three scene presets, six original EP releases with clear licensing, and a booking brief form. Muted on load: no audio plays until you press Play.',
  keywords: [
    'Driftwave Synth',
    'sound design studio',
    'sound designer portfolio',
    'composer portfolio',
    'music producer studio profile',
    'remix console',
    'stem mixer',
    'four stem mixer',
    'Web Audio synthesizer',
    'procedural audio demo',
    '3D audio visualizer',
    'Three.js audio visualizer',
    'GLSL audio reactive',
    'Next.js 15 static export',
    'React 19',
    'Three.js r170',
    'lucide-react',
    'self-hosted fonts',
    'interactive sound lab',
    'remix lab inspired',
    'drive the sound',
    'sound pack licensing',
    'EP licensing template',
    'custom score inquiry',
    'film score booking',
    'game audio composer',
    'stem pack store',
    'Ines Varga',
    'Porto sound studio',
    'template 179',
    'driftwave template',
    'driftwave synth template',
    'drift waves synth',
    'driftwave remix nextjs',
    'driftwave audio template',
    'driftwaav',
    'driftwav',
    'drfitwave',
    'driftwavee',
    'synth remix template',
    'web audio mixer template',
    'audio studio next.js template',
    'sound designer portfolio template',
    'reactive 3d audio visualizer template',
    'music studio landing page',
    'electronic music producer site',
    'licensing page for music',
    'night drive preset',
    'glass echo preset',
    'peak pulse preset',
    'obsidian studio rack',
    'electric teal tangerine ultraviolet',
  ],
  authors: [{ name: 'Driftwave Synth (fictional template studio)' }],
  creator: 'Driftwave Synth — Template #179',
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23111318'/%3E%3Crect x='14' y='28' width='6' height='14' rx='3' fill='%2320E3B2'/%3E%3Crect x='24' y='16' width='6' height='32' rx='3' fill='%2320E3B2'/%3E%3Crect x='34' y='22' width='6' height='22' rx='3' fill='%238B5CF6'/%3E%3Crect x='44' y='12' width='6' height='40' rx='3' fill='%23FF6B35'/%3E%3C/svg%3E",
  },
  openGraph: {
    title: 'Driftwave Synth — Sound design studio and four-stem remix console',
    description:
      'A live reactive 3D sound stage, a playable four-stem Web Audio mix, six original EPs with plain-language licensing, and a fixed-quote booking flow. Muted until you press Play.',
    type: 'website',
    siteName: 'Driftwave Synth',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#111318',
  colorScheme: 'dark',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" id="top">
      <body>{children}</body>
    </html>
  );
}
