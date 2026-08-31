import { motion } from 'framer-motion';
import * as si from 'simple-icons';
import { SectionHeading } from '../ui/SectionHeading';
import { techStack } from '../../data/techStack';
import { useInView } from '../../hooks/useInView';

/** Get an SVG string from simple-icons by slug, returning null if not found */
function getIconSvg(slug: string): string | null {
  const key = `si${slug.charAt(0).toUpperCase()}${slug.slice(1)}` as keyof typeof si;
  const icon = si[key] as { svg?: string } | undefined;
  return icon?.svg ?? null;
}

interface TechIconProps {
  name: string;
  iconSlug: string;
}

function TechIcon({ name, iconSlug }: TechIconProps) {
  const svg = getIconSvg(iconSlug);

  return (
    <div className="tech-icon-item" title={name}>
      <div className="tech-icon-img">
        {svg ? (
          <span
            className="tech-icon-svg"
            dangerouslySetInnerHTML={{ __html: svg }}
            aria-hidden="true"
          />
        ) : (
          // Fallback: first 2 letters
          <span className="tech-icon-fallback">{name.slice(0, 2).toUpperCase()}</span>
        )}
      </div>
      <span className="tech-icon-label">{name}</span>
    </div>
  );
}

export function TechStack() {
  const { ref, inView } = useInView(0.1);

  return (
    <section className="section section--alt" id="tech" ref={ref as React.Ref<HTMLElement>}>
      <div className="container">
        <SectionHeading
          eyebrow="// Our Stack"
          heading="Web & mobile. We ship both."
          body="From React Native and Flutter cross-platform apps to native Kotlin and Swift — plus the full web stack behind them. We pick tools for maturity, community, and performance."
        />

        <motion.div
          className="tech-groups"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {techStack.map((group) => (
            <motion.div
              key={group.id}
              className="tech-group"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
            >
              <div className="tech-group-header">
                <h3 className="tech-group-title">{group.title}</h3>
                <span className="tech-group-note">{group.note}</span>
              </div>
              <div className="tech-icon-grid">
                {group.items.map((item) => (
                  <TechIcon key={item.iconSlug} name={item.name} iconSlug={item.iconSlug} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
