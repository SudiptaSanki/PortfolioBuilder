import './fonts.css';
import './styles/desk.css';
import './styles/dialogs.css';
import './styles/fallback.css';

export const metadata = {
  title: 'Henri Delacroix — Bespoke Tailor’s Cutting Table',
  description:
    'A tactile top-down 3D tailor’s cutting table: open a linen-bound swatch book and turn six woven cloth swatches, snip heavy nickel shears to switch from showroom daylight to an evening fitting lamp, read the process on a manila pattern card, lift a brass spool tray for atelier history and book a fitting from a stamped ticket. Henri Delacroix, master tailor and menswear patternmaker, Lyon. Built with Next.js 15, React 19 and Three.js r170.',
  keywords: [
    'Henri Delacroix',
    'tailor cutting table',
    'tailor desk',
    'bespoke tailor',
    'master tailor Lyon',
    'menswear patternmaker',
    '3D desk portfolio',
    'tactile desk',
    'top-down desk',
    'swatch book',
    'fabric swatch book',
    'cloth swatches',
    'houndstooth',
    'herringbone',
    'flannel',
    'pinstripe',
    'mohair',
    'velvet',
    'tailor shears',
    'nickel shears',
    'tailor chalk',
    'manila pattern card',
    'tape measure',
    'brass spool tray',
    'silk lining',
    'fitting ticket',
    'book a fitting',
    'garment dossier',
    'bespoke commission',
    'couture atelier',
    'savile row alternative',
    'french tailoring',
    'tailor portfolio template',
    'Three.js r170',
    'Next.js 15 App Router',
    'React 19',
    'lucide-react',
    'self-hosted fonts',
    'charcoal wool',
    'tailor chalk gold',
    'burgundy silk',
    'sette 171',
    'tailor desk 171',
    'tailer cutting table',
    'taylor cutting table',
    'tailor cuting table',
    'swatchbook desk',
    'henri delacrox',
    'henri delacroi',
    'clothing atelier template',
    'fashion designer desk',
  ],
  authors: [{ name: 'Henri Delacroix (fictional template persona)' }],
  creator: 'Henri Delacroix — Bespoke Tailor’s Cutting Table',
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%231F2126'/%3E%3Cpath d='M14 44 L44 14' stroke='%23D4AF37' stroke-width='5' stroke-linecap='round'/%3E%3Cpath d='M14 20 L44 50' stroke='%23B8C0C8' stroke-width='5' stroke-linecap='round'/%3E%3Ccircle cx='32' cy='32' r='5' fill='%237A283B'/%3E%3C/svg%3E",
  },
  openGraph: {
    title: 'Henri Delacroix — Bespoke Tailor’s Cutting Table',
    description:
      'A top-down 3D cutting table: a swatch book whose cloth pages turn as you scroll, nickel shears that snip the light from day to evening lamp, a manila pattern card, a brass spool tray and a fitting ticket that books your visit.',
    type: 'website',
    siteName: 'Henri Delacroix',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#1F2126',
  colorScheme: 'dark',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" id="top">
      <body>{children}</body>
    </html>
  );
}
