import type { TechGroup } from '../types';

export const techStack: TechGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    note: '// what users touch',
    items: [
      { name: 'React', iconKey: 'react' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'Next.js', iconKey: 'nextdotjs' },
      { name: 'Tailwind CSS', iconKey: 'tailwindcss' },
      { name: 'Bootstrap', iconKey: 'bootstrap' },
      { name: 'Vite', iconKey: 'vite' },
      { name: 'HTML5', iconKey: 'html5' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    note: '// iOS & Android apps',
    items: [
      { name: 'Flutter', iconKey: 'flutter' },
      { name: 'Dart', iconKey: 'dart' },
      { name: 'React Native', iconKey: 'reactnative' },
      { name: 'Expo', iconKey: 'expo' },
      { name: 'Android Studio', iconKey: 'androidstudio' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    note: '// server-side logic',
    items: [
      { name: 'PHP', iconKey: 'php' },
      { name: 'Laravel', iconKey: 'laravel' },
      { name: 'Node.js', iconKey: 'nodedotjs' },
      { name: 'Python', iconKey: 'python' },
      { name: 'Redis', iconKey: 'redis' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    note: '// where data lives',
    items: [
      { name: 'PostgreSQL', iconKey: 'postgresql' },
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'Supabase', iconKey: 'supabase' },
      { name: 'SQLite', iconKey: 'sqlite' },
      { name: 'Firebase', iconKey: 'firebase' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Cloud',
    note: '// how we ship',
    items: [
      { name: 'Docker', iconKey: 'docker' },
      { name: 'Vercel', iconKey: 'vercel' },
      { name: 'GitHub Actions', iconKey: 'githubactions' },
      { name: 'Linux', iconKey: 'linux' },
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    note: '// how we design & test',
    items: [
      { name: 'Figma', iconKey: 'figma' },
      { name: 'Postman', iconKey: 'postman' },
      { name: 'GitLab', iconKey: 'gitlab' },
    ],
  },
];
