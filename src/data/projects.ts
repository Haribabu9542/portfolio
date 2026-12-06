import type { Project } from '@/types';

/**
 * Projects combine the three verified, production systems from the resume with
 * real public GitHub repositories. Proprietary employer systems (TVS Credit)
 * have no public repo/demo link and that is reflected honestly below.
 */
export const projects: Project[] = [
  {
    id: 'cdlms',
    name: 'Consumer Durable Loan Management System',
    tagline: 'End-to-end loan processing microservices',
    description:
      'A production-grade consumer durable loan platform built as a suite of Spring Boot microservices. It orchestrates the full loan lifecycle — from CKYC validation and document management to scheduled background processing — while enforcing compliance and data accuracy at scale.',
    category: 'Enterprise / FinTech',
    technologies: ['Spring Boot', 'Microservices', 'Spring Security', 'JPA / Hibernate', 'React.js', 'SQL', 'Spring Scheduler'],
    gradient: 'linear-gradient(135deg, #7C5CFC 0%, #22D3EE 100%)',
    featured: true,
    year: '2024',
    features: [
      '20+ RESTful APIs for consumer durable loan workflows',
      'CKYC number generation with duplicate-prevention validation',
      'Secure Aadhaar masking service for regulatory compliance',
      'Scheduled background jobs (PA limit reset every 15 min)',
      'High-volume document upload & controlled retrieval',
      'Cross-functional full-stack delivery with React.js',
    ],
    highlights: ['20+ REST APIs', 'CKYC Compliance', 'Spring Boot'],
  },
  {
    id: 'reporting-dashboard',
    name: 'Reporting Dashboard',
    tagline: 'Secure, on-demand enterprise reporting',
    description:
      'A production-ready reporting system for business users, pairing a React.js frontend with a Spring Boot backend. It generates large datasets on demand, exports them as CSV, compresses them into ZIP archives, and streams them securely through role-aware REST APIs.',
    category: 'Dashboard / Tools',
    technologies: ['React.js', 'Spring Boot', 'Spring Security', 'CSV / ZIP', 'REST APIs', 'Role-Based Access'],
    gradient: 'linear-gradient(135deg, #22D3EE 0%, #2DD4BF 100%)',
    featured: true,
    year: '2024',
    features: [
      'On-demand, large-scale report generation',
      'CSV export compressed into secure ZIP delivery',
      'Spring Security role management for report access',
      'Optimized backend processing for big datasets',
      'Responsive React.js business-user interface',
    ],
    highlights: ['Secure Reports', 'CSV / ZIP', 'RBAC'],
  },
  {
    id: 'ice-iot',
    name: 'ICE — Real-Time Automotive IoT Platform',
    tagline: 'Event-driven IoT data processing at scale',
    description:
      'An end-to-end real-time automotive IoT platform. Device telemetry is ingested via MQTT, streamed through Apache Kafka, and persisted in Cassandra for high-volume storage. A Spring Boot User Management microservice provides JWT-secured, role-based access to the ecosystem.',
    category: 'IoT / Streaming',
    technologies: ['MQTT', 'Apache Kafka', 'Cassandra', 'Spring Boot', 'JWT', 'React.js'],
    gradient: 'linear-gradient(135deg, #A855F7 0%, #7C5CFC 100%)',
    featured: true,
    year: '2023',
    features: [
      'MQTT ingestion → Kafka streaming → Cassandra storage',
      'Real-time device telemetry processing at scale',
      'JWT-secured User Management microservice',
      'Role-based access control (RBAC)',
      'Optimized React.js UI with reduced re-renders',
    ],
    highlights: ['MQTT → Kafka', 'Cassandra', 'JWT / RBAC'],
  },
  {
    id: 'springboot-jwt-security',
    name: 'Spring Boot JWT Security',
    tagline: 'Reference implementation of Spring Security',
    description:
      'A focused, educational Spring Boot project demonstrating how to implement stateless authentication and role-based authorization with Spring Security and JWT — a practical reference for securing RESTful services.',
    category: 'Security / Open Source',
    technologies: ['Spring Boot', 'Spring Security', 'JWT', 'Java'],
    gradient: 'linear-gradient(135deg, #F59E0B 0%, #F87171 100%)',
    repoUrl: 'https://github.com/Haribabu9542/springboot-jwt-security',
    year: '2025',
    features: [
      'Stateless JWT authentication flow',
      'Role-based authorization',
      'Clean, reusable security configuration',
      'Documented for learning purposes',
    ],
    highlights: ['JWT', 'Spring Security'],
  },
  {
    id: 'observability',
    name: 'Spring Boot Observability',
    tagline: 'Distributed tracing with OTel & Zipkin',
    description:
      'A hands-on project for monitoring Spring Boot applications using OpenTelemetry and Zipkin. It demonstrates how to instrument services for distributed tracing and gain visibility into request flows and latency.',
    category: 'Observability / Open Source',
    technologies: ['Spring Boot', 'OpenTelemetry', 'Zipkin', 'Java', 'Docker'],
    gradient: 'linear-gradient(135deg, #34D399 0%, #22D3EE 100%)',
    repoUrl: 'https://github.com/Haribabu9542/monitoring-springboot-application',
    year: '2024',
    features: [
      'OpenTelemetry instrumentation',
      'Distributed tracing with Zipkin',
      'Latency and request-flow visibility',
      'Container-friendly setup',
    ],
    highlights: ['OpenTelemetry', 'Zipkin'],
  },
  {
    id: 'config-server',
    name: 'Spring Cloud Config Server',
    tagline: 'Centralized configuration for microservices',
    description:
      'A configuration server POC that centralizes and manages application properties across multiple microservices, enabling consistent, environment-aware configuration delivery.',
    category: 'Microservices / POC',
    technologies: ['Spring Cloud', 'Spring Boot', 'Microservices', 'Java'],
    gradient: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
    repoUrl: 'https://github.com/Haribabu9542/config-server',
    year: '2024',
    features: [
      'Centralized property management',
      'Environment-aware configuration',
      'Multi-service property distribution',
    ],
    highlights: ['Spring Cloud', 'Config'],
  },
  {
    id: 'consul-poc',
    name: 'Service Discovery with Consul',
    tagline: 'Dynamic service registry POC',
    description:
      'A proof-of-concept exploring service discovery and dynamic registration using Consul, demonstrating how microservices locate and communicate with one another in a distributed system.',
    category: 'Microservices / POC',
    technologies: ['Consul', 'Spring Boot', 'Microservices', 'Java'],
    gradient: 'linear-gradient(135deg, #0EA5E9 0%, #6366F1 100%)',
    repoUrl: 'https://github.com/Haribabu9542/consul-Poc',
    year: '2025',
    features: [
      'Dynamic service registration',
      'Service-to-service discovery',
      'Resilient distributed communication',
    ],
    highlights: ['Consul', 'Service Discovery'],
  },
  {
    id: 'react-with-java',
    name: 'React with Java (Full Stack)',
    tagline: 'Full-stack Spring Boot + React reference',
    description:
      'A full-stack reference application pairing a React.js frontend with a Java/Spring Boot backend, illustrating end-to-end request handling, API integration, and responsive UI delivery.',
    category: 'Full Stack / Open Source',
    technologies: ['React.js', 'Spring Boot', 'Java', 'REST APIs'],
    gradient: 'linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)',
    repoUrl: 'https://github.com/Haribabu9542/ReactWithJava',
    year: '2023',
    features: [
      'React.js SPA frontend',
      'Spring Boot REST backend',
      'End-to-end API integration',
    ],
    highlights: ['React', 'Spring Boot'],
  },
];
