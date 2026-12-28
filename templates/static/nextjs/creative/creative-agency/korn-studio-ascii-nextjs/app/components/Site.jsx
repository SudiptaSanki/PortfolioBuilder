'use client';

import { useEffect, useState } from 'react';
import SiteHeader from './SiteHeader';
import AsciiHero from './AsciiHero';
import WorkSection from './WorkSection';
import ServicesSection from './ServicesSection';
import AboutSection from './AboutSection';
import ContactSection from './ContactSection';
import SiteFooter from './SiteFooter';

export default function Site() {
  const [form, setForm] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(mq.matches);
    apply();
    if (mq.addEventListener) mq.addEventListener('change', apply);
    else mq.addListener(apply);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', apply);
      else mq.removeListener(apply);
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader form={form} setForm={setForm} />
      <main id="main">
        <AsciiHero form={form} setForm={setForm} reduced={reduced} />
        <WorkSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
