import {
  GitHub as GitHubIcon,
  LinkedIn as LinkedInIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
} from '@mui/icons-material';
import type { SocialLink } from '@/types';

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Haribabu9542',
    icon: <GitHubIcon fontSize="small" />,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/haribabu1998',
    icon: <LinkedInIcon fontSize="small" />,
  },
  {
    label: 'Email',
    href: 'mailto:haribabu7184@gmail.com',
    icon: <EmailIcon fontSize="small" />,
  },
];

export const contactInfo = {
  email: 'haribabu7184@gmail.com',
  phone: '+91 95423 28105',
  location: 'Chennai, Tamil Nadu, India',
  github: 'https://github.com/Haribabu9542',
  linkedin: 'https://www.linkedin.com/in/haribabu1998',
  availability: 'Open to backend & full-stack opportunities',
};
