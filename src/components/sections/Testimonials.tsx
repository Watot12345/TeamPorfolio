import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SketchBox } from '../ui/SketchBox';
import { testimonials } from '../../data/testimonials';
import { Quote } from 'lucide-react';

const AUTO_INTERVAL = 6000;

export function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (testimonials.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setActiveIdx((i) => (i + 1) % testimonials.length);
    }, AUTO_INTERVAL);
    return () => clearInterval(timer);
  }, [paused]);

  if (testimonials.length === 0) return null;

  const t = testimonials[activeIdx];

  return (
    <section
      className="section section--alt"
      id="testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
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
                <blockquote className="testimonial-text">&ldquo;{t.quote}&rdquo;</blockquote>
                <footer className="testimonial-footer">
                  <strong className="testimonial-name">{t.clientName}</strong>
                  <span className="testimonial-role">{t.clientRole}</span>
                </footer>
              </SketchBox>
            </motion.div>
          </AnimatePresence>

          {testimonials.length > 1 && (
            <div className="testimonials-dots" aria-label="Testimonial navigation">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`testimonial-dot ${i === activeIdx ? 'testimonial-dot--active' : ''}`}
                  onClick={() => setActiveIdx(i)}
                  aria-current={i === activeIdx ? 'true' : undefined}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
