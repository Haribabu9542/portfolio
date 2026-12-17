import type { Education, Certification } from '@/types';

export const education: Education[] = [
  {
    id: 'mca',
    institution: 'Yogi Vemana University',
    degree: 'Master of Computer Applications (MCA)',
    period: '2018 — 2020',
    location: 'Andhra Pradesh, India',
    highlights: [
      'Postgraduate degree in computer applications',
      'Foundational & advanced computing, software engineering, and databases',
      'Built the base for a career in enterprise Java development',
    ],
  },
];

/**
 * No certifications were provided in the verified source material.
 * The UI renders an honest "available on request" state instead of fabricating any.
 */
export const certifications: Certification[] = [];

/** Verified technology focus areas (from the resume) shown as continuous-learning highlights. */
export const focusAreas: string[] = [
  'Spring Security & JWT',
  'Event-Driven Architecture (Kafka)',
  'Microservices & Cloud-Native Delivery',
  'Observability (OpenTelemetry / Zipkin)',
  'React.js Performance',
];
