export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  resumeUrl: string;
  minecraftUrl: string;
}

export interface PersonalInfo {
  name: string;
  mark: string;
  role: string;
  institution: string;
  degree: string;
  graduationYear: string;
  cgpa: string;
  location: string;
  heroNote: string;
  availability: string;
  aboutStatement: string;
  social: SocialLinks;
}

export interface ProjectItem {
  id: string;
  title: string;
  sector: string;
  subdomain: string;
  description: string;
  technologies: string[];
  projectUrl: string;
  githubUrl?: string;
  image: string;
}

export interface StackItem {
  name: string;
  detail: string;
}

export interface MilestoneItem {
  label: string;
  title: string;
}
