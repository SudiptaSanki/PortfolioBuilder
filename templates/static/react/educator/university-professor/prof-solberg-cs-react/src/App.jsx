import { Suspense, useCallback, useEffect } from 'react';
import { AudioProvider } from './hooks/useAudio.jsx';
import { useHashRoute } from './hooks/useHashRoute.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Overview from './components/Overview.jsx';
import CoursesView from './components/CoursesView.jsx';
import SystemsLab from './components/SystemsLab.jsx';
import OfficeHours from './components/OfficeHours.jsx';

const TITLES = {
  overview: 'Prof. Henrik Solberg — Computer Science & Distributed Systems',
  courses: 'Courses — Prof. Henrik Solberg · CS',
  lab: 'Systems Lab — Prof. Henrik Solberg · CS',
  office: 'Office Hours — Prof. Henrik Solberg · CS'
};

function Shell() {
  const route = useHashRoute();

  useEffect(() => {
    document.title = TITLES[route] || TITLES.overview;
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
        <Suspense fallback={<div className="route-fallback" role="status">Loading the next view…</div>}>
          <div className="route-view" key={route}>
            {route === 'overview' && <Overview onScrollTo={onScrollTo} />}
            {route === 'courses' && <CoursesView />}
            {route === 'lab' && <SystemsLab />}
            {route === 'office' && <OfficeHours />}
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
