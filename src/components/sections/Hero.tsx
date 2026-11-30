import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Counter } from '../ui/Counter';
import { results } from '../../data/results';
import { ArrowDown } from 'lucide-react';

const HeroEmblem3D = lazy(() => import('../ui/HeroEmblem3D'));

function StaticEmblem() {
  return (
    <div className="hero-logo-ring">
      <img
        src="/logo.webp"
        alt="Krypton Dev emblem"
        className="hero-logo-img"
        width={108}
        height={108}
        fetchPriority="high"
      />
    </div>
  );
}

export function Hero() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <section className="hero" id="hero">
      {/* Interactive 3D brand emblem (falls back cleanly to static emblem) */}
      <motion.div
        className="hero-brand"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {reduceMotion ? (
          <StaticEmblem />
        ) : (
          <Suspense fallback={<StaticEmblem />}>
            <HeroEmblem3D logoUrl="/logo.webp" />
          </Suspense>
        )}
      </motion.div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12 }}
      >
        <p className="eyebrow">Krypton Dev Digital Solutions Inc.</p>
        <h1 className="hero-title">
          Custom web &amp; mobile
          <br />
          <span className="hero-title--accent">built to ship.</span>
        </h1>
        <p className="hero-subtitle">
          Custom web and mobile app development solutions built for growing
          businesses — engineered cleanly in Manila and live in production.
        </p>

        <div className="hero-actions">
          <a href="#work" className="hero-cta hero-cta--primary">
            See Our Work
          </a>
          <a href="#contact" className="hero-cta hero-cta--outline">
            Get In Touch
          </a>
        </div>

        {/* Stat counters */}
        <div className="hero-stats">
          {results.map((m) => (
            <div key={m.id} className="hero-stat">
              <strong className="hero-stat-value">
                <Counter value={m.value} suffix={m.suffix} duration={1400} />
              </strong>
              <span className="hero-stat-label">{m.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.a
        href="#team"
        className="scroll-indicator"
        aria-label="Scroll to team section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ delay: 0.8, duration: 1.8, repeat: Infinity, repeatType: 'loop' }}
      >
        <ArrowDown size={18} />
      </motion.a>
    </section>
  );
}
