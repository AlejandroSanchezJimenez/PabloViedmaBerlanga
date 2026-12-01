export interface SocialLinks {
  github: string;
  linkedin: string;
  youtube: string;
  instagram: string;
}

export interface VideoService {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  priceHint: string;
}

export interface ProfileConfig {
  name: string;
  subtitle: string;
  description: string;
  availability: string;
  location: string;
  email: string;
  cvUrl: string;
  social: SocialLinks;
  services: VideoService[];
}

export type DevCategory =
  | 'Android / Kotlin'
  | 'Backend / Java'
  | 'Web / React'
  | 'TFG Multiplataforma'
  | string;

export interface DevProject {
  id: string;
  title: string;
  category: DevCategory;
  summary: string;
  problemSolved: string;
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
  featured: boolean;
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
}

export type VideoCategory = 'Showreel' | 'Reels / Shorts' | 'YouTube' | 'Eventos';

export const VIDEO_CATEGORIES: readonly VideoCategory[] = [
  'Showreel',
  'Reels / Shorts',
  'YouTube',
  'Eventos',
] as const;

export interface VideoProject {
  id: string;
  title: string;
  category: VideoCategory;
  duration: string;
  tools: string[];
  embedUrl: string;
  thumbnailUrl: string;
  description: string;
}

export interface ToolItem {
  id: string;
  name: string;
  area: 'dev' | 'video';
  category: string;
  level: string;
}

export interface PortfolioConfig {
  profile: ProfileConfig;
  projects: DevProject[];
  education: EducationItem[];
  videos: VideoProject[];
  tools: ToolItem[];
}
