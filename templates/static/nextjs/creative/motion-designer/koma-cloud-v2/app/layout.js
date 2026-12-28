import './fonts.css';
import './styles/globals.css';
import './styles/hero.css';
import './styles/plates.css';
import './styles/dialog.css';
import './styles/footer.css';
import SiteFooter from './components/SiteFooter.jsx';

export const metadata = {
  title: 'Koma & Cloud v2 — Magenta & Midnight Kinetic Motion Studio',
  description:
    'Koma & Cloud is a kinetic motion studio in Lisbon shaping title sequences, brand motion and film identities. Six selected reels, 2024—2026.',
  keywords: [
    'Koma & Cloud', 'Koma & Cloud v2', 'koma-cloud-v2', 'kinetic motion studio', 'motion design studio',
    'title sequence studio', 'brand motion', 'film identity', 'motion portfolio', 'Lisbon Portugal studio',
    'magenta midnight', 'electric magenta', 'midnight void', 'flipped editorial hero', 'left-bleed panorama',
    '4-plane parallax hero', 'studio camera cutout', 'rembg cutout', 'Next.js 15 template',
    'visual-first portfolio', 'Six reels', 'kinetic typography', 'motion reel portfolio',
  ],
  authors: [{ name: 'Koma & Cloud (fictional motion studio)' }],
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23070612'/%3E%3Cpath d='M14 14h10v14l12-14h12L34 31l15 19H37L24 35v15H14z' fill='%23EC4899'/%3E%3Ccircle cx='50' cy='18' r='5' fill='%23A78BFA'/%3E%3C/svg%3E",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#070612',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-palette="magenta-midnight">
      <body>
        {/* Hold the first paint until the inlined WOFF2 faces are ready → zero font-swap CLS. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;d.classList.add('fonts-loading');var done=function(){d.classList.remove('fonts-loading')};if(document.fonts&&document.fonts.ready){document.fonts.ready.then(done);setTimeout(done,1200)}else{setTimeout(done,120)}})();",
          }}
        />
        <a className="skip-link" href="#work">Skip to selected reels</a>
        <div className="app" id="top">
          <main id="main">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
