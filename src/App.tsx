import { MotionConfig } from 'framer-motion';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Team } from './components/sections/Team';
import { Work } from './components/sections/Work';
import { GitContributions } from './components/sections/GitContributions';
import { TechStack } from './components/sections/TechStack';
import { About } from './components/sections/About';
import { Testimonials } from './components/sections/Testimonials';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Team />
        <Work />
        <GitContributions />
        <TechStack />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
