import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SketchBox } from '../ui/SketchBox';
import { caseStudies } from '../../data/caseStudies';
import { ChevronDown } from 'lucide-react';
import { useInView } from '../../hooks/useInView';

export function CaseStudies() {
  const [openId, setOpenId] = useState<string | null>(null);
  const { ref, inView } = useInView(0.1);

  return (
    <section className="section" id="cases" ref={ref as React.Ref<HTMLElement>}>
      <div className="container">
        <SectionHeading
          eyebrow="// Case Studies"
          heading="Real problems. Real results."
          body="Three representative engagements shown in STAR format (Situation, Task, Action, Result)."
        />

        <motion.div
          className="cases-list"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {caseStudies.map((cs, i) => {
            const isOpen = openId === cs.id;
            return (
              <motion.div
                key={cs.id}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
              >
                <SketchBox variant="line" seed={30 + i} className={`case-row ${isOpen ? 'case-row--open' : ''}`}>
                  <button
                    className="case-toggle"
                    onClick={() => setOpenId(isOpen ? null : cs.id)}
                    aria-expanded={isOpen}
                  >
                    <div className="case-toggle-left">
                      <span className="case-tag">{cs.tag}</span>
                      <span className="case-title">{cs.title}</span>
                    </div>
                    <motion.span
                      className="case-chevron"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <ChevronDown size={18} />
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        className="case-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="case-body-inner">
                          <div className="star-block">
                            <h4>Situation</h4>
                            <p>{cs.situation}</p>
                          </div>
                          <div className="star-block">
                            <h4>Task</h4>
                            <p>{cs.task}</p>
                          </div>
                          <div className="star-block">
                            <h4>Action</h4>
                            <p>{cs.action}</p>
                          </div>
                          <div className="star-block">
                            <h4>Result</h4>
                            <p>{cs.result}</p>
                          </div>
                          <div className="case-metrics">
                            {cs.metrics.map((m) => (
                              <div key={m.label} className="case-metric">
                                <strong>{m.value}</strong>
                                <span>{m.label}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </SketchBox>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
