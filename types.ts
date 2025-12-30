
export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  technologies: string[];
  link?: string;
}

export interface Achievement {
  id: string;
  imageUrl: string;
  caption: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  bio: string;
  profileImage: string;
  cvUrl: string;
  experiences: Experience[];
  projects: Project[];
  skills: string[];
  achievements: Achievement[];
  showAchievements: boolean;
  adminConfig: {
    username: string;
    password: string;
  };
  contact: {
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    whatsapp: string;
    youtube: string;
  };
  socialVisibility: {
    linkedin: boolean;
    github: boolean;
    whatsapp: boolean;
    youtube: boolean;
  };
}
