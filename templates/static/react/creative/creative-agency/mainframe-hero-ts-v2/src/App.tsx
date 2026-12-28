import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import Studio from './components/Studio';
import Openings from './components/Openings';
import Shop from './components/Shop';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-ink text-chalk">
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <Studio />
        <Openings />
        <Shop />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
