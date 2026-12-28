import './fonts.css';
import './styles/globals.css';
import './styles/sheet.css';
import './styles/plan.css';
import './styles/dialog.css';
import AppProvider from './components/AppProvider.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';

export const metadata = {
  title: 'Archon CAD — Drafting-Sheet Spatial & Code Checker',
  description:
    'Archon CAD by Vektor Spatial Lab reads a drawing as geometry and code. Drag a box across the elevation, open a marker on the plan, preview the auto-fix and watch the sheet update live.',
  keywords: [
    'Archon CAD', 'Vektor Spatial Lab', 'drafting sheet', 'spatial code checker', 'architecture template',
    'building code check', 'floor plan', 'elevation drawing', 'crosshair cursor', 'drag box', 'Next.js 15',
  ],
  authors: [{ name: 'Vektor Spatial Lab (fictional studio)' }],
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23F4F2EC'/%3E%3Crect x='3' y='3' width='58' height='58' fill='none' stroke='%23282828' stroke-width='3'/%3E%3Cpath d='M17 48 L32 15 L47 48 M24 36 H40' fill='none' stroke='%23282828' stroke-width='4'/%3E%3Ccircle cx='32' cy='15' r='4' fill='%23FA3600'/%3E%3C/svg%3E",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F4F2EC',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <AppProvider>
          <div className="app" id="top">
            <SiteHeader />
            <main id="main">{children}</main>
            <SiteFooter />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
