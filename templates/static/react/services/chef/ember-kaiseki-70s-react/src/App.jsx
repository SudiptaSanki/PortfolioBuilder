import { Suspense, useCallback, useEffect } from 'react';
import { AudioProvider } from './hooks/useAudio.jsx';
import { useHashRoute } from './hooks/useHashRoute.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomeView from './components/HomeView.jsx';
import CoursesView from './components/CoursesView.jsx';
import LabView from './components/LabView.jsx';
import BookingsView from './components/BookingsView.jsx';

const TITLES = {
  hearth: 'Ember & Kaiseki — Chef Kenji Takahashi · Kyoto, est. 1974',
  courses: 'Twelve Courses — Ember & Kaiseki · Chef Kenji Takahashi',
  lab: 'Fermentation Lab — Ember & Kaiseki · Chef Kenji Takahashi',
  bookings: 'Reserve the Counter — Ember & Kaiseki · Chef Kenji Takahashi'
};

/* Scroll-reveal observer. Respects reduced motion by revealing everything. */
function useReveal(route) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!els.length) return undefined;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -4% 0px', threshold: 0.06 }
    );
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) el.classList.add('is-in');
      else io.observe(el);
    });
    /* Safety net: never leave content hidden if observation is missed. */
    const fallback = window.setTimeout(() => {
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.25) el.classList.add('is-in');
      });
    }, 700);
    return () => {
      window.clearTimeout(fallback);
      io.disconnect();
    };
  }, [route]);
}

function Shell() {
  const route = useHashRoute();

  useEffect(() => {
    document.title = TITLES[route] || TITLES.hearth;
    window.scrollTo(0, 0);
  }, [route]);

  useReveal(route);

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
        <Suspense fallback={<div className="route-fallback" role="status">Tending the hearth…</div>}>
          <div className="route-view" key={route}>
            {route === 'hearth' && <HomeView onScrollTo={onScrollTo} />}
            {route === 'courses' && <CoursesView />}
            {route === 'lab' && <LabView />}
            {route === 'bookings' && <BookingsView />}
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
