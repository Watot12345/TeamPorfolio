import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  siReact,
  siTypescript,
  siJavascript,
  siNextdotjs,
  siTailwindcss,
  siBootstrap,
  siVite,
  siHtml5,
  siFlutter,
  siDart,
  siExpo,
  siAndroidstudio,
  siPhp,
  siLaravel,
  siNodedotjs,
  siPython,
  siRedis,
  siPostgresql,
  siMysql,
  siSupabase,
  siSqlite,
  siFirebase,
  siDocker,
  siVercel,
  siGithubactions,
  siLinux,
  siGit,
  siGithub,
  siFigma,
  siPostman,
  siGitlab,
} from 'simple-icons';
import { Smartphone } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { techStack } from '../../data/techStack';
import { useInView } from '../../hooks/useInView';

const ICON_MAP: Record<string, string> = {
  react: siReact.svg,
  typescript: siTypescript.svg,
  javascript: siJavascript.svg,
  nextdotjs: siNextdotjs.svg,
  tailwindcss: siTailwindcss.svg,
  bootstrap: siBootstrap.svg,
  vite: siVite.svg,
  html5: siHtml5.svg,
  flutter: siFlutter.svg,
  dart: siDart.svg,
  expo: siExpo.svg,
  androidstudio: siAndroidstudio.svg,
  php: siPhp.svg,
  laravel: siLaravel.svg,
  nodedotjs: siNodedotjs.svg,
  python: siPython.svg,
  redis: siRedis.svg,
  postgresql: siPostgresql.svg,
  mysql: siMysql.svg,
  supabase: siSupabase.svg,
  sqlite: siSqlite.svg,
  firebase: siFirebase.svg,
  docker: siDocker.svg,
  vercel: siVercel.svg,
  githubactions: siGithubactions.svg,
  linux: siLinux.svg,
  git: siGit.svg,
  github: siGithub.svg,
  figma: siFigma.svg,
  postman: siPostman.svg,
  gitlab: siGitlab.svg,
};

function TechIcon({ name, iconKey }: { name: string; iconKey: string }) {
  const svg = ICON_MAP[iconKey];

  return (
    <div className="tech-icon-item" title={name}>
      <div className="tech-icon-img">
        {iconKey === 'reactnative' ? (
          <Smartphone size={26} strokeWidth={1.7} aria-hidden="true" />
        ) : svg ? (
          <span
            className="tech-icon-svg"
            dangerouslySetInnerHTML={{ __html: svg }}
            aria-hidden="true"
          />
        ) : (
          <span className="tech-icon-fallback">{name.slice(0, 2).toUpperCase()}</span>
        )}
      </div>
      <span className="tech-icon-label">{name}</span>
    </div>
  );
}

export function TechStack() {
  const { ref, inView } = useInView(0.1);
  const [activeGroupId, setActiveGroupId] = useState(techStack[0].id);
  const activeGroup = techStack.find((g) => g.id === activeGroupId) ?? techStack[0];

  return (
    <section className="section" id="tech" ref={ref as React.Ref<HTMLElement>}>
      <div className="container">
        <SectionHeading
          eyebrow="// Our Stack"
          heading="Web & mobile. We ship both."
          body="The tools we actually use in production — from React, PHP/Laravel, and PostgreSQL on the web to Flutter and React Native on mobile."
        />

        <motion.div
          className="tech-tabs-wrapper"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.45 }}
        >
          <div className="tech-tablist" role="tablist" aria-label="Technology categories">
            {techStack.map((group) => {
              const isSelected = group.id === activeGroup.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  id={`tech-tab-${group.id}`}
                  aria-selected={isSelected}
                  aria-controls={`tech-panel-${group.id}`}
                  className={`tech-tab ${isSelected ? 'tech-tab--active' : ''}`}
                  onClick={() => setActiveGroupId(group.id)}
                >
                  {group.title}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeGroup.id}
              role="tabpanel"
              id={`tech-panel-${activeGroup.id}`}
              aria-labelledby={`tech-tab-${activeGroup.id}`}
              className="tech-panel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <div className="tech-group-header">
                <h3 className="tech-group-title">{activeGroup.title}</h3>
                <span className="tech-group-note">{activeGroup.note}</span>
              </div>
              <div className="tech-icon-grid">
                {activeGroup.items.map((item) => (
                  <TechIcon key={item.iconKey} name={item.name} iconKey={item.iconKey} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
