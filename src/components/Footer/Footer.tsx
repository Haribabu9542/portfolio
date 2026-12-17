import {
  Box,
  Container,
  Divider,
  IconButton,
  Stack,
  Typography,
  Link as MuiLink,
} from '@mui/material';
import { GitHub, LinkedIn, Email, KeyboardArrowUp } from '@mui/icons-material';
import { navItems, profile } from '@/data/profile';

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Footer() {
  const year = new Date().getFullYear();
  const logoGradient = 'linear-gradient(135deg, #7C5CFC 0%, #22D3EE 100%)';

  return (
    <Box
      component="footer"
      id="footer"
      sx={{
        position: 'relative',
        borderTop: '1px solid',
        borderColor: 'divider',
        background:
          'linear-gradient(180deg, transparent, rgba(124,92,252,0.05))',
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 4,
            justifyContent: 'space-between',
          }}
        >
          {/* Brand */}
          <Box sx={{ maxWidth: 320 }}>
            <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 1.5 }}>
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: '12px',
                  background: logoGradient,
                  display: 'grid',
                  placeItems: 'center',
                  color: '#fff',
                  fontWeight: 800,
                }}
              >
                {profile.shortName.charAt(0)}
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 700 }}>{profile.name}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {profile.title}
                </Typography>
              </Box>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
              {profile.summary.split('.')[0] + '.'}
            </Typography>
          </Box>

          {/* Quick links */}
          <Box>
            <Typography variant="overline" sx={{ fontWeight: 700, color: 'text.primary', letterSpacing: '0.16em' }}>
              Quick Links
            </Typography>
            <Stack spacing={0.5} sx={{ mt: 1 }}>
              {navItems.map((n) => (
                <MuiLink
                  key={n.id}
                  component="button"
                  onClick={() => scrollToId(n.id)}
                  sx={{
                    textAlign: 'left',
                    color: 'text.secondary',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 14,
                    p: 0,
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {n.label}
                </MuiLink>
              ))}
            </Stack>
          </Box>

          {/* Connect */}
          <Box>
            <Typography variant="overline" sx={{ fontWeight: 700, color: 'text.primary', letterSpacing: '0.16em' }}>
              Connect
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
              <IconButton component="a" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}>
                <GitHub />
              </IconButton>
              <IconButton component="a" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
                <LinkedIn />
              </IconButton>
              <IconButton component="a" href={`mailto:${profile.email}`} aria-label="Email" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
                <Email />
              </IconButton>
            </Stack>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>
              {profile.location}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 4 }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © {year} {profile.name}. All rights reserved.
          </Typography>
          {/* <Typography variant="body2" color="text.secondary">
            Built with React, TypeScript & Material UI.
          </Typography> */}
        </Box>
      </Container>

      <IconButton
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        sx={{
          position: 'absolute',
          bottom: { xs: 16, md: 28 },
          right: { xs: 16, md: 28 },
          background: logoGradient,
          color: '#fff',
          boxShadow: '0 10px 30px rgba(124,92,252,0.5)',
          '&:hover': { transform: 'translateY(-3px)' },
          transition: 'transform 0.25s ease',
        }}
      >
        <KeyboardArrowUp />
      </IconButton>
    </Box>
  );
}
