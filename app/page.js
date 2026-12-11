import Providers from '@/components/Providers';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Stay from '@/components/Stay';
import BeachClub from '@/components/BeachClub';
import IslandFit from '@/components/IslandFit';
import Surf from '@/components/Surf';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import Motion from '@/components/Motion';

export default function Home() {
  return (
    <Providers>
      <Header />
      <main>
        <Hero />
        <About />
        <Stay />
        <BeachClub />
        <IslandFit />
        <Surf />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <Motion />
    </Providers>
  );
}
