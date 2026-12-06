import type { GithubProfile, LanguageStat, GithubRepo } from '@/types';

/** Verified profile facts (GitHub API, fetched live with this as fallback). */
export const githubProfileFallback: GithubProfile = {
  login: 'Haribabu9542',
  name: 'Haribabu',
  avatarUrl: 'https://avatars.githubusercontent.com/u/69226978?v=4&s=400',
  publicRepos: 15,
  followers: 1,
  following: 1,
  createdAt: '2020-08-05T01:55:14Z',
  profileUrl: 'https://github.com/Haribabu9542',
};

/** Language distribution measured from the public repositories (GitHub API). */
export const languageStatsFallback: LanguageStat[] = [
  { name: 'Java', percent: 98.2, color: '#f89820', bytes: 102269 },
  { name: 'Dockerfile', percent: 1.5, color: '#384d54', bytes: 1559 },
  { name: 'HTML', percent: 0.3, color: '#e34c26', bytes: 308 },
];

/** Curated, meaningful repositories (verified names & topics from GitHub). */
export const featuredReposFallback: GithubRepo[] = [
  {
    id: 1,
    name: 'springboot-jwt-security',
    description: 'Reference implementation showing how to implement Spring Security with JWT.',
    language: 'Java',
    stars: 0,
    forks: 0,
    url: 'https://github.com/Haribabu9542/springboot-jwt-security',
    topics: ['spring-boot', 'security', 'jwt'],
    pushedAt: '2025-12-14T04:18:45Z',
    size: 0,
  },
  {
    id: 2,
    name: 'monitoring-springboot-application',
    description: 'Monitor Spring Boot apps using Zipkin and OpenTelemetry.',
    language: 'Java',
    stars: 0,
    forks: 0,
    url: 'https://github.com/Haribabu9542/monitoring-springboot-application',
    topics: ['observability', 'opentelemetry', 'zipkin'],
    pushedAt: '2024-04-01T18:27:55Z',
    size: 0,
  },
  {
    id: 3,
    name: 'config-server',
    description: 'Centralized configuration server for managing properties across microservices.',
    language: null,
    stars: 0,
    forks: 0,
    url: 'https://github.com/Haribabu9542/config-server',
    topics: ['spring-cloud', 'config'],
    pushedAt: '2024-01-31T05:49:22Z',
    size: 0,
  },
  {
    id: 4,
    name: 'consul-Poc',
    description: 'Proof of concept for service discovery using Consul.',
    language: 'Java',
    stars: 0,
    forks: 0,
    url: 'https://github.com/Haribabu9542/consul-Poc',
    topics: ['consul', 'service-discovery'],
    pushedAt: '2025-12-14T04:28:21Z',
    size: 0,
  },
  {
    id: 5,
    name: 'ReactWithJava',
    description: 'Full-stack reference combining a React.js frontend with a Java backend.',
    language: null,
    stars: 0,
    forks: 0,
    url: 'https://github.com/Haribabu9542/ReactWithJava',
    topics: ['react', 'java', 'fullstack'],
    pushedAt: '2023-12-26T06:18:29Z',
    size: 0,
  },
  {
    id: 6,
    name: 'helm-chart',
    description: 'Helm charts for Kubernetes deployment of microservices.',
    language: null,
    stars: 0,
    forks: 0,
    url: 'https://github.com/Haribabu9542/helm-chart',
    topics: ['helm', 'kubernetes'],
    pushedAt: '2023-08-18T07:56:10Z',
    size: 0,
  },
];
