export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  longDescription: string;
  technologies: string[];
  techDetails?: { name: string; purpose: string }[];
  features: string[];
  liveUrl?: string;
  playStoreUrl?: string;
  githubUrl?: string;
  imagePath?: string;
  status: 'Live Website' | 'Project Preview' | 'Frontend Web App' | 'Architecture';
  accentColor: string;
  gradient: string;
  mockupType: 'browser' | 'chat' | 'ngo' | 'resort' | 'sports' | 'grocery';
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  type: string;
  location: string;
  responsibilities: string[];
  skills: string[];
  current?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details?: string;
  type: 'degree' | 'school';
}

export interface TrainingItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  topics: string[];
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level?: string; icon?: string }[];
}
