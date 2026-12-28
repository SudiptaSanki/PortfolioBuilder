import SiteHeader from './SiteHeader';
import Hero from './Hero';
import WorkSection from './WorkSection';
import SystemsSection from './SystemsSection';
import StudioSection from './StudioSection';
import ContactSection from './ContactSection';
import SiteFooter from './SiteFooter';

export default function Site() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <WorkSection />
        <SystemsSection />
        <StudioSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
