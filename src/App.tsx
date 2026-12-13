import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Intro from './sections/Intro';
import LiquidMenu from './sections/LiquidMenu';
import BookSection from './sections/BookSection';
import Favourites from './sections/Favourites';
import OurStory from './sections/OurStory';
import Gallery from './sections/Gallery';
import FindUs from './sections/FindUs';
import Footer from './sections/Footer';
import { scrollToSection } from './lib/utils';

export default function App() {
  return (
    <>
      <a
        href="#menu"
        onClick={(e) => { e.preventDefault(); scrollToSection('menu'); }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-espresso focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to the menu
      </a>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <LiquidMenu />
        <BookSection />
        <Favourites />
        <OurStory />
        <Gallery />
        <FindUs />
      </main>
      <Footer />
    </>
  );
}
