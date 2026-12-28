import './fonts.css';
import './styles/globals.css';
import './styles/overlays.css';
import './styles/hero.css';
import './styles/materials.css';
import './styles/residences.css';
import './styles/sections.css';
import './styles/dialogs.css';

export const metadata = {
  title: {
    default: 'Kanso Living — Architectural Residences & Spatial Studio | 3D Pavilion & Sun-Path Study',
    template: '%s · Kanso Living',
  },
  description:
    'Kanso Living is a Tokyo architectural residence and spatial studio. Turn a live 3D glass-and-timber pavilion through the sun path, cut it open to the floorplan, inspect charred cedar, honed travertine and brushed brass, and explore six current residences.',
  keywords: [
    'architecture studio template', 'architecture portfolio', 'architectural residence', '3D architecture website',
    'sun path simulator', 'three.js architecture', 'Next.js 15 architecture template', 'Kanso Living', 'Japanese architecture',
    'pavilion', 'glass and timber', 'charred cedar', 'travertine', 'brushed brass', 'cutaway floorplan', 'interactive floorplan',
    'real estate developer template', 'property portfolio template', 'business portfolio template', 'Tokyo architecture',
  ],
  authors: [{ name: 'Kanso Living (fictional studio)' }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#080A0C',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
