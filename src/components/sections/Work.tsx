import { motion } from 'framer-motion';
import { ExternalLink, ChevronDown } from 'lucide-react';
import { GitHubIcon } from '../ui/BrandIcons';
import { SectionHeading } from '../ui/SectionHeading';
import { SketchBox } from '../ui/SketchBox';
import { Chip } from '../ui/Chip';
import { projects, ALL_PROJECTS_URL } from '../../data/projects';
import { useInView } from '../../hooks/useInView';

function handleTiltMove(e: React.PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width;
  const py = (e.clientY - rect.top) / rect.height;
  const rx = (0.5 - py) * 7; // ±3.5 deg — subtle, professional
  const ry = (px - 0.5) * 7;
  el.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
  el.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
  el.style.setProperty('--sheen-x', `${(px * 100).toFixed(1)}%`);
  el.style.setProperty('--sheen-y', `${(py * 100).toFixed(1)}%`);
}

function handleTiltLeave(e: React.PointerEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  el.style.setProperty('--tilt-rx', '0deg');
  el.style.setProperty('--tilt-ry', '0deg');
}

export function Work() {
  const { ref, inView } = useInView(0.06);

  return (
    <section className="section" id="work" ref={ref as React.Ref<HTMLElement>}>
      <div className="container">
        <SectionHeading
          eyebrow="// Selected Work"
          heading="Real systems, live in production."
          body="Six deployed web and mobile projects across local government, client operations, and offline-first retail — each with a breakdown and links to the live build."
        />

        <motion.div
          className="work-grid"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              className="work-card-wrap"
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
              }}
            >
              <SketchBox
                variant="line"
                seed={50 + i}
                className="work-card work-card--tilt"
                onPointerMove={handleTiltMove}
                onPointerLeave={handleTiltLeave}
              >
                <div className="work-thumb">
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    width={640}
                    height={400}
                  />
                  <span className="work-tag">{project.tag}</span>
                </div>

                <div className="work-body">
                  <h3 className="work-title">{project.title}</h3>
                  <p className="work-role">{project.role}</p>
                  <p className="work-summary">{project.summary}</p>

                  <div className="chip-list work-stack">
                    {project.stack.map((tech) => (
                      <Chip key={tech} label={tech} />
                    ))}
                  </div>

                  {/* Native accessible disclosure (Ctrl+F findable, non-exclusive) */}
                  <details className="work-details">
                    <summary className="work-details-summary">
                      <ChevronDown size={15} className="work-details-chevron" aria-hidden="true" />
                      <span>Project breakdown (STAR)</span>
                    </summary>
                    <dl className="work-star">
                      <div>
                        <dt>Situation</dt>
                        <dd>{project.star.situation}</dd>
                      </div>
                      <div>
                        <dt>Task</dt>
                        <dd>{project.star.task}</dd>
                      </div>
                      <div>
                        <dt>Action</dt>
                        <dd>{project.star.action}</dd>
                      </div>
                      <div>
                        <dt>Result</dt>
                        <dd>{project.star.result}</dd>
                      </div>
                    </dl>
                  </details>

                  <div className="work-links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-link work-link--primary"
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        Live Site
                      </a>
                    )}
                    {project.repoLinks.map((repo) => (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-link"
                      >
                        <GitHubIcon size={14} />
                        {repo.label}
                      </a>
                    ))}
                  </div>
                </div>
              </SketchBox>
            </motion.article>
          ))}
        </motion.div>

        <div className="work-footer-cta">
          <SketchBox variant="line" seed={66} className="work-all-box">
            <a
              href={ALL_PROJECTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="work-all-link"
            >
              See all 17 projects
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </SketchBox>
        </div>
      </div>
    </section>
  );
}
