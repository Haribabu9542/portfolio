import { Speed, Security, Insights, TrendingUp, Code, WorkspacePremium } from '@mui/icons-material';
import type { Achievement } from '@/types';

export const achievements: Achievement[] = [
  {
    id: 'efficiency',
    title: 'Loan Process Automation',
    metric: '+40%',
    description: 'Reduced manual reporting effort by automating loan services, improving operational efficiency.',
    icon: <TrendingUp fontSize="medium" />,
    category: 'Impact',
  },
  {
    id: 'security',
    title: 'Data Security Compliance',
    metric: '100%',
    description: 'Protected sensitive customer data with a secure API, achieving full CKYC compliance.',
    icon: <Security fontSize="medium" />,
    category: 'Security',
  },
  {
    id: 'performance',
    title: 'Backend Optimization',
    metric: '+30%',
    description: 'Improved API performance by optimizing SQL queries and JPA mappings in production.',
    icon: <Speed fontSize="medium" />,
    category: 'Performance',
  },
  {
    id: 'ui',
    title: 'UI Responsiveness',
    metric: '+25%',
    description: 'Enhanced user experience by improving React.js UI responsiveness and rendering.',
    icon: <Insights fontSize="medium" />,
    category: 'Frontend',
  },
  {
    id: 'opensource',
    title: 'Open-Source Contributor',
    metric: '15',
    description: 'Maintains 15 public repositories on GitHub covering Spring Boot, security, and DevOps.',
    icon: <Code fontSize="medium" />,
    category: 'Community',
  },
  {
    id: 'experience',
    title: 'Years of Experience',
    metric: '4+',
    description: 'Four-plus years building secure, scalable enterprise applications end to end.',
    icon: <WorkspacePremium fontSize="medium" />,
    category: 'Career',
  },
];
