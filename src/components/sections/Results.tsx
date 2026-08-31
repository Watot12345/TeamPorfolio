import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SketchBox } from '../ui/SketchBox';
import { Counter } from '../ui/Counter';
import { results } from '../../data/results';
import { useInView } from '../../hooks/useInView';

export function Results() {
  const { ref, inView } = useInView(0.2);

  return (
    <section className="section" id="results" ref={ref as React.Ref<HTMLElement>}>
      <div className="container">
        <SectionHeading
          eyebrow="// Results"
          heading="Numbers don't lie."
          center
        />
        <motion.div
          className="results-grid"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
        >
          {results.map((m, i) => (
            <motion.div
              key={m.id}
              variants={{
                hidden: { opacity: 0, scale: 0.85 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
              }}
            >
              <SketchBox variant="line" seed={60 + i} className="result-card">
                <p className="result-value">
                  <Counter value={m.value} suffix={m.suffix} />
                </p>
                <p className="result-label">{m.label}</p>
              </SketchBox>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
