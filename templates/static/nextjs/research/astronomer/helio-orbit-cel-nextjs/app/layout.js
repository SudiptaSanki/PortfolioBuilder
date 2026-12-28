import './fonts.css';
import './styles/base.css';
import './styles/stage.css';
import './styles/chapters.css';
import './styles/sheets.css';
import './styles/dialogs.css';

export const metadata = {
  title: {
    default: 'Helio & Orbit — Dr. Tomás Herrera · Science Author & Planetarium Director',
    template: '%s · Helio & Orbit',
  },
  description:
    'Helio & Orbit is the portfolio of Dr. Tomás Herrera, science author and director of The Meridian Planetarium. Ignite a cel-shaded 3D orrery, open a planet’s dossier, browse planetarium shows, books, papers and the 2027 speaking calendar, and send a booking inquiry.',
  keywords: [
    'science author portfolio', 'planetarium director portfolio', 'academic portfolio template',
    'cel-shaded 3D website', 'cel shaded solar system', 'Three.js orrery', 'comic 3D website',
    'Moebius comic style', 'scroll storytelling website', 'interactive solar system', 'exoplanet research portfolio',
    'Next.js 15 portfolio template', 'astronomy portfolio', 'science communicator', 'speaker portfolio',
    'Helio & Orbit', 'Tomás Herrera', 'planetarium shows', 'keynote booking',
  ],
  authors: [{ name: 'Dr. Tomás Herrera (fictional)' }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0E1A2B',
};

/* The page stays invisible until the self-hosted data-URI fonts have resolved, so the first
   painted layout is the final one (zero font-swap CLS). Placed at the top of <body> rather than
   <head> so hosts that inject their own head scripts never disturb hydration. JS off → visible. */
const FONT_GATE_CSS =
  'html{background:#0e1a2b}html:not(.fonts-ready) body{visibility:hidden}@media (scripting:none){html:not(.fonts-ready) body{visibility:visible}}';
const FONT_GATE_JS =
  "(function(){var h=document.documentElement;function go(){h.classList.add('fonts-ready')}if(document.fonts&&document.fonts.ready){document.fonts.ready.then(go);setTimeout(go,1400)}else{setTimeout(go,150)}})();";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <style dangerouslySetInnerHTML={{ __html: FONT_GATE_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: FONT_GATE_JS }} />
        {children}
      </body>
    </html>
  );
}
