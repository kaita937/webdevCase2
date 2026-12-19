export type ProjectCategory = 'Semua' | 'Full-Stack' | 'AI / ML' | 'Research';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  role: string;
  categories: Exclude<ProjectCategory, 'Semua'>[];
  summary: string;
  highlights: string[];
  techStack: string[];
  screenshots: ProjectScreenshot[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface ResearchPublication {
  award: string;
  titleEn: string;
  titleId: string;
  venue: string;
  date: string;
  credentialId: string;
  authors: string;
  supervisor: string;
  summary: string;
  keyPoints: string[];
  gallery: ProjectScreenshot[];
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  location: string;
  image?: ProjectScreenshot;
  roles: {
    title: string;
    period: string;
    points: string[];
  }[];
}

export interface HonorItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  category: 'Penghargaan' | 'Sertifikasi';
  certificateImage?: string;
}
