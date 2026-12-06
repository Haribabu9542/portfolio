import type { ReactNode } from 'react';

export interface SocialLink {
  label: string;
  href: string;
  icon: ReactNode;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface Skill {
  name: string;
  /** Self-assessed proficiency 0-100, used only where the person has real experience. */
  proficiency?: number;
  icon: ReactNode;
  /** Optional short note about how it is used. */
  note?: string;
}

export interface SkillCategory {
  title: string;
  icon: ReactNode;
  skills: Skill[];
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  technologies: string[];
  repoUrl?: string;
  demoUrl?: string;
  image?: string;
  /** Accent gradient used for the generated preview. */
  gradient: string;
  features: string[];
  highlights?: string[];
  featured?: boolean;
  year?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  current?: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  metric: string;
  description: string;
  icon: ReactNode;
  category: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  url: string;
  topics: string[];
  pushedAt: string;
  size: number;
}

export interface GithubProfile {
  login: string;
  name: string;
  avatarUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string;
  profileUrl: string;
}

export interface LanguageStat {
  name: string;
  percent: number;
  color: string;
  bytes: number;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}
