import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SketchBox } from '../ui/SketchBox';
import { testimonials } from '../../data/testimonials';
import { Quote } from 'lucide-react';

const AUTO_INTERVAL = 6000;

export function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((i) => (i + 1) % testimonials.length);
    }, AUTO_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[activeIdx];

  return (
    <section className="section section--alt" id="testimonials">
      <div className="container">
        <SectionHeading
          eyebrow="// What Clients Say"
          heading="Straight from the people we built for."
          center
        />

        <div className="testimonials-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <SketchBox variant="line" seed={70 + activeIdx} className="testimonial-card">
                <Quote size={32} className="testimonial-quote-icon" aria-hidden="true" />
                <blockquote className="testimonial-text">"{t.quote}"</blockquote>
                <footer className="testimonial-footer">
                  <strong className="testimonial-name">{t.clientName}</strong>
                  <span className="testimonial-role">{t.clientRole}</span>
                </footer>
              </SketchBox>
            </motion.div>
          </AnimatePresence>

          {/* Dot navigation */}
          <div className="testimonials-dots" role="tablist" aria-label="Testimonial navigation">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testimonial-dot ${i === activeIdx ? 'testimonial-dot--active' : ''}`}
                onClick={() => setActiveIdx(i)}
                role="tab"
                aria-selected={i === activeIdx}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
