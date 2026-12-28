import { useCallback, useEffect, useState } from 'react';
import { PROJECTS } from './data/content.js';
import { useReducedMotion } from './hooks/useReducedMotion.js';
import { useFinePointer } from './hooks/useFinePointer.js';
import { useReveal } from './hooks/useReveal.js';
import Preloader from './components/Preloader.jsx';
import GridCanvas from './components/GridCanvas.jsx';
import Cursor from './components/Cursor.jsx';
import Chrome from './components/Chrome.jsx';
import Hero from './components/Hero.jsx';
import Builds from './components/Builds.jsx';
import BuildDialog from './components/BuildDialog.jsx';
import Services from './components/Services.jsx';
import StackMatrix from './components/StackMatrix.jsx';
import Timeline from './components/Timeline.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact from './components/Contact.jsx';
import CommissionDialog from './components/CommissionDialog.jsx';
import CvDialog from './components/CvDialog.jsx';

const DISC_MAP = {
  WebGL: 'WebGL / shader work',
  Motion: 'Motion system',
  'Design Systems': 'Design system',
  Audio: 'Audio / interactive'
};

export default function App() {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const [ready, setReady] = useState(reduce);
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectId, setProjectId] = useState(null);
  const [commission, setCommission] = useState({ open: false, preset: null });
  const [cvOpen, setCvOpen] = useState(false);

  useReveal();

  useEffect(() => {
    if (reduce) setReady(true);
  }, [reduce]);

  const project = projectId ? PROJECTS.find((p) => p.id === projectId) || null : null;

  const openProject = useCallback((id) => setProjectId(id), []);
  const closeProject = useCallback(() => setProjectId(null), []);
  const navProject = useCallback((dir) => {
    setProjectId((cur) => {
      const i = PROJECTS.findIndex((p) => p.id === cur);
      if (i < 0) return cur;
      return PROJECTS[(i + dir + PROJECTS.length) % PROJECTS.length].id;
    });
  }, []);

  const openTalk = useCallback((opts) => {
    if (opts && opts.service) {
      setCommission({
        open: true,
        preset: { note: `Engagement: ${opts.service.name} (${opts.service.price})` }
      });
    } else {
      setCommission({ open: true, preset: null });
    }
  }, []);
  const closeTalk = useCallback(() => setCommission((c) => ({ ...c, open: false })), []);

  const commissionFromProject = useCallback((p) => {
    setProjectId(null);
    setCommission({
      open: true,
      preset: { discipline: DISC_MAP[p.discipline] || '', note: `Reference: ${p.name}` }
    });
  }, []);

  const openCv = useCallback(() => setCvOpen(true), []);
  const closeCv = useCallback(() => setCvOpen(false), []);

  return (
    <>
      <a className="skip-link" href="#builds">
        Skip to selected builds
      </a>

      <GridCanvas />
      {!reduce && fine ? <Cursor /> : null}
      {!reduce ? <Preloader onDone={() => setReady(true)} /> : null}
      <Chrome menuOpen={menuOpen} setMenuOpen={setMenuOpen} onTalk={() => openTalk()} reduce={reduce} />

      <main className={`page ${ready ? 'is-ready' : ''}`}>
        <Hero ready={ready} />
        <Builds onOpenProject={openProject} onTalk={() => openTalk()} fine={fine} reduce={reduce} />
        <Services onTalk={openTalk} onOpenCv={openCv} />
        <StackMatrix />
        <Timeline onOpenCv={openCv} />
        <Testimonials />
        <Contact onTalk={() => openTalk()} />
      </main>

      <BuildDialog
        project={project}
        onClose={closeProject}
        onNavigate={navProject}
        onCommission={commissionFromProject}
        reduce={reduce}
      />
      <CommissionDialog open={commission.open} preset={commission.preset} onClose={closeTalk} />
      <CvDialog open={cvOpen} onClose={closeCv} />
    </>
  );
}
