import './fonts.css';
import './styles/globals.css';
import './styles/home.css';
import './styles/accords.css';
import './styles/lab.css';
import './styles/appointments.css';
import AudioProvider from './components/AudioProvider.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';

export const metadata = {
  title: {
    default: 'Solvay & Bloom — SOLVAY · 26 | Botanical Perfumery & Olfactory Lab',
    template: '%s · Solvay & Bloom — SOLVAY · 26',
  },
  description:
    'Solvay & Bloom — SOLVAY · 26, a 1920s Art Deco Parisian apothecary and botanical perfumery. Twelve botanical accords, three signature extraits, an interactive Accord & Dilution Lab, and private bespoke scent fittings in Le Marais.',
  keywords: [
    'perfumery template', 'apothecary website', 'botanical perfume', 'Art Deco website template',
    'Next.js perfume template', 'olfactory lab', 'bespoke perfume fitting', 'Solvay Bloom', 'SOLVAY 26',
  ],
  authors: [{ name: 'Solvay & Bloom (fictional persona)' }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#110D16',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <AudioProvider>
          <div className="app">
            <SiteHeader />
            <main id="main">{children}</main>
            <SiteFooter />
          </div>
        </AudioProvider>
      </body>
    </html>
  );
}
