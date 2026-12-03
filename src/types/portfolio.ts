export type Experience = {
  id: string;
  role: string;
  company: string;
  start: string;
  end: string;
  current: boolean;
  description: string;
};

export type Education = {
  id: string;
  school: string;
  degree: string;
  field: string;
  start: string;
  end: string;
  description: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  tech: string;
  link: string;
  repo: string;
};

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  year: string;
  link: string;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
};

export type SocialLinks = {
  github: string;
  linkedin: string;
  twitter: string;
  website: string;
};

export type PortfolioData = {
  fullName: string;
  title: string;
  tagline: string;
  about: string;
  email: string;
  phone: string;
  location: string;
  photoUrl: string;
  skills: string[];
  softSkills: string[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
  certifications: Certification[];
  achievements: Achievement[];
  social: SocialLinks;
  sections: string[];
  language: 'en' | 'es' | 'fr' | 'de';
};

export type PortfolioTheme = {
  accent: string;
  font: string;
  dark: boolean;
};

export const emptyPortfolioData = (): PortfolioData => ({
  fullName: '',
  title: '',
  tagline: '',
  about: '',
  email: '',
  phone: '',
  location: '',
  photoUrl: '',
  skills: [],
  softSkills: [],
  experience: [],
  education: [],
  projects: [],
  certifications: [],
  achievements: [],
  social: { github: '', linkedin: '', twitter: '', website: '' },
  sections: ['about', 'skills', 'experience', 'projects', 'education', 'certifications', 'achievements', 'contact'],
  language: 'en',
});

export const defaultTheme: PortfolioTheme = {
  accent: '#0f766e',
  font: 'inter',
  dark: false,
};

export type Portfolio = {
  id: string;
  title: string;
  slug: string;
  data: PortfolioData;
  template: string;
  theme: PortfolioTheme;
  published: boolean;
  views: number;
  createdAt: string;
  updatedAt: string;
};
