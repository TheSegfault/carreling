import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Strip from '@/components/Strip';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import Stats from '@/components/Stats';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Strip />
      <Services />
      <Gallery />
      <Stats />
      <Contact />
      <Footer />
    </>
  );
}
