import './fonts.css';
import './styles/globals.css';
import './styles/home.css';
import './styles/courses.css';
import './styles/lab.css';
import './styles/office.css';
import AudioProvider from './components/AudioProvider.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';

export const metadata = {
  title: {
    default: 'Prof. Priya Nair — NAIR · ECON | Econometrics, Macroeconomics & Urban Policy',
    template: '%s · Prof. Priya Nair — NAIR · ECON',
  },
  description:
    'Prof. Priya Nair — Chair of Urban & Public Economics at KIPE, Pune. Twelve modules in macroeconomics, econometrics and urban policy, an interactive tax-incidence, carbon-tax and Gini Policy Lab, and thesis advising.',
  keywords: [
    'economics professor', 'econometrics', 'macroeconomics', 'urban policy', 'policy lab',
    'carbon tax simulator', 'tax incidence', 'Gini Lorenz', 'Next.js professor template',
  ],
  authors: [{ name: 'KIPE — Department of Economics (fictional persona)' }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B1320',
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
