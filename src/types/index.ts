export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  category: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  duration: string;
  type: string;
  achievements: string[];
  technologies: string[];
}

export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface Education {
  degree: string;
  school: string;
  duration: string;
  details?: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface NavItem {
  label: string;
  target: string;
}
