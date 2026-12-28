import './fonts.css';
import './styles/globals.css';
import './styles/hero.css';
import './styles/plates.css';
import './styles/dialog.css';
import './styles/footer.css';
import SiteFooter from './components/SiteFooter.jsx';

export const metadata = {
  title: 'Kuroda Atelier — Crimson & Titanium Spatial Studio',
  description:
    'Kuroda Atelier is a spatial studio in Otaru, Hokkaido, shaping rooms with light, board-formed concrete and laminated larch. Six selected spaces, 2023—2026.',
  keywords: [
    'Kuroda Atelier', 'spatial studio', 'architecture studio', 'Otaru Hokkaido', 'crimson titanium',
    'architectural lighting', 'larch concrete', 'editorial portfolio', '4-plane parallax hero',
    'Next.js 15 template', 'visual-first portfolio', 'architecture template', 'luminaire cutout',
  ],
  authors: [{ name: 'Kuroda Atelier (fictional studio)' }],
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%230E0F12'/%3E%3Crect x='8' y='10' width='8' height='44' fill='%23DC2626'/%3E%3Cpath d='M22 54V10h8v18l12-18h10L38 31l15 23H43L29 33v21z' fill='%23F8FAFC'/%3E%3C/svg%3E",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0E0F12',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-palette="crimson-titanium">
      <body>
        <a className="skip-link" href="#work">Skip to selected work</a>
        <div className="app" id="top">
          <main id="main">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
