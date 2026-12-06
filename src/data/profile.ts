import type { NavItem } from '@/types';

export const profile = {
  name: 'Haribabu Chinthakunta',
  firstName: 'Haribabu',
  shortName: 'Haribabu',
  // Professional title verified from resume.
  title: 'Java Full Stack Developer',
  tagline: 'Engineering secure, scalable enterprise systems with Spring Boot, Microservices & React.',
  // Short professional summary, rewritten from verified resume content.
  summary:
    'Java Full Stack Developer with 4+ years of experience designing and shipping secure, high-performance enterprise applications. I specialize in Spring Boot microservices, REST API development, and cloud-native delivery, with a track record of improving API performance, hardening data security, and building responsive React interfaces.',
  // Rotating expertise words used in the animated hero line.
  expertise: [
    'Spring Boot Microservices',
    'Secure REST APIs',
    'Event-Driven Architecture',
    'Cloud-Native Delivery',
    'React Interfaces',
    'Java Backends',
  ],
  location: 'Chennai, Tamil Nadu, India',
  email: 'haribabu7184@gmail.com',
  github: 'https://github.com/Haribabu9542',
  linkedin: 'https://www.linkedin.com/in/haribabu1998',
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  avatar: '/src/avatar.png',
  yearsOfExperience: 4,
};

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];
