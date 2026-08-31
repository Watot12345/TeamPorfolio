export interface TechItem {
  name: string;
  iconSlug: string; // simple-icons slug
}

export interface TechGroup {
  id: string;
  title: string;
  note: string;
  items: TechItem[];
}

export const techStack: TechGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    note: '// what users touch',
    items: [
      { name: 'React', iconSlug: 'react' },
      { name: 'TypeScript', iconSlug: 'typescript' },
      { name: 'Next.js', iconSlug: 'nextdotjs' },
      { name: 'Tailwind CSS', iconSlug: 'tailwindcss' },
      { name: 'Framer Motion', iconSlug: 'framer' },
      { name: 'HTML5', iconSlug: 'html5' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    note: '// iOS & Android apps',
    items: [
      { name: 'React Native', iconSlug: 'react' },
      { name: 'Flutter', iconSlug: 'flutter' },
      { name: 'Expo', iconSlug: 'expo' },
      { name: 'Android', iconSlug: 'android' },
      { name: 'iOS / Apple', iconSlug: 'apple' },
      { name: 'Kotlin', iconSlug: 'kotlin' },
      { name: 'Swift', iconSlug: 'swift' },
      { name: 'Ionic', iconSlug: 'ionic' },
      { name: 'Capacitor', iconSlug: 'capacitor' },
      { name: 'Android Studio', iconSlug: 'androidstudio' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    note: '// server-side logic',
    items: [
      { name: 'Node.js', iconSlug: 'nodedotjs' },
      { name: 'Express', iconSlug: 'express' },
      { name: 'Laravel', iconSlug: 'laravel' },
      { name: 'PHP', iconSlug: 'php' },
      { name: 'GraphQL', iconSlug: 'graphql' },
    ],
  },
  {
    id: 'database',
    title: 'Database & Storage',
    note: '// where data lives',
    items: [
      { name: 'PostgreSQL', iconSlug: 'postgresql' },
      { name: 'MySQL', iconSlug: 'mysql' },
      { name: 'MongoDB', iconSlug: 'mongodb' },
      { name: 'Redis', iconSlug: 'redis' },
      { name: 'Firebase', iconSlug: 'firebase' },
      { name: 'Supabase', iconSlug: 'supabase' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Cloud',
    note: '// how we ship',
    items: [
      { name: 'Docker', iconSlug: 'docker' },
      { name: 'Vercel', iconSlug: 'vercel' },
      { name: 'AWS', iconSlug: 'amazonwebservices' },
      { name: 'GitHub Actions', iconSlug: 'githubactions' },
      { name: 'Linux', iconSlug: 'linux' },
      { name: 'Nginx', iconSlug: 'nginx' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    note: '// how we work',
    items: [
      { name: 'Git', iconSlug: 'git' },
      { name: 'Figma', iconSlug: 'figma' },
      { name: 'VS Code', iconSlug: 'visualstudiocode' },
      { name: 'Jira', iconSlug: 'jira' },
      { name: 'Notion', iconSlug: 'notion' },
      { name: 'Postman', iconSlug: 'postman' },
    ],
  },
];
