import './fonts.css';
import './styles/globals.css';
import './styles/home.css';
import './styles/services.css';
import './styles/lab.css';
import './styles/visit.css';
import AudioProvider from './components/AudioProvider.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';

export const metadata = {
  title: {
    default: 'Dr. Mira Chen — CHEN · VET | Veterinary & Companion Animal Hospital',
    template: '%s · Dr. Mira Chen — CHEN · VET',
  },
  description:
    'Dr. Mira Chen — CHEN · VET, a cinematic naturalist veterinary & companion animal hospital in Portland. Twelve care modules for dogs, cats and exotic companions, an interactive Triage & Dosage Lab, and a date-checked visit booking form.',
  keywords: [
    'veterinary hospital template', 'veterinarian website', 'Next.js vet template', 'companion animal hospital',
    'triage calculator', 'dog cat exotic pet care', 'Dr. Mira Chen', 'CHEN VET',
  ],
  authors: [{ name: 'Chen Veterinary & Companion Animal Hospital (fictional persona)' }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#091410',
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
