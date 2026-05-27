import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Strip from '@/components/Strip';
import Services from '@/components/Services';
import Stats from '@/components/Stats';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Strip />
      <Services />
      {/* Gallery — Phase 3 */}
      <Stats />
      {/* Contact — Phase 3 */}
      <Footer />
    </>
  );
}
