import type { TeamMember } from '../types';

export const team: TeamMember[] = [
  {
    id: 'tm-1',
    name: '[Placeholder Name]',
    role: 'Lead Full-Stack Developer',
    bio: 'Architecting scalable solutions from concept to deployment. Passionate about clean code, performance, and user experience that makes people say wow.',
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Docker'],
    githubUsername: 'octocat',
  },
  {
    id: 'tm-2',
    name: '[Placeholder Name]',
    role: 'Frontend Engineer',
    bio: 'Crafting pixel-perfect interfaces with obsessive attention to animation and accessibility. Believer that design is how it works, not just how it looks.',
    skills: ['React', 'Tailwind CSS', 'Framer Motion', 'Figma', 'Next.js'],
    githubUsername: 'torvalds',
  },
  {
    id: 'tm-3',
    name: '[Placeholder Name]',
    role: 'Backend & DevOps Engineer',
    bio: 'Building the invisible infrastructure that makes apps fly. From zero-downtime deployments to optimizing database queries at scale.',
    skills: ['Laravel', 'AWS', 'Docker', 'MySQL', 'GitHub Actions'],
    githubUsername: 'gaearon',
  },
  {
    id: 'tm-4',
    name: '[Placeholder Name]',
    role: 'Mobile App Developer',
    bio: 'Building polished iOS and Android experiences with React Native and Flutter. From app store submission to push notifications — end-to-end mobile, done right.',
    skills: ['React Native', 'Flutter', 'Expo', 'Kotlin', 'Swift', 'Firebase'],
    githubUsername: 'addyosmani',
  },
];
