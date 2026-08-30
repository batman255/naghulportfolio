export interface Project {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  badge: 'SELF-INITIATED CONCEPT';
  technologies: string[];
  heroImage: string;
  galleryImages: string[];
  overview: string;
  objective: string;
  designDirection: string;
  uxApproach: string;
  keyFeatures: string[];
  finalExperience: string;
  demoUrl?: string;
  githubUrl?: string;
  stats?: { label: string; value: string }[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName: string;
}

export interface TechnologyItem {
  name: string;
  category: 'Frontend' | '3D & Creative' | 'Backend & Tools' | 'Design & APIs';
  description: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export interface ProcessItem {
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
}
