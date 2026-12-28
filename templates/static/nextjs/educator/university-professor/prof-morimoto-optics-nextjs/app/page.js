import HeroStage from './components/HeroStage.jsx';
import AppointmentsSection from './components/AppointmentsSection.jsx';
import ResearchThemes from './components/ResearchThemes.jsx';
import PublicationsTable from './components/PublicationsTable.jsx';
import TeachingSection from './components/TeachingSection.jsx';
import VisitSection from './components/VisitSection.jsx';

export default function Page() {
  return (
    <>
      <HeroStage />
      <AppointmentsSection />
      <ResearchThemes />
      <PublicationsTable />
      <TeachingSection />
      <VisitSection />
    </>
  );
}
