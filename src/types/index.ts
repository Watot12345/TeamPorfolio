export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  avatarUrl?: string;
  cvUrl?: string;
  githubUsername?: string;
  linkedinUrl?: string;
  email?: string;
  portfolioUrl?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  tag: string;
  role: string;
  summary: string;
  imageUrl: string;
  stack: string[];
  liveUrl?: string;
  repoLinks: ProjectLink[];
  star: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
}

export interface TechItem {
  name: string;
  iconKey: string;
}

export interface TechGroup {
  id: string;
  title: string;
  note: string;
  items: TechItem[];
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  clientRole: string;
}

export interface Metric {
  id: string;
  value: number;
  suffix: string;
  label: string;
}
