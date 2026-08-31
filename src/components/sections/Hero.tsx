import { motion } from 'framer-motion';
import { SketchBox } from '../ui/SketchBox';
import { Counter } from '../ui/Counter';
import { results } from '../../data/results';
import { ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="hero" id="hero">
      {/* Animated brand mark */}
      <div className="hero-brand">
        <motion.svg
          viewBox="0 0 200 200"
          className="hero-svg"
          aria-hidden="true"
          initial="hidden"
          animate="visible"
        >
          {/* K shape */}
          <motion.path
            d="M 40 40 L 40 160 M 40 100 L 110 40 M 40 100 L 110 160"
            stroke="#161616"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: {
                pathLength: 1,
                opacity: 1,
                transition: { duration: 1.8, ease: 'easeInOut' },
              },
            }}
          />
          {/* D shape */}
          <motion.path
            d="M 130 40 L 130 160 M 130 40 C 180 40 180 160 130 160"
            stroke="#161616"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: {
                pathLength: 1,
                opacity: 1,
                transition: { duration: 1.8, ease: 'easeInOut', delay: 0.4 },
              },
            }}
          />
        </motion.svg>
      </div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        <p className="eyebrow">Krypton Dev Digital Solutions Inc.</p>
        <h1 className="hero-title">
          We build digital
          <br />
          <span className="hero-title--accent">products that ship.</span>
        </h1>
        <p className="hero-subtitle">
          A tight-knit team of full-stack engineers and designers who build
          web apps, mobile apps (Android &amp; IOS), and everything in between —
          clean, fast, and shipped on time.
        </p>

        <div className="hero-actions">
          <SketchBox variant="fill" seed={7} className="hero-cta-box">
            <a href="#cases" className="hero-cta hero-cta--primary">
              See Our Work
            </a>
          </SketchBox>
          <SketchBox variant="line" seed={8} className="hero-cta-box">
            <a href="#contact" className="hero-cta hero-cta--outline">
              Get In Touch
            </a>
          </SketchBox>
        </div>

        {/* Stat counters */}
        <div className="hero-stats">
          {results.map((m) => (
            <div key={m.id} className="hero-stat">
              <strong>
                <Counter value={m.value} suffix={m.suffix} />
              </strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.a
        href="#about"
        className="scroll-indicator"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 2.2, duration: 1.6, repeat: Infinity, repeatType: 'loop' }}
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
