import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { TechStack } from './components/sections/TechStack';
import { Team } from './components/sections/Team';
import { GitContributions } from './components/sections/GitContributions';
import { CaseStudies } from './components/sections/CaseStudies';
import { Gallery } from './components/sections/Gallery';
import { Results } from './components/sections/Results';
import { Testimonials } from './components/sections/Testimonials';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Team />
        <GitContributions />
        <CaseStudies />
        <Gallery />
        <Results />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
