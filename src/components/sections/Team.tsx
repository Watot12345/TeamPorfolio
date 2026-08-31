import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SketchBox } from '../ui/SketchBox';
import { Chip } from '../ui/Chip';
import { team } from '../../data/team';
import { useInView } from '../../hooks/useInView';
import { downloadPlaceholderCV } from '../../utils/downloadPlaceholderCV';
import { Download } from 'lucide-react';

function AvatarPlaceholder() {
  return (
    <svg viewBox="0 0 80 80" className="avatar-svg" aria-hidden="true">
      {/* Head */}
      <circle cx="40" cy="28" r="16" fill="none" stroke="#161616" strokeWidth="1.8"
        strokeDasharray="3 2" />
      {/* Body */}
      <path d="M 12 78 Q 12 55 40 52 Q 68 55 68 78" fill="none" stroke="#161616"
        strokeWidth="1.8" strokeDasharray="3 2" />
    </svg>
  );
}

export function Team() {
  const { ref, inView } = useInView(0.1);

  return (
    <section className="section" id="team" ref={ref as React.Ref<HTMLElement>}>
      <div className="container">
        <SectionHeading
          eyebrow="// The Team"
          heading="People behind the commits."
          body="A small team with deep specialisations. Everyone here ships code, reviews code, and takes ownership of what they build."
        />

        <motion.div
          className="team-grid"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {team.map((member, i) => (
            <motion.div
              key={member.id}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
            >
              <SketchBox variant="line" seed={20 + i} className="team-card">
                <div className="team-avatar">
                  {member.avatarUrl ? (
                    <img src={member.avatarUrl} alt={member.name} />
                  ) : (
                    <AvatarPlaceholder />
                  )}
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                  <div className="chip-list team-skills">
                    {member.skills.map((s) => (
                      <Chip key={s} label={s} />
                    ))}
                  </div>
                  <button
                    className="cv-download-btn"
                    onClick={() =>
                      member.cvUrl
                        ? window.open(member.cvUrl, '_blank')
                        : downloadPlaceholderCV(member.name, member.role)
                    }
                  >
                    <Download size={14} />
                    Download CV
                  </button>
                </div>
              </SketchBox>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
