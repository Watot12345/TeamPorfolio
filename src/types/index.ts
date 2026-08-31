export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  avatarUrl?: string;
  cvUrl?: string;
  githubUsername?: string;
}

export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  metrics: { value: string; label: string }[];
}

export interface GalleryItem {
  id: string;
  label: string;
  tag: string;
  imageUrl?: string;
}

export interface TechItem {
  name: string;
  iconSlug: string;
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
