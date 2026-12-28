import BackgroundVideo from './components/BackgroundVideo';
import Hero from './components/Hero';
import Navbar from './components/Navbar';

export default function App() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      <BackgroundVideo />
      <Navbar />
      <Hero />
    </div>
  );
}
