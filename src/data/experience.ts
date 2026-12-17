import type { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    id: 'tvs-credit',
    company: 'TVS Credit Services Ltd',
    role: 'Software Developer',
    duration: 'Jan 2024 — Present',
    period: '2024',
    location: 'Chennai, Tamil Nadu',
    current: true,
    summary:
      'TVS Credit is a leading financial services company offering consumer lending and credit solutions. I engineer and deliver secure, scalable backend and full-stack capabilities for consumer durable loan products.',
    responsibilities: [
      'Engineered and deployed 20+ Spring Boot RESTful APIs powering consumer durable loan services',
      'Built CKYC number generation with validation checks to prevent duplicate records and ensure regulatory compliance',
      'Designed a secure Aadhaar masking service safeguarding sensitive customer data for CKYC compliance',
      'Architected an automated email scheduling system with dynamic content and robust exception handling',
      'Developed secure document management services for unique ID generation, file uploads, and controlled retrieval',
      'Implemented a PA limit reset job on a 15-minute Spring Scheduler cadence to improve operational accuracy',
      'Optimized SQL queries and JPA mappings to enhance API performance in production',
      'Delivered full-stack features with Spring Security, JPA, WebClient, React.js, and SQL',
    ],
    achievements: [
      'Improved API performance by 30% through SQL & JPA optimization',
      'Achieved 100% data-security compliance with a secure masking API',
      'Reduced manual reporting effort by 40% via automation',
    ],
    technologies: ['Spring Boot', 'Spring Security', 'JPA / Hibernate', 'React.js', 'SQL', 'WebClient', 'Microservices'],
  },
  {
    id: 'bassure',
    company: 'BAssure Solutions Pvt Ltd',
    role: 'Associate Consultant',
    duration: 'Dec 2021 — Oct 2023',
    period: '2021–2023',
    location: 'Chennai, Tamil Nadu',
    summary:
      'BAssure Solutions delivers software and consulting services across multiple domains. I built and operated microservice-based platforms with a focus on secure communication, real-time data pipelines, and API quality.',
    responsibilities: [
      'Designed, developed, and maintained Spring Boot microservices with JWT authentication and role-based access control',
      'Built an end-to-end real-time IoT data pipeline using MQTT, Kafka, and Cassandra',
      'Migrated and optimized backend services for reliability, scalability, and API performance',
      'Led database schema design and implemented RESTful APIs following industry best practices',
      'Improved React.js UI responsiveness and rendering performance by optimizing API responses',
      'Implemented unit testing with JUnit and documented APIs with Swagger / OpenAPI',
    ],
    achievements: [
      'Delivered a real-time IoT pipeline (MQTT → Kafka → Cassandra) at scale',
      'Improved system reliability and API performance through backend optimization',
      'Raised code quality with JUnit coverage and Swagger documentation',
    ],
    technologies: ['Spring Boot', 'Microservices', 'JWT', 'Kafka', 'MQTT', 'Cassandra', 'React.js', 'JUnit', 'Swagger'],
  },
];
