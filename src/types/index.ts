export interface NavItem {
  label: string;
  href: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  highlights: string[];
  contribution: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
}