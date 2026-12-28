import { Suspense, useCallback, useEffect } from 'react';
import { AudioProvider } from './hooks/useAudio.jsx';
import { useHashRoute } from './hooks/useHashRoute.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomeView from './components/HomeView.jsx';
import ProjectsView from './components/ProjectsView.jsx';
import LabView from './components/LabView.jsx';
import BookingsView from './components/BookingsView.jsx';

const TITLES = {
  home: 'Zermatt & Ice — Alpine Architecture & Glacial Engineering · 2,588 m',
  projects: 'Twelve Built Sites — Zermatt & Ice',
  lab: 'Glacial Elevation & Snow-Load Lab — Zermatt & Ice',
  bookings: 'Stay & Commission — Zermatt & Ice'
};

/* Scroll-reveal observer. Respects reduced motion by revealing everything.
   Uses data-in (not only a class) so React re-renders that own className
   never hide an element that has already been revealed. */
function useReveal(route, ready) {
  useEffect(() => {
    let io;
    let fallback;
    const show = (el) => {
      el.classList.add('is-in');
      el.dataset.in = '1';
    };
    const run = () => {
      const els = Array.from(document.querySelectorAll('.reveal'));
      if (!els.length) return;
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce || typeof IntersectionObserver === 'undefined') {
        els.forEach(show);
        return;
      }
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              show(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -4% 0px', threshold: 0.06 }
      );
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.96) show(el);
        else io.observe(el);
      });
      /* Safety net: never leave content hidden if observation is missed. */
      fallback = window.setTimeout(() => {
        els.forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight * 1.25) show(el);
        });
      }, 700);
    };
    run();
    return () => {
      if (fallback) window.clearTimeout(fallback);
      if (io) io.disconnect();
    };
  }, [route, ready]);
}

function Shell() {
  const route = useHashRoute();

  useEffect(() => {
    document.title = TITLES[route] || TITLES.home;
    window.scrollTo(0, 0);
  }, [route]);

  useReveal(route, true);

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
        <Suspense fallback={<div className="route-fallback" role="status">Reading the snow…</div>}>
          <div className="route-view" key={route}>
            {route === 'home' && <HomeView onScrollTo={onScrollTo} />}
            {route === 'projects' && <ProjectsView />}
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
