import './fonts.css';
import './styles/globals.css';
import './styles/home.css';
import './styles/programs.css';
import './styles/lab.css';
import './styles/trial.css';
import ClubProvider from './components/ClubProvider.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';

export const metadata = {
  title: {
    default: 'Iron & Pulse — Athletic & Strength Club',
    template: '%s · Iron & Pulse',
  },
  description:
    'Iron & Pulse is a strength club built around one idea: we got you. Swing the crest, pick a program, run the load lab, book a free week.',
  keywords: [
    'Iron & Pulse', 'strength club', 'pendulum hero', 'swinging logo', 'cord wipe', 'gym template',
    'fitness template', 'acid lime', 'Next.js 15 template', 'gym website', 'strength and conditioning',
  ],
  authors: [{ name: 'Iron & Pulse (fictional club)' }],
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23C6FF3D'/%3E%3Ctext x='32' y='43' font-family='Arial Black,Arial,sans-serif' font-size='28' font-weight='900' text-anchor='middle' fill='%230F1400'%3EIP%3C/text%3E%3C/svg%3E",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0F1400',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-palette="acid">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <ClubProvider>
          <div className="app" id="top">
            <SiteHeader />
            <main id="main">{children}</main>
            <SiteFooter />
          </div>
        </ClubProvider>
      </body>
    </html>
  );
}
