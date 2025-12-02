export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  category: 'Professional' | 'AI/Quant' | 'Entrepreneurial' | 'Tools';
  link?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlight?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content?: string; // Placeholder for full content
}