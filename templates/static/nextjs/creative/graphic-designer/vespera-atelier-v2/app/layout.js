import './fonts.css';
import './styles/globals.css';
import './styles/hero.css';
import './styles/plates.css';
import './styles/dialog.css';
import './styles/footer.css';
import SiteFooter from './components/SiteFooter.jsx';

export const metadata = {
  title: 'Vespera Atelier — Electric Teal & Deep Slate Monolith',
  description:
    'Vespera Atelier is a sculptural atelier in Trieste shaping monoliths in ceramic, glass and cast stone. Six selected works, 2024—2026.',
  keywords: [
    'Vespera Atelier', 'Vespera Atelier v2', 'sculptural atelier', 'monolith portfolio', 'ceramic sculpture',
    'cast glass', 'Trieste Italy atelier', 'electric teal deep slate', 'centered monolith hero',
    '4-plane parallax hero', 'Next.js 15 template', 'visual-first portfolio', 'sculptural ceramic cutout',
  ],
  authors: [{ name: 'Vespera Atelier (fictional atelier)' }],
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23060D10'/%3E%3Cpath d='M24 54c-4-8-5-15-4-24 1-7 2-13 1-19 5 3 9 9 10 17 4-2 8 1 8 7 0 7-2 13-4 19z' fill='%2314B8A6'/%3E%3C/svg%3E",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#060D10',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-palette="teal-slate">
      <body>
        {/* Hold the first paint until the inlined WOFF2 faces are ready → zero font-swap CLS. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;d.classList.add('fonts-loading');var done=function(){d.classList.remove('fonts-loading')};if(document.fonts&&document.fonts.ready){document.fonts.ready.then(done);setTimeout(done,1200)}else{setTimeout(done,120)}})();",
          }}
        />
        <a className="skip-link" href="#work">Skip to selected works</a>
        <div className="app" id="top">
          <main id="main">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
