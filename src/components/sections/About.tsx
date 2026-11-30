import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SketchBox } from '../ui/SketchBox';
import { useInView } from '../../hooks/useInView';
import { Lightbulb, Layers, Zap, ShieldCheck } from 'lucide-react';

const pillars = [
  {
    id: 'p1',
    icon: Lightbulb,
    title: 'Clarity First',
    body: 'We scope with precision. No surprise scope creep, no vague timelines — just a clear contract of what ships and when.',
    seed: 10,
  },
  {
    id: 'p2',
    icon: Layers,
    title: 'Built to Scale',
    body: 'Every architecture decision is made with growth in mind. We build for where your product is going, not just where it is today.',
    seed: 11,
  },
  {
    id: 'p3',
    icon: Zap,
    title: 'Speed Without Shortcuts',
    body: 'Fast delivery and high-quality code are not mutually exclusive. Our test-driven, iterative workflow keeps velocity high.',
    seed: 12,
  },
  {
    id: 'p4',
    icon: ShieldCheck,
    title: 'Ownership Mindset',
    body: "We treat your product like it's ours. That means proactive communication, honest feedback, and zero hand-holding required.",
    seed: 13,
  },
];

export function About() {
  const { ref, inView } = useInView(0.15);

  return (
    <section className="section section--alt" id="about" ref={ref as React.Ref<HTMLElement>}>
      <div className="container">
        <SectionHeading
          eyebrow="// Who We Are"
          heading="A crew that cares about craft."
          body="Krypton Dev Digital Solutions Inc. is a boutique digital agency built on the idea that small, focused teams ship better software than bloated ones. We build web platforms, iOS & Android mobile apps, and SaaS products — and we bring cross-domain experience in e-commerce, fintech, logistics, and mobile to every engagement."
        />

        <motion.div
          className="pillars-grid"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
              >
                <SketchBox variant="line" seed={pillar.seed} className="pillar-card">
                  <div className="pillar-icon">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-body">{pillar.body}</p>
                </SketchBox>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
