import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { SketchBox } from '../ui/SketchBox';
import { Chip } from '../ui/Chip';
import { team } from '../../data/team';
import { useInView } from '../../hooks/useInView';
import { FileText, Mail, Globe, ArrowDownRight } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';

function AvatarPlaceholder() {
  return (
    <svg viewBox="0 0 80 80" className="avatar-svg" aria-hidden="true">
      <circle
        cx="40"
        cy="28"
        r="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M 12 78 Q 12 55 40 52 Q 68 55 68 78"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function Team() {
  const { ref, inView } = useInView(0.1);

  return (
    <section className="section section--alt" id="team" ref={ref as React.Ref<HTMLElement>}>
      <div className="container">
        <SectionHeading
          eyebrow="// The Team"
          heading="People behind the commits."
          body="A small, hands-on engineering team in Manila. Everyone here writes code, ships to production, and owns what they build."
        />

        <motion.div
          className="team-grid"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {team.map((member, i) => (
            <motion.div
              key={member.id}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
              }}
            >
              <SketchBox variant="line" seed={20 + i} className="team-card">
                <div className="team-card-top">
                  <SketchBox variant="circle" seed={30 + i} className="team-avatar-frame">
                    <div className="team-avatar">
                      {member.avatarUrl ? (
                        <img
                          src={member.avatarUrl}
                          alt={member.name}
                          loading="lazy"
                          width={84}
                          height={84}
                        />
                      ) : (
                        <AvatarPlaceholder />
                      )}
                    </div>
                  </SketchBox>

                  <div className="team-header-meta">
                    <h3 className="team-name">{member.name}</h3>
                    <p className="team-role">{member.role}</p>
                    <div className="team-socials">
                      {member.githubUsername && (
                        <a
                          href={`https://github.com/${member.githubUsername}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="team-social-btn"
                          aria-label={`${member.name} on GitHub`}
                          title="GitHub"
                        >
                          <GitHubIcon size={15} />
                        </a>
                      )}
                      {member.linkedinUrl && (
                        <a
                          href={member.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="team-social-btn"
                          aria-label={`${member.name} on LinkedIn`}
                          title="LinkedIn"
                        >
                          <LinkedInIcon size={15} />
                        </a>
                      )}
                      {member.portfolioUrl && (
                        <a
                          href={member.portfolioUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="team-social-btn"
                          aria-label={`${member.name} portfolio`}
                          title="Personal Portfolio"
                        >
                          <Globe size={15} aria-hidden="true" />
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="team-social-btn"
                          aria-label={`Email ${member.name}`}
                          title="Email"
                        >
                          <Mail size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="team-info">
                  <p className="team-bio">{member.bio}</p>
                  <div className="chip-list team-skills">
                    {member.skills.map((s) => (
                      <Chip key={s} label={s} />
                    ))}
                  </div>
                  <div className="team-card-actions">
                    {member.cvUrl && (
                      <a
                        href={member.cvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cv-download-btn"
                      >
                        <FileText size={14} aria-hidden="true" />
                        Resume (PDF)
                      </a>
                    )}
                    {member.githubUsername && (
                      <a href="#contributions" className="team-contrib-link">
                        View commits
                        <ArrowDownRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </SketchBox>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
