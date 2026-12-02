import SiteHeader from '@/components/SiteHeader';
import Hero from '@/components/Hero';
import HowIWork from '@/components/HowIWork';
import CaseStudies from '@/components/CaseStudies';
import Background from '@/components/Background';
import WhoIWorkWith from '@/components/WhoIWorkWith';
import Differentiation from '@/components/Differentiation';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Hero />
      <HowIWork />
      <CaseStudies />
      <Background />
      <WhoIWorkWith />
      <Differentiation />
      <FinalCTA />
      <Footer />
    </>
  );
}
