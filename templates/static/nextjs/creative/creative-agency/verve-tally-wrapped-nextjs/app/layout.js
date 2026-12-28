import './fonts.css';
import './styles/globals.css';
import './styles/home.css';
import './styles/recaps.css';
import './styles/lab.css';
import './styles/booking.css';
import AudioProvider from './components/AudioProvider.jsx';
import ToastProvider from './components/ToastProvider.jsx';
import BookingProvider from './components/BookingProvider.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import { SiteFooter } from './components/CtaBand.jsx';

export const metadata = {
  title: {
    default: 'Verve & Tally — Year-End Creative Studio & Wrapped Recap Agency',
    template: '%s · Verve & Tally',
  },
  description:
    'Verve & Tally turns twelve months of brand, creator and team data into year-end Wrapped recaps people finish and share. Twelve case studies, an Impact & Velocity Lab and a nine-day wrap sprint from Lisbon.',
  keywords: [
    'year-end wrapped agency', 'Wrapped recap studio', 'year in review website', 'creative studio template',
    'Next.js 15 template', 'Year-End Wrapped case studies', 'wrapped microsite', 'data film studio', 'Verve and Tally',
    'year-end creative studio', 'recap agency', 'Spotify Wrapped style', 'year end campaign',
  ],
  authors: [{ name: 'Verve & Tally (fictional studio)' }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B0F17',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <AudioProvider>
          <ToastProvider>
            <BookingProvider>
              <div className="app" id="top">
                <SiteHeader />
                <main id="main">{children}</main>
                <SiteFooter />
              </div>
            </BookingProvider>
          </ToastProvider>
        </AudioProvider>
      </body>
    </html>
  );
}
