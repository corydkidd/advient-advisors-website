import Hero from '@/components/Hero';
import AdoptionLine from '@/components/AdoptionLine';
import HowWeWork from '@/components/HowWeWork';
import CaseStudies from '@/components/CaseStudies';
import WhyCory from '@/components/WhyCory';
import WhoWeWorkWith from '@/components/WhoWeWorkWith';
import Differentiation from '@/components/Differentiation';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Hero />
      <AdoptionLine />
      <HowWeWork />
      <CaseStudies />
      <WhyCory />
      <WhoWeWorkWith />
      <Differentiation />
      <FinalCTA />
      <Footer />
    </>
  );
}
