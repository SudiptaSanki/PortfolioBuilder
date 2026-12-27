import { Suspense, useCallback, useEffect } from 'react';
import { AudioProvider } from './hooks/useAudio.jsx';
import { useHashRoute } from './hooks/useHashRoute.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Overview from './components/Overview.jsx';
import SeminarsView from './components/SeminarsView.jsx';
import GradeLab from './components/GradeLab.jsx';
import ScreeningsView from './components/ScreeningsView.jsx';

const TITLES = {
  stage: 'Prof. Elena Rostova — Cinema & Documentary Cinematography',
  seminars: 'Seminars — Prof. Elena Rostova · Cinema',
  lab: 'Grade Lab — Prof. Elena Rostova · Cinema',
  screenings: 'Screenings & Critique — Prof. Elena Rostova · Cinema'
};

function Shell() {
  const route = useHashRoute();

  useEffect(() => {
    document.title = TITLES[route] || TITLES.stage;
    window.scrollTo(0, 0);
  }, [route]);

  const onScrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }, []);

  return (
    <div className="app" data-route={route}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header route={route} />
      <main id="main" className="site-main" tabIndex={-1}>
        <Suspense fallback={<div className="route-fallback" role="status">Loading the next reel…</div>}>
          <div className="route-view" key={route}>
            {route === 'stage' && <Overview onScrollTo={onScrollTo} />}
            {route === 'seminars' && <SeminarsView />}
            {route === 'lab' && <GradeLab />}
            {route === 'screenings' && <ScreeningsView />}
          </div>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AudioProvider>
      <Shell />
    </AudioProvider>
  );
}
