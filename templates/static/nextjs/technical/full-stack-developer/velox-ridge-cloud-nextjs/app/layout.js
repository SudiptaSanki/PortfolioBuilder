import './fonts.css';
import './styles/base.css';
import './styles/stage.css';
import './styles/sections.css';

export const metadata = {
  title: 'Velox Ridge — VR-01 Summit trail runner',
  description:
    'Velox Ridge VR-01 Summit: a carbon-plated trail runner built for loose granite. Explore the shoe as a live particle point cloud that assembles, separates into its four layers, and settles into a topographic ridge. Next.js 15, React 19 and Three.js r170.',
  keywords: [
    'Velox Ridge',
    'VR-01 Summit',
    'trail running shoe',
    'trail shoe',
    'trail runner',
    'sneaker 3D',
    'particle shoe',
    'particle trail shoe',
    'point cloud shoe',
    'Three.js point cloud',
    'particle sneaker morph',
    'exploded shoe layers',
    'carbon plate trail shoe',
    'alpine trail footwear',
    'running shoe template',
    'product showcase template',
    'Next.js 15 template',
    'React 19',
    'Three.js r170',
    'lucide-react',
    'self-hosted WOFF2 fonts',
    'motion sites trail shoe inspired',
    'velox ridge template',
    'veloxridge',
    'velox shoe',
    'trail running shoo',
    'trail shoe 3d website',
    'sneaker point cloud',
  ],
  authors: [{ name: 'Velox Ridge (fictional template brand)' }],
  creator: 'Velox Ridge',
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230E1114'/%3E%3Cpath d='M12 42 L32 22 L52 42' fill='none' stroke='%23F3F6F8' stroke-width='6'/%3E%3Cpath d='M20 50 L32 38 L44 50' fill='none' stroke='%23B7F34D' stroke-width='6'/%3E%3C/svg%3E",
  },
  openGraph: {
    title: 'Velox Ridge — VR-01 Summit trail runner',
    description:
      'Carbon-plated grip built for loose granite. A live particle point cloud that morphs from shoe to exploded layers to topographic ridge.',
    type: 'website',
    siteName: 'Velox Ridge',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0E1114',
  colorScheme: 'dark',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" id="top">
      <body>{children}</body>
    </html>
  );
}
