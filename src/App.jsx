import Nav from './components/Nav';
import Hero from './components/Hero';
import SilentNegotiation from './components/SilentNegotiation';
import HowItWorks from './components/HowItWorks';
import TwoPeople from './components/TwoPeople';
import WeeklyDigest from './components/WeeklyDigest';
import Trust from './components/Trust';
import Pricing from './components/Pricing';
import Stories from './components/Stories';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <SilentNegotiation />
        <HowItWorks />
        <TwoPeople />
        <WeeklyDigest />
        <Trust />
        <Pricing />
        <Stories />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
